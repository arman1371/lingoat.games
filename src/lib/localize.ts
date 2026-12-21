import type { LevelMeta } from '@/content/schema';
import { TAGS, type TagId } from '@/content/tags';
import subtitlesFa from '@/content/fa/subtitles';
import { currentUiLang } from '@/i18n';

let tagLabelsFa: Readonly<Record<string, string>> | undefined;

export function setPersianTagLabels(dict: Readonly<Record<string, string>>): void {
  tagLabelsFa = dict;
}

/** Localized level subtitle: Persian when the UI language is Persian, otherwise the base subtitle. */
export function levelSubtitle(level: LevelMeta): string {
  if (currentUiLang() === 'fa') return subtitlesFa[level.id] ?? level.subtitle;
  return level.subtitle;
}

/** Localized tag label: Persian when the UI language is Persian and available, otherwise the base label. */
export function tagLabel(id: TagId): string {
  if (currentUiLang() === 'fa' && tagLabelsFa?.[id]) return tagLabelsFa[id];
  return TAGS[id].label;
}
