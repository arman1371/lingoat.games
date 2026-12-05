import type { Dict } from './translate';

/** Persian text of the C2.1 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gc21: Dict = {
  // Suffixes and prefixes
  '5mothf6': 'پسوندها و پیشوندها',
  // How one word grows into a family: lösen, lösbar, die Lösung
  lzk69jm: 'چگونه یک واژه به خانواده‌ای از واژه‌ها تبدیل می‌شود: lösen, lösbar, die Lösung',
  // Suffixes turn a word into another word class (Erfolg → erfolgreich, offen → die Offenheit). Learning the commo
  jy8qzjb:
    'پسوندها یک واژه را به مقولهٔ دستوری دیگری تبدیل می‌کنند (Erfolg → erfolgreich, offen → die Offenheit). اگر پسوندهای رایج را بشناسید، می‌توانید معنی واژه‌های تازه را حدس بزنید و فوراً جنسیت (حرف تعریف) اسم را بدانید.',
  // What it is
  t4z3zq2: 'چیست؟',
  // German builds new words in two main ways. **Composition** joins whole words (Umwelt + Schutz → Umweltschutz).
  opgkzii:
    'زبان آلمانی واژهٔ تازه را عمدتاً به دو روش می‌سازد. **ترکیب** (Komposition) واژه‌های کامل را به هم می‌چسباند (Umwelt + Schutz → Umweltschutz). **اشتقاق** (Derivation) به یک واژهٔ پایه یک پایان (**پسوند**) یا یک آغاز (**پیشوند**) اضافه می‌کند. پسوند معمولاً **مقولهٔ دستوری** را عوض می‌کند: فعل به صفت (lösen → lösbar) یا به اسم (lösen → die Lösung) تبدیل می‌شود. چون پسوند مقولهٔ دستوری را تعیین می‌کند، دربارهٔ جنسیت اسم هم اطلاعات زیادی می‌دهد.',
  // to solve → solvable → solvability
  i37egzj: 'حل کردن → حل‌شدنی → قابلیت حل',
  // The common adjective suffixes at C2.
  ubjzyak: 'پسوندهای رایج صفت در سطح C2.',
  // **-bar** says that something *can* be done to it; the base is usually a transitive verb (abrufbar, tragbar) an
  '0ufza3k':
    '**-bar** می‌گوید کاری را *می‌توان* روی چیزی انجام داد؛ پایه معمولاً فعل متعدی است (abrufbar, tragbar) و بعضی فعل‌ها در این مسیر حرف اضافهٔ خود را از دست می‌دهند (verfügen über → verfügbar). **-mäßig** گاهی به یک صدای رابط نیاز دارد: alters**mäßig** (با -s-)، zahlen**mäßig** (با -en-). در معنی «از نظر / از حیث» (arbeitsmäßig überlastet) پسوندی منعطف و زایاست؛ در معنی «طبق / مطابق» در واژه‌هایی مانند regelmäßig ثابت شده است.',
  // Can it be done?
  cs0s212: 'آیا می‌توان آن را انجام داد؟',
  // Is something missing?
  '2l648ti': 'آیا چیزی کم است؟',
  // Is there a lot of it?
  zvuc1t3: 'آیا از آن زیاد هست؟',
  // Noun suffixes and their article
  nbd5z72: 'پسوندهای اسمی و حرف تعریف آن‌ها',
  // Noun suffixes and the gender they give.
  rnfys1j: 'پسوندهای اسمی و جنسیتی که به اسم می‌دهند.',
  // **-ung** forms the action or its result: die Erfindung (the inventing, or the invention). **-keit** follows lo
  iwftxot:
    '**-ung** عمل یا نتیجهٔ آن را می‌سازد: die Erfindung (اختراع کردن، یا خود اختراع). **-keit** بعد از صفت‌های بلندتر می‌آید، به‌ویژه آن‌هایی که از قبل به -ig، -lich، -sam یا -bar ختم می‌شوند (Möglichkeit, Aufmerksamkeit, Lösbarkeit)؛ **-heit** بعد از صفت‌های کوتاه یا دیگر صفت‌ها به کار می‌رود (Kindheit, Offenheit). جمع اسم‌های -nis، حرف s را دو برابر می‌کند: das Hindernis → die Hindernis**se**.',
  // Prefixes that change the meaning
  tl10fgn: 'پیشوندهایی که معنی را تغییر می‌دهند',
  // How to use word families
  i2r5ct8: 'چگونه از خانوادهٔ واژه‌ها استفاده کنیم',
  // Kritik üben instead of kritisieren
  pgscyax: 'Kritik üben به جای kritisieren',
  // In formal German many meanings are carried by a fixed pair of noun and verb: the noun holds the meaning, the v
  fkir369:
    'در آلمانی رسمی، بسیاری از معانی با یک جفت ثابت اسم و فعل بیان می‌شوند: اسم حامل معنی است و فعل بیشتر نقش حامل را دارد. هر جفت را یک‌جا با حرف اضافه و حرف تعریفش یاد بگیرید.',
  // A **noun-verb combination** (Nomen-Verb-Verbindung, also Funktionsverbgefüge) is a fixed phrase in which the n
  '1djoliz':
    '**ترکیب اسم-فعل** (Nomen-Verb-Verbindung، یا Funktionsverbgefüge) عبارتی ثابت است که در آن اسم حامل معنی است و فعل بیشتر معنی خود را از دست داده است. این دو با هم **یک گزاره** می‌سازند و اغلب همان معنی یک فعل ساده را دارند: **Kritik üben** = kritisieren، **in Betracht ziehen** = erwägen.',
  // We are taking this possibility into consideration.
  uaqypn4: 'ما این امکان را در نظر می‌گیریم.',
  // He sharply criticised the plan.
  ua4v742: 'او از این طرح به‌شدت انتقاد کرد.',
  // The firm makes rooms available to employees.
  ookbauc: 'شرکت اتاق‌هایی را در اختیار کارمندان می‌گذارد.',
  // Combinations used in formal writing, with the single verb of the same meaning.
  '0yq73u6': 'ترکیب‌هایی که در نوشتار رسمی به کار می‌روند، همراه با فعل ساده با همان معنی.',
  // How they behave
  '4uqxhwx': 'رفتار آن‌ها',
  // The law comes into force tomorrow.
  t8iv10d: 'قانون فردا لازم‌الاجرا می‌شود.',
  // The government puts the law into force.
  osomn00: 'دولت قانون را لازم‌الاجرا می‌کند.',
  // Short and direct
  '7buz07a': 'کوتاه و مستقیم',
  // Formal and precise
  fmratif: 'رسمی و دقیق',
  // These combinations belong to written, official and academic German. Too many of them make a text stiff, so use
  '7dyqk7p':
    'این ترکیب‌ها به آلمانیِ نوشتاری، اداری و علمی تعلق دارند. زیاده‌روی در آن‌ها متن را خشک می‌کند؛ پس اگر یک فعل ساده همان را می‌رساند، از آن استفاده کنید. ترکیب را وقتی نگه دارید که فعل ساده‌ای وجود ندارد یا می‌خواهید ظرافتی بیفزایید: zur Verzweiflung bringen معادل تک‌واژه‌ای ندارد.',
  // Contrast and cause clauses
  koe2jln: 'جمله‌های تقابل و علت',
  // wohingegen, während and indes introduce a contrast; zumal adds a further reason; nämlich gives a reason in a m
  i98zul5:
    'wohingegen، während و indes تقابل را بیان می‌کنند؛ zumal دلیلی دیگر می‌افزاید؛ nämlich در جملهٔ اصلی دلیل می‌آورد؛ dadurch dass علت را توضیح می‌دهد. چهار حرف ربط اول فعل را به انتهای جمله می‌فرستند؛ nämlich هرگز جمله را شروع نمی‌کند.',
  // Two ideas often need more than a plain **weil** or **aber**. German has precise connectors for a **contrast**
  hzhrtdc:
    'دو ایده اغلب به چیزی دقیق‌تر از **weil** یا **aber** ساده نیاز دارند. آلمانی برای **تقابل** میان دو واقعیت (در حالی که) و برای **دلیل اضافی** (به‌ویژه از آنجا که، مگر نه این است که) رابط‌های دقیقی دارد. با آن‌ها می‌توانید در جمله‌های بلندتر و بهتر پیوسته استدلال کنید.',
  // Contrast and cause connectors.
  pngp6c4: 'رابط‌های تقابل و علت.',
  // How each one works
  mp4jsrp: 'هر کدام چگونه کار می‌کند',
  // The reason
  c5rpl9y: 'دلیل',
  // derart / dermaßen … dass stresses a degree and its result (verb at the end). folglich, infolgedessen, somit, m
  yij03k7:
    'derart / dermaßen … dass بر درجه و نتیجهٔ آن تأکید می‌کند (فعل در انتها). folglich، infolgedessen، somit، mithin و demnach از جملهٔ قبل نتیجه می‌گیرند (فعل در جایگاه دوم).',
  // A result can be expressed inside one sentence or by linking two sentences. With **derart … dass** the first pa
  j36xo8v:
    'نتیجه را می‌توان درون یک جمله بیان کرد یا با پیوند دو جمله. با **derart … dass** بخش اول می‌گوید *چقدر*، و جملهٔ **dass** می‌گوید *چه پیش آمد*. با رابط‌هایی مانند **folglich**، جمله‌ای تازه **پیامد** جملهٔ قبل را بیان می‌کند.',
  // Degree and result: derart / dermaßen … dass
  '1x22pg1': 'درجه و نتیجه: derart / dermaßen … dass',
  // **derart** (in such a way) and **dermaßen** (to such a degree) stand in front of an adjective or verb and poin
  '0mgu3tp':
    '**derart** (به‌گونه‌ای) و **dermaßen** (تا آن حد) پیش از صفت یا فعل می‌آیند و به جملهٔ **dass** اشاره می‌کنند. در این جمله فعل در انتهاست. این‌ها از **so … dass** ساده‌ای که از B1.2 می‌شناسید قوی‌ترند.',
  // The network was so slow that the conference broke off.
  ddsgxug: 'شبکه چنان کند بود که کنفرانس قطع شد.',
  // Costs rose so much that the project failed.
  n36e0bg: 'هزینه‌ها چنان بالا رفتند که پروژه شکست خورد.',
  // The document is so damaged that it can hardly be read.
  f2z79v6: 'سند چنان آسیب دیده است که به‌سختی می‌توان آن را خواند.',
  // Connectors that draw a conclusion from the previous sentence.
  w2skzs2: 'رابط‌هایی که از جملهٔ قبل نتیجه می‌گیرند.',
  // These are adverbs, not conjunctions. They start the new sentence in position 1 (**Folglich lässt sich …**) or
  bwwbr2v:
    'این‌ها قید هستند، نه حرف ربط. جملهٔ تازه را در جایگاه ۱ آغاز می‌کنند (**Folglich lässt sich …**) یا در میانهٔ جمله بعد از فعل می‌آیند (**Die Daten fehlen; es lässt sich folglich nichts beweisen**). در هر دو حالت فعل **دوم** است. رسمی هستند و به گزارش و مقاله می‌خورند، نه به گفت‌وگوی روزمره.',
  // Degree and result
  w2yrio2: 'درجه و نتیجه',
  // It will have happened by then – or: he has probably forgotten
  amx7ney: 'تا آن زمان اتفاق افتاده است – یا: او احتمالاً فراموش کرده است',
  // Futur II = werden + Partizip II + haben / sein. It says that something will be finished by a time in the futur
  c5yly0g:
    'Futur II = werden + Partizip II + haben / sein. می‌گوید چیزی تا زمانی در آینده تمام شده است، یا حدسی دربارهٔ گذشته را بیان می‌کند (معمولاً با wohl).',
  // The **Futur II** (future perfect) combines the future auxiliary **werden** with the **Partizip II** and the in
  '0l1bjei':
    '**Futur II** (آیندهٔ کامل) فعل کمکی آینده **werden** را با **Partizip II** و مصدر **haben** یا **sein** ترکیب می‌کند. به آینده نگاه می‌کند و عملی را تمام‌شده می‌بیند. کاربرد دوم که در گفتار بسیار رایج است، **حدس دربارهٔ گذشته** است.',
  // Forms of the Futur II.
  '1ai65fq': 'شکل‌های Futur II.',
  // Use **haben** or **sein** as in the Perfekt: Ich habe geschrieben → ich werde geschrieben haben; er ist angeko
  '5r6gu0w':
    'مانند Perfekt از **haben** یا **sein** استفاده کنید: Ich habe geschrieben → ich werde geschrieben haben؛ er ist angekommen → er wird angekommen sein. در جملهٔ پیرو، **werde** صرف‌شده به آخر جمله می‌رود: …, wenn ich meinen Führerschein gemacht haben **werde**.',
  // In ten years a lot will have changed.
  p000vtd: 'ده سال دیگر خیلی چیزها عوض شده است.',
  // He has probably overslept.
  xb5nd9s: 'او احتمالاً خواب مانده است.',
  // What can he have been thinking? (rhetorical)
  fu707sa: 'او چه فکری کرده بوده؟ (پرسش بلاغی)',
  // What will happen?
  p6lw7ur: 'چه اتفاقی خواهد افتاد؟',
  // What will be done by then?
  jbf3kwf: 'تا آن زمان چه کاری انجام شده خواهد بود؟',
  // In everyday speech the **Perfekt** often replaces the Futur II for completion in the future: Nächstes Jahr um
  '987cvzn':
    'در گفتار روزمره، **Perfekt** اغلب برای بیان تکمیل در آینده جای Futur II را می‌گیرد: Nächstes Jahr um diese Zeit habe ich meinen Führerschein gemacht. Futur II در نوشتار و برای حدس زدن بیشتر به کار می‌رود.',
  // Konjunktiv I reports what someone said without taking responsibility for it: stem + -e, -est, -e, -en, -et, -e
  dom479a:
    'Konjunktiv I آنچه کسی گفته را بدون پذیرفتن مسئولیتش نقل می‌کند: ریشه + -e, -est, -e, -en, -et, -en (er habe, sie komme، و sei برای sein). اگر شکلی شبیه Indikativ بود، به جای آن از Konjunktiv II استفاده کنید.',
  // **Reported speech** (indirekte Rede) passes on what someone else said. It is typical of newspapers, reports an
  rl4f86e:
    '**گفتار غیرمستقیم** (indirekte Rede) آنچه دیگری گفته را منتقل می‌کند. در روزنامه، گزارش و متن‌های علمی رایج است. وجه **Konjunktiv I** نشان می‌دهد که محتوا گفتهٔ دیگری است، چه درست باشد چه نه. گزارش می‌تواند جملهٔ **dass** باشد یا جملهٔ اصلی با فعل در جایگاه دوم.',
  // The minister said he had no knowledge of it.
  rcc7tq8: 'وزیر گفت که از آن اطلاعی ندارد.',
  // She explained that the method was safe.
  '39nfa0j': 'او توضیح داد که این روش بی‌خطر است.',
  // He asked whether I could help him.
  '25mdmud': 'او پرسید که آیا می‌توانم به او کمک کنم.',
  // The forms
  y6viak1: 'شکل‌ها',
  // Take the infinitive stem and add **-e, -est, -e, -en, -et, -en**. Strong verbs do not change their vowel (er f
  apruhbb:
    'ریشهٔ مصدر را بگیرید و **-e, -est, -e, -en, -et, -en** را اضافه کنید. فعل‌های قوی مصوت خود را تغییر نمی‌دهند (er fahre، نه er fährt). فقط **sein** بی‌قاعده است.',
  // Konjunktiv I in the present.
  iu883pk: 'Konjunktiv I در زمان حال.',
  // Time in reported speech: the form follows the time of the original statement.
  ttz4i0w: 'زمان در گفتار غیرمستقیم: شکل فعل از زمانِ گفتهٔ اصلی پیروی می‌کند.',
  // When to use Konjunktiv II instead
  hiqnscl: 'چه وقت به جای آن Konjunktiv II به کار ببریم',
  // The Konjunktiv I of the **ich, wir and sie (plural)** forms is usually the same as the indicative (wir kommen,
  '79ychak':
    'Konjunktiv I برای شکل‌های **ich، wir و sie (جمع)** معمولاً با Indikativ یکی است (wir kommen, sie haben). خواننده نمی‌تواند تشخیص دهد که گفتار نقل‌شده است، پس به جای آن از **Konjunktiv II** استفاده می‌کنید، و اگر شکل Konjunktiv II هم با گذشتهٔ ساده (Indikativ) یکی بود، از **würde + مصدر** استفاده می‌کنید.',
  // Which form to choose (example: kommen / haben).
  pxvsb4g: 'کدام شکل را انتخاب کنیم (مثال: kommen / haben).',
  // They said they had had no time.
  fzuonmn: 'آن‌ها گفتند که وقت نداشته‌اند.',
  // The children report that they go to school. (gehen: Konjunktiv I = indicative, so Konjunktiv II)
  '8bh29v0':
    'بچه‌ها گزارش می‌دهند که به مدرسه می‌روند. (gehen: Konjunktiv I = Indikativ، پس Konjunktiv II)',
  // Pronouns, time words and questions
  f47gjod: 'ضمیرها، قیدهای زمان و جمله‌های پرسشی',
  // After **laut**, **zufolge**, **nach** or **gemäß** the verb is usually in the indicative: Laut dem Bericht ste
  '8ztnor3':
    'بعد از **laut**، **zufolge**، **nach** یا **gemäß** فعل معمولاً در Indikativ است: Laut dem Bericht steigen die Preise. در اخبار Konjunktiv I همیشه یکدست به کار نمی‌رود، و زبان‌شناسان دربارهٔ اینکه آیا Konjunktiv II هم تردید را نشان می‌دهد اختلاف نظر دارند.',
  // Distance from the content
  u0srmto: 'فاصله گرفتن از محتوا',
  // From “weil der Zug Verspätung hatte” to “aufgrund der Verspätung des Zuges”
  lkdq6f5: 'از «weil der Zug Verspätung hatte» تا «aufgrund der Verspätung des Zuges»',
  // Formal texts replace clauses with noun phrases: verbs become nouns, conjunctions become prepositions (weil → w
  zn0l2rf:
    'متن‌های رسمی جمله‌واره‌ها را با گروه‌های اسمی جایگزین می‌کنند: فعل‌ها به اسم و حرف ربط‌ها به حرف اضافه تبدیل می‌شوند (weil → wegen / aufgrund + Genitiv، obwohl → trotz + Genitiv، indem → durch + Akkusativ). متن کوتاه‌تر و فشرده‌تر می‌شود.',
  // There are two styles for the same content. The **verbal style** uses verbs and subordinate clauses; the **nomi
  wjw4v7v:
    'برای یک محتوا دو سبک وجود دارد. **سبک فعلی** از فعل و جملهٔ پیرو استفاده می‌کند؛ **سبک اسمی** محتوا را در اسم‌ها و گروه‌های حرف اضافه‌ای جا می‌دهد. آلمانیِ اداری، علمی و فنی سبک اسمی را ترجیح می‌دهد، چون اطلاعات زیادی را در واژه‌های کم جای می‌دهد. این سبک محور تمرین بازنویسی در آزمون C2 است.',
  // Because the train was late, we arrived late. (verbal)
  pi5zafv: 'چون قطار تأخیر داشت، دیر رسیدیم. (فعلی)',
  // Because of the train’s delay, we arrived late. (nominal)
  fsw26nb: 'به دلیل تأخیر قطار، دیر رسیدیم. (اسمی)',
  // The conversions
  bfwgvw6: 'تبدیل‌ها',
  // Lively and clear
  gdab9l4: 'زنده و روشن',
  // Dense and formal
  qc6r3t4: 'فشرده و رسمی',
  // Use the nominal style in reports, abstracts and official letters. In essays and speeches vary the two: too man
  f1ylf2k:
    'سبک اسمی را در گزارش، چکیده و نامه‌های اداری به کار ببرید. در مقاله و سخنرانی این دو را ترکیب کنید: اسم‌های زیاد متن را بی‌جان می‌کنند و جمله‌واره‌های زیاد آن را طولانی. در نوشتار، Genitiv بعد از wegen و trotz می‌ماند؛ Dativ در گفتار رایج است.',
  // Unreal comparisons and hindsight
  i0x6dqf: 'مقایسه‌های غیرواقعی و نگاه به گذشته',
  // Konjunktiv II marks the unreal: als ob / als + Konjunktiv II for “as if”, hätte / wäre + participle for what d
  rklg7px:
    'Konjunktiv II امر غیرواقعی را نشان می‌دهد: als ob / als + Konjunktiv II برای «انگار که»، hätte / wäre + اسم مفعول برای آنچه رخ نداد، و جمله‌های شرطی با فعل در ابتدا (Hätte ich das gewusst, …). انتقاد پس از واقعه: Du hättest anrufen müssen.',
  // The **Konjunktiv II** (Irrealis) expresses what is not real: an invented condition, an imagined comparison or
  spaibkt:
    '**Konjunktiv II** (Irrealis) آنچه را واقعی نیست بیان می‌کند: شرطی خیالی، مقایسه‌ای تصوری یا گذشته‌ای که تغییرناپذیر است. در سطح C2 آن را در سه شکل می‌شناسید: **مقایسهٔ غیرواقعی**، **جملهٔ شرطی بدون wenn** و **نگاه به گذشته** با فعل‌های وجهی.',
  // Real and unreal conditions.
  '72fu84g': 'شرط‌های واقعی و غیرواقعی.',
  // Comparisons that describe an impression, not a fact, use Konjunktiv II. Either **als ob** with the verb at the
  '1slz28w':
    'مقایسه‌هایی که برداشتی را توصیف می‌کنند، نه واقعیتی را، از Konjunktiv II استفاده می‌کنند. یا **als ob** با فعل در انتها، یا **als** با فعل بلافاصله بعد از آن.',
  // She acts as if she knew nothing.
  leb3alw: 'او طوری رفتار می‌کند که انگار چیزی نمی‌داند.',
  // He acts as if he were asleep.
  plfhgib: 'او طوری رفتار می‌کند که انگار خواب است.',
  // I felt as if I were alone on earth.
  i5atkdd: 'احساس می‌کردم انگار تنها آدم روی زمین هستم.',
  // The condition without wenn
  ny9emc2: 'شرط بدون wenn',
  // You can drop **wenn** and put the conjugated verb in first position. The rest of the clause stays the same, an
  qgp1hfk:
    'می‌توانید **wenn** را حذف کنید و فعل صرف‌شده را در جایگاه اول بگذارید. بقیهٔ جمله‌واره تغییری نمی‌کند، و جملهٔ اصلی اغلب با **dann** شروع می‌شود یا مستقیم ادامه می‌یابد.',
  // Had I known that, I would have come earlier.
  y8en51z: 'اگر این را می‌دانستم، زودتر می‌آمدم.',
  // Had you got up earlier, you would not have missed the appointment.
  q0tdvvk: 'اگر زودتر از خواب بلند شده بودی، از قرار جا نمی‌ماندی.',
  // With wenn
  hfmj7nf: 'با wenn',
  // Verb at the end
  oxmzl5u: 'فعل در انتها',
  // Hindsight and criticism after the fact
  y9745vq: 'نگاه به گذشته و انتقاد پس از واقعه',
  // For a past duty that was missed use **hätte + infinitive + modal infinitive**: the modal verb stays in the inf
  wpf26m1:
    'برای وظیفه‌ای که در گذشته انجام نشده از **hätte + مصدر + مصدرِ فعل وجهی** استفاده کنید: وقتی فعل وجهی با مصدر دیگری می‌آید، به‌صورت مصدر می‌ماند (نه اسم مفعول).',
  // You should have called.
  yeo0605: 'باید زنگ می‌زدی.',
  // We should have decided that earlier.
  '90dsrkk': 'باید این را زودتر تصمیم می‌گرفتیم.',
  // He could have known that.
  lx27438: 'او می‌توانست این را بداند.',
  // Pronominal adverbs (da(r)- + preposition) and connectors (zudem, außerdem, hingegen, daraufhin) tie sentences
  ht6n7yv:
    'قیدهای ضمیری (da(r)- + حرف اضافه) و رابط‌ها (zudem، außerdem، hingegen، daraufhin) جمله‌ها را بدون تکرار اسم‌ها به هم پیوند می‌دهند. بیشتر آن‌ها در جایگاه اول می‌آیند و فعل بلافاصله بعد از آن‌ها می‌آید.',
  // A good text is not a row of separate sentences. **Cohesion** means the sentences are visibly joined: a pronoun
  y9xs992:
    'یک متن خوب ردیفی از جمله‌های جدا از هم نیست. **انسجام** (Kohäsion) یعنی جمله‌ها آشکارا به هم متصل‌اند: ضمیر یا قیدی آنچه را پیش‌تر آمده بازمی‌گیرد و رابطی می‌گوید جملهٔ بعد چه نسبتی با آن دارد. در آلمانی دو گروه این کار را انجام می‌دهند: **قیدهای ضمیری** (dabei، dadurch، dafür …) و **رابط‌های قیدی** (zudem، hingegen، daraufhin …).',
  // A pronominal adverb replaces a preposition plus a pronoun for a **thing or an idea**. Before a vowel it become
  '86uh2ld':
    'قید ضمیری جای حرف اضافه به‌علاوهٔ ضمیر را برای **چیز یا ایده** می‌گیرد. پیش از مصوت به **dar-** تبدیل می‌شود: darauf، darüber، darum، daran. به اسمی یا به یک جملهٔ کامل ارجاع می‌دهند. برای انسان‌ها به جای آن از ضمیر شخصی استفاده کنید: Ich warte auf **ihn**، نه «darauf».',
  // Pronominal adverbs in the text.
  fysmklw: 'قیدهای ضمیری در متن.',
  // Adverb connectors, grouped by what they do.
  '7n94iyv': 'رابط‌های قیدی، دسته‌بندی‌شده بر اساس کارکرد.',
  // These connectors are adverbs, so they do not change the word order of the clause: usually they stand in first
  jss0fvr:
    'این رابط‌ها قید هستند، پس ترتیب کلمات جمله را تغییر نمی‌دهند: معمولاً در جایگاه اول می‌آیند و **فعل دوم** است، یا در میانهٔ جمله می‌نشینند. فعل را به انتها نمی‌فرستند.',
  // obgleich, wenngleich and wenn auch are formal forms of obwohl (verb at the end). allerdings, freilich and inde
  hfrmiu0:
    'obgleich، wenngleich و wenn auch شکل‌های رسمی obwohl هستند (فعل در انتها). allerdings، freilich و indes قیدهایی هستند که نکته‌ای را می‌پذیرند و محدودیتی می‌افزایند (فعل دوم). so … auch به معنی «هر قدر هم که …» است.',
  // A **concession** admits a fact that seems to speak against your statement, and then says that your statement s
  h6ji5bp:
    '**امتیاز دادن** (Konzession) واقعیتی را می‌پذیرد که به‌ظاهر علیه گفتهٔ شما سخن می‌گوید، و سپس می‌گوید که گفتهٔ شما همچنان درست است. در مناظره و مقاله این حرکتِ «بله، اما …» است: نشان می‌دهید نکتهٔ مخالف را دیده‌اید، پیش از آنکه آن را بسنجید.',
  // Concessive conjunctions: the verb goes to the end
  '7kfv2ma': 'حرف ربط‌های امتیازی: فعل به انتها می‌رود',
  // Conjunctions for “although”.
  ojk09l4: 'حرف ربط‌های «هرچند / با اینکه».',
  // All of these are subordinating conjunctions: finite verb at the end of the clause. The main clause that follow
  uuf0q0q:
    'همهٔ این‌ها حرف ربط پیوندی (جملهٔ پیرو) هستند: فعل صرف‌شده در انتهای جمله‌واره می‌آید. جملهٔ اصلیِ بعد از آن با فعل خود شروع می‌شود، یا با **so / dennoch / doch** و سپس فعل: Wenn sie auch noch so müde war, so ließ sie sich doch nichts anmerken.',
  // However clever he is, he overlooked the mistake.
  '5dhsjg7': 'هر قدر هم که باهوش باشد، اشتباه را از قلم انداخت.',
  // However good the idea sounds, it is too expensive.
  '3jav1nn': 'هر قدر هم که ایده خوب به نظر برسد، خیلی گران است.',
  // Concessive adverbs: the verb is second
  bzr4u6d: 'قیدهای امتیازی: فعل دوم است',
  // Adverbs that grant a point and add a limit.
  l845l2m: 'قیدهایی که نکته‌ای را می‌پذیرند و محدودیتی می‌افزایند.',
  // **allerdings** has a second, spoken use: stressed and alone it means “indeed!” (Tut es weh? – Allerdings!). In
  b3oodu4:
    '**allerdings** کاربرد دوم گفتاری دارد: با تأکید و به‌تنهایی به معنی «بله، دقیقاً!» است (Tut es weh? – Allerdings!). در نوشتار «با این حال»ِ بدون تأکید است. به‌عنوان حرف ربط، trotzdem (با فعل در انتها) وجود دارد اما غیراستاندارد شمرده می‌شود؛ به جای آن obwohl به کار ببرید و trotzdem را قید نگه دارید.',
  // Which one in which position?
  w28km8e: 'کدام یک در کدام جایگاه؟',
  // What is done now?
  h1aqnvu: 'الان چه کاری انجام می‌شود؟',
};

export default Gc21;
