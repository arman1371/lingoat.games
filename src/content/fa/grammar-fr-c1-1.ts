import type { Dict } from './translate';

/** Persian text of the FR-C1-1 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_C11_GRAMMAR_FA: Dict = {
  // Connectors: cause, consequence, addition
  '4t3z5ly': 'ربط‌دهنده‌ها: علت، نتیجه، افزودن',
  // How do I link reasons, results and extra arguments precisely?
  usuuab6: 'چگونه دلایل، نتایج و استدلال‌های اضافی را دقیق به هم پیوند دهیم؟',
  // At C1 you choose the connector for the register and for the grammar around it. Cause: car, parce que, puisque,
  l454o3h:
    'در سطح C1، ربط‌دهنده را بر اساس سطح زبان و ساختار دستوری پیرامون آن انتخاب می‌کنید. علت: car، parce que، puisque، comme و étant donné que با بند (جمله‌واره) می‌آیند؛ grâce à، à cause de، en raison de و faute de با اسم می‌آیند. نتیجه: donc، par conséquent، c’est pourquoi، si bien que. افزودن: de plus، en outre، par ailleurs.',
  // French has several ways to say “because”, and they are not interchangeable. **Parce que** is the neutral answe
  ino0px2:
    'زبان فرانسوی چند روش برای بیان «زیرا / چون» دارد که جایگزین یکدیگر نیستند. **Parce que** پاسخ خنثی به پرسش *pourquoi ?* است. **Car** بیشتر نوشتاری است: دو بند را به هم وصل می‌کند و هرگز در آغاز جمله نمی‌آید. **Puisque** دلیلی را بیان می‌کند که شنونده از پیش می‌داند یا می‌پذیرد. **Comme** جمله را آغاز می‌کند و **étant donné que** گزینه‌ای رسمی است.',
  // Connectors that introduce a reason (followed by a clause).
  vip3x4o: 'ربط‌دهنده‌هایی که دلیل را معرفی می‌کنند (همراه با بند).',
  // How it behaves
  tqo22gz: 'نحوهٔ کاربرد',
  // answers pourquoi; works in speech and writing
  ijjyltm: 'پاسخ به pourquoi؛ هم در گفتار و هم در نوشتار کاربرد دارد',
  // written; joins two clauses with a comma before it
  gnf1sln: 'نوشتاری؛ دو بند را با ویرگول پیش از خود به هم وصل می‌کند',
  // the reason is already known or obvious
  zclk6n2: 'دلیل از پیش شناخته‌شده یا بدیهی است',
  // opens the sentence; the main clause follows
  cqk7oms: 'جمله را آغاز می‌کند؛ بند اصلی پس از آن می‌آید',
  // formal; the reason is a given fact
  '61r1fjb': 'رسمی؛ دلیل یک واقعیت مفروض است',
  // Before a **noun group** you need a preposition instead: **grâce à** (the cause has a good effect), **à cause d
  lqfrdzm:
    'پیش از یک **گروه اسمی** به جای آن به حرف اضافه نیاز دارید: **grâce à** (علت اثر مثبت دارد)، **à cause de** (اثر منفی یا سرزنش)، **en raison de** (خنثی و رسمی، رایج در اطلاعیه‌ها) و **faute de** (به‌دلیل نبودِ / کمبودِ).',
  // Connectors that introduce a reason (followed by a noun).
  '0rhmn7l': 'ربط‌دهنده‌هایی که دلیل را معرفی می‌کنند (همراه با اسم).',
  // Tone of the result
  so7k1dt: 'لحن نتیجه',
  // negative or blaming
  '5wxyamp': 'منفی یا سرزنش‌آمیز',
  // neutral, formal
  nm3i7yf: 'خنثی، رسمی',
  // something is missing
  '84rk283': 'چیزی کم یا غایب است',
  // Giving a result
  mqte4wo: 'بیان نتیجه',
  // To say what follows from a fact, use **donc** (neutral and short), **par conséquent** or **ainsi** (more forma
  mu4cevy:
    'برای بیان آنچه از یک واقعیت نتیجه می‌شود، از **donc** (خنثی و کوتاه)، **par conséquent** یا **ainsi** (رسمی‌تر)، **c’est pourquoi** (نتیجهٔ آنچه همین الان گفتید) یا **si bien que** (نتیجه‌ای که در همان جمله بیان می‌شود) استفاده کنید. پس از همهٔ این‌ها وجه اخباری (indicatif) می‌آید.',
  // Connectors that introduce a result.
  '0u1t08t': 'ربط‌دهنده‌هایی که نتیجه را معرفی می‌کنند.',
  // movable: before or after the verb
  pmtq7db: 'قابل جابه‌جایی: پیش یا پس از فعل',
  // after a full stop or a semicolon, with a comma
  ze0q265: 'پس از نقطه یا نقطه‌ویرگول، همراه با ویرگول',
  // at the start of a new clause
  '9d7cscb': 'در آغاز یک بند جدید',
  // joins two clauses in one sentence
  r5aagal: 'دو بند را در یک جمله به هم وصل می‌کند',
  // Donc moves
  gkq4n9x: 'جایگاه donc متغیر است',
  // Donc is an adverb, so it can sit after the verb: *Il a donc décidé de publier.* The other connectors stay in f
  '2ew02uq':
    'Donc یک قید است، بنابراین می‌تواند پس از فعل بیاید: *Il a donc décidé de publier.* سایر ربط‌دهنده‌ها در ابتدای بند می‌مانند.',
  // Adding an argument and explaining
  sahizx2: 'افزودن استدلال و توضیح دادن',
  // To stack arguments, use **de plus**, **en outre** (more formal), **par ailleurs** (a different side of the que
  dyh2nc9:
    'برای افزودن استدلال‌ها به یکدیگر، از **de plus**، **en outre** (رسمی‌تر)، **par ailleurs** (جنبهٔ دیگری از موضوع) یا **de surcroît** (ادبی) استفاده کنید. این‌ها معمولاً جمله را آغاز می‌کنند و پس از آن‌ها ویرگول می‌آید. **En effet** کارکرد متفاوتی دارد: توضیح یا اثباتِ آنچه همین الان گفتید را معرفی می‌کند.',
  // The article is well documented. What is more, it cites varied sources.
  kro1om4: 'مقاله به‌خوبی مستند شده است. افزون بر این، به منابع متنوعی استناد می‌کند.',
  // This report is excellent; besides, it is very well illustrated.
  '2m1j8uj': 'این گزارش عالی است؛ علاوه بر این، بسیار خوب تصویرسازی شده است.',
  // The video is fake. Indeed, it was edited.
  vhjtygt: 'این ویدئو جعلی است. در واقع، دستکاری شده است.',
  // Another argument
  tu5hazr: 'استدلالی دیگر',
  // The proof of what I said
  ifzbqaj: 'اثبات آنچه گفتم',
  // What follows from it
  auwrobt: 'آنچه از آن نتیجه می‌شود',
  // Hypotheses with si
  '9vhb8fz': 'فرضیه‌ها با si',
  // How do I say what would happen, or would have happened, if …?
  c7a2q7f: 'چگونه بگوییم اگر … چه اتفاقی می‌افتاد یا می‌افتد؟',
  // A hypothesis has two parts, and the tenses are paired. A real condition is si + présent, with the présent, the
  a8buasy:
    'هر فرضیه دو بخش دارد و زمان‌ها در آن جفت می‌شوند. شرط واقعی با si + présent ساخته می‌شود و در بخش نتیجه présent، futur یا impératif می‌آید. شرط خیالی با si + imparfait و conditionnel présent می‌آید. فرصت ازدست‌رفته با si + plus-que-parfait و conditionnel passé بیان می‌شود. پس از خودِ si هرگز futur یا conditionnel نمی‌آید.',
  // Three kinds of condition
  iu9ebit: 'سه نوع شرط',
  // French pairs the tense of the **si-clause** with the tense of the **result**. The first part is always in the
  tbc38y9:
    'زبان فرانسوی زمان **بند si** را با زمان **نتیجه** جفت می‌کند. بخش اول همیشه در وجه اخباری (indicatif) است و این *نتیجه* است که وجه شرطی (conditionnel) می‌گیرد. این سه جفت را به‌صورت یکپارچه یاد بگیرید.',
  // The three pairs.
  d0sr2p3: 'سه جفت زمانی.',
  // Si-clause
  v5e4wyv: 'بند si',
  // Two orders
  bezpcw6: 'دو ترتیب جمله',
  // The si-clause can come second: *Je deviendrais bénévole si j’avais le temps.* The tenses stay the same; only t
  d59xauv:
    'بند si می‌تواند در بخش دوم بیاید: *Je deviendrais bénévole si j’avais le temps.* زمان‌ها همان می‌مانند؛ فقط ویرگول حذف می‌شود. پیش از *il* و *ils*، واژهٔ **si** به **s’** تبدیل می‌شود (*s’il*، *s’ils*)، اما پیش از *elle* تغییر نمی‌کند.',
  // Building the conditional
  y977nx0: 'ساختن وجه شرطی (conditionnel)',
  // The **conditionnel présent** takes the stem of the future (*voter-*, *pourr-*, *ser-*) and the endings of the
  fda087v:
    '**Conditionnel présent** از ریشهٔ آینده (*voter-*، *pourr-*، *ser-*) و شناسه‌های imparfait ساخته می‌شود: **-ais, -ais, -ait, -ions, -iez, -aient**. **Conditionnel passé** از شکل شرطی **avoir** یا **être** به‌اضافهٔ اسم مفعول ساخته می‌شود: *j’aurais voté*، *elle serait venue*، *je me serais engagé*.',
  // Conditionnel présent and passé.
  l43lxr8: 'Conditionnel présent و passé.',
  // The si-clause of a missed chance uses the **plus-que-parfait**: the imparfait of the auxiliary plus the partic
  voa7vq0:
    'بند si برای فرصت ازدست‌رفته از **plus-que-parfait** استفاده می‌کند: imparfait فعل کمکی به‌اضافهٔ اسم مفعول (*j’avais su, elle était partie, nous nous étions mobilisés*).',
  // Other ways to set a condition
  cepc8p0: 'روش‌های دیگر بیان شرط',
  // **Au cas où** expresses a precaution against a possibility and is followed by the **conditionnel**. **Sauf si*
  zea5gw8:
    '**Au cas où** احتیاط در برابر یک احتمال را بیان می‌کند و پس از آن **conditionnel** می‌آید. **Sauf si** تنها موردی را بیان می‌کند که گفتهٔ شما را نقض می‌کند و با وجه اخباری (indicatif) می‌آید. **À condition que** و **à moins que** با **subjonctif** می‌آیند.',
  // I am taking an umbrella in case it rains.
  nzz0u0p: 'چتر برمی‌دارم برای این‌که مبادا باران ببارد.',
  // We will go to the march, unless the weather is too bad.
  j5t9r2t: 'به راهپیمایی می‌رویم، مگر این‌که هوا بیش از حد بد باشد.',
  // I will come on condition that you help me.
  '5zieoum': 'به شرطی می‌آیم که به من کمک کنی.',
  // It can really happen
  wirk4ok: 'واقعاً می‌تواند رخ دهد',
  // It is imagined or unlikely
  '0prta5l': 'خیالی یا بعید است',
  // It is too late
  '7mkq6qm': 'دیگر دیر شده است',
  // Prefixes and suffixes
  s5ja6m1: 'پیشوندها و پسوندها',
  // How do I build and decode words like injuste, égalité, marginaliser?
  d8fq0uu: 'چگونه واژه‌هایی مانند injuste، égalité و marginaliser را بسازیم و رمزگشایی کنیم؟',
  // Many C1 words are built from a base plus a prefix or suffix. Prefixes change the meaning: in- (im-, il-, ir-)
  bw2b7xr:
    'بسیاری از واژه‌های سطح C1 از یک پایه همراه با پیشوند یا پسوند ساخته می‌شوند. پیشوندها معنا را تغییر می‌دهند: in- (و شکل‌های im-، il-، ir-) و dé(s)- معنای متضاد می‌سازند، anti- به معنای «ضد» است، و sous- و sur- به معنای «زیر / کم» و «روی / بیش از حد» هستند. پسوندها نقش دستوری واژه را تغییر می‌دهند: -ité، -tion، -isme، -ment و -ance اسم می‌سازند، -able و -if صفت می‌سازند، و -iser فعل می‌سازد. پسوند همچنین جنسیت اسم را به شما نشان می‌دهد.',
  // Prefixes that change the meaning
  tl10fgn: 'پیشوندهایی که معنا را تغییر می‌دهند',
  // The most useful prefix at C1 gives the **opposite**: **in-** (injuste, inacceptable). Its spelling follows the
  u6s8d53:
    'کاربردی‌ترین پیشوند در سطح C1 معنای **متضاد** می‌سازد: **in-** (injuste، inacceptable). املای آن تابع حرف بعدی است: **im-** پیش از b، m و p (*impossible*)، **il-** پیش از l (*illégal*) و **ir-** پیش از r (*irréel*). پیشوندهای **dé(s)-** و **mé-** نیز پایه را معکوس یا منفی می‌کنند (*désavantage*، *méconnaître*).',
  // Prefixes of this unit.
  b3l15bb: 'پیشوندهای این درس.',
  // not, the opposite
  '0rgyjds': 'نه، متضاد',
  // under / over
  zojg43v: 'زیر / بیش از حد',
  // ✗ inclusif = not inclusive.  ✓ In- is part of the root of inclusif: it means inclusive.
  afevxuq:
    '✗ inclusif = غیرفراگیر.  ✓ در inclusif، بخش in- جزئی از ریشه است و به معنای «فراگیر» است.',
  // Suffixes that make nouns, and give the gender
  '7vsj6nl': 'پسوندهایی که اسم می‌سازند و جنسیت را نشان می‌دهند',
  // A noun suffix tells you the gender. **-ité, -tion / -ation, -ance / -ence** and **-esse** make **feminine** no
  jgo4e4c:
    'پسوند اسمی جنسیت واژه را به شما می‌گوید. **-ité، -tion / -ation، -ance / -ence** و **-esse** اسم‌های **مؤنث** می‌سازند؛ **-isme، -ment** و **-age** اسم‌های **مذکر** می‌سازند. بنابراین می‌توانید پیش‌بینی کنید: *la tolérance*، *la discrimination* اما *le racisme*، *le traitement*.',
  // Noun suffixes.
  '8cu43hg': 'پسوندهای اسمی.',
  // Suffix
  n1ktfp3: 'پسوند',
  // Built from
  wlw2d23: 'ساخته‌شده از',
  // verb in -er
  clcd6k8: 'فعل با پایان -er',
  // verb or adjective
  dumqp2j: 'فعل یا صفت',
  // noun or adjective
  sge2z54: 'اسم یا صفت',
  // verb
  nenk9y9: 'فعل',
  // verb or noun
  ggneizc: 'فعل یا اسم',
  // Exceptions
  lp3t5qo: 'استثناها',
  // Gender rules have exceptions (*un silence* is masculine), but for the suffixes above they are very reliable. U
  tz83m0a:
    'قواعد جنسیت استثناهایی دارند (*un silence* مذکر است)، اما برای پسوندهای بالا بسیار قابل اعتمادند. هنگام برخورد با اسم‌های انتزاعی جدید از آن‌ها استفاده کنید.',
  // Suffixes that make adjectives and verbs
  ecjgd0j: 'پسوندهایی که صفت و فعل می‌سازند',
  // **-able / -ible** means “that can be …ed” (*acceptable*, *crédible*). **-if / -ive** describes a quality (*inc
  pvb2v7u:
    '**-able / -ible** به معنای «قابل …» است (*acceptable*، *crédible*). **-if / -ive** یک ویژگی را توصیف می‌کند (*inclusif*، *inclusive*). **-iser** و **-ifier** فعل‌هایی می‌سازند به معنای «… کردن» (*égal → égaliser*، *marginal → marginaliser*، *simple → simplifier*).',
  // This behaviour is unacceptable.
  o81ulvr: 'این رفتار غیرقابل‌قبول است.',
  // Salaries must be equalised.
  '8upla8d': 'حقوق‌ها باید برابر شوند.',
  // This school wants to be more inclusive.
  ut5693j: 'این مدرسه می‌خواهد فراگیرتر باشد.',
  // in- + base
  s6v3isf: 'in- + پایه',
  // The opposite
  aedjhij: 'متضاد',
  // base + -ité / -tion
  n7seki5: 'پایه + -ité / -tion',
  // A noun
  ir7okdk: 'یک اسم',
  // base + -iser
  keazoqs: 'پایه + -iser',
  // A verb meaning “make …”
  '31y2nv9': 'فعلی به معنای «… کردن»',
  // Concession: although, even if, despite
  luqdv31: 'امتیاز (تضاد ملایم): اگرچه، حتی اگر، با وجودِ',
  // How do I admit a fact and still defend my view?
  n4t17ym: 'چگونه واقعیتی را بپذیریم و همچنان از دیدگاه خود دفاع کنیم؟',
  // Concession admits a fact that seems to contradict your point, and then holds the point. Bien que and quoique a
  ehcc2ut:
    'ساختار امتیازی (concession) واقعیتی را می‌پذیرد که ظاهراً با نظر شما در تضاد است، اما نظر شما را حفظ می‌کند. پس از bien que و quoique وجه subjonctif می‌آید؛ پس از même si، alors que و tandis que وجه indicatif می‌آید. پس از malgré و en dépit de گروه اسمی می‌آید. Pourtant، cependant، néanmoins و toutefois قیدهایی هستند که دو جمله را به هم پیوند می‌دهند.',
  // Concession clauses: which mood?
  c0sfh0y: 'بندهای امتیازی: کدام وجه؟',
  // The conjunction decides the mood. **Bien que** and **quoique** (and the literary **encore que**) introduce a f
  qcy3mvb:
    'حرف ربط وجه فعل را تعیین می‌کند. **Bien que** و **quoique** (و شکل ادبی **encore que**) واقعیتی را که می‌پذیرید معرفی می‌کنند و فعل در **subjonctif** می‌آید. پس از **même si**، **alors que** و **tandis que** وجه **indicatif** می‌آید و **si** هرگز با futur یا conditionnel نمی‌آید.',
  // Concession conjunctions.
  '48hnhoy': 'حروف ربط امتیازی.',
  // noun group
  '5xumked': 'گروه اسمی',
  // Forming the subjonctif présent
  tqfuvd3: 'ساختن subjonctif présent',
  // For most verbs, take the **ils/elles** form of the present, drop **-ent**, and add **-e, -es, -e, -ent**; **no
  dj4hag6:
    'برای بیشتر فعل‌ها، شکل **ils/elles** زمان حال را بگیرید، **-ent** را بردارید و شناسه‌های **-e, -es, -e, -ent** را اضافه کنید؛ **nous** و **vous** شناسه‌های شبیه imparfait یعنی **-ions, -iez** را می‌گیرند. شمار اندکی از فعل‌ها بی‌قاعده‌اند: **être, avoir, aller, faire, pouvoir, savoir, vouloir**.',
  // Subjonctif présent.
  uobalus: 'Subjonctif présent.',
  // Pourtant, cependant, néanmoins
  voi1meu: 'Pourtant، cependant، néanmoins',
  // These adverbs link two sentences. **Pourtant** opens a statement that surprises after the first one; **cependa
  x0256m7:
    'این قیدها دو جمله را به هم وصل می‌کنند. **Pourtant** جمله‌ای را آغاز می‌کند که پس از جملهٔ اول غافلگیرکننده است؛ **cependant** و **néanmoins** رسمی‌ترند؛ **toutefois** اغلب پس از نخستین واژهٔ بند می‌آید. هیچ‌یک از این‌ها با subjonctif نمی‌آیند، چون حرف ربط نیستند.',
  // This cheese smells very strong. Yet it is delicious.
  g4c5xt2: 'این پنیر بوی بسیار تندی دارد. با این حال خوشمزه است.',
  // The dish is simple; nevertheless, it is excellent.
  pvdf19u: 'این غذا ساده است؛ با وجود این، عالی است.',
  // Although (a clause)
  '2pebhxg': 'اگرچه (همراه با بند)',
  // malgré + noun
  qbdmnzu: 'malgré + اسم',
  // Despite (a noun)
  gpmug2k: 'با وجودِ (همراه با اسم)',
  // pourtant + new sentence
  '89e5yl1': 'pourtant + جملهٔ جدید',
  // Yet (an adverb)
  zyv2mfe: 'با این حال (یک قید)',
  // How do I replace a place, a thing or a quantity, and combine two pronouns?
  xj8q8gi: 'چگونه مکان، شیء یا مقدار را جایگزین کنیم و دو ضمیر را کنار هم بیاوریم؟',
  // En replaces de + noun or a quantity; y replaces à, chez or dans + place or thing. Both stand before the verb.
  sgbwjm1:
    'En جایگزین de + اسم یا یک مقدار می‌شود؛ y جایگزین à، chez یا dans + مکان یا شیء می‌شود. هر دو پیش از فعل قرار می‌گیرند. وقتی دو ضمیر کنار هم می‌آیند، ترتیب ثابتی دارند: me، te، nous، vous، سپس le، la، les، سپس lui، leur، سپس y و در آخر en. پس از امر مثبت، این ضمیرها با خط تیره پس از فعل می‌آیند.',
  // What y and en replace
  u9sv9au: 'y و en جایگزین چه چیزی می‌شوند؟',
  // **En** takes the place of a group introduced by **de** (*parler de, avoir besoin de*), of a **partitive** (*du
  suxy8za:
    '**En** جایگزین گروهی با **de** (*parler de, avoir besoin de*)، یک **حرف تعریف بخشی (partitif)** (*du sport, des vitamines*) یا اسمی همراه با **مقدار** (*deux comprimés → j’en ai pris deux*) می‌شود. **Y** جایگزین **à, chez, dans, sur** + مکان یا شیء (*aller à la pharmacie, penser à son traitement*) می‌شود. برای شخص، **à** با **lui / leur** جایگزین می‌شود.',
  // En and y.
  oidrzqp: 'En و y.',
  // a partitive or a quantity
  mpi9t2r: 'حرف تعریف بخشی یا مقدار',
  // à / chez / dans + place
  '6vvvmj3': 'à / chez / dans + مکان',
  // à + person
  dfrfmir: 'à + شخص',
  // ✗ Je pense à lui.  ✓ for a person, but ✓ J’y pense for a thing.
  '88d38x1': '✗ Je pense à lui.  ✓ برای شخص درست است، اما برای شیء ✓ J’y pense به کار می‌رود.',
  // Two pronouns before the verb
  p0956fc: 'دو ضمیر پیش از فعل',
  // When two object pronouns appear together, the order never changes. Think of it as a ladder: **me / te / nous /
  uolpvx2:
    'وقتی دو ضمیر مفعولی کنار هم می‌آیند، ترتیب آن‌ها هرگز تغییر نمی‌کند. آن را مانند یک نردبان تصور کنید: نخست **me / te / nous / vous**، سپس **le / la / les**، سپس **lui / leur**، بعد **y** و در آخر همیشه **en**. پیش از واکه، me به **m’** و le و la به **l’** تبدیل می‌شوند.',
  // In a negative sentence, **ne** goes before the pronouns and **pas** after the verb: *Je ne lui en ai pas parlé
  o50ob3r:
    'در جملهٔ منفی، **ne** پیش از ضمیرها و **pas** پس از فعل می‌آید: *Je ne lui en ai pas parlé.*',
  // The positive imperative
  p9no559: 'امر مثبت',
  // After a positive command, the pronouns follow the verb, joined by hyphens: **direct** (le, la, les) first, the
  lltgzqk:
    'پس از امر مثبت، ضمیرها با خط تیره پس از فعل می‌آیند: نخست **مفعول مستقیم** (le, la, les)، سپس **moi / toi / lui / nous / vous / leur** و بعد **y / en**. Moi و toi پیش از en به **m’ / t’** تبدیل می‌شوند: *donnez-m’en, vas-y, parlez-en*. در امر منفی، ترتیب معمول بازمی‌گردد: *ne leur en parlez pas*.',
  // You have symptoms? Talk to your doctor about it.
  '4q6z13w': 'علائم دارید؟ درباره‌اش با پزشکتان صحبت کنید.',
  // Give it to me, please.
  '4b6tqeb': 'لطفاً آن را به من بدهید.',
  // Do not tell them about it!
  mgyce4r: 'درباره‌اش به آن‌ها نگو!',
  // Statement: lui before en
  jf0mxcj: 'جملهٔ خبری: lui پیش از en',
  // Positive command: after the verb
  '07hk4qd': 'امر مثبت: پس از فعل',
  // Negative command: before the verb again
  ekqj6c8: 'امر منفی: دوباره پیش از فعل',
  // Subjunctive: wish, need, feeling, doubt
  we9stph: 'وجه التزامی (subjonctif): خواسته، ضرورت، احساس، تردید',
  // When do I need the subjonctif after que, and when not?
  '8lgxbsd': 'چه زمانی پس از que به subjonctif نیاز داریم و چه زمانی نه؟',
  // The subjonctif follows a clause that expresses will, necessity, feeling or doubt, when the subject of the seco
  ums3pa4:
    'Subjonctif پس از بندی می‌آید که اراده، ضرورت، احساس یا تردید را بیان می‌کند، به شرط آن‌که فاعل فعل دوم متفاوت باشد. اگر فاعل یکسان بماند، فرانسوی از مصدر استفاده می‌کند. بندی که قطعیت یا واقعیتی را بیان می‌کند، وجه اخباری (indicatif) را حفظ می‌کند. Penser que و croire que وجه اخباری می‌گیرند، اما در جملهٔ منفی یا پرسشی که تردید دارد به subjonctif می‌روند.',
  // What triggers the subjonctif
  '55bvmk6': 'چه چیزهایی subjonctif را فعال می‌کنند؟',
  // The **subjonctif** is not a tense but a **mood**: it presents the action as wished, needed, felt or doubted ra
  '2gpy37p':
    '**Subjonctif** یک زمان نیست، بلکه یک **وجه** است: عمل را به‌صورت خواسته‌شده، ضروری، احساس‌شده یا مورد تردید نشان می‌دهد، نه به‌عنوان یک واقعیت مسلم. چهار گروه از عبارت‌ها آن را می‌طلبند.',
  // Triggers of the subjonctif.
  '3550f5e': 'محرک‌های subjonctif.',
  // Family
  jcit5ne: 'گروه',
  // Will, order, advice
  ybth2qv: 'اراده، دستور، توصیه',
  // Doubt, improbability
  knk1163: 'تردید، بعید بودن',
  // When the person who wishes, feels or doubts is also the person who acts, French drops **que** and uses the **i
  p2zjajv:
    'وقتی کسی که می‌خواهد، احساس می‌کند یا تردید دارد همان کسی است که عمل را انجام می‌دهد، فرانسوی **que** را حذف می‌کند و از **مصدر** استفاده می‌کند. مقایسه کنید: *Je veux partir* (می‌خواهم بروم) با *Je veux que tu partes* (می‌خواهم که تو بروی). برای ضرورت، *il faut* هر دو را می‌پذیرد: *il faut partir* (به‌طور کلی) یا *il faut que tu partes* (شخص مشخص).',
  // Infinitive
  bhuoc97: 'مصدر',
  // Different subject
  pa3r1rp: 'فاعل متفاوت',
  // Il faut + infinitive
  h856x9e: 'Il faut + مصدر',
  // Certainty keeps the indicative
  cn68ykt: 'قطعیت وجه اخباری را حفظ می‌کند',
  // Expressions of **certainty** and **report** state a fact: *je sais que, il est évident que, je pense que, il m
  web8nc9:
    'عبارت‌های **قطعیت** و **گزارش** یک واقعیت را بیان می‌کنند: *je sais que, il est évident que, je pense que, il me semble que, il est clair que*. این‌ها با **indicatif** می‌آیند. اما *je ne pense pas que* و *penses-tu que… ?* تردید را نشان می‌دهند، بنابراین **subjonctif** می‌گیرند.',
  // I think the mayor is right.
  b4g9ny9: 'فکر می‌کنم حق با شهردار است.',
  // I do not think this project is useful.
  j5yh1ga: 'فکر نمی‌کنم این پروژه مفید باشد.',
  // It is obvious that we must act quickly.
  hlnl3pd: 'بدیهی است که باید سریع اقدام کنیم.',
  // Irregular subjunctives
  i9jg1i2: 'فعل‌های بی‌قاعده در subjonctif',
  // Learn the main irregular forms by heart: **être** (sois, soit, soyons), **avoir** (aie, ait, ayons), **aller**
  '1mj86zo':
    'شکل‌های بی‌قاعدهٔ اصلی را از بر کنید: **être** (sois, soit, soyons)، **avoir** (aie, ait, ayons)، **aller** (aille, allions)، **faire** (fasse)، **pouvoir** (puisse)، **savoir** (sache)، **vouloir** (veuille). بقیهٔ فعل‌ها از قاعده‌ای پیروی می‌کنند که در درس امتیاز دیدید.',
  // Avoiding repetition: celui, ce qui, dont
  sjwsc2j: 'پرهیز از تکرار: celui، ce qui، dont',
  // How do I refer back to a noun or an idea without repeating it?
  dtlxytv: 'چگونه بدون تکرار به یک اسم یا ایده ارجاع دهیم؟',
  // A C1 text avoids repeating a word. Celui, celle, ceux and celles replace a noun and are completed by de, qui,
  kuk1cie:
    'یک متن در سطح C1 از تکرار واژه پرهیز می‌کند. Celui، celle، ceux و celles جایگزین اسم می‌شوند و با de، qui، que، où یا -ci / -là کامل می‌شوند. Ce qui، ce que، ce dont و ce à quoi یک ایده را خلاصه می‌کنند. پس از حرف اضافه، ضمیرهای موصولی به lequel، auquel، duquel تبدیل می‌شوند؛ dont جایگزین de + اسم می‌شود. Le premier … le second، ce dernier و celui-ci نیز به پیگیری آنچه گفته‌اید کمک می‌کنند.',
  // These demonstrative pronouns stand for a noun you have just used and agree with it in **gender and number**. T
  hdffqap:
    'این ضمیرهای اشاره جایگزین اسمی می‌شوند که به‌تازگی به کار برده‌اید و در **جنسیت و شمار** با آن مطابقت می‌کنند. آن‌ها هرگز تنها نمی‌آیند: به **de** (*celui de mon frère*)، یک بند موصولی (*celle que j’aime, ceux qui habitent ici*) یا جزءهای **-ci / -là** (*celui-ci* = این یکی، دومی؛ *celui-là* = آن یکی، اولی) نیاز دارند.',
  // Celui and its forms.
  wznezqc: 'Celui و شکل‌های آن.',
  // With
  aqttooh: 'همراه با',
  // To sum up an **idea** or a thing without a noun, use **ce** + a relative pronoun. The pronoun follows the func
  '43yjgov':
    'برای خلاصه کردن یک **ایده** یا چیزی بدون ذکر اسم، از **ce** + ضمیر موصولی استفاده کنید. ضمیر تابع نقش دستوری است: **ce qui** فاعل است (*ce qui compte*)، **ce que** مفعول مستقیم است (*ce que tu dis*)، **ce dont** با فعلی می‌آید که **de** می‌گیرد (*ce dont j’ai besoin*) و **ce à quoi** با **à** می‌آید (*ce à quoi je pense*).',
  // Summing up an idea.
  btkjksv: 'خلاصه کردن یک ایده.',
  // Relative pronouns after a preposition
  zcp2689: 'ضمیرهای موصولی پس از حرف اضافه',
  // When the relative pronoun follows a preposition, a person usually needs **qui** (*la personne à qui je parle*)
  d65rsru:
    'وقتی ضمیر موصولی پس از حرف اضافه می‌آید، برای شخص معمولاً **qui** (*la personne à qui je parle*) و برای شیء **lequel, laquelle, lesquels, lesquelles** به کار می‌رود. با **à** ادغام می‌شوند: **auquel, auxquels, auxquelles**؛ با **de**: **duquel, desquels, desquelles**. اما **dont** جایگزین **de + اسم** برای هم اشخاص و هم اشیاء می‌شود. **Où** جایگزین مکان یا زمان می‌شود.',
  // à + noun
  '41c6u28': 'à + اسم',
  // Ordering ideas
  fa66bx7: 'ساماندهی ایده‌ها',
  // To keep track of two things: *le premier … le second* (or *l’un … l’autre*). *Ce dernier* and *celui-ci* point
  nh97iym:
    'برای پیگیری دو چیز: *le premier … le second* (یا *l’un … l’autre*). *Ce dernier* و *celui-ci* به آخرین مورد ذکرشده اشاره می‌کنند.',
  // Highlighting with c’est … qui / que
  ogmzzyv: 'تأکید با c’est … qui / que',
  // How do I put one word or idea in the spotlight?
  '6vhgeh1': 'چگونه یک واژه یا ایده را برجسته کنیم؟',
  // French puts an element in the spotlight with a frame rather than by stress. C’est … qui highlights a subject a
  '4kfugot':
    'زبان فرانسوی به‌جای تکیهٔ صوتی، یک عنصر را با قالب دستوری برجسته می‌کند. C’est … qui فاعل را و c’est … que مفعول، مکان یا زمان را برجسته می‌کند. Ce qui، ce que و ce dont … c’est کل یک بند را برجسته می‌کنند. جابه‌جایی (dislocation) واژه‌ای را به آغاز یا پایان جمله می‌برد و با ضمیر تکرار می‌کند. این ساختارها در گفتار و نقدها رایج‌اند.',
  // C’est … qui and c’est … que
  d401afp: 'C’est … qui و c’est … que',
  // Put the word to highlight between **c’est** and **qui / que**. **Qui** is used when the highlighted word is th
  vjvtjis:
    'واژه‌ای را که می‌خواهید برجسته کنید میان **c’est** و **qui / que** بگذارید. **Qui** زمانی به کار می‌رود که واژهٔ برجسته‌شده **فاعل** فعل بعدی باشد (*C’est le réalisateur qui a choisi cette musique*). **Que** برای **مفعول** (*C’est ce film que j’ai préféré*) و برای **مکان یا زمان** (*C’est à Cannes que le film a été présenté*) به کار می‌رود. با فاعل جمع: **ce sont … qui**. پس از c’est، شخص با ضمیر تأکیدی می‌آید: *c’est moi / toi / elle / eux qui*.',
  // Cleft sentences.
  th17ppk: 'جمله‌های شکافته (تأکیدی).',
  // plural subject
  rzar13j: 'فاعل جمع',
  // Ce qui … c’est: highlighting a whole clause
  '98z1sxz': 'Ce qui … c’est: برجسته‌سازی کل یک بند',
  // To highlight a clause, start with **ce qui** (subject), **ce que** (object) or **ce dont / ce à quoi** (with d
  fb0kvs3:
    'برای برجسته کردن یک بند، با **ce qui** (فاعل)، **ce que** (مفعول) یا **ce dont / ce à quoi** (با de / à) آغاز کنید و با **c’est** + عنصر برجسته‌شده ببندید: *Ce qui m’a plu, c’est la mise en scène.* *Ce que je retiens, c’est l’émotion.* *Ce dont je me souviens, c’est de la dernière scène.*',
  // What matters is the message.
  '3w9tc19': 'آنچه مهم است، پیام است.',
  // What I admire is his courage.
  ss3uqxy: 'آنچه تحسین می‌کنم، شجاعت اوست.',
  // What I need is inspiration.
  jgwpe1l: 'آنچه به آن نیاز دارم، الهام است.',
  // Dislocation
  p7ww85w: 'جابه‌جایی (Dislocation)',
  // In **dislocation**, an element is moved to the start (or end) of the sentence and repeated by a pronoun: *Cett
  u4zdv8a:
    'در **dislocation**، یک عنصر به آغاز (یا پایان) جمله منتقل و با ضمیر تکرار می‌شود: *Cette exposition, je l’ai adorée. Les acteurs, ils ont été formidables.* یا ضمیر اول می‌آید: *Je l’ai adorée, cette exposition.* این ساختار در گفتار و نقدهای غیررسمی طبیعی است.',
  // Plain
  rythtyi: 'ساده',
  // No emphasis
  hlz19im: 'بدون تأکید',
  // Cleft
  esu6i23: 'شکافته',
  // Emphasis with a frame
  brfe4rk: 'تأکید با قالب دستوری',
  // Emphasis by moving
  xisz9tb: 'تأکید با جابه‌جایی',
  // How do I tell a story in the past, as in a novel?
  '8zi7q9n': 'چگونه داستانی در گذشته را مانند یک رمان روایت کنیم؟',
  // A story in the past uses three layers. The imparfait sets the scene and describes habits and states. The passé
  i939r7l:
    'روایت یک داستان در گذشته سه لایه دارد. Imparfait صحنه را می‌چیند و عادت‌ها و وضعیت‌ها را توصیف می‌کند. Passé composé (در گفتار) یا passé simple (در روایت نوشتاری) با رویدادهای کامل‌شده داستان را پیش می‌برد. Plus-que-parfait به آنچه پیش‌تر رخ داده بود برمی‌گردد. در سطح C1 باید passé simple را بشناسید، حتی اگر به‌ندرت آن را بنویسید.',
  // Scene, event, earlier event
  '3q5ugnd': 'صحنه، رویداد، رویداد پیشین',
  // The **imparfait** is the camera that stays on the scene: weather, places, feelings, habits (*Il pleuvait. Les
  uqjdur2:
    '**Imparfait** دوربینی است که روی صحنه می‌ماند: آب‌وهوا، مکان‌ها، احساسات، عادت‌ها (*Il pleuvait. Les rues étaient vides.*). **Passé composé** یا **passé simple** عملی است که آن را قطع می‌کند (*Soudain, la porte s’ouvrit.*). **Plus-que-parfait** فلش‌بک است (*Elle avait oublié son manteau.*).',
  // The layers of a story.
  snz0b7l: 'لایه‌های یک داستان.',
  // Scene, habit, state
  '248el2j': 'صحنه، عادت، وضعیت',
  // Event in speech
  u39cv3l: 'رویداد در گفتار',
  // Event in a novel
  tge4yaj: 'رویداد در رمان',
  // Earlier event
  '0k5t20c': 'رویداد پیشین',
  // ✗ Il plut ce soir-là.  ✓ Il pleuvait ce soir-là. (the weather is background)
  '9xzme2s': '✗ Il plut ce soir-là.  ✓ Il pleuvait ce soir-là. (آب‌وهوا پس‌زمینه است)',
  // The **passé simple** is rarely spoken, but you meet it in every novel, in tales and in history. Most readers o
  pa0f0ye:
    '**Passé simple** به‌ندرت در گفتار به کار می‌رود، اما در هر رمان، قصه و متن تاریخی با آن روبه‌رو می‌شوید. بیشتر خوانندگان فقط به **سوم‌شخص** (*il / elle* و *ils / elles*) نیاز دارند. فعل‌های **-er** پایان **-a** و **-èrent** می‌گیرند؛ بیشتر فعل‌های دیگر **-it** و **-irent** یا **-ut** و **-urent** می‌گیرند. چند فعل بی‌قاعده‌اند و ارزش یادگیری دارند: *être* (fut, furent)، *avoir* (eut, eurent)، *faire* (fit, firent)، *venir* (vint, vinrent).',
  // Passé simple, third persons.
  '2maz8qw': 'Passé simple، سوم‌شخص.',
  // In conversation, use the passé composé where a novel uses the passé simple: *Il ouvrit la porte* in a book bec
  k7npo97:
    'در گفتگو، به‌جای passé simple در رمان، از passé composé استفاده کنید: *Il ouvrit la porte* در کتاب، در گفتار به *Il a ouvert la porte* تبدیل می‌شود.',
  // The **plus-que-parfait** is the **imparfait** of **avoir** or **être** plus the **past participle**: *j’avais
  xh591p8:
    '**Plus-que-parfait** از **imparfait** فعل **avoir** یا **être** به‌اضافهٔ **اسم مفعول** ساخته می‌شود: *j’avais fini, elle était partie, nous nous étions réveillés*. نشان می‌دهد عملی پیش از لحظهٔ گذشته‌ای دیگر **از پیش تمام شده بود** و علت‌ها را توضیح می‌دهد (*Elle était triste car son frère était parti*).',
  // She had already closed the window when he arrived.
  puwv0mw: 'وقتی او رسید، پنجره را از قبل بسته بود.',
  // The narrator evokes a childhood he had forgotten.
  gl9qp0w: 'راوی کودکی‌ای را به یاد می‌آورد که فراموش کرده بود.',
  // Background
  ses24in: 'پس‌زمینه',
  // Event
  o6xdzuc: 'رویداد',
  // Registers: familier, courant, soutenu
  g9krhhi: 'سطح‌های زبان: familier، courant، soutenu',
  // How do I sound right with a friend, a colleague and a recruiter?
  xth9n1z: 'چگونه با یک دوست، یک همکار و یک کارفرما لحن مناسب داشته باشیم؟',
  // French has three broad registers. The familier is for friends and family (bosser, le boulot, je sais pas). The
  h2xmk4p:
    'فرانسوی سه سطح زبانی اصلی دارد. Familier برای دوستان و خانواده است (bosser, le boulot, je sais pas). Courant خنثی است و تقریباً همه‌جا کاربرد دارد (travailler, le travail, je ne sais pas). Soutenu رسمی و بیشتر نوشتاری است (œuvrer, le labeur, pourriez-vous… ?). انتخاب درست میان آن‌ها نشان‌دهندهٔ ظرافت ارتباطی است و در یک ایمیل رسمی، آغاز، ضمیر و پایان نامه را نیز تعیین می‌کند.',
  // Three registers
  ghda75q: 'سه سطح زبان',
  // The same idea can be said in three ways. **Familier** words belong to speech between friends; **courant** word
  df3v8oh:
    'یک ایده را می‌توان به سه شکل بیان کرد. واژه‌های **familier** به گفتار میان دوستان تعلق دارند؛ واژه‌های **courant** خنثی هستند؛ واژه‌های **soutenu** فاخر و اغلب نوشتاری‌اند. نیازی نیست از soutenu استفاده کنید، اما باید آن را بشناسید و در نوشتار رسمی باید از **واژه‌های خودمانی پرهیز کنید**.',
  // Words by register.
  p5st9da: 'واژه‌ها بر اساس سطح زبان.',
  // Questions and negation by register
  slq3prw: 'پرسش و نفی بر اساس سطح زبان',
  // Grammar also changes with register. In speech, **ne** disappears (*je sais pas*) and the question is made with
  '21m6fwo':
    'دستور زبان نیز با سطح زبان تغییر می‌کند. در گفتار، **ne** حذف می‌شود (*je sais pas*) و پرسش با آهنگ صدا ساخته می‌شود (*tu viens ?*). سطح خنثی از **est-ce que** استفاده می‌کند (*est-ce que tu viens ?*). نوشتار رسمی از **وارونگی (inversion)** (*viendrez-vous ?*) یا پرسش غیرمستقیم (*pourriez-vous m’indiquer quand vous êtes disponible ?*) بهره می‌برد.',
  // Questions and negation.
  d60buv9: 'پرسش و نفی.',
  // Question
  '7ejkufv': 'پرسش',
  // A formal email
  ctlje2t: 'یک ایمیل رسمی',
  // A formal email opens with **Madame, Monsieur,** (or *Madame / Monsieur* + the name), uses **vous**, makes requ
  o9aervr:
    'یک ایمیل رسمی با **Madame, Monsieur,** (یا *Madame / Monsieur* + نام خانوادگی) آغاز می‌شود، از **vous** استفاده می‌کند، درخواست‌ها را با شرطی (*pourriez-vous… ?*) یا **je vous prie de** بیان می‌کند و با یک عبارت پایانی تمام می‌شود: **Cordialement** (خنثی)، **Bien cordialement** (گرم‌تر) یا **Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées** (بسیار رسمی).',
  // Dear Sir or Madam, I am writing to apply for the position of manager.
  st32qov: 'سرکار خانم / جناب آقا، برای درخواست موقعیت شغلی مدیر به شما می‌نویسم.',
  // I am at your disposal for an interview.
  ynqdzrk: 'برای انجام مصاحبه در اختیار شما هستم.',
  // Please find my CV attached.
  whtkiab: 'لطفاً رزومهٔ من را در پیوست ملاحظه فرمایید.',
  // Friends
  ckfw7ju: 'دوستان',
  // Colleagues
  cdx0z9n: 'همکاران',
  // Formal writing
  nbmkzhb: 'نوشتار رسمی',
  // Certainty, doubt and reported news
  xdbyzlz: 'قطعیت، تردید و اخبار نقل‌شده',
  // How do I show how sure I am, and report what I cannot confirm?
  '8y2op10': 'چگونه میزان اطمینان خود را نشان دهیم و آنچه را نمی‌توانیم تأیید کنیم گزارش دهیم؟',
  // Modalisation shows your attitude to a fact. Certainty (il est certain que, sans aucun doute, manifestement) ke
  '9hq55uw':
    'وجه‌نمایی (modalisation) نگرش شما را به یک واقعیت نشان می‌دهد. قطعیت (il est certain que, sans aucun doute, manifestement) وجه اخباری (indicatif) را حفظ می‌کند. احتمال و تردید (il se peut que, il est peu probable que) به subjonctif نیاز دارند، در حالی که peut-être و probablement وجه اخباری می‌گیرند. اطلاعاتی را که نمی‌توانید تأیید کنید با conditionnel گزارش می‌دهید، اغلب پس از selon، d’après یا à en croire.',
  // Degrees of certainty
  '4vov2dw': 'درجه‌های اطمینان',
  // French marks how sure you are with adverbs and fixed expressions, and the mood of the verb follows. The more c
  '8y2d1gr':
    'زبان فرانسوی میزان اطمینان شما را با قیدها و عبارت‌های ثابت نشان می‌دهد و وجه فعل از آن پیروی می‌کند. هرچه اطمینان بیشتر باشد، فعل بیشتر در **indicatif** می‌ماند؛ هرچه تردید بیشتر باشد، بیشتر به **subjonctif** یا **conditionnel** می‌رود.',
  // From sure to doubtful.
  r01r4up: 'از قطعی تا مورد تردید.',
  // Peut-être and probablement
  xlojhgu: 'Peut-être و probablement',
  // **Peut-être** at the start of a sentence is followed by **inversion** (*Peut-être viendra-t-il*) or by **que**
  eul1cl6:
    '**Peut-être** در آغاز جمله با **وارونگی** (*Peut-être viendra-t-il*) یا با **que** (*Peut-être qu’il viendra*) می‌آید. در میانهٔ جمله نیازی به وارونگی نیست: *Il viendra peut-être.* **Probablement** و **sans doute** به همین شکل عمل می‌کنند و **apparemment** چیزی را بیان می‌کند که از بیرون درست به نظر می‌رسد.',
  // Perhaps we will soon be able to reduce our waste.
  '12as7je': 'شاید به‌زودی بتوانیم پسماندهای خود را کاهش دهیم.',
  // Apparently the servers are down.
  xxiidfn: 'ظاهراً سرورها از کار افتاده‌اند.',
  // Without a doubt, AI will upend the jobs of tomorrow.
  t6wvpzv: 'بی‌تردید، هوش مصنوعی مشاغل فردا را دگرگون خواهد کرد.',
  // The conditional of reported news
  p3jsr8e: 'وجه شرطی در اخبار نقل‌شده',
  // Journalists use the **conditionnel** to say that the source is not verified. It often appears after **selon, d
  mbpc1ye:
    'روزنامه‌نگاران از **conditionnel** استفاده می‌کنند تا بگویند منبع تأیید نشده است. این وجه اغلب پس از **selon, d’après, à en croire, il paraît que, on dit que** می‌آید. **Conditionnel présent** دربارهٔ اکنون یا آینده سخن می‌گوید (*la 5G serait risquée*) و **conditionnel passé** دربارهٔ گذشته (*le ministre aurait démissionné*).',
  // Indicative
  x7wzmiv: 'وجه اخباری (Indicatif)',
  // Confirmed fact
  qdmfzj4: 'واقعیت تأییدشده',
  // Conditional
  '6k826kr': 'وجه شرطی (Conditionnel)',
  // Reported, not confirmed
  f0tq2jt: 'نقل‌شده، تأییدنشده',
  // Subjunctive
  '73subf8': 'وجه التزامی (Subjonctif)',
  // Doubt or possibility
  ljg5n6j: 'تردید یا احتمال',
  // **Il semble que** takes the subjunctive, but **il me semble que** takes the indicative: *Il semble que ce soit
  '8hq7oe4':
    '**Il semble que** با subjonctif می‌آید، اما **il me semble que** با indicatif می‌آید: *Il semble que ce soit vrai. Il me semble que c’est vrai.*',
};

export default FR_C11_GRAMMAR_FA;
