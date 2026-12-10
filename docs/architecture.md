# Architecture

## Principles

1. **Content is data, engines are generic.** A game is `{ gameType, config, tags, difficulty, … }`.
   The engine for `gameType` renders any config of that type.
2. **Levels are lazy content packs.** `src/content/levels.ts` lists levels; each `available` level has a
   `load()` that dynamically imports its pack (own chunk). A1.1, A1.2, A2.1, A2.2, B1.1, B1.2, B2.1, B2.2 and C1.1 are available; C1.2 is
   already in the catalogue as "coming soon".
3. **Everything is deterministic with a seed.** `?seed=` drives all shuffles and distractors
   (`src/lib/rng.ts`), which makes bugs reproducible and e2e tests stable.
4. **Local-first.** Progress/settings are zustand stores persisted through `ProgressRepository`
   (`src/store/repository.ts`). There are deliberately no accounts and no server-side learner data (GDPR);
   to move to another device, Profile → Export/Import saves and loads one versioned JSON file
   (`src/lib/progressTransfer.ts`). Import validates the file with zod; the learner then chooses Merge ("best of both":
   XP, stars, accuracy and plays never go down; the default) or Replace (exact copy of the file).
   The same JSON also travels by QR code, offline: "Send with QR codes" shows a looping sequence of codes, "Scan QR codes"
   reads them with the camera (`src/lib/qrTransfer.ts`: gzip, base64url, frames `LGQ1|id|i|n|chunk`; the result goes
   through `parseImport`, so the confirm dialog and validation are shared). `jsqr` and `qrcode-generator` load lazily.
   Settings always come from the file. Bump
   `TRANSFER_VERSION` when the file shape changes.
5. **One language per page.** `src/content/languages.ts` lists the languages (`de`, `fr`, `en`). German is the default and
   keeps its URLs, level ids and storage key; every other language lives under a route prefix (`/fr/...`) with level ids
   prefixed by its id (`fr-a1-1`). The prefix is the router's `basename` (`createAppRouter`), so links and routes are
   identical in every language and switching language is a normal page navigation. `AppLayout` receives the language,
   provides it through `useLanguage()`, loads only that language's levels (`levelsOf`) and sets the speech voice
   (`setSpeechLanguage`). Progress is one zustand store per language (`progressStores`, key `lingoat.progress` for
   German, `lingoat.progress.<id>` otherwise), read through `useProgress()`: XP, streak, daily XP, stars and the mistake
   box never mix. Theme, sound, speech and the daily-goal target are shared settings. Export files (`schemaVersion` 2)
   carry one progress block per language; version 1 files import as German, and importing never touches a language
   that is not in the file.

   English (`en`, under `/en`) is a course **for Persian speakers only**: `LANGUAGES.en.uiLangs = ['fa']`, and
   `availableLanguages(uiLang)` (the one place that decides) hides a language that equals the app language or is not open to
   it. The language sheet lists `availableLanguages(uiLang)`, and `AppLayout` sends a page whose language is not available
   (a deep link to `/en`, or switching the app to English while on `/en`) back to German. The English packs are written
   directly in Persian (meanings, titles, hints, grammar), so there is no English→Persian overlay; example sentences stay
   English (`lang="en"`, left-to-right inside the right-to-left app).

   Content in another language follows the same contracts as German, with a few conventions: the vocabulary field that holds
   the learned word is still called `de`; French nouns carry their article inside the word ("le pain"), so `article` stays
   German-only; ids are ascii (`slugAscii`); grammar tags and mini lessons are prefixed (`fr-tu-vous`), because an
   unprefixed German tag would pull a German explanation into a French activity (the French content test checks this).
   Language-dependent UI is read from the language registry: the special-character keys under text fields
   (`specialChars`), the `lang` attribute of lessons, and the "almost" verdict of the answer check, which accepts a
   missing accent (`stripAccents`) as it accepts `ae` for `ä`. The Library only offers tags the loaded language uses and the
   Grammar tab only lists the levels of the language.

6. **Accessible by default.** Real buttons/inputs, labelled groups, live regions for feedback,
   number-key shortcuts, 44 px targets, visible focus, no nested interactive controls, axe in CI.

## Data flow

