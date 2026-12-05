const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function below1000(n: number): string {
  if (n < 20) return ONES[n] as string;
  if (n < 100) {
    const o = n % 10;
    return o === 0 ? (TENS[n / 10] as string) : `${TENS[Math.floor(n / 10)]}-${ONES[o]}`;
  }
  const rest = n % 100;
  return `${ONES[Math.floor(n / 100)]} hundred${rest === 0 ? '' : ` and ${below1000(rest)}`}`;
}

/** Cardinal numbers 0–999 999 in British English, e.g. 21 → "twenty-one", 101 → "one hundred and one". */
export function numberToEnglish(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999) throw new RangeError(`Cannot write ${n}`);
  if (n < 1000) return below1000(n);
  const rest = n % 1000;
  const head = `${below1000(Math.floor(n / 1000))} thousand`;
  if (rest === 0) return head;
  return `${head} ${rest < 100 ? 'and ' : ''}${below1000(rest)}`;
}

/** A price in cents as it is said: 250 → "two euros fifty", 5 → "five cents", 100 → "one euro". */
export function priceToEnglish(cents: number): string {
  const euros = Math.floor(cents / 100);
  const rest = cents % 100;
  if (euros === 0) return `${numberToEnglish(rest)} ${rest === 1 ? 'cent' : 'cents'}`;
  const e = `${numberToEnglish(euros)} ${euros === 1 ? 'euro' : 'euros'}`;
  return rest === 0 ? e : `${e} ${numberToEnglish(rest)}`;
}
