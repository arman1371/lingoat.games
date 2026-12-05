import type { Dict } from './translate';

/** Strings the shared builders (src/content/builders.ts) and every level pack have in common. */
const common: Dict = {
  'Plural: {1}': 'جمع: {1}',
  'Type what you hear ({1})': 'آنچه می‌شنوید را بنویسید ({1})',
  // listen transcripts: "<German> = <meaning>"
  '{1} = {2}': '{1} = {2}',
  'What is this?': 'این چیست؟',
};

export default common;
