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

export function translateString(s: string, dict: Dict): string {
  const hit = dict[s];
  if (hit !== undefined) return hit;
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
export function translateDeep<T>(value: T, dict: Dict): T {
  if (typeof value === 'string') return translateString(value, dict) as T;
  if (Array.isArray(value)) return value.map((v) => translateDeep(v, dict)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, SKIP_KEYS.has(k) ? v : translateDeep(v, dict)]),
    ) as T;
  }
  return value;
}
