import type { Dict } from './translate';

/** Persian titles and rules of the mini lessons (src/content/lessons.ts). Examples are German and stay. */
const lessons: Dict = {
  'Verb in position 2': 'فعل در جایگاه دوم',
  'In a German statement the conjugated verb is always the second element. If something else (time, place, an object) comes first, the subject moves behind the verb. Other verb parts (infinitive, participle, separable prefix) go to the very end.':
    'در جملهٔ خبری آلمانی، فعل صرف‌شده همیشه عنصر دوم جمله است. اگر چیز دیگری (زمان، مکان یا مفعول) اول بیاید، فاعل بعد از فعل قرار می‌گیرد. بقیهٔ اجزای فعل (مصدر، اسم مفعول، پیشوند جداشدنی) به انتهای جمله می‌روند.',
  'Asking questions': 'پرسیدن',
  'W-questions start with the question word and the verb comes second: Wo wohnst du? Yes/no questions start with the verb: Wohnst du in Berlin?':
    'پرسش‌های W با پرسش‌واژه شروع می‌شوند و فعل دوم می‌آید: Wo wohnst du؟ پرسش‌های بله/خیر با فعل شروع می‌شوند: Wohnst du in Berlin؟',
  'Personal pronouns': 'ضمیرهای شخصی',
  'The pronoun decides the verb ending. du is for one person you know well, ihr for several, Sie (capital S) is the polite form for one or more people and takes the same verb form as sie (they).':
    'ضمیر پایان فعل را مشخص می‌کند. du برای یک نفر آشنا، ihr برای چند نفر، و Sie (با S بزرگ) شکل مؤدبانه برای یک یا چند نفر است و همان شکل فعل sie (آنها) را می‌گیرد.',
  'Present tense endings': 'پایان‌های فعل در زمان حال',
  'Take the stem (infinitive minus -en) and add the ending for the person: -e, -st, -t, -en, -t, -en. Stems ending in -t/-d add an e (du arbeitest), and many strong verbs change their vowel in the du and er/sie/es forms (du fährst, er liest).':
    'ریشه (مصدر بدون -en) را بگیرید و پایان هر شخص را اضافه کنید: -e، -st، -t، -en، -t، -en. ریشه‌هایی که به -t/-d ختم می‌شوند یک e می‌گیرند (du arbeitest) و بسیاری از فعل‌های قوی در du و er/sie/es واکهٔ خود را تغییر می‌دهند (du fährst, er liest).',
  'der, die, das': 'der, die, das',
  'Every noun has a gender: der (masculine), die (feminine) or das (neuter); the plural is always die. Learn each noun with its article. Some endings help: -ung, -heit, -keit, -schaft, -ion → die; -chen, -lein, -um → das; -ling, -ismus → der.':
    'هر اسم یک جنسیت دارد: der (مذکر)، die (مؤنث) یا das (خنثی)؛ جمع همیشه die است. هر اسم را با حرف تعریفش یاد بگیرید. بعضی پایان‌ها کمک می‌کنند: -ung, -heit, -keit, -schaft, -ion ← die؛ -chen, -lein, -um ← das؛ -ling, -ismus ← der.',
  'nicht or kein?': 'nicht یا kein؟',
  'kein negates a noun that would have ein or no article (kein Auto, keine Zeit). nicht negates everything else: verbs, adjectives, names and nouns with der/die/das. kein takes the same endings as ein.':
    'kein اسمی را منفی می‌کند که ein داشته باشد یا بدون حرف تعریف باشد (kein Auto, keine Zeit). nicht بقیه چیزها را منفی می‌کند: فعل، صفت، نام‌ها و اسم‌های دارای der/die/das. kein همان پایان‌های ein را می‌گیرد.',
  'Plural forms': 'شکل‌های جمع',
  'German has several plural patterns, so learn the plural with the noun. Common ones: feminine nouns in -e/-ung add -(e)n, many masculine nouns add -e (often with umlaut), neuter one-syllable nouns often add -er with umlaut, foreign words add -s. The plural article is always die.':
    'آلمانی الگوهای جمع متعددی دارد، پس جمع را همراه اسم یاد بگیرید. رایج‌ترین‌ها: اسم‌های مؤنث با -e/-ung پایان -(e)n می‌گیرند؛ بسیاری از اسم‌های مذکر -e می‌گیرند (اغلب با Umlaut)؛ اسم‌های خنثی تک‌هجایی اغلب -er با Umlaut می‌گیرند؛ واژه‌های خارجی -s می‌گیرند. حرف تعریف جمع همیشه die است.',
  'mein, dein, sein, ihr …': 'mein, dein, sein, ihr …',
  'The stem shows the owner (mein = my, sein = his, ihr = her/their, Ihr = your, polite). The ending agrees with the thing owned and works like ein/kein: -e for feminine and plural, -en for masculine accusative.':
    'ریشه صاحب را نشان می‌دهد (mein = مال من، sein = مال او (مرد)، ihr = مال او (زن)/مال آنها، Ihr = مال شما (رسمی)). پایان با چیزِ مالکیت‌شده جور می‌شود و مثل ein/kein است: -e برای مؤنث و جمع، -en برای مفعولی مذکر.',
  'Time words: um, am, im, seit, vor …': 'حرف‌های زمان: um, am, im, seit, vor …',
  'um for clock times, am for days and parts of the day, im for months and seasons. seit = since/for (still going on), vor = ago or before, ab = from (a start in the future), bis = until, nach = after. seit, vor, nach and ab take the dative.':
    'um برای ساعت، am برای روزها و بخش‌های روز، im برای ماه‌ها و فصل‌ها. seit = از … (هنوز ادامه دارد)، vor = پیش یا قبل از، ab = از … به بعد، bis = تا، nach = بعد از. seit، vor، nach و ab حالت را (Dativ) می‌گیرند.',
  'Separable verbs': 'فعل‌های جداشدنی',
  'In a main clause and in the imperative the prefix splits off and goes to the end: aufstehen → Ich stehe um 7 Uhr auf. With a modal verb or in a weil-clause the verb stays together at the end. In the Perfekt, ge- goes between prefix and verb: eingekauft, angerufen.':
    'در جملهٔ اصلی و در امر، پیشوند جدا می‌شود و به انتها می‌رود: aufstehen ← Ich stehe um 7 Uhr auf. با فعل وجهی یا در جملهٔ weil، فعل یک‌تکه در انتها می‌ماند. در Perfekt، ge- بین پیشوند و فعل می‌آید: eingekauft, angerufen.',
  'Accusative (Wen? Was?)': 'حالت مفعولی (Wen? Was?)',
  'The direct object is in the accusative. Only the masculine changes: der → den, ein → einen, kein → keinen. Feminine, neuter and plural look like the nominative.':
    'مفعول مستقیم در حالت مفعولی (Akkusativ) است. فقط مذکر تغییر می‌کند: der ← den، ein ← einen، kein ← keinen. مؤنث، خنثی و جمع مثل حالت فاعلی هستند.',
  'Modal verbs': 'فعل‌های وجهی',
  'The modal verb is conjugated in position 2 and the main verb goes to the end in the infinitive. ich and er/sie/es have the same form, with no ending: ich kann, er kann.':
    'فعل وجهی در جایگاه دوم صرف می‌شود و فعل اصلی به شکل مصدر به انتها می‌رود. ich و er/sie/es شکل یکسان و بدون پایان دارند: ich kann, er kann.',
  'Dative (Wem?)': 'حالت را (Wem?)',
  'The dative shows the receiver and follows dative prepositions. Articles: der/das → dem, die → der, plural → den (+ -n on the noun). ein → einem/einer.':
    'حالت را (Dativ) گیرنده را نشان می‌دهد و بعد از حرف‌های اضافهٔ دارای Dativ می‌آید. حرف‌های تعریف: der/das ← dem، die ← der، جمع ← den (+ -n روی اسم). ein ← einem/einer.',
  'mich or mir?': 'mich یا mir؟',
  'Accusative pronouns are direct objects: mich, dich, ihn, sie, es, uns, euch, Sie. Dative pronouns are receivers and follow verbs like helfen, gefallen, gehören, danken: mir, dir, ihm, ihr, ihm, uns, euch, Ihnen.':
    'ضمیرهای مفعولی مفعول مستقیم‌اند: mich, dich, ihn, sie, es, uns, euch, Sie. ضمیرهای Dativ گیرنده‌اند و بعد از فعل‌هایی مثل helfen, gefallen, gehören, danken می‌آیند: mir, dir, ihm, ihr, ihm, uns, euch, Ihnen.',
  'Wo? or Wohin?': 'Wo؟ یا Wohin؟',
  'in, an, auf, über, unter, vor, hinter, neben, zwischen take the dative for a location (Wo?) and the accusative for a movement to a place (Wohin?). in dem → im, in das → ins, an dem → am.':
    'in, an, auf, über, unter, vor, hinter, neben, zwischen برای مکان (Wo؟) حالت Dativ و برای حرکت به سوی مکانی (Wohin؟) حالت Akkusativ می‌گیرند. in dem ← im، in das ← ins، an dem ← am.',
  'The imperative': 'امر',
  'du-form: stem without -st and without du (Komm! Nimm!). ihr-form: like the present tense without ihr (Kommt!). Sie-form: verb first, then Sie (Kommen Sie!). Vowel change a→ä does not happen in the du-imperative: Fahr!':
    'شکل du: ریشه بدون -st و بدون du (Komm! Nimm!). شکل ihr: مثل زمان حال بدون ihr (Kommt!). شکل Sie: اول فعل، بعد Sie (Kommen Sie!). تغییر واکهٔ a←ä در امرِ du رخ نمی‌دهد: Fahr!',
  Präteritum: 'Präteritum (گذشتهٔ ساده)',
  'Regular verbs add -te (ich wohnte), strong verbs change their vowel (fahren → fuhr, lesen → las). ich and er/sie/es have the same form; the other persons add -st, -en, -t, -en. In speaking, sein, haben and the modal verbs use it most.':
    'فعل‌های باقاعده -te می‌گیرند (ich wohnte)، فعل‌های قوی واکه را عوض می‌کنند (fahren ← fuhr, lesen ← las). ich و er/sie/es شکل یکسان دارند؛ بقیهٔ اشخاص -st، -en، -t، -en می‌گیرند. در گفتار، بیشتر برای sein، haben و فعل‌های وجهی به کار می‌رود.',
  'The Perfekt': 'Perfekt (گذشتهٔ نقلی)',
  'haben or sein in position 2 + the participle at the end. Verbs of movement or change (gehen, fahren, kommen, aufstehen) and sein/bleiben use sein. Regular participles: ge-…-t (gespielt), strong ones: ge-…-en (gefahren). Verbs in -ieren and with be-/ver-/er- have no ge-.':
    'haben یا sein در جایگاه دوم + اسم مفعول در انتها. فعل‌های حرکت یا تغییر (gehen, fahren, kommen, aufstehen) و sein/bleiben از sein استفاده می‌کنند. اسم مفعول باقاعده: ge-…-t (gespielt)، قوی: ge-…-en (gefahren). فعل‌های -ieren و فعل‌هایی با be-/ver-/er- ge- نمی‌گیرند.',
  'Comparing: -er als, am -sten': 'مقایسه: -er als, am -sten',
  'Comparative: adjective + -er + als (schneller als). Superlative: am + adjective + -sten (am schnellsten). Equal: so … wie. Short adjectives often add an umlaut (alt → älter); gut, viel, gern are irregular.':
    'صفت تفضیلی: صفت + -er + als (schneller als). صفت عالی: am + صفت + -sten (am schnellsten). برابری: so … wie. صفت‌های کوتاه اغلب Umlaut می‌گیرند (alt ← älter)؛ gut، viel، gern بی‌قاعده‌اند.',
  'Ordinal numbers and dates': 'عددهای ترتیبی و تاریخ',
  'Up to 19 add -te (der zweite), from 20 add -ste (der zwanzigste). Exceptions: erste, dritte, siebte, achte. For dates use am + -ten: am ersten Mai.':
    'تا 19 پایان -te اضافه می‌شود (der zweite) و از 20 به بعد -ste (der zwanzigste). استثناها: erste, dritte, siebte, achte. برای تاریخ am + -ten به کار می‌رود: am ersten Mai.',
  'und, oder, aber, denn, sondern': 'und, oder, aber, denn, sondern',
  'These conjunctions join two main clauses and do not change the word order: the verb stays in position 2 after them. denn gives a reason (like weil, but without the verb at the end); sondern corrects a negative (nicht …, sondern …).':
    'این حرف‌های ربط دو جملهٔ اصلی را به هم وصل می‌کنند و ترتیب واژه‌ها را تغییر نمی‌دهند: فعل بعد از آنها در جایگاه دوم می‌ماند. denn دلیل می‌آورد (مثل weil ولی بدون رفتن فعل به انتها)؛ sondern یک جملهٔ منفی را اصلاح می‌کند (nicht …, sondern …).',
  'Polite requests': 'درخواست مؤدبانه',
  'Use Konjunktiv II forms to sound polite: Könnten Sie …? Würden Sie …? Ich hätte gern … Ich möchte … The main verb goes to the end.':
    'برای مؤدب بودن از شکل‌های Konjunktiv II استفاده کنید: Könnten Sie …؟ Würden Sie …؟ Ich hätte gern … Ich möchte … فعل اصلی به انتها می‌رود.',
  'Reflexive verbs': 'فعل‌های بازتابی',
  'The reflexive pronoun refers back to the subject: mich, dich, sich, uns, euch, sich. If the sentence already has an accusative object, the pronoun is dative: mir, dir (Ich wasche mir die Hände).':
    'ضمیر بازتابی به فاعل برمی‌گردد: mich, dich, sich, uns, euch, sich. اگر جمله از قبل مفعول Akkusativ دارد، ضمیر Dativ می‌شود: mir, dir (Ich wasche mir die Hände).',
  'Possession with names': 'مالکیت با نام‌ها',
  'Add -s to a name without an apostrophe: Annas Auto. In spoken German, von + dative is common: das Auto von Anna. With articles the genitive uses des/der: das Auto des Vaters.':
    'به نام، بدون آپوستروف، -s اضافه کنید: Annas Auto. در آلمانیِ گفتاری von + Dativ رایج است: das Auto von Anna. با حرف تعریف، حالت اضافه (Genitiv) از des/der استفاده می‌کند: das Auto des Vaters.',
  'man, jemand, einer, welche': 'man, jemand, einer, welche',
  'man (one/people) takes the er/sie/es verb form. jemand/niemand are people, etwas/nichts are things. To replace a noun use einer/eins/eine (accusative masculine: einen), keiner/keins/keine, and welche for plurals without an article.':
    'man (آدم‌ها / کسی) شکل فعل er/sie/es را می‌گیرد. jemand/niemand دربارهٔ افراد و etwas/nichts دربارهٔ چیزهاست. برای جایگزین کردن اسم از einer/eins/eine (مفعولی مذکر: einen)، keiner/keins/keine و برای جمعِ بدون حرف تعریف از welche استفاده کنید.',
  'Verb at the end': 'فعل در انتها',
  'After weil, wenn, dass, ob, obwohl and other subordinating words the conjugated verb goes to the end of the clause. If the sentence starts with this clause, the main clause starts with its verb.':
    'بعد از weil, wenn, dass, ob, obwohl و دیگر حرف‌های ربط وابسته، فعل صرف‌شده به انتهای جملهٔ پیرو می‌رود. اگر جمله با جملهٔ پیرو شروع شود، جملهٔ اصلی با فعلش آغاز می‌شود.',
  'deshalb, trotzdem, dann': 'deshalb, trotzdem, dann',
  'These words take position 1 in their clause, so the verb comes right after them and the subject follows: deshalb gehe ich. They are not like weil – the verb does not go to the end.':
    'این واژه‌ها جایگاه اول جمله را می‌گیرند، پس فعل بلافاصله بعد از آنها و سپس فاعل می‌آید: deshalb gehe ich. آنها مثل weil نیستند؛ فعل به انتها نمی‌رود.',
  'The superlative': 'صفت عالی',
  'After a verb use am + -sten (Er läuft am schnellsten). Before a noun use the article + -ste/-sten with an adjective ending (der schnellste Läufer). Adjectives in -t, -d, -s, -z add -esten (am ältesten).':
    'بعد از فعل am + -sten به کار می‌رود (Er läuft am schnellsten). پیش از اسم، حرف تعریف + -ste/-sten همراه پایان صفت می‌آید (der schnellste Läufer). صفت‌های ختم‌شده به -t، -d، -s، -z پایان -esten می‌گیرند (am ältesten).',
  'mit, von, zu, seit …': 'mit, von, zu, seit …',
  'aus, bei, mit, nach, seit, von, zu (and gegenüber) always take the dative. zu dem → zum, zu der → zur, von dem → vom, bei dem → beim.':
    'aus, bei, mit, nach, seit, von, zu (و gegenüber) همیشه Dativ می‌گیرند. zu dem ← zum، zu der ← zur، von dem ← vom، bei dem ← beim.',
  'Konjunktiv II': 'Konjunktiv II',
  'Use it for wishes, unreal situations and advice. sein, haben and modal verbs have their own forms (wäre, hätte, könnte, müsste, sollte); most other verbs use würde + infinitive at the end.':
    'برای آرزو، موقعیت‌های غیرواقعی و توصیه به کار می‌رود. sein، haben و فعل‌های وجهی شکل‌های خاص خود را دارند (wäre, hätte, könnte, müsste, sollte)؛ بیشتر فعل‌های دیگر از würde + مصدر در انتها استفاده می‌کنند.',
  'Relative clauses': 'جملهٔ موصولی',
  'The relative pronoun takes its gender and number from the noun it describes and its case from its role in the relative clause. The forms are like der/die/das, except dative plural denen. The verb goes to the end.':
    'ضمیر موصولی جنسیت و تعداد را از اسمی می‌گیرد که توصیف می‌کند و حالت را از نقشش در جملهٔ موصولی. شکل‌ها مثل der/die/das هستند، به‌جز Dativ جمع که denen است. فعل به انتها می‌رود.',
  'Indirect questions': 'پرسش غیرمستقیم',
  'Inside a sentence (Können Sie mir sagen, …? Ich weiß nicht, …) a W-question keeps its question word and a yes/no question uses ob. In both cases the verb goes to the end.':
    'درون جمله (Können Sie mir sagen, …؟ Ich weiß nicht, …) پرسش W پرسش‌واژه‌اش را نگه می‌دارد و پرسش بله/خیر از ob استفاده می‌کند. در هر دو حالت فعل به انتها می‌رود.',
  'als, wenn, bis, seitdem': 'als, wenn, bis, seitdem',
  'als is for one event in the past, wenn for repeated events or the present/future. bis = until, seitdem = since then. All of them send the verb to the end.':
    'als برای یک رویداد در گذشته است و wenn برای رویدادهای تکراری یا حال/آینده. bis = تا، seitdem = از آن زمان. همهٔ آنها فعل را به انتها می‌فرستند.',
  'damit or um … zu?': 'damit یا um … zu؟',
  'Use um … zu + infinitive when both parts have the same subject. Use damit with a conjugated verb at the end when the subjects are different.':
    'وقتی هر دو بخش فاعل یکسان دارند از um … zu + مصدر استفاده کنید. وقتی فاعل‌ها فرق دارند از damit با فعل صرف‌شده در انتها استفاده کنید.',
  'The passive': 'مجهول',
  'werden (conjugated, position 2) + participle at the end. The focus is on what happens, not on who does it; the person can be added with von + dative.':
    'werden (صرف‌شده، جایگاه دوم) + اسم مفعول در انتها. تمرکز روی چیزی است که اتفاق می‌افتد نه کننده‌اش؛ کننده را می‌توان با von + Dativ اضافه کرد.',
  'Verbs with fixed prepositions': 'فعل‌های دارای حرف اضافهٔ ثابت',
  'Many verbs need a fixed preposition with a fixed case – learn them together: warten auf + Akk., sich freuen auf/über + Akk., träumen von + Dat., sich interessieren für + Akk. Questions and pointing words use wo(r)-/da(r)- + preposition: Worauf? Darauf.':
    'بسیاری از فعل‌ها حرف اضافه‌ای ثابت با حالتی ثابت لازم دارند؛ آنها را با هم یاد بگیرید: warten auf + Akk., sich freuen auf/über + Akk., träumen von + Dat., sich interessieren für + Akk. پرسش و واژهٔ اشاره از wo(r)-/da(r)- + حرف اضافه استفاده می‌کنند: Worauf؟ Darauf.',
  'Adjective endings': 'پایان صفت‌ها',
  'After der/die/das the ending is -e in the nominative singular (and feminine/neuter accusative), otherwise -en. After ein/kein/mein the adjective shows the gender where the article does not: -er (m), -es (n). With no article the adjective takes the article ending itself.':
    'بعد از der/die/das پایان در فاعلی مفرد (و مفعولی مؤنث/خنثی) -e است و در بقیه -en. بعد از ein/kein/mein صفت جنسیت را در جایی نشان می‌دهد که حرف تعریف نشان نمی‌دهد: -er (مذکر)، -es (خنثی). بدون حرف تعریف، صفت خودش پایان حرف تعریف را می‌گیرد.',
  'n-Deklination': 'n-Deklination (صرف n)',
  'Some masculine nouns (many people and animals ending in -e, and words like Herr, Mensch, Student, Kollege) add -n or -en in every case except the nominative singular.':
    'بعضی اسم‌های مذکر (بسیاری از افراد و جانوران ختم‌شده به -e و واژه‌هایی مثل Herr, Mensch, Student, Kollege) در همهٔ حالت‌ها به‌جز فاعلی مفرد -n یا -en می‌گیرند.',
  'Building words': 'واژه‌سازی',
  'In a compound noun the last word decides the article and the meaning: die Tür + der Schlüssel → der Türschlüssel. Suffixes also fix the gender: -ung, -heit, -keit → die; -chen → das; -er (person) → der.':
    'در اسم مرکب واژهٔ آخر حرف تعریف و معنی را تعیین می‌کند: die Tür + der Schlüssel ← der Türschlüssel. پسوندها هم جنسیت را مشخص می‌کنند: -ung, -heit, -keit ← die؛ -chen ← das؛ -er (شخص) ← der.',
  lassen: 'lassen',
  'lassen + infinitive means having something done by someone else (or allowing it). lassen is conjugated in position 2 (du lässt, er lässt), the infinitive goes to the end.':
    'lassen + مصدر یعنی کاری را به دیگری سپردن (یا اجازه دادن). lassen در جایگاه دوم صرف می‌شود (du lässt, er lässt) و مصدر به انتها می‌رود.',
  'durch, entlang, vorbei': 'durch, entlang, vorbei',
  'durch + accusative = through, den Fluss entlang (accusative, after the noun) = along, an … vorbei + dative = past. They describe a route, not a destination.':
    'durch + Akkusativ = از میان، den Fluss entlang (Akkusativ، بعد از اسم) = در امتداد، an … vorbei + Dativ = از کنار. اینها مسیر را توصیف می‌کنند نه مقصد را.',
  Plusquamperfekt: 'Plusquamperfekt (گذشتهٔ بعید)',
  'Use it for something that happened before another past event. Form: hatte/war (simple past of haben/sein) + participle at the end. After nachdem the clause is in the Plusquamperfekt and the main clause in the Präteritum or Perfekt.':
    'برای چیزی به کار می‌رود که پیش از رویداد گذشتهٔ دیگری اتفاق افتاده است. ساختار: hatte/war (گذشتهٔ ساده haben/sein) + اسم مفعول در انتها. بعد از nachdem جمله در Plusquamperfekt است و جملهٔ اصلی در Präteritum یا Perfekt.',
  'obwohl and trotzdem': 'obwohl و trotzdem',
  'Both express a contrast you would not expect. obwohl starts a subordinate clause, so the verb goes to the end. trotzdem is an adverb that links two main clauses: it takes position 1 and the verb follows directly.':
    'هر دو تضادی غیرمنتظره را بیان می‌کنند. obwohl جملهٔ پیرو شروع می‌کند، پس فعل به انتها می‌رود. trotzdem قیدی است که دو جملهٔ اصلی را به هم وصل می‌کند: جایگاه اول را می‌گیرد و فعل بلافاصله بعدش می‌آید.',
  'wegen, trotz, während': 'wegen, trotz, während',
  'These prepositions take the genitive: des/eines + noun with -s or -es for masculine and neuter, der/einer for feminine and plural. In everyday speech you often hear the dative, but in writing use the genitive.':
    'این حرف‌های اضافه Genitiv می‌گیرند: des/eines + اسم با -s یا -es برای مذکر و خنثی، و der/einer برای مؤنث و جمع. در گفتار روزمره اغلب Dativ شنیده می‌شود، ولی در نوشتار از Genitiv استفاده کنید.',
  'Infinitive with zu': 'مصدر با zu',
  'After many verbs and expressions (versuchen, vergessen, anfangen, Lust haben, es ist wichtig) the second verb is an infinitive with zu at the end of the clause. With separable verbs zu goes between prefix and verb. statt … zu and ohne … zu work the same way.':
    'بعد از بسیاری از فعل‌ها و عبارت‌ها (versuchen, vergessen, anfangen, Lust haben, es ist wichtig) فعل دوم مصدر همراه zu در انتهای جمله است. با فعل‌های جداشدنی، zu بین پیشوند و فعل می‌آید. statt … zu و ohne … zu هم به همین شکل کار می‌کنند.',
  'Two-part conjunctions': 'حرف‌های ربط دوبخشی',
  'Some conjunctions come in pairs: nicht nur … sondern auch (not only … but also), sowohl … als auch (both … and), entweder … oder (either … or), weder … noch (neither … nor), zwar … aber (admittedly … but).':
    'بعضی حرف‌های ربط جفتی می‌آیند: nicht nur … sondern auch (نه‌تنها … بلکه …)، sowohl … als auch (هم … هم …)، entweder … oder (یا … یا …)، weder … noch (نه … نه …)، zwar … aber (درست است که … ولی …).',
  'Adjectives as nouns': 'صفت در نقش اسم',
  'An adjective can become a noun for a person: it is written with a capital letter but keeps its adjective ending, which depends on the article and the case, just like before a noun.':
    'صفت می‌تواند برای یک شخص اسم شود: با حرف بزرگ نوشته می‌شود ولی پایان صفتی‌اش را نگه می‌دارد که مثل پیش از اسم به حرف تعریف و حالت بستگی دارد.',
  'Futur I': 'Futur I (آیندهٔ ساده)',
  'werden (conjugated, position 2) + infinitive at the end. It is used for plans, promises and predictions; for simple plans Germans usually prefer the present tense with a time word.':
    'werden (صرف‌شده، جایگاه دوم) + مصدر در انتها. برای برنامه، قول و پیش‌بینی به کار می‌رود؛ برای برنامه‌های ساده آلمانی‌زبان‌ها معمولاً زمان حال را با یک قید زمان ترجیح می‌دهند.',
  'Konjunktiv II of the past': 'Konjunktiv II گذشته',
  'For unreal situations and regrets in the past: hätte or wäre + participle at the end. Use wäre with verbs that form the Perfekt with sein. With a modal verb: hätte + infinitive + modal infinitive.':
    'برای موقعیت‌های غیرواقعی و پشیمانی دربارهٔ گذشته: hätte یا wäre + اسم مفعول در انتها. wäre را با فعل‌هایی به کار ببرید که Perfekt‌شان با sein ساخته می‌شود. با فعل وجهی: hätte + مصدر + مصدر وجهی.',
  'andernfalls, folglich, hingegen': 'andernfalls, folglich, hingegen',
  'These adverbs link two main clauses and take position 1, so the verb follows directly: andernfalls (otherwise), folglich / somit (consequently), dennoch (nevertheless), hingegen (whereas). außer wenn and es sei denn introduce an exception.':
    'این قیدها دو جملهٔ اصلی را وصل می‌کنند و جایگاه اول را می‌گیرند، پس فعل بلافاصله می‌آید: andernfalls (وگرنه)، folglich / somit (در نتیجه)، dennoch (با این حال)، hingegen (در مقابل). außer wenn و es sei denn استثنا را معرفی می‌کنند.',
  'Subjective modal verbs': 'فعل‌های وجهی ذهنی',
  'Modal verbs can also report or guess. sollen = people say, wollen = he/she claims, müssen = I am sure, dürfte = probably, könnte = perhaps. For the past the infinitive Perfekt follows: gewesen sein, gemacht haben.':
    'فعل‌های وجهی می‌توانند گزارش یا حدس هم باشند. sollen = می‌گویند، wollen = او ادعا می‌کند، müssen = مطمئنم، dürfte = احتمالاً، könnte = شاید. برای گذشته مصدر Perfekt می‌آید: gewesen sein, gemacht haben.',
  'wenngleich, es sei denn': 'wenngleich, es sei denn',
  'obgleich / obschon / wenngleich work like obwohl (verb at the end). Restrictions: es sei denn (unless, verb in position 2), außer wenn and nur dass (verb at the end). so sehr … auch means no matter how much.':
    'obgleich / obschon / wenngleich مثل obwohl کار می‌کنند (فعل در انتها). محدودیت‌ها: es sei denn (مگر اینکه، فعل در جایگاه دوم)، außer wenn و nur dass (فعل در انتها). so sehr … auch یعنی هر قدر هم که … باشد.',
  'The many jobs of es': 'کارکردهای گوناگون es',
  'es can be required (Es regnet. Es geht um … Es gibt …), a pointer to a clause that follows (Ich bereue es, dass …), or an optional filler in position 1 (Es kamen viele Gäste). The filler disappears when another element takes position 1.':
    'es می‌تواند اجباری باشد (Es regnet. Es geht um … Es gibt …)، به جمله‌ای که بعد می‌آید اشاره کند (Ich bereue es, dass …) یا پرکنندهٔ اختیاری جایگاه اول باشد (Es kamen viele Gäste). وقتی عنصر دیگری جایگاه اول را بگیرد، پرکننده حذف می‌شود.',
  'Graduating adjectives': 'درجه‌بندی صفت‌ها',
  'Adverbs set the strength of an adjective: ziemlich, recht, ganz < sehr, äußerst, höchst, überaus < zu (too much). They stand right before the adjective and are never declined; only the adjective takes the ending.':
    'قیدها شدت صفت را تعیین می‌کنند: ziemlich, recht, ganz < sehr, äußerst, höchst, überaus < zu (بیش از حد). درست پیش از صفت می‌آیند و هرگز صرف نمی‌شوند؛ فقط صفت پایان می‌گیرد.',
  'so … dass and zu … als dass': 'so … dass و zu … als dass',
  'so … dass reports a real result. zu … als dass + Konjunktiv II says the result is impossible (too … to). sodass introduces a plain result. The clause after dass / sodass / als dass has the verb at the end.':
    'so … dass نتیجهٔ واقعی را بیان می‌کند. zu … als dass + Konjunktiv II می‌گوید نتیجه ناممکن است (آنقدر … که نشود). sodass نتیجهٔ ساده را معرفی می‌کند. در جملهٔ بعد از dass / sodass / als dass فعل در انتهاست.',
  'Participles before nouns': 'اسم فاعل و مفعول پیش از اسم',
  'Partizip I (infinitive + d) is active and happening now: die steigenden Preise. Partizip II is completed or passive: die gestiegenen Preise, das gelöste Problem. zu + Partizip I means must be done: die zu zahlende Rechnung. All take adjective endings.':
    'Partizip I (مصدر + d) معلوم است و در حال رخ دادن: die steigenden Preise. Partizip II کامل‌شده یا مجهول است: die gestiegenen Preise, das gelöste Problem. zu + Partizip I یعنی باید انجام شود: die zu zahlende Rechnung. همه پایان صفت می‌گیرند.',
  'Separable or inseparable?': 'جداشدنی یا ناجدا؟',
  'Stressed prefixes (an-, auf-, aus-, ein-, mit-, vor-) split off: Er gibt auf. Unstressed prefixes (be-, ent-, er-, ver-, zer-, miss-) never split and the participle has no ge-: verzichtet. über-, um-, unter-, durch- can be both and change the meaning.':
    'پیشوندهای تکیه‌دار (an-, auf-, aus-, ein-, mit-, vor-) جدا می‌شوند: Er gibt auf. پیشوندهای بدون تکیه (be-, ent-, er-, ver-, zer-, miss-) هرگز جدا نمی‌شوند و اسم مفعول ge- ندارد: verzichtet. über-, um-, unter-, durch- هر دو حالت را دارند و معنی را عوض می‌کنند.',
  'Nominal style': 'سبک اسمی',
  'Formal and written German packs a clause into a noun phrase: Weil es regnet → wegen des Regens; Als er ankam → bei seiner Ankunft; Indem man liest → durch Lesen. Nouns in -ung, -heit, -keit, -ion do the work, and the preposition shows the logic.':
    'آلمانی رسمی و نوشتاری یک جمله را در گروه اسمی فشرده می‌کند: Weil es regnet ← wegen des Regens؛ Als er ankam ← bei seiner Ankunft؛ Indem man liest ← durch Lesen. اسم‌های -ung, -heit, -keit, -ion کار اصلی را می‌کنند و حرف اضافه منطق را نشان می‌دهد.',
  'sein … zu and sich lassen': 'sein … zu و sich lassen',
  'Formal German often replaces a modal verb: sein + zu + infinitive (must / can be done), sich lassen + infinitive (can be done), haben + zu + infinitive (must do). These structures often express the passive with a modal verb.':
    'آلمانی رسمی اغلب فعل وجهی را جایگزین می‌کند: sein + zu + مصدر (باید / می‌شود انجام شود)، sich lassen + مصدر (می‌شود انجام داد)، haben + zu + مصدر (باید انجام داد). این ساختارها اغلب مجهولِ همراه فعل وجهی را بیان می‌کنند.',
  'Nouns with fixed prepositions': 'اسم‌های دارای حرف اضافهٔ ثابت',
  'Many nouns take a fixed preposition that has to be learnt with the noun and its case: die Angst vor + Dat., die Hoffnung auf + Akk., das Interesse an + Dat., der Streit um + Akk. In questions the preposition joins wo(r)-: Worauf hoffst du?':
    'بسیاری از اسم‌ها حرف اضافه‌ای ثابت دارند که باید همراه اسم و حالتش یاد گرفته شود: die Angst vor + Dat., die Hoffnung auf + Akk., das Interesse an + Dat., der Streit um + Akk. در پرسش، حرف اضافه به wo(r)- می‌پیوندد: Worauf hoffst du؟',
  'Comparing with als and wie': 'مقایسه با als و wie',
  'Equal: so / genauso … wie. Unequal: comparative + als. Both can introduce a whole clause with the verb at the end, often in the Plusquamperfekt: schöner, als ich gedacht hatte. anders als and ganz anders, als … compare unlike things; je nachdem, ob … says it depends.':
    'برابری: so / genauso … wie. نابرابری: صفت تفضیلی + als. هر دو می‌توانند یک جملهٔ کامل با فعل در انتها شروع کنند، اغلب در Plusquamperfekt: schöner, als ich gedacht hatte. anders als و ganz anders, als … چیزهای نامشابه را مقایسه می‌کنند؛ je nachdem, ob … می‌گوید بستگی دارد.',
  'sollen and wollen: reporting claims': 'sollen و wollen: گزارش ادعاها',
  'sollen = “it is said that” (you heard it from others), wollen = “claims that” (the subject says it of themselves). For things in the past use the infinitive Perfekt: haben / sein at the end after the participle.':
    'sollen = «گفته می‌شود که» (از دیگران شنیده‌اید)، wollen = «ادعا می‌کند که» (فاعل خودش را چنین توصیف می‌کند). برای گذشته از مصدر Perfekt استفاده کنید: haben / sein در انتها بعد از اسم مفعول.',
  'Expressing consequences': 'بیان نتیجه',
  'sodass / so … dass start a clause with the verb at the end. In a new main clause folglich, infolgedessen, somit and daher are followed by the verb. zu … , als dass + Konjunktiv II means “too … to”: Es ist zu spät, als dass wir noch helfen könnten.':
    'sodass / so … dass جمله‌ای با فعل در انتها شروع می‌کنند. در جملهٔ اصلی جدید، بعد از folglich, infolgedessen, somit و daher فعل می‌آید. zu … , als dass + Konjunktiv II یعنی «آنقدر … که نشود»: Es ist zu spät, als dass wir noch helfen könnten.',
  'irgend-, manche, sämtliche': 'irgend-, manche, sämtliche',
  'irgend- makes a word indefinite: irgendwer, irgendetwas, irgendwo, irgendein. For quantities use einige, manche, mehrere, etliche, sämtliche (all) or jeglich-; after them adjectives take plural endings: manche junge Leute, einige gute Ideen.':
    'irgend- واژه را نامعین می‌کند: irgendwer, irgendetwas, irgendwo, irgendein. برای مقدار از einige, manche, mehrere, etliche, sämtliche (همه) یا jeglich- استفاده کنید؛ بعد از آنها صفت‌ها پایان جمع می‌گیرند: manche junge Leute, einige gute Ideen.',
  'How? By what means?': 'چطور؟ با چه وسیله‌ای؟',
  'indem (by …ing) and dadurch, dass give the means in a clause with the verb at the end. Short forms: durch + accusative, mithilfe von + dative, mittels + genitive. ohne … zu / ohne dass name what is missing.':
    'indem (با …) و dadurch, dass وسیله را در جمله‌ای با فعل در انتها بیان می‌کنند. شکل‌های کوتاه: durch + Akkusativ، mithilfe von + Dativ، mittels + Genitiv. ohne … zu / ohne dass چیزی را که نیست نام می‌برند.',
  'The extended participle': 'صفت فعلی گسترده',
  'Before a noun a participle can carry extra information: article + information + participle with adjective ending + noun. Partizip I (-d) = at the same time (die lachenden Kinder), Partizip II = finished or passive (das in Köln gegründete Unternehmen). Check by turning it into a relative clause.':
    'پیش از اسم، یک صفت فعلی می‌تواند اطلاعات اضافه حمل کند: حرف تعریف + اطلاعات + صفت فعلی با پایان صفت + اسم. Partizip I (-d) = هم‌زمان (die lachenden Kinder)، Partizip II = کامل‌شده یا مجهول (das in Köln gegründete Unternehmen). با تبدیل به جملهٔ موصولی بررسی کنید.',
  'Expressing contrast': 'بیان تضاد',
  'während and wohingegen start a clause with the verb at the end. dagegen, hingegen, jedoch and demgegenüber begin a main clause, so the verb follows them directly. im Gegensatz zu takes the dative; einerseits … andererseits weighs two sides.':
    'während و wohingegen جمله‌ای با فعل در انتها شروع می‌کنند. dagegen, hingegen, jedoch و demgegenüber جملهٔ اصلی را آغاز می‌کنند، پس فعل بلافاصله بعدشان می‌آید. im Gegensatz zu Dativ می‌گیرد؛ einerseits … andererseits دو طرف را می‌سنجد.',
  'Despite that: concessive connectors': 'با وجود آن: رابط‌های تقابلی',
  'obwohl, obgleich, wenngleich and auch wenn start clauses with the verb at the end. dennoch and trotzdem open a main clause: verb second. zwar … aber / jedoch concede a point before the counter-argument. trotz and ungeachtet take the genitive.':
    'obwohl, obgleich, wenngleich و auch wenn جمله‌هایی با فعل در انتها شروع می‌کنند. dennoch و trotzdem جملهٔ اصلی را باز می‌کنند: فعل دوم است. zwar … aber / jedoch پیش از استدلال مقابل یک نکته را می‌پذیرند. trotz و ungeachtet Genitiv می‌گیرند.',
  'Perfekt with a double infinitive': 'Perfekt با دو مصدر',
  'With modal verbs and with hören, sehen, lassen + infinitive the Perfekt uses the infinitive instead of the participle: Ich habe ihn kommen hören. In a subordinate clause haben stands before the two infinitives: …, weil ich ihn habe kommen hören.':
    'با فعل‌های وجهی و با hören, sehen, lassen + مصدر، Perfekt به‌جای اسم مفعول از مصدر استفاده می‌کند: Ich habe ihn kommen hören. در جملهٔ پیرو haben پیش از دو مصدر می‌آید: …, weil ich ihn habe kommen hören.',
  'Adjectives with fixed prepositions': 'صفت‌های دارای حرف اضافهٔ ثابت',
  'Many adjectives need a fixed preposition and case: stolz auf + Akk., zufrieden mit + Dat., abhängig von + Dat., verantwortlich für + Akk., interessiert an + Dat., bereit zu + Dat. Questions use wo(r)-: Worauf bist du stolz?':
    'بسیاری از صفت‌ها حرف اضافه و حالت ثابتی لازم دارند: stolz auf + Akk., zufrieden mit + Dat., abhängig von + Dat., verantwortlich für + Akk., interessiert an + Dat., bereit zu + Dat. در پرسش از wo(r)- استفاده می‌شود: Worauf bist du stolz؟',
  'Assumptions with modal verbs': 'حدس با فعل‌های وجهی',
  'Present: muss (sure), dürfte (probably), könnte (maybe) + infinitive. Past: modal + infinitive Perfekt: Er muss es vergessen haben. kann nicht … sein means it is impossible. Add wohl or vielleicht for a weaker guess.':
    'حال: muss (مطمئن)، dürfte (احتمالاً)، könnte (شاید) + مصدر. گذشته: فعل وجهی + مصدر Perfekt: Er muss es vergessen haben. kann nicht … sein یعنی ناممکن است. برای حدس ضعیف‌تر wohl یا vielleicht اضافه کنید.',
  'je … desto / umso': 'je … desto / umso',
  'je + comparative starts a subordinate clause (verb at the end). desto or umso + comparative starts the main clause, and its verb comes right after the comparative word group.':
    'je + صفت تفضیلی جملهٔ پیرو شروع می‌کند (فعل در انتها). desto یا umso + صفت تفضیلی جملهٔ اصلی را شروع می‌کند و فعلش بلافاصله بعد از گروه تفضیلی می‌آید.',
  'als ob + Konjunktiv II': 'als ob + Konjunktiv II',
  'als ob (as if) compares with something that is not true. It starts a subordinate clause with the verb at the end, usually in the Konjunktiv II (wäre, hätte, würde + infinitive, or hätte / wäre + participle for the past).':
    'als ob (انگار که) با چیزی غیرواقعی مقایسه می‌کند. جمله‌ای پیرو با فعل در انتها شروع می‌کند، معمولاً در Konjunktiv II (wäre, hätte, würde + مصدر، یا برای گذشته hätte / wäre + اسم مفعول).',
  'Participles as adjectives': 'اسم فاعل و مفعول در نقش صفت',
  'Partizip I (infinitive + d: lachend) describes something happening at the same time: das lachende Kind. Partizip II (gekocht, repariert) describes something finished or passive: das reparierte Handy. Before a noun both take normal adjective endings.':
    'Partizip I (مصدر + d: lachend) چیزی را توصیف می‌کند که هم‌زمان رخ می‌دهد: das lachende Kind. Partizip II (gekocht, repariert) چیزی کامل‌شده یا مجهول را توصیف می‌کند: das reparierte Handy. پیش از اسم هر دو پایان‌های معمول صفت را می‌گیرند.',
  'doch, ja, mal, denn, eigentlich': 'doch, ja, mal, denn, eigentlich',
  'Modal particles add a tone, not facts. denn makes questions friendlier, mal and doch soften requests, ja marks something both speakers know, doch also shows surprise or protest, eigentlich (actually) changes the topic or limits a statement. They come after the verb and are not stressed.':
    'ادات وجهی لحن اضافه می‌کنند نه واقعیت. denn پرسش را دوستانه‌تر می‌کند، mal و doch درخواست را نرم‌تر می‌کنند، ja چیزی را نشان می‌دهد که هر دو طرف می‌دانند، doch تعجب یا اعتراض را هم نشان می‌دهد، eigentlich (در واقع) موضوع را عوض یا جمله را محدود می‌کند. بعد از فعل می‌آیند و تکیه ندارند.',
  'indem, ohne dass, statt dass': 'indem, ohne dass, statt dass',
  'indem (by …ing) says how something is done. ohne dass / ohne … zu (without …ing) says what does not happen, statt dass / statt … zu (instead of) names the alternative. All start a clause with the verb at the end; use zu when both parts have the same subject.':
    'indem (با …) می‌گوید کاری چطور انجام می‌شود. ohne dass / ohne … zu (بدون اینکه …) می‌گوید چه چیزی اتفاق نمی‌افتد و statt dass / statt … zu (به‌جای اینکه …) جایگزین را نام می‌برد. همه جمله‌ای با فعل در انتها شروع می‌کنند؛ وقتی هر دو بخش فاعل یکسان دارند از zu استفاده کنید.',
  'Passive in the past': 'مجهول در گذشته',
  'Präteritum passive: wurde + participle (Die Mauer wurde 1961 gebaut.). Perfekt passive: ist + participle + worden – worden, not geworden. The doer is added with von + dative, a cause with durch + accusative.':
    'مجهول Präteritum: wurde + اسم مفعول (Die Mauer wurde 1961 gebaut.). مجهول Perfekt: ist + اسم مفعول + worden – worden نه geworden. کننده با von + Dativ و علت با durch + Akkusativ افزوده می‌شود.',
  'Relative clauses with wo and was': 'جمله‌های موصولی با wo و was',
  'wo refers to a place (die Stadt, wo …) and can replace in dem / in der. was refers to alles, nichts, etwas, vieles, das (pronoun), to a superlative used as a noun (das Beste, was …) or to a whole clause. The verb goes to the end.':
    'wo به مکان اشاره می‌کند (die Stadt, wo …) و می‌تواند جای in dem / in der بیاید. was به alles, nichts, etwas, vieles, das (ضمیر)، صفت عالی در نقش اسم (das Beste, was …) یا یک جملهٔ کامل اشاره می‌کند. فعل به انتها می‌رود.',
  'Where does nicht go?': 'nicht کجا می‌آید؟',
  'To negate the whole sentence, nicht goes as far to the end as possible, but before the second verb part, before most adverbs of manner and place, and before prepositional objects. To negate one word, nicht stands right before it (often with sondern).':
    'برای منفی کردن کل جمله، nicht تا جای ممکن به انتها می‌رود، ولی پیش از بخش دوم فعل، پیش از بیشتر قیدهای حالت و مکان و پیش از مفعول‌های حرف‌اضافه‌دار می‌آید. برای منفی کردن یک واژه، nicht درست پیش از آن می‌آید (اغلب با sondern).',
  'sodass and so … dass': 'sodass و so … dass',
  'sodass and so … dass give a consequence (so that, with the result that). Both start a subordinate clause with the verb at the end. With so … dass, so stands before an adjective in the main clause.':
    'sodass و so … dass نتیجه را بیان می‌کنند (به‌طوری‌که). هر دو جمله‌ای پیرو با فعل در انتها شروع می‌کنند. در so … dass، واژهٔ so در جملهٔ اصلی پیش از صفت می‌آید.',
  'Nouns and adjectives with prepositions': 'اسم‌ها و صفت‌های دارای حرف اضافه',
  'Many nouns and adjectives need a fixed preposition, and it decides the case: die Angst vor + dative, das Interesse an + dative, der Wunsch nach + dative, stolz auf + accusative. Learn the preposition with the word. Before a clause use da(r)-: Ich bin stolz darauf, dass …':
    'بسیاری از اسم‌ها و صفت‌ها حرف اضافه‌ای ثابت لازم دارند که حالت را تعیین می‌کند: die Angst vor + Dativ، das Interesse an + Dativ، der Wunsch nach + Dativ، stolz auf + Akkusativ. حرف اضافه را با واژه یاد بگیرید. پیش از جمله از da(r)- استفاده کنید: Ich bin stolz darauf, dass …',
  'Order in the Mittelfeld': 'ترتیب در Mittelfeld (بخش میانی جمله)',
  'Between the verb in position 2 and the final verb part, adverbials usually go time – reason – manner – place. Pronouns come before nouns; two pronouns: accusative before dative (Er schenkt ihn ihr); two nouns: dative before accusative.':
    'بین فعل جایگاه دوم و بخش پایانی فعل، قیدها معمولاً به ترتیب زمان – دلیل – حالت – مکان می‌آیند. ضمیرها پیش از اسم‌ها می‌آیند؛ دو ضمیر: Akkusativ پیش از Dativ (Er schenkt ihn ihr)؛ دو اسم: Dativ پیش از Akkusativ.',
  'Reported speech: Konjunktiv I': 'گفتار غیرمستقیم: Konjunktiv I',
  'Reports and news repeat what somebody else said with Konjunktiv I: stem + -e, -est, -e, -en, -et, -en (sein: er sei). If the form looks like the present (sie haben, wir kommen), use Konjunktiv II instead (sie hätten, sie kämen). In speaking the indicative is common.':
    'گزارش‌ها و اخبار آنچه را دیگری گفته با Konjunktiv I نقل می‌کنند: ریشه + -e, -est, -e, -en, -et, -en (sein: er sei). اگر شکل مثل زمان حال باشد (sie haben, wir kommen)، به‌جایش Konjunktiv II به کار ببرید (sie hätten, sie kämen). در گفتار اخباری رایج است.',
  'Giving reasons: aufgrund, dank, da': 'بیان دلیل: aufgrund, dank, da',
  'Besides weil and wegen: da starts a subordinate clause (often at the beginning); aufgrund, infolge and angesichts take the genitive; dank names a positive reason; aus and vor + noun without an article give emotional reasons (aus Angst, vor Müdigkeit). deshalb and daher start a main clause.':
    'علاوه بر weil و wegen: da جملهٔ پیرو شروع می‌کند (اغلب در آغاز)؛ aufgrund, infolge و angesichts Genitiv می‌گیرند؛ dank دلیل مثبت را نام می‌برد؛ aus و vor + اسم بدون حرف تعریف دلیل‌های احساسی می‌آورند (aus Angst, vor Müdigkeit). deshalb و daher جملهٔ اصلی شروع می‌کنند.',
  'Making assumptions': 'حدس زدن',
  'To say what is probably true, use Futur I for the present (Er wird zu Hause sein) and Futur II for the past: werden + participle + haben/sein (Er wird den Zug verpasst haben). wohl, sicher and vermutlich often join in. müssen and dürfte also express a strong assumption.':
    'برای گفتن چیزی که احتمالاً درست است، برای حال از Futur I (Er wird zu Hause sein) و برای گذشته از Futur II استفاده کنید: werden + اسم مفعول + haben/sein (Er wird den Zug verpasst haben). wohl, sicher و vermutlich اغلب همراه می‌شوند. müssen و dürfte هم حدس قوی را بیان می‌کنند.',
  'es and dass-clauses': 'es و جمله‌های dass',
  'es can point ahead to a dass-clause or infinitive clause: Ich finde es schade, dass du gehst. If the clause comes first, es disappears: Dass du gehst, finde ich schade. With a verb + preposition use darauf, darüber …: Ich warte darauf, dass … With the same subject use an infinitive with zu.':
    'es می‌تواند به جملهٔ dass یا جملهٔ مصدری که می‌آید اشاره کند: Ich finde es schade, dass du gehst. اگر آن جمله اول بیاید، es حذف می‌شود: Dass du gehst, finde ich schade. با فعل + حرف اضافه از darauf, darüber … استفاده کنید: Ich warte darauf, dass … با فاعل یکسان از مصدر با zu استفاده کنید.',
  'Zustandspassiv: sein + participle': 'Zustandspassiv: sein + اسم مفعول',
  'werden + participle describes a process (Die Tür wird geschlossen), sein + participle describes the result (Die Tür ist geschlossen). The agent is rarely named; if so, von names a person and durch a cause or means.':
    'werden + اسم مفعول فرایند را توصیف می‌کند (Die Tür wird geschlossen)، sein + اسم مفعول نتیجه را (Die Tür ist geschlossen). کننده به‌ندرت نام برده می‌شود؛ در آن صورت von برای شخص و durch برای علت یا وسیله به کار می‌رود.',
  'solange, sobald, ehe, seitdem': 'solange, sobald, ehe, seitdem',
  'solange = for as long as, sobald = as soon as, ehe = bevor (before), seitdem = since then, sooft = whenever. All start a subordinate clause, so the conjugated verb goes to the end. If the clause comes first, the main clause continues with the verb in position 1.':
    'solange = تا زمانی که، sobald = به‌محض اینکه، ehe = bevor (پیش از اینکه)، seitdem = از آن زمان، sooft = هر بار که. همه جملهٔ پیرو شروع می‌کنند، پس فعل صرف‌شده به انتها می‌رود. اگر این جمله اول بیاید، جملهٔ اصلی با فعل در جایگاه اول ادامه می‌یابد.',
  'Noun-verb phrases': 'عبارت‌های اسم + فعل',
  'Formal German often replaces a single verb with a fixed noun + verb phrase: eine Entscheidung treffen (entscheiden), zur Verfügung stellen, in Anspruch nehmen, in Frage kommen. The noun carries the meaning, the verb is fixed. The verb is conjugated as usual and goes to the end in subordinate clauses.':
    'آلمانی رسمی اغلب یک فعل ساده را با عبارت ثابت اسم + فعل جایگزین می‌کند: eine Entscheidung treffen (entscheiden)، zur Verfügung stellen، in Anspruch nehmen، in Frage kommen. اسم معنی را حمل می‌کند و فعل ثابت است. فعل مثل همیشه صرف می‌شود و در جمله‌های پیرو به انتها می‌رود.',
  'wer / wen / wem … clauses': 'جمله‌های wer / wen / wem …',
  'wer, wen, wem start a clause about people in general (“whoever”). The case of wer/wen/wem is decided by the verb inside that clause; the main clause often continues with der, den or dem. Verb at the end of the wer-clause.':
    'wer, wen, wem جمله‌ای دربارهٔ افراد به‌طور کلی شروع می‌کنند («هرکس که»). حالت wer/wen/wem را فعلِ درون همان جمله تعیین می‌کند؛ جملهٔ اصلی اغلب با der, den یا dem ادامه می‌یابد. فعل در انتهای جملهٔ wer است.',
  'falls, sofern and clauses without wenn': 'falls, sofern و جمله‌های بدون wenn',
  'falls and sofern (provided that) are formal alternatives to wenn. You can also drop wenn and put the verb first: Hätte ich mehr Zeit, würde ich reisen. Without a clause: bei + dative (bei Regen). andernfalls and ansonsten (otherwise) start a main clause with the verb next.':
    'falls و sofern (مشروط بر اینکه) جایگزین‌های رسمی wenn هستند. می‌توانید wenn را حذف کنید و فعل را اول بیاورید: Hätte ich mehr Zeit, würde ich reisen. بدون جمله: bei + Dativ (bei Regen). andernfalls و ansonsten (وگرنه) جملهٔ اصلی شروع می‌کنند و فعل بعدشان می‌آید.',
  'Reference words that link sentences': 'واژه‌های ارجاعی برای پیوند جمله‌ها',
  'da(r)- + preposition (dadurch, dafür, damit, darüber, dabei) points back to something just mentioned. It must match the preposition of the verb: sich ärgern über → darüber. Use it to link sentences without repeating words.':
    'da(r)- + حرف اضافه (dadurch, dafür, damit, darüber, dabei) به چیزی که همین الان گفته شد برمی‌گردد. باید با حرف اضافهٔ فعل جور باشد: sich ärgern über ← darüber. از آن برای پیوند جمله‌ها بدون تکرار واژه‌ها استفاده کنید.',
  'Passive alternatives': 'جایگزین‌های مجهول',
  'Instead of werden + participle you can use sich lassen + infinitive (can be done), sein + zu + infinitive (can or must be done), adjectives in -bar (erklärbar) or man. The meaning is often “possible” or “necessary”, not just a plain passive.':
    'به‌جای werden + اسم مفعول می‌توانید از sich lassen + مصدر (می‌شود انجام داد)، sein + zu + مصدر (می‌شود یا باید انجام شود)، صفت‌های -bar (erklärbar) یا man استفاده کنید. معنی اغلب «ممکن» یا «لازم» است نه مجهول ساده.',
  'auch wenn, selbst wenn, zwar … aber': 'auch wenn, selbst wenn, zwar … aber',
  'auch wenn (even if) and selbst wenn (even if, a less likely case) start a subordinate clause with the verb at the end. zwar … aber/jedoch concedes in the first clause and contrasts in the second. dennoch and allerdings are adverbs with the verb next.':
    'auch wenn (حتی اگر) و selbst wenn (حتی اگر، حالت بعیدتر) جملهٔ پیرو با فعل در انتها شروع می‌کنند. zwar … aber/jedoch در جملهٔ اول می‌پذیرد و در جملهٔ دوم تضاد می‌آورد. dennoch و allerdings قیدهایی هستند که فعل بعدشان می‌آید.',
  'Contrasts: während, dagegen, hingegen': 'تضاد: während, dagegen, hingegen',
  'To contrast two facts, während (whereas) starts a subordinate clause. dagegen, hingegen and jedoch are adverbs: they take position 1, or come after the verb, and the verb stays in position 2. aber and doch stand in position 0.':
    'برای تضاد بین دو واقعیت، während (در حالی که) جملهٔ پیرو شروع می‌کند. dagegen, hingegen و jedoch قیدند: جایگاه اول را می‌گیرند یا بعد از فعل می‌آیند و فعل در جایگاه دوم می‌ماند. aber و doch در جایگاه صفر قرار می‌گیرند.',
  'Nominalisation: verbs and adjectives as nouns': 'اسمی‌سازی: فعل و صفت در نقش اسم',
  'Formal texts turn verbs and adjectives into nouns: -ung (entscheiden → die Entscheidung), no suffix (steigen → der Anstieg), infinitive (lesen → das Lesen), -keit/-heit (möglich → die Möglichkeit). The subject becomes a genitive or a von-phrase: die Entscheidung des Chefs.':
    'متن‌های رسمی فعل و صفت را به اسم تبدیل می‌کنند: -ung (entscheiden ← die Entscheidung)، بدون پسوند (steigen ← der Anstieg)، مصدر (lesen ← das Lesen)، -keit/-heit (möglich ← die Möglichkeit). فاعل به Genitiv یا گروه von تبدیل می‌شود: die Entscheidung des Chefs.',
  'Passive substitutes': 'جانشین‌های مجهول',
  'Instead of werden + participle, German uses: sein + zu + infinitive (Das ist zu beweisen = kann bewiesen werden), -bar / -lich adjectives (lösbar), sich lassen + infinitive (Das lässt sich lösen), bekommen + participle (Er bekam das Geld überwiesen) and the gerundive (die zu lösende Aufgabe).':
    'به‌جای werden + اسم مفعول، آلمانی از اینها استفاده می‌کند: sein + zu + مصدر (Das ist zu beweisen = kann bewiesen werden)، صفت‌های -bar / -lich (lösbar)، sich lassen + مصدر (Das lässt sich lösen)، bekommen + اسم مفعول (Er bekam das Geld überwiesen) و gerundiv (die zu lösende Aufgabe).',
  'Participles and participial clauses': 'اسم فاعل/مفعول و عبارت‌های وصفی',
  'Present participle (-d) = ongoing, past participle = finished or passive: die steigenden Preise, das gelöste Problem. An extended attribute puts everything between article and noun: die von der Bank gewährte Hilfe. A participial phrase can replace a clause: Am Ziel angekommen, ruhte er sich aus.':
    'اسم فاعل (-d) = در جریان، اسم مفعول = کامل‌شده یا مجهول: die steigenden Preise, das gelöste Problem. صفت گسترده همه چیز را بین حرف تعریف و اسم می‌گذارد: die von der Bank gewährte Hilfe. عبارت وصفی می‌تواند جای یک جمله بنشیند: Am Ziel angekommen, ruhte er sich aus.',
  'aufgrund, infolge, anhand …': 'aufgrund, infolge, anhand …',
  'Formal German uses prepositions with the genitive: aufgrund, infolge, angesichts, anlässlich, bezüglich, hinsichtlich, mithilfe, anhand, zugunsten, seitens, innerhalb, außerhalb, oberhalb, unterhalb. After them the noun is genitive: des/der + noun (-(e)s for masculine and neuter).':
    'آلمانی رسمی حرف‌های اضافهٔ دارای Genitiv به کار می‌برد: aufgrund, infolge, angesichts, anlässlich, bezüglich, hinsichtlich, mithilfe, anhand, zugunsten, seitens, innerhalb, außerhalb, oberhalb, unterhalb. بعد از آنها اسم Genitiv است: des/der + اسم (-(e)s برای مذکر و خنثی).',
  'Advanced connectors': 'رابط‌های پیشرفته',
  'Adverbs like allerdings, vielmehr, folglich, andernfalls, infolgedessen, mittlerweile take position 1 and the verb follows. Conjunctions like sofern, falls, wenngleich, indem, sodass, ohne dass, dadurch, dass send the verb to the end of their clause.':
    'قیدهایی مثل allerdings, vielmehr, folglich, andernfalls, infolgedessen, mittlerweile جایگاه اول را می‌گیرند و فعل بعدشان می‌آید. حرف‌های ربطی مثل sofern, falls, wenngleich, indem, sodass, ohne dass, dadurch, dass فعل را به انتهای جمله‌شان می‌فرستند.',
  'Adjectives with prepositions': 'صفت‌های دارای حرف اضافه',
  'Many adjectives and participles need a fixed preposition and a case, just like verbs: stolz auf (+ Akk.), abhängig von (+ Dat.), angewiesen auf (+ Akk.), bereit zu (+ Dat.), überzeugt von (+ Dat.). Learn them with the case; with a clause use da(r)- + preposition: Ich bin stolz darauf, dass …':
    'بسیاری از صفت‌ها و اسم‌های فعلی مثل فعل‌ها حرف اضافه و حالت ثابتی لازم دارند: stolz auf (+ Akk.)، abhängig von (+ Dat.)، angewiesen auf (+ Akk.)، bereit zu (+ Dat.)، überzeugt von (+ Dat.). آنها را با حالت یاد بگیرید؛ با جمله از da(r)- + حرف اضافه استفاده کنید: Ich bin stolz darauf, dass …',
  'Infinitive in the past': 'مصدر گذشته',
  'To say that an action in the infinitive clause happened earlier, use the Partizip II + haben or sein + zu at the end: ohne gefragt zu haben, (an)statt gekommen zu sein, Er behauptet, das Buch gelesen zu haben.':
    'برای گفتن اینکه کار جملهٔ مصدری پیش‌تر اتفاق افتاده، Partizip II + haben یا sein + zu را در انتها به کار ببرید: ohne gefragt zu haben, (an)statt gekommen zu sein, Er behauptet, das Buch gelesen zu haben.',
  'Modality verbs with zu': 'فعل‌های شبه‌وجهی با zu',
  'Some verbs behave like modal verbs but take an infinitive with zu: scheinen zu (seem), drohen zu (threaten), pflegen zu (usually do), vermögen zu (be able), haben zu / sein zu (must / can be). The past is formed with the infinitive in the past: Er scheint gegangen zu sein.':
    'بعضی فعل‌ها مثل فعل‌های وجهی رفتار می‌کنند ولی مصدر با zu می‌گیرند: scheinen zu (به نظر رسیدن)، drohen zu (تهدید کردن)، pflegen zu (معمولاً انجام دادن)، vermögen zu (توانستن)، haben zu / sein zu (باید / می‌شود). گذشته با مصدر گذشته ساخته می‌شود: Er scheint gegangen zu sein.',
  'Conditions without wenn': 'شرط بدون wenn',
  'A condition can be expressed by moving the verb to position 1: Sollte es Probleme geben, … (if there should be) · Hätte ich Zeit, würde ich helfen. · Wäre er pünktlich gewesen, … Other links: es sei denn, (dass) (unless), vorausgesetzt, (dass) (provided that), selbst wenn (even if).':
    'شرط را می‌توان با آوردن فعل در جایگاه اول بیان کرد: Sollte es Probleme geben, … (اگر مشکلی پیش بیاید) · Hätte ich Zeit, würde ich helfen. · Wäre er pünktlich gewesen, … رابط‌های دیگر: es sei denn, (dass) (مگر اینکه)، vorausgesetzt, (dass) (مشروط بر اینکه)، selbst wenn (حتی اگر).',
  'Describing numbers and graphs': 'توصیف عددها و نمودارها',
  'Shares: die Hälfte, ein Drittel, jeder Vierte. Approximation: rund, knapp, etwa, über. Change: steigen / sinken um (the difference) or auf (the new value), von … auf …; sich verdoppeln. Comparison: im Vergleich zu (+ Dat.), doppelt so hoch wie.':
    'سهم‌ها: die Hälfte, ein Drittel, jeder Vierte. تقریب: rund, knapp, etwa, über. تغییر: steigen / sinken um (مقدار تفاوت) یا auf (مقدار جدید)، von … auf …؛ sich verdoppeln. مقایسه: im Vergleich zu (+ Dat.)، doppelt so hoch wie.',
  'Suffixes and prefixes': 'پسوندها و پیشوندها',
  '-bar = can be …ed (lösbar), -los = without (hilflos), -reich / -voll = rich in (erfolgreich), -sam / -haft = having the quality (aufmerksam, fehlerhaft), -mäßig = according to (regelmäßig). Nouns: -keit/-heit/-ung/-schaft/-nis (all feminine except -nis, which is often neuter).':
    '-bar = قابل … شدن (lösbar)، -los = بدون (hilflos)، -reich / -voll = غنی از (erfolgreich)، -sam / -haft = دارای ویژگی (aufmerksam, fehlerhaft)، -mäßig = مطابق با (regelmäßig). اسم‌ها: -keit/-heit/-ung/-schaft/-nis (همه مؤنث به‌جز -nis که اغلب خنثی است).',
  'Noun-verb combinations': 'ترکیب‌های اسم + فعل',
  'Fixed pairs of a noun and a verb carry the meaning of a single verb in formal writing: Kritik üben (kritisieren), in Betracht ziehen (erwägen). The verb is often only a carrier and the noun cannot be swapped or changed freely, so learn them as a block. Passive meaning: zur Verfügung stehen.':
    'جفت‌های ثابت اسم + فعل در نوشتار رسمی معنی یک فعل ساده را می‌رسانند: Kritik üben (kritisieren), in Betracht ziehen (erwägen). فعل اغلب فقط حامل است و اسم را نمی‌توان آزادانه عوض کرد، پس آنها را یک‌جا یاد بگیرید. معنی مجهول: zur Verfügung stehen.',
  'Contrast and cause clauses': 'جمله‌های تضاد و علت',
  'während / wohingegen = whereas (contrast), (an)statt dass = instead of, zumal = especially as (an added reason), dadurch, dass = because of the fact that. All are subordinating: the finite verb goes to the end. nämlich cannot start a sentence; it gives a reason in a main clause.':
    'während / wohingegen = در حالی که (تضاد)، (an)statt dass = به‌جای اینکه، zumal = به‌ویژه که (دلیل اضافی)، dadurch, dass = به‌دلیل اینکه. همه وابسته‌اند: فعل صرف‌شده به انتها می‌رود. nämlich نمی‌تواند جمله را شروع کند؛ در جملهٔ اصلی دلیل می‌آورد.',
  'Formal result clauses': 'جمله‌های نتیجهٔ رسمی',
  'derart / dermaßen / so + adjective … dass stresses the degree and the result; the dass-clause ends with the verb. In a main clause, folglich, infolgedessen, somit, mithin and demnach draw a conclusion: they take position 1, the verb is second.':
    'derart / dermaßen / so + صفت … dass بر درجه و نتیجه تأکید می‌کند؛ جملهٔ dass با فعل تمام می‌شود. در جملهٔ اصلی folglich, infolgedessen, somit, mithin و demnach نتیجه‌گیری می‌کنند: جایگاه اول را می‌گیرند و فعل دوم است.',
  'Futur II': 'Futur II (آیندهٔ کامل)',
  'werden + participle + haben/sein at the end. It expresses that something will be finished by a future time (Bis 2040 werden wir …gelöst haben) or a guess about the past (Er wird es vergessen haben = he has probably forgotten it).':
    'werden + اسم مفعول + haben/sein در انتها. بیان می‌کند که چیزی تا زمانی در آینده تمام خواهد شد (Bis 2040 werden wir …gelöst haben) یا حدسی دربارهٔ گذشته است (Er wird es vergessen haben = احتمالاً فراموش کرده است).',
  'Konjunktiv I (reported speech)': 'Konjunktiv I (گفتار غیرمستقیم)',
  'Reported speech uses Konjunktiv I: stem + -e, -est, -e, -en, -et, -en (er habe, sie komme, sei for sein). If it looks like the indicative (ich/wir/sie: haben), use Konjunktiv II instead (sie hätten). Past events: sei/habe + participle. Typical in news reports.':
    'گفتار غیرمستقیم از Konjunktiv I استفاده می‌کند: ریشه + -e, -est, -e, -en, -et, -en (er habe, sie komme، برای sein: sei). اگر شبیه اخباری باشد (ich/wir/sie: haben)، به‌جایش Konjunktiv II به کار ببرید (sie hätten). رویدادهای گذشته: sei/habe + اسم مفعول. در گزارش‌های خبری معمول است.',
  'Unreal comparisons and hindsight': 'مقایسهٔ غیرواقعی و نگاه به گذشته',
  'als ob / als wenn + Konjunktiv II (verb at the end), or als + verb in position 2: Er tut, als ob er schliefe / als schliefe er. Unreal conditions can drop wenn: Hätte ich das gewusst, wäre ich gekommen. Criticism after the fact: hätte + infinitive + modal infinitive (Du hättest anrufen müssen).':
    'als ob / als wenn + Konjunktiv II (فعل در انتها) یا als + فعل در جایگاه دوم: Er tut, als ob er schliefe / als schliefe er. شرط‌های غیرواقعی می‌توانند wenn را حذف کنند: Hätte ich das gewusst, wäre ich gekommen. انتقاد بعد از واقعه: hätte + مصدر + مصدر وجهی (Du hättest anrufen müssen).',
  'Linking sentences': 'پیوند جمله‌ها',
  'Pronominal adverbs (dabei, dadurch, dafür, daraufhin) and connectors (zudem, außerdem, hingegen, demgegenüber, ferner) tie sentences together without repeating nouns. Most take position 1 and the verb follows directly. da(r)- + preposition refers to the whole sentence before.':
    'قیدهای ضمیری (dabei, dadurch, dafür, daraufhin) و رابط‌ها (zudem, außerdem, hingegen, demgegenüber, ferner) جمله‌ها را بدون تکرار اسم‌ها به هم گره می‌زنند. بیشترشان جایگاه اول را می‌گیرند و فعل بلافاصله می‌آید. da(r)- + حرف اضافه به کل جملهٔ پیشین اشاره می‌کند.',
  'Concession in writing': 'تقابل در نوشتار',
  'wenngleich, obgleich, wenn auch = although (verb at the end). allerdings, freilich, indes = however (main clause, verb after it). so … auch + adjective = however … (So klug er auch ist, …). Use them to admit a point before you weigh it.':
    'wenngleich, obgleich, wenn auch = اگرچه (فعل در انتها). allerdings, freilich, indes = با این حال (جملهٔ اصلی، فعل بعدش). so … auch + صفت = هر قدر هم … (So klug er auch ist, …). از آنها استفاده کنید تا پیش از سنجیدن، نکته‌ای را بپذیرید.',
  'Partizip I (infinitive + d) is active and simultaneous: die strahlende Farbe = die Farbe, die strahlt. Partizip II usually has a passive, completed meaning: das gemalte Bild = das Bild, das gemalt wurde. Both take adjective endings and can be extended by details placed before them.':
    'Partizip I (مصدر + d) معلوم و هم‌زمان است: die strahlende Farbe = die Farbe, die strahlt. Partizip II معمولاً معنی مجهول و کامل‌شده دارد: das gemalte Bild = das Bild, das gemalt wurde. هر دو پایان صفت می‌گیرند و می‌توان جزئیات را پیش از آنها گسترش داد.',
  'Modal verbs that judge or report': 'فعل‌های وجهی برای قضاوت یا گزارش',
  'With an infinitive (or a perfect infinitive: gelesen haben) modal verbs report or assess: er soll = it is said that he; er will = he claims; er muss = surely; er dürfte / könnte = probably / perhaps; er kann nicht = surely not. Past reference: modal + participle + haben / sein.':
    'با مصدر (یا مصدر کامل: gelesen haben) فعل‌های وجهی گزارش یا ارزیابی می‌کنند: er soll = می‌گویند که او؛ er will = او ادعا می‌کند؛ er muss = حتماً؛ er dürfte / könnte = احتمالاً / شاید؛ er kann nicht = قطعاً نه. برای گذشته: فعل وجهی + اسم مفعول + haben / sein.',
  'Passive in every tense': 'مجهول در همهٔ زمان‌ها',
  'Vorgangspassiv = werden + participle (the process): wurde gebaut, ist gebaut worden (worden, not geworden), wird gebaut werden. Zustandspassiv = sein + participle (the resulting state): Das Tor ist geöffnet. With a modal verb: Das muss geprüft werden.':
    'Vorgangspassiv = werden + اسم مفعول (فرایند): wurde gebaut, ist gebaut worden (worden نه geworden)، wird gebaut werden. Zustandspassiv = sein + اسم مفعول (وضعیت حاصل): Das Tor ist geöffnet. با فعل وجهی: Das muss geprüft werden.',
  'zu + Partizip I': 'zu + Partizip I',
  'zu + Partizip I before a noun means "that can or must be …-ed": die zu erwartende Entscheidung = die Entscheidung, die erwartet werden muss. With a separable verb zu sits inside: das abzuschließende Verfahren. In predicates the same idea is sein + zu + infinitive: Der Antrag ist zu prüfen.':
    'zu + Partizip I پیش از اسم یعنی «چیزی که می‌شود یا باید … شود»: die zu erwartende Entscheidung = die Entscheidung, die erwartet werden muss. با فعل جداشدنی zu درون واژه می‌آید: das abzuschließende Verfahren. در گزاره همین مفهوم با sein + zu + مصدر بیان می‌شود: Der Antrag ist zu prüfen.',
  'Formal genitive prepositions': 'حرف‌های اضافهٔ رسمی با Genitiv',
  'Written and official German uses many prepositions with the genitive: angesichts (in view of), infolge (as a result of), aufgrund (because of), hinsichtlich (regarding), seitens (on the part of), zwecks (for the purpose of), mittels (by means of), zugunsten (in favour of), anstelle (instead of).':
    'آلمانی نوشتاری و اداری حرف‌های اضافهٔ زیادی با Genitiv دارد: angesichts (با توجه به)، infolge (در نتیجهٔ)، aufgrund (به‌دلیل)، hinsichtlich (دربارهٔ)، seitens (از سوی)، zwecks (به‌منظور)، mittels (به‌وسیلهٔ)، zugunsten (به‌نفع)، anstelle (به‌جای).',
  'über-, unter-, um-, durch-, hinter- and wider- can be separable (stressed prefix, literal meaning) or inseparable (stressed stem, figurative meaning, no ge- in the participle). Compare: Er setzt uns über (ferries us across) with Er übersetzt den Text (translates).':
    'über-, unter-, um-, durch-, hinter- و wider- می‌توانند جداشدنی (پیشوند تکیه‌دار، معنی تحت‌اللفظی) یا ناجدا (ریشه تکیه‌دار، معنی مجازی، بدون ge- در اسم مفعول) باشند. مقایسه کنید: Er setzt uns über (ما را آن‌طرف می‌برد) با Er übersetzt den Text (ترجمه می‌کند).',
  'Ways to avoid the passive': 'راه‌های پرهیز از مجهول',
  'Instead of werden + participle you can use man (Man löst das Problem), sich lassen + infinitive (Das lässt sich lösen = can be solved), sein + zu + infinitive (Das ist zu lösen), an adjective in -bar or -lich (lösbar, verständlich) or bekommen + participle (Er bekommt das Buch geschenkt).':
    'به‌جای werden + اسم مفعول می‌توانید از man (Man löst das Problem)، sich lassen + مصدر (Das lässt sich lösen = قابل حل است)، sein + zu + مصدر (Das ist zu lösen)، صفتی با -bar یا -lich (lösbar, verständlich) یا bekommen + اسم مفعول (Er bekommt das Buch geschenkt) استفاده کنید.',
  'Modal particles and adverbs': 'ادات وجهی و قیدها',
  'Particles colour a sentence without changing what it says: doch (contrary to expectation), ja (as you know), eben / halt (it cannot be changed), wohl (probably), eigentlich (actually), schon (admittedly), immerhin (at least). They are unstressed, never stand first and cannot be negated.':
    'ادات بدون تغییر محتوا به جمله رنگ می‌دهند: doch (برخلاف انتظار)، ja (همان‌طور که می‌دانید)، eben / halt (قابل تغییر نیست)، wohl (احتمالاً)، eigentlich (در واقع)، schon (درست است که)، immerhin (دست‌کم). تکیه ندارند، هرگز اول جمله نمی‌آیند و منفی نمی‌شوند.',
  'Formal texts replace clauses by prepositional phrases: weil → wegen / aufgrund + genitive, obwohl → trotz + genitive, indem → durch + accusative, wenn → bei + dative, nachdem → nach + dative, ohne zu → ohne + noun. The verb becomes a noun (verzögern → die Verzögerung).':
    'متن‌های رسمی جمله‌ها را با گروه‌های حرف‌اضافه‌ای جایگزین می‌کنند: weil ← wegen / aufgrund + Genitiv، obwohl ← trotz + Genitiv، indem ← durch + Akkusativ، wenn ← bei + Dativ، nachdem ← nach + Dativ، ohne zu ← ohne + اسم. فعل به اسم تبدیل می‌شود (verzögern ← die Verzögerung).',
};

export default lessons;