```
levels.ts ──load()──▶ LevelContent {units, vocab, activities}
                          │ buildIndex()
                          ▼
              ContentProvider (useContent)
        ┌─────────────┼───────────────┐
     Unit page     Library          Home/Review
   (guided path)   (filters)       (continue, mistakes)
        └─────────────┼───────────────┘
                      ▼
              /play/:activityId?seed=&q=queue&review=1
                      │ gameComponents[gameType] (lazy)
                      ▼
        Engine({config, seed, onFinish}) ──GameResult──▶ progressStore.recordResult
                                                         (stars, XP, streak, mistake box)
```

- **Guided path** = activities of a unit in authoring order; the first unfinished one is "up next".
- **Queues** are plain URL state (`?q=id1,id2`), so a filtered library list, a unit path and a review
  session all use the same play flow.
- **Review**: `withItems(activity, mistakeIds)` replays only the failed items; Leitner boxes (1 → 3 → graduate)
  schedule them (`src/lib/srs.ts`).

## Game engine contract

```ts
interface GameProps<T extends GameType> {
  config: ConfigOf<T>; // validated by zod in tests
  seed: number;
  onFinish(result: { correct; total; played: string[]; mistakes: string[]; bonusXp? }): void;
}
```

Sequential engines use `useSequence` (shuffle, first-try verdicts, finish) and `GameFrame` / `FeedbackFooter`.
Memory is a two-column matching board: words on the left, matches on the right, each column shuffled on its own
(`buildColumns`); tap one card on each side to pair them. A wrong pair stays marked (with the usual `MistakeHint`) until the next tap.
Every item has a stable `id`; that id is what the mistake box stores.
`weak` in the progress store keeps a lifetime score per item (+1 wrong, -1 right, gone at 0); `/notebook` splits it into words and grammar points and its button queues the worst items back into box 1.

Noun article: gap fill and quiz gaps whose answer depends on a noun's article (`den`, `einem`, `zum`, an adjective
ending, a relative pronoun) show a "The noun" row in the feedback (`NounArticle`, same sheet for right and wrong). PlayPage
provides the vocabulary as a `NounIndexContext` (`buildNounIndex`); engines rendered without it show no row.

Noun articles up front: in case drills (activities tagged accusative, dative, genitive, two-way/dative/genitive
prepositions, adjective endings, relative clauses, n-declension or possessives; `drillsCase`) gap fill, quiz and blitz
show a non-interactive "Nouns" row (`SentenceNouns`) under the sentence with the dictionary article of every noun in it
(`sentenceNouns`), before the player answers, so a missing article is never the reason for a wrong answer. PlayPage
provides `CaseDrillContext` from the activity tags; an activity tagged only "articles" never shows it. Design: Penpot
component "Noun Articles", screens "Gap Fill C" and "Blitz C".

Answer sounds: `useSequence` plays a tiny synthesized right/wrong cue (`src/lib/sfx.ts`, Web Audio, no asset
files) for every verdict. Dialogue (a cue per reply), blitz and memory call `useAnswerSound()` themselves;
dialogue and self-graded flashcards pass `sounds: false` to `useSequence`. The "Sound effects" setting mutes
them.

Speech: `src/lib/tts.ts` wraps the browser voice (de-DE); every `speak()` cancels the previous utterance.
Listening engines use `useAutoSpeak`; the other engines use `useSentenceSpeech`. Both sit behind the single
"Read aloud automatically" setting (`autoSpeak`, default on; v1 also had `speakSentences`, merged in the
store migration). `useSentenceSpeech`: gap fill reads
the sentence without the missing word (`spokenWithoutGap`, the gap becomes a comma pause), the sentence
builder speaks each word as it is tapped, and dialogue speaks the new speaker lines. Nothing is spoken when
an answer is revealed. Blitz and quiz stay silent on purpose: half of the blitz sentences are deliberately
wrong, and a quiz `speak` text can give the answer away.

Report a problem: a flag button in the play header files a GitHub issue through the Worker (`/api/report`),
protected by Turnstile, a rate limit and a Durable Object guard; see [report-a-problem.md](report-a-problem.md).
`useSequence` tells the play page which item is on screen (`useReportItem`).

## Grammar lessons

Full grammar topics live in `src/content/grammar/` (data, zod-validated) and are loaded as their own chunk by
`useGrammar()`. Topic id = grammar tag = mini-lesson id; `unitTopics.ts` links units to topics. The same
`GrammarLesson` renders the lesson page (`/library/grammar/:topicId`, listed on the Grammar tab of the Library) and the sheet that opens from a wrong-answer
hint. See `docs/adding-content.md` (Grammar lessons) and `docs/grammar-sources.md`.

