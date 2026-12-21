import type { Dict } from './translate';

/** Persian text of the FR-C2-1 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_C21_GRAMMAR_FA: Dict = {
  // Read a new word from its parts
  '1qamn1j': 'خواندن یک واژهٔ جدید از روی اجزای آن',
  // A prefix changes the meaning of a word (in- = not, dé- = undo, sur- = too much, sous- = too little). A suffix
  xke1652:
    'پیشوند معنای واژه را تغییر می‌دهد (in- = نه، dé- = خنثی کردن، sur- = بیش از حد، sous- = کمتر از حد). پسوند معمولاً نقش دستوری واژه را تغییر می‌دهد (-able صفت می‌سازد، -ation اسم، -ment قید).',
  // Prefixes change the meaning
  mv3zx2r: 'پیشوندها معنا را تغییر می‌دهند',
  // At C2 you meet many words you have never seen. Most of them are built from a root and a prefix or suffix, so y
  kcc9a5p:
    'در سطح C2 با واژه‌های بسیاری روبه‌رو می‌شوید که هرگز ندیده‌اید. بیشتر آن‌ها از یک ریشه و یک پیشوند یا پسوند ساخته شده‌اند، بنابراین اغلب می‌توانید معنایشان را حدس بزنید. پیشوند نقش دستوری واژه را حفظ می‌کند و ایده را تغییر می‌دهد.',
  // Common prefixes and what they add.
  g1c0n0v: 'پیشوندهای رایج و آنچه می‌افزایند.',
  // undo, remove, the opposite of an action
  mb3hnaw: 'خنثی کردن، برداشتن، متضاد یک عمل',
  // too much, above
  '62iqktv': 'بیش از حد، بالایِ',
  // too little, below
  ws8z4kz: 'کمتر از حد، زیرِ',
  // This stain is indelible (it cannot be rubbed out).
  '5r3e06p': 'این لکه پاک‌نشدنی است (نمی‌توان آن را پاک کرد).',
  // He underestimated the difficulty.
  lndby8n: 'او دشواری کار را دست‌کم گرفت.',
  // The suspect remains elusive.
  ajje4c8: 'مظنون همچنان دست‌نیافتنی (فراری) باقی مانده است.',
  // Spelling and traps
  psauc62: 'املا و دام‌ها',
  // The negative **in-** changes before some letters: **im-** before b, m and p (impensable), **il-** before l (il
  sfd5f09:
    'پیشوند منفی‌ساز **in-** پیش از برخی حروف تغییر می‌کند: **im-** پیش از b، m و p (impensable)، **il-** پیش از l (illisible) و **ir-** پیش از r (irréprochable).',
  // Not every in- is negative
  '1saidz6': 'هر in- منفی‌ساز نیست',
  // In-, im- and ir- can also be part of the root: insister, important, irriter. If the word without the prefix do
  kil4z4a:
    'In-، im- و ir- می‌توانند جزئی از ریشه هم باشند: insister، important، irriter. اگر واژه بدون پیشوند وجود نداشته باشد، احتمالاً پیشوند نیست.',
  // Suffixes change the word class
  t3hw085: 'پسوندها نقش دستوری را تغییر می‌دهند',
  // A suffix goes after the root and usually gives a new word class. Knowing the suffix tells you whether a word i
  d8yn3ns:
    'پسوند پس از ریشه می‌آید و معمولاً نقش دستوری جدیدی می‌دهد. شناخت پسوند به شما می‌گوید واژه اسم، صفت یا قید است.',
  // Common suffixes and the word class they make.
  ur0pj04: 'پسوندهای رایج و نقش دستوری که می‌سازند.',
  // can be …ed
  sd309o0: 'قابل … شدن',
  // the action
  p4zkqt6: 'عمل / کنش',
  // the person who does it
  hn4z9p1: 'کسی که آن را انجام می‌دهد',
  // the manner
  xe2zthx: 'روش / چگونگی',
  // Homophones and paronyms
  pgsu2ho: 'هم‌آواها و شبه‌هم‌شکل‌ها (پارونیم‌ها)',
  // Words that sound or look alike
  '1qhaeka': 'واژه‌هایی که هم‌صدا یا شبیه هم هستند',
  // Homophones are pronounced the same and spelt differently (mer, mère, maire). Paronyms are nearly alike in form
  hgnmiqv:
    'هم‌آواها (homophones) یکسان تلفظ می‌شوند اما املای متفاوت دارند (mer, mère, maire). پارونیم‌ها (paronyms) از نظر شکل تقریباً شبیه هم‌اند اما معنای متفاوتی دارند (effraction / infraction). جناس‌ها (calembours) بر پایهٔ هر دو و نیز واژه‌های چندمعنایی ساخته می‌شوند.',
  // Homophones: same sound, different spelling
  jrh3q50: 'هم‌آواها: صدای یکسان، املای متفاوت',
  // French has many homophones, which is a frequent source of spelling mistakes. They differ in writing, so contex
  '3rehed3':
    'فرانسوی هم‌آواهای زیادی دارد که منبعی رایج برای غلط‌های املایی است. این واژه‌ها در نوشتار متفاوت‌اند، پس بافت جمله و دستور زبان می‌گوید کدام را بنویسید. واژه‌هایی که املای یکسان ولی تلفظ متفاوت دارند **هم‌نگاره (homographes)** نامیده می‌شوند (ferment به‌عنوان فعل و ferment به‌عنوان اسم).',
  // The sea is calm.
  psk2stn: 'دریا آرام است.',
  // My mother is the mayor of the town.
  hex19k4: 'مادرم شهردار شهر است.',
  // Suit (follows) and suis (am) sound the same.
  '2fkw4wj': 'Suit (دنبال می‌کند) و suis (هستم) تلفظ یکسانی دارند.',
  // Check the sentence, not the sound
  qcmrn7i: 'جمله را بررسی کنید، نه صدا را',
  // When two words sound the same, ask what role the word plays: a noun, a verb, a preposition? That tells you the
  '0kpiccq':
    'وقتی دو واژه هم‌صدا هستند، بپرسید واژه چه نقشی دارد: اسم، فعل یا حرف اضافه؟ این کار املای درست را به شما نشان می‌دهد.',
  // Paronyms: nearly alike, different meaning
  '05pgbsv': 'پارونیم‌ها: تقریباً شبیه، با معنای متفاوت',
  // **Paronyms** differ by one sound or one letter, so they are easy to mix up, even for native speakers. At C2 th
  qggxm60:
    '**پارونیم‌ها** فقط در یک صدا یا یک حرف تفاوت دارند، بنابراین اشتباه گرفتن آن‌ها حتی برای بومی‌زبانان آسان است. در سطح C2 انتخاب واژهٔ دقیق اهمیت دارد، به‌ویژه در نوشتار حقوقی، اقتصادی و رسمی.',
  // Paronyms met in this unit and what they mean.
  '1d7frr7': 'پارونیم‌های این درس و معنای آن‌ها.',
  // First word
  '9udzz07': 'واژهٔ اول',
  // Second word
  rp0gi1a: 'واژهٔ دوم',
  // forced entry, a break-in
  '6iao23n': 'ورود به عنف، شکستن قفل برای ورود',
  // an offence, a breach of a rule
  qw9vmq5: 'تخلف، نقض قانون',
  // about to happen
  '0srmmar': 'قریب‌الوقوع',
  // the economic situation
  n7c8rgh: 'اوضاع اقتصادی',
  // a secret agreement to cheat
  '5g381np': 'تبانی، توافق پنهانی برای تقلب',
  // wasteful with money
  m4df058: 'ولخرج، مسرف',
  // Puns play on both
  '4uvkk4y': 'جناس‌ها با هر دو بازی می‌کنند',
  // A **calembour** is a word game based on homophony and polysemy, one word with several meanings. A small change
  gxk5b20:
    '**Calembour** یک بازی زبانی بر پایهٔ هم‌آوایی و چندمعنایی (یک واژه با چند معنا) است. تغییری کوچک در آهنگ صدا می‌تواند جمله را به سوی یکی از معناها هدایت کند، بنابراین جناس‌ها اغلب در گفتار بهتر از نوشتار جواب می‌دهند. برای درک یک جناس، بپرسید گوینده به کدام معنای دوم یا کدام واژهٔ مشابه اشاره می‌کند.',
  // Passé simple and passé antérieur
  niwkesu: 'Passé simple و passé antérieur',
  // The passé simple tells completed events in writing, mostly in the third person. Its forms follow the past part
  g7xq02q:
    'Passé simple رویدادهای کامل‌شده را در نوشتار، بیشتر در سوم‌شخص، بیان می‌کند. شکل‌های آن از اسم مفعول پیروی می‌کنند: فعل‌های -é به -ai، -a، -èrent ختم می‌شوند؛ فعل‌های -i به -is، -it، -irent؛ و فعل‌های -u به -us، -ut، -urent. Passé antérieur از passé simple فعل avoir یا être به‌اضافهٔ اسم مفعول ساخته می‌شود.',
  // The passé simple is rarely spoken, but you meet it in novels, history books and formal speeches, so you must r
  '22lq8jf':
    'Passé simple به‌ندرت در گفتار به کار می‌رود، اما در رمان‌ها، کتاب‌های تاریخ و سخنرانی‌های رسمی با آن روبه‌رو می‌شوید، پس باید همهٔ شکل‌هایش را بشناسید. سه الگو بسته به اسم مفعول، بیشتر فعل‌ها را پوشش می‌دهند.',
  // The three regular patterns of the passé simple.
  dsox61q: 'سه الگوی باقاعدهٔ passé simple.',
  // Irregular stems to learn by heart.
  m5bfplx: 'ریشه‌های بی‌قاعده‌ای که باید از بر کرد.',
  // Spot the verb
  en8zxsk: 'فعل را تشخیص دهید',
  // Look at the ending to find the group, then the stem: “ils vinrent” is venir, “il fit” is faire, “elle prit” is
  '31ou33x':
    'برای یافتن گروه به شناسه و سپس به ریشه نگاه کنید: «ils vinrent» از venir، «il fit» از faire، و «elle prit» از prendre است.',
  // The passé antérieur
  '3a015u6': 'Passé antérieur',
  // The **passé antérieur** is the passé simple of avoir or être followed by the past participle. It expresses an
  '1msabbk':
    '**Passé antérieur** از passé simple فعل avoir یا être همراه با اسم مفعول ساخته می‌شود. عملی را بیان می‌کند که درست پیش از عمل دیگری در passé simple به پایان رسیده، معمولاً پس از **dès que**، **quand**، **aussitôt que** یا **à peine**.',
  // As soon as he had finished speaking, he left.
  scbm4dq: 'به محض آن‌که سخنش تمام شد، رفت.',
  // Hardly had he arrived when the storm broke.
  p7vxzai: 'هنوز نرسیده بود که طوفان درگرفت.',
  // When she had read the letter, she understood.
  '2bdrru9': 'وقتی نامه را خواند، متوجه شد.',
  // When to use it, when to avoid it
  v8sx8lv: 'چه زمانی از آن استفاده کنیم و چه زمانی پرهیز کنیم؟',
  // In writing the passé simple is mostly used for the third person, singular and plural, in narration. In everyda
  autv30d:
    'در نوشتار، passé simple بیشتر برای سوم‌شخص مفرد و جمع در روایت به کار می‌رود. در گفتار روزمره و نوشتار شخصی، **passé composé** جای آن را می‌گیرد: *il ouvrit la porte* در رمان، *il a ouvert la porte* در گفتگو. در گفتار از passé simple استفاده نکنید: کتابی به نظر می‌رسد.',
  // Tenses of a story
  ejsrqhu: 'زمان‌های یک داستان',
  // Events, background and vivid present
  nk98wpj: 'رویدادها، پس‌زمینه و حالِ زنده',
  // Foreground events take the passé simple, background and habits take the imparfait, and what happened earlier t
  '52qys68':
    'رویدادهای پیش‌زمینه passé simple، پس‌زمینه و عادت‌ها imparfait و آنچه پیش‌تر رخ داده plus-que-parfait یا passé antérieur می‌گیرند. حال تاریخی (présent historique) گذشته را زنده می‌کند، اما به‌تناوب با زمان‌های گذشته می‌آید.',
  // Foreground and background
  o20fnbz: 'پیش‌زمینه و پس‌زمینه',
  // The choice between the passé simple and the imparfait is not about how long an action lasted. The passé simple
  g34eud8:
    'انتخاب میان passé simple و imparfait به طول مدت عمل بستگی ندارد. Passé simple **رویدادهای اصلی** را یکی پس از دیگری پیش می‌برد. Imparfait **فضاسازی** را انجام می‌دهد: توصیف‌ها، عادت‌ها و آنچه هنگام رخ دادن اتفاقی در جریان بود.',
  // What happened next?
  wmmeefb: 'بعد چه اتفاقی افتاد؟',
  // What was it like? What was going on?
  dge8te3: 'اوضاع چطور بود؟ چه چیزی در جریان بود؟',
  // It had been raining since dawn when the postman knocked.
  aft7sa1: 'از سپیده‌دم باران می‌بارید که پستچی در زد.',
  // Every morning she took the same road.
  '9l5hr18': 'هر صبح از همان جاده می‌رفت.',
  // ✗ Il se levait, ouvrait la fenêtre et écoutait. (a chain of events)  ✓ Il se leva, ouvrit la fenêtre et écouta
  vt580q5:
    '✗ Il se levait, ouvrait la fenêtre et écoutait. (زنجیره‌ای از رویدادها)  ✓ Il se leva, ouvrit la fenêtre et écouta.',
  // The historic present
  tdmmryz: 'حال تاریخی (Présent historique)',
  // The **présent historique** narrates past events in the present to make them vivid. It is common in journalism
  j6a49i5:
    '**Présent historique** رویدادهای گذشته را در زمان حال روایت می‌کند تا آن‌ها را زنده جلوه دهد. در روزنامه‌نگاری و تاریخ‌نویسی رایج است. نمی‌تواند به‌تنهایی کل روایت را حمل کند: با زمان‌های گذشته به‌تناوب می‌آید، حال برای حقایق اصلی و گذشته برای پس‌زمینه و توضیحات.',
  // In 1789 the people of Paris take the Bastille.
  '5zp1t59': 'در سال ۱۷۸۹ مردم پاریس باستیل را تسخیر می‌کنند.',
  // Napoleon dies on Saint Helena in 1821.
  '8337qgi': 'ناپلئون در سال ۱۸۲۱ در سنت هلن درمی‌گذرد.',
  // What happened earlier, and speech
  tpgxz82: 'آنچه پیش‌تر رخ داده، و گفتار',
  // For an action before the main events use the **plus-que-parfait** (il avait fini) or, in a formal narrative af
  c7f639f:
    'برای عملی پیش از رویدادهای اصلی از **plus-que-parfait** (il avait fini) یا در روایت رسمی پس از dès que، quand یا à peine از **passé antérieur** (il eut fini) استفاده کنید. در روایت شفاهی، کل داستان را با passé composé برای رویدادها و imparfait برای پس‌زمینه بگویید.',
  // The same story in writing and in speech.
  jza8nxd: 'همان داستان در نوشتار و در گفتار.',
  // In a novel
  tgko2vo: 'در رمان',
  // In conversation
  sowf072: 'در گفتگو',
  // Give a reason, draw a result
  jpy0ia2: 'ارائهٔ دلیل، گرفتن نتیجه',
  // Connectors of cause (parce que, puisque, étant donné que, faute de, grâce à) and of consequence (si bien que,
  '8x2cpv2':
    'ربط‌دهنده‌های علت (parce que, puisque, étant donné que, faute de, grâce à) و نتیجه (si bien que, de sorte que, au point de, par conséquent) از نظر معنا، ساختاری که پس از آن‌ها می‌آید و وجه فعل با هم تفاوت دارند.',
  // The choice depends on how the reason is presented. **Parce que** gives new information. **Puisque** refers to
  '8qy7hko':
    'انتخاب به نحوهٔ ارائهٔ دلیل بستگی دارد. **Parce que** اطلاعات جدید می‌دهد. **Puisque** به دلیلی اشاره می‌کند که شنونده از پیش می‌داند. **Étant donné que** و **vu que** رسمی‌ترند. پیش از اسم، ربط‌دهندهٔ بند کار نمی‌کند: از حرف اضافه استفاده کنید.',
  // Connectors of cause and what follows them.
  ofruv30: 'ربط‌دهنده‌های علت و آنچه پس از آن‌ها می‌آید.',
  // clause (indicative)
  v7a3pac: 'بند (indicatif)',
  // given that (formal)
  vov4vyl: 'با توجه به این‌که (رسمی)',
  // because of
  ifykbzz: 'به‌دلیلِ',
  // noun or infinitive
  inok71i: 'اسم یا مصدر',
  // for lack of (negative)
  gky8pkj: 'به‌دلیل نبودِ (منفی)',
  // Since you are here, help me.
  yog0bx7: 'چون اینجایی، به من کمک کن.',
  // He failed for lack of preparation.
  hecttlu: 'او به‌دلیل نبود آمادگی شکست خورد.',
  // She won thanks to her work.
  u3ecocx: 'او به لطف تلاشش برنده شد.',
  // A reason you doubt, and a reason you add
  is4jon4: 'دلیلی که به آن شک دارید، و دلیلی که می‌افزایید',
  // **Sous prétexte que** shows that you doubt the reason given. **D’autant que** adds a further reason to one alr
  '57ofdf7':
    '**Sous prétexte que** نشان می‌دهد به دلیل ارائه‌شده شک دارید. **D’autant que** دلیل دیگری به دلیل قبلی می‌افزاید. **À force de** + مصدر به معنای «بر اثر تکرار مداومِ …» است.',
  // You doubt the reason
  afsxm3a: 'به دلیل شک دارید',
  // You add a reason
  iih4e7v: 'دلیلی اضافه می‌کنید',
  // ✗ à cause de bonheur (a positive reason)  ✓ grâce au bonheur
  qeqxt8h: '✗ à cause de bonheur (دلیل مثبت)  ✓ grâce au bonheur',
  // Drawing a result
  mlfip2f: 'نتیجه‌گیری کردن',
  // A result is introduced by **si bien que**, **au point que** or **tellement … que**, followed by the indicative
  '3mla5be':
    'نتیجه با **si bien que**، **au point que** یا **tellement … que** معرفی می‌شود و وقتی نتیجه واقعاً رخ داده باشد با indicatif می‌آید. میان دو جمله از **par conséquent**، **de ce fait**، **en conséquence** یا **d’où** + اسم استفاده کنید.',
  // De sorte que: result or purpose
  igzrafh: 'De sorte que: نتیجه یا هدف',
  // **De sorte que** has two meanings. For a result that really happened, it takes the **indicative**. For a purpo
  r0j3d5r:
    '**De sorte que** دو معنا دارد. برای نتیجه‌ای که واقعاً رخ داده، با **indicatif** می‌آید. برای هدفی که هنوز محقق نشده، مانند **pour que** با **subjonctif** می‌آید. فعل‌های بیان علت مانند **entraîner**، **engendrer**، **déclencher** یا **découler de** می‌توانند جایگزین ربط‌دهنده شوند.',
  // Result: indicative
  dqroq9a: 'نتیجه: indicatif',
  // It happened
  cbev5vf: 'رخ داده است',
  // Purpose: subjunctive
  '6i49dl9': 'هدف: subjonctif',
  // It is the aim
  otm2bya: 'هدف این است',
  // Denying a reason
  c40sb2l: 'رد کردن یک دلیل',
  // To say that something is not the reason, use ce n’est pas que + subjunctive: Ce n’est pas qu’il soit paresseux
  cfvdwtt:
    'برای گفتن این‌که چیزی دلیل نیست، از ce n’est pas que + subjonctif استفاده کنید: Ce n’est pas qu’il soit paresseux, mais il manque de temps. (این الگو مطابق آموزش رایج کتاب‌های درسی است.)',
  // Concession and hypothesis
  u5mjxio: 'امتیاز و فرضیه',
  // Concede, contrast and imagine
  '5ixkjdx': 'پذیرش، تقابل و فرض کردن',
  // Concession (bien que, quoique, quand bien même, en dépit de), opposition (alors que, tandis que, en revanche)
  '8uqfue7':
    'امتیاز (bien que, quoique, quand bien même, en dépit de)، تقابل (alors que, tandis que, en revanche) و شرط (si, au cas où, à condition que, à moins que) وجه‌های متفاوتی می‌گیرند: subjonctif، indicatif یا conditionnel.',
  // Conceding a point
  liqjm5m: 'پذیرفتن یک نکته',
  // A concession says “this is true, but it does not change the outcome”. **Bien que**, **quoique** and **encore q
  mh5m34y:
    'ساختار امتیازی می‌گوید «این درست است، اما نتیجه را تغییر نمی‌دهد». **Bien que**، **quoique** و **encore que** با **subjonctif** می‌آیند. **Quand bien même** با **conditionnel** می‌آید. پیش از اسم از **en dépit de** استفاده کنید. میان جمله‌ها از **certes … toutefois / néanmoins** استفاده کنید.',
  // Connectors of concession.
  l8kyb3x: 'ربط‌دهنده‌های امتیاز.',
  // new clause
  '5g86mx2': 'بند جدید',
  // Although not rich, he is generous.
  cf1hgq8: 'اگرچه ثروتمند نیست، بخشنده است.',
  // Even if there were five thousand of them!
  nu98ps5: 'حتی اگر پنج هزار نفر از آن‌ها می‌بودند!',
  // Quoique or quoi que?
  '0on72ar': 'Quoique یا quoi que؟',
  // Quoique (one word) means “although”. Quoi que (two words) means “whatever” and always takes the subjunctive: Q
  nglqnn9:
    'Quoique (یک واژه) به معنای «اگرچه» است. Quoi que (دو واژه) به معنای «هرچه» است و همیشه با subjonctif می‌آید: Quoi que tu fasses, je t’aiderai.',
  // Setting two facts against each other
  '60tun7a': 'قرار دادن دو واقعیت در برابر هم',
  // **Alors que** and **tandis que** put two facts side by side and take the **indicative**. Between sentences use
  bdh8wlp:
    '**Alors que** و **tandis que** دو واقعیت را کنار هم می‌گذارند و با **indicatif** می‌آیند. میان جمله‌ها از **en revanche** یا **à l’inverse** استفاده کنید؛ **par contre** بیشتر گفتاری است. **Au lieu de** + مصدر به معنای «به‌جایِ» است.',
  // He works while his friends enjoy themselves.
  ib5euw6: 'او کار می‌کند در حالی که دوستانش تفریح می‌کنند.',
  // Lyon is calm; on the other hand, Marseille is lively.
  a8glekj: 'Lyon آرام است؛ در مقابل، Marseille پرجنب‌وجوش است.',
  // Condition and hypothesis
  hryumrz: 'شرط و فرضیه',
  // **Si** is followed by the present (then the future), by the imparfait (then the conditional), or by the plus-q
  c896vhe:
    'پس از **si** زمان حال (سپس آینده)، imparfait (سپس conditionnel) یا plus-que-parfait (سپس conditionnel passé) می‌آید. **Au cas où** و **dans l’hypothèse où** با **conditionnel** می‌آیند؛ آکادمی فرانسه پس از au cas où فقط conditionnel را توصیه می‌کند. **À condition que**، **pourvu que**، **à moins que** و **à supposer que** با **subjonctif** می‌آیند.',
  // Conditions and their moods.
  czj66bl: 'شرط‌ها و وجه‌های آن‌ها.',
  // si + present → future
  dhubkdf: 'si + حال → آینده',
  // real condition
  iy2m0bx: 'شرط واقعی',
  // si + imparfait → conditional
  zzy3g3x: 'si + imparfait → conditionnel',
  // unlikely condition
  '8fdht2l': 'شرط بعید',
  // si + plus-que-parfait → past conditional
  hx3v31o: 'si + plus-que-parfait → conditionnel passé',
  // au cas où + conditional
  x46tdyf: 'au cas où + conditionnel',
  // à condition que + subjunctive
  v1v7dou: 'à condition que + subjonctif',
  // à moins que + subjunctive
  zcjxtk2: 'à moins que + subjonctif',
  // The subjunctive
  jb1qm8z: 'وجه التزامی (Subjonctif)',
  // When the mood changes the verb
  '0gpb6pd': 'وقتی وجه، فعل را تغییر می‌دهد',
  // The subjunctive follows verbs and expressions of will, necessity, doubt, emotion and possibility. Facts and ce
  bzpa7tl:
    'Subjonctif پس از فعل‌ها و عبارت‌های اراده، ضرورت، تردید، احساس و امکان می‌آید. واقعیت‌ها و قطعیت وجه اخباری (indicatif) را حفظ می‌کنند. چند فعل پرکاربرد در subjonctif ریشه‌های بی‌قاعده دارند.',
  // The subjunctive appears in a clause with **que** after a main clause that is not a plain statement of fact. It
  w2curie:
    'Subjonctif در بندی با **que** پس از بند اصلی می‌آید که بیان سادهٔ یک واقعیت نیست. برای آنچه خواسته، ضروری، مورد تردید، احساس‌شده یا صرفاً ممکن است و پس از حروف ربطی مانند **bien que**، **pour que**، **avant que**، **à condition que** و **à moins que** به کار می‌رود.',
  // Main clauses and the mood they require.
  '9smp284': 'بندهای اصلی و وجهی که می‌طلبند.',
  // will, necessity
  '8wta2a3': 'اراده، ضرورت',
  // doubt, possibility
  tvlxhg1: 'تردید، امکان',
  // emotion, judgement
  '8d6rxzy': 'احساس، داوری',
  // certainty, opinion
  dayxmcj: 'قطعیت، نظر',
  // We must leave before nightfall.
  vp4ota5: 'پیش از فرارسیدن شب باید برویم.',
  // I am surprised that you did not come.
  '8uan2zz': 'متعجبم که نیامدید.',
  // It is certain that she is right.
  '1uus63d': 'قطعی است که حق با اوست.',
  // Forms of the present and the past subjunctive
  '073b74s': 'شکل‌های subjonctif حال و گذشته',
  // Most verbs form the present subjunctive from the **ils** form of the present: ils partent → que je parte. Six
  z0patlx:
    'بیشتر فعل‌ها subjonctif présent را از شکل **ils** زمان حال می‌سازند: ils partent → que je parte. شش فعل بی‌قاعده‌اند. **Subjonctif passé** از subjonctif فعل avoir یا être و اسم مفعول ساخته می‌شود: qu’il soit parti، qu’elle ait fini. عملی را نشان می‌دهد که از پیش به پایان رسیده است.',
  // Irregular present subjunctives.
  qvpkyp1: 'فعل‌های بی‌قاعده در subjonctif présent.',
  // Sequence of tenses and the imperfect subjunctive
  c6fxayq: 'توالی زمان‌ها و imparfait du subjonctif',
  // After a main verb in the past, formal written French can use the **imparfait du subjonctif** (je priais pour q
  ojagul8:
    'پس از فعل اصلی در گذشته، فرانسوی نوشتاری رسمی می‌تواند از **imparfait du subjonctif** (je priais pour qu’il m’aimât) یا plus-que-parfait du subjonctif استفاده کند. این توالی کمیاب و بیشتر ادبی است: در فرانسوی امروزی به‌جای آن از subjonctif حال یا گذشته استفاده می‌شود.',
  // ✗ Je pense qu’il vienne.  ✓ Je pense qu’il vient. (affirmative opinion: indicative)
  d8j5cjw: '✗ Je pense qu’il vienne.  ✓ Je pense qu’il vient. (نظر مثبت: indicatif)',
  // Negated opinion
  zhnpexn: 'نظر منفی‌شده',
  // After a negated or questioned verb of thought, the subjunctive is optional and stresses doubt; the indicative
  zbg3xmu:
    'پس از فعل تفکرِ منفی یا پرسشی، subjonctif اختیاری است و بر تردید تأکید می‌کند؛ indicatif تأکید می‌کند که واقعیت برقرار است: Je ne pense pas qu’il vienne.',
  // Reported speech in the past
  '9716rtp': 'گفتار غیرمستقیم در گذشته',
  // Pass on what someone said
  s93b03e: 'نقل کردن آنچه کسی گفته است',
  // In reported speech after a past verb of saying, the tenses move back one step, the time and place words change
  '1qwn8yx':
    'در گفتار غیرمستقیم پس از فعل نقل‌قولِ گذشته، زمان‌ها یک گام به عقب می‌روند، واژه‌های زمان و مکان تغییر می‌کنند، پرسش بله/خیر با si معرفی می‌شود و یک حقیقت کلی زمان خود را حفظ می‌کند.',
  // The tenses move back
  '3p9phaa': 'زمان‌ها به عقب می‌روند',
  // When the introducing verb (**il a dit**, **elle a affirmé**) is in the past, the verb of the reported clause c
  u0m280y:
    'وقتی فعل مقدماتی (**il a dit**، **elle a affirmé**) در گذشته باشد، فعل بند نقل‌شده تغییر می‌کند. وقتی در حال یا آینده باشد، چیزی تغییر نمی‌کند. Imparfait، plus-que-parfait و conditionnel بدون تغییر می‌مانند.',
  // Tense shifts after a past verb of saying.
  '5k1ngsm': 'تغییرات زمانی پس از فعل نقل‌قولِ گذشته.',
  // He says he is ill. (present verb: no shift)
  ayzuc7p: 'او می‌گوید که بیمار است. (فعل حال: بدون تغییر زمان)',
  // The teacher reminded us that the Earth is round. (general truth)
  '4l7xsf5': 'معلم یادآوری کرد که زمین گرد است. (حقیقت کلی)',
  // Time and place words, questions
  hqto99l: 'واژه‌های زمان و مکان، پرسش‌ها',
  // The words that point to the moment of speaking move to the narrator’s point of view.
  '5rmqe1i': 'واژه‌هایی که به لحظهٔ سخن گفتن اشاره می‌کنند به دیدگاه راوی منتقل می‌شوند.',
  // Time and place words in reported speech.
  tpek3qs: 'واژه‌های زمان و مکان در گفتار غیرمستقیم.',
  // Original words
  ssfet6o: 'سخن اصلی',
  // Reported
  qltx54w: 'نقل‌شده',
  // Yes/no question with si
  x2ko44o: 'پرسش بله/خیر با si',
  // Choosing the verb of saying
  '5ddc3e6': 'انتخاب فعل نقل‌قول',
  // A neutral **dire** can be replaced by a verb that shows attitude: **affirmer** (to claim), **avouer** (to admi
  d6furqi:
    'فعل خنثی **dire** می‌تواند با فعلی جایگزین شود که نگرش را نشان دهد: **affirmer** (ادعا / تأکید کردن)، **avouer** (اعتراف کردن)، **répliquer** (پاسخ تند دادن)، **objecter** (اعتراض کردن)، **souligner** (تأکید کردن)، **prétendre** (بدون مدرک ادعا کردن) یا **insinuer** (کنایه زدن / القا کردن).',
  // Emphasis
  '9eb5dfs': 'تأکید',
  // Put the spotlight on one element
  '0gkjlgd': 'برجسته کردن یک عنصر',
  // French stresses one element by framing it with c’est … qui / que, by a ce qui / ce que … c’est sentence, or by
  bwcjfh3:
    'فرانسوی یک عنصر را با قالب c’est … qui / que، با جملهٔ ce qui / ce que … c’est یا با جابه‌جایی (dislocation) برجسته می‌کند: عنصر در آغاز یا پایان جمله جدا می‌شود و با ضمیر بازگرفته می‌شود.',
  // The cleft sentence frames one element between a presentative (**c’est**, **ce sont**) and a relative pronoun.
  '89abrgw':
    'جملهٔ شکافته یک عنصر را میان یک معرفی‌کننده (**c’est**، **ce sont**) و یک ضمیر موصولی قرار می‌دهد. **Qui** برای فاعل و **que** برای مفعول یا متمم است. عنصر برجسته‌شده گزینه‌های دیگر را کنار می‌زند: C’est Louis Jouvet qui a créé ces pièces (و نه کس دیگری).',
  // with a preposition
  '0nhc35e': 'با یک حرف اضافه',
  // plural noun (careful writing)
  eyk9ly1: 'اسم جمع (نوشتار دقیق)',
  // It was Louis Jouvet who created these plays.
  '0rqxnw5': 'این Louis Jouvet بود که این نمایشنامه‌ها را روی صحنه آورد.',
  // It was Giraudoux’s plays that Jouvet created.
  '6xsijqg': 'این نمایشنامه‌های Giraudoux بود که Jouvet روی صحنه آورد.',
  // To stress an idea in a longer sentence, put it after **c’est** and introduce it with **ce qui** (subject), **c
  mdey2wj:
    'برای تأکید بر یک ایده در جملهٔ بلندتر، آن را پس از **c’est** بگذارید و با **ce qui** (فاعل)، **ce que** (مفعول) یا **ce dont** (فعلی با de) معرفی کنید: Ce qui m’intéresse, c’est la musique. پس از ce dont … c’est حرف اضافهٔ de بازمی‌گردد: Ce dont j’ai besoin, c’est de temps.',
  // What matters is taking part.
  ohxtabh: 'آنچه مهم است، شرکت کردن است.',
  // What I want is some peace.
  t8txy28: 'آنچه می‌خواهم، کمی آرامش است.',
  // What I need is time.
  '8d077yz': 'آنچه به آن نیاز دارم، زمان است.',
  // A **dislocation** detaches an element at the beginning (left) or at the end (right) of the sentence. A pronoun
  u2vp76x:
    '**Dislocation** عنصری را در آغاز (چپ) یا پایان (راست) جمله جدا می‌کند. ضمیری آن را در داخل بند بازمی‌گیرد. در گفتار بسیار رایج است و در نوشتار نیز برای تأکید به کار می‌رود.',
  // Left and right dislocation.
  '1joyu74': 'جابه‌جایی چپ و راست.',
  // Right
  oh7fpcr: 'راست',
  // Pack a verb into a noun
  i3teece: 'فشردن یک فعل در قالب اسم',
  // Nominalisation turns a verb or an adjective into a noun. It makes written French denser and is typical of arti
  '7msb2zv':
    'اسمی‌سازی (nominalisation) یک فعل یا صفت را به اسم تبدیل می‌کند. فرانسوی نوشتاری را متراکم‌تر می‌کند و ویژگی مقاله‌ها، گزارش‌ها و تیترهاست.',
  // What nominalisation does
  '791uyf0': 'اسمی‌سازی چه می‌کند؟',
  // A nominalisation changes a word that is not a noun into a noun. It is particularly used in written language: i
  jx0ecrd:
    'اسمی‌سازی واژه‌ای را که اسم نیست به اسم تبدیل می‌کند. به‌ویژه در زبان نوشتاری به کار می‌رود: جمله را کوتاه و تراکم متن را بیشتر می‌کند. یک جملهٔ فعلی به گروه اسمی تبدیل می‌شود که می‌تواند فاعل بند جدیدی باشد.',
  // From a sentence with a verb to a noun phrase.
  xmsk699: 'از جملهٔ فعلی به گروه اسمی.',
  // Verbal sentence
  nhv81mo: 'جملهٔ فعلی',
  // How the noun is formed
  '8j77srv': 'اسم چگونه ساخته می‌شود؟',
  // Many nouns are formed with a suffix: **-ation / -ion** (aggravation, opposition), **-ment** (aboutissement, dé
  ppyxqo1:
    'بسیاری از اسم‌ها با پسوند ساخته می‌شوند: **-ation / -ion** (aggravation, opposition)، **-ment** (aboutissement, développement) و **-ée** (flambée). برخی دیگر ریشهٔ ساده هستند (le report, le recul, l’essor) یا مصدری که به‌عنوان اسم به کار می‌رود (le coucher). فرانسوی نمی‌تواند هر مصدری را اسمی کند: می‌گوییم le coucher اما نه le dormir.',
  // The course of the meeting was long.
  '8uzi8a5': 'روند جلسه طولانی بود.',
  // The emergence of this party upset the political scene.
  x6nd8fu: 'پیدایش این حزب صحنهٔ سیاسی را دگرگون کرد.',
  // Nominalisations are typical of the press and of formal writing; in speech, prefer the verb. Adjectives can be
  lt1rdvu:
    'اسمی‌سازی ویژگی مطبوعات و نوشتار رسمی است؛ در گفتار، فعل را ترجیح دهید. صفت‌ها نیز می‌توانند اسمی شوند: pauvre → le pauvre، beau → le beau.',
  // Acronyms and institution names
  '3x5kn62': 'سرواژه‌ها و نام نهادها',
  // Read and write UE, BCE, SNCF and ONG
  yl6kcjz: 'خواندن و نوشتن UE، BCE، SNCF و ONG',
  // Institutions are named by acronyms. A sigle is read letter by letter, an acronyme as a word. The acronym takes
  llp7hvt:
    'نهادها با سرواژه‌ها نامیده می‌شوند. Sigle حرف‌به‌حرف خوانده می‌شود و acronyme مانند یک واژه. سرواژه جنسیت اسم اصلی نام کامل را می‌گیرد و s جمع نمی‌گیرد.',
  // Sigle or acronyme?
  '5g9i3up': 'Sigle یا acronyme؟',
  // A **sigle** is read letter by letter: SNCF is read “ès-ène-cé-èf”. An **acronyme** is pronounced as a word: OT
  '748uf2k':
    '**Sigle** حرف‌به‌حرف خوانده می‌شود: SNCF به صورت «ès-ène-cé-èf» خوانده می‌شود. **Acronyme** مانند یک واژه تلفظ می‌شود: OTAN، Unesco، Medef. برخی کوته‌نوشت‌ها بسته به گوینده به هر دو صورت خوانده می‌شوند: ONU، PIB.',
  // Sigle or acronyme.
  '2i3gqmw': 'Sigle یا acronyme.',
  // letters
  u4eihiq: 'حرف‌به‌حرف',
  // a word
  '4qtrnh0': 'به‌صورت یک واژه',
  // Gender and plural
  vt9p0d5: 'جنسیت و جمع',
  // The acronym takes the **gender of the core noun** of the full name: la SNCF (société), le CIO (comité), la BCE
  i0n9kcc:
    'سرواژه **جنسیت اسم اصلی** نام کامل را می‌گیرد: la SNCF (société)، le CIO (comité)، la BCE (banque)، le FBI (bureau)، la CIA (agence). سرواژه‌ها در فرانسوی **s جمع نمی‌گیرند**: des ONG، des BD، des CD.',
  // The ECB has raised its rates.
  m8mx9f3: 'بانک مرکزی اروپا (BCE) نرخ‌های خود را افزایش داد.',
  // The IOC chose the city.
  '98wvwdl': 'کمیتهٔ بین‌المللی المپیک (CIO) شهر را انتخاب کرد.',
  // Several NGOs protested.
  m8993zw: 'چند سازمان غیردولتی (ONG) اعتراض کردند.',
  // ✗ le BCE  ✓ la BCE (banque is feminine)
  fxia8b2: '✗ le BCE  ✓ la BCE (واژهٔ banque مؤنث است)',
  // Writing acronyms and institution names
  '6pzuew4': 'نگارش سرواژه‌ها و نام نهادها',
  // The recommended style is capital letters without full stops: CNES, RATP, UE. The trend is to drop the stops ev
  egwd8td:
    'شیوهٔ توصیه‌شده حروف بزرگ بدون نقطه است: CNES، RATP، UE. گرایش کلی به حذف نقطه‌ها حتی در سرواژه‌های حرف‌به‌حرف است (IVG، SOS). سرواژه‌های بسیار رایج با تلفظ آسان را می‌توان فقط با حرف اول بزرگ نوشت: Unesco، Euratom. خود نهادها با حرف بزرگ در واژهٔ اول نوشته می‌شوند: l’Assemblée nationale، le Conseil constitutionnel (شیوهٔ رایج نگارشی).',
  // In a text
  j2gt7l2: 'در متن',
  // The first time, write the full name and put the acronym in brackets: la Banque centrale européenne (BCE). Afte
  wj130ux:
    'بار اول نام کامل را بنویسید و سرواژه را در پرانتز بگذارید: la Banque centrale européenne (BCE). پس از آن، سرواژه به‌تنهایی کافی است.',
  // Structuring an argument
  '5xlvcmn': 'ساختاردهی یک استدلال',
  // Defend a thesis and answer the other side
  '0fl9nhl': 'دفاع از یک مدعا و پاسخ به طرف مقابل',
  // An argument consists of a thesis and the arguments that support it. Connectors mark the steps: listing, opposi
  xjoy6rx:
    'یک استدلال از یک مدعا (thèse) و برهان‌هایی که از آن پشتیبانی می‌کنند تشکیل شده است. ربط‌دهنده‌ها گام‌ها را نشانه‌گذاری می‌کنند: برشمردن، تقابل، امتیاز و نتیجه‌گیری. یک مثال نقض برای رد کردن یک مدعای کلی کافی است.',
  // The parts of an argument
  '6gfh02a': 'بخش‌های یک استدلال',
  // An argumentation has a **conclusion** and one or more supporting elements, the **prémisses** or **arguments**.
  g61uxyb:
    'یک استدلال (argumentation) یک **نتیجه‌گیری (conclusion)** و یک یا چند عنصر پشتیبان به نام **مقدمات (prémisses)** یا **برهان‌ها (arguments)** دارد. برهان‌هایی در حمایت از یک **مدعا (thèse)** یا علیه آن ارائه می‌دهد و در برابر **رد (réfutation)** گشوده می‌ماند. یک برهان می‌تواند بر مثال عینی، مقایسه یا اعتبار نویسنده‌اش (**argument d’autorité**) تکیه کند. **مثال نقض (contre-exemple)** مدعا را با نشان دادن موردی متناقض رد می‌کند.',
  // The vocabulary of an argument.
  '7istkxo': 'واژگان استدلال.',
  // What it is
  t4z3zq2: 'چیست؟',
  // the position defended
  '0af8pid': 'موضعی که از آن دفاع می‌شود',
  // a reason that supports it
  lifjzm2: 'دلیلی که از آن پشتیبانی می‌کند',
  // a case that contradicts a claim
  '2ay4qfk': 'موردی که ادعایی را نقض می‌کند',
  // proof that a claim is wrong
  fssd1jw: 'اثبات نادرست بودن یک ادعا',
  // Connectors that structure the line of reasoning
  cw4eiho: 'ربط‌دهنده‌هایی که خط استدلال را می‌سازند',
  // A **connecteur** is a word or phrase that links two propositions. In an argument, connectors tell the listener
  qx5yf98:
    '**Connecteur** واژه یا عبارتی است که دو گزاره را به هم پیوند می‌دهد. در یک استدلال، ربط‌دهنده‌ها به شنونده می‌گویند هر گام چه می‌کند: نکته‌ها را **برمی‌شمارد**، ادعایی را **به تقابل می‌کشد** یا **محدود می‌کند**، یا **نتیجه‌گیری می‌کند**.',
  // list the points
  '0p3joi3': 'برشمردن نکته‌ها',
  // Admittedly this plan is ambitious; however, it remains realistic.
  lla3pxj: 'مسلماً این طرح بلندپروازانه است؛ با این حال، واقع‌بینانه باقی می‌ماند.',
  // In the first place, the budget; secondly, the schedule.
  wwt56ay: 'در وهلهٔ اول، بودجه؛ در وهلهٔ دوم، زمان‌بندی.',
  // Taking a position
  '0jr65nk': 'موضع‌گیری کردن',
  // Verbs show how you stand towards an idea: **étayer** (to support), **réfuter** (to refute), **nuancer** (to qu
  t0v0odo:
    'فعل‌ها موضع شما را در برابر یک ایده نشان می‌دهند: **étayer** (پشتیبانی و مستدل کردن)، **réfuter** (رد کردن)، **nuancer** (تعدیل کردن)، **contester** (به چالش کشیدن)، **cautionner** (تأیید و حمایت کردن)، **dénoncer** (محکوم / افشا کردن)، **trancher** (فیصله دادن) و **plaider en faveur de** (دفاع کردن از).',
  // In a debate
  xzaknsc: 'در یک مناظره',
  // The **modérateur** gives the floor, each **orateur** has a fixed **temps de parole**, and a **réplique** answe
  vcbh1f4:
    '**Modérateur** (مجری) نوبت صحبت می‌دهد، هر **orateur** (سخنران) یک **temps de parole** (زمان صحبت) مشخص دارد و **réplique** پاسخی است به آنچه همین الان گفته شد.',
};

export default FR_C21_GRAMMAR_FA;
