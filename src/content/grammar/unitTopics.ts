import type { UnitTopicRef } from './schema';

/**
 * Which full lessons a unit teaches (keys are unit ids). `note` says what this unit adds to the
 * topic. Several units may link to the same topic; the lesson itself is written once.
 */
export const UNIT_TOPICS: Record<string, UnitTopicRef[]> = {
  // ---- A1.1 -----------------------------------------------------------------------------------
  'a1-1-hallo': [{ topic: 'word-order' }, { topic: 'questions' }],
  'a1-1-wer': [{ topic: 'pronouns' }, { topic: 'verb-conjugation', note: 'heißen and sein' }],
  'a1-1-woher': [
    { topic: 'questions', note: 'woher, wo, welche and yes/no questions' },
    { topic: 'verb-conjugation', note: 'kommen, wohnen, sprechen' },
  ],
  'a1-1-zahlen': [{ topic: 'questions', note: 'wie alt, wie schreibt man' }],
  'a1-1-familie': [
    { topic: 'verb-conjugation', note: 'haben' },
    { topic: 'possessives' },
    { topic: 'plurals' },
    { topic: 'negation', note: 'kein / keine' },
  ],
  'a1-1-freizeit': [
    { topic: 'modal-verbs', note: 'können and wollen' },
    { topic: 'word-order', note: 'the verb at the end' },
  ],
  'a1-1-tag': [
    { topic: 'prepositions-of-time', note: 'am, um, von … bis' },
    { topic: 'separable-verbs' },
  ],
  'a1-1-einkaufen': [
    { topic: 'articles', note: 'der / die / das and ein / eine' },
    { topic: 'negation', note: 'kein / keine' },
    { topic: 'accusative' },
    { topic: 'plurals' },
  ],
  // ---- A1.2 -----------------------------------------------------------------------------------
  'a1-2-stadt': [
    { topic: 'two-way-prepositions', note: 'Wo? and Wohin? with places in town' },
    { topic: 'imperative', note: 'the Sie form' },
    { topic: 'ordinal-numbers' },
  ],
  'a1-2-wohnen': [
    { topic: 'two-way-prepositions', note: 'stehen / stellen, liegen / legen' },
    { topic: 'dative', note: 'mit + dative' },
  ],
  'a1-2-arbeit': [
    { topic: 'prepositions-of-time', note: 'seit, vor, ab, bis, nach' },
    { topic: 'past-tense', note: 'war and hatte' },
    { topic: 'perfekt' },
  ],
  'a1-2-gesundheit': [
    { topic: 'object-pronouns', note: 'mir, dir, ihm … and Wie geht es dir?' },
    { topic: 'modal-verbs', note: 'müssen, dürfen, sollen' },
    { topic: 'imperative', note: 'du, ihr and Sie' },
  ],
  'a1-2-kleidung': [
    { topic: 'dative', note: 'gefallen, passen, stehen, gehören' },
    { topic: 'object-pronouns', note: 'mich, dich, ihn …' },
    { topic: 'comparison' },
    { topic: 'ordinal-numbers', note: 'floors: im dritten Stock' },
  ],
  'a1-2-reisen': [
    { topic: 'perfekt', note: 'haben and sein' },
    { topic: 'past-tense', note: 'war and hatte for descriptions' },
    { topic: 'conjunctions' },
  ],
  'a1-2-feste': [
    { topic: 'ordinal-numbers', note: 'dates: am dritten Mai' },
    { topic: 'dative', note: 'schenken, gratulieren, danken' },
    { topic: 'separable-verbs', note: 'einladen, mitbringen' },
  ],
  'a1-2-termine': [
    { topic: 'polite-forms', note: 'würde, könnte, hätte' },
    { topic: 'prepositions-of-time' },
    { topic: 'possessives', note: 'mein, dein, Ihr' },
    { topic: 'separable-verbs', note: 'anrufen, zurückrufen' },
  ],
  'a1-2-aemter': [
    { topic: 'object-pronouns', note: 'ihn, sie, es' },
    { topic: 'possessives' },
    { topic: 'imperative', note: 'Bitte + Sie-imperative' },
    { topic: 'conjunctions' },
  ],
  'a1-2-alltag': [
    { topic: 'modal-verbs', note: 'man darf, man muss, ich möchte' },
    { topic: 'polite-forms', note: 'Ich würde gern …, Ich hätte gern …' },
    { topic: 'comparison' },
    { topic: 'conjunctions' },
  ],
  // ---- A2.1 -----------------------------------------------------------------------------------
  'a2-1-online': [
    { topic: 'separable-verbs', note: 'herunterladen, ausdrucken, einloggen' },
    { topic: 'perfekt', note: 'separable verbs and verbs without ge-' },
  ],
  'a2-1-freizeit': [
    { topic: 'connectors', note: 'zuerst, dann, danach' },
    { topic: 'prepositions-of-time', note: 'bis, ab, für' },
    { topic: 'indefinite-pronouns', note: 'alles, etwas, nichts' },
    { topic: 'separable-verbs', note: 'einladen, stattfinden, mitkommen' },
  ],
  'a2-1-wetter': [
    { topic: 'subordinate-clauses', note: 'wenn-clauses' },
    { topic: 'comparison', note: 'wärmer als, so warm wie' },
    { topic: 'superlative', note: 'am kältesten, am liebsten' },
  ],
  'a2-1-bahn': [
    { topic: 'comparison', note: 'schneller als' },
    { topic: 'superlative', note: 'am billigsten, der schnellste Zug' },
    { topic: 'dative-prepositions', note: 'mit, nach, von, zu, bei' },
    { topic: 'separable-verbs', note: 'abfahren, ankommen, umsteigen' },
  ],
  'a2-1-wohnung': [
    { topic: 'two-way-prepositions', note: 'stellen / stehen, legen / liegen, hängen' },
    { topic: 'accusative', note: 'Wohin?' },
    { topic: 'dative', note: 'Wo?' },
  ],
  'a2-1-aemter': [
    { topic: 'indefinite-pronouns', note: 'man, einen / keinen / eins / welche' },
    { topic: 'separable-verbs', note: 'ausfüllen, abgeben' },
  ],
  'a2-1-familie': [
    { topic: 'genitive', note: 'Annas Bruder, Peters Frau' },
    { topic: 'object-pronouns', note: 'mich / mir, ihn / ihm …' },
    { topic: 'dative', note: 'geben, schenken, zeigen, helfen, gehören' },
  ],
  'a2-1-schule': [
    { topic: 'prepositions-of-time', note: 'seit and vor + dative' },
    { topic: 'subordinate-clauses', note: 'weil' },
    { topic: 'conjunctions', note: 'denn' },
    { topic: 'perfekt', note: 'verbs without ge-: studiert, bestanden' },
  ],
  'a2-1-jobsuche': [
    { topic: 'reflexive-verbs', note: 'sich bewerben um, sich interessieren für' },
    { topic: 'connectors', note: 'deshalb' },
    { topic: 'subordinate-clauses', note: 'weil' },
  ],
  'a2-1-beruf': [
    { topic: 'perfekt', note: 'regular and irregular verbs, sein and haben' },
    { topic: 'prepositions-of-time', note: 'von … bis, seit, vor, ab' },
    { topic: 'subordinate-clauses', note: 'weil' },
    { topic: 'connectors', note: 'deshalb' },
  ],
  // ---- A2.2 -----------------------------------------------------------------------------------
  'a2-2-lernen': [
    { topic: 'konjunktiv-2', note: 'advice with sollte' },
    { topic: 'connectors', note: 'deshalb and trotzdem' },
    { topic: 'subordinate-clauses', note: 'weil' },
    { topic: 'word-formation', note: '-ung, -er, -in' },
  ],
  'a2-2-sport': [
    { topic: 'verbs-with-prepositions', note: 'warten auf, denken an, träumen von' },
    { topic: 'konjunktiv-2', note: 'Wie wäre es mit …?' },
  ],
  'a2-2-nachbarn': [
    { topic: 'lassen' },
    { topic: 'polite-forms', note: 'Könnten Sie …? Würden Sie …?' },
    { topic: 'reflexive-verbs', note: 'sich beschweren über, sich entschuldigen für' },
    { topic: 'verbs-with-prepositions' },
  ],
  'a2-2-kunst': [
    { topic: 'adjective-endings', note: 'after der / die / das' },
    { topic: 'questions', note: 'Was für ein …?' },
  ],
  'a2-2-wuensche': [
    { topic: 'konjunktiv-2', note: 'wishes and unreal wenn-clauses' },
    { topic: 'temporal-clauses', note: 'bis and seitdem' },
    { topic: 'prepositions-of-time', note: 'über, von … an, ab' },
    { topic: 'conjunctions', note: 'aber, sondern' },
  ],
  'a2-2-feste': [
    { topic: 'indefinite-pronouns', note: 'jemand, niemand' },
    { topic: 'n-declension' },
    { topic: 'polite-forms', note: 'du and Sie' },
  ],
  'a2-2-post': [
    { topic: 'passive', note: 'present tense' },
    { topic: 'indirect-questions' },
    { topic: 'object-pronouns', note: 'two objects: Ich schicke es dir.' },
  ],
  'a2-2-werbung': [
    { topic: 'adjective-endings', note: 'after ein / kein / mein and without an article' },
    { topic: 'comparison', note: 'before a noun: das günstigere Angebot' },
    { topic: 'word-formation', note: 'un-, -los, -bar, -ig, -isch' },
    { topic: 'subordinate-clauses', note: 'dass' },
  ],
  'a2-2-reisen': [
    { topic: 'route-prepositions' },
    { topic: 'two-way-prepositions', note: 'Wo? Wohin? Woher?' },
    { topic: 'word-formation', note: 'compound nouns and -chen' },
  ],
  'a2-2-bank': [
    { topic: 'purpose-clauses', note: 'um … zu, damit, zum' },
    { topic: 'questions', note: 'Wozu? Wofür?' },
  ],
  'a2-2-leben': [
    { topic: 'past-tense', note: 'regular and irregular verbs' },
    { topic: 'perfekt', note: 'speaking versus writing' },
    { topic: 'temporal-clauses', note: 'als and wenn' },
  ],
  'a2-2-arbeit': [
    { topic: 'relative-clauses', note: 'nominative and accusative' },
    { topic: 'reflexive-verbs', note: 'dative reflexive pronouns' },
    { topic: 'passive', note: 'review' },
  ],
  // ---- B1.1 -----------------------------------------------------------------------------------
  'b1-1-glueck': [
    { topic: 'past-tense', note: 'mixed verbs: brachte, dachte, wusste, kannte' },
    { topic: 'plusquamperfekt', note: 'including nachdem' },
    { topic: 'temporal-clauses', note: 'als and nachdem' },
  ],
  'b1-1-unterhaltung': [
    { topic: 'concessive-clauses', note: 'obwohl versus trotzdem' },
    { topic: 'relative-clauses', note: 'in the dative and with prepositions' },
  ],
  'b1-1-gesundheit': [
    { topic: 'modal-verbs', note: 'with the passive: Der Blutdruck muss gemessen werden' },
    { topic: 'genitive-prepositions', note: 'the genitive: die Praxis des Arztes' },
    { topic: 'passive', note: 'with modal verbs' },
    { topic: 'genitive' },
  ],
  'b1-1-sprachen': [
    { topic: 'genitive-prepositions', note: 'wegen' },
    { topic: 'polite-forms', note: 'Ich müsste eigentlich …' },
    { topic: 'konjunktiv-2', note: 'unreal situations and polite refusals' },
    { topic: 'connectors', note: 'darum, deswegen, daher' },
  ],
  'b1-1-beruf': [
    { topic: 'infinitive-zu' },
    { topic: 'separable-verbs', note: 'zu between prefix and verb: anzurufen' },
    { topic: 'genitive-prepositions', note: 'während, innerhalb, außerhalb' },
    { topic: 'temporal-clauses', note: 'bevor and während' },
  ],
  'b1-1-service': [
    { topic: 'infinitive-zu', note: 'statt … zu, ohne … zu, um … zu' },
    { topic: 'purpose-clauses', note: 'um … zu versus damit' },
  ],
  'b1-1-wohnen': [
    { topic: 'two-part-conjunctions' },
    { topic: 'genitive-prepositions', note: 'trotz' },
    { topic: 'polite-forms', note: 'Es wäre nett, wenn Sie …' },
    { topic: 'konjunktiv-2', note: 'polite criticism' },
  ],
  'b1-1-freundschaft': [
    { topic: 'adjectives-as-nouns' },
    { topic: 'adjective-endings' },
    { topic: 'n-declension', note: 'review' },
  ],
  'b1-1-zukunft': [
    { topic: 'futur-1', note: 'also assumptions with wohl' },
    { topic: 'passive', note: 'werden as the passive next to Futur I' },
  ],
  'b1-1-feiern': [
    { topic: 'genitive-prepositions', note: 'anlässlich, während, wegen, trotz' },
    { topic: 'polite-forms', note: 'Ich würde gern kommen, aber …' },
    { topic: 'subordinate-clauses', note: 'falls' },
  ],
  'b1-1-umwelt': [
    { topic: 'modal-verbs', note: 'sollte + passive: Plastik sollte vermieden werden' },
    { topic: 'subordinate-clauses', note: 'da (causal)' },
    { topic: 'dative-prepositions', note: 'aus + material' },
    { topic: 'passive', note: 'with sollte' },
  ],
  'b1-1-pannen': [
    { topic: 'konjunktiv-2-past' },
    { topic: 'perfekt', note: 'hätte / wäre follow the same choice as in the Perfekt' },
    { topic: 'konjunktiv-2', note: 'the present forms this unit builds on' },
  ],
  // ---- B1.2 -----------------------------------------------------------------------------------
  'b1-2-kollegen': [
    { topic: 'je-desto' },
    { topic: 'comparison', note: 'mehr, weniger, besser, lieber' },
  ],
  'b1-2-digital': [
    { topic: 'als-ob' },
    { topic: 'polite-forms', note: 'Ich würde eine Sicherungskopie machen' },
    { topic: 'konjunktiv-2', note: 'würde / sollte for advice' },
  ],
  'b1-2-konsum': [
    { topic: 'participles-as-adjectives', note: 'Partizip I and Partizip II' },
    { topic: 'adjective-endings' },
  ],
  'b1-2-weiterbildung': [
    { topic: 'participles-as-adjectives', note: 'Partizip II as an adjective' },
    { topic: 'adjective-endings' },
  ],
  'b1-2-regeln': [{ topic: 'modal-particles' }, { topic: 'passive', note: 'with modal verbs' }],
  'b1-2-engagement': [
    { topic: 'indem-ohne-dass' },
    { topic: 'infinitive-zu', note: 'ohne … zu, statt … zu' },
  ],
  'b1-2-politik': [
    {
      topic: 'comparison',
      note: 'before a noun and with je: die beste Idee, die ich je gehört habe',
    },
    { topic: 'adjective-endings' },
    { topic: 'superlative' },
  ],
  'b1-2-geschichte': [
    { topic: 'passive-past' },
    { topic: 'passive', note: 'Präsens and Präteritum first' },
  ],
  'b1-2-stadt-land': [{ topic: 'relative-wo-was' }],
  'b1-2-heimat': [
    { topic: 'articles', note: 'compound nouns take the article of the last part' },
    { topic: 'word-formation', note: 'compound nouns and verbs as nouns' },
  ],
  'b1-2-kunst': [{ topic: 'nicht-position' }, { topic: 'negation', note: 'nicht or kein' }],
  'b1-2-diskussion': [
    { topic: 'consecutive-clauses' },
    { topic: 'two-part-conjunctions', note: 'einerseits … andererseits' },
  ],
  // ---- B2.1 -----------------------------------------------------------------------------------
  'b2-1-beziehungen': [
    { topic: 'nouns-with-prepositions', note: 'Angst vor, Interesse an, stolz auf' },
    { topic: 'middle-field' },
  ],
  'b2-1-besitz': [
    { topic: 'konjunktiv-1', note: 'er sei, sie habe, with Konjunktiv II as a replacement' },
  ],
  'b2-1-wohlbefinden': [
    { topic: 'causal-expressions', note: 'aufgrund, infolge, angesichts, dank, aus, vor' },
  ],
  'b2-1-kommunikation': [
    { topic: 'assumptions', note: 'Futur I and Futur II, wohl, vermutlich' },
    { topic: 'es-dass', note: 'es, darauf / darüber, dass and zu + infinitive' },
  ],
  'b2-1-teamgeist': [
    { topic: 'state-passive', note: 'ist unterschrieben vs. wird unterschrieben; von and durch' },
  ],
  'b2-1-lebenswege': [
    { topic: 'temporal-connectors', note: 'solange, sobald, ehe, seitdem, sooft, bis' },
  ],
  'b2-1-gesellschaft': [
    { topic: 'noun-verb-phrases', note: 'eine Entscheidung treffen, in Anspruch nehmen' },
    { topic: 'passive', note: 'review: Petitionen werden unterschrieben, wurden eingereicht' },
  ],
  'b2-1-wohnen': [
    { topic: 'relative-wer', note: 'wer / wen / wem for rules and notices' },
    { topic: 'conditional-b2', note: 'falls, sofern, Hätte ich …, andernfalls' },
  ],
  'b2-1-medien': [{ topic: 'text-cohesion', note: 'dadurch, damit, dafür, darüber, daran, dabei' }],
  'b2-1-wissenschaft': [
    { topic: 'passive-alternatives', note: 'sich lassen, sein + zu, -bar' },
    { topic: 'passive', note: 'review: wird gemessen, wurde bewiesen' },
  ],
  'b2-1-unterwegs': [
    { topic: 'auch-wenn', note: 'auch wenn, selbst wenn, zwar … aber, dennoch' },
    { topic: 'konjunktiv-2', note: 'review: Selbst wenn ich Zeit hätte, würde ich …' },
  ],
  'b2-1-klima': [
    { topic: 'nominalisation', note: '-ung, -keit, -heit, der Anstieg der Preise' },
    { topic: 'adversative', note: 'während, dagegen, hingegen, jedoch' },
  ],
  // ---- B2.2 -----------------------------------------------------------------------------------
  'b2-2-beziehungen': [
    { topic: 'noun-prepositions', note: 'Angst vor / um, Streit um / mit, Vorurteile gegen' },
    { topic: 'comparative-clauses', note: 'genauso … wie, anders als, je nachdem, ob' },
  ],
  'b2-2-ernaehrung': [
    { topic: 'modal-hearsay', note: 'sollen and wollen with infinitive Perfekt' },
    { topic: 'nominalisation', note: 'weil … → wegen …, verzichten → der Verzicht' },
  ],
  'b2-2-studium': [
    { topic: 'consecutive-connectors', note: 'folglich, infolgedessen, somit, zu … als dass' },
    { topic: 'noun-verb-phrases', note: 'in Anspruch nehmen, zur Verfügung stellen' },
    { topic: 'word-formation', note: 'negation with un-, in- / il- / ir- and -los' },
  ],
  'b2-2-service': [
    {
      topic: 'passive-alternatives',
      note: 'man, sich lassen, sein + zu, -bar and the passive without a subject',
    },
  ],
  'b2-2-gesundheit': [
    { topic: 'irgend-pronouns', note: 'irgendjemand, einige, manche, mehrere, sämtliche' },
    { topic: 'modal-clauses', note: 'indem, dadurch dass, mithilfe, ohne dass' },
    { topic: 'purpose-clauses', note: 'damit and um … zu for the aim' },
  ],
  'b2-2-sprache': [
    { topic: 'extended-participle', note: 'das vom Kunden bestellte Produkt' },
    {
      topic: 'adversative-connectors',
      note: 'wohingegen, im Gegensatz zu, einerseits … andererseits',
    },
  ],
  'b2-2-wirtschaft': [
    { topic: 'concessive-advanced', note: 'obgleich, wenngleich, dennoch, trotz, ungeachtet' },
  ],
  'b2-2-kunst': [
    { topic: 'relative-wer', note: 'wer, wen, wem, wessen and was in general statements' },
    { topic: 'state-passive', note: 'wird restauriert vs. ist restauriert' },
  ],
  'b2-2-geschichte': [
    {
      topic: 'perfekt-double-infinitive',
      note: 'Ich habe ihn kommen hören; … dass er hat gehen müssen',
    },
    { topic: 'perfekt', note: 'narrating the past' },
    { topic: 'past-tense', note: 'Präteritum for narration' },
    { topic: 'passive', note: 'Passiv Präteritum: wurde … gebaut' },
    { topic: 'temporal-clauses', note: 'nachdem, bevor' },
  ],
  'b2-2-stadt': [
    { topic: 'adjective-prepositions', note: 'stolz auf, zufrieden mit, abhängig von' },
    { topic: 'verbs-with-prepositions', note: 'review: sich interessieren für, abhängen von' },
  ],
  'b2-2-druck': [
    { topic: 'konjunktiv-1', note: 'the past with habe / sei and the Konjunktiv II replacement' },
  ],
  'b2-2-netz': [
    { topic: 'modal-assumption', note: 'muss, dürfte, könnte, kann nicht + infinitive Perfekt' },
  ],

  // ---- C1.1 -----------------------------------------------------------------------------------
  'c1-1-zeit': [
    {
      topic: 'formal-connectors',
      note: 'andernfalls, folglich, hingegen; außer wenn vs. es sei denn',
    },
    { topic: 'word-order', note: 'the verb after an adverb connector' },
    { topic: 'word-formation', note: 'ent-, miss-, zer-' },
  ],
  'c1-1-digital': [
    { topic: 'subjective-modals', note: 'sollen, wollen, müssen, dürfte, könnte' },
    { topic: 'modal-verbs', note: 'the objective meanings you already know' },
  ],
  'c1-1-sprache': [
    { topic: 'konjunktiv-1', note: 'reported speech: er sagt, er habe …' },
    { topic: 'verb-conjugation', note: 'the stem and endings that Konjunktiv I is built on' },
  ],
  'c1-1-manieren': [
    { topic: 'noun-verb-phrases', note: 'in Betracht ziehen, Rücksicht nehmen, Kritik üben' },
    { topic: 'nominal-style', note: 'the same phrases as a feature of formal writing' },
  ],
  'c1-1-tourismus': [
    { topic: 'concessive-restrictive', note: 'wenngleich, so sehr … auch, es sei denn, nur dass' },
  ],
  'c1-1-arbeit': [
    { topic: 'es-functions' },
    { topic: 'intensifiers', note: 'ziemlich, äußerst, höchst, zu' },
    { topic: 'comparison', note: 'graduating with comparatives: viel, weit, deutlich' },
  ],
  'c1-1-lebenswege': [{ topic: 'unreal-consecutive' }],
  'c1-1-studium': [{ topic: 'participial-attributes' }],
  'c1-1-konsum': [{ topic: 'prefix-verbs', note: 'miss-, zer-, ent-, ver-, be-' }],
  'c1-1-wirtschaft': [
    { topic: 'nominal-style', note: 'clauses as noun phrases: wegen, trotz, durch' },
  ],
  'c1-1-gesellschaft': [
    { topic: 'modal-alternatives' },
    { topic: 'lassen', note: 'sich lassen = can be done' },
  ],
  // ---- C1.2 -----------------------------------------------------------------------------------
  'c1-2-finanzen': [{ topic: 'nominal-style' }, { topic: 'written-prepositions' }],
  'c1-2-gesundheit': [{ topic: 'infinitive-perfect' }, { topic: 'nominal-style' }],
  'c1-2-recht': [
    { topic: 'passive', note: 'the forms to replace' },
    { topic: 'passive-substitutes' },
  ],
  'c1-2-psychologie': [
    { topic: 'subjective-modals', note: 'hearsay and doubt: soll, will, dürfte' },
    { topic: 'word-formation' },
  ],
  'c1-2-stadt': [{ topic: 'advanced-connectors' }, { topic: 'adjective-complements' }],
  'c1-2-literatur': [
    { topic: 'advanced-connectors', note: 'linking arguments in a review' },
    { topic: 'word-order', note: 'position 1 and the verb' },
    { topic: 'word-formation' },
  ],
  'c1-2-kino': [{ topic: 'advanced-connectors' }, { topic: 'nominal-style' }],
  'c1-2-geschaeft': [
    { topic: 'advanced-connectors' },
    { topic: 'comparison', note: 'doppelt so … wie, im Vergleich zu' },
  ],
  'c1-2-forschung': [{ topic: 'participial-clauses' }, { topic: 'written-prepositions' }],
  'c1-2-team': [{ topic: 'conditional-clauses' }, { topic: 'modality-verbs' }],
  'c1-2-nachhaltigkeit': [{ topic: 'participial-clauses' }, { topic: 'quantities-graphs' }],
  'c1-2-vortrag': [{ topic: 'advanced-connectors' }, { topic: 'nominal-style' }],
  // ---- C2.1 -----------------------------------------------------------------------------------
  'c2-1-sprache': [{ topic: 'c21-word-formation' }],
  'c2-1-arbeit': [{ topic: 'c21-noun-verb' }],
  'c2-1-wirtschaft': [{ topic: 'c21-contrast-cause' }],
  'c2-1-digital': [
    { topic: 'c21-consecutive', note: 'derart … dass, folglich, somit' },
    { topic: 'c21-futur-2' },
  ],
  'c2-1-ki': [{ topic: 'c21-reported-speech' }],
  'c2-1-medizin': [{ topic: 'c21-nominal-style' }],
  'c2-1-psyche': [{ topic: 'c21-unreal' }],
  'c2-1-medien': [{ topic: 'c21-text-cohesion' }],
  'c2-1-debatte': [{ topic: 'c21-concession' }],
  // ---- C2.2 -----------------------------------------------------------------------------------
  'c2-2-kunst': [{ topic: 'c22-participial-attributes' }],
  'c2-2-literatur': [{ topic: 'c22-subjective-modals' }],
  'c2-2-kulturerbe': [{ topic: 'c22-passive-forms' }],
  'c2-2-recht': [{ topic: 'c22-gerundive' }],
  'c2-2-staat': [{ topic: 'c22-formal-genitive' }],
  'c2-2-engagement': [{ topic: 'c22-prefix-verbs' }],
  'c2-2-klima': [{ topic: 'c22-passive-alternatives' }],
  'c2-2-nuancen': [{ topic: 'c22-nuance-particles' }],
  'c2-2-stellung': [
    { topic: 'c21-concession', note: 'conceding and rebutting' },
    { topic: 'c21-text-cohesion', note: 'linking and concluding an argument' },
  ],
  // ---- English A1.1 (for Persian speakers) ----------------------------------------------------
  'en-a1-1-hello': [{ topic: 'en-be', note: 'I’m fine, thanks.' }, { topic: 'en-questions' }],
  'en-a1-1-introduce': [{ topic: 'en-pronouns' }, { topic: 'en-articles', note: 'a/an with jobs' }],
  'en-a1-1-numbers': [{ topic: 'en-plurals' }, { topic: 'en-be', note: 'age: I am twenty' }],
  'en-a1-1-family': [{ topic: 'en-possessives' }],
  'en-a1-1-freetime': [{ topic: 'en-present-simple' }, { topic: 'en-can' }],
  'en-a1-1-food': [{ topic: 'en-would-like' }],
  'en-a1-1-town': [{ topic: 'en-there-is' }],
  'en-a1-1-time': [{ topic: 'en-time-prepositions' }],
  // ---- English A1.2 (for Persian speakers) ----------------------------------------------------
  'en-a1-2-routine': [{ topic: 'en-do-does' }, { topic: 'en-frequency-adverbs' }],
  'en-a1-2-home': [{ topic: 'en-place-prepositions' }, { topic: 'en-there-is' }],
  'en-a1-2-clothes': [{ topic: 'en-demonstratives' }, { topic: 'en-how-much-many' }],
  'en-a1-2-weather': [{ topic: 'en-present-continuous' }],
  'en-a1-2-health': [{ topic: 'en-have-got' }, { topic: 'en-object-pronouns' }],
  'en-a1-2-city': [{ topic: 'en-imperatives' }],
  'en-a1-2-weekend': [{ topic: 'en-was-were' }, { topic: 'en-past-simple' }],
  'en-a1-2-plans': [{ topic: 'en-going-to' }, { topic: 'en-would-like' }],
  // ---- English A2.1 (for Persian speakers) ----------------------------------------------------
  'en-a2-1-trips': [{ topic: 'en-a21-past-continuous' }],
  'en-a2-1-compare': [{ topic: 'en-a21-comparatives' }],
  'en-a2-1-experience': [{ topic: 'en-a21-present-perfect' }],
  'en-a2-1-rules': [{ topic: 'en-a21-should-must' }],
  'en-a2-1-quantity': [{ topic: 'en-a21-quantifiers' }],
  'en-a2-1-hotel': [{ topic: 'en-a21-could' }],
  'en-a2-1-weather': [{ topic: 'en-a21-will-if' }],
  'en-a2-1-manner': [{ topic: 'en-a21-adverbs' }],
  // ---- English A2.2 (for Persian speakers) ----------------------------------------------------
  'en-a2-2-jobs': [{ topic: 'en-must-have-to' }],
  'en-a2-2-office': [{ topic: 'en-could-requests' }],
  'en-a2-2-doctor': [{ topic: 'en-should' }],
  'en-a2-2-lifestyle': [{ topic: 'en-too-enough' }],
  'en-a2-2-compare': [{ topic: 'en-comparatives' }],
  'en-a2-2-best': [{ topic: 'en-superlatives' }],
  'en-a2-2-people': [{ topic: 'en-relative-clauses' }, { topic: 'en-adverbs-manner' }],
  'en-a2-2-future': [{ topic: 'en-first-conditional' }, { topic: 'en-verb-ing' }],
  // ---- English B1.1 (for Persian speakers) ----------------------------------------------------
  'en-b1-1-news': [{ topic: 'en-b11-pp-vs-past' }, { topic: 'en-b11-for-since' }],
  'en-b1-1-lately': [{ topic: 'en-b11-pp-continuous' }],
  'en-b1-1-childhood': [{ topic: 'en-b11-used-to' }],
  'en-b1-1-story': [{ topic: 'en-b11-past-perfect' }, { topic: 'en-b11-story-linkers' }],
  'en-b1-1-made': [{ topic: 'en-b11-passive' }],
  'en-b1-1-shop': [{ topic: 'en-b11-quantifiers' }, { topic: 'en-b11-articles' }],
  'en-b1-1-travel': [{ topic: 'en-b11-obligation' }, { topic: 'en-b11-deduction' }],
  'en-b1-1-dreams': [{ topic: 'en-b11-second-conditional' }, { topic: 'en-b11-wish' }],
  // ---- English B1.2 (for Persian speakers) ----------------------------------------------------
  'en-b1-2-regrets': [{ topic: 'en-b12-third-conditional' }, { topic: 'en-b12-should-have' }],
  'en-b1-2-gossip': [{ topic: 'en-b12-reported-statements' }, { topic: 'en-b12-say-tell' }],
  'en-b1-2-asking': [{ topic: 'en-b12-reported-questions' }, { topic: 'en-b12-reported-commands' }],
  'en-b1-2-chat': [{ topic: 'en-b12-question-tags' }, { topic: 'en-b12-so-neither' }],
  'en-b1-2-habits': [{ topic: 'en-b12-gerund-infinitive' }, { topic: 'en-b12-stop-remember' }],
  'en-b1-2-places': [
    { topic: 'en-b12-relative-defining' },
    { topic: 'en-b12-relative-nondefining' },
  ],
  'en-b1-2-plans': [
    { topic: 'en-b12-future-forms' },
    { topic: 'en-b12-future-continuous' },
    { topic: 'en-b12-time-clauses' },
  ],
  'en-b1-2-repairs': [{ topic: 'en-b12-passive-modals' }, { topic: 'en-b12-have-something-done' }],
  // ---- English B2.1 (for Persian speakers) ----------------------------------------------------
  'en-b2-1-hypothetical': [
    { topic: 'en-b21-mixed-conditionals' },
    { topic: 'en-b21-wish-if-only' },
    { topic: 'en-b21-would-rather' },
  ],
  'en-b2-1-detective': [{ topic: 'en-b21-past-deduction' }, { topic: 'en-b21-could-needn-have' }],
  'en-b2-1-reports': [{ topic: 'en-b21-passive-reporting' }, { topic: 'en-b21-causatives' }],
  'en-b2-1-forecast': [
    { topic: 'en-b21-future-perfect-continuous' },
    { topic: 'en-b21-be-to-about-to' },
    { topic: 'en-b21-forecast-verbs' },
  ],
  'en-b2-1-contrast': [
    { topic: 'en-b21-concession' },
    { topic: 'en-b21-cause-result' },
    { topic: 'en-b21-purpose' },
  ],
  'en-b2-1-clauses': [{ topic: 'en-b21-participle-clauses' }, { topic: 'en-b21-reduced-relative' }],
  'en-b2-1-nouns': [
    { topic: 'en-b21-both-either-neither' },
    { topic: 'en-b21-each-every-whole' },
    { topic: 'en-b21-adjective-order' },
    { topic: 'en-b21-articles-advanced' },
  ],
  'en-b2-1-workplace': [{ topic: 'en-b21-phrasal-verbs' }, { topic: 'en-b21-collocations' }],
  // ---- English B2.2 (for Persian speakers) ----------------------------------------------------
  'en-b2-2-inversion': [
    { topic: 'en-b22-negative-inversion' },
    { topic: 'en-b22-only-not-until' },
    { topic: 'en-b22-so-such-inversion' },
  ],
  'en-b2-2-emphasis': [
    { topic: 'en-b22-it-cleft' },
    { topic: 'en-b22-wh-cleft' },
    { topic: 'en-b22-fronting' },
  ],
  'en-b2-2-hedging': [{ topic: 'en-b22-hedging' }, { topic: 'en-b22-discourse-markers' }],
  'en-b2-2-formal': [{ topic: 'en-b22-nominalisation' }, { topic: 'en-b22-formal-register' }],
  'en-b2-2-clauses': [
    { topic: 'en-b22-relative-advanced' },
    { topic: 'en-b22-noun-clauses' },
    { topic: 'en-b22-ellipsis-substitution' },
  ],
  'en-b2-2-idioms': [{ topic: 'en-b22-idioms' }, { topic: 'en-b22-advanced-collocations' }],
  'en-b2-2-wordbuilding': [
    { topic: 'en-b22-prefixes-suffixes' },
    { topic: 'en-b22-word-families' },
    { topic: 'en-b22-confusable-words' },
  ],
  'en-b2-2-subjunctive': [
    { topic: 'en-b22-mandative-subjunctive' },
    { topic: 'en-b22-formal-conditionals' },
    { topic: 'en-b22-as-if' },
  ],
  // ---- English C1.1 (for Persian speakers) ----------------------------------------------------
  'en-c1-1-tenses': [{ topic: 'en-c11-aspect-nuance' }, { topic: 'en-c11-future-in-past' }],
  'en-c1-1-modals': [{ topic: 'en-c11-epistemic-modals' }, { topic: 'en-c11-modal-expressions' }],
  'en-c1-1-phrasals': [{ topic: 'en-c11-three-part-phrasals' }, { topic: 'en-c11-phrasal-nouns' }],
  'en-c1-1-clauses': [
    { topic: 'en-c11-nonfinite-clauses' },
    { topic: 'en-c11-sentential-relatives' },
  ],
  'en-c1-1-argument': [{ topic: 'en-c11-concessive-c1' }, { topic: 'en-c11-cause-consequence-c1' }],
  'en-c1-1-verbs': [
    { topic: 'en-c11-perfect-infinitive' },
    { topic: 'en-c11-verb-preposition-ing' },
  ],
  'en-c1-1-comparison': [
    { topic: 'en-c11-advanced-comparison' },
    { topic: 'en-c11-gradable-ungradable' },
  ],
  'en-c1-1-reporting': [
    { topic: 'en-c11-reporting-verbs-c1' },
    { topic: 'en-c11-impersonal-stance' },
  ],
  // ---- English C1.2 (for Persian speakers) ----------------------------------------------------
  'en-c1-2-cohesion': [{ topic: 'en-c12-reference-chains' }, { topic: 'en-c12-textual-ellipsis' }],
  'en-c1-2-inversion': [
    { topic: 'en-c12-locative-inversion' },
    { topic: 'en-c12-comparative-inversion' },
  ],
  'en-c1-2-passive': [{ topic: 'en-c12-passive-patterns' }, { topic: 'en-c12-ergative-verbs' }],
  'en-c1-2-conditionals': [
    { topic: 'en-c12-conditional-alternatives' },
    { topic: 'en-c12-conditional-nuance' },
  ],
  'en-c1-2-it-there': [{ topic: 'en-c12-preparatory-it' }, { topic: 'en-c12-existential-there' }],
  'en-c1-2-adjectives': [
    { topic: 'en-c12-postpositive-adjectives' },
    { topic: 'en-c12-compound-modifiers' },
  ],
  'en-c1-2-prepositions': [
    { topic: 'en-c12-complex-prepositions' },
    { topic: 'en-c12-adj-noun-preps' },
  ],
  'en-c1-2-critique': [
    { topic: 'en-c12-evaluative-language' },
    { topic: 'en-c12-diplomatic-softening' },
  ],
  // ---- English C2.1 (for Persian speakers) ----------------------------------------------------
  'en-c2-1-register': [{ topic: 'en-c21-register-shift' }, { topic: 'en-c21-understatement' }],
  'en-c2-1-rhetoric': [{ topic: 'en-c21-parallelism' }, { topic: 'en-c21-rhetorical-devices' }],
  'en-c2-1-metaphor': [{ topic: 'en-c21-metaphor-families' }, { topic: 'en-c21-fixed-binomials' }],
  'en-c2-1-syntax': [
    { topic: 'en-c21-absolute-clauses' },
    { topic: 'en-c21-extraposition-weight' },
  ],
  'en-c2-1-pragmatics': [
    { topic: 'en-c21-irony-implicature' },
    { topic: 'en-c21-vague-distancing' },
  ],
  'en-c2-1-modality': [
    { topic: 'en-c21-formulaic-subjunctive' },
    { topic: 'en-c21-modal-subtlety' },
  ],
  'en-c2-1-media': [{ topic: 'en-c21-headlinese' }, { topic: 'en-c21-framing-bias' }],
  'en-c2-1-morphology': [
    { topic: 'en-c21-neologisms-blends' },
    { topic: 'en-c21-subtle-synonyms' },
  ],
  // ---- English C2.2 (for Persian speakers) ----------------------------------------------------
  'en-c2-2-literature': [
    { topic: 'en-c22-literary-syntax' },
    { topic: 'en-c22-figurative-devices' },
  ],
  'en-c2-2-law': [{ topic: 'en-c22-legal-structures' }, { topic: 'en-c22-nominal-density' }],
  'en-c2-2-varieties': [{ topic: 'en-c22-uk-us-grammar' }, { topic: 'en-c22-uk-us-lexis' }],
  'en-c2-2-proverbs': [{ topic: 'en-c22-proverb-grammar' }, { topic: 'en-c22-cultural-allusions' }],
  'en-c2-2-ethics': [
    { topic: 'en-c22-logical-connectors' },
    { topic: 'en-c22-counterfactual-chains' },
  ],
  'en-c2-2-art': [
    { topic: 'en-c22-sensory-modifiers' },
    { topic: 'en-c22-participle-adjectives-c2' },
  ],
  'en-c2-2-climate': [
    { topic: 'en-c22-complex-clauses-c2' },
    { topic: 'en-c22-precision-quantifiers' },
  ],
  'en-c2-2-mastery': [{ topic: 'en-c22-nuance-particles' }, { topic: 'en-c22-c2-synthesis' }],
  // ---- French A1.1 ----------------------------------------------------------------------------
  'fr-a1-1-bonjour': [{ topic: 'fr-tu-vous' }, { topic: 'fr-questions', note: 'Comment vas-tu ?' }],
  'fr-a1-1-presenter': [
    { topic: 'fr-pronouns' },
    { topic: 'fr-etre-avoir', note: 'être for who you are' },
    { topic: 'fr-er-verbs' },
    { topic: 'fr-articles' },
    { topic: 'fr-gender', note: 'nationalities and jobs' },
  ],
  'fr-a1-1-nombres': [
    { topic: 'fr-etre-avoir', note: 'avoir for your age, il y a' },
    { topic: 'fr-questions', note: 'quel âge, combien' },
  ],
  'fr-a1-1-famille': [
    { topic: 'fr-possessives' },
    { topic: 'fr-adjectives' },
    { topic: 'fr-cest-il-est' },
    { topic: 'fr-plurals' },
  ],
  'fr-a1-1-loisirs': [{ topic: 'fr-likes' }, { topic: 'fr-jouer-faire' }, { topic: 'fr-negation' }],
  'fr-a1-1-table': [
    { topic: 'fr-partitive' },
    { topic: 'fr-quantities' },
    { topic: 'fr-prendre-vouloir' },
    { topic: 'fr-ir-verbs' },
  ],
  'fr-a1-1-ville': [
    { topic: 'fr-contractions', note: 'au, à la, à l’, aux' },
    { topic: 'fr-place-prepositions' },
    { topic: 'fr-aller' },
    { topic: 'fr-imperative' },
  ],
  'fr-a1-1-temps': [
    { topic: 'fr-demonstratives' },
    { topic: 'fr-futur-proche' },
    { topic: 'fr-adjective-position' },
  ],
  // ---- French B2.2 ----------------------------------------------------------------------------
  'fr-b2-2-actu': [
    { topic: 'fr-b22-reported-speech', note: 'what the minister said, what the journalists asked' },
    { topic: 'fr-b22-cleft', note: 'stressing the source or the culprit' },
    { topic: 'fr-b22-relative-composed', note: 'the report she refers to' },
  ],
  'fr-b2-2-sante': [
    { topic: 'fr-b22-subj-or-inf', note: 'advising, insisting, fearing, doubting' },
    { topic: 'fr-b22-ne-expletif', note: 'après craindre que, avant que, à moins que' },
  ],
  'fr-b2-2-solidarite': [
    { topic: 'fr-b22-passive', note: 'les repas sont servis, les familles ont été aidées' },
    { topic: 'fr-b22-se-faire', note: 'il s’est fait voler son sac' },
  ],
  'fr-b2-2-justice': [
    { topic: 'fr-b22-si-clauses', note: 'si on avait su, on aurait agi' },
    { topic: 'fr-b22-condition', note: 'à condition que, à moins que, au cas où, sauf si' },
  ],
  'fr-b2-2-culture': [
    { topic: 'fr-b22-superlative-subj', note: 'le plus beau film que j’aie vu' },
    { topic: 'fr-b22-verb-prep', note: 'rêver de, s’intéresser à, y et en' },
  ],
  'fr-b2-2-science': [
    { topic: 'fr-b22-cause', note: 'grâce à, à cause de, puisque, ce n’est pas que' },
    { topic: 'fr-b22-consequence', note: 'si bien que, tellement … que, de façon que' },
  ],
  'fr-b2-2-economie': [
    { topic: 'fr-b22-concession', note: 'bien que, même si, malgré, pourtant' },
    { topic: 'fr-b22-comparison', note: 'plus … plus, de plus en plus, autant … que' },
  ],
  'fr-b2-2-histoire': [
    { topic: 'fr-b22-passe-simple', note: 'il fut, ils prirent, elle naquit' },
    { topic: 'fr-b22-plus-que-parfait', note: 'événement, arrière-plan, antériorité' },
  ],
  'fr-b2-2-territoire': [
    {
      topic: 'fr-b22-participle-agreement',
      note: 'les quartiers qu’ils ont choisis, elle s’est installée',
    },
    { topic: 'fr-b22-present-participle', note: 'en créant, habitant, accueillante' },
  ],
  'fr-b2-2-societe': [
    { topic: 'fr-b22-purpose', note: 'pour que, afin de, de peur que' },
    { topic: 'fr-b22-conditional-past', note: 'regret, reproche, information non confirmée' },
  ],
  'fr-b2-2-climat': [
    { topic: 'fr-b22-time-relations', note: 'avant que, jusqu’à ce que, après que' },
    { topic: 'fr-b22-futur-anterieur', note: 'dès que j’aurai fini, d’ici 2030' },
  ],
  'fr-b2-2-debat': [
    { topic: 'fr-b22-articulators', note: 'certes … mais, en revanche, toutefois' },
    { topic: 'fr-b22-register', note: 'familier, courant, soutenu; lettres formelles' },
  ],
  // ---- French C2.1 ------------------------------------------------------------------------
  'fr-c2-1-registres': [{ topic: 'fr-c21-word-formation' }],
  'fr-c2-1-humour': [{ topic: 'fr-c21-wordplay' }],
  'fr-c2-1-recit': [{ topic: 'fr-c21-passe-simple' }, { topic: 'fr-c21-narrative-tenses' }],
  'fr-c2-1-cause': [{ topic: 'fr-c21-cause-consequence' }],
  'fr-c2-1-concession': [{ topic: 'fr-c21-concession' }],
  'fr-c2-1-subjonctif': [{ topic: 'fr-c21-subjunctive' }, { topic: 'fr-c21-reported-speech' }],
  'fr-c2-1-relief': [{ topic: 'fr-c21-emphasis' }, { topic: 'fr-c21-nominalisation' }],
  'fr-c2-1-institutions': [{ topic: 'fr-c21-acronyms', note: 'SNCF, BCE, ONG, OTAN' }],
  'fr-c2-1-debat': [{ topic: 'fr-c21-argument' }],
  // ---- French A1.2 ----------------------------------------------------------------------------
  'fr-a1-2-journee': [
    { topic: 'fr-pronominal' },
    { topic: 'fr-frequency' },
    { topic: 'fr-sequence', note: 'à, vers, de … à …' },
  ],
  'fr-a1-2-fetes': [
    { topic: 'fr-passe-compose-avoir' },
    { topic: 'fr-time-markers' },
    { topic: 'fr-adjectives', note: 'looks and character' },
  ],
  'fr-a1-2-logement': [
    { topic: 'fr-a12-object-pronouns' },
    { topic: 'fr-y' },
    { topic: 'fr-rules', note: 'infinitive and imperative' },
    { topic: 'fr-place-more' },
  ],
  'fr-a1-2-vacances': [
    { topic: 'fr-a12-comparison' },
    { topic: 'fr-a12-partir' },
    { topic: 'fr-a12-pc-etre' },
    { topic: 'fr-a12-cetait' },
  ],
  'fr-a1-2-sante': [
    { topic: 'fr-a12-avoir-mal' },
    { topic: 'fr-a12-devoir-falloir' },
    { topic: 'fr-a12-lui-leur' },
    { topic: 'fr-a12-pc-pronominal' },
    { topic: 'fr-a12-because' },
  ],
  'fr-a1-2-travail': [
    { topic: 'fr-a12-savoir-pouvoir' },
    { topic: 'fr-a12-si-present' },
    { topic: 'fr-a12-depuis-pendant' },
    { topic: 'fr-a12-qui-que' },
    { topic: 'fr-a12-intensity' },
  ],
  'fr-a1-2-nature': [
    { topic: 'fr-a12-quantity-compare' },
    { topic: 'fr-a12-en' },
    { topic: 'fr-a12-adverbs' },
    { topic: 'fr-er-verbs', note: 'déménager, cultiver, recycler' },
  ],
  'fr-a1-2-langues': [
    { topic: 'fr-a12-me-te' },
    { topic: 'fr-a12-opinion' },
    { topic: 'fr-a12-verbs-a-de' },
    { topic: 'fr-a12-tenses', note: 'present, passé composé, futur proche, c’était' },
  ],
  // ---- French A2.1 ----------------------------------------------------------------------------
  'fr-a2-1-parcours': [
    { topic: 'fr-a21-passe-compose', note: 'naître, aller, se marier' },
    { topic: 'fr-a21-participles' },
    { topic: 'fr-a21-negatives', note: 'rien, personne, plus, pas encore' },
    { topic: 'fr-a21-time-markers', note: 'pendant, depuis, en' },
  ],
  'fr-a2-1-sorties': [
    { topic: 'fr-a21-invitations' },
    { topic: 'fr-a21-modals' },
    { topic: 'fr-a21-y', note: 'j’y vais, allons-y' },
  ],
  'fr-a2-1-souvenirs': [
    { topic: 'fr-a21-imparfait' },
    { topic: 'fr-a21-imparfait-use', note: 'autrefois, à l’époque, chaque été' },
    { topic: 'fr-a21-en', note: 'j’en veux, il y en a' },
  ],
  'fr-a2-1-logement': [
    { topic: 'fr-a21-relatives', note: 'qui, que, où' },
    { topic: 'fr-a21-comparison', note: 'plus, moins, meilleur, mieux' },
    { topic: 'fr-a21-condition' },
  ],
  'fr-a2-1-portrait': [
    { topic: 'fr-a21-equality', note: 'aussi, autant, le même' },
    { topic: 'fr-a21-chaque-tout' },
    { topic: 'fr-a21-possessive-pronouns' },
  ],
  'fr-a2-1-futur': [
    { topic: 'fr-a21-futur' },
    { topic: 'fr-a21-futur-irregular', note: 'irai, serai, ferai, viendrai' },
    { topic: 'fr-a21-si-futur' },
  ],
  'fr-a2-1-cuisine': [
    { topic: 'fr-a21-obligation', note: 'il faut, devoir, interdit de' },
    { topic: 'fr-a21-ne-que' },
    { topic: 'fr-a21-measures' },
  ],
  'fr-a2-1-etudes': [
    { topic: 'fr-a21-imparfait-pc' },
    { topic: 'fr-a21-cause', note: 'parce que, à cause de, grâce à' },
    { topic: 'fr-a21-consequence' },
  ],
  // ---- French A2.2 ----------------------------------------------------------------------------
  'fr-a2-2-sante': [
    { topic: 'fr-object-pronouns', note: 'le, la, les, lui, leur' },
    { topic: 'fr-superlative' },
    { topic: 'fr-interrogative-pronouns' },
  ],
  // ---- French C1.2 ----------------------------------------------------------------------------
  'fr-c1-2-jeu': [
    { topic: 'fr-c12-participe-present' },
    { topic: 'fr-c12-gerondif' },
    { topic: 'fr-c12-adjectif-verbal' },
  ],
  'fr-c1-2-famille': [{ topic: 'fr-c12-registres' }, { topic: 'fr-c12-questions' }],
  'fr-c1-2-vieillir': [
    { topic: 'fr-c12-reprise-pronominale' },
    { topic: 'fr-c12-reprise-nominale' },
  ],
  'fr-c1-2-sante': [{ topic: 'fr-c12-recit-passe' }, { topic: 'fr-c12-passe-simple' }],
  'fr-c1-2-solidarite': [{ topic: 'fr-c12-modalisation' }, { topic: 'fr-c12-subjonctif-present' }],
  'fr-c1-2-sport': [{ topic: 'fr-c12-but' }, { topic: 'fr-c12-relatifs-composes' }],
  'fr-c1-2-ecologie': [{ topic: 'fr-c12-futur-anterieur' }, { topic: 'fr-c12-cause-consequence' }],
  'fr-c1-2-histoire': [{ topic: 'fr-c12-concordance' }, { topic: 'fr-c12-marqueurs-temporels' }],
  'fr-c1-2-identites': [{ topic: 'fr-c12-concession' }, { topic: 'fr-c12-indefinis' }],
  'fr-c1-2-humour': [{ topic: 'fr-c12-appreciation' }, { topic: 'fr-c12-conditionnel' }],
  'fr-c1-2-francophonie': [{ topic: 'fr-c12-prepositions-geo' }, { topic: 'fr-c12-hypothese' }],
  'fr-c1-2-argumenter': [{ topic: 'fr-c12-connecteurs' }, { topic: 'fr-c12-indicatif-subjonctif' }],
  // ---- French C1.1 ----------------------------------------------------------------------------
  'fr-c1-1-medias': [{ topic: 'fr-c11-connectors' }],
  'fr-c1-1-societe': [{ topic: 'fr-c11-si-clauses' }],
  'fr-c1-1-egalite': [{ topic: 'fr-c11-affixes' }],
  'fr-c1-1-alimentation': [{ topic: 'fr-c11-concession' }],
  'fr-c1-1-sante': [{ topic: 'fr-c11-pronouns' }],
  'fr-c1-1-ville': [{ topic: 'fr-c11-subjunctive' }],
  'fr-c1-1-famille': [{ topic: 'fr-c11-reprise' }],
  'fr-c1-1-culture': [{ topic: 'fr-c11-emphasis' }],
  'fr-c1-1-litterature': [{ topic: 'fr-c11-narrative-tenses' }],
  'fr-c1-1-travail': [{ topic: 'fr-c11-registers' }],
  'fr-c1-1-numerique': [{ topic: 'fr-c11-modality' }],
  // ---- French B2.1 ----------------------------------------------------------------------------
  'fr-b2-1-identite': [
    { topic: 'fr-imparfait-pc', note: 'telling a life story' },
    { topic: 'fr-plus-que-parfait' },
  ],
  'fr-b2-1-parcours': [
    { topic: 'fr-participle-agreement', note: 'avoir, être and pronominal verbs' },
    { topic: 'fr-time-conjunctions', note: 'quand, dès que, avant que …' },
  ],
  'fr-b2-1-sante': [
    { topic: 'fr-conditionnel-present', note: 'softening advice and requests' },
    { topic: 'fr-giving-advice', note: 'imperative, il faut que, il vaut mieux que' },
  ],
  'fr-b2-1-doute': [
    { topic: 'fr-subjonctif-present', note: 'que je sois, que tu aies' },
    { topic: 'fr-opinion-mood', note: 'certainty or doubt' },
  ],
  'fr-b2-1-sentiments': [
    { topic: 'fr-subjunctive-or-infinitive', note: 'one subject or two' },
    { topic: 'fr-subjonctif-passe', note: 'avoir / être in the subjunctive' },
  ],
  'fr-b2-1-migrations': [
    { topic: 'fr-cause-conjunctions', note: 'parce que, puisque, comme, car' },
    { topic: 'fr-cause-prepositions', note: 'à cause de, grâce à, faute de' },
  ],
  'fr-b2-1-demarches': [{ topic: 'fr-purpose', note: 'pour, afin de, pour que, afin que' }],
  'fr-b2-1-cause': [
    { topic: 'fr-consequence', note: 'donc, si bien que, tellement … que' },
    { topic: 'fr-cause-verbs', note: 'provoquer, être dû à, résulter de' },
  ],
  'fr-b2-1-recit': [
    { topic: 'fr-passe-simple', note: 'recognising it in novels' },
    { topic: 'fr-passe-anterieur', note: 'quand il eut fini' },
  ],
  'fr-b2-1-cites': [
    { topic: 'fr-relative-pronouns', note: 'qui, que, où, dont' },
    { topic: 'fr-relative-ce', note: 'ce qui, ce que, ce dont' },
  ],
  'fr-b2-1-logement': [
    { topic: 'fr-lequel', note: 'lequel, auquel, duquel' },
    { topic: 'fr-relative-choice', note: 'qui, dont, où or lequel?' },
  ],
  'fr-b2-1-ville': [
    { topic: 'fr-passive', note: 'être + participle, se + verb' },
    { topic: 'fr-concession', note: 'bien que, alors que, malgré, même si' },
  ],
  // ---- French B1.1 ----------------------------------------------------------------------------
  'fr-b1-1-ensemble': [
    { topic: 'fr-b11-subjunctive' },
    { topic: 'fr-b11-obligation' },
    { topic: 'fr-b11-advice' },
    { topic: 'fr-b11-restriction' },
    { topic: 'fr-b11-negative-prefixes' },
  ],
  'fr-b1-1-souvenirs': [
    { topic: 'fr-b11-imparfait-pc' },
    { topic: 'fr-b11-narration' },
    { topic: 'fr-b11-reflexive-agreement' },
  ],
  'fr-b1-1-travail': [
    { topic: 'fr-b11-relatives' },
    { topic: 'fr-b11-opinion' },
    { topic: 'fr-b11-purpose' },
  ],
  'fr-b1-1-consommer': [
    { topic: 'fr-b11-certainty' },
    { topic: 'fr-b11-comparison' },
    { topic: 'fr-b11-adj-place' },
  ],
  'fr-b1-1-monde': [
    { topic: 'fr-b11-pqp' },
    { topic: 'fr-b11-en-y' },
    { topic: 'fr-b11-chronology' },
  ],
  'fr-b1-1-medias': [
    { topic: 'fr-b11-passive' },
    { topic: 'fr-b11-nominalisation' },
    { topic: 'fr-b11-adverbs' },
  ],
  'fr-b1-1-temps': [
    { topic: 'fr-b11-possessive-pronouns' },
    { topic: 'fr-b11-wishes' },
    { topic: 'fr-b11-duration' },
  ],
  'fr-b1-1-apprendre': [
    { topic: 'fr-b11-gerund' },
    { topic: 'fr-b11-participle-avoir' },
    { topic: 'fr-b11-agreement' },
  ],
  'fr-b1-1-critique': [
    { topic: 'fr-b11-cond-news' },
    { topic: 'fr-b11-se-faire' },
    { topic: 'fr-b11-doubt-adverbs' },
  ],
  'fr-b1-1-sentiments': [
    { topic: 'fr-b11-si-hypothesis' },
    { topic: 'fr-b11-feelings' },
    { topic: 'fr-b11-regrets' },
  ],
  // ---- French B1.2 ----------------------------------------------------------------------------
  'fr-b1-2-voyage': [{ topic: 'fr-futur-simple' }],
  'fr-b1-2-paysages': [
    { topic: 'fr-b12-future-choice' },
    { topic: 'fr-futur-simple', note: 'outdoor verbs' },
  ],
  'fr-b1-2-hypotheses': [{ topic: 'fr-b12-si-clauses' }, { topic: 'fr-b12-conditional' }],
  'fr-b1-2-planete': [{ topic: 'fr-b12-prepositions' }],
  'fr-b1-2-convaincre': [{ topic: 'fr-b12-gerondif' }, { topic: 'fr-b12-connectors' }],
  'fr-b1-2-ville': [{ topic: 'fr-b12-indefinite' }],
  'fr-b1-2-rapporter': [{ topic: 'fr-b12-reported-speech' }, { topic: 'fr-b12-inversion' }],
  'fr-b1-2-etudes': [{ topic: 'fr-b12-compound-relatives' }],
  'fr-b1-2-cause': [{ topic: 'fr-b12-cause-consequence' }, { topic: 'fr-b12-participe-present' }],
  'fr-b1-2-sport': [
    { topic: 'fr-b12-double-pronouns' },
    { topic: 'fr-b12-emphasis' },
    { topic: 'fr-b12-futur-anterieur' },
  ],
  'fr-b1-2-culture': [{ topic: 'fr-b12-opposition' }, { topic: 'fr-b12-passe-simple' }],
  'fr-b1-2-regrets': [
    { topic: 'fr-b12-past-hypotheses' },
    { topic: 'fr-b12-si-clauses', note: 'si + plus-que-parfait' },
  ],
  'fr-a2-2-medias': [
    { topic: 'fr-a22-cause-consequence' },
    { topic: 'fr-a22-subjunctive', note: 'il faut que' },
    { topic: 'fr-a22-pronoun-order', note: 'je te le donne, donne-le-moi' },
    { topic: 'fr-a22-adverbs-ment' },
  ],
  'fr-a2-2-consommer': [
    { topic: 'fr-a22-conditional', note: 'je voudrais, pourriez-vous' },
    { topic: 'fr-a22-gerund' },
    { topic: 'fr-a22-noun-complements', note: 'en, à, de' },
  ],
  'fr-a2-2-voyage': [
    { topic: 'fr-a22-narration', note: 'imparfait and passé composé' },
    { topic: 'fr-a22-participle-agreement' },
    { topic: 'fr-a22-demonstrative-pronouns' },
  ],
  'fr-a2-2-parcours': [
    { topic: 'fr-a22-cleft', note: 'c’est … qui / que, ce qui, ce que' },
    { topic: 'fr-a22-reported-speech' },
    { topic: 'fr-a22-pronoun-y', note: 'y and en' },
  ],
  'fr-a2-2-nature': [
    { topic: 'fr-a22-imperative-pronouns', note: 'vas-y, prends-en, ne le touche pas' },
    { topic: 'fr-a22-purpose' },
    { topic: 'fr-a22-passive' },
  ],
  // ---- French C2.2 ----------------------------------------------------------------------------
  'fr-c2-2-arts': [{ topic: 'fr-c22-participe-present' }],
  'fr-c2-2-litterature': [{ topic: 'fr-c22-accord-participe' }],
  'fr-c2-2-cinema': [{ topic: 'fr-c22-passif' }],
  'fr-c2-2-patrimoine': [{ topic: 'fr-c22-relatives' }],
  'fr-c2-2-droit': [{ topic: 'fr-c22-negation' }],
  'fr-c2-2-medias': [{ topic: 'fr-c22-modalisation' }],
  'fr-c2-2-engagement': [{ topic: 'fr-c22-infinitif' }],
  'fr-c2-2-climat': [{ topic: 'fr-c22-accord-quantite' }],
  'fr-c2-2-expressions': [{ topic: 'fr-c22-figures' }],
};
