import pkg from '../../package.json';
import { FONT_CREDITS } from './fonts';

const licenses = import.meta.glob('/public/licenses/fonts/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('font credits', () => {
  it('lists every bundled Fontsource font', () => {
    const bundled = Object.keys(pkg.dependencies).filter((d) => d.startsWith('@fontsource'));
    expect(FONT_CREDITS.map((f) => f.pkg).sort()).toEqual(bundled.sort());
  });

  it.each(FONT_CREDITS)('ships the OFL text and copyright of $name', (f) => {
    const text = licenses[`/public${f.licenseUrl}`];
    expect(text, `missing public${f.licenseUrl}`).toBeTruthy();
    expect(text).toContain(f.copyright);
    expect(text).toContain('SIL OPEN FONT LICENSE Version 1.1');
  });
});
