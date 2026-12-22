import type { TagId } from './tags';

/**
 * Mini grammar lessons shown after a wrong answer (never after a vocabulary/meaning mistake).
 * One lesson per grammar tag: the id is the tag id, so an activity tagged `accusative` gets the
 * accusative lesson without any extra authoring. Items can point at a lesson explicitly with
 * `lesson: '…'` when their activity mixes several grammar points.
 */
export interface Lesson {
  title: string;
  /** one to three short sentences, in English */
  rule: string;
  /** two or three German examples; "→" separates a form from its use */
  examples: readonly string[];
}

export const LESSONS = {
  'word-order': {
    title: 'Verb in position 2',
    rule: 'In a German statement the conjugated verb is always the second element. If something else (time, place, an object) comes first, the subject moves behind the verb. Other verb parts (infinitive, participle, separable prefix) go to the very end.',
    examples: [
      'Ich gehe heute ins Kino.',
      'Heute gehe ich ins Kino.',
      'Am Montag muss ich früh aufstehen.',
    ],
  },
  questions: {
    title: 'Asking questions',
    rule: 'W-questions start with the question word and the verb comes second: Wo wohnst du? Yes/no questions start with the verb: Wohnst du in Berlin?',
    examples: ['Woher kommst du?', 'Was machst du am Wochenende?', 'Hast du Zeit?'],
  },
  pronouns: {
    title: 'Personal pronouns',
    rule: 'The pronoun decides the verb ending. du is for one person you know well, ihr for several, Sie (capital S) is the polite form for one or more people and takes the same verb form as sie (they).',
    examples: ['ich bin · du bist · er/sie/es ist', 'wir sind · ihr seid · sie/Sie sind'],
  },
  'verb-conjugation': {
    title: 'Present tense endings',
    rule: 'Take the stem (infinitive minus -en) and add the ending for the person: -e, -st, -t, -en, -t, -en. Stems ending in -t/-d add an e (du arbeitest), and many strong verbs change their vowel in the du and er/sie/es forms (du fährst, er liest).',
    examples: [
      'ich spiele · du spielst · er spielt',
      'wir spielen · ihr spielt · sie spielen',
      'fahren → du fährst, er fährt',
    ],
  },
  articles: {
    title: 'der, die, das',
    rule: 'Every noun has a gender: der (masculine), die (feminine) or das (neuter); the plural is always die. Learn each noun with its article. Some endings help: -ung, -heit, -keit, -schaft, -ion → die; -chen, -lein, -um → das; -ling, -ismus → der.',
    examples: ['die Zeitung, die Freiheit, die Station', 'das Mädchen, das Museum', 'der Frühling'],
  },
  negation: {
    title: 'nicht or kein?',
    rule: 'kein negates a noun that would have ein or no article (kein Auto, keine Zeit). nicht negates everything else: verbs, adjectives, names and nouns with der/die/das. kein takes the same endings as ein.',
    examples: [
      'Ich habe ein Auto. → Ich habe kein Auto.',
      'Ich habe Zeit. → Ich habe keine Zeit.',
      'Das ist nicht mein Auto. · Ich komme nicht.',
    ],
  },
  plurals: {
    title: 'Plural forms',
    rule: 'German has several plural patterns, so learn the plural with the noun. Common ones: feminine nouns in -e/-ung add -(e)n, many masculine nouns add -e (often with umlaut), neuter one-syllable nouns often add -er with umlaut, foreign words add -s. The plural article is always die.',
    examples: [
      'die Lampe → die Lampen · die Zeitung → die Zeitungen',
      'der Stuhl → die Stühle · das Buch → die Bücher',
      'das Auto → die Autos',
    ],
  },
  possessives: {
    title: 'mein, dein, sein, ihr …',
    rule: 'The stem shows the owner (mein = my, sein = his, ihr = her/their, Ihr = your, polite). The ending agrees with the thing owned and works like ein/kein: -e for feminine and plural, -en for masculine accusative.',
    examples: [
      'mein Bruder · meine Schwester · meine Eltern',
      'Ich besuche meinen Bruder.',
      'Das ist ihr Hund. (her / their dog)',
    ],
  },
  'prepositions-of-time': {
    title: 'Time words: um, am, im, seit, vor …',
    rule: 'um for clock times, am for days and parts of the day, im for months and seasons. seit = since/for (still going on), vor = ago or before, ab = from (a start in the future), bis = until, nach = after. seit, vor, nach and ab take the dative.',
    examples: [
      'um 8 Uhr · am Freitag · im Juli',
      'Ich wohne seit einem Jahr hier. · Ich bin vor einem Jahr gekommen.',
      'Ab Montag arbeite ich bis 17 Uhr.',
    ],
  },
  'separable-verbs': {
    title: 'Separable verbs',
    rule: 'In a main clause and in the imperative the prefix splits off and goes to the end: aufstehen → Ich stehe um 7 Uhr auf. With a modal verb or in a weil-clause the verb stays together at the end. In the Perfekt, ge- goes between prefix and verb: eingekauft, angerufen.',
    examples: [
      'Der Zug fährt um 9 Uhr ab.',
      'Ich muss früh aufstehen.',
      'Perfekt: Ich habe eingekauft.',
    ],
  },
  accusative: {
    title: 'Accusative (Wen? Was?)',
    rule: 'The direct object is in the accusative. Only the masculine changes: der → den, ein → einen, kein → keinen. Feminine, neuter and plural look like the nominative.',
    examples: [
      'Der Tisch ist neu. → Ich kaufe den Tisch.',
      'Ich habe einen Bruder.',
      'Ich nehme die Suppe und das Wasser.',
    ],
  },
  'modal-verbs': {
    title: 'Modal verbs',
    rule: 'The modal verb is conjugated in position 2 and the main verb goes to the end in the infinitive. ich and er/sie/es have the same form, with no ending: ich kann, er kann.',
    examples: [
      'Ich kann heute nicht kommen.',
      'Er muss morgen arbeiten.',
      'ich will · du willst · er will',
    ],
  },
  dative: {
    title: 'Dative (Wem?)',
    rule: 'The dative shows the receiver and follows dative prepositions. Articles: der/das → dem, die → der, plural → den (+ -n on the noun). ein → einem/einer.',
    examples: ['Ich gebe dem Mann das Buch.', 'Sie hilft der Frau.', 'mit den Kindern'],
  },
  'object-pronouns': {
    title: 'mich or mir?',
    rule: 'Accusative pronouns are direct objects: mich, dich, ihn, sie, es, uns, euch, Sie. Dative pronouns are receivers and follow verbs like helfen, gefallen, gehören, danken: mir, dir, ihm, ihr, ihm, uns, euch, Ihnen.',
    examples: ['Ich sehe ihn. (accusative)', 'Ich helfe ihm. (dative)', 'Das Kleid gefällt mir.'],
  },
  'two-way-prepositions': {
    title: 'Wo? or Wohin?',
    rule: 'in, an, auf, über, unter, vor, hinter, neben, zwischen take the dative for a location (Wo?) and the accusative for a movement to a place (Wohin?). in dem → im, in das → ins, an dem → am.',
    examples: [
      'Wo? Ich bin im Kino. (dative)',
      'Wohin? Ich gehe ins Kino. (accusative)',
      'Das Bild hängt an der Wand. · Ich hänge das Bild an die Wand.',
    ],
  },
  imperative: {
    title: 'The imperative',
    rule: 'du-form: stem without -st and without du (Komm! Nimm!). ihr-form: like the present tense without ihr (Kommt!). Sie-form: verb first, then Sie (Kommen Sie!). Vowel change a→ä does not happen in the du-imperative: Fahr!',
    examples: ['du kommst → Komm!', 'ihr kommt → Kommt!', 'Sie kommen → Kommen Sie bitte!'],
  },
  'past-tense': {
    title: 'Präteritum',
    rule: 'Regular verbs add -te (ich wohnte), strong verbs change their vowel (fahren → fuhr, lesen → las). ich and er/sie/es have the same form; the other persons add -st, -en, -t, -en. In speaking, sein, haben and the modal verbs use it most.',
    examples: [
      'ich war · du warst · wir waren',
      'ich wohnte · wir wohnten',
      'er fuhr · wir fuhren · sie las',
    ],
  },
  perfekt: {
    title: 'The Perfekt',
    rule: 'haben or sein in position 2 + the participle at the end. Verbs of movement or change (gehen, fahren, kommen, aufstehen) and sein/bleiben use sein. Regular participles: ge-…-t (gespielt), strong ones: ge-…-en (gefahren). Verbs in -ieren and with be-/ver-/er- have no ge-.',
    examples: [
      'Ich habe Fußball gespielt.',
      'Wir sind nach Berlin gefahren.',
      'Er hat telefoniert. · Ich habe das Buch bezahlt.',
    ],
  },
  comparison: {
    title: 'Comparing: -er als, am -sten',
    rule: 'Comparative: adjective + -er + als (schneller als). Superlative: am + adjective + -sten (am schnellsten). Equal: so … wie. Short adjectives often add an umlaut (alt → älter); gut, viel, gern are irregular.',
    examples: [
      'Der Zug ist schneller als der Bus.',
      'Er ist so groß wie ich.',
      'gut → besser → am besten · gern → lieber → am liebsten',
    ],
  },
  'ordinal-numbers': {
    title: 'Ordinal numbers and dates',
    rule: 'Up to 19 add -te (der zweite), from 20 add -ste (der zwanzigste). Exceptions: erste, dritte, siebte, achte. For dates use am + -ten: am ersten Mai.',
    examples: [
      'der erste, der dritte, der siebte',
      'Heute ist der zwanzigste März.',
      'am 3. (dritten) Juni',
    ],
  },
  conjunctions: {
    title: 'und, oder, aber, denn, sondern',
    rule: 'These conjunctions join two main clauses and do not change the word order: the verb stays in position 2 after them. denn gives a reason (like weil, but without the verb at the end); sondern corrects a negative (nicht …, sondern …).',
    examples: [
      'Ich bleibe zu Hause, denn ich bin krank.',
      'Ich komme mit, aber ich habe wenig Zeit.',
      'Ich trinke nicht Tee, sondern Kaffee.',
    ],
  },
  'polite-forms': {
    title: 'Polite requests',
    rule: 'Use Konjunktiv II forms to sound polite: Könnten Sie …? Würden Sie …? Ich hätte gern … Ich möchte … The main verb goes to the end.',
    examples: [
      'Könnten Sie mir bitte helfen?',
      'Würden Sie das Fenster öffnen?',
      'Ich hätte gern einen Kaffee.',
    ],
  },
  'reflexive-verbs': {
    title: 'Reflexive verbs',
    rule: 'The reflexive pronoun refers back to the subject: mich, dich, sich, uns, euch, sich. If the sentence already has an accusative object, the pronoun is dative: mir, dir (Ich wasche mir die Hände).',
    examples: [
      'Ich freue mich. · Er freut sich.',
      'Wir treffen uns um 8.',
      'Ich putze mir die Zähne.',
    ],
  },
  genitive: {
    title: 'Possession with names',
    rule: 'Add -s to a name without an apostrophe: Annas Auto. In spoken German, von + dative is common: das Auto von Anna. With articles the genitive uses des/der: das Auto des Vaters.',
    examples: ['Peters Schwester', 'die Wohnung von meiner Mutter', 'das Ende des Films'],
  },
  'indefinite-pronouns': {
    title: 'man, jemand, einer, welche',
    rule: 'man (one/people) takes the er/sie/es verb form. jemand/niemand are people, etwas/nichts are things. To replace a noun use einer/eins/eine (accusative masculine: einen), keiner/keins/keine, and welche for plurals without an article.',
    examples: [
      'Hier darf man nicht rauchen.',
      'Brauchen Sie einen Termin? – Ja, ich brauche einen.',
      'Hast du Fotos? – Ja, ich habe welche. · Nein, ich habe keine.',
    ],
  },
  'subordinate-clauses': {
    title: 'Verb at the end',
    rule: 'After weil, wenn, dass, ob, obwohl and other subordinating words the conjugated verb goes to the end of the clause. If the sentence starts with this clause, the main clause starts with its verb.',
    examples: [
      'Ich komme nicht, weil ich krank bin.',
      'Wenn es regnet, bleibe ich zu Hause.',
      'Ich glaube, dass er morgen kommt.',
    ],
  },
  connectors: {
    title: 'deshalb, trotzdem, dann',
    rule: 'These words take position 1 in their clause, so the verb comes right after them and the subject follows: deshalb gehe ich. They are not like weil – the verb does not go to the end.',
    examples: [
      'Ich bin müde, deshalb gehe ich ins Bett.',
      'Es regnet, trotzdem gehen wir spazieren.',
      'Zuerst esse ich, dann lerne ich.',
    ],
  },
  superlative: {
    title: 'The superlative',
    rule: 'After a verb use am + -sten (Er läuft am schnellsten). Before a noun use the article + -ste/-sten with an adjective ending (der schnellste Läufer). Adjectives in -t, -d, -s, -z add -esten (am ältesten).',
    examples: ['Sie singt am schönsten.', 'Das ist der höchste Berg.', 'gut → am besten'],
  },
  'dative-prepositions': {
    title: 'mit, von, zu, seit …',
    rule: 'aus, bei, mit, nach, seit, von, zu (and gegenüber) always take the dative. zu dem → zum, zu der → zur, von dem → vom, bei dem → beim.',
    examples: [
      'Ich fahre mit dem Bus.',
      'Ich gehe zur Ärztin. · Ich gehe zum Bahnhof.',
      'seit einem Jahr',
    ],
  },
  'konjunktiv-2': {
    title: 'Konjunktiv II',
    rule: 'Use it for wishes, unreal situations and advice. sein, haben and modal verbs have their own forms (wäre, hätte, könnte, müsste, sollte); most other verbs use würde + infinitive at the end.',
    examples: [
      'Wenn ich Zeit hätte, würde ich reisen.',
      'Ich wäre gern am Meer.',
      'An deiner Stelle würde ich mehr schlafen.',
    ],
  },
  'relative-clauses': {
    title: 'Relative clauses',
    rule: 'The relative pronoun takes its gender and number from the noun it describes and its case from its role in the relative clause. The forms are like der/die/das, except dative plural denen. The verb goes to the end.',
    examples: [
      'Der Mann, der dort steht, ist mein Chef.',
      'Der Film, den ich gesehen habe, war gut.',
      'Die Freunde, denen ich helfe, wohnen hier.',
    ],
  },
  'indirect-questions': {
    title: 'Indirect questions',
    rule: 'Inside a sentence (Können Sie mir sagen, …? Ich weiß nicht, …) a W-question keeps its question word and a yes/no question uses ob. In both cases the verb goes to the end.',
    examples: [
      'Wann fährt der Zug? → Wissen Sie, wann der Zug fährt?',
      'Kommt er? → Ich weiß nicht, ob er kommt.',
    ],
  },
  'temporal-clauses': {
    title: 'als, wenn, bis, seitdem',
    rule: 'als is for one event in the past, wenn for repeated events or the present/future. bis = until, seitdem = since then. All of them send the verb to the end.',
    examples: [
      'Als ich klein war, wohnten wir in Köln.',
      'Immer wenn es regnet, lese ich.',
      'Warte, bis ich komme.',
    ],
  },
  'purpose-clauses': {
    title: 'damit or um … zu?',
    rule: 'Use um … zu + infinitive when both parts have the same subject. Use damit with a conjugated verb at the end when the subjects are different.',
    examples: [
      'Ich lerne Deutsch, um in Berlin zu arbeiten.',
      'Ich erkläre es langsam, damit du es verstehst.',
    ],
  },
  passive: {
    title: 'The passive',
    rule: 'werden (conjugated, position 2) + participle at the end. The focus is on what happens, not on who does it; the person can be added with von + dative.',
    examples: [
      'Das Paket wird morgen geliefert.',
      'Die Briefe werden sortiert.',
      'Präteritum: Das Haus wurde 1900 gebaut.',
    ],
  },
  'verbs-with-prepositions': {
    title: 'Verbs with fixed prepositions',
    rule: 'Many verbs need a fixed preposition with a fixed case – learn them together: warten auf + Akk., sich freuen auf/über + Akk., träumen von + Dat., sich interessieren für + Akk. Questions and pointing words use wo(r)-/da(r)- + preposition: Worauf? Darauf.',
    examples: [
      'Ich warte auf den Bus.',
      'Sie interessiert sich für Kunst.',
      'Wovon träumst du? – Davon, …',
    ],
  },
  'adjective-endings': {
    title: 'Adjective endings',
    rule: 'After der/die/das the ending is -e in the nominative singular (and feminine/neuter accusative), otherwise -en. After ein/kein/mein the adjective shows the gender where the article does not: -er (m), -es (n). With no article the adjective takes the article ending itself.',
    examples: [
      'der neue Mantel · den neuen Mantel · mit dem neuen Mantel',
      'ein neuer Mantel · ein neues Hemd · eine neue Jacke',
      'heißer Kaffee · mit kaltem Wasser',
    ],
  },
  'n-declension': {
    title: 'n-Deklination',
    rule: 'Some masculine nouns (many people and animals ending in -e, and words like Herr, Mensch, Student, Kollege) add -n or -en in every case except the nominative singular.',
    examples: [
      'der Kollege → Ich frage den Kollegen.',
      'der Herr → Sehr geehrter Herr … · mit Herrn Weber',
      'der Student → dem Studenten',
    ],
  },
  'word-formation': {
    title: 'Building words',
    rule: 'In a compound noun the last word decides the article and the meaning: die Tür + der Schlüssel → der Türschlüssel. Suffixes also fix the gender: -ung, -heit, -keit → die; -chen → das; -er (person) → der.',
    examples: ['das Haus + die Tür → die Haustür', 'wohnen → die Wohnung', 'frei → die Freiheit'],
  },
  lassen: {
    title: 'lassen',
    rule: 'lassen + infinitive means having something done by someone else (or allowing it). lassen is conjugated in position 2 (du lässt, er lässt), the infinitive goes to the end.',
    examples: [
      'Ich lasse mein Auto reparieren.',
      'Er lässt sich die Haare schneiden.',
      'Lass mich das machen!',
    ],
  },
  'route-prepositions': {
    title: 'durch, entlang, vorbei',
    rule: 'durch + accusative = through, den Fluss entlang (accusative, after the noun) = along, an … vorbei + dative = past. They describe a route, not a destination.',
    examples: [
      'Wir gehen durch den Park.',
      'Fahren Sie die Straße entlang.',
      'Gehen Sie an der Kirche vorbei.',
    ],
  },
  plusquamperfekt: {
    title: 'Plusquamperfekt',
    rule: 'Use it for something that happened before another past event. Form: hatte/war (simple past of haben/sein) + participle at the end. After nachdem the clause is in the Plusquamperfekt and the main clause in the Präteritum or Perfekt.',
    examples: [
      'Ich hatte schon gegessen. · Sie war schon gegangen.',
      'Nachdem er gefrühstückt hatte, ging er zur Arbeit.',
    ],
  },
  'concessive-clauses': {
    title: 'obwohl and trotzdem',
    rule: 'Both express a contrast you would not expect. obwohl starts a subordinate clause, so the verb goes to the end. trotzdem is an adverb that links two main clauses: it takes position 1 and the verb follows directly.',
    examples: ['Obwohl es regnet, gehe ich spazieren.', 'Es regnet. Trotzdem gehe ich spazieren.'],
  },
  'genitive-prepositions': {
    title: 'wegen, trotz, während',
    rule: 'These prepositions take the genitive: des/eines + noun with -s or -es for masculine and neuter, der/einer for feminine and plural. In everyday speech you often hear the dative, but in writing use the genitive.',
    examples: ['wegen des Wetters · trotz der Kälte', 'während der Arbeit · innerhalb einer Woche'],
  },
  'infinitive-zu': {
    title: 'Infinitive with zu',
    rule: 'After many verbs and expressions (versuchen, vergessen, anfangen, Lust haben, es ist wichtig) the second verb is an infinitive with zu at the end of the clause. With separable verbs zu goes between prefix and verb. statt … zu and ohne … zu work the same way.',
    examples: [
      'Ich versuche, mehr Sport zu machen.',
      'Vergiss nicht, die Tür abzuschließen.',
      'Er ging, ohne Tschüss zu sagen.',
    ],
  },
  'two-part-conjunctions': {
    title: 'Two-part conjunctions',
    rule: 'Some conjunctions come in pairs: nicht nur … sondern auch (not only … but also), sowohl … als auch (both … and), entweder … oder (either … or), weder … noch (neither … nor), zwar … aber (admittedly … but).',
    examples: [
      'Sie spricht nicht nur Deutsch, sondern auch Spanisch.',
      'Wir fahren entweder mit dem Zug oder mit dem Bus.',
      'Ich habe weder Zeit noch Geld.',
    ],
  },
  'adjectives-as-nouns': {
    title: 'Adjectives as nouns',
    rule: 'An adjective can become a noun for a person: it is written with a capital letter but keeps its adjective ending, which depends on the article and the case, just like before a noun.',
    examples: [
      'der Bekannte · ein Bekannter · eine Bekannte',
      'die Erwachsenen · mit einem Verwandten',
    ],
  },
  'futur-1': {
    title: 'Futur I',
    rule: 'werden (conjugated, position 2) + infinitive at the end. It is used for plans, promises and predictions; for simple plans Germans usually prefer the present tense with a time word.',
    examples: [
      'Ich werde nächstes Jahr in Berlin studieren.',
      'Es wird morgen regnen.',
      'Wirst du mir helfen?',
    ],
  },
  'konjunktiv-2-past': {
    title: 'Konjunktiv II of the past',
    rule: 'For unreal situations and regrets in the past: hätte or wäre + participle at the end. Use wäre with verbs that form the Perfekt with sein. With a modal verb: hätte + infinitive + modal infinitive.',
    examples: [
      'Ich hätte früher aufstehen sollen.',
      'Wenn ich das gewusst hätte, wäre ich gekommen.',
    ],
  },
  'formal-connectors': {
    title: 'andernfalls, folglich, hingegen',
    rule: 'These adverbs link two main clauses and take position 1, so the verb follows directly: andernfalls (otherwise), folglich / somit (consequently), dennoch (nevertheless), hingegen (whereas). außer wenn and es sei denn introduce an exception.',
    examples: [
      'Wir müssen sparen; andernfalls reicht das Geld nicht.',
      'Der Zug fällt aus; folglich kommen wir zu spät.',
      'Wir fahren, außer wenn es schneit.',
    ],
  },
  'subjective-modals': {
    title: 'Subjective modal verbs',
    rule: 'Modal verbs can also report or guess. sollen = people say, wollen = he/she claims, müssen = I am sure, dürfte = probably, könnte = perhaps. For the past the infinitive Perfekt follows: gewesen sein, gemacht haben.',
    examples: [
      'Der Minister soll zurückgetreten sein. (people say)',
      'Er will nichts gewusst haben. (he claims)',
      'Das muss ein Irrtum sein. (I am sure)',
    ],
  },
  'concessive-restrictive': {
    title: 'wenngleich, es sei denn',
    rule: 'obgleich / obschon / wenngleich work like obwohl (verb at the end). Restrictions: es sei denn (unless, verb in position 2), außer wenn and nur dass (verb at the end). so sehr … auch means no matter how much.',
    examples: [
      'Obgleich er müde war, arbeitete er weiter.',
      'Er konnte sie nicht überzeugen, so sehr er sich auch bemühte.',
      'Wir kommen, es sei denn, es schneit.',
    ],
  },
  'es-functions': {
    title: 'The many jobs of es',
    rule: 'es can be required (Es regnet. Es geht um … Es gibt …), a pointer to a clause that follows (Ich bereue es, dass …), or an optional filler in position 1 (Es kamen viele Gäste). The filler disappears when another element takes position 1.',
    examples: [
      'Es geht um die Zukunft.',
      'Ich bereue es, dass ich nichts gesagt habe.',
      'Es kamen viele Gäste. → Heute kamen viele Gäste.',
    ],
  },
  intensifiers: {
    title: 'Graduating adjectives',
    rule: 'Adverbs set the strength of an adjective: ziemlich, recht, ganz < sehr, äußerst, höchst, überaus < zu (too much). They stand right before the adjective and are never declined; only the adjective takes the ending.',
    examples: [
      'ein äußerst netter Kollege',
      'Das ist ziemlich teuer.',
      'Die Aufgabe ist höchst anspruchsvoll.',
    ],
  },
  'unreal-consecutive': {
    title: 'so … dass and zu … als dass',
    rule: 'so … dass reports a real result. zu … als dass + Konjunktiv II says the result is impossible (too … to). sodass introduces a plain result. The clause after dass / sodass / als dass has the verb at the end.',
    examples: [
      'Es war so heiß, dass alle ins Wasser gingen.',
      'Er ist zu klug, als dass er darauf hereinfiele.',
      'Es regnete stark, sodass die Straße gesperrt wurde.',
    ],
  },
  'participial-attributes': {
    title: 'Participles before nouns',
    rule: 'Partizip I (infinitive + d) is active and happening now: die steigenden Preise. Partizip II is completed or passive: die gestiegenen Preise, das gelöste Problem. zu + Partizip I means must be done: die zu zahlende Rechnung. All take adjective endings.',
    examples: ['die wachsende Bedeutung', 'der geprüfte Antrag', 'die zu zahlende Rechnung'],
  },
  'prefix-verbs': {
    title: 'Separable or inseparable?',
    rule: 'Stressed prefixes (an-, auf-, aus-, ein-, mit-, vor-) split off: Er gibt auf. Unstressed prefixes (be-, ent-, er-, ver-, zer-, miss-) never split and the participle has no ge-: verzichtet. über-, um-, unter-, durch- can be both and change the meaning.',
    examples: [
      'Er gibt nicht auf. · Er verzichtet auf alles.',
      'Sie übersetzt den Text. · Der Fährmann setzt uns über.',
      'aufgegeben · verzichtet (no ge-)',
    ],
  },
  'nominal-style': {
    title: 'Nominal style',
    rule: 'Formal and written German packs a clause into a noun phrase: Weil es regnet → wegen des Regens; Als er ankam → bei seiner Ankunft; Indem man liest → durch Lesen. Nouns in -ung, -heit, -keit, -ion do the work, and the preposition shows the logic.',
    examples: [
      'Als er ankam, … → Bei seiner Ankunft …',
      'Weil es regnet, … → Wegen des Regens …',
      'Indem man liest, lernt man. → Durch Lesen lernt man.',
    ],
  },
  'modal-alternatives': {
    title: 'sein … zu and sich lassen',
    rule: 'Formal German often replaces a modal verb: sein + zu + infinitive (must / can be done), sich lassen + infinitive (can be done), haben + zu + infinitive (must do). These structures often express the passive with a modal verb.',
    examples: [
      'Der Antrag ist bis Freitag einzureichen. (must be submitted)',
      'Das Problem lässt sich lösen. (can be solved)',
      'Die Mitglieder haben den Beitrag zu zahlen.',
    ],
  },
  // ---- B2.2 ----
  'noun-prepositions': {
    title: 'Nouns with fixed prepositions',
    rule: 'Many nouns take a fixed preposition that has to be learnt with the noun and its case: die Angst vor + Dat., die Hoffnung auf + Akk., das Interesse an + Dat., der Streit um + Akk. In questions the preposition joins wo(r)-: Worauf hoffst du?',
    examples: [
      'die Angst vor dem Versagen',
      'die Hoffnung auf einen Neuanfang',
      'das Interesse an Kunst',
    ],
  },
  'comparative-clauses': {
    title: 'Comparing with als and wie',
    rule: 'Equal: so / genauso … wie. Unequal: comparative + als. Both can introduce a whole clause with the verb at the end, often in the Plusquamperfekt: schöner, als ich gedacht hatte. anders als and ganz anders, als … compare unlike things; je nachdem, ob … says it depends.',
    examples: [
      'Es war genauso teuer, wie ich erwartet hatte.',
      'Das Studium war schwerer, als ich gedacht hatte.',
      'Sie ist ganz anders, als man sagt.',
    ],
  },
  'modal-hearsay': {
    title: 'sollen and wollen: reporting claims',
    rule: 'sollen = “it is said that” (you heard it from others), wollen = “claims that” (the subject says it of themselves). For things in the past use the infinitive Perfekt: haben / sein at the end after the participle.',
    examples: [
      'Der Koch soll sehr berühmt sein.',
      'Er will das nie gesagt haben.',
      'Die Suppe soll sehr gesund sein.',
    ],
  },
  'consecutive-connectors': {
    title: 'Expressing consequences',
    rule: 'sodass / so … dass start a clause with the verb at the end. In a new main clause folglich, infolgedessen, somit and daher are followed by the verb. zu … , als dass + Konjunktiv II means “too … to”: Es ist zu spät, als dass wir noch helfen könnten.',
    examples: [
      'Er hatte kaum Zeit, folglich musste er absagen.',
      'Es regnete so stark, dass das Fest ausfiel.',
      'Die Miete ist zu hoch, als dass ich sie zahlen könnte.',
    ],
  },
  'irgend-pronouns': {
    title: 'irgend-, manche, sämtliche',
    rule: 'irgend- makes a word indefinite: irgendwer, irgendetwas, irgendwo, irgendein. For quantities use einige, manche, mehrere, etliche, sämtliche (all) or jeglich-; after them adjectives take plural endings: manche junge Leute, einige gute Ideen.',
    examples: [
      'Hat irgendjemand meinen Schlüssel gesehen?',
      'Manche Menschen trainieren täglich.',
      'Sämtliche Kosten werden erstattet.',
    ],
  },
  'modal-clauses': {
    title: 'How? By what means?',
    rule: 'indem (by …ing) and dadurch, dass give the means in a clause with the verb at the end. Short forms: durch + accusative, mithilfe von + dative, mittels + genitive. ohne … zu / ohne dass name what is missing.',
    examples: [
      'Man bleibt fit, indem man regelmäßig trainiert.',
      'Er verbesserte sich dadurch, dass er jeden Tag übte.',
      'Mithilfe einer App zählt sie ihre Schritte.',
    ],
  },
  'extended-participle': {
    title: 'The extended participle',
    rule: 'Before a noun a participle can carry extra information: article + information + participle with adjective ending + noun. Partizip I (-d) = at the same time (die lachenden Kinder), Partizip II = finished or passive (das in Köln gegründete Unternehmen). Check by turning it into a relative clause.',
    examples: [
      'das vom Kunden bestellte Produkt',
      'die an der Uni studierenden Frauen',
      'ein seit Jahren geplantes Projekt',
    ],
  },
  'adversative-connectors': {
    title: 'Expressing contrast',
    rule: 'während and wohingegen start a clause with the verb at the end. dagegen, hingegen, jedoch and demgegenüber begin a main clause, so the verb follows them directly. im Gegensatz zu takes the dative; einerseits … andererseits weighs two sides.',
    examples: [
      'Er mag Berge, wohingegen sie das Meer liebt.',
      'Sie lebt in der Stadt, er hingegen wohnt auf dem Land.',
      'Im Gegensatz zu Wien ist Graz ruhiger.',
    ],
  },
  'concessive-advanced': {
    title: 'Despite that: concessive connectors',
    rule: 'obwohl, obgleich, wenngleich and auch wenn start clauses with the verb at the end. dennoch and trotzdem open a main clause: verb second. zwar … aber / jedoch concede a point before the counter-argument. trotz and ungeachtet take the genitive.',
    examples: [
      'Wenngleich es teuer ist, kaufe ich es.',
      'Es regnete, dennoch gingen wir spazieren.',
      'Er ist zwar jung, aber sehr erfahren.',
    ],
  },
  'perfekt-double-infinitive': {
    title: 'Perfekt with a double infinitive',
    rule: 'With modal verbs and with hören, sehen, lassen + infinitive the Perfekt uses the infinitive instead of the participle: Ich habe ihn kommen hören. In a subordinate clause haben stands before the two infinitives: …, weil ich ihn habe kommen hören.',
    examples: [
      'Wir haben das Auto reparieren lassen.',
      'Ich habe sie singen hören.',
      'Er sagte, dass er hat gehen müssen.',
    ],
  },
  'adjective-prepositions': {
    title: 'Adjectives with fixed prepositions',
    rule: 'Many adjectives need a fixed preposition and case: stolz auf + Akk., zufrieden mit + Dat., abhängig von + Dat., verantwortlich für + Akk., interessiert an + Dat., bereit zu + Dat. Questions use wo(r)-: Worauf bist du stolz?',
    examples: [
      'Sie ist stolz auf ihre Tochter.',
      'Wir sind mit dem Service zufrieden.',
      'Er ist von seinen Eltern abhängig.',
    ],
  },
  'modal-assumption': {
    title: 'Assumptions with modal verbs',
    rule: 'Present: muss (sure), dürfte (probably), könnte (maybe) + infinitive. Past: modal + infinitive Perfekt: Er muss es vergessen haben. kann nicht … sein means it is impossible. Add wohl or vielleicht for a weaker guess.',
    examples: [
      'Er muss krank sein.',
      'Sie dürfte schon abgereist sein.',
      'Das kann nicht stimmen.',
    ],
  },
  // ---- B1.2 ----
  'je-desto': {
    title: 'je … desto / umso',
    rule: 'je + comparative starts a subordinate clause (verb at the end). desto or umso + comparative starts the main clause, and its verb comes right after the comparative word group.',
    examples: [
      'Je mehr ich arbeite, desto müder bin ich.',
      'Je früher wir anfangen, umso schneller sind wir fertig.',
    ],
  },
  'als-ob': {
    title: 'als ob + Konjunktiv II',
    rule: 'als ob (as if) compares with something that is not true. It starts a subordinate clause with the verb at the end, usually in the Konjunktiv II (wäre, hätte, würde + infinitive, or hätte / wäre + participle for the past).',
    examples: [
      'Er tut so, als ob er alles wüsste.',
      'Du siehst aus, als ob du nicht geschlafen hättest.',
    ],
  },
  'participles-as-adjectives': {
    title: 'Participles as adjectives',
    rule: 'Partizip I (infinitive + d: lachend) describes something happening at the same time: das lachende Kind. Partizip II (gekocht, repariert) describes something finished or passive: das reparierte Handy. Before a noun both take normal adjective endings.',
    examples: [
      'ein schlafender Hund · die steigenden Preise',
      'das gekochte Ei · ein gebrauchtes Fahrrad',
    ],
  },
  'modal-particles': {
    title: 'doch, ja, mal, denn, eigentlich',
    rule: 'Modal particles add a tone, not facts. denn makes questions friendlier, mal and doch soften requests, ja marks something both speakers know, doch also shows surprise or protest, eigentlich (actually) changes the topic or limits a statement. They come after the verb and are not stressed.',
    examples: ['Was machst du denn hier?', 'Komm doch mal vorbei!', 'Das weißt du ja.'],
  },
  'indem-ohne-dass': {
    title: 'indem, ohne dass, statt dass',
    rule: 'indem (by …ing) says how something is done. ohne dass / ohne … zu (without …ing) says what does not happen, statt dass / statt … zu (instead of) names the alternative. All start a clause with the verb at the end; use zu when both parts have the same subject.',
    examples: [
      'Man hilft, indem man Zeit spendet.',
      'Er ging, ohne dass jemand es merkte.',
      'Sie half, statt nur zu reden.',
    ],
  },
  'passive-past': {
    title: 'Passive in the past',
    rule: 'Präteritum passive: wurde + participle (Die Mauer wurde 1961 gebaut.). Perfekt passive: ist + participle + worden – worden, not geworden. The doer is added with von + dative, a cause with durch + accusative.',
    examples: [
      'Die Mauer wurde 1961 gebaut.',
      'Die Grenze ist 1989 geöffnet worden.',
      'Das Gesetz wurde vom Parlament beschlossen.',
    ],
  },
  'relative-wo-was': {
    title: 'Relative clauses with wo and was',
    rule: 'wo refers to a place (die Stadt, wo …) and can replace in dem / in der. was refers to alles, nichts, etwas, vieles, das (pronoun), to a superlative used as a noun (das Beste, was …) or to a whole clause. The verb goes to the end.',
    examples: [
      'Das ist die Stadt, wo ich geboren bin.',
      'Alles, was du brauchst, ist hier.',
      'Er kam pünktlich, was mich überraschte.',
    ],
  },
  'nicht-position': {
    title: 'Where does nicht go?',
    rule: 'To negate the whole sentence, nicht goes as far to the end as possible, but before the second verb part, before most adverbs of manner and place, and before prepositional objects. To negate one word, nicht stands right before it (often with sondern).',
    examples: [
      'Ich kenne den Künstler nicht.',
      'Das Stück hat mir nicht gefallen.',
      'Nicht das Bild, sondern der Rahmen ist alt.',
    ],
  },
  'consecutive-clauses': {
    title: 'sodass and so … dass',
    rule: 'sodass and so … dass give a consequence (so that, with the result that). Both start a subordinate clause with the verb at the end. With so … dass, so stands before an adjective in the main clause.',
    examples: [
      'Es regnete stark, sodass das Fest ausfiel.',
      'Der Vortrag war so lang, dass alle müde wurden.',
    ],
  },
  // ---- B2.1 ----
  'nouns-with-prepositions': {
    title: 'Nouns and adjectives with prepositions',
    rule: 'Many nouns and adjectives need a fixed preposition, and it decides the case: die Angst vor + dative, das Interesse an + dative, der Wunsch nach + dative, stolz auf + accusative. Learn the preposition with the word. Before a clause use da(r)-: Ich bin stolz darauf, dass …',
    examples: [
      'die Angst vor dem Alleinsein · das Interesse an Kunst',
      'Sie ist stolz auf ihre Tochter. · Er ist mit dem Ergebnis zufrieden.',
      'Ich bin stolz darauf, dass du es geschafft hast.',
    ],
  },
  'middle-field': {
    title: 'Order in the Mittelfeld',
    rule: 'Between the verb in position 2 and the final verb part, adverbials usually go time – reason – manner – place. Pronouns come before nouns; two pronouns: accusative before dative (Er schenkt ihn ihr); two nouns: dative before accusative.',
    examples: [
      'Ich fahre morgen wegen des Termins mit dem Zug nach Berlin.',
      'Er schenkt ihr einen Ring. · Er schenkt ihn ihr.',
    ],
  },
  'konjunktiv-1': {
    title: 'Reported speech: Konjunktiv I',
    rule: 'Reports and news repeat what somebody else said with Konjunktiv I: stem + -e, -est, -e, -en, -et, -en (sein: er sei). If the form looks like the present (sie haben, wir kommen), use Konjunktiv II instead (sie hätten, sie kämen). In speaking the indicative is common.',
    examples: [
      'Die Forscherin sagt, man solle weniger Fleisch essen.',
      'Er sagte, er sei müde und habe keine Zeit.',
      'Sie sagten, sie hätten viel zu tun.',
    ],
  },
  'causal-expressions': {
    title: 'Giving reasons: aufgrund, dank, da',
    rule: 'Besides weil and wegen: da starts a subordinate clause (often at the beginning); aufgrund, infolge and angesichts take the genitive; dank names a positive reason; aus and vor + noun without an article give emotional reasons (aus Angst, vor Müdigkeit). deshalb and daher start a main clause.',
    examples: [
      'Aufgrund des Lärms konnte ich nicht schlafen.',
      'Dank des Trainings fühle ich mich fitter.',
      'Da ich Rückenschmerzen habe, mache ich Yoga.',
    ],
  },
  assumptions: {
    title: 'Making assumptions',
    rule: 'To say what is probably true, use Futur I for the present (Er wird zu Hause sein) and Futur II for the past: werden + participle + haben/sein (Er wird den Zug verpasst haben). wohl, sicher and vermutlich often join in. müssen and dürfte also express a strong assumption.',
    examples: [
      'Sie wird schon schlafen.',
      'Er wird den Bus verpasst haben.',
      'Das muss ein Missverständnis gewesen sein.',
    ],
  },
  'es-dass': {
    title: 'es and dass-clauses',
    rule: 'es can point ahead to a dass-clause or infinitive clause: Ich finde es schade, dass du gehst. If the clause comes first, es disappears: Dass du gehst, finde ich schade. With a verb + preposition use darauf, darüber …: Ich warte darauf, dass … With the same subject use an infinitive with zu.',
    examples: [
      'Ich finde es schade, dass du schon gehst.',
      'Ich verlasse mich darauf, dass du kommst.',
      'Ich hoffe, dich bald zu sehen.',
    ],
  },
  'state-passive': {
    title: 'Zustandspassiv: sein + participle',
    rule: 'werden + participle describes a process (Die Tür wird geschlossen), sein + participle describes the result (Die Tür ist geschlossen). The agent is rarely named; if so, von names a person and durch a cause or means.',
    examples: [
      'Die Tür wird geschlossen. → Die Tür ist geschlossen.',
      'Der Bericht ist schon geschrieben.',
      'Das Dach wurde durch den Sturm beschädigt. Jetzt ist es beschädigt.',
    ],
  },
  'temporal-connectors': {
    title: 'solange, sobald, ehe, seitdem',
    rule: 'solange = for as long as, sobald = as soon as, ehe = bevor (before), seitdem = since then, sooft = whenever. All start a subordinate clause, so the conjugated verb goes to the end. If the clause comes first, the main clause continues with the verb in position 1.',
    examples: [
      'Solange es regnet, bleibe ich zu Hause.',
      'Sobald ich fertig bin, rufe ich dich an.',
      'Seitdem er in Berlin wohnt, geht er oft ins Museum.',
    ],
  },
  'noun-verb-phrases': {
    title: 'Noun-verb phrases',
    rule: 'Formal German often replaces a single verb with a fixed noun + verb phrase: eine Entscheidung treffen (entscheiden), zur Verfügung stellen, in Anspruch nehmen, in Frage kommen. The noun carries the meaning, the verb is fixed. The verb is conjugated as usual and goes to the end in subordinate clauses.',
    examples: [
      'Wir treffen morgen eine Entscheidung.',
      'Dieses Angebot kommt für mich nicht in Frage.',
      'Der Verein stellt Räume zur Verfügung.',
    ],
  },
  'relative-wer': {
    title: 'wer / wen / wem … clauses',
    rule: 'wer, wen, wem start a clause about people in general (“whoever”). The case of wer/wen/wem is decided by the verb inside that clause; the main clause often continues with der, den or dem. Verb at the end of the wer-clause.',
    examples: [
      'Wer zu spät kommt, muss draußen warten.',
      'Wem die Miete zu hoch ist, der sucht eine Genossenschaft.',
      'Wen die Nachbarn stören, der sollte mit ihnen reden.',
    ],
  },
  'conditional-b2': {
    title: 'falls, sofern and clauses without wenn',
    rule: 'falls and sofern (provided that) are formal alternatives to wenn. You can also drop wenn and put the verb first: Hätte ich mehr Zeit, würde ich reisen. Without a clause: bei + dative (bei Regen). andernfalls and ansonsten (otherwise) start a main clause with the verb next.',
    examples: [
      'Sofern kein Einspruch kommt, gilt der Vertrag.',
      'Hätten wir mehr Platz, würden wir umziehen.',
      'Zahlen Sie pünktlich. Andernfalls müssen Sie eine Gebühr zahlen.',
    ],
  },
  'text-cohesion': {
    title: 'Reference words that link sentences',
    rule: 'da(r)- + preposition (dadurch, dafür, damit, darüber, dabei) points back to something just mentioned. It must match the preposition of the verb: sich ärgern über → darüber. Use it to link sentences without repeating words.',
    examples: [
      'Der Akku ist leer. Dadurch schaltet sich das Gerät aus.',
      'Viele Jugendliche spielen online. Darüber streiten sie oft mit ihren Eltern.',
      'Sie hat einen Podcast gegründet. Damit erreicht sie viele Menschen.',
    ],
  },
  'passive-alternatives': {
    title: 'Passive alternatives',
    rule: 'Instead of werden + participle you can use sich lassen + infinitive (can be done), sein + zu + infinitive (can or must be done), adjectives in -bar (erklärbar) or man. The meaning is often “possible” or “necessary”, not just a plain passive.',
    examples: [
      'Das Problem lässt sich lösen.',
      'Die Aufgabe ist leicht zu lösen.',
      'Der Antrag ist bis Freitag abzugeben.',
    ],
  },
  'auch-wenn': {
    title: 'auch wenn, selbst wenn, zwar … aber',
    rule: 'auch wenn (even if) and selbst wenn (even if, a less likely case) start a subordinate clause with the verb at the end. zwar … aber/jedoch concedes in the first clause and contrasts in the second. dennoch and allerdings are adverbs with the verb next.',
    examples: [
      'Auch wenn es regnet, machen wir einen Ausflug.',
      'Selbst wenn ich Zeit hätte, käme ich nicht mit.',
      'Die Stadt ist zwar teuer, aber wunderschön.',
    ],
  },
  adversative: {
    title: 'Contrasts: während, dagegen, hingegen',
    rule: 'To contrast two facts, während (whereas) starts a subordinate clause. dagegen, hingegen and jedoch are adverbs: they take position 1, or come after the verb, and the verb stays in position 2. aber and doch stand in position 0.',
    examples: [
      'Während die einen online einkaufen, gehen die anderen lieber in den Laden.',
      'Die Preise steigen. Die Löhne bleiben dagegen gleich.',
      'Der Norden ist reich. Der Süden hat hingegen Probleme.',
    ],
  },
  nominalisation: {
    title: 'Nominalisation: verbs and adjectives as nouns',
    rule: 'Formal texts turn verbs and adjectives into nouns: -ung (entscheiden → die Entscheidung), no suffix (steigen → der Anstieg), infinitive (lesen → das Lesen), -keit/-heit (möglich → die Möglichkeit). The subject becomes a genitive or a von-phrase: die Entscheidung des Chefs.',
    examples: [
      'Man entscheidet → die Entscheidung',
      'Die Preise steigen. → der Anstieg der Preise',
      'Es ist möglich. → die Möglichkeit',
    ],
  },
  // ---- C1.2 ----
  'passive-substitutes': {
    title: 'Passive substitutes',
    rule: 'Instead of werden + participle, German uses: sein + zu + infinitive (Das ist zu beweisen = kann bewiesen werden), -bar / -lich adjectives (lösbar), sich lassen + infinitive (Das lässt sich lösen), bekommen + participle (Er bekam das Geld überwiesen) and the gerundive (die zu lösende Aufgabe).',
    examples: [
      'Der Fehler ist leicht zu beheben. = kann leicht behoben werden',
      'Das Problem lässt sich nicht lösen.',
      'Sie bekommt die Rechnung zugeschickt.',
    ],
  },
  'participial-clauses': {
    title: 'Participles and participial clauses',
    rule: 'Present participle (-d) = ongoing, past participle = finished or passive: die steigenden Preise, das gelöste Problem. An extended attribute puts everything between article and noun: die von der Bank gewährte Hilfe. A participial phrase can replace a clause: Am Ziel angekommen, ruhte er sich aus.',
    examples: [
      'die wachsende Stadt · das gelöste Rätsel',
      'der von Forschern entwickelte Test',
      'Müde vom Tag, ging sie früh ins Bett.',
    ],
  },
  'written-prepositions': {
    title: 'aufgrund, infolge, anhand …',
    rule: 'Formal German uses prepositions with the genitive: aufgrund, infolge, angesichts, anlässlich, bezüglich, hinsichtlich, mithilfe, anhand, zugunsten, seitens, innerhalb, außerhalb, oberhalb, unterhalb. After them the noun is genitive: des/der + noun (-(e)s for masculine and neuter).',
    examples: [
      'Aufgrund des Regens fiel das Fest aus.',
      'Anhand der Daten lässt sich das belegen.',
      'Hinsichtlich der Kosten gibt es keine Bedenken.',
    ],
  },
  'advanced-connectors': {
    title: 'Advanced connectors',
    rule: 'Adverbs like allerdings, vielmehr, folglich, andernfalls, infolgedessen, mittlerweile take position 1 and the verb follows. Conjunctions like sofern, falls, wenngleich, indem, sodass, ohne dass, dadurch, dass send the verb to the end of their clause.',
    examples: [
      'Das Angebot ist gut; allerdings ist es teuer.',
      'Sofern es Ihnen passt, kommen wir morgen.',
      'Sie sparte, indem sie auf das Auto verzichtete.',
    ],
  },
  'adjective-complements': {
    title: 'Adjectives with prepositions',
    rule: 'Many adjectives and participles need a fixed preposition and a case, just like verbs: stolz auf (+ Akk.), abhängig von (+ Dat.), angewiesen auf (+ Akk.), bereit zu (+ Dat.), überzeugt von (+ Dat.). Learn them with the case; with a clause use da(r)- + preposition: Ich bin stolz darauf, dass …',
    examples: [
      'Sie ist stolz auf ihre Arbeit.',
      'Wir sind darauf angewiesen, dass alle mithelfen.',
      'Er ist von dem Plan überzeugt.',
    ],
  },
  'infinitive-perfect': {
    title: 'Infinitive in the past',
    rule: 'To say that an action in the infinitive clause happened earlier, use the Partizip II + haben or sein + zu at the end: ohne gefragt zu haben, (an)statt gekommen zu sein, Er behauptet, das Buch gelesen zu haben.',
    examples: [
      'Er ging, ohne sich verabschiedet zu haben.',
      'Sie behauptet, nie dort gewesen zu sein.',
      'Ich bin froh, dich getroffen zu haben.',
    ],
  },
  'modality-verbs': {
    title: 'Modality verbs with zu',
    rule: 'Some verbs behave like modal verbs but take an infinitive with zu: scheinen zu (seem), drohen zu (threaten), pflegen zu (usually do), vermögen zu (be able), haben zu / sein zu (must / can be). The past is formed with the infinitive in the past: Er scheint gegangen zu sein.',
    examples: [
      'Das Projekt droht zu scheitern.',
      'Er pflegt montags früh zu kommen.',
      'Sie scheint die Aufgabe verstanden zu haben.',
    ],
  },
  'conditional-clauses': {
    title: 'Conditions without wenn',
    rule: 'A condition can be expressed by moving the verb to position 1: Sollte es Probleme geben, … (if there should be) · Hätte ich Zeit, würde ich helfen. · Wäre er pünktlich gewesen, … Other links: es sei denn, (dass) (unless), vorausgesetzt, (dass) (provided that), selbst wenn (even if).',
    examples: [
      'Sollte es Probleme geben, rufen Sie an.',
      'Hätte ich Zeit gehabt, wäre ich gekommen.',
      'Wir beginnen pünktlich, es sei denn, der Chef verspätet sich.',
    ],
  },
  'quantities-graphs': {
    title: 'Describing numbers and graphs',
    rule: 'Shares: die Hälfte, ein Drittel, jeder Vierte. Approximation: rund, knapp, etwa, über. Change: steigen / sinken um (the difference) or auf (the new value), von … auf …; sich verdoppeln. Comparison: im Vergleich zu (+ Dat.), doppelt so hoch wie.',
    examples: [
      'Der Anteil stieg von 5 % auf 12 %.',
      'Die Zahl wuchs um 20 %.',
      'Knapp ein Drittel der Betriebe arbeitet ökologisch.',
    ],
  },
  'c21-word-formation': {
    title: 'Suffixes and prefixes',
    rule: '-bar = can be …ed (lösbar), -los = without (hilflos), -reich / -voll = rich in (erfolgreich), -sam / -haft = having the quality (aufmerksam, fehlerhaft), -mäßig = according to (regelmäßig). Nouns: -keit/-heit/-ung/-schaft/-nis (all feminine except -nis, which is often neuter).',
    examples: [
      'lösen → lösbar · Hilfe → hilflos · Erfolg → erfolgreich',
      'offen → die Offenheit · verständigen → die Verständigung',
      'un-, miss-, ur-: unklar, missverstehen, uralt',
    ],
  },
  'c21-noun-verb': {
    title: 'Noun-verb combinations',
    rule: 'Fixed pairs of a noun and a verb carry the meaning of a single verb in formal writing: Kritik üben (kritisieren), in Betracht ziehen (erwägen). The verb is often only a carrier and the noun cannot be swapped or changed freely, so learn them as a block. Passive meaning: zur Verfügung stehen.',
    examples: [
      'Wir ziehen diese Möglichkeit in Betracht.',
      'Die Firma stellt Mitarbeitern Räume zur Verfügung.',
      'Er übte scharfe Kritik an dem Plan.',
    ],
  },
  'c21-contrast-cause': {
    title: 'Contrast and cause clauses',
    rule: 'während / wohingegen = whereas (contrast), (an)statt dass = instead of, zumal = especially as (an added reason), dadurch, dass = because of the fact that. All are subordinating: the finite verb goes to the end. nämlich cannot start a sentence; it gives a reason in a main clause.',
    examples: [
      'Sie spart, während er jeden Cent ausgibt.',
      'Wir sollten warten, zumal die Zahlen unklar sind.',
      'Er ist müde. Er hat nämlich kaum geschlafen.',
    ],
  },
  'c21-consecutive': {
    title: 'Formal result clauses',
    rule: 'derart / dermaßen / so + adjective … dass stresses the degree and the result; the dass-clause ends with the verb. In a main clause, folglich, infolgedessen, somit, mithin and demnach draw a conclusion: they take position 1, the verb is second.',
    examples: [
      'Das Netz war derart langsam, dass die Konferenz abbrach.',
      'Die Daten fehlen. Folglich lässt sich nichts beweisen.',
      'Die Kosten sinken. Somit wird die Technik erschwinglich.',
    ],
  },
  'c21-futur-2': {
    title: 'Futur II',
    rule: 'werden + participle + haben/sein at the end. It expresses that something will be finished by a future time (Bis 2040 werden wir …gelöst haben) or a guess about the past (Er wird es vergessen haben = he has probably forgotten it).',
    examples: [
      'Bis Freitag werde ich den Bericht geschrieben haben.',
      'Sie wird den Zug verpasst haben.',
      'In zehn Jahren wird sich viel verändert haben.',
    ],
  },
  'c21-reported-speech': {
    title: 'Konjunktiv I (reported speech)',
    rule: 'Reported speech uses Konjunktiv I: stem + -e, -est, -e, -en, -et, -en (er habe, sie komme, sei for sein). If it looks like the indicative (ich/wir/sie: haben), use Konjunktiv II instead (sie hätten). Past events: sei/habe + participle. Typical in news reports.',
    examples: [
      'Der Minister sagte, er habe keine Kenntnis davon.',
      'Die Forscher erklärten, die Methode sei sicher.',
      'Sie sagten, sie hätten keine Zeit gehabt.',
    ],
  },
  'c21-nominal-style': {
    title: 'Nominal style',
    rule: 'Formal texts replace clauses by prepositional phrases: weil → wegen / aufgrund + genitive, obwohl → trotz + genitive, indem → durch + accusative, wenn → bei + dative, nachdem → nach + dative, ohne zu → ohne + noun. The verb becomes a noun (verzögern → die Verzögerung).',
    examples: [
      'Weil der Zug Verspätung hatte, … → Aufgrund der Verspätung des Zuges …',
      'Indem man spart, … → Durch Sparen …',
      'Er schrieb, ohne zu zögern. → Er schrieb ohne Zögern.',
    ],
  },
  'c21-unreal': {
    title: 'Unreal comparisons and hindsight',
    rule: 'als ob / als wenn + Konjunktiv II (verb at the end), or als + verb in position 2: Er tut, als ob er schliefe / als schliefe er. Unreal conditions can drop wenn: Hätte ich das gewusst, wäre ich gekommen. Criticism after the fact: hätte + infinitive + modal infinitive (Du hättest anrufen müssen).',
    examples: [
      'Sie tut so, als ob sie nichts wüsste.',
      'Hätte ich das gewusst, wäre ich früher gekommen.',
      'Wir hätten das früher entscheiden sollen.',
    ],
  },
  'c21-text-cohesion': {
    title: 'Linking sentences',
    rule: 'Pronominal adverbs (dabei, dadurch, dafür, daraufhin) and connectors (zudem, außerdem, hingegen, demgegenüber, ferner) tie sentences together without repeating nouns. Most take position 1 and the verb follows directly. da(r)- + preposition refers to the whole sentence before.',
    examples: [
      'Er sanierte das Haus. Dabei entdeckte er alte Fresken.',
      'Das Konzept überzeugt. Zudem ist es günstig.',
      'Die Preise stiegen. Daraufhin kauften weniger Leute.',
    ],
  },
  'c21-concession': {
    title: 'Concession in writing',
    rule: 'wenngleich, obgleich, wenn auch = although (verb at the end). allerdings, freilich, indes = however (main clause, verb after it). so … auch + adjective = however … (So klug er auch ist, …). Use them to admit a point before you weigh it.',
    examples: [
      'Wenngleich der Plan mutig ist, bleibt das Risiko hoch.',
      'Das stimmt, allerdings fehlen die Belege.',
      'So gut die Idee auch klingt, sie ist zu teuer.',
    ],
  },
  // ---- C2.2 ----
  'c22-participial-attributes': {
    title: 'Participles before nouns',
    rule: 'Partizip I (infinitive + d) is active and simultaneous: die strahlende Farbe = die Farbe, die strahlt. Partizip II usually has a passive, completed meaning: das gemalte Bild = das Bild, das gemalt wurde. Both take adjective endings and can be extended by details placed before them.',
    examples: [
      'die steigenden Preise · das restaurierte Gemälde',
      'das vom Künstler 1912 gemalte Bild',
      'der seit Jahren geschlossene Saal',
    ],
  },
  'c22-subjective-modals': {
    title: 'Modal verbs that judge or report',
    rule: 'With an infinitive (or a perfect infinitive: gelesen haben) modal verbs report or assess: er soll = it is said that he; er will = he claims; er muss = surely; er dürfte / könnte = probably / perhaps; er kann nicht = surely not. Past reference: modal + participle + haben / sein.',
    examples: [
      'Der Autor soll zehn Jahre an dem Roman gearbeitet haben.',
      'Sie will das Buch nie gelesen haben.',
      'Das muss ein Irrtum gewesen sein.',
    ],
  },
  'c22-passive-forms': {
    title: 'Passive in every tense',
    rule: 'Vorgangspassiv = werden + participle (the process): wurde gebaut, ist gebaut worden (worden, not geworden), wird gebaut werden. Zustandspassiv = sein + participle (the resulting state): Das Tor ist geöffnet. With a modal verb: Das muss geprüft werden.',
    examples: [
      'Das Denkmal wurde 1895 enthüllt.',
      'Es ist saniert worden.',
      'Das Museum ist montags geschlossen.',
    ],
  },
  'c22-gerundive': {
    title: 'zu + Partizip I',
    rule: 'zu + Partizip I before a noun means "that can or must be …-ed": die zu erwartende Entscheidung = die Entscheidung, die erwartet werden muss. With a separable verb zu sits inside: das abzuschließende Verfahren. In predicates the same idea is sein + zu + infinitive: Der Antrag ist zu prüfen.',
    examples: [
      'die zu erwartende Entscheidung',
      'das nicht zu unterschätzende Risiko',
      'Die Frist ist einzuhalten.',
    ],
  },
  'c22-formal-genitive': {
    title: 'Formal genitive prepositions',
    rule: 'Written and official German uses many prepositions with the genitive: angesichts (in view of), infolge (as a result of), aufgrund (because of), hinsichtlich (regarding), seitens (on the part of), zwecks (for the purpose of), mittels (by means of), zugunsten (in favour of), anstelle (instead of).',
    examples: [
      'angesichts der steigenden Kosten',
      'infolge eines Formfehlers · seitens der Behörde',
      'zugunsten der Kläger',
    ],
  },
  'c22-prefix-verbs': {
    title: 'Separable or inseparable?',
    rule: 'über-, unter-, um-, durch-, hinter- and wider- can be separable (stressed prefix, literal meaning) or inseparable (stressed stem, figurative meaning, no ge- in the participle). Compare: Er setzt uns über (ferries us across) with Er übersetzt den Text (translates).',
    examples: [
      'Sie fährt das Schild um. · Sie umfährt die Baustelle.',
      'Er stellt sich unter. · Er unterstellt ihr Absicht.',
    ],
  },
  'c22-passive-alternatives': {
    title: 'Ways to avoid the passive',
    rule: 'Instead of werden + participle you can use man (Man löst das Problem), sich lassen + infinitive (Das lässt sich lösen = can be solved), sein + zu + infinitive (Das ist zu lösen), an adjective in -bar or -lich (lösbar, verständlich) or bekommen + participle (Er bekommt das Buch geschenkt).',
    examples: [
      'Das Problem lässt sich lösen.',
      'Der Vertrag ist bis Freitag zu unterschreiben.',
      'Die Regel ist nicht nachvollziehbar.',
    ],
  },
  'c22-nuance-particles': {
    title: 'Modal particles and adverbs',
    rule: 'Particles colour a sentence without changing what it says: doch (contrary to expectation), ja (as you know), eben / halt (it cannot be changed), wohl (probably), eigentlich (actually), schon (admittedly), immerhin (at least). They are unstressed, never stand first and cannot be negated.',
    examples: ['Das ist ja interessant!', 'Das ist eben so.', 'Du hast es doch versprochen!'],
  },
  // ---- French C1.2 ---------------------------------------------------------------------------
  'fr-c12-participe-present': {
    title: 'The present participle (-ant)',
    rule: 'Take the nous form of the present, drop -ons and add -ant: jouons → jouant, finissons → finissant, faisons → faisant. Three verbs are irregular: être → étant, avoir → ayant, savoir → sachant. The participle never agrees; it replaces a qui clause or gives a reason.',
    examples: [
      'Je cherche un joueur connaissant les règles. (= qui connaît)',
      'Étant endetté, il a vendu sa voiture. (= comme il était endetté)',
      'Ayant tout perdu, elle a arrêté de jouer.',
    ],
  },
  'fr-c12-gerondif': {
    title: 'The gérondif: en + -ant',
    rule: 'en + the -ant form says how or when something happens: by doing it (means), while doing it (simultaneity), or if you do it (condition). It never agrees, and its subject is the subject of the main verb. tout en … -ant stresses that two things happen together, often in contrast.',
    examples: [
      'On apprend les règles en jouant.',
      'Il a perdu gros en jouant au casino.',
      'Elle travaille tout en écoutant de la musique.',
    ],
  },
  'fr-c12-adjectif-verbal': {
    title: 'Adjectif verbal or participe présent?',
    rule: 'The adjectif verbal describes a noun and agrees with it: une partie passionnante, des résultats décevants. The participle is invariable and acts like a verb. Some pairs are spelled differently: fatiguant (participle) / fatigant (adjective), convainquant / convaincant, provoquant / provocant, différant / différent.',
    examples: [
      'Une soirée fatigante. · En se fatiguant trop, il a perdu.',
      'Des arguments convaincants. · En convainquant ses amis, …',
      'Des règles différentes. · Des règles différant de celles-ci …',
    ],
  },
  'fr-c12-registres': {
    title: 'Familier, courant, soutenu',
    rule: 'The same idea has several registers: familier (casual, among friends), courant (neutral, everyday) and soutenu (formal, written). Adapt to the person you talk to and the medium. Familiar speech often drops ne and uses on; formal French uses inversion and richer words.',
    examples: [
      'une bagnole (familier) · une voiture (courant) · une automobile (soutenu)',
      'J’en sais rien. · Je ne sais pas. · Je l’ignore.',
      'On bouffe où ? · On mange où ? · Où souhaitez-vous dîner ?',
    ],
  },
  'fr-c12-questions': {
    title: 'Three ways to ask a question',
    rule: 'Intonation (Tu viens ?) is casual. Est-ce que + normal word order is neutral (Est-ce que tu viens ?). Inversion is formal and written (Viens-tu ?). With il, elle or on after a vowel add -t-: A-t-elle appelé ? With a noun subject: Tes parents sont-ils venus ?',
    examples: [
      'Vous avez des enfants ? · Est-ce que vous avez des enfants ? · Avez-vous des enfants ?',
      'A-t-elle téléphoné ?',
      'Où est-ce que tes grands-parents habitent ?',
    ],
  },
  'fr-c12-reprise-pronominale': {
    title: 'Avoiding repetition with pronouns',
    rule: 'A text picks up what it has said with pronouns: il, elle, ils for subjects, le, la, les, lui, leur for objects, en for de + noun or a quantity, y for à + place or thing, l’un … l’autre to share out two, cela or ça for a whole idea. The pronoun must refer to one clear antecedent.',
    examples: [
      'Marie a 80 ans. Elle vit seule. Je lui rends visite.',
      'Des maisons de retraite, il y en a peu. · Elle vit à la campagne et y est heureuse.',
      'Deux seniors sont venus : l’un est médecin, l’autre ancien maire.',
    ],
  },
  'fr-c12-reprise-nominale': {
    title: 'Avoiding repetition with noun phrases',
    rule: 'A noun phrase can also pick up an earlier word: ce, cet, cette or ces + the same noun, a synonym, a more general word (hyperonym), a description, or a noun that sums up a whole idea (ce phénomène). It adds information and avoids heavy repetition in written French.',
    examples: [
      'Un vieil homme passait. Cet homme portait une canne.',
      'Le papy-boom commence. Ce phénomène démographique coûtera cher.',
      'Victor Hugo est mort en 1885. L’auteur des Misérables avait 83 ans.',
    ],
  },
  'fr-c12-recit-passe': {
    title: 'Imparfait, passé composé, plus-que-parfait',
    rule: 'The imparfait gives the background: states, descriptions, habits. The passé composé gives the events that move the story on. The plus-que-parfait (imparfait of avoir or être + participle) shows what had already happened before another past moment. Together they build a story.',
    examples: [
      'Il pleuvait quand le médecin est arrivé.',
      'Elle avait oublié son ordonnance, alors le pharmacien a appelé.',
      'Chaque matin, il prenait ses cachets.',
    ],
  },
  'fr-c12-passe-simple': {
    title: 'The passé simple',
    rule: 'The passé simple is the tense of written narration: novels, history, tales. You mostly meet the third person. -er verbs: -a, -èrent. -ir verbs: -it, -irent. Many others: -ut, -urent (il eut, il fut, il mourut), or irregular stems (il fit, il vint, il naquit). Learn to recognise it; you rarely say it.',
    examples: [
      'Il ouvrit la porte et entra.',
      'Elle fut surprise. · Ils eurent peur.',
      'Napoléon naquit en 1769. · Louis XIV mourut en 1715.',
    ],
  },
  'fr-c12-modalisation': {
    title: 'Modalisation: how sure are you?',
    rule: 'Modalisation shows how sure the speaker is. Certainty: il est évident / certain que, sans aucun doute, assurément (indicative). Possibility: peut-être que, apparemment (indicative); il se peut que (subjunctive). Doubt: je doute que, il est douteux que, je ne suis pas sûr que (subjunctive).',
    examples: [
      'Il est évident que l’aide arrivera.',
      'Il se peut que nous manquions de bénévoles.',
      'Je doute que cela suffise.',
    ],
  },
  'fr-c12-subjonctif-present': {
    title: 'The present subjunctive',
    rule: 'After que, take the ils form of the present, drop -ent and add -e, -es, -e, -ions, -iez, -ent: que je parle, que nous parlions. Être, avoir, aller, faire and pouvoir are irregular. It follows wishes, necessity, feelings and doubt (vouloir que, il faut que, douter que) and conjunctions like bien que and pour que.',
    examples: [
      'Il faut que nous aidions les réfugiés.',
      'Bien qu’il soit fatigué, il reste.',
      'Je veux qu’elle vienne.',
    ],
  },
  'fr-c12-but': {
    title: 'Expressing purpose',
    rule: 'Same subject: pour, afin de or de façon à + infinitive. New subject: pour que, afin que or de façon à ce que + subjunctive. De peur que (+ subjunctive) gives a purpose to avoid something.',
    examples: [
      'Elle s’entraîne pour gagner.',
      'On installe un écran afin que tout le monde voie le match.',
      'Elle parle bas de peur que l’arbitre l’entende.',
    ],
  },
  'fr-c12-relatifs-composes': {
    title: 'Compound relative pronouns',
    rule: 'After a preposition, a thing is taken up by lequel, laquelle, lesquels or lesquelles (a person: usually qui). With à and de they contract: auquel, auxquels, auxquelles, duquel, desquels, desquelles. Dont replaces de + noun and needs no further preposition.',
    examples: [
      'Le stade dans lequel ils jouent est neuf.',
      'Les épreuves auxquelles elle participe durent trois jours.',
      'Le club dont il est président recrute.',
    ],
  },
  'fr-c12-futur-anterieur': {
    title: 'The futur antérieur',
    rule: 'Avoir or être in the futur simple + past participle: j’aurai fini, elle sera partie. It shows an action that will be finished before another future action or a future date. It follows quand, lorsque, dès que, aussitôt que, une fois que and après que, and d’ici + date.',
    examples: [
      'Quand nous aurons fini le tri, nous sortirons.',
      'D’ici 2040, la ville aura réduit ses émissions.',
      'Elle sera partie avant la fin du débat.',
    ],
  },
  'fr-c12-cause-consequence': {
    title: 'Cause and consequence',
    rule: 'Cause: parce que, puisque (known to both), car, comme (at the start), grâce à (positive), à cause de (negative), en raison de (formal). Consequence: donc, alors, par conséquent, c’est pourquoi, si bien que, tellement … que, si … que. Put the cause after parce que, the effect after donc.',
    examples: [
      'Les récoltes baissent à cause de la canicule.',
      'Il a peu plu, si bien que le fleuve est à sec.',
      'Il est tellement fatigué qu’il s’endort.',
    ],
  },
  'fr-c12-concordance': {
    title: 'Concordance des temps',
    rule: 'After a reporting verb in the past, the reported clause shifts back: present → imparfait, passé composé → plus-que-parfait, futur → conditionnel. With a reporting verb in the present, nothing shifts. Time words change too: demain → le lendemain, hier → la veille.',
    examples: [
      'Il a dit qu’il habitait à Lyon.',
      'Elle a expliqué qu’elle avait visité le musée.',
      'Il a promis qu’il viendrait le lendemain.',
    ],
  },
  'fr-c12-marqueurs-temporels': {
    title: 'Time markers',
    rule: 'Depuis: start of something that continues. Pendant: a finished duration. Il y a: a time ago, counted from now. Dans: a time ahead, counted from now. En: year, month, season, or the time needed to do something. Dès and à partir de: starting point. Jusqu’à: end point.',
    examples: [
      'Ils vivent ici depuis 1990.',
      'Napoléon est mort il y a deux siècles.',
      'Le musée ouvrira dans trois mois.',
    ],
  },
  'fr-c12-concession': {
    title: 'Concession',
    rule: 'Concession admits a fact, then contrasts it. Bien que and quoique + subjunctive; même si + indicative; malgré and en dépit de + noun; avoir beau + infinitive; pourtant, cependant, néanmoins, toutefois between two sentences; certes … mais.',
    examples: [
      'Bien qu’elle soit étrangère, elle se sent chez elle.',
      'Malgré son accent, il se fait comprendre.',
      'Il a beau chercher, il ne trouve rien.',
    ],
  },
  'fr-c12-indefinis': {
    title: 'Indefinite adjectives and pronouns',
    rule: 'Quantity: certains, plusieurs, quelques, la plupart. Totality: tout, tous, toute, chacun, chaque. None: aucun(e), nul, personne, rien (with ne). Quiconque means anyone who. Chacun, aucun and personne are singular; they agree in gender with their noun.',
    examples: [
      'Certains pensent que c’est facile.',
      'Chacun a ses racines.',
      'Aucune solution n’est simple.',
    ],
  },
  'fr-c12-appreciation': {
    title: 'Giving an appreciation',
    rule: 'Praise: j’ai adoré, ça m’a plu. Reservation: plutôt réussi, mais …; correct, sans plus. Criticism: ça m’a ennuyé, c’est prévisible. Je trouve que + indicative; in the negative, the subjunctive is common. Feelings take the subjunctive: je suis ravi que tu aies aimé.',
    examples: [
      'À mon avis, le scénario est brillant.',
      'Je ne trouve pas que ce soit drôle.',
      'Il est plutôt réussi, mais la fin m’a déçu.',
    ],
  },
  'fr-c12-conditionnel': {
    title: 'The conditional',
    rule: 'Future stem + imparfait endings: je serais, nous irions. Uses: polite request (je voudrais), hypothesis (si + imparfait → conditionnel), unconfirmed news (il sortirait en mai). Past conditional (j’aurais dû) = regret, or after si + plus-que-parfait. Never use it right after si.',
    examples: [
      'Je voudrais deux places, s’il vous plaît.',
      'Si j’avais le temps, j’irais au festival.',
      'Si j’avais su, je serais venu.',
    ],
  },
  'fr-c12-prepositions-geo': {
    title: 'Prepositions with places',
    rule: 'Cities: à (à Dakar), de/d’ (de Paris). Feminine countries or those starting with a vowel: en / de (en Belgique, de Suisse). Masculine countries: au / du (au Québec, du Maroc). Plural names: aux / des (aux Antilles, des États-Unis).',
    examples: [
      'Elle vit en Belgique et travaille à Bruxelles.',
      'Il revient du Cameroun.',
      'Ils partent aux Seychelles.',
    ],
  },
  'fr-c12-hypothese': {
    title: 'Expressing a hypothesis',
    rule: 'Si + présent → futur (possible); si + imparfait → conditionnel (unreal now); si + plus-que-parfait → conditionnel passé (unreal past). Never the future or conditional after si. Also: à condition que and à moins que + subjunctive; au cas où + conditional.',
    examples: [
      'Si nous allons à Québec, nous goûterons la poutine.',
      'Si je parlais créole, je comprendrais.',
      'Prends un manteau au cas où il ferait froid.',
    ],
  },
  'fr-c12-connecteurs': {
    title: 'Logical connectors',
    rule: 'Add: de plus, en outre, d’ailleurs. Oppose: en revanche, pourtant, or, certes … mais. Structure: d’abord, ensuite, enfin. Conclude: ainsi, en somme, en définitive. Use one connector per link and put it at the start of the new idea.',
    examples: [
      'Ce plan est efficace ; de plus, il coûte peu.',
      'Certes, l’idée est séduisante, mais elle est irréaliste.',
      'En définitive, je soutiens cette réforme.',
    ],
  },
  'fr-c12-indicatif-subjonctif': {
    title: 'Indicative or subjunctive?',
    rule: 'Indicative: après que, pendant que, tandis que, alors que, parce que, je sais / pense que. Subjunctive: avant que, jusqu’à ce que, sans que, pour que, bien que, il faut que, je doute que. With the same subject use an infinitive: avant de, sans, pour.',
    examples: [
      'Après qu’il a parlé, la salle a applaudi.',
      'Je parlerai jusqu’à ce que vous compreniez.',
      'Il est parti sans nous voir.',
    ],
  },
  // ---- French A1.1 -------------------------------------------------------------------------
  'fr-b11-subjunctive': {
    title: 'The present subjunctive',
    rule: 'After il faut que, il vaut mieux que, vouloir que and other expressions of necessity, wish or feeling, the verb after que is in the subjunctive: take the ils stem and add -e, -es, -e, -ions, -iez, -ent (que je prenne, que nous prenions). Être, avoir, aller, faire, pouvoir, savoir and vouloir have their own stems.',
    examples: [
      'Il faut que tu fasses moins de bruit.',
      'Il faut que nous allions à la réunion.',
      'Il vaut mieux que vous soyez à l’heure.',
    ],
  },
  'fr-b11-obligation': {
    title: 'Must, forbidden, allowed',
    rule: 'Obligation: il faut + infinitive (or il faut que + subjunctive), devoir + infinitive. Ban: il est interdit de, il ne faut pas, on ne doit pas. Permission: on a le droit de, il est permis de, on peut. After de or devoir the verb stays in the infinitive.',
    examples: [
      'Il faut trier les déchets.',
      'Il est interdit de fumer dans l’immeuble.',
      'On a le droit d’inviter des amis.',
    ],
  },
  'fr-b11-advice': {
    title: 'Giving advice',
    rule: 'With the same subject use an infinitive: je te conseille de + infinitive, tu devrais + infinitive, il vaut mieux + infinitive. With a new subject after il vaut mieux use que + subjunctive. Never say conseiller que + present: je te conseille de partir.',
    examples: [
      'Je te conseille de parler à ta voisine.',
      'Tu devrais lire le règlement.',
      'Il vaut mieux que tu parles avant de te plaindre.',
    ],
  },
  'fr-b11-restriction': {
    title: 'ne … que, ne … ni … ni, aucun',
    rule: 'Ne … que means only: Je n’ai qu’une clé (the article stays). Ne … ni … ni … means neither … nor: Je n’ai ni frère ni sœur. Aucun(e) means not one: Je n’ai aucun problème. Rien and personne can be the subject: Personne ne répond. Passé composé: je n’ai rien dit, je n’ai vu personne.',
    examples: [
      'Nous n’avons qu’une clé.',
      'Je n’ai ni balcon ni jardin.',
      'Aucun voisin ne fait de bruit.',
    ],
  },
  'fr-b11-negative-prefixes': {
    title: 'in-, im-, il-, ir-',
    rule: 'The prefix in- turns a word into its opposite. It becomes im- before b, p and m, il- before l and ir- before r: inutile, impossible, illégal, irréel. The spelling follows the sound, not the meaning.',
    examples: ['utile → inutile', 'possible → impossible', 'légal → illégal'],
  },
  'fr-b11-imparfait-pc': {
    title: 'Imparfait or passé composé?',
    rule: 'The imparfait describes the scene, a state or a habit (il faisait beau, j’avais dix ans, chaque été nous allions …). The passé composé tells the events that move the story on (soudain, le téléphone a sonné). Imparfait: nous stem + -ais, -ais, -ait, -ions, -iez, -aient.',
    examples: [
      'Il pleuvait quand je suis sorti.',
      'Chaque été, nous allions chez mamie.',
      'Un jour, elle est arrivée.',
    ],
  },
  'fr-b11-narration': {
    title: 'Connectors of a story',
    rule: 'Words like autrefois, à l’époque and pendant que set the scene and take the imparfait. Un jour, soudain, tout à coup, au moment où, le lendemain and finalement mark the events and usually take the passé composé.',
    examples: [
      'Autrefois, on écrivait des lettres.',
      'Je cuisinais pendant que mon frère lisait.',
      'Soudain, quelqu’un a frappé à la porte.',
    ],
  },
  'fr-b11-reflexive-agreement': {
    title: 'Reflexive verbs in the passé composé',
    rule: 'Pronominal verbs take être. The participle agrees with the reflexive pronoun when it is the direct object: elle s’est levée, ils se sont retrouvés. It does not agree when the pronoun is indirect (se parler, s’écrire, se téléphoner) or when a direct object follows: elle s’est lavé les mains.',
    examples: ['Elle s’est levée tôt.', 'Ils se sont parlé.', 'Elle s’est lavé les mains.'],
  },
  'fr-b11-relatives': {
    title: 'qui, que, dont, où',
    rule: 'A relative pronoun joins two sentences. qui replaces the subject (la collègue qui m’aide), que the direct object (le poste que je cherche), dont replaces de + noun (l’entreprise dont je rêve), où a place or a time (le bureau où je travaille).',
    examples: [
      'Le collègue qui m’a aidé est sympa.',
      'Voilà le projet dont je t’ai parlé.',
      'C’est le bureau où j’ai passé l’entretien.',
    ],
  },
  'fr-b11-opinion': {
    title: 'Giving an opinion',
    rule: 'Give your view with à mon avis, selon moi, il me semble que, je suis convaincu que. Organise it with d’une part … d’autre part. Contrast with par contre or en revanche, and confirm with en effet.',
    examples: [
      'À mon avis, le télétravail fait gagner du temps.',
      'Il gagne moins ; en revanche, il est libre.',
      'En effet, c’est plus calme à la maison.',
    ],
  },
  'fr-b11-purpose': {
    title: 'pour, afin de, pour que',
    rule: 'To say why you do something: pour or afin de + infinitive when the subject is the same (je travaille pour gagner ma vie); pour que or afin que + subjunctive when it changes (je travaille pour que ma famille soit heureuse).',
    examples: [
      'Elle apprend l’anglais afin de trouver un poste.',
      'Il explique le projet pour que tout le monde comprenne.',
      'Je travaille pour que ma famille soit heureuse.',
    ],
  },
  'fr-b11-certainty': {
    title: 'Certainty: indicative or subjunctive',
    rule: 'Certainty takes the indicative: je pense que, je suis sûr que, il est évident que. Doubt, denial or possibility takes the subjunctive: je doute que, je ne pense pas que, il est possible que, il se peut que.',
    examples: [
      'Je pense que c’est utile.',
      'Je ne pense pas que ce soit utile.',
      'Il est possible que nous consommions moins.',
    ],
  },
  'fr-b11-comparison': {
    title: 'plus … que, le plus, meilleur',
    rule: 'Compare with plus / moins / aussi + adjective + que, and plus de / moins de / autant de + noun + que. The superlative adds the article: le / la / les plus. Bon becomes meilleur, bien becomes mieux.',
    examples: [
      'Ce magasin est moins cher que l’autre.',
      'C’est le marché le plus animé de la ville.',
      'Ce vélo est meilleur que l’ancien.',
    ],
  },
  'fr-b11-adj-place': {
    title: 'Place of the adjective',
    rule: 'Most adjectives go after the noun (une voiture rouge). A few short, common ones go before it: beau, bon, petit, grand, jeune, vieux, nouveau, joli, gros, mauvais. Before a masculine noun with a vowel: un bel arbre.',
    examples: ['une jolie robe rouge', 'un bon repas', 'un petit panier'],
  },
  'fr-b11-pqp': {
    title: 'Plus-que-parfait',
    rule: 'The plus-que-parfait says what had already happened before another past moment. Form: imparfait of avoir or être + past participle (j’avais fini, elle était partie). The same verbs take être as in the passé composé.',
    examples: [
      'Quand je suis arrivé, le film avait déjà commencé.',
      'Elle était partie avant moi.',
      'Il n’avait jamais pris l’avion.',
    ],
  },
  'fr-b11-en-y': {
    title: 'The pronouns en and y',
    rule: 'En replaces de + noun or a quantity (j’en viens, j’en ai trois). Y replaces à / in / on + a place or a thing (j’y vais, j’y pense). Both go before the verb, or before the infinitive: je veux y aller.',
    examples: [
      'Tu viens de Dakar ? — Oui, j’en viens.',
      'Tu vas à Paris ? — Oui, j’y vais.',
      'J’en ai trois.',
    ],
  },
  'fr-b11-chronology': {
    title: 'avant de, après avoir, dès que',
    rule: 'Avant de + infinitive (same subject); après avoir / être + participle; dès que + verb (future for a coming event). Il y a + period means ago; depuis + period + present means for/since; au bout de means after (a period).',
    examples: [
      'Avant de partir, j’ai fait ma valise.',
      'Après avoir mangé, elle est sortie.',
      'Je t’appellerai dès que j’arriverai.',
    ],
  },
  'fr-b11-passive': {
    title: 'The passive voice',
    rule: 'Passive = être (in the tense of the active verb) + past participle, agreeing with the subject; the agent follows par. L’article est publié par le journaliste. La rumeur a été démentie. Les résultats seront annoncés.',
    examples: [
      'Le journaliste publie l’article. → L’article est publié par le journaliste.',
      'La rumeur a été démentie.',
      'Les résultats seront annoncés demain.',
    ],
  },
  'fr-b11-nominalisation': {
    title: 'Headlines: verb → noun',
    rule: 'Headlines often replace a verb with a noun: les prix augmentent → l’augmentation des prix. Common endings: -ation / -tion / -sion (création, décision), -ée (arrivée), -ure (ouverture), or irregular nouns (la baisse, la découverte).',
    examples: ['La baisse du chômage', 'L’arrivée du président', 'La découverte d’un virus'],
  },
  'fr-b11-adverbs': {
    title: 'Adverbs in -ment',
    rule: 'Most adverbs are the feminine adjective + -ment: lent → lentement, heureux → heureusement. If the adjective ends in a vowel, add -ment: vrai → vraiment. Adjectives in -ent / -ant give -emment / -amment: évident → évidemment.',
    examples: ['Elle répond rapidement.', 'Évidemment, c’est faux.', 'Il se plaint constamment.'],
  },
  'fr-b11-possessive-pronouns': {
    title: 'le mien, la tienne, les leurs',
    rule: 'A possessive pronoun replaces mon / ton / son + noun and always has an article that agrees with the thing owned: le mien, la mienne, les miens, les miennes (tien, sien, nôtre, vôtre, leur). C’est mon sac. → C’est le mien.',
    examples: [
      'Ton sac est vert, le mien est noir.',
      'Notre jardin est grand, le leur est petit.',
      'Voici mes clés. Où sont les tiennes ?',
    ],
  },
  'fr-b11-wishes': {
    title: 'Wishes and hopes',
    rule: 'Souhaiter que, vouloir que, aimerais que and pourvu que take the subjunctive. Espérer que takes the indicative (often the future): j’espère que tu viendras. With one subject use the infinitive: je rêve de vivre à la campagne.',
    examples: [
      'Je souhaite que tu sois heureux.',
      'J’espère qu’il fera beau.',
      'Pourvu qu’il fasse beau !',
    ],
  },
  'fr-b11-duration': {
    title: 'en, pendant, dans, pour + time',
    rule: 'En + time = how long it takes to finish (en deux heures). Pendant = how long it lasts (pendant trois jours). Dans = a point in the future (dans dix minutes). Pour = planned length after partir or aller (pour une semaine).',
    examples: [
      'J’ai lu ce livre en une soirée.',
      'Il reste pendant trois jours.',
      'Le train part dans dix minutes.',
    ],
  },
  'fr-b11-gerund': {
    title: 'The gerund (en + -ant)',
    rule: 'The gerund is en + the nous stem + -ant (en regardant, en finissant, en faisant). It says how (by doing) or at the same time (while doing). Both actions have the same subject. Irregular: en étant, en ayant, en sachant.',
    examples: [
      'Elle apprend le français en regardant des films.',
      'Je révise en écoutant de la musique.',
      'En travaillant beaucoup, il a réussi.',
    ],
  },
  'fr-b11-participle-avoir': {
    title: 'Participle agreement with avoir',
    rule: 'With avoir, the participle agrees in gender and number with a direct object that comes BEFORE the verb (que, l’, les, quel cours). If the object comes after the verb, there is no agreement: la leçon que j’ai apprise, but j’ai appris la leçon.',
    examples: [
      'La leçon que j’ai apprise est difficile.',
      'Je l’ai vue hier.',
      'Elle a reçu les résultats.',
    ],
  },
  'fr-b11-agreement': {
    title: 'Agree, disagree, nuance',
    rule: 'Agree: tout à fait, je suis d’accord, c’est exact. Disagree: pas du tout, au contraire, je ne suis pas convaincu. Nuance: certes … mais, ça dépend, dans une certaine mesure, d’un côté … de l’autre.',
    examples: [
      'Tout à fait, je suis d’accord.',
      'Au contraire, je pense que c’est faux.',
      'Certes, mais ça dépend des gens.',
    ],
  },
  'fr-b11-cond-news': {
    title: 'Conditional for uncertain news',
    rule: 'The conditional presents news as unconfirmed: Le ministre aurait démissionné. Il y aurait trois blessés. Form: the future stem + imparfait endings (je serais, nous aurions, ils pourraient). The past conditional is aurait / serait + participle.',
    examples: [
      'Le ministre aurait démissionné.',
      'Il y aurait trois blessés, selon un témoin.',
      'Les prix pourraient augmenter.',
    ],
  },
  'fr-b11-se-faire': {
    title: 'se faire + infinitive',
    rule: 'Se faire + infinitive says that something happens to you or that you have it done: je me suis fait voler mon sac, elle s’est fait couper les cheveux, se faire avoir (to be fooled). In the passé composé, fait stays invariable.',
    examples: [
      'Je me suis fait voler mon sac.',
      'Elle s’est fait couper les cheveux.',
      'Il s’est fait avoir.',
    ],
  },
  'fr-b11-doubt-adverbs': {
    title: 'peut-être, sans doute, soi-disant',
    rule: 'Show how sure you are: certainement and sûrement (very sure), sans doute and probablement (probable), peut-être (possible; peut-être que + clause), apparemment, soi-disant and prétendument (distance). Il paraît que takes the indicative, il semblerait que the subjunctive.',
    examples: [
      'Peut-être qu’elle a raison.',
      'Sans doute est-il déjà parti.',
      'Il paraît que la nouvelle est fausse.',
    ],
  },
  'fr-b11-si-hypothesis': {
    title: 'si + présent / imparfait',
    rule: 'A real possibility: si + présent, then the future (or the imperative): S’il fait beau, nous irons. An imagined situation: si + imparfait, then the conditional: Si j’avais le temps, je voyagerais. Never the conditional or the future right after si.',
    examples: [
      'Si tu viens, nous irons au cinéma.',
      'Si j’avais plus de temps, je voyagerais.',
      'Si j’étais toi, j’accepterais.',
    ],
  },
  'fr-b11-feelings': {
    title: 'Feelings: que + subjunctive',
    rule: 'Feelings with a new subject take que + subjunctive: je suis content que tu sois venu, j’ai peur qu’il ne puisse pas, dommage que … With the same subject use de + infinitive: je suis soulagé d’avoir fini, je regrette de ne pas pouvoir venir.',
    examples: [
      'Je suis content que tu sois venu.',
      'Je regrette de ne pas pouvoir venir.',
      'Dommage que tu doives partir.',
    ],
  },
  'fr-b11-regrets': {
    title: 'j’aurais dû, si + plus-que-parfait',
    rule: 'Regrets and reproaches use the past conditional: j’aurais dû t’écouter, tu aurais pu me prévenir. An imagined past: si + plus-que-parfait, then the past conditional: Si j’avais su, je ne serais pas venu. Dû has a circumflex.',
    examples: [
      'Tu aurais dû m’appeler.',
      'Si j’avais su, je ne serais pas venu.',
      'Si seulement il avait écouté !',
    ],
  },
  // English A1.1 – written in Persian for Persian speakers; the examples are English
  'en-be': {
    title: 'am, is, are',
    rule: 'فعل be هم «بودن» است و هم جای «هستم / هستی / است» می‌نشیند: I am، you are، he/she/it is، we are، they are. شکل کوتاه: I’m، you’re، he’s. جمله‌ی انگلیسی همیشه فعل دارد: She is a teacher.',
    examples: [
      'I’m Sara. → من سارا هستم.',
      'He is from Iran. → او ایرانی است.',
      'We are students. → ما دانشجو هستیم.',
    ],
  },
  'en-pronouns': {
    title: 'ضمیرهای فاعلی',
    rule: 'در انگلیسی ضمیر فاعل را نمی‌توان انداخت: «دانشجو هستم» می‌شود I am a student. he برای مرد، she برای زن، it برای چیز و حیوان و they برای چند نفر یا چند چیز است. you هم «تو» است هم «شما».',
    examples: [
      'I live in Tehran. → من در تهران زندگی می‌کنم.',
      'She is my sister. → او (زن)',
      'It is a book. → آن (چیز)',
    ],
  },
  'en-questions': {
    title: 'سؤال کردن',
    rule: 'در سؤال بله/نه جای فعل و فاعل عوض می‌شود: You are Sara. → Are you Sara? پرسش‌واژه اول جمله می‌آید: What’s your name؟ Where are you from؟ How old are you؟ Who is he؟ سؤال‌ها با «؟» تمام می‌شوند.',
    examples: ['Are you a student?', 'Where are you from?', 'What’s your name?'],
  },
  'en-articles': {
    title: 'a, an, the',
    rule: 'a / an یعنی «یک» و فقط پیش از اسم مفرد می‌آید: قبل از صدای صامت a (a book)، قبل از صدای مصوت an (an apple). the برای چیز مشخص است. اسم جمع a ندارد: books، نه a books.',
    examples: [
      'a teacher, an engineer',
      'I have a car. The car is red.',
      'an hour (h خوانده نمی‌شود)',
    ],
  },
  'en-plurals': {
    title: 'جمع بستن',
    rule: 'معمولاً -s اضافه می‌شود: book → books. بعد از s, x, ch, sh حرف es می‌آید: bus → buses. y بعد از صامت به ies تبدیل می‌شود: city → cities. بی‌قاعده: man → men، child → children، person → people.',
    examples: ['one book → two books', 'a bus → three buses', 'a child → four children'],
  },
  'en-possessives': {
    title: 'my, your, Sara’s',
    rule: 'صفت ملکی پیش از اسم می‌آید: my, your, his, her, its, our, their. his مال مرد و her مال زن است، حتی اگر اسم بعدی چیز دیگری باشد. برای نام‌ها ’s می‌گذاریم: Sara’s brother.',
    examples: ['This is my sister.', 'Ali’s father is a doctor.', 'his book · her book'],
  },
  'en-present-simple': {
    title: 'زمان حال ساده',
    rule: 'برای عادت و واقعیت. با I/you/we/they فعل ساده است: I work. با he/she/it یک -s می‌گیرد: she works (go → goes). سؤال و منفی با do / does می‌آید و فعل بدون s می‌ماند: Does she work? She doesn’t work.',
    examples: ['I play football.', 'He plays tennis.', 'Does she play? – No, she doesn’t.'],
  },
  'en-can': {
    title: 'can / can’t',
    rule: 'can یعنی «می‌توانم / بلدم». بعد از آن فعل ساده می‌آید و s سوم‌شخص ندارد: She can swim. منفی can’t است. سؤال با جابه‌جایی ساخته می‌شود و do نمی‌خواهد: Can you swim?',
    examples: ['I can cook.', 'He can’t drive.', 'Can you help me?'],
  },
  'en-would-like': {
    title: 'I’d like …',
    rule: 'برای درخواست مؤدبانه I’d like (= I would like) را به کار ببر: I’d like a coffee, please. I want تند و بی‌ادبانه به گوش می‌رسد. پیشنهاد: Would you like some tea؟ پاسخ: Yes, please. / No, thanks.',
    examples: ['I’d like a coffee, please.', 'Would you like some tea?', 'No, thanks.'],
  },
  'en-there-is': {
    title: 'there is / there are',
    rule: 'برای «وجود دارد»: there is با مفرد، there are با جمع. There is a park. There are two banks. سؤال: Is there a …؟ Are there any …؟ منفی: There isn’t a … / There aren’t any ….',
    examples: ['There is a bank near here.', 'There are two cafés.', 'Is there a bus stop?'],
  },
  'en-time-prepositions': {
    title: 'at, on, in',
    rule: 'at برای ساعت (at 8:00)، on برای روز و تاریخ (on Monday)، in برای ماه، فصل و سال (in July، in 2025) و بخش‌های روز (in the morning). استثنا: at night، at the weekend.',
    examples: ['at 7:30', 'on Friday', 'in the evening'],
  },
  // English A1.2 – written in Persian for Persian speakers; the examples are English
  'en-do-does': {
    title: 'do / does',
    rule: 'در حال ساده برای منفی و سؤال do / does می‌گذاریم و فعل اصلی ساده می‌ماند: I don’t work. Does she work؟ با he/she/it از does و doesn’t استفاده کن. پاسخ کوتاه: Yes, she does. / No, she doesn’t.',
    examples: ['I don’t like tea.', 'Does he live here?', 'Yes, he does. / No, he doesn’t.'],
  },
  'en-frequency-adverbs': {
    title: 'always, often, never',
    rule: 'قیدهای تکرار (always, usually, often, sometimes, never) پیش از فعل اصلی می‌آیند، ولی بعد از be: I often walk. She is never late. «Sometimes» و «every day» می‌توانند اول یا آخر جمله هم بیایند.',
    examples: ['I always drink tea.', 'He is never late.', 'Sometimes I walk to work.'],
  },
  'en-place-prepositions': {
    title: 'in, on, under, next to',
    rule: 'in یعنی «داخل»، on «روی (با تماس)»، under «زیر»، next to «کنار»، between «بین» (دو چیز) و behind «پشت». The cat is on the sofa. The keys are in the bag.',
    examples: [
      'The book is on the table.',
      'The cat is under the chair.',
      'The lamp is next to the bed.',
    ],
  },
  'en-demonstratives': {
    title: 'this, that, these, those',
    rule: 'this / these برای چیز نزدیک است و that / those برای چیز دور. this و that مفردند، these و those جمع. This is a shirt. Those are shoes.',
    examples: ['This is my bag.', 'That is your coat.', 'These shoes are nice.'],
  },
  'en-how-much-many': {
    title: 'How much / How many',
    rule: 'How much برای قیمت و چیزهای نشمردنی است: How much is it؟ How much milk؟ How many برای چیزهای شمردنی جمع: How many apples؟ پاسخ قیمت: It’s ten euros. / They’re twenty euros.',
    examples: ['How much is this shirt?', 'How many bags do you want?', 'It’s fifteen euros.'],
  },
  'en-present-continuous': {
    title: 'am / is / are + -ing',
    rule: 'برای کاری که همین الان انجام می‌شود: be + فعل-ing. I am reading. She is cooking. They are playing. منفی: I’m not working. سؤال: Are you working؟ ing بعد از e حذف می‌شود: make → making.',
    examples: ['I am reading a book.', 'It is raining.', 'Are they playing football?'],
  },
  'en-have-got': {
    title: 'have got / has got',
    rule: 'برای «دارم»: I have got، she has got. شکل کوتاه: I’ve got، she’s got. منفی: haven’t got / hasn’t got. سؤال: Have you got a brother؟ برای دردها: I’ve got a headache.',
    examples: ['I’ve got a sister.', 'She hasn’t got a car.', 'Have you got a pen?'],
  },
  'en-object-pronouns': {
    title: 'me, you, him, her …',
    rule: 'بعد از فعل و حرف اضافه ضمیر مفعولی می‌آید: me, you, him, her, it, us, them. Call me. I like her. Give it to them. فاعلی (I) و مفعولی (me) را قاطی نکن.',
    examples: ['Please help me.', 'I know him.', 'She loves them.'],
  },
  'en-imperatives': {
    title: 'امر: Turn left!',
    rule: 'امر همان فعل ساده است و فاعل ندارد: Go straight on. Turn left. منفی با Don’t: Don’t turn right. با please مؤدبانه‌تر می‌شود: Please sit down.',
    examples: ['Turn right at the bank.', 'Don’t run!', 'Please come in.'],
  },
  'en-was-were': {
    title: 'was / were',
    rule: 'گذشته‌ی be: was با I/he/she/it و were با you/we/they. منفی: wasn’t / weren’t. سؤال: Was he at home؟ Were you tired؟ yesterday، last week و ago نشانه‌ی گذشته‌اند.',
    examples: ['I was at home yesterday.', 'They were happy.', 'Were you tired?'],
  },
  'en-past-simple': {
    title: 'گذشته‌ی ساده',
    rule: 'فعل‌های باقاعده -ed می‌گیرند: play → played. بی‌قاعده‌ها را باید حفظ کرد: go → went، see → saw، eat → ate. منفی و سؤال با did و فعل ساده: I didn’t go. Did you go؟',
    examples: ['I played football.', 'She went to Paris.', 'Did you see him?'],
  },
  'en-going-to': {
    title: 'going to',
    rule: 'برای برنامه و قصد آینده: be + going to + فعل ساده. I’m going to visit Sara. We’re going to eat out. منفی: I’m not going to … سؤال: Are you going to …؟ نشانه‌ها: tomorrow, next week, tonight.',
    examples: ['I’m going to cook dinner.', 'She is going to travel.', 'Are you going to come?'],
  },
  // English A2.1 – written in Persian for Persian speakers; the examples are English
  'en-a21-past-continuous': {
    title: 'گذشته‌ی استمراری',
    rule: 'برای کاری که در یک لحظه‌ی گذشته در جریان بود: was / were + فعل-ing. I was reading. They were waiting. با when و while کاری را که وسط آن اتفاقی افتاد نشان می‌دهیم: I was walking when it started to rain.',
    examples: [
      'I was reading at nine. → ساعت نه داشتم می‌خواندم.',
      'They were waiting for the bus. → منتظر اتوبوس بودند.',
      'She called while I was cooking.',
    ],
  },
  'en-a21-comparatives': {
    title: 'صفت تفضیلی و عالی',
    rule: 'صفت کوتاه: -er و -est (cheap → cheaper → the cheapest). صفت بلند: more و the most (expensive → more expensive → the most expensive). بی‌قاعده: good → better → the best، bad → worse → the worst. برای «از» بعد از تفضیلی than می‌آید: Tehran is bigger than Shiraz.',
    examples: [
      'This hotel is cheaper than that one. → این هتل از آن ارزان‌تر است.',
      'It is the most beautiful city. → زیباترین شهر است.',
      'Today is worse than yesterday.',
    ],
  },
  'en-a21-present-perfect': {
    title: 'حال کامل: have you ever …؟',
    rule: 'برای تجربه یا اتفاقی که اثرش تا الان هست: have / has + اسم مفعول (go → gone، see → seen، eat → eaten، be → been). I have visited Rome. سؤال: Have you ever …؟ پاسخ: Yes, I have. / No, I haven’t. با زمان مشخص گذشته (yesterday, in 2020) به کار نمی‌رود.',
    examples: [
      'I have been to Turkey. → به ترکیه رفته‌ام.',
      'Have you ever eaten sushi? → تا حالا سوشی خورده‌ای؟',
      'She has never flown.',
    ],
  },
  'en-a21-should-must': {
    title: 'should, must, have to',
    rule: 'should یعنی «بهتر است» (توصیه). must و have to یعنی «باید» (اجبار یا قانون). منفی‌ها فرق دارند: mustn’t یعنی «نباید، ممنوع است» اما don’t have to یعنی «لازم نیست». بعد از همه‌ی این‌ها فعل ساده می‌آید و should و must را s نمی‌گیرند.',
    examples: [
      'You should see a doctor. → بهتر است پیش دکتر بروی.',
      'You mustn’t park here. → نباید اینجا پارک کنی.',
      'I don’t have to work today. → امروز لازم نیست کار کنم.',
    ],
  },
  'en-a21-quantifiers': {
    title: 'some, any, much, many',
    rule: 'some در جمله‌ی مثبت و any در سؤال و منفی. اسم قابل‌شمارش (apple) با many و اسم ناشمارش (water, rice) با much می‌آید. a lot of برای هر دو در جمله‌ی مثبت خوب است. How many apples؟ How much water؟ a few و a little برای «کمی».',
    examples: [
      'I’d like some water. → کمی آب می‌خواهم.',
      'Is there any milk? → شیر هست؟',
      'We don’t have many eggs. → تخم‌مرغ زیادی نداریم.',
    ],
  },
  'en-a21-could': {
    title: 'Could I …? / Could you …?',
    rule: 'برای درخواست مؤدبانه از could استفاده کن: Could I … ؟ یعنی «می‌توانم … ؟» (اجازه گرفتن) و Could you … ؟ یعنی «می‌شود … ؟» (از دیگری خواستن). بعد از آن فعل ساده می‌آید و با please مؤدب‌تر می‌شود.',
    examples: [
      'Could I have the key, please? → می‌شود کلید را بگیرم؟',
      'Could you help me? → می‌توانید کمکم کنید؟',
      'Could you repeat that? → تکرار می‌کنید؟',
    ],
  },
  'en-a21-will-if': {
    title: 'will و if',
    rule: 'برای پیش‌بینی و وعده از will استفاده کن: It will rain tomorrow. شکل کوتاه ’ll و منفی won’t است. در جمله‌ی شرطی ساده بعد از if زمان حال می‌آید و در نتیجه will: If it rains, we’ll stay at home. ✗ If it will rain.',
    examples: [
      'It will be sunny tomorrow. → فردا آفتابی می‌شود.',
      'If you hurry, you’ll catch the train. → اگر عجله کنی به قطار می‌رسی.',
      'I won’t be late.',
    ],
  },
  'en-a21-adverbs': {
    title: 'قید حالت، too و enough',
    rule: 'قید حالت معمولاً با -ly از صفت ساخته می‌شود: slow → slowly، careful → carefully. بی‌قاعده: good → well، fast → fast، hard → hard. too یعنی «بیش از حد» (قبل از صفت: too cold) و enough یعنی «به اندازه‌ی کافی» (بعد از صفت: warm enough).',
    examples: [
      'She drives carefully. → او با احتیاط رانندگی می‌کند.',
      'It’s too hot to walk. → برای راه رفتن زیادی گرم است.',
      'The room is big enough.',
    ],
  },
  // English A2.2 – written in Persian for Persian speakers
  'en-must-have-to': {
    title: 'must / have to',
    rule: 'برای «باید»: must یا have to. don’t have to یعنی «لازم نیست» و mustn’t یعنی «ممنوع است». بعد از must، to نمی‌آید. با he/she: has to.',
    examples: ['I have to work.', 'She has to wear a uniform.', 'You mustn’t park here.'],
  },
  'en-could-requests': {
    title: 'Could you …? / Can I …?',
    rule: 'برای درخواست مؤدبانه: Could you …؟ برای اجازه: Can I …؟ / Could I …؟ بعد از آن‌ها فعل ساده می‌آید. Would you mind + فعل-ing.',
    examples: ['Could you help me, please?', 'Can I sit here?', 'Would you mind waiting?'],
  },
  'en-should': {
    title: 'should / shouldn’t',
    rule: 'برای نصیحت: should + فعل ساده (بدون s و بدون to). منفی: shouldn’t. سؤال: Should I …؟',
    examples: ['You should rest.', 'He shouldn’t smoke.', 'Should I go?'],
  },
  'en-too-enough': {
    title: 'too / enough',
    rule: 'too یعنی بیش از حد و پیش از صفت می‌آید. enough یعنی کافی و بعد از صفت می‌آید. too much با نشمردنی و too many با شمردنی جمع.',
    examples: ['too hot', 'tall enough', 'too many cars'],
  },
  'en-comparatives': {
    title: 'مقایسه: -er / more … than',
    rule: 'صفت کوتاه + er (cheaper)، صفت بلند با more (more expensive). بعدش than. «مثل هم»: as … as. good → better، bad → worse.',
    examples: ['cheaper than', 'more comfortable than', 'as big as'],
  },
  'en-superlatives': {
    title: 'صفت عالی: the -est / the most',
    rule: 'صفت کوتاه: the + -est (the tallest). صفت بلند: the most (the most famous). good → the best، bad → the worst.',
    examples: ['the highest mountain', 'the most beautiful city', 'the best day'],
  },
  'en-relative-clauses': {
    title: 'who / which / that',
    rule: 'who برای آدم، which برای چیز و that برای هر دو. a man who works، a phone which is cheap.',
    examples: ['a teacher who helps', 'a bag which is heavy', 'the book that I read'],
  },
  'en-adverbs-manner': {
    title: 'قید حالت: quickly, well',
    rule: 'قید حالت = صفت + ly (slowly، carefully). good → well. fast و hard تغییر نمی‌کنند.',
    examples: ['She speaks slowly.', 'He plays well.', 'They work hard.'],
  },
  'en-first-conditional': {
    title: 'if + حال ساده، will',
    rule: 'if + حال ساده، will + فعل ساده. بعد از if هرگز will نمی‌آید. If it rains, I will stay home.',
    examples: [
      'If you study, you will pass.',
      'If it rains, we will stay.',
      'I won’t go if I am tired.',
    ],
  },
  'en-verb-ing': {
    title: 'like / enjoy + -ing',
    rule: 'بعد از enjoy، like، love، hate و mind فعل با -ing می‌آید. بعد از enjoy و mind، to نمی‌آید. hope و want با to می‌آیند.',
    examples: ['I enjoy cooking.', 'She likes swimming.', 'I hope to go.'],
  },
  // English B1.1 – written in Persian for Persian speakers
  'en-b11-pp-vs-past': {
    title: 'گذشته‌ی ساده یا حال کامل؟',
    rule: 'اگر زمان مشخصِ تمام‌شده را می‌گویی (yesterday، last year، in 2019، ago) گذشته‌ی ساده بگو. اگر زمان مهم نیست و نتیجه یا تجربه تا حالا مهم است (ever، never، so far، just)، حال کامل (have + اسم مفعول) بگو.',
    examples: [
      'I saw him yesterday.',
      'I have seen him today.',
      'When did you move? / Have you ever moved?',
    ],
  },
  'en-b11-for-since': {
    title: 'for، since، already، yet، just',
    rule: 'for + مدت (for two years)، since + نقطه‌ی شروع (since 2020). just یعنی همین الان، already یعنی «قبلاً / زودتر از انتظار» (جمله‌ی مثبت)، yet در منفی و سؤال، آخر جمله.',
    examples: [
      'I have lived here for ten years.',
      'She has just left.',
      'Have you eaten yet? Not yet.',
    ],
  },
  'en-b11-pp-continuous': {
    title: 'حال کامل استمراری',
    rule: 'have / has been + فعل-ing برای کاری که از گذشته شروع شده و تا حالا ادامه دارد (یا تازه تمام شده و اثرش پیداست). با How long … و for / since می‌آید. فعل‌های حالت (know، like) استمراری نمی‌شوند.',
    examples: [
      'I have been waiting for an hour.',
      'She has been working since nine.',
      'It has been raining. The street is wet.',
    ],
  },
  'en-b11-used-to': {
    title: 'used to و would',
    rule: 'used to + فعل ساده برای عادت یا وضعیتی در گذشته که دیگر وجود ندارد. منفی: didn’t use to. would فقط برای عادت‌های تکراری (نه وضعیت) می‌آید. be used to + -ing یعنی «عادت داشتن».',
    examples: [
      'I used to play football every day.',
      'We would visit my grandma on Sundays.',
      'She didn’t use to like tea.',
    ],
  },
  'en-b11-past-perfect': {
    title: 'گذشته‌ی کامل (had + اسم مفعول)',
    rule: 'had + اسم مفعول برای کاری که پیش از یک کار دیگر در گذشته تمام شده بود. برای همه‌ی ضمیرها had است. منفی: hadn’t. سؤال: Had you …؟',
    examples: [
      'When I arrived, the film had started.',
      'She hadn’t eaten, so she was hungry.',
      'Had you met him before?',
    ],
  },
  'en-b11-story-linkers': {
    title: 'کلمه‌های ربط در داستان',
    rule: 'ترتیب رویدادها را با at first، then، after that، meanwhile، in the end می‌گوییم. as soon as، by the time و until دو رویداد را به هم وصل می‌کنند. با by the time معمولاً کار اول را با had + اسم مفعول می‌گوییم.',
    examples: [
      'At first I was afraid, but in the end it was fun.',
      'As soon as we arrived, it started to rain.',
      'By the time I got there, he had left.',
    ],
  },
  'en-b11-passive': {
    title: 'مجهول (passive)',
    rule: 'am / is / are / was / were + اسم مفعول. زمانی که انجام‌دهنده مهم نیست یا معلوم نیست. اگر لازم بود با by می‌آید. حال: Cars are made here. گذشته: The bridge was built in 1900.',
    examples: [
      'English is spoken in many countries.',
      'The castle was built in 1250.',
      'Were the letters sent yesterday?',
    ],
  },
  'en-b11-quantifiers': {
    title: 'few / little، plenty of، none',
    rule: 'a few و few با شمردنی جمع، a little و little با نشمردنی. a few / a little یعنی «چند تا / کمی» (مثبت) و few / little یعنی «تقریباً هیچ» (منفی). plenty of یعنی «کلی». none جمله را کامل می‌کند، no قبل از اسم می‌آید.',
    examples: [
      'I have a few friends here.',
      'We have little time.',
      'There is plenty of milk. / There is no milk.',
    ],
  },
  'en-b11-articles': {
    title: 'a، the یا بدون حرف تعریف',
    rule: 'a / an برای اولین بار و معمولاً یکی از چند تا. the وقتی شنونده می‌داند کدام (یا فقط یکی وجود دارد). برای حرف کلی با اسم جمع یا نشمردنی هیچ حرف تعریفی نمی‌آید: I love music. I like cats.',
    examples: [
      'I bought a jacket. The jacket is blue.',
      'The sun is hot.',
      'Prices are high. (کلی)',
    ],
  },
  'en-b11-obligation': {
    title: 'had to، be allowed to، be able to',
    rule: 'گذشته‌ی must و have to می‌شود had to. need to یعنی «لازم است»، needn’t یعنی «لازم نیست». be allowed to یعنی «اجازه دارد» و be able to یعنی «توانستن» (برای یک بار در گذشته: was able to).',
    examples: [
      'I had to wait for an hour.',
      'You aren’t allowed to park here.',
      'She wasn’t able to come.',
    ],
  },
  'en-b11-deduction': {
    title: 'must be، might be، can’t be',
    rule: 'برای حدس: must be (تقریباً مطمئنم که هست)، might / may / could be (شاید)، can’t be (مطمئنم نیست). با کار در جریان: must be -ing. برای گذشته: must have + اسم مفعول.',
    examples: ['She must be tired.', 'He might be at home.', 'That can’t be true.'],
  },
  'en-b11-second-conditional': {
    title: 'شرطی نوع دوم: if + گذشته، would',
    rule: 'برای موقعیت خیالی یا غیرممکن حال: if + گذشته‌ی ساده، would + فعل ساده. بعد از if در این ساختار معمولاً were برای همه‌ی ضمیرها می‌آید: If I were you, I would wait.',
    examples: [
      'If I won the lottery, I would travel.',
      'If she had more time, she would help.',
      'If I were you, I would call him.',
    ],
  },
  'en-b11-wish': {
    title: 'I wish + گذشته',
    rule: 'برای آرزوی چیزی که الان واقعی نیست: wish + گذشته‌ی ساده (I wish I had a car). با be معمولاً were: I wish I were taller. برای آرزو درباره‌ی کار دیگران: I wish you would …',
    examples: [
      'I wish I had more time.',
      'She wishes she lived by the sea.',
      'I wish it were summer.',
    ],
  },
  // English B1.2 – written in Persian for Persian speakers
  'en-b12-third-conditional': {
    title: 'شرطی نوع سوم (If I had known …)',
    rule: 'برای گذشته‌ی خیالی (کاری که انجام نشد): If + had + اسم مفعول، would have + اسم مفعول. بعد از if هرگز would نمی‌آید. کوتاه‌شده‌ها: had → ’d، would have → would’ve.',
    examples: [
      'If I had studied, I would have passed.',
      'She wouldn’t have missed the train if she had left earlier.',
      'If they had known, they would have helped.',
    ],
  },
  'en-b12-should-have': {
    title: 'should have و shouldn’t have',
    rule: 'should have + اسم مفعول یعنی «باید می‌کردی (ولی نکردی)»؛ shouldn’t have + اسم مفعول یعنی «نباید می‌کردی (ولی کردی)». برای پشیمانی و انتقاد از گذشته. در گفتار should’ve، نه should of. I wish / If only + had + اسم مفعول هم پشیمانی گذشته را نشان می‌دهد.',
    examples: [
      'You should have told me.',
      'I shouldn’t have shouted at him.',
      'If only I had listened!',
    ],
  },
  'en-b12-reported-statements': {
    title: 'نقل‌قول غیرمستقیم: یک قدم به عقب',
    rule: 'وقتی فعل گزارش گذشته است (said، told me)، زمان فعل یک قدم به عقب می‌رود: am/is → was، do → did، will → would، can → could، حال کامل و گذشته‌ی ساده → had + اسم مفعول. ضمیرها هم عوض می‌شوند (I → she).',
    examples: [
      '“I am tired.” → She said (that) she was tired.',
      '“I will call you.” → He said he would call me.',
      '“We have finished.” → They said they had finished.',
    ],
  },
  'en-b12-say-tell': {
    title: 'say یا tell؟ و تغییر قیدهای زمان',
    rule: 'tell همیشه مفعول شخصی می‌گیرد (told me)، say نه (said that …؛ said to me). در نقل غیرمستقیم قیدها عوض می‌شوند: today → that day، yesterday → the day before، tomorrow → the next day، now → then، here → there.',
    examples: [
      'She told me that she was busy.',
      'He said that he would be late.',
      '“I’ll come tomorrow.” → She said she would come the next day.',
    ],
  },
  'en-b12-reported-questions': {
    title: 'سؤال نقل‌شده و سؤال غیرمستقیم',
    rule: 'در سؤال نقل‌شده و سؤال مؤدبانه ترتیب جمله خبری است (بدون do / did و بدون جابه‌جایی فاعل). سؤال بله / نه با if یا whether می‌آید. زمان فعل مثل نقل‌قول یک قدم به عقب می‌رود. علامت سؤال فقط وقتی کل جمله سؤال است می‌آید.',
    examples: [
      'She asked me where I lived.',
      'He asked if I was ready.',
      'Could you tell me where the station is?',
    ],
  },
  'en-b12-reported-commands': {
    title: 'دستور و درخواست نقل‌شده',
    rule: 'tell / ask / order / remind / warn / beg + مفعول + to + فعل ساده. منفی: not to + فعل. بعد از مفعول -ing نمی‌آید. «Don’t be late» → He told me not to be late.',
    examples: [
      'The doctor told me to drink more water.',
      'She asked him not to play the music so loud.',
      'He reminded me to send the report.',
    ],
  },
  'en-b12-question-tags': {
    title: 'Question tag',
    rule: 'تگ سؤالی آخر جمله می‌آید تا تأیید بگیری. جمله‌ی مثبت → تگ منفی؛ جمله‌ی منفی → تگ مثبت. تگ با همان فعل کمکی ساخته می‌شود (be، have، can) و اگر فعل کمکی نبود، با do. استثناها: I’m → aren’t I؟ Let’s → shall we؟ دستور → will you؟',
    examples: ['It’s cold, isn’t it?', 'You don’t smoke, do you?', 'Let’s go, shall we?'],
  },
  'en-b12-so-neither': {
    title: 'So do I و Neither do I',
    rule: 'برای موافقت با جمله‌ی مثبت: So + فعل کمکی + فاعل (So do I). برای موافقت با جمله‌ی منفی: Neither + فعل کمکی + فاعل (Neither can I). فعل کمکی همان فعل جمله‌ی اول است (be، have، can یا do). برای مخالفت پاسخ کوتاه می‌دهیم: I don’t.',
    examples: [
      'A: I love jazz. B: So do I.',
      'A: She can’t swim. B: Neither can I.',
      'A: I like sushi. B: I don’t.',
    ],
  },
  'en-b12-gerund-infinitive': {
    title: 'فعل + -ing یا to + فعل ساده',
    rule: 'بعضی فعل‌ها -ing می‌گیرند (enjoy، avoid، finish، mind، suggest، keep، consider)، بعضی to + فعل ساده (decide، want، hope، plan، manage، afford، promise، refuse). بعد از حرف اضافه (look forward to) -ing می‌آید. want / tell / advise / allow + مفعول + to؛ make / let + مفعول + فعل ساده.',
    examples: ['I enjoy swimming.', 'She decided to leave.', 'The teacher made us read the text.'],
  },
  'en-b12-stop-remember': {
    title: 'stop، remember و try',
    rule: 'بعضی فعل‌ها با -ing و با to معنی متفاوت دارند. stop + -ing یعنی دست کشیدن؛ stop + to یعنی ایستادن برای انجام کاری. remember + to یعنی «یادت باشد انجام بدهی»؛ remember + -ing یعنی خاطره‌ی کاری که کردی (forget مثل آن). try + to یعنی تلاش کردن؛ try + -ing یعنی امتحان کردن.',
    examples: ['I stopped smoking.', 'We stopped to have a coffee.', 'Remember to lock the door.'],
  },
  'en-b12-relative-defining': {
    title: 'جمله‌ی موصولی محدودکننده',
    rule: 'who / that برای آدم‌ها، which / that برای چیزها، whose برای مالکیت، where برای مکان، when برای زمان. بدون ویرگول نوشته می‌شود و برای تشخیص اسم لازم است. اگر ضمیر موصولی مفعول جمله‌ی موصولی باشد می‌توان حذفش کرد؛ اگر فاعل باشد نه.',
    examples: [
      'The man who lives next door is an architect.',
      'This is the village where I grew up.',
      'The book (which) I bought is great.',
    ],
  },
  'en-b12-relative-nondefining': {
    title: 'جمله‌ی موصولی توضیحی (با ویرگول)',
    rule: 'اطلاعات اضافی را بین دو ویرگول می‌گذاریم. فقط who، which، whose و where؛ that و حذف ضمیر ممکن نیست. which می‌تواند کل جمله‌ی قبل را توضیح بدهد: He passed, which surprised everyone.',
    examples: [
      'My brother, who lives in Berlin, is a teacher.',
      'The tower, which is in Paris, is famous.',
      'We visited Rome, where we saw the Colosseum.',
    ],
  },
  'en-b12-future-forms': {
    title: 'will، going to و حال استمراری برای آینده',
    rule: 'will: تصمیم لحظه‌ای، قول و پیش‌بینی نظر شخصی. be going to: قصد از پیش و پیش‌بینی بر پایه‌ی نشانه‌ی فعلی. حال استمراری: قرار قطعی با زمان و مکان معین. حال ساده برای برنامه‌ی ثابت مثل ساعت قطار.',
    examples: [
      'I’ll open the window.',
      'Look at those clouds! It’s going to rain.',
      'I’m meeting Sara at six tomorrow.',
    ],
  },
  'en-b12-future-continuous': {
    title: 'آینده‌ی استمراری و آینده‌ی کامل',
    rule: 'will be + فعل-ing: کاری که در لحظه‌ای معین از آینده در جریان است. will have + اسم مفعول: کاری که تا زمان معینی در آینده تمام شده است (با by + زمان). منفی: won’t be doing / won’t have done.',
    examples: [
      'This time tomorrow I’ll be lying on a beach.',
      'By June she will have finished her degree.',
      'Don’t call at eight. I’ll be having dinner.',
    ],
  },
  'en-b12-time-clauses': {
    title: 'جمله‌ی زمانی آینده',
    rule: 'بعد از when، as soon as، until، before، after، while و if برای آینده حال ساده می‌آید، نه will. will فقط در جمله‌ی اصلی می‌آید. برای کاری که قبل از زمان دیگری تمام می‌شود می‌توان حال کامل هم گفت: I’ll call you when I have arrived.',
    examples: [
      'I’ll call you as soon as I get home.',
      'We won’t start until everyone arrives.',
      'If it rains, we’ll stay at home.',
    ],
  },
  'en-b12-passive-modals': {
    title: 'مجهول با فعل‌های کمکی و مجهول استمراری',
    rule: 'فعل کمکی + be + اسم مفعول: The screen must be repaired. گذشته: modal + have been + اسم مفعول: The invoice should have been sent. استمراری: am / is / are being + اسم مفعول (در حال انجام): My car is being repaired.',
    examples: [
      'The leak has to be stopped.',
      'This jacket can’t be mended.',
      'Your order is being prepared.',
    ],
  },
  'en-b12-have-something-done': {
    title: 'have / get something done',
    rule: 'have (یا get) + مفعول + اسم مفعول یعنی کاری را کس دیگری برای ما انجام می‌دهد: I’m having my car repaired. همان ساختار گاهی تجربه‌ی بد را می‌گوید: She had her phone stolen. فاعل را با by نشان نمی‌دهیم مگر لازم باشد.',
    examples: [
      'I had my hair cut yesterday.',
      'We’re getting the roof repaired.',
      'He has his suit dry-cleaned every month.',
    ],
  },
  // English B2.1 – written in Persian for Persian speakers
  'en-b21-mixed-conditionals': {
    title: 'شرطی مختلط',
    rule: 'برای ترکیب گذشته و حال: If + had + اسم مفعول، would + فعل ساده (علتِ گذشته، نتیجه‌ی حال) یا If + گذشته‌ی ساده، would have + اسم مفعول (حالتِ دائمی، نتیجه‌ی گذشته). بعد از if هرگز would نمی‌آید.',
    examples: [
      'If I had taken that job, I would be rich now.',
      'If she were more careful, she wouldn’t have broken it.',
      'I wouldn’t be here if you hadn’t invited me.',
    ],
  },
  'en-b21-wish-if-only': {
    title: 'wish و If only: گلایه و آرزو',
    rule: 'حال و آینده‌ی خیالی: wish / If only + گذشته‌ی ساده (could). گلایه از رفتار دیگران یا آرزوی تغییر: wish + فاعل + would. پشیمانی از گذشته: wish + had + اسم مفعول. بعد از wish حال ساده و will نمی‌آید، و برای کار خودمان I wish I would نمی‌گوییم.',
    examples: ['I wish I had a car.', 'I wish you would stop talking.', 'If only I had listened!'],
  },
  'en-b21-would-rather': {
    title: 'I’d rather و It’s time',
    rule: 'وقتی فاعل یکی است: I’d rather + فعل ساده. وقتی فاعل دوم داریم: I’d rather you + گذشته‌ی ساده (معنی حال). It’s time + فاعل + گذشته‌ی ساده (معنی حال) یا It’s time to + فعل ساده. about / high نشانه‌ی انتقاد است.',
    examples: [
      'I’d rather walk.',
      'I’d rather you didn’t smoke.',
      'It’s about time you tidied your room.',
    ],
  },
  'en-b21-past-deduction': {
    title: 'حدس درباره‌ی گذشته: must have، can’t have، might have',
    rule: 'must have + اسم مفعول: تقریباً مطمئنم که شده. can’t / couldn’t have + اسم مفعول: تقریباً مطمئنم که نشده. might / may / could have + اسم مفعول: شاید شده. برای کار در جریان: must have been + -ing. در گفتار must’ve، نه must of.',
    examples: [
      'She must have forgotten her keys.',
      'He can’t have stolen it.',
      'They might have missed the train.',
    ],
  },
  'en-b21-could-needn-have': {
    title: 'could have، ought to have و needn’t have',
    rule: 'could have + اسم مفعول: می‌توانست بشود ولی نشد. ought to have + اسم مفعول: باید می‌شد (مثل should have). needn’t have + اسم مفعول: کردی ولی لازم نبود. didn’t need to + فعل ساده: لازم نبود (و احتمالاً نکردی). بعد از ought همیشه to می‌آید.',
    examples: [
      'You could have been killed!',
      'You ought to have apologised.',
      'I needn’t have bought a ticket.',
    ],
  },
  'en-b21-passive-reporting': {
    title: 'مجهولِ گزارشی: It is said that … / He is said to …',
    rule: 'برای باور و خبر عمومی: It is said / believed / thought / reported / expected that + جمله، یا فاعل + is said / believed … + to + فعل ساده (همزمان)، to be + -ing (در جریان)، to have + اسم مفعول (قبل از آن). بعد از to نباید had بیاید و با that فاعل دوباره نمی‌آید.',
    examples: [
      'It is believed that the painting is a fake.',
      'The minister is reported to have resigned.',
      'He is said to be very rich.',
    ],
  },
  'en-b21-causatives': {
    title: 'ساختارهای سببی: make، let، have، get، allow',
    rule: 'make / let / have + مفعول + فعل ساده (بدون to). get / force / allow / persuade + مفعول + to + فعل. در مجهول: be made to + فعل، be allowed to + فعل (let مجهول ندارد). make معمولاً اجبار، get راضی کردن و have سفارش رسمی کار است.',
    examples: [
      'The teacher made us rewrite it.',
      'My parents never let me stay out late.',
      'She got her brother to lend her his car.',
    ],
  },
  'en-b21-future-perfect-continuous': {
    title: 'آینده‌ی کامل استمراری (will have been doing)',
    rule: 'will have been + فعل-ing مدتِ کاری را نشان می‌دهد که تا زمانی در آینده ادامه داشته (با by و for). برای نتیجه‌ی تمام‌شده will have + اسم مفعول. فعل‌های حالتی استمراری نمی‌شوند: will have known، will have been.',
    examples: [
      'By June I will have been working here for ten years.',
      'By the time you wake up, I will have been driving for three hours.',
      'By midnight the shop will have closed.',
    ],
  },
  'en-b21-be-to-about-to': {
    title: 'be to، be about to، be due to، be bound to',
    rule: 'be to: برنامه‌ی رسمی یا دستور. be about to: چند لحظه‌ی دیگر (با ساعت مشخص نمی‌آید). be due to: طبق جدول و برنامه. be bound / likely / sure to: اطمینان یا احتمال. was to و was about to آینده را از دید گذشته می‌گویند.',
    examples: [
      'The film is about to start.',
      'The train is due to arrive at six.',
      'She is bound to pass.',
    ],
  },
  'en-b21-forecast-verbs': {
    title: 'hope، expect، predict، anticipate',
    rule: 'hope + to / that؛ بعد از hope مفعول + to نمی‌آید. expect + مفعول + to + فعل. predict that + will. anticipate + اسم یا -ing. look forward to + -ing (to حرف اضافه است). جواب کوتاه: I hope so / I hope not.',
    examples: [
      'I’m hoping to get a promotion.',
      'We expect her to arrive tomorrow.',
      'I’m looking forward to seeing you.',
    ],
  },
  'en-b21-concession': {
    title: 'تضاد: although، despite، whereas، however',
    rule: 'although / even though + جمله (و بدون but). despite / in spite of + اسم یا -ing. despite the fact that + جمله. whereas / while برای مقایسه‌ی دو چیز متضاد. however / nevertheless / nonetheless جمله‌ی جدید را شروع می‌کنند و بعدشان ویرگول می‌آید. However + صفت یعنی «هر قدر هم».',
    examples: [
      'Although it was raining, we went out.',
      'Despite the rain, we went out.',
      'The tickets were expensive. Nevertheless, we went.',
    ],
  },
  'en-b21-cause-result': {
    title: 'علت و نتیجه: because of، so … that، as a result',
    rule: 'because / since / as + جمله. because of / due to / owing to + اسم. so + صفت + that. such + a + صفت + اسم + that. در ابتدای جمله‌ی جدید: as a result، therefore، consequently. قبل از صفت تنها so می‌آید و قبل از a + صفت + اسم such.',
    examples: [
      'The match was cancelled because of the snow.',
      'The soup was so hot that I couldn’t eat it.',
      'It was such a good film that we watched it twice.',
    ],
  },
  'en-b21-purpose': {
    title: 'هدف: in order to، so that، so as not to',
    rule: 'وقتی فاعل یکی است: to / in order to / so as to + فعل ساده (منفی: in order not to، so as not to). وقتی فاعل فرق دارد: so that + فاعل + can / could / will / would + فعل. کاربرد شیء: for + -ing. محض احتیاط: in case + جمله.',
    examples: [
      'I’m learning English to get a better job.',
      'Speak slowly so that everyone can understand.',
      'Take an umbrella in case it rains.',
    ],
  },
  'en-b21-participle-clauses': {
    title: 'جمله‌ی وصفی: Walking …, Having done …, Built in …',
    rule: 'دو کار با یک فاعل را کوتاه می‌کند. -ing: کار همزمان یا علت. Having + اسم مفعول: کار قبلی. اسم مفعول: معنی مجهول. منفی: Not + -ing. فاعل جمله‌ی وصفی همان فاعل جمله‌ی اصلی است. بعد از while، after، before می‌توان -ing آورد.',
    examples: [
      'Walking along the beach, I found a shell.',
      'Having finished the exam, she left.',
      'Built in 1880, the hotel is now a museum.',
    ],
  },
  'en-b21-reduced-relative': {
    title: 'جمله‌ی موصولی کوتاه‌شده',
    rule: 'who / which + فعل معلوم → -ing (the man sitting there). who / which + مجهول → اسم مفعول (the cars made in Germany). بعد از the first / last / only و something / nothing می‌توان to + فعل ساده گذاشت (the first woman to win).',
    examples: [
      'The man sitting next to the window is my uncle.',
      'Most of the cars made in Germany are exported.',
      'She was the first woman to win the prize.',
    ],
  },
  'en-b21-both-either-neither': {
    title: 'both، either، neither',
    rule: 'برای دو چیز: both (هر دو، فعل جمع)، either (هر کدام از دو، مفرد)، neither (هیچ‌کدام، مفرد). both … and، either … or، neither … nor. neither خودش منفی است. در جمله‌ی منفی I don’t like either of them. برای بیش از دو: all، any، none.',
    examples: [
      'Both of my parents are teachers.',
      'Neither of the answers is correct.',
      'I don’t like either of the films.',
    ],
  },
  'en-b21-each-every-whole': {
    title: 'each، every، all، whole، none',
    rule: 'every + اسم مفرد؛ each (of) یک‌به‌یک؛ all + اسم جمع یا ناشمارا؛ the whole + اسم مفرد (the whole day)؛ none of + جمع. فاصله‌ی منظم: every two hours. نمی‌گوییم the all day و every of.',
    examples: [
      'Every room has a sea view.',
      'I spent the whole day cleaning.',
      'All the guests enjoyed the party.',
    ],
  },
  'en-b21-adjective-order': {
    title: 'ترتیب صفت‌ها و گروه اسمی',
    rule: 'ترتیب صفت‌ها: نظر، اندازه، سن، شکل، رنگ، منشأ، جنس، کاربرد، بعد اسم. اسمی که صفت می‌شود مفرد است: a twelve-hour flight، a winter coat. بین صفت‌های هم‌رده می‌توان ویرگول گذاشت.',
    examples: [
      'a lovely old Italian leather bag',
      'a big white wooden house',
      'a twelve-hour flight',
    ],
  },
  'en-b21-articles-advanced': {
    title: 'حرف تعریف: موارد پیشرفته',
    rule: 'the + صفت برای گروه آدم‌ها (the rich). the با کشورهای جمع و مجموعه‌ها (the Netherlands، the Alps). a / an به صدا بستگی دارد (an hour، a university). تعجب: What a lovely surprise! نیم: half an hour. ساختار The more …, the better … با the.',
    examples: [
      'The rich should pay more tax.',
      'We’re flying to the Netherlands.',
      'What a lovely surprise!',
    ],
  },
  'en-b21-phrasal-verbs': {
    title: 'افعال عبارتی: جداشدنی و جدانشدنی',
    rule: 'فعل + ذره. جداشدنی: مفعول اسم می‌تواند وسط یا آخر بیاید، ولی ضمیر باید وسط باشد (turn it off). جدانشدنی: ذره بعد از فعل می‌ماند (look after her). سه‌قسمتی‌ها جدانشدنی‌اند (put up with، run out of، look forward to). معنی را معمولاً باید حفظ کرد.',
    examples: [
      'Please back them up.',
      'She looks after her grandmother.',
      'We’ve run out of paper.',
    ],
  },
  'en-b21-collocations': {
    title: 'هم‌نشینی‌ها: make، do، take، get',
    rule: 'فعل‌ها با اسم‌های خاص هم‌نشین‌اند: make a decision / a mistake / a profit / progress؛ do research / homework / damage؛ take a break / responsibility / a risk؛ get the hang of / a promotion. مثل meet a deadline و draw a conclusion، همراه با اسم یاد بگیر.',
    examples: ['make a decision', 'do research', 'take a break'],
  },
  // English B2.2 – written in Persian for Persian speakers
  'en-b22-negative-inversion': {
    title: 'وارونگی بعد از قید منفی: Never have I …',
    rule: 'وقتی Never، Rarely، Seldom، Little، Hardly، Scarcely یا No sooner اول جمله می‌آید، فعل کمکی جلوی فاعل می‌آید (ترتیب سؤالی). اگر فعل کمکی نباشد do/does/did اضافه می‌شود. Hardly / Scarcely با when و No sooner با than می‌آید و هر دو با had + اسم مفعول.',
    examples: [
      'Never have I seen such a crowd.',
      'Hardly had we arrived when it started to rain.',
      'No sooner had she left than the phone rang.',
    ],
  },
  'en-b22-only-not-until': {
    title: 'Only after، Not until، Not only و Under no circumstances',
    rule: 'بعد از Only + (after / when / then / by …)، Not until، Not only و عبارت‌های منفی مثل Under no circumstances، On no account و At no time بخش اصلی جمله وارونه می‌شود: فعل کمکی + فاعل + فعل. در Not only … but also، وارونگی فقط در بخش اول است.',
    examples: [
      'Only after the results came out did they notice the error.',
      'Not until I got home did I realise I had lost my keys.',
      'Not only did he arrive late, but he also forgot the documents.',
    ],
  },
  'en-b22-so-such-inversion': {
    title: 'So … that و Such … that با وارونگی',
    rule: 'برای تأکید رسمی: So + صفت + be + فاعل + that … (So tired was she that …) و Such + be + اسم + that … (Such was the demand that …). در حالت عادی: so + صفت، such + a/an + صفت + اسم. بعد از So + قید، فعل کمکی جلوی فاعل می‌آید.',
    examples: [
      'So loud was the noise that nobody could sleep.',
      'Such was his talent that he was signed at sixteen.',
      'So rapidly did the company grow that it needed a new office.',
    ],
  },
  'en-b22-it-cleft': {
    title: 'It-cleft: It was … that / who …',
    rule: 'برای برجسته کردن یک بخش جمله، آن را بعد از It is / It was می‌گذاریم و بقیه را با that (یا who برای آدم) می‌آوریم. برای زمان و مکان هم that می‌آید. It wasn’t until … that … یعنی «تازه وقتی … که …».',
    examples: [
      'It was my brother who broke the window.',
      'It was in Berlin that we first met.',
      'It wasn’t until Friday that she replied.',
    ],
  },
  'en-b22-wh-cleft': {
    title: 'Wh-cleft: What I need is …',
    rule: 'جمله‌ی شکافته‌ی What: What + فاعل + فعل + is/was + بخش برجسته. شکل‌های مشابه: All I want is …، The thing that / The reason why … is …. بعد از All I did / All she wanted معمولاً was + فعل ساده یا to + فعل می‌آید.',
    examples: [
      'What I need is a long holiday.',
      'All I want is some peace and quiet.',
      'The reason why I called is that I need your help.',
    ],
  },
  'en-b22-fronting': {
    title: 'جلو آوردن برای تأکید: Tired as she was …',
    rule: 'صفت + as + فاعل + فعل یعنی «هرچند» (Tired as she was, she kept working). Much as I like it … هم همین معنی را دارد. برای تأکید روی فعل از do/did استفاده می‌کنیم (I did tell you) و برای دعوت مؤدبانه Do + فعل ساده (Do let me know).',
    examples: [
      'Tired as she was, she kept working.',
      'Much as I’d like to help, I haven’t got the time.',
      'I did tell you about the meeting!',
    ],
  },
  'en-b22-hedging': {
    title: 'احتیاط در بیان: seem، appear، tend to، arguably',
    rule: 'برای ادعای نرم‌تر از seem / appear (to)، tend to، be likely to، may / might / could، suggest / indicate و قیدهایی مثل arguably، presumably، somewhat، partly، to some extent استفاده کن. seem و appear فعل حالتی‌اند و استمراری نمی‌شوند؛ فاعل جمع فعل جمع می‌گیرد.',
    examples: [
      'The results seem to suggest a link.',
      'Teenagers tend to spend more time online.',
      'Arguably, she is the best player of her generation.',
    ],
  },
  'en-b22-discourse-markers': {
    title: 'نشانه‌های گفتمان: having said that، by contrast',
    rule: 'نشانه‌های گفتمان بحث را سازمان می‌دهند: تضاد (having said that، nevertheless، by contrast، on the other hand)، نتیجه (as a result، therefore)، دیدگاه (as far as I’m concerned، in my view)، موضوع (with regard to، as for)، خلاصه (in a nutshell، on balance). اغلب اول جمله می‌آیند و بعدشان ویرگول.',
    examples: [
      'I agree it is expensive. Having said that, it is worth it.',
      'As far as I’m concerned, the project should go ahead.',
      'With regard to your question, the answer is yes.',
    ],
  },
  'en-b22-nominalisation': {
    title: 'اسم‌سازی: decide → decision',
    rule: 'در نوشتار رسمی فعل یا صفت را به اسم تبدیل می‌کنیم تا جمله فشرده‌تر شود: The company expanded quickly → The rapid expansion of the company … . پسوندهای رایج: -tion، -ment، -ence، -ity، -ness، -th. نقش جمله را ببین: بعد از the و صفت‌ها اسم می‌آید.',
    examples: [
      'The government decided to act. → The government’s decision to act …',
      'Prices rose sharply. → There was a sharp rise in prices.',
      'They implemented the plan. → The implementation of the plan …',
    ],
  },
  'en-b22-formal-register': {
    title: 'لحن رسمی و عبارت‌های نامه‌نگاری',
    rule: 'در نوشتار رسمی از واژه‌های رسمی‌تر (commence، inform، obtain)، فعل‌های کامل به‌جای عبارتی و بدون اختصار استفاده کن. عبارت‌های کلیدی: I am writing to enquire / confirm …، Please find attached …، I would be grateful if you could …، Further to …، Yours faithfully (Dear Sir or Madam) و Yours sincerely (Dear Mr Jones).',
    examples: [
      'I am writing to enquire about the vacancy.',
      'Please find attached the signed contract.',
      'I would be grateful if you could confirm receipt.',
    ],
  },
  'en-b22-relative-advanced': {
    title: 'جمله‌واره‌ی وصفی پیشرفته: to whom، some of which، whose',
    rule: 'حرف اضافه + whom (آدم) یا which (چیز) در نوشتار رسمی: the man to whom I spoke، the house in which we live. بعد از حرف اضافه that نمی‌آید. some / many / most / both of + whom / which مقدار را اضافه می‌کند. whose مالکیت را نشان می‌دهد و which بعد از ویرگول می‌تواند به کل جمله‌ی قبل اشاره کند.',
    examples: [
      'The colleague to whom I sent the report has not replied.',
      'She has two brothers, both of whom are doctors.',
      'He passed the exam, which surprised everyone.',
    ],
  },
  'en-b22-noun-clauses': {
    title: 'جمله‌واره‌ی اسمی: what، whether، that، whatever',
    rule: 'جمله‌واره‌ی اسمی نقش فاعل یا مفعول دارد: that (اینکه)، what (آنچه)، whether / if (آیا)، how / where / why (پرسشی) و whatever / whoever (هر … که). بعد از حرف اضافه فقط whether می‌آید. ترتیب بعد از کلمه‌ی پرسشی عادی است، نه سؤالی.',
    examples: [
      'What she said surprised everyone.',
      'The decision depends on whether we can raise the money.',
      'Whatever you decide is fine with me.',
    ],
  },
  'en-b22-ellipsis-substitution': {
    title: 'حذف و جایگزینی: one/ones، so/not، do so',
    rule: 'برای پرهیز از تکرار: one / ones جای اسم قابل‌شمارش (the red ones)، so / not جای جمله‌واره بعد از think، hope، believe، be afraid (I hope so / I hope not)، do (so) جای فعل، و to به‌تنهایی جای مصدر (if you want to). If so / If not یعنی «اگر این‌طور است / اگر نه».',
    examples: [
      'I need a new phone. This one is too slow.',
      'Will it rain? — I hope not.',
      'You can come with us if you want to.',
    ],
  },
  'en-b22-idioms': {
    title: 'اصطلاح‌ها و عبارت‌های ثابت',
    rule: 'اصطلاح یعنی گروهی از کلمه‌ها که معنی‌اش از معنی تک‌تک کلمه‌ها نمی‌آید (the tip of the iceberg). بیشترشان ثابت‌اند: کلمه‌ای را عوض نکن. فقط زمان فعل و ضمیر فاعل معمولاً عوض می‌شود (She cut corners. / They’ve cut corners). مناسب بودن لحن را هم در نظر بگیر.',
    examples: [
      'These complaints are just the tip of the iceberg.',
      'We need to think outside the box.',
      'It’s a storm in a teacup.',
    ],
  },
  'en-b22-advanced-collocations': {
    title: 'هم‌نشینی‌های پیشرفته: قید + صفت و فعل + اسم',
    rule: 'قیدها فقط با صفت‌های مشخص هم‌نشین‌اند: bitterly disappointed، deeply concerned، fiercely competitive، highly recommended، absolutely delighted. فعل‌ها هم با اسم‌های مشخص می‌آیند: reach a consensus، draw a conclusion، pose a threat، bring about change، meet a deadline. ترکیب را با هم یاد بگیر.',
    examples: [
      'She was bitterly disappointed by the result.',
      'The two sides finally reached a consensus.',
      'Rising sea levels pose a threat to coastal towns.',
    ],
  },
  'en-b22-prefixes-suffixes': {
    title: 'پیشوند و پسوند',
    rule: 'پیشوندهای منفی: un- (unfair)، in- که قبل از l، m، r به il-، im-، ir- تبدیل می‌شود (illegal، impossible، irregular)، dis- (disagree)، mis- (misunderstand). پیشوندهای دیگر: over-، under-، re-، out-. پسوند فعل‌ساز: -en (widen)، -ise / -ize (standardise)، -ify (simplify).',
    examples: [
      'illegal, impossible, irresponsible',
      'misinterpret, overestimate, outnumber',
      'widen, standardise, simplify',
    ],
  },
  'en-b22-word-families': {
    title: 'خانواده‌ی واژه: اسم، فعل، صفت، قید',
    rule: 'از یک ریشه چند واژه با نقش‌های مختلف می‌سازیم: decide (فعل)، decision (اسم)، decisive (صفت)، decisively (قید). نقش جای خالی را از اطراف آن تشخیص بده: بعد از the / a اسم، قبل از اسم صفت، بعد از to فعل، کنار فعل قید. تکیه‌ی واژه هم گاهی عوض می‌شود.',
    examples: [
      'a decision, a decisive leader, to decide, decisively',
      'success, successful, succeed, successfully',
      'construction, constructive, construct',
    ],
  },
  'en-b22-confusable-words': {
    title: 'واژه‌های گیج‌کننده: affect/effect و …',
    rule: 'affect فعل است (تأثیر گذاشتن) و effect اسم (اثر). economic مربوط به اقتصاد است و economical صرفه‌جو. historic تاریخ‌ساز است و historical مربوط به گذشته. principal مدیر یا اصلی است و principle اصل. lose یعنی گم کردن و loose یعنی شل. sensible معقول است و sensitive حساس.',
    examples: [
      'The law will affect many businesses.',
      'The effects of the drug were obvious.',
      'This car is very economical.',
    ],
  },
  'en-b22-mandative-subjunctive': {
    title: 'ساختار رسمی: suggest that he be …',
    rule: 'بعد از فعل‌هایی مثل suggest، recommend، insist، demand، propose، request، ask و عبارت‌هایی مثل It is essential / vital / important that، شکل ساده‌ی فعل (بدون s، بدون زمان) می‌آید: She insisted that he apologise. منفی: that he not … . در انگلیسی بریتانیایی should + فعل ساده هم می‌آید.',
    examples: [
      'I suggest that she take a break.',
      'It is essential that everyone be present.',
      'The board demanded that the report be revised.',
    ],
  },
  'en-b22-formal-conditionals': {
    title: 'شرط رسمی: Were … to، Should you، Had I known',
    rule: 'در متن رسمی if را برمی‌داریم و فعل کمکی را جلوی فاعل می‌آوریم: Should you need help (آینده)، Were it not for … (حال)، Had I known (گذشته). If … were to برای حالت خیالی درباره‌ی آینده است. provided / providing (that)، as long as، unless و but for هم شرط می‌سازند.',
    examples: [
      'Should you need any further information, please contact me.',
      'Had I known about the delay, I would have left earlier.',
      'If the company were to go bankrupt, thousands would lose their jobs.',
    ],
  },
  'en-b22-as-if': {
    title: 'as if و as though',
    rule: 'as if / as though دو حالت دارد: حالت خیالی یا ناراست با گذشته (He talks as if he were the boss) و با had + اسم مفعول برای گذشته (as though she had seen a ghost)؛ و حالت واقعی‌شدنی با حال (It looks as if it is going to rain). as if to + فعل ساده هم می‌آید. Suppose / Imagine + گذشته هم برای فرض خیالی است.',
    examples: [
      'He talks as if he were the boss.',
      'She looked at me as though she had seen a ghost.',
      'It looks as if it is going to rain.',
    ],
  },
  // English C1.1 – written in Persian for Persian speakers
  'en-c11-aspect-nuance': {
    title: 'کاربرد پویای فعل‌های حالتی و حال تاریخی',
    rule: 'برخی فعل‌های حالتی در حالت استمراری معنی موقت یا رفتاری می‌گیرند: He’s being difficult (الان لجبازی می‌کند)، I’m thinking of moving (در فکرم)، I’m seeing a specialist (ملاقات می‌کنم)، I’m loving this course (الان حسابی لذت می‌برم). در روایت زنده و تیترها، حال ساده جای گذشته را می‌گیرد (حال تاریخی).',
    examples: [
      'He’s usually calm, so I don’t know why he’s being so difficult today.',
      'We’re thinking of relocating to Lisbon next autumn.',
      'In 1989 the wall falls and Europe enters a new era.',
    ],
  },
  'en-c11-future-in-past': {
    title: 'آینده در گذشته: was going to، was to have done، would',
    rule: 'برای بیان آینده از دید گذشته: was/were going to (قصد قبلی که اغلب انجام نشد)، was/were about to (لحظه‌ای قبل از وقوع)، was/were to + فعل (سرنوشت یا برنامه‌ی رسمی گذشته)، was/were to have + اسم مفعول (برنامه‌ای که لغو شد)، و would + فعل ساده برای نتیجه‌ی بعدی در روایت تاریخی.',
    examples: [
      'We were about to board when the gate suddenly changed.',
      'The treaty was to reshape the entire region.',
      'The summit was to have taken place in May, but it was postponed.',
    ],
  },
  'en-c11-epistemic-modals': {
    title: 'درجه‌های اطمینان: will / would، should، may well، could easily',
    rule: 'will / won’t گاهی حدس قوی درباره‌ی حال یا رفتار همیشگی است (That will be the courier). would رفتار همیشگی گذشته یا حدس محتاطانه است. should / ought to انتظار منطقی را نشان می‌دهد. may well / might well احتمال نسبتاً بالا و could easily / might just احتمال قابل‌توجه یا ضعیف را می‌رساند.',
    examples: [
      'That’ll be the courier at the door — I ordered those samples yesterday.',
      'The results should be ready by Friday afternoon.',
      'The new trial may well overturn earlier assumptions.',
    ],
  },
  'en-c11-modal-expressions': {
    title: 'عبارت‌های وجهی: be bound to، be liable to، be apt to، stand to',
    rule: 'به‌جای فعل‌های وجهی ساده از عبارت‌های دقیق‌تر استفاده می‌کنیم: be bound to (حتمی است)، be liable to (مستعد یا در معرض)، be apt to (معمولاً تمایل دارد)، be supposed to (قرار است / گفته می‌شود)، stand to (در معرض سود یا زیان است)، be unlikely to (بعید است). همه‌ی این‌ها با فعل ساده می‌آیند.',
    examples: [
      'Without proper funding, the project is liable to stall.',
      'Investors stand to lose millions if the merger collapses.',
      'Early prototypes are apt to overheat under heavy loads.',
    ],
  },
  'en-c11-three-part-phrasals': {
    title: 'افعال عبارتی سه‌بخشی: put up with، get round to، live up to',
    rule: 'افعال عبارتی سه‌بخشی (فعل + قید + حرف اضافه) جدانشدنی‌اند؛ مفعول و ضمیر همیشه بعد از حرف اضافه‌ی آخر می‌آیند: put up with it، get round to doing it. بعد از حرف اضافه‌ی آخر، فعل به‌صورت -ing می‌آید: look forward to meeting، get round to replying، come down to choosing.',
    examples: [
      'I can’t put up with these constant delays any longer.',
      'It all comes down to finding a realistic schedule.',
      'Did the new manager live up to your expectations?',
    ],
  },
  'en-c11-phrasal-nouns': {
    title: 'اسم‌های ساخته‌شده از افعال عبارتی: breakthrough، setback، backlash',
    rule: 'بسیاری از افعال عبارتی به اسم تبدیل می‌شوند: یا ذره اول می‌آید (outcome، outcry، downturn، upshot) یا آخر (breakthrough، setback، takeover، backlash). این اسم‌ها قابل‌شمارش‌اند و با حرف تعریف و جمع (-s) می‌آیند؛ تکیه‌ی تلفظ معمولاً روی بخش اول است.',
    examples: [
      'The sudden takeover triggered a fierce backlash from staff.',
      'Despite an early setback, the team achieved a major breakthrough.',
      'The upshot of the review was a complete restructuring.',
    ],
  },
  'en-c11-nonfinite-clauses': {
    title: 'جمله‌واره‌های بی‌شخص: With + مفعول + -ing/pp، What with، Given that',
    rule: 'با With + مفعول + -ing / اسم مفعول / صفت علت یا زمینه‌ی همزمان را فشرده بیان می‌کنیم (With costs rising, …). What with + اسم دلیلِ فشار یا مشکل را می‌گوید. Given (that) یعنی «با توجه به اینکه». در جمله‌واره‌ی وصفیِ آغاز جمله، فاعل باید همان فاعل جمله‌ی اصلی باشد تا وصف معلق نشود.',
    examples: [
      'With inflation rising sharply, households are cutting back.',
      'Given that the data is incomplete, we should remain cautious.',
      'What with the strike and the storm, barely anyone arrived on time.',
    ],
  },
  'en-c11-sentential-relatives': {
    title: 'جمله‌واره‌ی موصولی کل جمله: , which …، at which point، whereby',
    rule: 'ویرگول + which می‌تواند به کل جمله‌ی قبل اشاره کند (نه فقط یک اسم)، و فعلش همیشه مفرد است؛ اینجا that درست نیست. برای پیوند دقیق‌تر: at which point (در آن لحظه)، in which case (در آن صورت)، by which time (تا آن زمان) و whereby (که از طریق آن، در متن رسمی).',
    examples: [
      'The editor retracted the story, which damaged the paper’s credibility.',
      'The vote may end in a tie, in which case the chair decides.',
      'They launched a scheme whereby freelancers are paid within ten days.',
    ],
  },
  'en-c11-concessive-c1': {
    title: 'تضاد و پذیرش رسمی: notwithstanding، albeit، much as، even so',
    rule: 'notwithstanding + اسم (با وجودِ)؛ albeit + صفت/قید/عبارت کوتاه بدون فعل کامل (هرچند)؛ much as + فاعل + فعل (با اینکه خیلی)؛ granted (that) + جمله (قبول است که)؛ even so و all the same در شروع جمله‌ی جدید به معنی «با این حال» می‌آیند.',
    examples: [
      'The proposal was approved, albeit with several amendments.',
      'Notwithstanding these objections, the committee voted in favour.',
      'Much as I admire her ambition, the timeline is unrealistic.',
    ],
  },
  'en-c11-cause-consequence-c1': {
    title: 'علت و نتیجه در استدلال رسمی: stem from، give rise to، hence، thereby',
    rule: 'stem from + علت (ناشی شدن از) و give rise to + نتیجه (باعث ایجاد … شدن). on the grounds that + جمله یعنی «به این دلیل رسمی که». hence + اسم یا عبارت کوتاه (از این رو). thereby + فعل-ing نتیجه‌ی مستقیم عمل قبل را نشان می‌دهد. consequently جمله‌ی جدید را با ویرگول آغاز می‌کند.',
    examples: [
      'Most of the confusion stems from unclear guidelines.',
      'They automated the checks, thereby halving processing times.',
      'The appeal was rejected on the grounds that the deadline had passed.',
    ],
  },
  'en-c11-perfect-infinitive': {
    title: 'مصدر کامل: seem to have done، claim to have been، glad to have met',
    rule: 'to have + اسم مفعول نشان می‌دهد کاری پیش از زمان فعل اصلی انجام شده است: بعد از seem، appear، claim، pretend، happen، و صفت‌هایی مثل glad، relieved، sorry. شکل مجهول آن to have been + اسم مفعول است. would like to have + اسم مفعول حسرت کاری انجام‌نشده در گذشته است.',
    examples: [
      'The patient seems to have recovered remarkably quickly.',
      'Several witnesses claim to have seen the suspect earlier.',
      'I would like to have attended the lecture, but I was abroad.',
    ],
  },
  'en-c11-verb-preposition-ing': {
    title: 'فعل + حرف اضافه + -ing: insist on، object to، resent، prevent from',
    rule: 'وقتی to حرف اضافه است (object to، look forward to، be accustomed to، be committed to)، بعدش -ing یا اسم می‌آید، نه فعل ساده. بعد از insist on، resent، prevent … from هم -ing می‌آید و می‌توان فاعل آن را به‌صورت مفعولی یا ملکی آورد: insist on him / his attending.',
    examples: [
      'Many participants objected to being filmed without consent.',
      'She insisted on reviewing the draft before publication.',
      'We are not accustomed to working under such tight scrutiny.',
    ],
  },
  'en-c11-advanced-comparison': {
    title: 'مقایسه‌ی پیشرفته: the more … the more، nowhere near as، all the more',
    rule: 'The + صفت/قید تفضیلی …، the + تفضیلی … رابطه‌ی مستقیم دو تغییر را می‌گوید. nowhere near as / nothing like as یعنی «اصلاً به اندازه‌ی … نیست». half / twice as … as نسبت دقیق می‌دهد. all the more + صفت/قید یعنی «بیشتر از قبل به این دلیل».',
    examples: [
      'The longer negotiations drag on, the harder a deal becomes.',
      'This quarter’s revenue is nowhere near as strong as forecast.',
      'The delay made the final breakthrough all the more rewarding.',
    ],
  },
  'en-c11-gradable-ungradable': {
    title: 'قیدهای شدت با صفت‌های درجه‌پذیر و مطلق: utterly، virtually، marginally',
    rule: 'صفت‌های مطلق/شدید (exhausted، absurd، impossible، identical) با very نمی‌آیند؛ با utterly، virtually، downright، completely می‌آیند. برای مقایسه از infinitely، vastly، considerably، marginally استفاده می‌کنیم (infinitely better، marginally cheaper).',
    examples: [
      'The revised budget is marginally lower than last year’s.',
      'Such an assumption is downright misleading.',
      'The two economic models are virtually identical.',
    ],
  },
  'en-c11-reporting-verbs-c1': {
    title: 'افعال گزارشی دقیق: allege، concede، refute، urge، boast، vow',
    rule: 'هر فعل گزارشی الگوی خودش را دارد: allege / concede / hint + that؛ refute + اسم/ادعا؛ urge + مفعول + to + فعل؛ vow + to + فعل یا that؛ boast about/of + -ing یا boast that؛ accuse + مفعول + of + -ing. الگوی فعل را همراه خودش حفظ کن.',
    examples: [
      'The spokesperson conceded that the rollout had been rushed.',
      'Regulators urged the bank to disclose its exposure immediately.',
      'The report refutes the claim that exports have stalled.',
    ],
  },
  'en-c11-impersonal-stance': {
    title: 'موضع‌گیری غیرشخصی و آکادمیک: It stands to reason، Suffice it to say',
    rule: 'در نوشتار آکادمیک و تجاری به‌جای I think از ساختارهای غیرشخصی استفاده می‌کنیم: It stands to reason that (منطقی است که)، There is little doubt that (تردید کمی هست که)، It remains to be seen whether (باید دید آیا)، Suffice it to say (that) (همین بس که).',
    examples: [
      'It stands to reason that higher tariffs will raise retail prices.',
      'It remains to be seen whether the agreement will hold.',
      'Suffice it to say, the negotiations did not go smoothly.',
    ],
  },
  // English C1.2 – written in Persian for Persian speakers
  'en-c12-reference-chains': {
    title: 'زنجیره‌ی ارجاع: the former / the latter و اسم‌های پوسته',
    rule: 'برای اشاره به دو مورد قبلی، the former اولی و the latter دومی است. برای پرهیز از تکرار، از such + اسم (such measures) و اسم‌های پوسته‌ای مثل this trend، this phenomenon، these findings استفاده می‌کنیم تا کل جمله‌ی قبل را در یک عبارت اسمی جمع کنیم.',
    examples: [
      'We discussed funding and staffing; the former is secure, but the latter remains uncertain.',
      'Enrolment fell sharply, and this trend alarmed the faculty.',
      'Such measures rarely solve the root problem.',
    ],
  },
  'en-c12-textual-ellipsis': {
    title: 'حذف متنی: gapping، حذف بعد از to و not so much X as Y',
    rule: 'برای کوتاه و روان کردن متن، بخش تکراری را حذف می‌کنیم: حذف فعل در جمله‌ی دوم (Sara chose history, and Amir physics)، نگه داشتن to به‌تنهایی (I’d love to)، حذف گروه فعلی بعد از فعل کمکی (She passed, and he did too) و الگوی not so much X as Y برای دقیق‌تر کردن توصیف.',
    examples: [
      'Mina reviewed the data, and Reza the bibliography.',
      'I meant to attend the lecture, though I didn’t manage to.',
      'It is not so much a flaw as an oversight.',
    ],
  },
  'en-c12-locative-inversion': {
    title: 'وارونگی مکانی و حرکتی: On the hill stood… و Here comes…',
    rule: 'وقتی عبارت مکان یا جهت اول جمله می‌آید، فعل حرکتی یا حالتی می‌تواند پیش از فاعل اسمی بیاید: On the hill stood a tower، Out rushed the crowd، Here comes the train، Attached is the file. نکته: اگر فاعل ضمیر باشد وارونه نمی‌شود: Here he comes (نه Here comes he).',
    examples: [
      'At the edge of the forest stood an abandoned cottage.',
      'Out burst the audience before the curtain fell.',
      'Here she comes with the manuscript.',
    ],
  },
  'en-c12-comparative-inversion': {
    title: 'وارونگی مقایسه‌ای و سبکی: as did…، than were…، so does…',
    rule: 'در نثر رسمی و ادبی، بعد از as و than می‌توان فعل کمکی را پیش از فاعل اسمی آورد: as did her predecessor، more copies than were expected. بعد از so و neither هم وارونگی می‌آید (so does، neither did) و Little + فعل کمکی + فاعل برای تأکید ادبی به کار می‌رود.',
    examples: [
      'The novel won wide praise, as did its sequel.',
      'Fewer manuscripts survived than were listed in the catalogue.',
      'The first edition was rare, and so was the second.',
    ],
  },
  'en-c12-passive-patterns': {
    title: 'الگوهای پیشرفته‌ی مجهول: have/get، need + -ing و be to be',
    rule: 'have/get + مفعول + اسم مفعول برای تجربه یا اتفاق ناخواسته (She had her car stolen) و با -ing برای به حرکت درآوردن یا تحمل وضعیت (get the system running). need + -ing معنی مجهول دارد (The lock needs fixing). be + to be + اسم مفعول برای دستور یا برنامه‌ی رسمی می‌آید.',
    examples: [
      'The witness had his phone confiscated by the officers.',
      'Several clauses in the contract need revising.',
      'All evidence is to be submitted before noon.',
    ],
  },
  'en-c12-ergative-verbs': {
    title: 'فعل‌های ارگاتیو: The door opened و Sales increased',
    rule: 'فعل‌های ارگاتیو هم متعدی به کار می‌روند و هم بدون مجهول و بدون ذکر عامل، به‌شکل لازم: The police broke up the protest → The protest broke up. فعل‌هایی مثل open، close، shatter، increase، develop، melt و dissolve وقتی تغییر خودبه‌خودی است مجهول نمی‌شوند.',
    examples: [
      'The glass shattered when the gavel struck the bench.',
      'Crime rates dropped sharply over the decade.',
      'The hearing resumed after a brief recess.',
    ],
  },
  'en-c12-conditional-alternatives': {
    title: 'جایگزین‌های if: but for، supposing، on condition that',
    rule: 'به‌جای if می‌توان از but for / without + اسم (اگر … نبود)، supposing / assuming (فرض کنیم)، on condition that (به‌شرط اینکه)، in the event of + اسم (در صورت وقوع) و ساختارهای رسمی were it not for (حال) و had it not been for (گذشته) استفاده کرد.',
    examples: [
      'But for the treaty, emissions would be far higher.',
      'Were it not for coastal wetlands, storms would cause worse damage.',
      'We will fund the scheme on condition that targets are met.',
    ],
  },
  'en-c12-conditional-nuance': {
    title: 'ظرافت‌های شرطی: if + will/would، if + should، even if',
    rule: 'بعد از if معمولاً will نمی‌آید، اما برای درخواست مؤدبانه یا میل/امتناع می‌آید: If you will wait here / If you would sign. if + should احتمال کم را نشان می‌دهد. whether or not یعنی چه بشود چه نشود؛ even if یعنی حتی اگر، و only if شرط انحصاری است.',
    examples: [
      'If you would kindly review the draft, we can proceed.',
      'If temperatures should exceed that limit, crops will fail.',
      'Even if rainfall returns, aquifers will recover slowly.',
    ],
  },
  'en-c12-preparatory-it': {
    title: 'ساختار مقدماتی it: find it + صفت + to/that',
    rule: 'وقتی مفعول یک مصدر (to …) یا بند that است، بعد از فعل‌هایی مثل find، make، consider، deem و owe یک it مقدماتی می‌گذاریم: I find it vital to sleep well. عبارت‌های ثابت take it for granted that (مسلم فرض کردن) و see to it that (مطمئن شدن از) هم همین الگو را دارند.',
    examples: [
      'Clinicians find it essential to monitor iron levels.',
      'Many people take it for granted that supplements are harmless.',
      'Please see to it that the samples are chilled.',
    ],
  },
  'en-c12-existential-there': {
    title: 'ساختارهای وجودی there: There appears to be و There being…',
    rule: 'there علاوه بر be با فعل‌هایی مثل appear/seem/happen to be می‌آید و فعل با اسمِ بعدش مطابقت می‌کند. با There is no point / use + -ing بی‌فایده بودن را می‌گوییم. There comes a time when و بند وصفی رسمی There being no alternative… نیز کاربرد سطح بالا دارند.',
    examples: [
      'There appear to be several side effects.',
      'There is no point taking vitamins without a diagnosis.',
      'There being no clear cure, doctors focused on relief.',
    ],
  },
  'en-c12-postpositive-adjectives': {
    title: 'صفت‌های پس‌اسمی: the people involved و matters concerned',
    rule: 'برخی صفت‌ها پس از اسم می‌آیند و گاهی معنای متفاوتی می‌گیرند: the people involved (افراد درگیر)، the only solution available، matters concerned (موضوعات مربوطه، در برابر concerned parents)، the president elect و بعد از ضمیرهای something/nothing (something worth noting).',
    examples: [
      'All residents involved were invited to the consultation.',
      'That is the only green corridor available in the district.',
      'The mayor elect pledged to expand tram lines.',
    ],
  },
  'en-c12-compound-modifiers': {
    title: 'صفت‌های مرکب و خط تیره: well-documented و far-reaching',
    rule: 'وقتی دو یا چند کلمه با هم پیش از اسم صفت می‌سازند، معمولاً خط تیره می‌گیرند: well-documented، far-reaching، thought-provoking، ill-equipped، state-of-the-art، self-defeating. بعد از فعل (مسندی) معمولاً خط تیره برداشته می‌شود، و قیدهای ختم به -ly (widely known) خط تیره ندارند.',
    examples: [
      'The council approved a far-reaching transit plan.',
      'Their state-of-the-art depot runs entirely on solar power.',
      'The findings are well documented across Europe.',
    ],
  },
  'en-c12-complex-prepositions': {
    title: 'حروف اضافه‌ی مرکب: in light of، in lieu of، with a view to',
    rule: 'در متن رسمی و مالی حروف اضافه‌ی چندکلمه‌ای جای پیوندهای ساده را می‌گیرند: in light of (با توجه به)، in lieu of (به‌جای)، on behalf of (از طرف)، by virtue of (به‌موجب)، at the expense of (به بهای)، irrespective of (صرف‌نظر از) و with a view to + -ing (به قصدِ).',
    examples: [
      'In light of rising inflation, the bank paused rate cuts.',
      'She accepted shares in lieu of an annual bonus.',
      'They audited the accounts with a view to cutting waste.',
    ],
  },
  'en-c12-adj-noun-preps': {
    title: 'حروف اضافه‌ی ثابت پس از صفت و اسم: averse to و discrepancy between',
    rule: 'در سطح پیشرفته هر صفت و اسم حرف اضافه‌ی ثابت خود را دارد: averse to، conducive to، tantamount to، oblivious to (+ اسم یا -ing)، penchant for، implications for و discrepancy between. اشتباه رایج این است که بعد از to فعل ساده بگذاریم، در حالی که اینجا to حرف اضافه است.',
    examples: [
      'Conservative lenders are averse to taking high risks.',
      'A sudden default would be tantamount to bankruptcy.',
      'Auditors spotted a discrepancy between the two ledgers.',
    ],
  },
  'en-c12-evaluative-language': {
    title: 'زبان نقد و قیدهای ارزیابی: tellingly، ironically، ostensibly',
    rule: 'قیدهای نظر (comment adverbs) در آغاز یا میان جمله داوری نویسنده را منتقل می‌کنند: tellingly (به‌طرزی گویا)، ironically (از قضا)، ostensibly (در ظاهر)، purportedly (بنابر ادعا)، remarkably (به‌طرزی چشمگیر). بعد از این قیدها در آغاز جمله ویرگول می‌آید و لحن نقد را دقیق می‌کنند.',
    examples: [
      'Tellingly, the director omitted the final chapter from the script.',
      'Ostensibly a thriller, the film is actually a quiet family drama.',
      'Purportedly based on diaries, the screenplay invents most scenes.',
    ],
  },
  'en-c12-diplomatic-softening': {
    title: 'نرم‌سازی دیپلماتیک: I was wondering if… و With respect…',
    rule: 'برای نقد محترمانه یا مخالفت حرفه‌ای، حکم مستقیم را نرم می‌کنیم: I was wondering if…، It might be worth + -ing، I’m not entirely convinced that…، With respect, I’d beg to differ و قیدهای نرم‌کننده مثل slightly، somewhat و rather. این ساختارها نقد را دقیق و مؤدبانه نگه می‌دارند.',
    examples: [
      'I was wondering if we might trim the opening montage.',
      'It might be worth reconsidering the pacing in act two.',
      'With respect, I’d beg to differ on the soundtrack.',
    ],
  },
  // English C2.1 – written in Persian for Persian speakers
  'en-c21-register-shift': {
    title: 'تغییر سطح زبان: ask / question / interrogate و قیدهای رسمی',
    rule: 'در انگلیسی سه‌گانه‌های ریشه‌ای لحن را عوض می‌کنند: واژه‌ی آنگلوساکسون روزمره است (ask، end)، واژه‌ی فرانسوی خنثی‌تر (question، finish)، و واژه‌ی لاتینی رسمی و دقیق (interrogate، terminate). قیدهای رسمی مثل whereby (که از طریق آن)، hitherto (تاکنون) و thereafter (پس از آن) در متون حقوقی و علمی می‌آیند.',
    examples: [
      'ask (روزمره) · question (خنثی) · interrogate (رسمی)',
      'A scheme whereby residents share solar power.',
      'Hitherto unknown manuscripts surfaced in the archive.',
    ],
  },
  'en-c21-understatement': {
    title: 'کم‌گویی و نفیِ ضد: not unimpressive، hardly ideal',
    rule: 'در انگلیسیِ مودبانه و طنزآمیز، به‌جای صفت تند از نفیِ ضد (litotes: not unimpressive، no small feat) یا کم‌گویی (meiosis: hardly ideal، rather unfortunate، a touch ambitious) استفاده می‌کنند. معنی واقعی معمولاً بسیار قوی‌تر از ظاهر جمله است.',
    examples: [
      'Her debut novel is not unimpressive.',
      'Losing the main server before launch is hardly ideal.',
      'Finishing the project on time was no small feat.',
    ],
  },
  'en-c21-parallelism': {
    title: 'توازن نحوی: سه‌گانه، تضاد و تقارن معکوس',
    rule: 'در نثر فاخر و سخنرانی، بخش‌های هم‌تراز شکل دستوری یکسان می‌گیرند: سه‌گانه (tricolon) سه بخش هم‌وزن می‌سازد، تضاد (antithesis) دو مفهوم روبه‌رو را کنار هم می‌گذارد، و تقارن معکوس (chiasmus) ترتیب را برمی‌گرداند (A–B / B–A). برهم‌زدن شکل دستوری ریتم جمله را می‌شکند.',
    examples: [
      'We came to listen, to learn, and to act.',
      'Patience builds trust; haste destroys it.',
      'Ask not what the plan promises, but what you promise the plan.',
    ],
  },
  'en-c21-rhetorical-devices': {
    title: 'پرسش بلاغی و امتیازدهی رسمی',
    rule: 'پرسش بلاغی برای اقناع است نه جواب گرفتن. برای پذیرشِ مؤدبانه‌ی بخشی از حرف مقابل و ردِ نتیجه‌اش از عبارت‌های ثابت می‌آورند: Be that as it may، Far be it from me to + فعل ساده، Tempting though it is، و Much though one might wish.',
    examples: [
      'Be that as it may, the budget still falls short.',
      'Far be it from me to question the committee’s motives.',
      'Tempting though it is to delay, we must vote today.',
    ],
  },
  'en-c21-metaphor-families': {
    title: 'خانواده‌های استعاره در اقتصاد و گفتمان عمومی',
    rule: 'گفتمان اقتصادی و خبری بر استعاره‌های منظم تکیه دارد: دریا و آب (weather the storm، watershed، ripple effect)، معماری (bolster، erode، cornerstone)، مسیر (bottleneck، roadmap) و نبرد (spearhead، fend off). در یک جمله، استعاره‌های ناهماهنگ را با هم قاطی نکن.',
    examples: [
      'Small exporters struggled to weather the storm.',
      'Chronic inflation can erode public confidence.',
      'A single port strike caused a ripple effect across Europe.',
    ],
  },
  'en-c21-fixed-binomials': {
    title: 'جفت‌واژه‌های ثابت: by and large، null and void',
    rule: 'جفت‌واژه‌های ثابت (binomials) دو واژه‌اند که با and یا or با ترتیب تغییرناپذیر کنار هم می‌آیند: by and large (به‌طور کلی)، null and void (باطل)، pros and cons، wear and tear، trial and error، far and wide، part and parcel، safe and sound. جای دو کلمه عوض نمی‌شود.',
    examples: [
      'By and large, the reforms met expectations.',
      'The unsigned clause was declared null and void.',
      'Occasional setbacks are part and parcel of research.',
    ],
  },
  'en-c21-absolute-clauses': {
    title: 'جمله‌واره‌ی مطلق: Weather permitting، That said',
    rule: 'جمله‌واره‌ی مطلق (nominative absolute) فاعلِ جداگانه‌ی خودش را همراه با صفت فاعلی/مفعولی یا صفت می‌آورد، بدون فعلِ صرف‌شده: Weather permitting، All things considered، The deal having been signed، Eyes fixed on the screen، That said. برای فشرده‌سازی رسمی به کار می‌رود.',
    examples: [
      'Weather permitting, the ceremony will take place outdoors.',
      'The contract having been signed, work began immediately.',
      'All things considered, the merger proved remarkably smooth.',
    ],
  },
  'en-c21-extraposition-weight': {
    title: 'وزنِ پایان جمله و برون‌نهادن (Extraposition)',
    rule: 'در انگلیسیِ طبیعی، بخش طولانی و سنگین به آخر جمله می‌رود (end-weight). به‌جای فاعلِ سنگینِ That-clause، از It ساختگی استفاده می‌کنیم: It surprised us that he resigned. البته در متنِ بسیار رسمی، That + بند در جایگاه فاعل هم ممکن است و فعلش مفرد است.',
    examples: [
      'It remains unclear whether the algorithm scales safely.',
      'We find it remarkable that the model passed every audit.',
      'That the dataset was incomplete soon became evident.',
    ],
  },
  'en-c21-irony-implicature': {
    title: 'کنایه و معنای ضمنی: As if…، Tell me about it',
    rule: 'در کاربست‌شناسی، گوینده اغلب معنای اصلی را غیرمستقیم می‌رساند. عبارت‌هایی مثل As if … (اصلاً محال است!)، Don’t tell me … (نگو که دوباره …)، Not that I’m complaining (کنایه‌آمیز) و Tell me about it (دقیقاً می‌فهمم، خودم کشیده‌ام!) لحن طنز یا شکایت ظریف می‌سازند.',
    examples: [
      'As if anyone actually reads a forty-page policy memo.',
      'Don’t tell me the printer jammed five minutes before the pitch.',
      'The commute was brutal today. — Tell me about it!',
    ],
  },
  'en-c21-vague-distancing': {
    title: 'فاصله‌گذاری و بیان غیرقطعی: so to speak، as it were',
    rule: 'برای فاصله گرفتن از دقتِ لفظیِ یک تعبیر یا نقل غیرمستقیم، از نشانه‌های فاصله‌گذاری استفاده می‌کنیم: so to speak و as it were (به‌اصطلاح)، in a manner of speaking (به‌نوعی)، loosely speaking (به‌طور کلی)، or words to that effect (یا چیزی به این مضمون)، و supposedly (به‌ظاهر/ادعا می‌شود).',
    examples: [
      'He was asked to step down, or words to that effect.',
      'The new director is, as it were, the architect of the turnaround.',
      'The update was supposedly tested before release.',
    ],
  },
  'en-c21-formulaic-subjunctive': {
    title: 'وجه التزامی ثابت: Suffice it to say، Come what may',
    rule: 'برخی عبارت‌های کهن شکل ساده‌ی التزامی (فعل بدون s و بدون زمان) را حفظ کرده‌اند و تغییرپذیر نیستند: Suffice it to say (همین بس که)، Come what may (هرچه پیش آید)، Be that as it may، Far be it from me، Heaven forbid، Lest we forget (مبادا فراموش کنیم) و So be it.',
    examples: [
      'Suffice it to say, the clinical trial exceeded expectations.',
      'Come what may, patient confidentiality comes first.',
      'Lest we forget, earlier vaccines took decades to develop.',
    ],
  },
  'en-c21-modal-subtlety': {
    title: 'ظرافت‌های وجهی: might as well، would rather have، dare / need',
    rule: 'may/might as well یعنی «حالا که این‌طور شد، بهتر است …». would rather have + اسم مفعول حسرت انتخابی در گذشته است. should happen to احتمال کم در شرط رسمی است. dare و need در جمله‌ی منفی و پرسشیِ رسمی می‌توانند بی‌نیاز از do به‌عنوان نیمه‌وجهی بیایند: Need we ask? / Dare I say…',
    examples: [
      'Since the clinic is closed, we might as well call tomorrow.',
      'I would rather have consulted a specialist earlier.',
      'Need we repeat the dosage if symptoms subside?',
    ],
  },
  'en-c21-headlinese': {
    title: 'دستور تیترها: حال ساده برای گذشته و مصدر برای آینده',
    rule: 'تیترهای خبری برای صرفه‌جویی در فضا قوانین خاص دارند: حال ساده برای رویداد گذشته (Minister quits)، مصدر با to برای آینده (Bank to cut rates)، حذف حروف تعریف و فعل be (Bridge damaged)، و فعل‌های کوتاه و پرانرژی مثل vow (قول دادن)، slam (تاختن به)، spark (برپا کردن)، bid (تلاش)، axe (حذف کردن).',
    examples: [
      'Central Bank to Hike Rates Amid Inflation Fears',
      'Opposition Slams Tax Bill as Talks Stall',
      'Tech Giant Axes 400 Roles in Cost-Cutting Drive',
    ],
  },
  'en-c21-framing-bias': {
    title: 'قاب‌بندی خبری و پیش‌فرض: claim در برابر reveal',
    rule: 'انتخاب فعل گزارشگر جهت‌گیری نویسنده را نشان می‌دهد: reveal و confirm گزارش را حقیقت فرض می‌کنند، claim و allege تردید می‌اندازند، admit و concede پذیرشِ ناخوشایند را القا می‌کنند، و point out / explain خنثی‌ترند. قید allegedly برای اتهام اثبات‌نشده و reportedly برای نقلِ منابع است.',
    examples: [
      'Auditors revealed three undisclosed accounts. (قطعی)',
      'The spokesperson claimed the leak was harmless. (با تردید)',
      'The firm allegedly ignored safety warnings.',
    ],
  },
  'en-c21-neologisms-blends': {
    title: 'واژه‌سازی نوین: آمیخته‌ها، تغییر نقش و پیشوندهای زایا',
    rule: 'انگلیسیِ معاصر با سه روش واژه می‌سازد: آمیخته‌سازی (blends: fintech، netizen، infodemic)، تغییر نقش بدون پسوند (conversion: to spearhead، to greenlight، to benchmark)، و پیشوندهای زایا مثل meta- (فرا)، pseudo- (شبه)، quasi- (نیمه/به‌ظاهر) و hyper- (بیش‌ازحد).',
    examples: [
      'The board greenlit the prototype after benchmarking competitors.',
      'A quasi-autonomous network handles routine alerts.',
      'Hyper-personalised feeds can trap users in echo chambers.',
    ],
  },
  'en-c21-subtle-synonyms': {
    title: 'بار معنایی مترادف‌ها: frugal در برابر stingy',
    rule: 'دو واژه‌ی هم‌معنی از نظر معنای پایه (denotation) اغلب بار احساسیِ متفاوتی (connotation) دارند: frugal (صرفه‌جو، مثبت) در برابر stingy (خسیس، منفی)؛ assertive/pushy؛ renowned/notorious؛ candid/blunt؛ meticulous/pedantic. در سطح C2 انتخاب درستِ بار معنایی حیاتی است.',
    examples: [
      'She is frugal with resources, not stingy.',
      'His candid critique helped, whereas hers felt needlessly blunt.',
      'A meticulous editor catches errors; a pedantic one stalls progress.',
    ],
  },
  // English C2.2 – written in Persian for Persian speakers
  'en-c22-literary-syntax': {
    title: 'نحو ادبی: گفتار غیرمستقیم آزاد، وارونگی و حذف',
    rule: 'در نثر ادبی، گفتار غیرمستقیم آزاد صدای شخصیت را بدون فعل نقل‌قول در سوم‌شخص می‌آورد. وارونگی شاعرانه قید مکان یا صفت را اول جمله می‌گذارد (Down fell the rain). زنجیره‌ی وجه وصفی و ایجاز (zeugma و ellipsis) نثر را فشرده و آهنگین می‌کنند.',
    examples: [
      'Could she really leave before dawn? She would not hesitate again.',
      'Across the silent valley echoed the distant bells.',
      'He lost his temper and his keys in the same afternoon.',
    ],
  },
  'en-c22-figurative-devices': {
    title: 'آرایه‌های ادبی: مجاز، کنایه، پارادوکس و حسن‌تعبیر',
    rule: 'مجاز مرسل (metonymy) نامی مرتبط را جای مفهوم می‌گذارد (the Crown برای سلطنت) و مجاز جزء به کل (synecdoche) بخش را جای کل می‌آورد (all hands on deck). oxymoron دو مفهوم متضاد کنار هم است، euphemism تعبیر نرم‌تر، hyperbole اغراق و personification جان‌بخشی است.',
    examples: [
      'The White House issued a brief statement. (metonymy)',
      'A deafening silence followed the announcement. (oxymoron)',
      'The wind whispered through the empty orchard. (personification)',
    ],
  },
  'en-c22-legal-structures': {
    title: 'ساختارهای حقوقی: shall، whereas، notwithstanding',
    rule: 'در متن قرارداد و قانون، shall برای الزام حقوقی به کار می‌رود (The tenant shall pay). whereas مقدمه و زمینه را می‌آورد، notwithstanding یعنی «با وجود»، pursuant to یعنی «به موجب»، subject to یعنی «مشروط به» و without prejudice to یعنی «بدون لطمه به».',
    examples: [
      'The contractor shall deliver the final report within thirty days.',
      'Notwithstanding the delay, the agreement remains binding.',
      'Pursuant to Clause 4, all disputes are subject to arbitration.',
    ],
  },
  'en-c22-nominal-density': {
    title: 'فشردگی اسمی و عبارت‌های the extent / degree to which',
    rule: 'نثر حقوقی و رسمی اطلاعات را در گروه‌های اسمی چندلایه با پیش‌وابسته و پس‌وابسته جمع می‌کند. برای سنجش میزان در ساختارهای رسمی از the extent to which و the degree to which استفاده می‌کنیم؛ حرف اضافه to قبل از which می‌آید، نه that.',
    examples: [
      'The extent to which the statute applies remains contested.',
      'A newly enacted municipal housing ordinance took effect today.',
      'The degree to which courts defer to agencies varies widely.',
    ],
  },
  'en-c22-uk-us-grammar': {
    title: 'تفاوت‌های دستوری انگلیسی بریتانیایی و آمریکایی',
    rule: 'در بریتانیا اسم‌های جمع‌نما (team, government) می‌توانند فعل جمع بگیرند (The team are ready)، اما در آمریکا معمولاً مفردند. آمریکا از gotten و گذشته‌ی ساده با just/already/yet استفاده می‌کند؛ بریتانیا got، حال کامل و have you got را ترجیح می‌دهد. different from/to/than هم متفاوت است.',
    examples: [
      'UK: The committee have reached a decision. · US: The committee has reached a decision.',
      'UK: Have you eaten yet? · US: Did you eat yet?',
      'UK: It has got much colder. · US: It has gotten much colder.',
    ],
  },
  'en-c22-uk-us-lexis': {
    title: 'واژه‌های دوپهلو در انگلیسی بریتانیایی و آمریکایی',
    rule: 'بعضی واژه‌ها در بریتانیا و آمریکا معنای متفاوت یا حتی متضاد دارند: table a motion در بریتانیا یعنی «طرح کردن» اما در آمریکا «به تعویق انداختن». homely در بریتانیا «دنج» و در آمریکا «بی‌ظرافت» است؛ momentarily در آمریکا «به‌زودی» و در بریتانیا «برای لحظه‌ای کوتاه».',
    examples: [
      'UK: She tabled a proposal for debate. · US: They tabled the bill until autumn.',
      'UK: quite good (نسبتاً خوب) · US: quite good (خیلی خوب)',
      'UK: a fortnight (دو هفته) · US: two weeks',
    ],
  },
  'en-c22-proverb-grammar': {
    title: 'ساختار حذفی در ضرب‌المثل‌های انگلیسی',
    rule: 'بسیاری از ضرب‌المثل‌های انگلیسی فعل یا فاعل را حذف می‌کنند و بر تقارن تکیه دارند: Out of sight, out of mind؛ Easy come, easy go؛ Better safe than sorry. الگوی The + صفت تفضیلی …، the + صفت تفضیلی و امر کهن Waste not, want not نیز بسیار رایج‌اند.',
    examples: ['Out of sight, out of mind.', 'The sooner, the better.', 'Waste not, want not.'],
  },
  'en-c22-cultural-allusions': {
    title: 'اشارات فرهنگی و ادبی: Achilles’ heel، catch-22 و …',
    rule: 'در انگلیسی سطح استادی اشاره‌های اسطوره‌ای، تاریخی و ادبی بار معنایی فشرده دارند: Achilles’ heel (نقطه‌ضعف مهلک)، Pandora’s box (سرچشمه‌ی دردسرهای بی‌پایان)، Pyrrhic victory (پیروزی پرهزینه)، catch-22 (بن‌بست دوگانه) و red herring (انحراف حواس).',
    examples: [
      'Poor logistics proved to be the campaign’s Achilles’ heel.',
      'Winning the lawsuit at bankrupting cost was a Pyrrhic victory.',
      'You need experience to get a job, and a job to get experience—a classic catch-22.',
    ],
  },
  'en-c22-logical-connectors': {
    title: 'پیوندهای منطقی و فلسفی: ergo، vis-à-vis، a priori',
    rule: 'در استدلال فلسفی و دانشگاهی از پیوندهای دقیق و وام‌واژه‌های لاتین و فرانسوی استفاده می‌شود: ergo (بنابراین)، ipso facto (به‌خودی‌خود)، a priori (پیشینی)، vis-à-vis (در قبال/نسبت به)، conversely (برعکس)، by the same token (به همان قیاس) و mutatis mutandis (با اعمال تغییرات لازم).',
    examples: [
      'The premise is false; ergo, the conclusion cannot stand.',
      'Rights entail duties; by the same token, authority entails accountability.',
      'We must reassess our policy vis-à-vis emerging technologies.',
    ],
  },
  'en-c22-counterfactual-chains': {
    title: 'زنجیره‌های شرطی خلاف واقع: Even had …، Were it to have …',
    rule: 'برای بررسی زنجیره‌ای پیامدهای فرضی در فلسفه و اخلاق، شرط‌های وارونه و لایه‌لایه به کار می‌روند: Even had they intervened…، Were the policy to have succeeded…، What if courts were to reject…. زمان هر بند رابطه‌ی گذشته و نتیجه‌ی آن را دقیق مشخص می‌کند.',
    examples: [
      'Even had the warning arrived earlier, the outcome might not have changed.',
      'Were the treaty to have been ratified, emissions would be lower today.',
      'What if the committee were to overturn its own precedent?',
    ],
  },
  'en-c22-sensory-modifiers': {
    title: 'توصیف‌گرهای حسی و نقد هنری: قید + صفت',
    rule: 'در نقد هنر و ادبیات، قیدهای دقیق بار حسی و ارزشی صفت را تیز می‌کنند: painstakingly crafted (با وسواس ساخته)، hauntingly evocative (برانگیزاننده و ماندگار)، starkly minimalist (به‌شدت مینیمال)، deeply resonant (عمیقاً تأثیرگذار) و richly textured (پربافت و غنی).',
    examples: [
      'The film offers a hauntingly evocative portrait of exile.',
      'Her starkly minimalist sculptures command the entire gallery.',
      'The novel is a richly textured meditation on memory.',
    ],
  },
  'en-c22-participle-adjectives-c2': {
    title: 'صفت‌های مرکب وصفی: awe-inspiring، much-vaunted، hard-won',
    rule: 'صفت‌های مرکب با اسم مفعول یا وجه وصفی پیش از اسم خط تیره می‌گیرند: اسم/قید + -ing برای اثر فعال (awe-inspiring, thought-provoking) و قید/صفت + اسم مفعول برای حالت مفعولی (much-vaunted, little-known, hard-won, ill-fated). پس از فعل ربطی معمولاً بدون خط تیره‌اند.',
    examples: [
      'The museum unveiled a little-known masterpiece from 1640.',
      'Their hard-won reforms reshaped public architecture.',
      'The much-vaunted exhibition drew mixed reviews.',
    ],
  },
  'en-c22-complex-clauses-c2': {
    title: 'جمله‌واره‌های قیدی و شرطی پیچیده: however، whatever، no matter',
    rule: 'برای تعمیم یا تقابل در سیاست‌گذاری از کلمات -ever و no matter استفاده می‌کنیم: however + صفت/قید + فاعل + فعل (however daunting it may seem)، whatever + اسم (whatever the cost)، no matter how/what و whoever + فعل. بعد از این بندها ترتیب اصلی جمله حفظ می‌شود.',
    examples: [
      'However daunting the transition may seem, delay is costlier.',
      'Whatever the short-term cost, grid modernisation is essential.',
      'No matter how ambitious the pledge, enforcement determines results.',
    ],
  },
  'en-c22-precision-quantifiers': {
    title: 'مقدارنماهای دقیق: a fraction of، upwards of، all but',
    rule: 'برای بیان دقیق آمار و نسبت‌ها در گزارش و سیاست‌گذاری: a fraction of (کسری کوچک)، the overwhelming majority (اکثریت قاطع)، upwards of (بیش از)، scarcely any (تقریباً هیچ)، virtually none (عملاً هیچ)، all but (تقریباً به‌طور کامل) و anything but (به‌هیچ‌وجه).',
    examples: [
      'Only a fraction of the pledged funds reached rural communities.',
      'The project will cost upwards of two billion dollars.',
      'The coastal wetlands have been all but erased by erosion.',
    ],
  },
  'en-c22-nuance-particles': {
    title: 'نشانه‌های ظرافت و موضع‌گیری: mind you، if anything، for all that',
    rule: 'نشانه‌های موضع‌گیری لحن گوینده را دقیق تنظیم می‌کنند: incidentally (به‌مناسبت/راستی)، frankly (صادقانه)، admittedly (باید پذیرفت)، mind you (البته یادت باشد)، by all means (حتماً)، for all that (با همه‌ی این‌ها) و if anything (اگر قرار باشد چیزی بگویم، حتی بیشتر).',
    examples: [
      'The draft is ambitious—mind you, the budget is still uncertain.',
      'He did not soften his critique; if anything, he sharpened it.',
      'The talks were tense; for all that, both delegations signed.',
    ],
  },
  'en-c22-c2-synthesis': {
    title: 'جمع‌بندی ظرایف C2: like/as، fewer/less، lie/lay، imply/infer',
    rule: 'در سطح استادی تفاوت‌های دقیق تعیین‌کننده‌اند: fewer برای شمارا و less برای ناشمارا؛ lie (دراز کشیدن، لازم: lay/lain) و lay (گذاشتن، متعدی: laid)؛ rise (لازم) و raise (متعدی)؛ imply (اشاره کردن) و infer (برداشت کردن)؛ disinterested (بی‌طرف) و uninterested (بی‌علاقه)؛ کل comprises اجزا.',
    examples: [
      'Fewer delegates attended this year, and there was less debate.',
      'Her tone implied doubt, from which I inferred a refusal.',
      'The panel comprises five disinterested experts.',
    ],
  },
  'fr-tu-vous': {
    title: 'tu or vous?',
    rule: 'Use tu with friends, family, children and people your age you know well. Use vous with strangers, your boss, your teacher and shop staff, and always when you speak to more than one person. Switch to tu only when the other person offers it.',
    examples: [
      'Salut, Léa ! Tu vas bien ? → friend',
      'Bonjour, madame. Vous allez bien ? → a stranger',
      'Bonjour à tous. Vous êtes prêts ? → several people',
    ],
  },
  'fr-questions': {
    title: 'Asking how someone is',
    rule: 'Comment asks about the manner. With tu the question is Comment vas-tu ?, with vous it is Comment allez-vous ? (verb first, joined to the pronoun by a hyphen). Among friends the voice is enough: Ça va ? goes up at the end.',
    examples: ['Comment vas-tu ?', 'Comment allez-vous ?', 'Ça va ? – Oui, ça va bien.'],
  },
  'fr-pronouns': {
    title: 'Subject pronouns',
    rule: 'The pronoun decides the verb form: je, tu, il/elle/on, nous, vous, ils/elles. Il, elle and on share one form, and so do ils and elles. In everyday speech on means “we” and takes the il form. Before a vowel je becomes j’.',
    examples: [
      'je parle · tu parles · il/elle/on parle',
      'nous parlons · vous parlez · ils/elles parlent',
      'On habite à Lyon. = Nous habitons à Lyon.',
    ],
  },
  'fr-etre-avoir': {
    title: 'être and avoir',
    rule: 'The two most important verbs are irregular, so learn them as they are. être: suis, es, est, sommes, êtes, sont. avoir: ai, as, a, avons, avez, ont. Use être for who you are, where you are from and your job: no article after it.',
    examples: ['Je suis étudiante.', 'Nous sommes de Lyon.', 'Elle a un frère.'],
  },
  'fr-er-verbs': {
    title: 'Regular -er verbs',
    rule: 'Drop -er and add -e, -es, -e, -ons, -ez, -ent: parler gives je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Only nous and vous sound different. Before a vowel or a mute h, je becomes j’: j’habite.',
    examples: ['Je parle français.', 'J’habite à Paris.', 'Ils habitent à Nice.'],
  },
  'fr-articles': {
    title: 'le, la, l’, les',
    rule: 'Every noun is masculine (le) or feminine (la), so learn the article with the noun. Before a vowel or a mute h both become l’. The plural is les for both genders. The indefinite articles are un / une, and des in the plural.',
    examples: [
      'le professeur · la ville · l’école',
      'les étudiants · des amis',
      'un livre · une table',
    ],
  },
  'fr-gender': {
    title: 'Masculine and feminine',
    rule: 'Nationalities and jobs have a feminine form, usually with -e added: étudiant, étudiante. The endings -ien and -ier become -ienne and -ière. Some words do not change: suisse, journaliste. After être you use no article.',
    examples: [
      'Il est français. Elle est française.',
      'Il est italien. Elle est italienne.',
      'Il est suisse. Elle est suisse.',
    ],
  },
  'fr-possessives': {
    title: 'mon, ma, mes',
    rule: 'The possessive agrees with the thing owned, not with the owner: mon père, ma mère, mes parents. Singular masculine / feminine / plural: mon, ma, mes (my), ton, ta, tes (your), son, sa, ses (his or her). Before a vowel the feminine takes mon: mon amie.',
    examples: [
      'mon frère · ma sœur · mes parents',
      'ton père · ta mère · tes cousins',
      'Paul et son frère · Léa et sa tante',
    ],
  },
  'fr-adjectives': {
    title: 'Adjectives agree',
    rule: 'An adjective agrees with the noun: add -e for the feminine and -s for the plural (grand, grande, grands, grandes). Some change more: sportif becomes sportive, gentil becomes gentille. Adjectives ending in -e keep one form for both genders: jeune, sympa.',
    examples: [
      'Mon père est grand. Ma mère est grande.',
      'Mes frères sont sportifs.',
      'Léa est gentille.',
    ],
  },
  'fr-cest-il-est': {
    title: 'C’est or il est?',
    rule: 'To say who someone is, use c’est with a noun that has an article or a possessive. To describe them, use il est or elle est with an adjective, or with a job without an article. So: C’est mon frère. Il est grand. Elle est médecin.',
    examples: ['C’est mon frère. Il est grand.', 'C’est Léa. Elle est sympa.', 'Elle est médecin.'],
  },
  'fr-plurals': {
    title: 'Plurals',
    rule: 'Most nouns add a silent -s in the plural, so you hear the plural only in the article: le, la and l’ become les, and un and une become des. Nouns in -eau and -al change differently: un bateau, des bateaux; un animal, des animaux.',
    examples: ['un frère, des frères', 'la sœur, les sœurs', 'un enfant, des enfants'],
  },
  'fr-pronominal': {
    title: 'Pronominal verbs',
    rule: 'A pronominal verb has a small pronoun before it that matches the subject: je me lève, tu te laves, il se couche, nous nous reposons, vous vous habillez, elles se promènent. Me, te and se become m’, t’ and s’ before a vowel or h: je m’habille. In the negative ne goes before the pronoun.',
    examples: [
      'Je me lève à sept heures.',
      'Elle s’habille vite.',
      'Nous ne nous couchons pas tôt.',
    ],
  },
  'fr-frequency': {
    title: 'How often?',
    rule: 'Short adverbs of frequency (toujours, souvent, rarement, parfois) go right after the verb: il se lève toujours tôt. Tous les jours, d’habitude and parfois can also open the sentence. Never is ne … jamais around the verb, without pas: je ne me couche jamais tard.',
    examples: [
      'Je me douche toujours le matin.',
      'Parfois, nous dînons dehors.',
      'Il ne fait jamais la vaisselle.',
    ],
  },
  'fr-sequence': {
    title: 'First, then, finally',
    rule: 'Order a day with d’abord, ensuite (or puis) and enfin. Avant and après come before a noun: avant le dîner, après le travail. For times use à (à sept heures), vers for around (vers huit heures) and de … à … for from … to (de neuf heures à midi).',
    examples: [
      'D’abord, je me lève. Ensuite, je mange.',
      'Je rentre vers six heures.',
      'Je travaille de neuf heures à cinq heures.',
    ],
  },
  'fr-passe-compose-avoir': {
    title: 'The passé composé with avoir',
    rule: 'To say what happened, use avoir in the present plus the past participle: j’ai mangé, tu as fini, nous avons attendu. Participles: -er → -é, -ir → -i, -re → -u; some are irregular (fait, pris, eu, été). In the negative ne … pas wraps avoir: je n’ai pas mangé.',
    examples: [
      'Hier, j’ai regardé un film.',
      'Nous avons fêté son anniversaire.',
      'Il n’a pas fini.',
    ],
  },
  'fr-time-markers': {
    title: 'Past and future time markers',
    rule: 'Look back with hier, avant-hier and il y a + a length of time (il y a deux jours). Look ahead with demain, après-demain and dans + a length of time (dans deux jours). Dernier (last) and prochain (next) follow the noun and agree with it: la semaine dernière, le mois prochain.',
    examples: [
      'Hier soir, j’ai dîné chez eux.',
      'Elle a eu un bébé il y a deux jours.',
      'Samedi prochain, nous partons.',
    ],
  },
  'fr-a12-object-pronouns': {
    title: 'le, la, l’, les',
    rule: 'Replace a known thing with le (masculine), la (feminine), l’ (before a vowel) or les (plural). The pronoun goes right before the verb, or before the infinitive: je la prends, je vais la prendre. In the negative ne comes before it: je ne la prends pas. In the passé composé it goes before avoir: je l’ai pris.',
    examples: ['Je la prends.', 'Il les répare aujourd’hui.', 'Je ne l’aime pas.'],
  },
  'fr-y': {
    title: 'The little word y',
    rule: 'Y replaces a place that began with à, dans, chez or en. It goes right before the verb (or before the infinitive), like le, la, les: j’y vais, je n’y vais pas, je vais y aller. It never stays at the end of the sentence.',
    examples: ['Tu vas à la cave ? Oui, j’y vais.', 'Nous y habitons.', 'Je ne vais pas y aller.'],
  },
  'fr-rules': {
    title: 'Rules and orders',
    rule: 'Written rules use the infinitive: Ne pas fumer. Ne pas entrer. Il est interdit de + infinitive is the formal way: Il est interdit de fumer. To tell someone directly, use the imperative: Fermez la porte ! Ne laissez pas de clés ! In the negative ne … pas wraps the imperative.',
    examples: ['Ne pas fumer.', 'Il est interdit de fumer ici.', 'Ne faites pas de bruit !'],
  },
  'fr-place-more': {
    title: 'au-dessus de, au milieu de …',
    rule: 'Many place words end in de: au-dessus de, en dessous de, au milieu de, autour de, à l’intérieur de, au fond de. De combines with the article: de + le = du, de + les = des, but de la and de l’ stay. So: au milieu du salon, autour de la table.',
    examples: [
      'La lampe est au-dessus de la table.',
      'Le tapis est au milieu du salon.',
      'Le chat est sous le lit.',
    ],
  },
  'fr-a12-comparison': {
    title: 'plus, moins, aussi … que',
    rule: 'Compare with plus (more), moins (less) or aussi (as) + adjective + que: Le train est plus rapide que le bus. L’hôtel est aussi cher que l’auberge. Bon is special: the comparative is meilleur, never plus bon. It agrees: meilleure, meilleurs.',
    examples: [
      'Elle est plus grande que moi.',
      'Il est moins bruyant qu’avant.',
      'Ce film est meilleur.',
    ],
  },
  'fr-a12-partir': {
    title: 'partir, sortir, dormir',
    rule: 'These -ir verbs do not take -iss-. In the singular they lose the last consonant of the stem and add -s, -s, -t: je pars, tu pars, il part. The plural is regular: nous partons, vous partez, ils partent. Sortir (je sors) and dormir (je dors) work the same way.',
    examples: ['Je pars lundi.', 'Tu sors ce soir ?', 'Ils dorment à l’hôtel.'],
  },
  'fr-a12-pc-etre': {
    title: 'The passé composé with être',
    rule: 'Verbs of movement and change use être, not avoir: aller, arriver, partir, rester, sortir, venir, entrer, tomber. The participle agrees with the subject: elle est allée, nous sommes partis. Ne … pas wraps être: je ne suis pas resté.',
    examples: ['Je suis allé à la mer.', 'Elle est arrivée hier.', 'Ils sont restés à l’hôtel.'],
  },
  'fr-a12-cetait': {
    title: 'c’était, il y avait',
    rule: 'To describe a past place or situation use c’était (it was) and il y avait (there was, there were). The weather is il faisait beau. They stay the same for singular and plural: il y avait une plage, il y avait des touristes.',
    examples: ['C’était super !', 'Il y avait beaucoup de monde.', 'Il faisait beau.'],
  },
  'fr-a12-avoir-mal': {
    title: 'avoir mal à',
    rule: 'To say where it hurts, use avoir mal à + the part of the body. À joins the article: à + le = au, à + les = aux, but à la and à l’ stay. So: j’ai mal à la tête, il a mal au dos, elle a mal aux dents, nous avons mal à l’oreille.',
    examples: ['J’ai mal à la tête.', 'Il a mal au dos.', 'Elle a mal aux dents.'],
  },
  'fr-a12-devoir-falloir': {
    title: 'devoir and il faut',
    rule: 'Devoir (must, have to) is irregular: je dois, tu dois, il doit, nous devons, vous devez, ils doivent. It is followed by an infinitive. Il faut + infinitive says what is needed in general; il ne faut pas means you must not.',
    examples: ['Je dois aller chez le médecin.', 'Il faut se reposer.', 'Il ne faut pas fumer.'],
  },
  'fr-a12-lui-leur': {
    title: 'lui and leur',
    rule: 'Lui replaces à + one person, leur replaces à + several people. They go before the verb: je lui téléphone, je leur parle. Use them with parler, téléphoner, donner, dire, demander, répondre. Leur never takes an -s as a pronoun.',
    examples: ['Je lui téléphone.', 'Le médecin leur parle.', 'Il ne lui répond pas.'],
  },
  'fr-a12-pc-pronominal': {
    title: 'Pronominal verbs in the past',
    rule: 'Pronominal verbs form the passé composé with être: je me suis blessé, tu t’es reposé, nous nous sommes soignés. The participle agrees with the subject: elle s’est blessée. In the negative ne … pas wraps me suis: je ne me suis pas reposé.',
    examples: [
      'Je me suis blessé au pied.',
      'Elle s’est reposée.',
      'Nous ne nous sommes pas soignés.',
    ],
  },
  'fr-a12-because': {
    title: 'pourquoi, parce que, alors',
    rule: 'Ask for a reason with pourquoi and answer with parce que (parce qu’ before a vowel): Pourquoi tu restes au lit ? – Parce que je suis malade. Alors introduces the result: Je suis malade, alors je reste au lit.',
    examples: [
      'Pourquoi tu tousses ?',
      'Parce que je suis enrhumé.',
      'J’ai de la fièvre, alors je reste au lit.',
    ],
  },
  'fr-a12-savoir-pouvoir': {
    title: 'savoir, pouvoir, vouloir',
    rule: 'Savoir means to know how to do something you have learnt: je sais conduire. Pouvoir means can, to be allowed or able: je peux venir. Vouloir means to want: je veux travailler. All three are irregular and are followed by an infinitive.',
    examples: [
      'Elle sait parler anglais.',
      'Je peux venir demain.',
      'Nous voulons changer de poste.',
    ],
  },
  'fr-a12-si-present': {
    title: 'si + present',
    rule: 'Si (if) is followed by the present, never the future. The result can be the present, the near future or an order: Si tu as le temps, tu peux venir. Si elle réussit, elle va déménager. Si vous cherchez un emploi, envoyez votre CV. Si + il becomes s’il.',
    examples: [
      'Si tu veux, tu peux venir.',
      'S’il pleut, je reste à la maison.',
      'Si vous êtes prêt, commençons.',
    ],
  },
  'fr-a12-depuis-pendant': {
    title: 'depuis and pendant',
    rule: 'Depuis + present says how long something has lasted until now: je travaille ici depuis trois ans. Pendant + passé composé says how long something lasted in the past: j’ai travaillé pendant trois ans. Depuis also gives a starting point: depuis janvier.',
    examples: [
      'J’habite ici depuis 2019.',
      'Elle a dormi pendant dix heures.',
      'Il cherche depuis lundi.',
    ],
  },
  'fr-a12-qui-que': {
    title: 'qui and que',
    rule: 'Qui and que join two sentences and replace a noun that was already named. Qui replaces the subject: un métier qui me plaît. Que replaces the object: un métier que j’aime. Que becomes qu’ before a vowel: le poste qu’il cherche. Qui never changes.',
    examples: [
      'J’ai un patron qui est sympa.',
      'C’est le poste que je cherche.',
      'Le métier qu’elle aime.',
    ],
  },
  'fr-a12-intensity': {
    title: 'très, trop, assez, un peu',
    rule: 'Très (very), assez (fairly), trop (too) and un peu (a little) go before adjectives and adverbs: très difficile, trop tard. With a verb use beaucoup, trop or un peu after it: il travaille beaucoup, elle parle un peu. Before a noun add de: trop de travail.',
    examples: [
      'Ce poste est très intéressant.',
      'J’ai trop de travail.',
      'Elle parle un peu anglais.',
    ],
  },
  'fr-a12-quantity-compare': {
    title: 'plus de, moins de, autant de',
    rule: 'To compare quantities of a noun use plus de (more), moins de (less) or autant de (as much, as many), then que: Il y a plus de bruit en ville qu’à la campagne. De becomes d’ before a vowel: autant d’arbres que de maisons.',
    examples: [
      'Il y a moins de pollution ici.',
      'J’ai autant de travail que toi.',
      'Il y a plus d’arbres que de maisons.',
    ],
  },
  'fr-a12-en': {
    title: 'The pronoun en',
    rule: 'En replaces du, de la, des or de + a noun that was already mentioned. It goes right before the verb. A number or quantity stays after the verb: J’en ai trois. Il y en a beaucoup. In the negative ne goes before en: je n’en ai pas.',
    examples: ['Tu veux du pain ? Oui, j’en veux.', 'J’en ai trois.', 'Nous n’en avons pas.'],
  },
  'fr-a12-adverbs': {
    title: 'Adverbs in -ment',
    rule: 'Many adverbs end in -ment. Take the feminine adjective and add -ment: lent → lente → lentement, complet → complète → complètement. If the adjective already ends in -e, add -ment: calme → calmement. The adverb goes after the verb.',
    examples: ['Il marche lentement.', 'Elle vit calmement.', 'Nous avons complètement changé.'],
  },
  'fr-a12-me-te': {
    title: 'me, te, nous, vous as objects',
    rule: 'Me, te, nous and vous work as direct and indirect objects (me, you, us). They go right before the verb or before the infinitive: il m’aide, je te téléphone, elle va nous expliquer. Me and te become m’ and t’ before a vowel. In the negative ne goes before them.',
    examples: ['Il m’aide.', 'Je te comprends.', 'Elle ne nous répond pas.'],
  },
  'fr-a12-opinion': {
    title: 'Giving an opinion',
    rule: 'Give your opinion with à mon avis, je pense que or je trouve que, followed by a full sentence. Agree with je suis d’accord or tu as raison. Disagree with je ne suis pas d’accord or tu as tort. Pas du tout! means not at all.',
    examples: [
      'À mon avis, c’est facile.',
      'Je trouve que le français est beau.',
      'Je ne suis pas d’accord.',
    ],
  },
  'fr-a12-verbs-a-de': {
    title: 'Verbs followed by à or de',
    rule: 'Many verbs need à or de before an infinitive, and you must learn which. With à: apprendre à, commencer à, continuer à, réussir à, avoir du mal à. With de: essayer de, arrêter de, décider de, oublier de, avoir peur de. Others take the infinitive directly: je veux parler.',
    examples: [
      'J’apprends à parler français.',
      'Elle essaie de répondre.',
      'Il a peur de faire des fautes.',
    ],
  },
  'fr-a12-tenses': {
    title: 'Which tense?',
    rule: 'Choose the tense from what you want to say. Present: habits and now (d’habitude, aujourd’hui). Passé composé: what happened (hier, la semaine dernière). Futur proche, aller + infinitive: plans (demain, bientôt). C’était and il y avait: describing how things were.',
    examples: ['Hier, j’ai regardé un film.', 'Demain, je vais travailler.', 'C’était très bien.'],
  },
  'fr-likes': {
    title: 'J’aime, je déteste …',
    rule: 'Aimer, adorer and détester are regular -er verbs. Before a noun use the definite article, even for things in general: j’aime le café, elle adore les chats. Before an activity use the infinitive: j’aime danser. Add beaucoup for more: j’aime beaucoup la musique.',
    examples: ['J’aime le chocolat.', 'Elle adore les chats.', 'Nous détestons cuisiner.'],
  },
  'fr-negation': {
    title: 'ne … pas',
    rule: 'Put ne before the verb and pas after it: je ne parle pas. Before a vowel ne becomes n’: je n’aime pas. After pas, un, une and des turn into de: j’ai un frère, but je n’ai pas de frère. Moi non plus answers a negative sentence.',
    examples: ['Je ne joue pas au tennis.', 'Elle n’aime pas danser.', 'Je n’ai pas de sœur.'],
  },
  'fr-jouer-faire': {
    title: 'jouer à, jouer de, faire de',
    rule: 'Games and sports take jouer à: jouer au football. Instruments take jouer de: jouer du piano. Other activities take faire de: faire du sport, faire de la natation. Faire is irregular: je fais, tu fais, il fait, nous faisons, vous faites, ils font.',
    examples: ['Je joue au football.', 'Il joue de la guitare.', 'Nous faisons du sport.'],
  },
  'fr-partitive': {
    title: 'du, de la, des',
    rule: 'To say some of something, use the partitive: du (masculine), de la (feminine), de l’ (before a vowel), des (plural). After a negative it becomes de. Compare with le, la, les, which point to a particular thing or to a thing in general.',
    examples: ['Je mange du pain.', 'Elle prend de la soupe.', 'Il boit de l’eau.'],
  },
  'fr-quantities': {
    title: 'un peu de, beaucoup de',
    rule: 'After a quantity use de alone, with no article: un peu de fromage, beaucoup de légumes, un kilo de pommes, une bouteille d’eau. De becomes d’ before a vowel. Pas de works the same way: je ne mange pas de viande.',
    examples: ['Un kilo de pommes.', 'Beaucoup de légumes.', 'Une bouteille d’eau.'],
  },
  'fr-prendre-vouloir': {
    title: 'prendre, vouloir, boire',
    rule: 'These verbs are irregular. Prendre: je prends, il prend, nous prenons, ils prennent. Vouloir: je veux, il veut, nous voulons, ils veulent. Boire: je bois, nous buvons, ils boivent. To order politely say je voudrais.',
    examples: ['Je prends du pain.', 'Vous voulez du thé ?', 'Ils boivent de l’eau.'],
  },
  'fr-ir-verbs': {
    title: 'Regular -ir verbs',
    rule: 'Verbs like choisir and finir take the endings -is, -is, -it, -issons, -issez, -issent. Their stem gets longer in the plural: je choisis, nous choisissons, ils choisissent.',
    examples: ['Je choisis le menu.', 'Il finit son repas.', 'Nous finissons à midi.'],
  },
  'fr-contractions': {
    title: 'au, aux, du, des',
    rule: 'The words à and de merge with le and les: à + le = au, à + les = aux, de + le = du, de + les = des. With la and l’ nothing merges: à la gare, à l’école, de la gare, de l’hôtel. So: je vais au musée, mais je vais à la poste.',
    examples: ['Je vais au musée.', 'Elle va à la banque.', 'Le parc est près du marché.'],
  },
  'fr-place-prepositions': {
    title: 'dans, sur, devant, près de …',
    rule: 'Some prepositions of place take the noun directly: dans, sur, sous, devant, derrière, entre. Others end in de and merge with the article: près du parc, loin de la gare, à côté de l’école, en face des magasins.',
    examples: [
      'Le livre est sur la table.',
      'La banque est entre la poste et la gare.',
      'L’école est en face du parc.',
    ],
  },
  'fr-aller': {
    title: 'aller',
    rule: 'Aller is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont. To say where you go use à plus the place: je vais à la gare, nous allons au marché. Ask the way with Pour aller à … ?',
    examples: ['Je vais à la poste.', 'Vous allez au musée ?', 'Ils vont à l’école.'],
  },
  'fr-imperative': {
    title: 'The imperative',
    rule: 'To give directions, use the verb without a pronoun. The vous form is the same as in the present: tournez, allez, prenez. The tu form of -er verbs loses its -s: tourne, traverse. Aller is va for tu. Add s’il vous plaît to be polite.',
    examples: ['Tournez à gauche.', 'Traverse la rue.', 'Va tout droit.'],
  },
  'fr-demonstratives': {
    title: 'ce, cet, cette, ces',
    rule: 'Use ce before a masculine noun (ce pull), cet before a masculine noun that starts with a vowel sound (cet hiver), cette before a feminine noun (cette robe) and ces before a plural (ces chaussures). The same word means this and that.',
    examples: ['Ce pull est noir.', 'Cet hiver, il neige.', 'J’aime cette robe.'],
  },
  'fr-futur-proche': {
    title: 'The near future: aller + infinitive',
    rule: 'To say what is going to happen, use aller in the present plus an infinitive: je vais jouer, nous allons voyager, il va pleuvoir. In the negative ne … pas goes around aller: je ne vais pas sortir.',
    examples: [
      'Demain, je vais jouer au tennis.',
      'Nous allons voyager en été.',
      'Il va pleuvoir.',
    ],
  },
  'fr-adjective-position': {
    title: 'Where does the adjective go?',
    rule: 'Most adjectives follow the noun: une robe rouge, un pull noir. A few short, common ones go before it: petit, grand, beau, joli, jeune, bon. Colours and nationalities always come after. With both: une petite robe rouge.',
    examples: ['Un pull rouge.', 'Une petite robe.', 'Un grand manteau noir.'],
  },
  // ---- French B2.2 -------------------------------------------------------------------------
  'fr-b22-reported-speech': {
    title: 'Reported speech',
    rule: 'After a past verb of saying (a dit, a annoncé) tenses shift back: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Time words change too: demain → le lendemain, hier → la veille. After a present verb nothing shifts. A yes/no question uses si.',
    examples: [
      '« Je suis fatiguée. » → Elle a dit qu’elle était fatiguée.',
      '« Je partirai demain. » → Il a dit qu’il partirait le lendemain.',
      '« Tu as lu l’article ? » → Elle a demandé si j’avais lu l’article.',
    ],
  },
  'fr-b22-cleft': {
    title: 'c’est … qui / que',
    rule: 'To stress one part of a sentence, frame it with c’est … qui (the stressed word is the subject) or c’est … que (an object, a time or a place). To stress a whole clause use ce qui, ce que or ce dont, then c’est.',
    examples: [
      'C’est le journal qui a publié l’enquête.',
      'C’est la veille que le ministre a démissionné.',
      'Ce dont j’ai besoin, c’est d’un démenti.',
    ],
  },
  'fr-b22-relative-composed': {
    title: 'lequel, auquel, duquel',
    rule: 'After a preposition other than de, a thing is replaced by lequel, laquelle, lesquels or lesquelles, matching the noun. À and de contract with the masculine and plural forms: auquel, auxquels, duquel, desquels. For people, qui is usual: la collègue avec qui je travaille.',
    examples: [
      'Voici l’article sur lequel elle a travaillé.',
      'Le rapport auquel elle fait référence est faux.',
      'Les raisons pour lesquelles il a menti.',
    ],
  },
  'fr-b22-subj-or-inf': {
    title: 'Subjunctive or infinitive?',
    rule: 'Will, necessity, feeling and doubt (vouloir que, il faut que, craindre que, douter que) take the subjunctive. If both verbs have the same subject, use the infinitive instead: je veux partir, not je veux que je parte. Belief and certainty (penser que, savoir que) take the indicative.',
    examples: [
      'Il faut que tu dormes huit heures.',
      'Je veux me coucher plus tôt.',
      'Je ne pense pas qu’il ait raison.',
    ],
  },
  'fr-b22-ne-expletif': {
    title: 'The ne explétif',
    rule: 'After verbs of fear (craindre que, avoir peur que), avant que, à moins que, de peur que and comparatives, careful French can add a ne that is not a negation: Je crains qu’il ne pleuve means I fear it will rain. Do not translate it as not; a real negation still needs pas.',
    examples: [
      'Je crains qu’elle ne soit malade.',
      'Partons avant qu’il ne pleuve.',
      'Je crains qu’il ne vienne pas. → real negation',
    ],
  },
  'fr-b22-passive': {
    title: 'The passive voice',
    rule: 'Passive = être (in the tense of the active verb) + past participle, which agrees with the subject. The agent is introduced by par; de is used for states and feelings (entouré de, aimé de). Les familles ont été aidées par l’association.',
    examples: [
      'Les repas sont servis à 19 h.',
      'La loi a été votée à l’unanimité.',
      'Elle est respectée de tous.',
    ],
  },
  'fr-b22-se-faire': {
    title: 'se faire + infinitive',
    rule: 'Se faire + infinitive says that something happens to the subject, usually something unwelcome: Il s’est fait voler son sac. Fait stays invariable and the verb after it is an infinitive. A thing can also be the subject of a pronominal passive: Ce vin se boit frais.',
    examples: [
      'Elle s’est fait licencier.',
      'Ils se sont fait aider par une voisine.',
      'Le riz se vend en vrac.',
    ],
  },
  'fr-b22-si-clauses': {
    title: 'Si clauses',
    rule: 'Si never takes the conditional. Real possibility: si + présent → futur (Si tu viens, je serai content). Unreal present: si + imparfait → conditionnel (Si j’étais juge, je ferais autrement). Unreal past: si + plus-que-parfait → conditionnel passé (Si j’avais su, je serais venu).',
    examples: [
      'Si tu portes plainte, il paiera.',
      'Si j’avais le temps, je viendrais.',
      'S’il avait menti, il aurait été condamné.',
    ],
  },
  'fr-b22-condition': {
    title: 'Conditions: à condition que, au cas où',
    rule: 'À condition que, à moins que, pourvu que and pour peu que take the subjunctive. Au cas où and dans l’hypothèse où take the conditional. Sauf si, même si and si take the indicative. Je signe à condition que vous lisiez le texte.',
    examples: [
      'Je viens, à moins que tu ne préfères rester.',
      'Prends un parapluie au cas où il pleuvrait.',
      'Il gagnera, sauf si le tribunal annule tout.',
    ],
  },
  'fr-b22-superlative-subj': {
    title: 'Subjunctive after superlatives',
    rule: 'In careful French a relative clause after a superlative (le plus beau…), le seul, l’unique, le premier, le dernier, or after personne, rien, aucun takes the subjunctive: C’est le plus beau film que j’aie vu. A plain certainty (je sais que, il est certain que) keeps the indicative.',
    examples: [
      'C’est le seul peintre que je connaisse.',
      'Il n’y a personne qui puisse le remplacer.',
      'Je suis sûr qu’elle est la meilleure.',
    ],
  },
  'fr-b22-verb-prep': {
    title: 'Verbs with à / de, y and en',
    rule: 'Many verbs need à (s’intéresser à, assister à, participer à, penser à) or de (parler de, rêver de, s’inspirer de, se souvenir de). Other verbs take their object directly (regarder, écouter, critiquer). A thing introduced by à is replaced by y, a thing introduced by de by en.',
    examples: ['Je m’y intéresse.', 'Il en parle souvent.', 'Elle rêve de réaliser un film.'],
  },
  'fr-b22-cause': {
    title: 'Expressing cause',
    rule: 'Parce que, puisque (known cause), comme, étant donné que, du fait que and sous prétexte que take the indicative; ce n’est pas que and non que take the subjunctive. Before a noun: grâce à (favourable), à cause de (unwelcome), en raison de (formal). Grâce à ses efforts, il a réussi.',
    examples: [
      'Puisque tu es là, aide-moi.',
      'Le vol est annulé à cause du brouillard.',
      'Ce n’est pas qu’il soit paresseux.',
    ],
  },
  'fr-b22-consequence': {
    title: 'Consequence and aim',
    rule: 'A real result takes the indicative: donc, par conséquent, c’est pourquoi, si bien que, tellement … que, tant de … que. An aim takes the subjunctive: de façon que, de sorte que. Il a tant travaillé qu’il est épuisé. Explique-le de façon que tous comprennent.',
    examples: [
      'Il y a tant d’erreurs que l’étude est retirée.',
      'Le budget baisse, donc la recherche ralentit.',
      'Parlez de sorte que chacun vous entende.',
    ],
  },
  'fr-b22-concession': {
    title: 'Contrast and concession',
    rule: 'Bien que, quoique, sans que take the subjunctive. Même si, alors que, tandis que take the indicative. Malgré and en dépit de take a noun. Avoir beau takes an infinitive: Il a beau essayer, il échoue. Certes … mais and pourtant also mark a contrast.',
    examples: [
      'Bien qu’il soit cher, il se vend bien.',
      'Même si les prix montent, nous continuons.',
      'Malgré la crise, les ventes progressent.',
    ],
  },
  'fr-b22-comparison': {
    title: 'Comparing',
    rule: 'Plus / moins / aussi + adjective or adverb + que; plus de / moins de / autant de + noun + que. Bon → meilleur, bien → mieux. Plus … plus (proportion), de plus en plus (progression), d’autant plus … que (all the more as). Plus on dépense, moins on épargne.',
    examples: [
      'Elle gagne autant que moi.',
      'De plus en plus de gens achètent d’occasion.',
      'Il travaille mieux que moi.',
    ],
  },
  'fr-b22-passe-simple': {
    title: 'The passé simple',
    rule: 'The passé simple is the tense of written narration (history, novels). Learn to recognise it: -er verbs take -a / -èrent (il arriva, ils arrivèrent); many others take -it / -irent (il prit, ils prirent); irregular: fut, eut, fit, vint, dit, vit. In speech the passé composé replaces it.',
    examples: [
      'Napoléon devint empereur en 1804.',
      'Les rois furent renversés.',
      'Elle naquit en 1867.',
    ],
  },
  'fr-b22-plus-que-parfait': {
    title: 'Narrative tenses',
    rule: 'In a story the passé simple (or passé composé) gives the events, the imparfait the background and repeated actions, and the plus-que-parfait what had happened before: Il avait plu toute la nuit ; quand le soleil se leva, la ville était silencieuse. Plus-que-parfait = imparfait of avoir / être + participle.',
    examples: [
      'Le traité avait été signé deux ans plus tôt.',
      'Il pleuvait quand ils arrivèrent.',
      'Elle raconta ce qu’elle avait vu.',
    ],
  },
  'fr-b22-participle-agreement': {
    title: 'Past participle agreement',
    rule: 'With être the participle agrees with the subject (elles sont parties). With avoir it agrees with a direct object placed before the verb (les photos que j’ai prises). Pronominal verbs agree when se is a direct object (elle s’est installée), not an indirect one (ils se sont parlé). Fait + infinitive never agrees.',
    examples: [
      'Les villes qu’ils ont visitées.',
      'Ils se sont serré la main.',
      'La maison qu’il a fait construire.',
    ],
  },
  'fr-b22-present-participle': {
    title: 'Gérondif and participe présent',
    rule: 'Gérondif = en + -ant: it says how or when and is invariable (en marchant). The participe présent (-ant, no en) replaces qui + verb or gives a reason and is invariable (les gens habitant ici). An adjectif verbal agrees and sometimes has its own spelling (une rue passante, des chiffres convaincants).',
    examples: [
      'En créant des parcs, la mairie agit.',
      'Les habitants vivant en banlieue…',
      'Une ville accueillante.',
    ],
  },
  'fr-b22-purpose': {
    title: 'Expressing purpose',
    rule: 'Pour que, afin que, de peur que and de crainte que take the subjunctive. When both verbs share the subject use the infinitive: pour, afin de, de peur de, dans le but de, en vue de. Il milite pour que chacun soit entendu. Elle s’engage afin de défendre les plus faibles.',
    examples: [
      'Parle fort pour qu’on t’entende.',
      'Il vient afin de t’aider.',
      'Elle se tait de peur d’être critiquée.',
    ],
  },
  'fr-b22-conditional-past': {
    title: 'The conditionnel passé',
    rule: 'Conditionnel passé = conditionnel of avoir / être + past participle (j’aurais dû, elle serait venue). It expresses regret or reproach (Tu aurais pu appeler), the result of an unreal past condition (Si j’avais su, je serais venu) and news that is reported but not confirmed (Il aurait démissionné).',
    examples: [
      'J’aurais dû t’écouter.',
      'Deux personnes auraient été blessées.',
      'Sans lui, nous n’aurions pas réussi.',
    ],
  },
  'fr-b22-time-relations': {
    title: 'Time connectors',
    rule: 'Avant que, jusqu’à ce que, en attendant que and d’ici à ce que take the subjunctive. Après que, dès que, aussitôt que, pendant que, lorsque, quand, une fois que and au moment où take the indicative. Agissons avant qu’il ne soit trop tard. Dès qu’il arrivera, nous commencerons.',
    examples: [
      'Attends jusqu’à ce qu’il vienne.',
      'Après qu’ils sont partis, il a plu.',
      'Pendant que tu dormais, il a neigé.',
    ],
  },
  'fr-b22-futur-anterieur': {
    title: 'The futur antérieur',
    rule: 'Futur antérieur = future of avoir / être + past participle (j’aurai fini, nous serons arrivés). It expresses an action that will be completed before another future moment: Quand j’aurai fini, je t’appellerai. D’ici 2030, nous aurons réduit nos émissions. It also expresses a probable past fact: Il aura oublié.',
    examples: [
      'Dès qu’elle aura décidé, elle nous préviendra.',
      'Demain, ils auront terminé.',
      'Quand nous serons arrivés, nous mangerons.',
    ],
  },
  'fr-b22-articulators': {
    title: 'Logical connectors',
    rule: 'Order: d’abord, ensuite, enfin, en conclusion. Addition: de plus, en outre, par ailleurs. Contrast: en revanche, toutefois, cependant, néanmoins, pourtant. Consequence: donc, ainsi, par conséquent, c’est pourquoi. Concession: certes … mais. Quant à introduces a new subject.',
    examples: [
      'Certes, le coût est élevé, mais les bénéfices sont réels.',
      'D’abord, il faut comprendre ; ensuite, on peut agir.',
      'Quant à moi, je préfère attendre.',
    ],
  },
  'fr-b22-register': {
    title: 'Register: familiar to formal',
    rule: 'The same idea has familiar, standard and formal forms: un bouquin / un livre / un ouvrage; du fric / de l’argent / des fonds; bosser / travailler. In writing keep ne, use vous, inversion and formulas: Auriez-vous l’amabilité de…, Je vous prie de bien vouloir…, Veuillez agréer mes salutations distinguées.',
    examples: [
      'Ça dépend. → Cela dépend des cas.',
      'Je t’écris pour… → Je vous écris afin de…',
      'Tu peux m’aider ? → Auriez-vous l’obligeance de m’aider ?',
    ],
  },
  // ---- French C2.1 -------------------------------------------------------------------------
  'fr-c21-word-formation': {
    title: 'Prefixes and suffixes',
    rule: 'A prefix changes the meaning: in-, im-, ir-, il- = not (inlassable), dé-, dés-, mé- = undo or wrongly (déconseiller, méconnaissable), sur- = too much and sous- = too little (surestimer, sous-estimer). Suffixes change the word class: -able / -ible = can be (lisible), -ité and -ation make nouns.',
    examples: [
      'inlassable = qu’on ne peut pas lasser',
      'sous-estimer ≠ surestimer',
      'méconnaissable = qu’on ne reconnaît plus',
    ],
  },
  'fr-c21-wordplay': {
    title: 'Homophones and paronyms',
    rule: 'Homophones sound the same and are spelt differently (mer, mère, maire). Paronyms look or sound almost alike but mean different things (effraction / infraction, éminent / imminent, conjecture / conjoncture). Puns play on both, so check the meaning, not just the sound.',
    examples: [
      'mer · mère · maire (homophones)',
      'éminent (distinguished) ≠ imminent (about to happen)',
      'une conjecture (a guess) ≠ la conjoncture (the situation)',
    ],
  },
  'fr-c21-passe-simple': {
    title: 'Passé simple and passé antérieur',
    rule: 'The passé simple tells finished events in writing. Verbs in -er take -ai, -as, -a, -âmes, -âtes, -èrent; most others -is, -it, -îmes, -îtes, -irent or -us, -ut. Être (fus), avoir (eus), venir (vins) are irregular. The passé antérieur is eut / fut + participle (il eut fini).',
    examples: [
      'Il ouvrit la porte et entra.',
      'Ils furent surpris.',
      'Dès qu’il eut fini, il partit.',
    ],
  },
  'fr-c21-narrative-tenses': {
    title: 'Tenses of a story',
    rule: 'In a story the passé simple moves events forward, the imparfait gives the background and habits, and the plus-que-parfait or passé antérieur what came earlier. The présent historique makes past events vivid but alternates with past tenses. In conversation use the passé composé instead of the passé simple.',
    examples: [
      'Il pleuvait quand le facteur frappa.',
      'En 1789, le peuple prend la Bastille.',
      'On est allés à la plage. (spoken)',
    ],
  },
  'fr-c21-cause-consequence': {
    title: 'Cause and consequence',
    rule: 'Cause: parce que (new reason), puisque (known reason), étant donné que, vu que; before a noun en raison de, faute de, grâce à. Consequence: si bien que, au point que, tellement … que + indicative; de sorte que + indicative for a result, + subjunctive for a purpose.',
    examples: [
      'Puisque vous êtes là, aidez-moi.',
      'Faute de temps, nous avons abrégé.',
      'Il parle de sorte que tous comprennent.',
    ],
  },
  'fr-c21-concession': {
    title: 'Concession and hypothesis',
    rule: 'Concession: bien que, quoique + subjunctive; quand bien même + conditional; en dépit de + noun. Opposition: alors que, tandis que + indicative. Condition: si + present → future, si + imparfait → conditional; au cas où + conditional; à condition que, pourvu que, à moins que + subjunctive.',
    examples: [
      'Bien qu’il soit fatigué, il continue.',
      'Au cas où il pleuvrait, prends un parapluie.',
      'Quand bien même vous insisteriez, je refuserais.',
    ],
  },
  'fr-c21-argument': {
    title: 'Structuring an argument',
    rule: 'State the thesis, then support it with arguments and examples, and answer the other side. Connectors mark each step: tout d’abord, ensuite, en second lieu (list); cependant, toutefois, en revanche (opposition); donc, en définitive, en conclusion (end). Certes … toutefois grants a point before objecting.',
    examples: [
      'Tout d’abord, il faut définir la thèse.',
      'Certes, c’est cher ; toutefois, c’est utile.',
      'En conclusion, je plaide pour cette réforme.',
    ],
  },
  'fr-c21-acronyms': {
    title: 'Acronyms and institution names',
    rule: 'A sigle is read letter by letter (SNCF), an acronyme as a word (OTAN). It takes the gender of the core noun of the full name (la SNCF, le CIO, la BCE) and no plural s (des ONG, des BD). Write capitals without full stops: UE, BCE.',
    examples: [
      'La BCE a relevé ses taux.',
      'Le CIO a choisi la ville.',
      'Plusieurs ONG ont protesté.',
    ],
  },
  'fr-c21-emphasis': {
    title: 'Emphasis',
    rule: 'Stress one element with c’est … qui (subject) or c’est … que (object, adverbial), with ce qui / ce que / ce dont … c’est, or by dislocation: Ce livre, je l’ai lu. / Je l’ai lu, ce livre. The detached noun is taken up by a pronoun. Before a plural noun, careful writing uses ce sont.',
    examples: [
      'C’est Marie qui a gagné.',
      'Ce que je veux, c’est du calme.',
      'Ce livre, je l’ai lu.',
    ],
  },
  'fr-c21-nominalisation': {
    title: 'Nominalisation',
    rule: 'Written French packs verbs into nouns: Les prix ont flambé → la flambée des prix. The noun often has a suffix (-ation, -ment, -ion, -ée) or is the stem itself (le report, le recul). The result is shorter and denser; not every infinitive becomes a noun.',
    examples: [
      'La situation s’aggrave → l’aggravation de la situation.',
      'Il a démissionné → sa démission.',
    ],
  },
  'fr-c21-subjunctive': {
    title: 'The subjunctive',
    rule: 'The subjunctive follows will, necessity, doubt, emotion and possibility: il faut que, exiger que, douter que, regretter que, il se peut que. Facts and certainty take the indicative: je pense que, il est certain que. Irregular: être → sois, avoir → aie, aller → aille, faire → fasse, savoir → sache.',
    examples: [
      'Il faut que tu sois patient.',
      'Je doute qu’il dise la vérité.',
      'Il est certain qu’elle a raison.',
    ],
  },
  'fr-c21-reported-speech': {
    title: 'Reported speech in the past',
    rule: 'After a past verb of saying, tenses move back: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Time words change: hier → la veille, demain → le lendemain. A yes/no question uses si. A general truth keeps its tense.',
    examples: [
      'Il a dit qu’il viendrait le lendemain.',
      'Elle a dit qu’elle avait fini.',
      'Il m’a demandé si je venais.',
    ],
  },
  // ---- French A2.1 ---------------------------------------------------------------------------
  'fr-a21-passe-compose': {
    title: 'Passé composé with être',
    rule: 'Aller, venir, arriver, partir, entrer, sortir, rester, tomber, naître, mourir and all pronominal verbs form the passé composé with être, not avoir. The participle then agrees with the subject: elle est partie, ils sont partis, nous nous sommes mariés.',
    examples: ['Elle est née en 1995.', 'Nous sommes arrivés hier.', 'Je me suis installé à Lyon.'],
  },
  'fr-a21-participles': {
    title: 'Irregular past participles',
    rule: 'Regular verbs make the participle from the infinitive: -er → -é (parlé), -ir → -i (fini), -re → -u (vendu). Many common verbs are irregular and must be learned: avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, écrire → écrit, vivre → vécu.',
    examples: ['J’ai fait un stage.', 'Il a vécu à Rome.', 'Nous avons pris une décision.'],
  },
  'fr-a21-negatives': {
    title: 'ne … rien, personne, plus, pas encore',
    rule: 'Ne goes before the verb. In the passé composé rien, jamais, plus and pas encore stand between the auxiliary and the participle (je n’ai rien dit); personne comes after the participle (je n’ai vu personne). As a subject, rien and personne come first: personne n’est venu.',
    examples: ['Elle n’a pas encore trouvé d’emploi.', 'Je n’ai vu personne.', 'Rien n’a changé.'],
  },
  'fr-a21-time-markers': {
    title: 'pendant, depuis, en',
    rule: 'Pendant gives how long something lasted and is over (j’ai travaillé pendant trois ans). Depuis says that something started in the past and still goes on, with the present tense (j’habite ici depuis 2020). En + year or month gives the moment (en 1998, en mai). Il y a + duration means ago.',
    examples: [
      'Il a vécu à Nice pendant dix ans.',
      'Elle travaille ici depuis mars.',
      'Je suis né en 1998.',
    ],
  },
  'fr-a21-invitations': {
    title: 'Suggesting, accepting, refusing',
    rule: 'To suggest an outing say Ça te dit de + infinitive? or Tu as envie de + infinitive? (with vous: Ça vous dit …?). Accept with Bonne idée, Avec plaisir or Pourquoi pas. Refuse politely with Désolé, je ne peux pas, Je suis pris(e) or Dommage.',
    examples: [
      'Ça te dit d’aller au théâtre ?',
      'Tu as envie de sortir samedi ?',
      'Désolé, je suis pris ce soir.',
    ],
  },
  'fr-a21-modals': {
    title: 'pouvoir, devoir, vouloir',
    rule: 'Pouvoir (can), devoir (must) and vouloir (want) are irregular and are followed by an infinitive: je peux venir, nous devons partir, ils veulent sortir. In the negative ne … pas goes around the first verb: je ne peux pas venir.',
    examples: ['Tu peux venir ?', 'Nous devons réserver.', 'Elle ne veut pas sortir.'],
  },
  'fr-a21-y': {
    title: 'The pronoun y',
    rule: 'Y replaces à (or dans, chez, sur) + a place, or à + a thing, and means “there”: Tu vas au stade ? – Oui, j’y vais. It goes right before the verb (before the auxiliary in the passé composé: je n’y suis jamais allé) and after the imperative with a hyphen: allons-y, vas-y.',
    examples: ['J’y vais ce soir.', 'Nous n’y sommes jamais allés.', 'Allons-y !'],
  },
  'fr-a21-imparfait': {
    title: 'The imparfait: forms',
    rule: 'Take the nous form of the present, drop -ons and add -ais, -ais, -ait, -ions, -iez, -aient: nous habitons → j’habitais, nous finissons → je finissais. Only être is irregular (j’étais). Verbs in -ger and -cer keep their sound: nous mangions, je commençais.',
    examples: ['Nous habitions à Lyon.', 'Tu avais un vélo rouge.', 'Il était petit.'],
  },
  'fr-a21-imparfait-use': {
    title: 'Imparfait: habits and descriptions',
    rule: 'Use the imparfait for habits in the past (chaque été, autrefois, quand j’étais petit), for descriptions and for the weather. It does not say when something started or ended.',
    examples: [
      'Chaque été, nous allions à la mer.',
      'Il pleuvait et il faisait froid.',
      'Quand j’étais petit, je jouais dehors.',
    ],
  },
  'fr-a21-en': {
    title: 'The pronoun en',
    rule: 'En replaces du, de la, des or de + noun, and a noun after a number or quantity. It goes before the verb and the number stays at the end: Tu as des frères ? J’en ai deux. Negative: Je n’en ai pas.',
    examples: ['Tu veux du pain ? J’en veux.', 'Il y en a beaucoup.', 'Je n’en ai pas.'],
  },
  'fr-a21-relatives': {
    title: 'qui, que, où',
    rule: 'Qui is the subject of the next verb, que (qu’) is its object, où gives a place or a time. They join two sentences into one.',
    examples: [
      'Je cherche un appartement qui a un balcon.',
      'Le quartier que tu aimes est loin.',
      'La rue où j’habite est calme.',
    ],
  },
  'fr-a21-comparison': {
    title: 'plus, moins … que',
    rule: 'Compare with plus (more) or moins (less) + adjective + que. Before a noun use plus de / moins de. Bon becomes meilleur and bien becomes mieux in comparisons.',
    examples: [
      'La cuisine est plus grande que le salon.',
      'Il y a moins de bruit ici.',
      'Ce vin est meilleur que l’autre.',
    ],
  },
  'fr-a21-condition': {
    title: 'si + présent',
    rule: 'Si + present gives a condition or advice. The result is in the present or the imperative. Si becomes s’ before il and ils: s’il pleut.',
    examples: [
      'Si tu cherches un studio, regarde les annonces.',
      'S’il y a un balcon, je le prends.',
      'Si vous voulez, vous pouvez visiter.',
    ],
  },
  'fr-a21-equality': {
    title: 'aussi … que, autant de',
    rule: 'Equality: aussi + adjective + que (aussi grand que), autant de + noun + que (autant d’amis que). Le même / la même / les mêmes means “the same”.',
    examples: [
      'Il est aussi sportif que son frère.',
      'Elle a autant de patience que moi.',
      'Nous avons les mêmes goûts.',
    ],
  },
  'fr-a21-chaque-tout': {
    title: 'chaque, tout, tous',
    rule: 'Chaque (each, every) never changes and stands before a singular noun. Tout agrees: tout le monde, toute la famille, tous les jours, toutes les filles.',
    examples: [
      'Chaque personne est différente.',
      'Tous mes amis sont sportifs.',
      'Toute la famille est venue.',
    ],
  },
  'fr-a21-possessive-pronouns': {
    title: 'le mien, la tienne',
    rule: 'A possessive pronoun replaces possessive + noun and agrees with the thing owned: le mien, la mienne, les miens, les miennes; le tien, le sien, le nôtre, le vôtre, le leur.',
    examples: [
      'Ton sac est vert, le mien est noir.',
      'Voici ma clé ; où est la tienne ?',
      'Nos voisins sont sympas, et les vôtres ?',
    ],
  },
  'fr-a21-futur': {
    title: 'The futur simple',
    rule: 'For most verbs add -ai, -as, -a, -ons, -ez, -ont to the infinitive (dropping the final -e of -re verbs): je parlerai, nous finirons, ils prendront. Use it for predictions and plans.',
    examples: [
      'Je voyagerai en train.',
      'Nous finirons à dix-huit heures.',
      'Ils prendront un taxi.',
    ],
  },
  'fr-a21-futur-irregular': {
    title: 'Irregular future stems',
    rule: 'Some verbs have an irregular stem but the usual endings: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-, vouloir → voudr-, voir → verr-.',
    examples: ['Il sera là demain.', 'Nous irons à Paris.', 'Tu pourras venir ?'],
  },
  'fr-a21-si-futur': {
    title: 'si + présent + futur',
    rule: 'For a real possibility use si + present in the if-part and the futur simple in the result: Si tu travailles, tu réussiras. Si becomes s’ before il and ils.',
    examples: [
      'Si j’ai le temps, je viendrai.',
      'S’il fait beau, nous irons à la plage.',
      'Si tu pars tôt, tu seras à l’heure.',
    ],
  },
  'fr-a21-obligation': {
    title: 'il faut, devoir, interdit',
    rule: 'Il faut + infinitive says what is necessary; il ne faut pas forbids it. Devoir needs a person (tu dois). Il est interdit de + infinitive appears on signs.',
    examples: ['Il faut mélanger les œufs.', 'Il ne faut pas fumer ici.', 'Vous devez réserver.'],
  },
  'fr-a21-ne-que': {
    title: 'ne … que',
    rule: 'Ne … que means “only”. Ne stands before the verb and que before the word it limits. It is not a negation, so the article stays: je ne mange que du pain.',
    examples: ['Il n’y a que deux œufs.', 'Je ne bois que de l’eau.', 'Elle n’a mangé que du riz.'],
  },
  'fr-a21-measures': {
    title: 'Quantities and measures',
    rule: 'After a quantity or a measure use de (d’) without an article: 200 grammes de sucre, un verre d’eau, assez de sel, trop de beurre. Quelques and plusieurs go straight before the noun.',
    examples: [
      'Il faut 250 grammes de farine.',
      'Je prends une tasse de thé.',
      'Il y a trop de sel.',
    ],
  },
  'fr-a21-imparfait-pc': {
    title: 'Imparfait or passé composé?',
    rule: 'The imparfait sets the scene (what was going on, habits); the passé composé tells the events that moved the story on. They often meet in one sentence.',
    examples: [
      'Il pleuvait quand je suis sorti.',
      'Je lisais quand le téléphone a sonné.',
      'Elle était fatiguée, alors elle est rentrée.',
    ],
  },
  'fr-a21-cause': {
    title: 'parce que, à cause de, grâce à',
    rule: 'Parce que + clause gives a cause. À cause de + noun gives a negative cause, grâce à + noun a positive one. Comme at the start of a sentence also means “because”.',
    examples: [
      'Je suis resté parce que j’avais un examen.',
      'À cause de la grève, je suis en retard.',
      'Grâce à mes amis, j’ai réussi.',
    ],
  },
  'fr-a21-consequence': {
    title: 'donc, alors, du coup',
    rule: 'Donc and alors state the result of what was just said. C’est pourquoi also introduces a result; du coup is the spoken form.',
    examples: [
      'J’étais malade, donc je suis resté.',
      'Il pleuvait, alors nous sommes rentrés.',
      'Du coup, elle a changé de filière.',
    ],
  },
  // ---- French A2.2 ----
  'fr-object-pronouns': {
    title: 'Object pronouns: le, la, les, lui, leur',
    rule: 'Le, la, l’ and les replace a direct object (a person or thing with no preposition). Lui (one person) and leur (several) replace à + a person. Me, te, nous and vous work for both. The pronoun stands before the verb, or before the infinitive: je le vois, je vais lui téléphoner.',
    examples: ['Je le prends.', 'Je lui téléphone.', 'Je ne la trouve pas.'],
  },
  'fr-superlative': {
    title: 'The superlative: le plus, le meilleur',
    rule: 'For adjectives use le / la / les + plus (more) or moins (less) + adjective; the article agrees with the noun. Bon becomes le meilleur, bien becomes le mieux. For adverbs the article is always le: le plus vite.',
    examples: [
      'C’est la plus grande ville.',
      'C’est le meilleur médecin.',
      'Elle court le plus vite.',
    ],
  },
  'fr-interrogative-pronouns': {
    title: 'Qui, que, quoi, lequel',
    rule: 'Qui asks about a person. For things use qu’est-ce qui (subject) and qu’est-ce que or que (object); after a preposition or at the end of the question use quoi. Lequel, laquelle, lesquels and lesquelles ask “which one(s)?” and agree with the noun.',
    examples: ['Qui a appelé ?', 'Qu’est-ce que vous prenez ?', 'Laquelle est pour moi ?'],
  },
  // ---- French C1.1 -----------------------------------------------------------------------
  'fr-c11-connectors': {
    title: 'Connectors: cause, consequence, addition',
    rule: 'Choose the connector for the register and the grammar around it. Cause: car (written), parce que (answers pourquoi), puisque / comme (known reason), then grâce à / à cause de / en raison de + noun. Result: donc, par conséquent, c’est pourquoi. Addition: de plus, en outre, par ailleurs.',
    examples: [
      'Il a hésité, car la source était douteuse.',
      'Puisque tout le monde en parle, vérifions l’information.',
      'La vidéo a été retirée ; par conséquent, la rumeur s’est calmée.',
    ],
  },
  'fr-c11-si-clauses': {
    title: 'Hypotheses with si',
    rule: 'Si never takes the future or the conditional. Real: si + présent → présent / futur / impératif. Imagined: si + imparfait → conditionnel présent. Too late: si + plus-que-parfait → conditionnel passé. After au cas où, the conditional.',
    examples: [
      'Si tu votes, tu auras ton mot à dire.',
      'Si j’avais le temps, je deviendrais bénévole.',
      'Si nous avions voté, nous aurions changé le résultat.',
    ],
  },
  'fr-c11-affixes': {
    title: 'Prefixes and suffixes',
    rule: 'Learn word families. Opposite: in- (injuste), im- before b/m/p, il- before l, ir- before r, dé(s)-, mé-; anti- means against. Nouns: -ité, -tion, -isme (masculine), -ment (masculine), -ance. Adjectives and verbs: -able, -if, -iser.',
    examples: [
      'Cette décision est injuste et inacceptable.',
      'La discrimination est illégale.',
      'Il faut égaliser les salaires.',
    ],
  },
  'fr-c11-concession': {
    title: 'Concession: although, even if, despite',
    rule: 'Bien que / quoique + subjonctif; même si / alors que + indicatif (never future or conditional after si); malgré / en dépit de + noun. Pourtant, cependant, néanmoins and toutefois are adverbs that mark the contrast between two sentences.',
    examples: [
      'Bien qu’il soit très occupé, il cuisine tous les soirs.',
      'Même si c’est plus cher, j’achète bio.',
      'Malgré la pluie, le marché est ouvert.',
    ],
  },
  'fr-c11-pronouns': {
    title: 'The pronouns y and en',
    rule: 'En replaces de + noun or a quantity (j’en ai besoin, j’en prends deux); y replaces à / chez / dans + place or thing (j’y vais). Order before the verb: me, te, nous, vous → le, la, les → lui, leur → y → en. After a positive imperative: donnez-le-moi, parlez-en.',
    examples: [
      'Tu penses à ton traitement ? – Oui, j’y pense.',
      'Vous avez besoin de repos ? – Oui, j’en ai besoin.',
      'Il m’en a prescrit. / Je ne lui en ai pas parlé.',
    ],
  },
  'fr-c11-subjunctive': {
    title: 'Subjunctive: wish, need, feeling, doubt',
    rule: 'Use the subjonctif after que when the subject changes: il faut que, je veux que, il vaut mieux que (will, need); je regrette que, je suis content que (feeling); je doute que, je ne pense pas que (doubt). Same subject → infinitive (je veux partir). Certainty keeps the indicative: je sais que.',
    examples: [
      'Il faut que nous prenions les transports en commun.',
      'Je doute que ce projet réduise les embouteillages.',
      'Je veux laisser ma voiture à la maison.',
    ],
  },
  'fr-c11-reprise': {
    title: 'Avoiding repetition: celui, ce qui, dont',
    rule: 'Celui / celle / ceux / celles replace a noun and need de, qui, que, où or -ci / -là (celui de mon frère). Ce qui (subject), ce que (object), ce dont (de), ce à quoi (à) sum up an idea. After a preposition: lequel, auquel, duquel; dont replaces de + noun.',
    examples: [
      'J’ai deux frères : celui qui habite à Lyon est médecin.',
      'Ce qui compte, c’est la famille.',
      'Le sujet dont nous parlons est délicat.',
    ],
  },
  'fr-c11-emphasis': {
    title: 'Highlighting with c’est … qui / que',
    rule: 'To put a word in the spotlight: c’est … qui (subject), c’est … que (object, place, time), ce sont … qui (plural). To highlight a whole clause: ce qui / ce que / ce dont … c’est. Dislocation repeats the noun with a pronoun: Cette pièce, je l’ai adorée.',
    examples: [
      'C’est le réalisateur qui a choisi cette musique.',
      'Ce que je retiens, c’est l’émotion.',
      'Cette exposition, je l’ai adorée.',
    ],
  },
  'fr-c11-narrative-tenses': {
    title: 'Narrative tenses',
    rule: 'Tell a story with three layers: imparfait for the scene and habits (il pleuvait), passé composé in speech or passé simple in literature for the events (il ouvrit la porte), plus-que-parfait for what had already happened (elle avait oublié son manteau).',
    examples: [
      'Il pleuvait et les rues étaient vides.',
      'Soudain, la porte s’ouvrit.',
      'Elle avait déjà fermé la fenêtre quand il est arrivé.',
    ],
  },
  'fr-c11-registers': {
    title: 'Registers: familier, courant, soutenu',
    rule: 'Match the register to the situation. Familier: bosser, le boulot, je sais pas. Courant: travailler, le travail, je ne sais pas. Soutenu: œuvrer, le labeur, pourriez-vous… ? In a formal email use vous, Madame, Monsieur, je vous prie de, veuillez, cordialement.',
    examples: [
      'Je bosse. / Je travaille. / J’œuvre à ce projet.',
      'Tu peux m’envoyer ça ? / Pourriez-vous m’envoyer ce document ?',
      'Veuillez agréer, Madame, mes salutations distinguées.',
    ],
  },
  'fr-c11-modality': {
    title: 'Certainty, doubt and reported news',
    rule: 'Certainty takes the indicative (il est certain que, sans aucun doute, manifestement). Possibility and doubt take the subjunctive (il se peut que, il est peu probable que); peut-être que takes the indicative. For news you cannot confirm, use the conditional with selon, d’après, à en croire.',
    examples: [
      'Il est certain que ce progrès sera utile.',
      'Il se peut que l’application soit bientôt payante.',
      'Selon la presse, le ministre aurait démissionné.',
    ],
  },
  // ---- French B2.1 -------------------------------------------------------------------------
  'fr-imparfait-pc': {
    title: 'Imparfait or passé composé?',
    rule: 'The imparfait sets the scene: how things were, what used to happen, what was going on. The passé composé tells what happened: a single event, a change, something finished. A background action in the imparfait is often interrupted by an event in the passé composé.',
    examples: [
      'Quand j’étais petit, nous allions chez ma grand-mère chaque été.',
      'Je faisais mes devoirs quand le téléphone a sonné.',
      'En 1998, ma famille a déménagé à Montréal.',
    ],
  },
  'fr-plus-que-parfait': {
    title: 'The plus-que-parfait',
    rule: 'Use it for something that had already happened before another past event. Build it with avoir or être in the imparfait plus the past participle. The same verbs as in the passé composé take être (partir, arriver, naître, se lever …), and the participle then agrees with the subject.',
    examples: [
      'Quand nous sommes arrivés, le train était déjà parti.',
      'Elle m’a dit qu’elle avait perdu ses clés.',
      'Ils avaient quitté leur pays avant ma naissance.',
    ],
  },
  'fr-participle-agreement': {
    title: 'Agreement of the past participle',
    rule: 'With être the participle agrees with the subject (elle est née). With avoir it agrees with a direct object placed before the verb (les photos que j’ai trouvées), never after it. In pronominal verbs it agrees when se is the direct object (elles se sont rencontrées), not when it is indirect (elles se sont parlé).',
    examples: [
      'Ma grand-mère est née en 1940.',
      'Les photos que j’ai trouvées datent de mon enfance.',
      'Elles se sont parlé pendant des heures.',
    ],
  },
  'fr-time-conjunctions': {
    title: 'Conjunctions of time and their mood',
    rule: 'Quand, lorsque, dès que, après que, pendant que and depuis que take the indicative. Avant que, jusqu’à ce que and en attendant que take the subjunctive. When both clauses have the same subject, use avant de, jusqu’à and après + infinitive instead.',
    examples: [
      'Je t’appelle dès que j’arrive.',
      'Appelle-moi avant que je parte.',
      'Il a étudié avant de changer de pays.',
    ],
  },
  'fr-conditionnel-present': {
    title: 'The conditional for advice and politeness',
    rule: 'Future stem plus imparfait endings: devrais, pourrais, ferais, irais. It softens advice and requests (vous devriez, pourriez-vous), states a wish (je voudrais), reports unconfirmed news (il serait malade) and answers si + imparfait (si j’étais toi, je me reposerais).',
    examples: [
      'À ta place, je consulterais un médecin.',
      'Pourriez-vous m’indiquer un bon kiné ?',
      'Selon la presse, ce vaccin serait efficace.',
    ],
  },
  'fr-giving-advice': {
    title: 'Giving advice',
    rule: 'From gentle to firm: the conditional (vous devriez), conseiller de + infinitive, il est conseillé de + infinitive, the imperative (reposez-vous !), and il faut que / il vaut mieux que + subjunctive. In the tu imperative of -er verbs the final s is dropped (soigne-toi).',
    examples: [
      'Je vous conseille de marcher plus souvent.',
      'Il vaut mieux que tu ailles chez le médecin.',
      'Soigne-toi bien !',
    ],
  },
  'fr-subjonctif-present': {
    title: 'The present subjunctive',
    rule: 'Take the ils form, drop -ent, add -e, -es, -e, -ent; nous and vous end in -ions, -iez (que je prenne, que nous prenions). Irregular: être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache), vouloir (veuille). Used after il faut que, vouloir que, douter que.',
    examples: [
      'Il faut que tu sois à l’heure.',
      'Je doute qu’il ait raison.',
      'Il faut que je le fasse ce soir.',
    ],
  },
  'fr-opinion-mood': {
    title: 'Indicative or subjunctive after opinion verbs',
    rule: 'Certainty takes the indicative (je pense que, je suis sûr que, il est évident que, il est probable que, j’espère que). Doubt, possibility and denial take the subjunctive (je doute que, il est possible que, il se peut que). Penser, croire and être sûr take the subjunctive when negated or questioned.',
    examples: [
      'Je pense qu’il a raison.',
      'Je ne pense pas qu’il ait raison.',
      'J’espère qu’il viendra.',
    ],
  },
  'fr-subjunctive-or-infinitive': {
    title: 'Subjunctive or infinitive?',
    rule: 'If both verbs have the same subject, use the infinitive (je suis content d’être ici). If the subject changes, use que + subjunctive (je suis content que tu sois ici). With a general statement and no named person, il faut is followed by the infinitive. Never combine que and de.',
    examples: [
      'Je suis content d’être ici.',
      'Je suis content que tu sois ici.',
      'Il faut partir plus tôt.',
    ],
  },
  'fr-subjonctif-passe': {
    title: 'The past subjunctive',
    rule: 'Put avoir or être in the present subjunctive and add the past participle (que j’aie fini, qu’elle soit partie). Use it for something that happened before the main verb or is finished: je regrette qu’il soit parti, bien qu’il ait plu.',
    examples: [
      'Je suis ravi que tu sois venu.',
      'Je regrette que vous n’ayez pas appelé.',
      'Bien qu’il ait plu, le sol est sec.',
    ],
  },
  'fr-cause-conjunctions': {
    title: 'Giving a reason: conjunctions',
    rule: 'Parce que gives a new reason (and answers pourquoi ?), puisque a reason both people know, comme starts a sentence, car follows a comma and never begins a sentence; étant donné que and du fait que are formal; d’autant que adds a further reason. All take the indicative.',
    examples: [
      'Elle est partie parce qu’elle ne trouvait pas de travail.',
      'Puisque tu connais la ville, guide-nous.',
      'Comme il pleuvait, nous sommes restés.',
    ],
  },
  'fr-cause-prepositions': {
    title: 'Giving a reason: prepositions',
    rule: 'With a noun use à cause de (negative or neutral), grâce à (positive), en raison de (formal), faute de (for lack of); à force de takes an infinitive (by dint of). Contract with the article: à cause du, grâce aux, en raison des.',
    examples: [
      'Ils ont fui à cause de la guerre.',
      'Grâce à une association, il a obtenu un visa.',
      'Faute de temps, il n’a pas fini.',
    ],
  },
  'fr-purpose': {
    title: 'Expressing a purpose',
    rule: 'With the same subject use pour, afin de, de manière à or dans le but de and an infinitive (il vient pour renouveler son visa). With a new subject use pour que, afin que, de peur que and the subjunctive (je vous écris pour que vous examiniez mon dossier).',
    examples: [
      'Il a pris rendez-vous pour renouveler son titre de séjour.',
      'Je vous envoie ce formulaire pour que vous le remplissiez.',
      'Il se dépêche de peur de rater le train.',
    ],
  },
  'fr-consequence': {
    title: 'Expressing consequence',
    rule: 'Link a result with donc, alors, c’est pourquoi or (formal) par conséquent. Si bien que and de sorte que (result) take the indicative; tellement, si and tant … que express an effect that follows from a degree; trop / assez … pour (+ infinitive, or pour que + subjunctive) says whether a quality is enough.',
    examples: [
      'Il pleut, donc nous restons à la maison.',
      'Il est si fatigué qu’il s’endort au travail.',
      'Il est assez grand pour comprendre.',
    ],
  },
  'fr-cause-verbs': {
    title: 'Verbs of cause and effect',
    rule: 'Provoquer, causer, entraîner and engendrer have the cause as subject; conduire à and mener à describe a process. Être dû à, résulter de and découler de have the effect as subject. Dû agrees: des retards dus à une grève.',
    examples: [
      'La sécheresse a provoqué une hausse des prix.',
      'Ce problème est dû à un manque de moyens.',
      'Les accidents résultent de la fatigue.',
    ],
  },
  'fr-passe-simple': {
    title: 'The passé simple (recognition)',
    rule: 'The passé simple is the past tense of written narrative: single events in sequence, while the imparfait gives the background. Third persons: -a / -èrent (il entra), -it / -irent (il finit), -ut / -urent (il eut), venir: il vint. In speech the passé composé replaces it.',
    examples: [
      'Il ouvrit la porte et entra.',
      'Un étranger vint au village.',
      'Il fit un pas, puis s’arrêta.',
    ],
  },
  'fr-passe-anterieur': {
    title: 'The passé antérieur (recognition)',
    rule: 'Avoir or être in the passé simple plus the past participle. It marks an event just before another one told in the passé simple, after quand, lorsque, dès que, aussitôt que, après que. In speech it is replaced by the passé composé (a eu fini) or the plus-que-parfait.',
    examples: [
      'Quand il eut fini son récit, personne ne dit un mot.',
      'Dès qu’elle fut arrivée, la pluie commença.',
      'Après qu’ils eurent mangé, ils sortirent.',
    ],
  },
  'fr-relative-pronouns': {
    title: 'Relative pronouns: qui, que, où, dont',
    rule: 'Qui replaces the subject (une ville qui attire), que the direct object (le quartier que je préfère), où a place or a time (la ville où j’habite, le jour où il est parti) and dont a complement with de, also meaning “whose” (le projet dont on parle, une ville dont le patrimoine est riche).',
    examples: [
      'C’est une ville qui attire beaucoup de touristes.',
      'La ville où j’habite est calme.',
      'Voici l’architecte dont je t’ai parlé.',
    ],
  },
  'fr-relative-ce': {
    title: 'Ce qui, ce que, ce dont',
    rule: 'Without an antecedent French says ce qui (subject), ce que (object), ce dont (de + idea) and ce à quoi (à + idea), also after tout and rien. Ce qui me plaît, c’est le calme.',
    examples: [
      'Ce qui me plaît, c’est le calme.',
      'Ce que je cherche, c’est un appartement.',
      'Ce dont j’ai besoin, c’est d’un espace vert.',
    ],
  },
  'fr-lequel': {
    title: 'Compound relatives: lequel, auquel, duquel',
    rule: 'After a preposition, things take lequel, laquelle, lesquels, lesquelles (agreeing with the noun). With à they become auquel, à laquelle, auxquels, auxquelles; with de they become duquel, de laquelle, desquels, desquelles. Prepositional phrases ending in de (au pied de, près de) take duquel, not dont.',
    examples: [
      'L’appartement dans lequel j’habite est lumineux.',
      'Les problèmes auxquels nous faisons face sont graves.',
      'L’immeuble au pied duquel il y a un parc est calme.',
    ],
  },
  'fr-relative-choice': {
    title: 'Choosing the right relative pronoun',
    rule: 'Subject: qui. Direct object: que. Person after a preposition: preposition + qui (l’ami chez qui j’habite). Thing after a preposition: lequel. De + noun or whose: dont. Place or time: où (simpler than dans lequel).',
    examples: [
      'L’ami chez qui j’habite est absent.',
      'La cuisine dont les murs sont blancs est lumineuse.',
      'La ville où je travaille est loin.',
    ],
  },
  'fr-passive': {
    title: 'The passive and the pronominal passive',
    rule: 'Passive: être (in the tense of the active verb) + past participle, which agrees with the subject, with the doer after par (la loi a été votée par le conseil). Pronominal passive: se + verb for general facts (ce quartier se visite à pied, les vélos se louent à la gare). French often prefers on with an active verb.',
    examples: [
      'Ces rues ont été rénovées par la mairie.',
      'Ce quartier se visite à pied.',
      'Les vélos se louent à la gare.',
    ],
  },
  'fr-concession': {
    title: 'Opposition and concession',
    rule: 'Bien que and quoique take the subjunctive; alors que, tandis que and même si take the indicative (no future after si); malgré and en dépit de take a noun; pourtant, cependant and toutefois link two sentences. Avoid malgré que.',
    examples: [
      'Bien que la ville soit polluée, les habitants y restent.',
      'Malgré la pluie, le marché a eu lieu.',
      'Même si c’est cher, c’est nécessaire.',
    ],
  },
  // ---- French B1.2 -------------------------------------------------------------------------
  'fr-futur-simple': {
    title: 'The simple future',
    rule: 'Take the infinitive (drop the e of -re verbs) and add -ai, -as, -a, -ons, -ez, -ont: je voyagerai, nous prendrons. About a dozen verbs have an irregular stem, but the endings never change: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-.',
    examples: [
      'Nous partirons samedi matin.',
      'Je serai à Lyon à midi.',
      'Elle fera la réservation.',
    ],
  },
  'fr-b12-future-choice': {
    title: 'Which future to use',
    rule: 'Use the present for timetables and fixed arrangements (Le train part à huit heures). Use aller + infinitive for what is about to happen or is certain (Il va pleuvoir). Use the simple future for plans, predictions and promises further away, and after quand, lorsque and dès que (Dès qu’il fera beau, je sortirai).',
    examples: [
      'Le car part dans dix minutes.',
      'Attention, il va pleuvoir !',
      'Dès que je serai là, je t’appellerai.',
    ],
  },
  'fr-b12-si-clauses': {
    title: 'Si… clauses',
    rule: 'Real possibility: si + present, then present, future or imperative (Si tu viens, on sortira). Imaginary or unlikely: si + imparfait, then conditional (Si j’avais le temps, je voyagerais). Never put the future or the conditional right after si.',
    examples: [
      'Si tu viens, on ira au lac.',
      'Si j’avais plus de temps, je voyagerais.',
      'Si tu as faim, mange !',
    ],
  },
  'fr-b12-conditional': {
    title: 'The conditional',
    rule: 'Future stem plus the endings of the imparfait: je voyagerais, nous irions, ils feraient. Use it for imaginary results, polite requests (Je voudrais…, Pourriez-vous… ?), advice (Tu devrais…) and wishes.',
    examples: ['Je voudrais un billet.', 'Tu devrais te reposer.', 'Nous irions en Corse.'],
  },
  'fr-b12-past-hypotheses': {
    title: 'Regrets and the past',
    rule: 'Plus-que-parfait = imparfait of avoir or être + participle (j’avais su). Past conditional = conditional of avoir or être + participle (je serais venu). Together: si + plus-que-parfait, then past conditional. J’aurais dû = I should have.',
    examples: [
      'Si j’avais su, je serais venu.',
      'J’aurais dû vous écouter.',
      'Tu aurais pu me prévenir !',
    ],
  },
  'fr-b12-prepositions': {
    title: 'Verbs with prepositions',
    rule: 'Many verbs and adjectives need a fixed preposition before their complement: participer à, s’intéresser à, être sensible à; dépendre de, s’occuper de, être capable de; lutter contre, compter sur. à + le = au, à + les = aux, de + le = du, de + les = des.',
    examples: [
      'Il participe au tri.',
      'Elle s’occupe du recyclage.',
      'Nous luttons contre la pollution.',
    ],
  },
  'fr-b12-gerondif': {
    title: 'The gérondif',
    rule: 'En + the participe présent (the nous form without -ons, plus -ant) shows two actions at once, the way, or a condition: Il chante en cuisinant. En travaillant, tu réussiras. It never changes. Exceptions: étant, ayant, sachant.',
    examples: [
      'Elle parle en marchant.',
      'On apprend en pratiquant.',
      'En partant tôt, tu éviteras les bouchons.',
    ],
  },
  'fr-b12-connectors': {
    title: 'Linking words',
    rule: 'Connectors structure an argument: d’abord, ensuite, enfin (order); de plus, d’ailleurs (add); cependant, pourtant, en revanche (contrast); certes … mais (concede); par exemple (illustrate); en somme (conclude).',
    examples: [
      'Certes, c’est cher, mais c’est utile.',
      'Le vélo est rapide ; de plus, il est écologique.',
      'En somme, nous sommes d’accord.',
    ],
  },
  'fr-b12-indefinite': {
    title: 'Indefinite pronouns',
    rule: 'People: quelqu’un, personne, tout le monde, chacun. Things: quelque chose, rien, n’importe quoi. Amounts: plusieurs, certains, la plupart (des), aucun. Personne and rien go with ne: Personne n’a rien dit. With en: J’en ai vu plusieurs.',
    examples: [
      'Personne n’a protesté.',
      'La plupart des gens respectent les règles.',
      'Des affiches ? J’en ai vu plusieurs.',
    ],
  },
  'fr-b12-reported-speech': {
    title: 'Reported speech',
    rule: 'After dire que, demander si and ce que, the words are reported without quotation marks. After a past verb of saying, shift the tenses: present → imparfait, passé composé → plus-que-parfait, future → conditional; demain → le lendemain, hier → la veille.',
    examples: [
      'Il a dit qu’il viendrait.',
      'Elle a demandé si j’avais faim.',
      'Il dit qu’il est fatigué.',
    ],
  },
  'fr-b12-inversion': {
    title: 'Formal questions',
    rule: 'Formal questions invert the verb and the pronoun with a hyphen: Où habitez-vous ? Pourriez-vous m’aider ? A noun subject is repeated by a pronoun (Paul est-il arrivé ?), and -t- separates two vowels (A-t-il répondu ?).',
    examples: ['Où habitez-vous ?', 'Pourriez-vous m’indiquer le tarif ?', 'A-t-il déjà répondu ?'],
  },
  'fr-b12-compound-relatives': {
    title: 'lequel, auquel, dont',
    rule: 'After a preposition use lequel, laquelle, lesquels, lesquelles (avec laquelle). With à they merge: auquel, auxquels, auxquelles. Dont replaces de + noun and also means “whose”: le livre dont j’ai besoin. For people qui is possible after a preposition.',
    examples: [
      'La méthode avec laquelle j’étudie.',
      'Le cours auquel je participe.',
      'Voilà le livre dont j’ai besoin.',
    ],
  },
  'fr-b12-cause-consequence': {
    title: 'Cause and consequence',
    rule: 'Cause: parce que, car, puisque, comme; with a noun à cause de (negative), grâce à (positive), en raison de. Consequence: donc, alors, par conséquent, c’est pourquoi, si bien que; tellement / si … que: Il a tellement plu que la route est inondée.',
    examples: [
      'À cause de la grève, les bus sont rares.',
      'Il pleut, donc nous restons ici.',
      'Grâce à vous, tout va bien.',
    ],
  },
  'fr-b12-participe-present': {
    title: 'The present participle',
    rule: 'The participe présent (nous form without -ons + -ant) is invariable and often gives the cause in writing: Étant malade, il est resté au lit. Same subject as the main verb. Unlike the gérondif it has no en. Irregular: étant, ayant, sachant.',
    examples: [
      'Étant fatiguée, elle est partie.',
      'Ayant peur, il a appelé.',
      'Sachant la réponse, elle a levé la main.',
    ],
  },
  'fr-b12-double-pronouns': {
    title: 'Two pronouns together',
    rule: 'Order: me / te / nous / vous come before le / la / les (il me la prête); le / la / les come before lui / leur (je le lui donne); y and en come last (il leur en parle). In the affirmative imperative the order changes: donne-le-moi.',
    examples: ['Je te le prête.', 'Elle la leur montre.', 'Il m’en parle.'],
  },
  'fr-b12-emphasis': {
    title: 'C’est … qui / que',
    rule: 'To stress a word, frame it with c’est … qui (for the subject) or c’est … que (for an object or a circumstance of place or time): C’est Paul qui a marqué. C’est ce match que j’ai préféré. Before a plural use ce sont.',
    examples: [
      'C’est Paul qui a marqué.',
      'C’est à Lyon que nous jouons.',
      'Ce sont les fans qui chantent.',
    ],
  },
  'fr-b12-futur-anterieur': {
    title: 'The future perfect',
    rule: 'Futur antérieur = futur simple of avoir or être + participle: j’aurai fini, elle sera partie. It names an action that will be finished before another future action or a point in time: Quand j’aurai fini, je t’appellerai.',
    examples: [
      'Quand j’aurai fini, je t’appellerai.',
      'Dès qu’il sera arrivé, nous commencerons.',
      'Demain, elle aura gagné.',
    ],
  },
  'fr-b12-opposition': {
    title: 'Contrast and concession',
    rule: 'Contrast: alors que, tandis que, au contraire. Concession: bien que + subjunctive, même si + indicative, malgré / en dépit de + noun, néanmoins, toutefois. Malgré la pluie, on sort. Bien qu’il pleuve, on sort.',
    examples: [
      'Il aime lire, alors qu’elle préfère écrire.',
      'Bien qu’il pleuve, nous sortons.',
      'Malgré la fatigue, il continue.',
    ],
  },
  'fr-b12-passe-simple': {
    title: 'The passé simple',
    rule: 'The passé simple is the past tense of novels and history; you read it, you rarely say it. It is mostly third person: il parla, ils parlèrent, elle finit, il fut, elle eut, il dit, ils allèrent. In speech the passé composé replaces it.',
    examples: ['Il ouvrit la porte et entra.', 'Elle naquit en 1850.', 'Ils furent surpris.'],
  },
  'fr-a22-cause-consequence': {
    title: 'Cause and consequence: parce que, donc',
    rule: 'Parce que and car give the cause; parce que can start an answer, car cannot. Grâce à gives a positive cause and à cause de a negative one, both followed by a noun. Donc, alors and du coup give the consequence and come after the first idea.',
    examples: [
      'Je lis la presse en ligne parce que c’est gratuit.',
      'Grâce à ce podcast, j’apprends beaucoup.',
      'Il pleut, donc je reste devant la télé.',
    ],
  },
  'fr-a22-subjunctive': {
    title: 'The subjunctive after il faut que',
    rule: 'After il faut que, vouloir que and bien que the verb goes into the subjunctive. For most verbs the forms are the ils form of the present without -ent, plus -e, -es, -e, -ions, -iez, -ent: que je parle, que nous finissions. Être, avoir, aller and faire are irregular.',
    examples: [
      'Il faut que je lise cet article.',
      'Il faut que tu sois à l’heure.',
      'Je veux que vous veniez.',
    ],
  },
  'fr-a22-pronoun-order': {
    title: 'Two object pronouns: je te le donne',
    rule: 'With two pronouns before the verb the order is me / te / nous / vous, then le / la / les, then lui / leur, then y, then en. In the positive imperative the direct pronoun comes first, joined with hyphens: donne-le-moi. In the negative it is back to the normal order.',
    examples: ['Je te le dis.', 'Envoyez-la-moi.', 'Ne me le donne pas.'],
  },
  'fr-a22-adverbs-ment': {
    title: 'Adverbs in -ment',
    rule: 'Take the feminine form of the adjective and add -ment: lent → lentement, heureux → heureusement. If the masculine ends in a vowel, add -ment to it: vrai → vraiment. Adjectives in -ant and -ent give -amment and -emment: constant → constamment. Bon becomes bien, mauvais becomes mal.',
    examples: ['Il parle lentement.', 'Heureusement, il y a internet.', 'Elle répond poliment.'],
  },
  'fr-a22-conditional': {
    title: 'The present conditional: je voudrais',
    rule: 'The conditional uses the future stem plus the imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient): je voudrais, tu pourrais, nous serions. Use it for polite requests, wishes and advice. In a si + imparfait sentence the main clause takes the conditional.',
    examples: [
      'Je voudrais un renseignement.',
      'Pourriez-vous m’aider ?',
      'Si j’avais le temps, je réparerais tout.',
    ],
  },
  'fr-a22-gerund': {
    title: 'The gerund: en réparant',
    rule: 'The gerund is en + the nous form of the present without -ons, plus -ant: en achetant, en finissant, en faisant. Only three verbs are irregular: être (en étant), avoir (en ayant) and savoir (en sachant). It says how or while something happens, and the subject is the same as in the main verb.',
    examples: [
      'On économise en achetant d’occasion.',
      'Il écoute la radio en réparant la lampe.',
      'En étant prudent, on évite les erreurs.',
    ],
  },
  'fr-a22-noun-complements': {
    title: 'Noun complements: en, à, de',
    rule: 'En gives the material (une table en bois). À gives the use (une machine à laver, une tasse à café). De gives the content, the kind or the origin (un verre de lait, un sac de sport). No article follows when the noun is general.',
    examples: ['Un pull en laine.', 'Une brosse à dents.', 'Un sac de voyage.'],
  },
  'fr-a22-narration': {
    title: 'Telling a story: imparfait and passé composé',
    rule: 'Use the imparfait for the setting: the weather, descriptions, feelings and habits. Use the passé composé for the events that move the story forward. An action in progress (imparfait) is often interrupted by a new event (passé composé): je dormais quand le téléphone a sonné.',
    examples: [
      'Il pleuvait quand nous sommes arrivés.',
      'Soudain, le train s’est arrêté.',
      'Nous allions toujours à la mer.',
    ],
  },
  'fr-a22-participle-agreement': {
    title: 'Agreement of the past participle',
    rule: 'With être the participle agrees with the subject: elle est allée, ils sont arrivés. With avoir it agrees with a direct object placed before the verb: la valise que j’ai perdue, je l’ai vue. Without such an object it stays unchanged: nous avons visité la ville.',
    examples: ['Elle est partie tôt.', 'Les photos que j’ai prises.', 'Elles se sont retrouvées.'],
  },
  'fr-a22-demonstrative-pronouns': {
    title: 'Celui, celle, ceux, celles',
    rule: 'Celui (m), celle (f), ceux (m pl) and celles (f pl) replace a noun already mentioned. They are never alone: they are followed by -ci or -là, by de + noun, or by qui / que. Ce is not used alone for a noun.',
    examples: [
      'Je prends celui de 11 h.',
      'Celle-ci est moins chère que celle-là.',
      'Ceux qui partent tôt.',
    ],
  },
  'fr-a22-cleft': {
    title: 'Emphasis: c’est … qui / que',
    rule: 'To stress a word, put it between c’est and qui or que. Qui replaces a subject (c’est Marie qui a téléphoné), que replaces an object or a complement (c’est ce poste que je veux). For a whole idea use ce qui, ce que and ce dont: ce que je cherche, c’est un emploi.',
    examples: [
      'C’est moi qui ai écrit la lettre.',
      'C’est à Lyon que j’ai étudié.',
      'Ce qui m’intéresse, c’est la médecine.',
    ],
  },
  'fr-a22-reported-speech': {
    title: 'Reported speech in the present',
    rule: 'When the reporting verb is in the present, the tense does not change. A statement is introduced by dit que, a yes / no question by demande si, a question word stays (où, quand) or becomes ce que / ce qui, and a command becomes dire de + infinitive. Pronouns change with the speaker and there is no inversion.',
    examples: [
      'Elle dit qu’elle cherche un stage.',
      'Il me demande si j’ai un diplôme.',
      'Le professeur nous dit de travailler.',
    ],
  },
  'fr-a22-pronoun-y': {
    title: 'The pronouns y and en',
    rule: 'Y replaces à, dans, en or chez + a place or a thing (not a person): j’y vais, j’y pense. En replaces de + a place or a thing, or a quantity: j’en reviens, j’en ai besoin. Both stand before the verb, or before the auxiliary in the passé composé.',
    examples: [
      'J’y vais tous les jours.',
      'Elle y habite depuis 2020.',
      'Il en parle tout le temps.',
    ],
  },
  'fr-a22-imperative-pronouns': {
    title: 'The imperative with pronouns',
    rule: 'In a positive command the pronouns follow the verb, joined by hyphens, with the direct pronoun first: donne-le-moi, prends-en, vas-y. Me becomes moi at the end. In a negative command the pronouns stay before the verb in the normal order: ne le touche pas, n’y va pas. Keep the s before y and en: vas-y.',
    examples: ['Vas-y !', 'Prends-en un peu.', 'Ne le touchez pas.'],
  },
  'fr-a22-purpose': {
    title: 'Purpose: pour, afin de, pour que',
    rule: 'To say what something is for, use pour or the more formal afin de + infinitive when the subject does not change: je pars tôt pour éviter la chaleur. When the subject changes use pour que or afin que + subjunctive: je t’explique pour que tu comprennes.',
    examples: [
      'Nous partons tôt pour éviter la chaleur.',
      'Il prend une carte afin de ne pas se perdre.',
      'On crée un parc pour que les animaux soient protégés.',
    ],
  },
  'fr-a22-passive': {
    title: 'The passive voice',
    rule: 'The object of the active sentence becomes the subject: être (in the right tense) + past participle, which agrees with the new subject. The doer is introduced by par (or de after verbs of state). Le garde ferme la porte → La porte est fermée par le garde.',
    examples: [
      'Ce parc est protégé par l’État.',
      'Les arbres ont été abattus par la tempête.',
      'Le lac est entouré de montagnes.',
    ],
  },
  // ---- French C2.2 ------------------------------------------------------------------------
  'fr-c22-participe-present': {
    title: 'Participe présent, gérondif or adjectif verbal?',
    rule: 'The participe présent (-ant) is a verb: it is invariable and keeps its object (des visiteurs admirant la toile). With en it is the gérondif: how or when, with the subject of the main verb. The adjectif verbal is an adjective and agrees (des couleurs éclatantes); some spell differently: provoquant / provocant.',
    examples: [
      'Des visiteurs admirant la toile. → participe présent: invariable',
      'Elle a appris en copiant les maîtres. → gérondif: how, same subject',
      'Des couleurs éclatantes. → adjectif verbal: agrees',
    ],
  },
  'fr-c22-accord-participe': {
    title: 'Agreeing the past participle',
    rule: 'With être the participle agrees with the subject; with avoir only with a direct object placed before it (les pièces que j’ai vues). A reflexive agrees with se only if se is the direct object (elle s’est levée, but elle s’est lavé les mains). Invariable: faire + infinitive, en, price verbs.',
    examples: [
      'Les pièces que j’ai vues. → avoir: agrees with the object before it',
      'Elle s’est levée, but elle s’est lavé les mains. → se is a direct object only in the first',
      'La pièce qu’il a fait jouer. → faire + infinitive: invariable',
    ],
  },
  'fr-c22-passif': {
    title: 'The passive and its alternatives',
    rule: 'The passive is être + past participle, and the participle agrees with the subject (le film a été primé par un jury). Avoid it with on + active verb, a pronominal verb (les billets se vendent) or se faire + infinitive (il s’est fait applaudir); faire never agrees.',
    examples: [
      'Le film a été primé par un jury. → passive',
      'Les billets se vendent en ligne. → pronominal passive',
      'Il s’est fait applaudir. → se faire + infinitive',
    ],
  },
  'fr-c22-relatives': {
    title: 'dont, lequel, ce dont',
    rule: 'Dont replaces de + noun (la cathédrale dont nous parlons). After any other preposition use lequel, laquelle, lesquels, lesquelles; with à and de they contract: auquel, duquel. Dont cannot follow preposition + noun (au bout de laquelle). Ce dont, ce que, ce qui stand for what; où also means when.',
    examples: [
      'La cathédrale dont nous parlons. → de + noun',
      'Le monument auquel je m’intéresse. → à + lequel',
      'Je sais ce dont tu rêves. → no antecedent',
    ],
  },
  'fr-c22-negation': {
    title: 'ne … que, ni … ni, ne alone',
    rule: 'Ne … que means only (il n’a que des preuves indirectes). Ni … ni takes no pas and repeats the article rules (ni témoin ni preuve). Personne, rien and aucun can be the subject (personne n’a parlé). After a negation un/des become de. Formal French can drop pas (je ne puis) and add an explétif ne.',
    examples: [
      'Il n’a que des preuves indirectes. → only',
      'Elle n’a ni témoin ni preuve. → neither … nor',
      'Personne n’a parlé. → negative pronoun as subject',
    ],
  },
  'fr-c22-modalisation': {
    title: 'Reserve: conditional and distance markers',
    rule: 'The conditional of reserve (conditionnel journalistique) presents news as unconfirmed: le ministre aurait démissionné. A confirmed fact takes the indicative. Distance is also shown by selon / d’après, soi-disant, prétendument and il semblerait que + subjunctive. Never put the conditional after si.',
    examples: [
      'Le ministre aurait démissionné. → unconfirmed',
      'D’après un témoin, il était seul. → named source',
      'Il semblerait que le journal ait menti. → caution',
    ],
  },
  'fr-c22-infinitif': {
    title: 'The infinitive: past, negative, after prepositions',
    rule: 'After après use the past infinitive (avoir/être + participle): après avoir signé, après être arrivés. Avant de, pour, sans, afin de and de peur de take an infinitive when both verbs share the subject. In a negative infinitive ne pas stay together: pour ne pas perdre, ne pas avoir signé.',
    examples: [
      'Après avoir signé la pétition, ils sont partis. → past infinitive',
      'Avant de voter, lisez le programme. → avant de',
      'Je regrette de ne pas avoir aidé. → negative past infinitive',
    ],
  },
  'fr-c22-accord-quantite': {
    title: 'Agreement with quantifiers and tout',
    rule: 'The verb agrees with the noun after la plupart des / bon nombre de / un grand nombre de (plural) and la plupart du (singular); la plupart alone is plural. Plus d’un takes a singular verb. Une foule de + plural noun allows both. Tout agrees before a feminine adjective with a consonant: toutes petites.',
    examples: [
      'La plupart des espèces sont menacées. → plural',
      'Plus d’un maire a protesté. → singular',
      'Elles sont toutes petites. → tout agrees',
    ],
  },
  'fr-c22-figures': {
    title: 'Figures of style',
    rule: 'A métaphore has no comparison word (cette ville est une jungle); a comparaison has one (fort comme un lion). A litote says less to suggest more, an hyperbole exaggerates, an euphémisme softens, an oxymore joins two contradictory words and a métonymie replaces a word by a linked one.',
    examples: [
      'Cette ville est une jungle. → métaphore',
      'Va, je ne te hais point. → litote',
      'Éphémère immortel. → oxymore',
    ],
  },
} as const satisfies Record<string, Lesson>;

