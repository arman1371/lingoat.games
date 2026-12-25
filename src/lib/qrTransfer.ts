import { TRANSFER_MAX_BYTES } from '@/lib/progressTransfer';

/**
 * Moves the export JSON between devices as a looping sequence of QR codes. One QR holds ~3 KB, so the
 * JSON is gzipped, base64url-encoded and cut into frames `LGQ1|<id>|<index>|<total>|<chunk>`. The
 * receiver collects frames in any order and hands the JSON text to `parseImport`, which validates it.
 */

const PREFIX = 'LGQ1';
/** Small enough for a QR version that phone cameras read quickly. */
export const FRAME_CHARS = 600;
/** Frames the receiver accepts; a real export is far below this. */
const MAX_FRAMES = 400;

const toBase64Url = (bytes: Uint8Array) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
};

const fromBase64Url = (text: string) =>
  Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));

async function pipe(
  bytes: Uint8Array,
  stream: CompressionStream | DecompressionStream,
  cap: number,
) {
  const writer = stream.writable.getWriter();
  void writer
    .write(bytes as BufferSource)
    .then(() => writer.close())
    .catch(() => {});
  const reader = stream.readable.getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > cap) {
      void reader.cancel().catch(() => {});
      return null;
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

/** `id` tells a new transfer from an old one; the caller passes e.g. `Date.now().toString(36)`. */
export async function encodeFrames(json: string, id: string): Promise<string[]> {
  const zipped = await pipe(
    new TextEncoder().encode(json),
    new CompressionStream('gzip'),
    Infinity,
  );
  const text = toBase64Url(zipped as Uint8Array);
  const total = Math.max(1, Math.ceil(text.length / FRAME_CHARS));
  return Array.from(
    { length: total },
    (_, i) => `${PREFIX}|${id}|${i}|${total}|${text.slice(i * FRAME_CHARS, (i + 1) * FRAME_CHARS)}`,
  );
}

export type CollectResult =
  | { done: false; got: number; total: number }
  | { done: true; json: string }
  | { done: 'too-large' };

/** Feed it every scanned QR text; foreign codes are ignored, duplicates are harmless. */
export function createCollector() {
  let id = '';
  let total = 0;
  let chunks = new Map<number, string>();

  return async function add(text: string): Promise<CollectResult> {
    const [prefix, frameId, index, count, chunk] = text.split('|');
    const i = Number(index);
    const n = Number(count);
    const valid =
      prefix === PREFIX &&
      !!frameId &&
      chunk !== undefined &&
      Number.isInteger(i) &&
      Number.isInteger(n) &&
      n >= 1 &&
      n <= MAX_FRAMES &&
      i >= 0 &&
      i < n &&
      /^[A-Za-z0-9_-]*$/.test(chunk);
    if (!valid) return { done: false, got: chunks.size, total };
    if (frameId !== id || n !== total) {
      id = frameId;
      total = n;
      chunks = new Map();
    }
    chunks.set(i, chunk);
    if (chunks.size < total) return { done: false, got: chunks.size, total };
    try {
      const joined = Array.from({ length: total }, (_, k) => chunks.get(k)).join('');
      const bytes = await pipe(
        fromBase64Url(joined),
        new DecompressionStream('gzip'),
        TRANSFER_MAX_BYTES,
      );
      return bytes ? { done: true, json: new TextDecoder().decode(bytes) } : { done: 'too-large' };
    } catch {
      return { done: true, json: '' }; // not gzip: parseImport reports it as not-json
    }
  };
}
