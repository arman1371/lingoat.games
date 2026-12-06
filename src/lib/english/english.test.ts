import { numberToEnglish, priceToEnglish } from './numbers';
import { formalTimeEn, informalTimeEn } from './time';

describe('numberToEnglish', () => {
  it.each([
    [0, 'zero'],
    [13, 'thirteen'],
    [20, 'twenty'],
    [21, 'twenty-one'],
    [100, 'one hundred'],
    [101, 'one hundred and one'],
    [342, 'three hundred and forty-two'],
    [1000, 'one thousand'],
    [1005, 'one thousand and five'],
    [2024, 'two thousand and twenty-four'],
    [12_300, 'twelve thousand three hundred'],
  ])('%i → %s', (n, words) => expect(numberToEnglish(n)).toBe(words));

  it('rejects numbers it cannot write', () => {
    expect(() => numberToEnglish(-1)).toThrow();
    expect(() => numberToEnglish(1_000_000)).toThrow();
  });
});

describe('priceToEnglish', () => {
  it.each([
    [1, 'one cent'],
    [5, 'five cents'],
    [100, 'one euro'],
    [250, 'two euros fifty'],
    [1999, 'nineteen euros ninety-nine'],
  ])('%i → %s', (c, words) => expect(priceToEnglish(c)).toBe(words));
});

describe('time', () => {
  it.each([
    [{ hour: 9, minute: 0 }, 'nine o’clock', 'nine o’clock'],
    [{ hour: 14, minute: 30 }, 'two thirty', 'half past two'],
    [{ hour: 14, minute: 15 }, 'two fifteen', 'quarter past two'],
    [{ hour: 14, minute: 45 }, 'two forty-five', 'quarter to three'],
    [{ hour: 9, minute: 5 }, 'nine oh five', 'five past nine'],
    [{ hour: 23, minute: 35 }, 'eleven thirty-five', 'twenty-five to twelve'],
    [{ hour: 0, minute: 10 }, 'twelve ten', 'ten past twelve'],
    [{ hour: 8, minute: 7 }, 'eight oh seven', 'eight oh seven'],
  ])('%j', (clock, formal, informal) => {
    expect(formalTimeEn(clock)).toBe(formal);
    expect(informalTimeEn(clock)).toBe(informal);
  });
});
