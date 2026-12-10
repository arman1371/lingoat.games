import jsQR from 'jsqr';
import qrcode from 'qrcode-generator';
import { describe, expect, it } from 'vitest';
import { buildExport, parseImport } from '@/lib/progressTransfer';
import { createCollector, encodeFrames } from '@/lib/qrTransfer';

const progress = (n: number) => ({
  xp: 5,
  streak: { current: 1, longest: 2, lastDay: 10 },
  activities: Object.fromEntries(
    Array.from({ length: n }, (_, i) => [
      `a-${i}`,
      { stars: 3 as const, bestAccuracy: (i % 100) / 100, plays: i, lastPlayed: 1000 + i },
    ]),
  ),
  mistakes: {},
  weak: {},
  lastActivityId: null,
  daily: { day: 10, xp: 5 },
});
const exportJson = (n: number) =>
  JSON.stringify(
    buildExport(
      { theme: 'dark', motion: 'system', sounds: true, autoSpeak: true, ttsRate: 1, dailyGoal: 50 },
      { de: progress(n) },
    ),
  );

const collect = async (frames: string[]) => {
  const add = createCollector();
  let last;
  for (const f of frames) last = await add(f);
  return last;
};

describe('qrTransfer', () => {
  it('round-trips the export through shuffled, duplicated and foreign frames', async () => {
    const json = exportJson(300);
    const frames = await encodeFrames(json, 'x1');
    expect(frames.length).toBeGreaterThan(1);
    const noisy = [
      'https://example.com',
      'LGQ1|x1|bad',
      ...[...frames].reverse(),
      ...frames.slice(0, 1),
    ];
    expect(await collect(noisy)).toEqual({ done: true, json });
    expect(parseImport(json).ok).toBe(true);
  });

  it('reports progress and restarts when a new transfer begins', async () => {
    const a0 = (await encodeFrames(exportJson(300), 'old'))[0] ?? '';
    const add = createCollector();
    expect(await add(a0)).toMatchObject({ done: false, got: 1 });
    const fresh = await encodeFrames(exportJson(5), 'new');
    expect(await collect(fresh)).toMatchObject({ done: true });
  });

  it('rejects a payload that inflates past the import size cap', async () => {
    const frames = await encodeFrames(' '.repeat(6 * 1024 * 1024), 'big');
    expect(await collect(frames)).toEqual({ done: 'too-large' });
  });

  it('keeps a heavy export to a scannable number of frames', async () => {
    const frames = await encodeFrames(exportJson(1500), 'heavy');
    expect(frames.length).toBeLessThan(40);
  });

  it('every frame is a valid QR that jsQR reads back', async () => {
    const frame = (await encodeFrames(exportJson(300), 'px'))[0] ?? '';
    const qr = qrcode(0, 'L');
    qr.addData(frame);
    qr.make();
    const scale = 4;
    const size = (qr.getModuleCount() + 8) * scale;
    const data = new Uint8ClampedArray(size * size * 4).fill(255);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const r = Math.floor(y / scale) - 4;
        const c = Math.floor(x / scale) - 4;
        if (
          r >= 0 &&
          c >= 0 &&
          r < qr.getModuleCount() &&
          c < qr.getModuleCount() &&
          qr.isDark(r, c)
        ) {
          const o = (y * size + x) * 4;
          data[o] = data[o + 1] = data[o + 2] = 0;
        }
      }
    expect(jsQR(data, size, size)?.data).toBe(frame);
  });
});
