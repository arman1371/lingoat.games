/** English string → Persian string. Keys are the exact English text the German level packs are written in. */
export type Dict = Readonly<Record<string, string>>;

/** Builder-made strings that wrap a meaning: `Type what you hear (X)` (spell) and `<German> = <X>` (listen). */
const DICTATION = /^Type what you hear \((.*)\)$/s;
const DICTATION_KEY = 'Type what you hear ({})';
const TRANSCRIPT_SEP = ' = ';

export function translateString(s: string, dict: Dict): string {
  const hit = dict[s];
  if (hit !== undefined) return hit;
  const dictation = DICTATION.exec(s);
  if (dictation && dict[DICTATION_KEY] !== undefined) {
    return dict[DICTATION_KEY].replace('{}', dict[dictation[1]] ?? dictation[1]);
  }
  const at = s.indexOf(TRANSCRIPT_SEP);
  if (at > 0) {
    const meaning = dict[s.slice(at + TRANSCRIPT_SEP.length)];
    if (meaning !== undefined) return `${s.slice(0, at)}${TRANSCRIPT_SEP}${meaning}`;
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
