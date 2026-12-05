import { describe, expect, it } from 'vitest';
import { translateDeep, translateString } from './translate';

const dict = {
  hello: 'سلام',
  'Type what you hear ({1})': 'بنویسید ({1})',
  '{1} = {2}': '{1} = {2}',
  'Because it is wrong': 'چون غلط است',
};

describe('translateString', () => {
  it('replaces known strings and leaves the rest alone', () => {
    expect(translateString('hello', dict)).toBe('سلام');
    expect(translateString('Hallo', dict)).toBe('Hallo');
  });

  it('translates the meaning inside the spell dictation hint', () => {
    expect(translateString('Type what you hear (hello)', dict)).toBe('بنویسید (سلام)');
    expect(translateString('Type what you hear (unknown)', dict)).toBe('بنویسید (unknown)');
  });

  it('translates the English side of a listen transcript', () => {
    expect(translateString('Hallo = hello', dict)).toBe('Hallo = سلام');
    expect(translateString('Hallo = unknown', dict)).toBe('Hallo = unknown');
  });
});

describe('translateDeep', () => {
  it('walks objects and arrays without touching keys or the input', () => {
    const input = { options: ['hello', 'Hallo'], why: { Hallo: 'Because it is wrong' }, n: 3 };
    const out = translateDeep(input, dict);
    expect(out).toEqual({
      options: ['سلام', 'Hallo'],
      why: { Hallo: 'چون غلط است' },
      n: 3,
    });
    expect(input.options[0]).toBe('hello');
  });
});
