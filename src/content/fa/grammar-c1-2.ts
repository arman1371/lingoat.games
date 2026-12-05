import type { Dict } from './translate';

/** Persian text of the C1.2 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gc12: Dict = {
  // Adjectives with prepositions
  irhx1p8: 'صفت‌ها با حرف اضافه',
  // Many adjectives and participles need a fixed preposition and a case, just like verbs: stolz auf (+ Akk.), abhä
  fktpzzl:
    'بسیاری از صفت‌ها و اسم‌مفعول‌ها (Partizip) مانند فعل‌ها به یک حرف اضافهٔ ثابت و یک حالت دستوری نیاز دارند: stolz auf (+ Akk.)، abhängig von (+ Dat.)، angewiesen auf (+ Akk.)، bereit zu (+ Dat.)، überzeugt von (+ Dat.). آن‌ها را همراه با حالت دستوری یاد بگیرید؛ با جمله از da(r)- + حرف اضافه استفاده کنید: Ich bin stolz darauf, dass …',
  // What it is
  t4z3zq2: 'این مبحث چیست',
  // Just as verbs have fixed prepositions (warten **auf**, denken **an**), many adjectives and participles do too.
  h23vzpz:
    'همان‌طور که فعل‌ها حرف اضافهٔ ثابت دارند (warten **auf**، denken **an**)، بسیاری از صفت‌ها و اسم‌مفعول‌ها هم دارند. حرف اضافه جزئی از صفت است و آزادانه انتخاب نمی‌شود، و **حالت دستوری** اسمی را که پس از آن می‌آید **تعیین می‌کند**.',
  // She is proud of her work. (auf + Akk.)
  '192s43h': 'او به کارش افتخار می‌کند. (auf + Akk.)',
  // He is convinced of the plan. (von + Dat.)
  n57f4ha: 'او از این طرح مطمئن است. (von + Dat.)',
  // We depend on your help. (auf + Akk.)
  '1zakwdl': 'ما به کمک شما وابسته‌ایم. (auf + Akk.)',
  // Adjectives and participles with a fixed preposition and case.
  huuh4xq: 'صفت‌ها و اسم‌مفعول‌ها با حرف اضافهٔ ثابت و حالت دستوری.',
  // The preposition and the case do not change, but the **meaning** can depend on it: **enttäuscht von** (a person
  dpl9ca5:
    'حرف اضافه و حالت دستوری تغییر نمی‌کنند، اما **معنی** می‌تواند به آن‌ها بستگی داشته باشد: هم **enttäuscht von** (یک شخص یا نتیجه) و هم **enttäuscht über** (یک واقعیت) به کار می‌روند. یک فرهنگ لغت خوب الگو را کنار صفت نشان می‌دهد.',
  // With a dass-clause or zu-infinitive
  '4juayqj': 'با جملهٔ dass یا مصدر با zu',
  // When the complement is a whole clause, **da(r)- + preposition** points to it, just as with verbs: **darauf, da
  '51jrd7p':
    'وقتی متمم یک جملهٔ کامل است، **da(r)- + حرف اضافه** به آن اشاره می‌کند، درست مثل فعل‌ها: **darauf, davon, dafür, daran, darüber, damit, dazu**. پیش از مصدر با zu، این عنصر در بعضی صفت‌ها (bereit، fähig) می‌تواند حذف شود.',
  // For a **question**, use wo(r)- for things and the preposition + wen / wem for people: **Worauf** ist sie stolz
  jig67gi:
    'برای **پرسش**، برای چیزها از wo(r)- و برای افراد از حرف اضافه + wen / wem استفاده کنید: **Worauf** ist sie stolz؟ – **Auf wen** ist sie stolz؟',
  // Linking sentences by meaning and by word order
  ui8imai: 'پیوند جمله‌ها از نظر معنا و ترتیب کلمات',
  // Adverbs like allerdings, vielmehr, folglich, andernfalls, infolgedessen, mittlerweile take position 1 and the
  vst1nrw:
    'قیدهایی مانند allerdings، vielmehr، folglich، andernfalls، infolgedessen، mittlerweile در جایگاه ۱ می‌آیند و فعل بعد از آن‌ها قرار می‌گیرد. حرف‌های ربطی مانند sofern، falls، wenngleich، indem، sodass، ohne dass، dadurch، dass فعل را به انتهای جملهٔ خود می‌برند.',
  // Check the type first
  '09r3fmr': 'اول نوع را بررسی کنید',
  // For every connector you need to know **which kind it is**, because that decides where the verb goes. At C1 you
  gv5fxj5:
    'برای هر حرف ربط باید بدانید **از کدام نوع است**، چون جایگاه فعل را همین تعیین می‌کند. در سطح C1 با تعداد بسیار بیشتری از آن‌ها روبه‌رو می‌شوید، اما سه نوع همان‌هایی هستند که قبلاً دیده‌اید.',
  // The three types.
  '8xodnyx': 'سه نوع.',
  // Adverbs (verb in position 2) and conjunctions (verb at the end).
  obh1a6c: 'قیدها (فعل در جایگاه ۲) و حرف‌های ربط (فعل در انتها).',
  // Details that matter
  g9p8qx1: 'نکته‌های مهم',
  // The plan is risky. Nevertheless it is worth it.
  '9hfsfeq': 'این طرح پرخطر است. با این حال ارزشش را دارد.',
  // She has a lot of experience, especially as she has worked abroad.
  n7f0x73: 'او تجربهٔ زیادی دارد، به‌ویژه چون در خارج از کشور کار کرده است.',
  // He left the room without anyone noticing.
  izv161a: 'او اتاق را ترک کرد بی‌آنکه کسی متوجه شود.',
  // A condition can be expressed by moving the verb to position 1: Sollte es Probleme geben, … (if there should be
  '3hzcujr':
    'شرط را می‌توان با بردن فعل به جایگاه ۱ بیان کرد: Sollte es Probleme geben, … (اگر مشکلی پیش بیاید) · Hätte ich Zeit, würde ich helfen. · Wäre er pünktlich gewesen, … پیوندهای دیگر: es sei denn, (dass) (مگر اینکه)، vorausgesetzt, (dass) (به شرط اینکه)، selbst wenn (حتی اگر)',
  // Real and unreal conditions
  vcjf0fx: 'شرط‌های واقعی و غیرواقعی',
  // A conditional sentence names a condition and its consequence. Three types are usual.
  djua3ms: 'جملهٔ شرطی یک شرط و نتیجهٔ آن را بیان می‌کند. سه نوع رایج است.',
  // The three types of conditions.
  d1ssfls: 'سه نوع شرط.',
  // The verb in position 1
  vxf1h8n: 'فعل در جایگاه ۱',
  // Instead of **wenn** the finite verb can open the clause, and the clause then has no conjunction. The main clau
  b5nhrnb:
    'به‌جای **wenn** فعل صرف‌شده می‌تواند جمله را آغاز کند و در این صورت جمله حرف ربط ندارد. جملهٔ اصلی اغلب با **dann** یا **so** شروع می‌شود. این ساختار در نوشتار و گفتار رسمی رایج است.',
  // **Sollte** + infinitive says that the condition is unlikely but possible, and it is polite in letters. It can
  v2h3fi2:
    '**Sollte** + مصدر می‌گوید که شرط بعید ولی ممکن است، و در نامه‌ها مؤدبانه است. می‌توان آن را با نتیجهٔ واقعی به کار برد: Sollte es regnen, **bleiben wir zu Hause**.',
  // Other ways to express conditions
  '33m3m0b': 'راه‌های دیگر بیان شرط',
  // Infinitive in the past
  '5yza8t2': 'مصدر در گذشته',
  // To say that the action in the infinitive clause happened earlier, use Partizip II + haben or sein + zu: ohne g
  '45gx1ol':
    'برای بیان اینکه کار در جملهٔ مصدری زودتر رخ داده است، Partizip II + haben یا sein + zu را به کار ببرید: ohne gefragt zu haben, (an)statt gekommen zu sein, Er behauptet, das Buch gelesen zu haben.',
  // The form
  h50fong: 'ساختار',
  // The **infinitive perfect** is the Partizip II of the verb + **zu** + **haben** or **sein** (the same helper as
  xrqc6lc:
    '**مصدر کامل** (Infinitiv Perfekt) از Partizip II فعل + **zu** + **haben** یا **sein** ساخته می‌شود (همان فعل کمکی Perfekt). فعل کمکی آخرین کلمهٔ گروه مصدری است.',
  // Infinitive present and infinitive perfect.
  rgmvgih: 'مصدر حال و مصدر کامل.',
  // When to use it
  pl8r9dd: 'کاربرد',
  // It shows that the action of the infinitive happened **before** the action of the main verb. The subject of the
  w80igfv:
    'نشان می‌دهد کار مصدر **پیش از** کار فعل اصلی رخ داده است. فاعل مصدر همان فاعل فعل اصلی است.',
  // He claims to have read the book.
  enm49tq: 'او ادعا می‌کند که کتاب را خوانده است.',
  // She left without having said goodbye.
  te9dn1j: 'او بدون خداحافظی رفت.',
  // I am glad to have met you.
  vxlqytg: 'خوشحالم که با شما آشنا شدم.',
  // Instead of having come, he called.
  p9fjmek: 'به‌جای آمدن، تلفن زد.',
  // At the same time or later
  ze1r0sc: 'همزمان یا بعد',
  // Earlier than the main verb
  n849plq: 'زودتر از فعل اصلی',
  // Where it appears
  tg08haf: 'کجا ظاهر می‌شود',
  // If the subjects are different, use a **dass-clause** instead: Ich bin froh, **dass du gekommen bist**.
  '4pjbqlg':
    'اگر فاعل‌ها متفاوت باشند، به‌جای آن از **جملهٔ dass** استفاده کنید: Ich bin froh, **dass du gekommen bist**.',
  // Modality verbs with zu
  '0e4twjl': 'فعل‌های شبه‌وجهی با zu',
  // Some verbs behave like modal verbs but take an infinitive with zu: scheinen zu (seem), drohen zu (threaten), p
  vm74ptx:
    'بعضی فعل‌ها مانند فعل‌های وجهی رفتار می‌کنند اما مصدر با zu می‌گیرند: scheinen zu (به نظر رسیدن)، drohen zu (تهدید کردن / در معرض خطر بودن)، pflegen zu (معمولاً انجام دادن)، vermögen zu (توانستن)، haben zu / sein zu (باید / می‌توان). گذشته با مصدر در گذشته ساخته می‌شود: Er scheint gegangen zu sein.',
  // Between a main verb and a modal verb
  l9tpmct: 'بین فعل اصلی و فعل وجهی',
  // A real modal verb (können, müssen) takes an infinitive **without zu**. A small group of verbs takes the infini
  g4brtec:
    'فعل وجهی واقعی (können، müssen) مصدر **بدون zu** می‌گیرد. گروه کوچکی از فعل‌ها مصدر **با zu** می‌گیرند اما معنای شبه‌وجهی دارند: نمی‌گویند چه اتفاقی می‌افتد، بلکه می‌گویند چگونه، با چه احتمالی یا هر چند وقت یک بار. این فعل‌ها در آلمانی رسمی و نوشتاری رایج‌اند.',
  // Talking about the past
  g7pm9ff: 'سخن گفتن دربارهٔ گذشته',
  // The modality verb stays in the present tense, and the **infinitive perfect** (Partizip II + haben / sein + zu)
  uuzhiy5:
    'فعل شبه‌وجهی در زمان حال می‌ماند و **مصدر کامل** (Partizip II + haben / sein + zu) رویداد زودتر را نشان می‌دهد. جمله آن‌گاه به چیزی اشاره می‌کند که پیش‌تر اتفاق افتاده است.',
  // He seems to have left.
  sx1d9tr: 'به نظر می‌رسد او رفته است.',
  // She seems to have understood the task.
  ewcdqyr: 'به نظر می‌رسد او تکلیف را فهمیده است.',
  // The building threatened to collapse.
  v08dzg6: 'ساختمان در آستانهٔ فروریختن بود.',
  // scheinen and brauchen
  '3upmmdx': 'scheinen و brauchen',
  // Participles and participial clauses
  dlspxza: 'صفت فاعلی، صفت مفعولی و جمله‌واره‌های اسم‌مفعولی',
  // Present participle (-d) = ongoing, past participle = finished or passive: die steigenden Preise, das gelöste P
  t6jxg4z:
    'اسم‌فاعل (Partizip I با -d) = جاری و در حال انجام، اسم‌مفعول (Partizip II) = تمام‌شده یا مجهول: die steigenden Preise، das gelöste Problem. صفت بسط‌یافته (erweitertes Attribut) هر چیزی را بین حرف تعریف و اسم قرار می‌دهد: die von der Bank gewährte Hilfe. یک گروه اسم‌مفعولی می‌تواند جای یک جمله را بگیرد: Am Ziel angekommen, ruhte er sich aus.',
  // The extended attribute
  dxupx7m: 'صفت بسط‌یافته (erweitertes Attribut)',
  // The participle before a noun can have its own complements: an agent, an object, an adverb. All of them stand *
  '9t45t4n':
    'اسم‌مفعولی که پیش از اسم می‌آید می‌تواند متمم‌های خودش را داشته باشد: عامل، مفعول، قید. همهٔ آن‌ها **بین حرف تعریف و اسم‌مفعول** قرار می‌گیرند. مثل یک جملهٔ موصولی است که در گروه اسمی فشرده شده و در متن‌های علمی، حقوقی و روزنامه‌نگاری رایج است.',
  // How to read it
  '3ehvi9b': 'چگونه بخوانیم',
  // Participial phrases instead of clauses
  sswik5u: 'گروه‌های اسم‌مفعولی به‌جای جمله',
  // A participle at the start of a sentence can replace an adverbial clause. The **subject of the phrase is the su
  n9dlmef:
    'اسم‌مفعول در ابتدای جمله می‌تواند جملهٔ قیدی را جایگزین کند. **فاعل این گروه همان فاعل جملهٔ اصلی است** و گروه با ویرگول جدا می‌شود. Partizip I یعنی «همزمان»؛ Partizip II یعنی «زودتر» یا «مجهول».',
  // Clause and participial phrase.
  '8shlsob': 'جمله و گروه اسم‌مفعولی.',
  // Inside the noun phrase
  '0lw8p5g': 'درون گروه اسمی',
  // Replaces a clause, with a comma
  datnawz: 'جملهٔ دیگری را جایگزین می‌کند، با ویرگول',
  // Saying the passive without werden
  xaqozed: 'بیان مجهول بدون werden',
  // Instead of werden + participle, German uses: sein + zu + infinitive (Das ist zu beweisen = kann bewiesen werde
  otve5es:
    'به‌جای werden + اسم‌مفعول، آلمانی از این‌ها استفاده می‌کند: sein + zu + مصدر (Das ist zu beweisen = kann bewiesen werden)، صفت‌های -bar / -lich (lösbar)، sich lassen + مصدر (Das lässt sich lösen)، bekommen + اسم‌مفعول (Er bekam das Geld überwiesen) و gerundiv (die zu lösende Aufgabe).',
  // The passive puts the **action** in the centre and leaves out who does it. German has many other ways to do the
  dok0o57:
    'مجهول **کنش** را در مرکز قرار می‌دهد و انجام‌دهنده را حذف می‌کند. آلمانی راه‌های بسیار دیگری هم برای همین کار دارد و نویسندهٔ خوب آن‌ها را انتخاب می‌کند تا **wird … gemacht** را تکرار نکند. چند تا از آن‌ها معنای وجهی هم اضافه می‌کنند («می‌توان»، «باید»).',
  // Passive and substitutes.
  yfvz0l7: 'مجهول و جایگزین‌های آن.',
  // The substitutes
  y2a948d: 'جایگزین‌ها',
  // The documents must be presented without delay.
  '1haav0p': 'مدارک باید بدون تأخیر ارائه شوند.',
  // The application can no longer be saved.
  '1nhofct': 'این درخواست دیگر قابل ذخیره نیست.',
  // The bill is being sent to her.
  '70npcr7': 'صورت‌حساب برای او فرستاده می‌شود.',
  // When to choose which
  zf142kp: 'کدام را چه وقت انتخاب کنیم',
  // Describing numbers and graphs
  khntajv: 'توصیف اعداد و نمودارها',
  // Shares, changes and comparisons
  js1r2ao: 'سهم‌ها، تغییرها و مقایسه‌ها',
  // Shares: die Hälfte, ein Drittel, jeder Vierte. Approximation: rund, knapp, etwa, über. Change: steigen / sinke
  ivrkaxp:
    'سهم: die Hälfte، ein Drittel، jeder Vierte. تقریب: rund، knapp، etwa، über. تغییر: steigen / sinken um (اختلاف) یا auf (مقدار جدید)، von … auf …؛ sich verdoppeln. مقایسه: im Vergleich zu (+ Dat.)، doppelt so hoch wie.',
  // Shares and proportions
  '0xszjpp': 'سهم‌ها و نسبت‌ها',
  // Fractions are formed from the ordinal number + **-el**: drit**t**-el → **Drittel**, vier**t**-el → **Viertel**
  dazafbo:
    'کسرها از عدد ترتیبی + **-el** ساخته می‌شوند: drit**t**-el ← **Drittel**، vier**t**-el ← **Viertel**، fünf**t**-el ← **Fünftel**. برای «نصف» از **die Hälfte** استفاده کنید. کسرها خنثی‌اند و صرف نمی‌شوند: **ein Drittel der Betriebe**. با اعداد ترتیبی، **jeder Zweite / Dritte / Vierte** یعنی «یک نفر از هر دو / سه / چهار نفر».',
  // Ways to state a share.
  lqbzlqp: 'راه‌های بیان یک سهم.',
  // Words that soften a number.
  tiiu3fx: 'کلماتی که عدد را نرم‌تر می‌کنند.',
  // For rising and falling, the preposition says whether you give the **difference** or the **new value**: **um**
  usa6yob:
    'برای افزایش و کاهش، حرف اضافه مشخص می‌کند که **اختلاف** را می‌گویید یا **مقدار جدید** را: **um** = چقدر، **auf** = به چه مقداری، **von … auf** = از … به …',
  // Verbs and nouns of change.
  euh83on: 'فعل‌ها و اسم‌های تغییر.',
  // The share rose from 5% to 12%.
  '69a9l9z': 'سهم از ۵ درصد به ۱۲ درصد افزایش یافت.',
  // The number grew by 20%.
  xfwz2zj: 'عدد ۲۰ درصد رشد کرد.',
  // The costs have doubled.
  u8psfj2: 'هزینه‌ها دو برابر شده‌اند.',
  // A fall to 8% is expected.
  hg4wsss: 'انتظار می‌رود به ۸ درصد کاهش یابد.',
  // Phrases for comparisons.
  '1h6qo3s': 'عبارت‌هایی برای مقایسه.',
  // To introduce a graph: **Die Grafik zeigt …, Aus der Tabelle geht hervor, dass …, Laut der Statistik …**
  etokeo3:
    'برای معرفی یک نمودار: **Die Grafik zeigt …, Aus der Tabelle geht hervor, dass …, Laut der Statistik …**',
  // Prepositions of formal and written German
  '2b7mstk': 'حرف‌های اضافهٔ آلمانی رسمی و نوشتاری',
  // Formal German uses prepositions with the genitive: aufgrund, infolge, angesichts, anlässlich, bezüglich, hinsi
  xq1w3pf:
    'آلمانی رسمی از حرف‌های اضافه‌ای با حالت اضافه (Genitiv) استفاده می‌کند: aufgrund، infolge، angesichts، anlässlich، bezüglich، hinsichtlich، mithilfe، anhand، zugunsten، seitens، innerhalb، außerhalb، oberhalb، unterhalb. پس از آن‌ها اسم در Genitiv است: des/der + اسم (-(e)s برای مذکر و خنثی).',
  // What they are
  qj605o2: 'چه هستند',
  // Many prepositions that replace whole clauses in formal writing take the **genitive**. They are common in news,
  '2m8ve4i':
    'بسیاری از حرف‌های اضافه که در نوشتار رسمی جای جمله‌های کامل را می‌گیرند، **Genitiv** می‌خواهند. در اخبار، نامه‌های اداری، گزارش‌ها و متن‌های علمی رایج‌اند و در گفتار روزمره کم به کار می‌روند؛ در آنجا مردم به‌جای آن‌ها حرف ربط یا حرف اضافه‌ای ساده‌تر می‌گویند.',
  // The genitive
  q88498h: 'حالت اضافه (Genitiv)',
  // After these prepositions the noun is in the **genitive**: **des / eines** + masculine or neuter noun + **-(e)s
  i0tl2nd:
    'پس از این حرف‌های اضافه اسم در **Genitiv** است: **des / eines** + اسم مذکر یا خنثی + **-(e)s**؛ **der / einer** + اسم مؤنث؛ **der** + جمع. بدون حرف تعریف، اسم‌های مذکر و خنثی باز هم **-s** می‌گیرند و صفت به **-en** ختم می‌شود.',
  // The genitive after a preposition.
  kh7d5rv: 'Genitiv پس از حرف اضافه.',
  // If the noun stands without an article or other word that shows the genitive, speakers often use **von + dative
  '7dufzc0':
    'اگر اسم بدون حرف تعریف یا کلمهٔ دیگری که Genitiv را نشان دهد بیاید، گویندگان اغلب به‌جای آن از **von + Dativ** استفاده می‌کنند: **anhand von Daten**، **aufgrund von Missverständnissen**، **innerhalb von zwei Wochen**.',
};

export default Gc12;
