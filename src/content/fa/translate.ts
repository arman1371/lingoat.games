/** English string → Persian string. Keys are the exact English text the German level packs are written in. */
export type Dict = Readonly<Record<string, string>>;

const PLACEHOLDER = /\{\d\}/;
const escapeRe = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

interface Template {
  re: RegExp;
  out: string;
}
const templates = new WeakMap<Dict, Template[]>();

/**
 * Entries whose key holds `{1}`, `{2}` … stand for a whole family of strings (`Plural: {1}`,
 * `Type what you hear ({1})`, `{1} = {2}`): the key's text is matched, each placeholder is translated
 * on its own (German text is not in the dictionary and stays) and put into the value.
 */
function templatesOf(dict: Dict): Template[] {
  let list = templates.get(dict);
  if (!list) {
    list = Object.entries(dict)
      .filter(([key]) => PLACEHOLDER.test(key))
      .map(([key, out]) => ({
        re: new RegExp(`^${escapeRe(key).replace(/\\?\{\d\\?\}/g, '(.+?)')}$`, 's'),
        out,
      }));
    templates.set(dict, list);
  }
  return list;
}

/**
 * Short stable key of an English string (53-bit hash, 7 base-36 characters). The grammar packs are keyed by it
 * instead of the English text, which would double their size; the generated files keep the English as a comment.
 */
export function hashText(s: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36).padStart(11, '0').slice(-7);
}

export type KeyOf = (s: string) => string;
const plainKey: KeyOf = (s) => s;

export function translateString(s: string, dict: Dict, keyOf: KeyOf = plainKey): string {
  const hit = dict[keyOf(s)];
  if (hit !== undefined) return hit;
  if (keyOf !== plainKey) return s;
  for (const { re, out } of templatesOf(dict)) {
    const m = re.exec(s);
    if (m)
      return out.replace(/\{(\d)\}/g, (_, n: string) => translateString(m[Number(n)] ?? '', dict));
  }
  return s;
}

/** Fields that hold ids, enum values or German text; their strings are never translated (a tag may equal an English word). */
const SKIP_KEYS = new Set([
  'id',
  'unitId',
  'levelId',
  'tags',
  'lesson',
  'gameType',
  'kind',
  'mode',
  'style',
  'bucket',
  'product',
  'blanks',
  'time',
  'emoji',
  'speak',
  'forms',
  'words',
  'extra',
  'alsoAccept',
  'article',
  'plural',
  'de',
  'verb',
  // grammar lessons
  'type',
  'level',
  'related',
  'sources',
  'example',
  'highlightRow',
]);

/** Copy of `value` with every string found in `dict` replaced (object keys are never touched). */
export function translateDeep<T>(value: T, dict: Dict, keyOf: KeyOf = plainKey): T {
  if (typeof value === 'string') return translateString(value, dict, keyOf) as T;
  if (Array.isArray(value)) return value.map((v) => translateDeep(v, dict, keyOf)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [
        k,
        SKIP_KEYS.has(k) ? v : translateDeep(v, dict, keyOf),
      ]),
    ) as T;
  }
  return value;
}
