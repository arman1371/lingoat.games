import type { Dict } from './translate';

/** Persian text of the C2.2 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gc22: Dict = {
  // Participles before nouns
  '8075dlw': 'اسم‌فاعل و صفت مفعولی پیش از اسم',
  // Partizip I (infinitive + d) is active and simultaneous: die strahlende Farbe. Partizip II usually has a passiv
  dw0g5f3:
    'Partizip I (مصدر + d) معلوم و همزمان است: die strahlende Farbe. Partizip II معمولاً معنای مجهول و کامل‌شده دارد: das gemalte Bild. هر دو پسوندهای صفت می‌گیرند و می‌توان جزئیات را پیش از آن‌ها افزود.',
  // What it is
  t4z3zq2: 'این چیست؟',
  // A **participle** can stand in front of a noun like an adjective. It then takes the normal **adjective endings*
  izdt842:
    'یک **Partizip** می‌تواند مانند صفت پیش از اسم بیاید. در این حالت **پسوندهای معمول صفت** را می‌گیرد و یک جملهٔ موصولی را کوتاه می‌کند: die Preise, die steigen → **die steigenden Preise**. آلمانی نوشتاری از این ساختار بسیار استفاده می‌کند، چون جمله‌ها را فشرده می‌کند.',
  // The two participles as attributes.
  ljgxdah: 'دو Partizip در نقش صفت توصیفی.',
  // Everything that belongs to the participle (an agent, a time, an object, an adverb) goes **between the article
  mn6u0w5:
    'هر چیزی که به Partizip تعلق دارد (فاعل مجهول، زمان، مفعول، قید) **میان حرف تعریف و Partizip** قرار می‌گیرد. اسم در آخر می‌آید. کل این بلوک از آخر خوانده می‌شود: اول اسم، بعد Partizip، سپس جزئیات.',
  // the picture painted by the artist in 1912 = das Bild, das 1912 vom Künstler gemalt wurde
  '95o1ecb': 'تصویری که هنرمند در سال ۱۹۱۲ کشید = das Bild, das 1912 vom Künstler gemalt wurde',
  // the hall that has been closed for years = der Saal, der seit Jahren geschlossen ist
  k8e5nv9: 'سالنی که سال‌هاست بسته است = der Saal, der seit Jahren geschlossen ist',
  // the woman loudly singing a song = die Frau, die laut ein Lied singt
  uupd0bd: 'زنی که با صدای بلند آهنگی می‌خواند = die Frau, die laut ein Lied singt',
  // To understand one, turn it into a relative clause: find the noun, decide whether the participle is active (Par
  '5f56x70':
    'برای فهمیدن این ساختارها آن‌ها را به جملهٔ موصولی تبدیل کنید: اسم را پیدا کنید، تعیین کنید Partizip معلوم است (Partizip I یا Partizip II یک فعل با sein) یا مجهول (Partizip II یک فعل متعدی)، و جزئیات را دور آن بازسازی کنید.',
  // What is possible
  n9g9ogv: 'چه چیزی ممکن است',
  // Modal verbs that judge or report
  zma74y6: 'فعل‌های وجهی که قضاوت یا گزارش می‌کنند',
  // With an infinitive (or a perfect infinitive: gelesen haben) modal verbs can report or assess: er soll = it is
  tspvy7n:
    'فعل‌های وجهی با مصدر (یا مصدر کامل: gelesen haben) می‌توانند گزارش یا ارزیابی کنند: er soll = گفته می‌شود که او؛ er will = او ادعا می‌کند؛ er muss = حتماً؛ er dürfte = احتمالاً؛ er kann nicht = قطعاً نه. فعل‌های شبه‌وجهی مانند scheinen و drohen کار مشابهی می‌کنند.',
  // Modal verbs have two jobs. In the **objective** use they describe an obligation, permission or ability: Er sol
  ysyrsqd:
    'فعل‌های وجهی دو کاربرد دارند. در کاربرد **عینی** الزام، اجازه یا توانایی را بیان می‌کنند: Er soll heute kommen (به او گفته‌اند). در کاربرد **ذهنی** (epistemic) گوینده می‌گوید چقدر از جمله‌ای مطمئن است یا ادعا از آنِ چه کسی است: Er soll reich sein (گفته می‌شود که او ثروتمند است). در اینجا فعل وجهی دربارهٔ ارزیابی گوینده است، نه وظیفهٔ فاعل.',
  // The subjective meanings.
  kyw37s9: 'معناهای ذهنی.',
  // Past reference: the perfect infinitive
  '6usg1lk': 'اشاره به گذشته: مصدر کامل',
  // The subjective modal verb stays in the **present**. To speak about the past, put the infinitive into the perfe
  koz7uqo:
    'فعل وجهی ذهنی در **حال** می‌ماند. برای صحبت از گذشته، مصدر را به شکل کامل می‌گذارید: **Partizip + haben / sein**. فعلی که ادعا می‌کند در گذشته نیست؛ رویداد در گذشته است.',
  // She claims never to have read the book.
  jqvby3o: 'او ادعا می‌کند که هرگز کتاب را نخوانده است.',
  // He must have gone to Berlin yesterday.
  '19d64qu': 'او باید دیروز به برلین رفته باشد.',
  // The witness is said to have seen the offender.
  vka902p: 'گفته می‌شود که شاهد مجرم را دیده است.',
  // Do not mix this up with the objective Perfekt: Er hat arbeiten müssen (he was obliged to work) has the modal v
  aot34no:
    'این را با Perfekt عینی اشتباه نگیرید: Er hat arbeiten müssen (او مجبور بود کار کند) خودِ فعل وجهی را در گذشته دارد و از مصدر مضاعف استفاده می‌کند.',
  // A few other verbs with **zu + infinitive** judge an event in a similar way. They are not modal verbs, but they
  '08t36fk':
    'چند فعل دیگر با **zu + مصدر** رویداد را به شکل مشابهی ارزیابی می‌کنند. آن‌ها فعل وجهی نیستند، اما مانند توضیحی دربارهٔ مصدر عمل می‌کنند.',
  // Modality verbs with zu.
  iu14d2c: 'فعل‌های شبه‌وجهی با zu.',
  // Passive in every tense
  ufpng7p: 'مجهول در همهٔ زمان‌ها',
  // The Vorgangspassiv (process) is werden + participle in every tense: wurde gebaut, ist gebaut worden, wird geba
  '3hzsk65':
    'Vorgangspassiv (فرایند) در همهٔ زمان‌ها werden + Partizip است: wurde gebaut, ist gebaut worden, wird gebaut werden. Zustandspassiv (حالت) sein + Partizip است: Das Tor ist geöffnet. در Perfekt شکل worden می‌آید، نه geworden.',
  // The passive puts the **action or its result** in the foreground and lets the doer fade. German has two passive
  oannpgw:
    'مجهول **کنش یا نتیجهٔ آن** را در مرکز می‌گذارد و کنشگر را کمرنگ می‌کند. آلمانی دو مجهول دارد: **Vorgangspassiv** (مجهول با werden) فرایند را توصیف می‌کند و **Zustandspassiv** (مجهول با sein) حالت حاصل را.',
  // What is happening?
  pqdckru: 'چه اتفاقی می‌افتد؟',
  // What is the result?
  bm9ut77: 'نتیجه چیست؟',
  // Vorgangspassiv of “bauen”.
  r837c1k: 'Vorgangspassiv فعل «bauen».',
  // The Perfekt and Plusquamperfekt of the passive always use **sein**, even when the active verb takes haben (Man
  e9mk5i1:
    'Perfekt و Plusquamperfekt مجهول همیشه با **sein** ساخته می‌شوند، حتی اگر فعل معلوم با haben بیاید (Man hat das Haus gebaut → Das Haus ist gebaut worden). Partizip فعل کمکی **werden** شکل **worden** است (بدون ge-). **geworden** Partizip فعل werden به‌عنوان فعل اصلی است: Er ist Arzt geworden.',
  // State passive and modal verbs
  jjbmfsj: 'مجهول حالت و فعل‌های وجهی',
  // zu + Partizip I before a noun means “that can or must be …ed”: die zu erwartende Entscheidung = die Entscheidu
  s8bdmbf:
    'zu + Partizip I پیش از اسم یعنی «آنچه می‌تواند یا باید …  شود»: die zu erwartende Entscheidung = die Entscheidung, die erwartet werden muss. در گزاره همین مفهوم به شکل sein + zu + مصدر می‌آید: Der Antrag ist zu prüfen.',
  // The **Gerundiv** (zu-Partizip) is an adjective formed from the verb with **zu + Partizip I**. Its meaning is *
  vwammqy:
    '**Gerundiv** (zu-Partizip) صفتی است که از فعل با **zu + Partizip I** ساخته می‌شود. معنای آن **مجهول** است و معمولاً ضرورت (باید … شود) و در حالت منفی ناممکن بودن (نمی‌تواند … شود) را بیان می‌کند. پسوندهای صفت می‌گیرد و پیش از اسم می‌آید. در آلمانی اداری و حقوقی رایج است.',
  // zu-Partizip and the relative clause it replaces.
  aw1a4xs: 'zu-Partizip و جملهٔ موصولی‌ای که جایگزین آن می‌شود.',
  // Forming it
  w4qqo9b: 'ساخت آن',
  // In the predicate: sein + zu + infinitive
  wr6zjno: 'در گزاره: sein + zu + مصدر',
  // The same meaning without a noun uses **sein + zu + infinitive**, sometimes called the modal passive. It can me
  rn4qr2u:
    'همین معنا بدون اسم با **sein + zu + مصدر** بیان می‌شود که گاهی «مجهول وجهی» نامیده می‌شود. بسته به فعل و بافت می‌تواند به معنای *باید* یا *می‌تواند* باشد.',
  // The application must be checked by Friday.
  jtjku4i: 'درخواست باید تا جمعه بررسی شود.',
  // The deadline has to be kept.
  cvbdrbm: 'مهلت باید رعایت شود.',
  // The problem can easily be solved.
  '0g0g17a': 'مشکل را می‌توان به‌راحتی حل کرد.',
  // Written and official German uses many prepositions with the genitive: angesichts (in view of), infolge (as a r
  k33uyqa:
    'آلمانی نوشتاری و اداری حروف اضافهٔ زیادی با حالت اضافی (Genitiv) به کار می‌برد: angesichts (با توجه به)، infolge (در نتیجهٔ)، aufgrund (به دلیل)، hinsichtlich (در مورد)، seitens (از سوی)، zwecks (به منظور)، mittels (به وسیلهٔ)، zugunsten (به نفع).',
  // Many prepositions that govern the **genitive** belong to written and administrative language. They let you say
  ay11emv:
    'بسیاری از حروف اضافه‌ای که **Genitiv** می‌گیرند به زبان نوشتاری و اداری تعلق دارند. با آن‌ها می‌توان دقیقاً گفت رابطه چیست: دلیل، هدف، وسیله، موضوع یا منبع. آن‌ها را در قراردادها، گزارش‌ها، نامه‌های ادارات و روزنامه‌ها می‌بینید.',
  // Details that matter
  g9p8qx1: 'جزئیات مهم',
  // Reason given what is known
  hwq8b0t: 'دلیل با توجه به آنچه معلوم است',
  // übersetzen with two meanings
  '79bu5xg': 'übersetzen با دو معنا',
  // The prefixes durch-, hinter-, über-, um-, unter- and wider- can be separable (stressed particle, literal meani
  '68d2age':
    'پیشوندهای durch-, hinter-, über-, um-, unter- و wider- می‌توانند جدا شدنی (جزء تکیه‌دار، معنای تحت‌اللفظی، ge- در Partizip) یا جدا نشدنی (تکیه روی ریشه، معنای مجازی، بدون ge-) باشند. یک مصدر یکسان می‌تواند دو معنای متفاوت داشته باشد.',
  // Most German prefixes are clearly one of two kinds. **be-, ver-, er-, ent-** are always inseparable. **an-, auf
  wf2i0o3:
    'بیشتر پیشوندهای آلمانی به‌وضوح از یکی از دو نوع‌اند. **be-, ver-, er-, ent-** همیشه جدا نشدنی‌اند. **an-, auf-, aus-, mit-** همیشه جدا شدنی‌اند. اما شش پیشوند می‌توانند هر دو باشند: **durch-, hinter-, über-, um-, unter-, wider-**. در این صورت فعل دو بار وجود دارد و تکیه نشان می‌دهد کدام است: **جزء** تکیه‌دار (جدا شدنی) یا **پیشوند** بی‌تکیه (جدا نشدنی).',
  // The same infinitive, two verbs.
  '7l0g4bx': 'یک مصدر، دو فعل.',
  // What changes in the forms
  v2yedrh: 'چه چیزی در شکل‌ها تغییر می‌کند',
  // Forms of übersetzen and umstellen.
  kjgk85r: 'شکل‌های übersetzen و umstellen.',
  // In a separable verb the prefix moves to the end of a main clause and **ge-** is inserted between prefix and pa
  b9gvgqp:
    'در فعل جدا شدنی پیشوند در جملهٔ اصلی به آخر می‌رود و **ge-** میان پیشوند و Partizip قرار می‌گیرد. فعل جدا نشدنی هرگز جدا نمی‌شود و **ge- ندارد**. معناهای جدا شدنی معمولاً تحت‌اللفظی و مکانی‌اند و معناهای جدا نشدنی مجازی یا انتزاعی.',
  // How to decide
  '5m9ve0d': 'چطور تشخیص دهیم',
  // Ways to avoid the passive
  '3wh85lr': 'راه‌های اجتناب از مجهول',
  // Instead of werden + participle you can use man, sich lassen + infinitive (can be solved), sein + zu + infiniti
  ia6wqtx:
    'به‌جای werden + Partizip می‌توانید از man، sich lassen + مصدر (قابل حل است)، sein + zu + مصدر (باید/می‌توان انجام شود)، صفتی با -bar یا -lich، یا مجهول با bekommen (Er bekommt das Buch geschenkt) استفاده کنید.',
  // The passive leaves out the doer. German has other ways to do the same job that sound lighter or add a nuance o
  mhgyahq:
    'مجهول کنشگر را حذف می‌کند. آلمانی راه‌های دیگری برای همین کار دارد که سبک‌تر به گوش می‌رسند یا بار معنایی امکان یا ضرورت اضافه می‌کنند. آن‌ها **Passiversatzformen** یا **Passivumschreibungen** نامیده می‌شوند. همهٔ آن‌ها می‌توانند یک جمله را بازگویی کنند: Das Mehl wird gesiebt.',
  // Passive and its alternatives for “Das Problem wird gelöst.”.
  '7toljr0': 'مجهول و جایگزین‌های آن برای «Das Problem wird gelöst.».',
  // How each one works
  mp4jsrp: 'هر کدام چگونه کار می‌کنند',
  // Can it be done?
  cs0s212: 'آیا می‌شود انجامش داد؟',
  // Must (or can) it be done?
  bhsj9bu: 'آیا باید (یا می‌شود) انجام شود؟',
  // Is it solvable?
  cxty6gw: 'آیا حل‌شدنی است؟',
  // Modal particles and adverbs
  rqexz8h: 'ادات‌های وجهی و قیدها',
  // Particles colour a sentence without changing what it says: doch (contrary to expectation), ja (as you know), e
  qv40xxg:
    'ادات‌ها به جمله رنگ می‌دهند بی‌آنکه محتوایش را تغییر دهند: doch (خلاف انتظار)، ja (همان‌طور که می‌دانید)، eben / halt (نمی‌شود تغییرش داد)، wohl (احتمالاً)، eigentlich (در واقع)، schon (البته)، immerhin (دست‌کم). آن‌ها بی‌تکیه‌اند، هرگز در ابتدای جمله نمی‌آیند و نمی‌توان آن‌ها را منفی کرد.',
  // **Modal particles** (Abtönungspartikeln) show the speaker’s attitude: surprise, shared knowledge, resignation,
  '1qoirow':
    '**ادات‌های وجهی** (Abtönungspartikeln) نگرش گوینده را نشان می‌دهند: تعجب، دانستهٔ مشترک، تسلیم، بی‌حوصلگی. آن‌ها درستی جمله را تغییر نمی‌دهند؛ *لحن* را تغییر می‌دهند. در آلمانی گفتاری و دیالوگ‌ها بسیار رایج‌اند و زبان‌آموزان اغلب آن‌ها را نادیده می‌گیرند، چون نمی‌توان آن‌ها را یک‌به‌یک ترجمه کرد.',
  // Common particles and what they signal.
  '3ngepki': 'ادات‌های رایج و آنچه نشان می‌دهند.',
  // How they behave
  '4uqxhwx': 'رفتار آن‌ها',
  // You know it already
  '8bwxn0u': 'این را از قبل می‌دانید',
  // It contradicts what was expected
  '9lde6nv': 'با آنچه انتظار می‌رفت در تضاد است',
  // There is nothing to be done
  tdnv3hr: 'کاری نمی‌شود کرد',
};

export default Gc22;