export type LessonId = keyof typeof LESSONS;
export const LESSON_IDS = Object.keys(LESSONS) as LessonId[];

export function isLessonId(value: string): value is LessonId {
  return Object.hasOwn(LESSONS, value);
}

/** Tags that only describe a broad area; a more specific grammar tag on the same activity wins. */
const BROAD: readonly TagId[] = [
  'verb-conjugation',
  'word-order',
  'questions',
  'pronouns',
  'articles',
];

/** A tag whose lesson already explains the listed tags (e.g. Wo?/Wohin? covers dative and accusative). */
const COVERS: Partial<Record<TagId, readonly TagId[]>> = {
  'two-way-prepositions': ['dative', 'accusative'],
  'dative-prepositions': ['dative', 'prepositions-of-time'],
  'adjective-endings': ['accusative', 'dative', 'comparison'],
  'object-pronouns': ['accusative', 'dative'],
  'reflexive-verbs': ['accusative', 'dative'],
  'n-declension': ['accusative', 'dative'],
  'konjunktiv-2': ['polite-forms'],
  'als-ob': ['konjunktiv-2', 'subordinate-clauses'],
  'je-desto': ['comparison', 'subordinate-clauses'],
  'indem-ohne-dass': ['subordinate-clauses', 'infinitive-zu'],
  'consecutive-clauses': ['subordinate-clauses'],
  'relative-wo-was': ['relative-clauses', 'subordinate-clauses'],
  'passive-past': ['passive', 'past-tense', 'perfekt'],
  'participles-as-adjectives': ['adjective-endings', 'perfekt'],
  'nicht-position': ['negation', 'word-order'],
  comparison: ['superlative'],
  'relative-clauses': ['subordinate-clauses'],
  'indirect-questions': ['subordinate-clauses', 'questions'],
  'temporal-clauses': ['subordinate-clauses'],
  'purpose-clauses': ['subordinate-clauses'],
  'route-prepositions': ['two-way-prepositions'],
  possessives: ['accusative'],
  'separable-verbs': ['verb-conjugation'],
  'modal-verbs': ['verb-conjugation'],
  'verbs-with-prepositions': ['accusative', 'dative'],
  'verb-conjugation': ['pronouns'],
  'konjunktiv-1': ['konjunktiv-2'],
  'modal-hearsay': ['modal-verbs', 'perfekt'],
  'modal-assumption': ['modal-verbs', 'perfekt'],
  'perfekt-double-infinitive': ['perfekt', 'modal-verbs'],
  'concessive-advanced': ['concessive-clauses', 'subordinate-clauses', 'connectors'],
  'consecutive-connectors': ['subordinate-clauses', 'connectors'],
  'adversative-connectors': ['subordinate-clauses', 'connectors'],
  'modal-clauses': ['subordinate-clauses', 'infinitive-zu'],
  'comparative-clauses': ['comparison', 'subordinate-clauses'],
  'relative-wer': ['relative-clauses', 'subordinate-clauses'],
  'passive-alternatives': ['passive'],
  'extended-participle': ['adjective-endings'],
  'adjective-prepositions': ['verbs-with-prepositions'],
  'noun-prepositions': ['verbs-with-prepositions'],
};

/**
 * The lesson for a set of activity tags, or undefined when the activity mixes several grammar
 * points (then items must name their lesson) or is not a grammar activity at all. Only activities
 * with the `grammar` skill qualify, so vocabulary games that merely mention articles stay quiet.
 */
export function lessonForTags(tags: readonly TagId[]): LessonId | undefined {
  if (!tags.includes('grammar')) return undefined;
  const points = tags.filter((t): t is TagId & LessonId => isLessonId(t));
  const covered = new Set(points.flatMap((t) => COVERS[t] ?? []));
  const left = points.filter((t) => !covered.has(t));
  const specific = left.filter((t) => !BROAD.includes(t));
  if (specific.length === 1) return specific[0];
  if (specific.length === 0 && left.length === 1) return left[0];
  return undefined;
}