## UI languages

The app's own text (menus, buttons, feedback) is separate from the language being learned. `src/i18n/langs.ts` is the
registry (`UI_LANGS`: label, direction, number/date locale, dictionary); today `en` and `fa` (Persian, right-to-left).
`t()` reads the current language from the settings store (`uiLang`, first visit follows `navigator.language`), falls
back to English for a missing string, and the shell remounts when the language changes. `useApplySettings` sets
`<html lang dir>`. `uiLang` is a per-device choice and is not part of the export file.

To add a language: copy `src/i18n/en.ts` to `<id>.ts` typed `DeepStrings<Strings>` (a missing key is a type error),
add one line to `UI_LANGS`, and if the script is not Latin add its font (Fontsource) to the stacks in `src/index.css`,
a licence file in `public/licenses/fonts/` and an entry in `src/lib/fonts.ts`. `src/i18n/index.test.ts` checks every
dictionary is complete with matching `{placeholders}`.

Write layout with logical Tailwind classes (`ms-`/`me-`/`ps-`/`pe-`/`start-`/`end-`/`text-start`), not `ml-`/`pr-`/
`left-`/`text-left`, so right-to-left works. Keep physical classes only for safe-area insets. Arrow icons mirror
themselves (`Icon`). German and French text stays left-to-right (`:lang(de)`/`:lang(fr)` in `index.css`).

### Persian explanations in the German course

The German level packs are written in English (meanings, hints, explanations, grammar). When the app language is Persian
the same content is shown in Persian by an overlay, not a second copy: `src/content/fa/<level>.ts` is a dictionary
English string → Persian string, and `translateDeep` (`src/content/fa/translate.ts`) replaces every string found in it.
`ContentProvider` applies it when a German level loads and again when the language changes. A level also uses the packs of
the levels before it (the same English word keeps its meaning) and may override them (`orange` the colour). Entries with
`{1}`, `{2}` are templates for generated families of strings (`Plural: {1}`, `Type what you hear ({1})`, the shared
`common.ts`). German text is never translated: id-like fields are skipped and a test fails if an entry would rewrite a
German word (identical German/English words such as `April` stay as they are).

Grammar lessons and unit notes use the same `translateDeep`, but their packs (`src/content/fa/grammar-<level>.ts`, listed in
`GRAMMAR_DICTS`) are keyed by `hashText(English)` – a 7-character hash – instead of the English text, because the lesson
paragraphs are long; the generated files keep the English as a comment above each entry. `src/content/grammar/load.ts`
builds a translated copy of the lessons for Persian users. The mini lessons shown after a mistake use
`src/content/fa/lessons.ts` via `useLessons`. Covered: every German level (A1.1 – C2.2), all grammar lessons and unit notes.
Anything without an entry (levels without a pack, French) falls back to English. `src/content/fa/fa.test.ts` checks that
every pack covers its level, has no stale entries and keeps the translated level valid.

## Tags and filters

`src/content/tags.ts` is the single vocabulary (skill / topic / grammar). Filter facets: level, unit, skill,
topic, grammar, game type, difficulty, duration + free text. Within a facet options are OR-ed, across facets AND-ed
(`src/lib/filters.ts`). Filter state lives in the URL.

## Testing pyramid

- `src/lib/**`, `src/store/**`: pure unit tests.
- `src/games/**`: logic tests + component tests per engine (correct path, wrong path, keyboard).
- `src/content/**`: schema, ids, tags and **playability** – every activity is solved through the real engine.
  Both checks are shared harnesses (`src/test/contentSuite.ts`, `src/test/playability.tsx`) that each level
  pack calls with its content.
- `src/pages/pages.test.tsx`: whole app in jsdom with the real A1.1 to C1.1 content.
- `e2e/`: Playwright on desktop + mobile: all engines, navigation, filters, persistence, review, keyboard, axe;
  `e2e/a1-2.spec.ts`, `e2e/a2-1.spec.ts`, `e2e/a2-2.spec.ts`, `e2e/b1-1.spec.ts`, `e2e/b1-2.spec.ts`, `e2e/b2-1.spec.ts`, `e2e/b2-2.spec.ts` and `e2e/c1-1.spec.ts` cover the level navigation, the level facet and one activity per engine and unit.
