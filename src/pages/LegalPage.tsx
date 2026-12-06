import { Link } from 'react-router';
import { Card } from '@/components/ui/Card';
import { t } from '@/i18n';
import { getLegal, type LegalDoc, type LegalId } from '@/legal/legal';

const NEW_TAB = { de: '(öffnet in einem neuen Tab)', en: '(opens in a new tab)' } as const;

/**
 * Legal paragraphs are plain text; https links in them (e.g. the contact form) become real links. They open in a
 * new tab so the reader keeps the legal page, and say so for screen readers in the language of their block.
 */
function Text({ text, lang }: Readonly<{ text: string; lang: 'de' | 'en' }>) {
  return text.split(/(https:\/\/\S+)/).map((part, i) =>
    i % 2 ? (
      <a
        key={part}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-primary underline"
      >
        {part}
        <span className="sr-only"> {NEW_TAB[lang]}</span>
      </a>
    ) : (
      part
    ),
  );
}

function Doc({ doc, lang, level }: Readonly<{ doc: LegalDoc; lang: 'de' | 'en'; level: 1 | 2 }>) {
  const H = level === 1 ? 'h1' : 'h2';
  const S = level === 1 ? 'h2' : 'h3';
  return (
    <section lang={lang} className="flex flex-col gap-3">
      <H className="text-3xl font-semibold text-ink">{doc.title}</H>
      {doc.sections.map(([heading, ...paragraphs]) => (
        <Card key={heading} className="flex flex-col gap-2">
          <S className="font-extrabold text-ink">{heading}</S>
          {paragraphs.map((p) => (
            <p key={p} className="whitespace-pre-line text-sm text-ink">
              <Text text={p} lang={lang} />
            </p>
          ))}
        </Card>
      ))}
    </section>
  );
}

/** Impressum / Datenschutzerklärung: German (binding) first, English courtesy translation below. */
function LegalPage({ id }: Readonly<{ id: LegalId }>) {
  const { de, en } = getLegal(id);
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      {/* keeps the page, which names the operator, out of search results; the rest of the site stays indexable */}
      <meta name="robots" content="noindex, nofollow" />
      <Doc doc={de} lang="de" level={1} />
      <Link to="/profile" className="text-sm font-bold text-primary underline">
        {t('legal.back')}
      </Link>
      <p className="text-sm font-bold text-muted">{t('legal.translation')}</p>
      <Doc doc={en} lang="en" level={2} />
    </div>
  );
}

export const ImpressumPage = () => <LegalPage id="impressum" />;
export const DatenschutzPage = () => <LegalPage id="datenschutz" />;
export const HaftungsausschlussPage = () => <LegalPage id="haftungsausschluss" />;
