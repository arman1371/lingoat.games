import type { Clock } from '@/lib/german/time';
import { numberToEnglish } from './numbers';

const hour12 = (h: number): string => numberToEnglish(h % 12 === 0 ? 12 : h % 12);

/** Digital reading: 14:30 → "two thirty", 9:05 → "nine oh five", 9:00 → "nine o’clock". */
export function formalTimeEn({ hour, minute }: Clock): string {
  if (minute === 0) return `${hour12(hour)} o’clock`;
  const m = minute < 10 ? `oh ${numberToEnglish(minute)}` : numberToEnglish(minute);
  return `${hour12(hour)} ${m}`;
}

/** Everyday reading: "half past two", "quarter to three", "ten past two", "twenty-five to three". */
export function informalTimeEn(clock: Clock): string {
  const { hour, minute } = clock;
  if (minute === 0) return formalTimeEn(clock);
  if (minute === 30) return `half past ${hour12(hour)}`;
  if (minute === 15) return `quarter past ${hour12(hour)}`;
  if (minute === 45) return `quarter to ${hour12(hour + 1)}`;
  if (minute % 5 !== 0) return formalTimeEn(clock);
  return minute < 30
    ? `${numberToEnglish(minute)} past ${hour12(hour)}`
    : `${numberToEnglish(60 - minute)} to ${hour12(hour + 1)}`;
}

export function timeToEnglish(clock: Clock, style: 'formal' | 'informal'): string {
  return style === 'formal' ? formalTimeEn(clock) : informalTimeEn(clock);
}
