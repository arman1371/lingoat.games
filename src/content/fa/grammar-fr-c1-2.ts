import type { Dict } from './translate';

/** Persian text of the FR-C1-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_C12_GRAMMAR_FA: Dict = {
  // A verb form that never agrees
  avqs3x3: 'شکل فعلی که هرگز مطابقت نمی‌کند',
  // Take the nous form of the present, drop -ons and add -ant. Only être, avoir and savoir are irregular. The part
  mfnswx3:
    'شکل nous زمان حال را بگیرید، -ons را بردارید و -ant اضافه کنید. فقط être، avoir و savoir بی‌قاعده‌اند. این وجه وصفی مطابقت نمی‌کند و در نوشتار جایگزین بند qui می‌شود یا دلیلی را بیان می‌کند.',
  // How to form it
  vjcyqry: 'روش ساختن آن',
  // From the nous form to the participle.
  jqxflbi: 'از شکل nous تا وجه وصفی.',
  // Verbs in -ger and -cer keep their e and ç before -ant: mangeant, commençant.
  feom8wr:
    'فعل‌های ختم‌شده به -ger و -cer پیش از -ant حرف‌های e و ç را حفظ می‌کنند: mangeant، commençant.',
  // What it does in a sentence
  wu5l0gx: 'نقش آن در جمله',
  // The participle works like a verb: it can have an object, an adverb or a negation, and it **never agrees**. It
  wjj7tkl:
    'وجه وصفی مانند فعل عمل می‌کند: می‌تواند مفعول، قید یا نفی بگیرد و **هرگز مطابقت نمی‌کند**. ویژگی فرانسوی نوشتاری است و دو کارکرد اصلی دارد.',
  // Replaces qui + verb
  hwixaej: 'جایگزین qui + فعل می‌شود',
  // Which person or thing?
  ltftabp: 'کدام شخص یا چیز؟',
  // Gives a reason or a circumstance
  '6sus1ll': 'دلیل یا شرایطی را بیان می‌کند',
  // Why? Under what circumstances?
  j2mocwu: 'چرا؟ در چه شرایطی؟',
  // For an action that happened **before** the main verb use the compound participle: **ayant** or **étant** + pas
  '7f4q7tr':
    'برای عملی که **پیش از** فعل اصلی رخ داده، از وجه وصفی مرکب استفاده کنید: **ayant** یا **étant** + اسم مفعول. *Ayant tout perdu, elle a arrêté de jouer.*',
  // Knowing the game was lost, he gave up.
  '7hkpppq': 'با دانستن این‌که بازی را باخته است، تسلیم شد.',
  // Players who win a lot stay discreet.
  okq71yp: 'بازیکنانی که زیاد می‌برند، محتاط و کم‌سر‌وصدا می‌مانند.',
  // ✗ Elle a une voisine connaissante les règles.  ✓ … connaissant les règles. (with a complement the participle i
  i1s1u57:
    '✗ Elle a une voisine connaissante les règles.  ✓ … connaissant les règles. (با متمم، وجه وصفی تغییرناپذیر است)',
  // How, when or if: en + -ant
  xgcbo5b: 'چگونه، چه وقت یا اگر: en + -ant',
  // The gérondif is en followed by the -ant form. It says how or when something happens, it never agrees, and its
  '3pid1nj':
    'Gérondif از en همراه با شکل -ant ساخته می‌شود. بیان می‌کند چیزی چگونه یا چه وقت رخ می‌دهد، هرگز مطابقت نمی‌کند و فاعل آن همیشه همان فاعل فعل اصلی است.',
  // Form and rule
  '8a0gvnb': 'شکل و قاعده',
  // Put **en** in front of the participle: *en jouant, en finissant, en faisant*. Être, avoir and savoir use their
  lfc632y:
    '**en** را پیش از وجه وصفی بگذارید: *en jouant, en finissant, en faisant*. فعل‌های être، avoir و savoir از ریشه‌های بی‌قاعدهٔ خود استفاده می‌کنند: *en étant, en ayant, en sachant*. Gérondif نه شناسهٔ اختصاصی دارد و نه فاعل جداگانه: کنشگر همان فاعل فعل اصلی است.',
  // He lost a lot by playing at the casino.
  sjfwh1k: 'او با بازی کردن در کازینو پول زیادی باخت.',
  // She makes progress by training every day.
  ul2q1od: 'او با تمرین روزانه پیشرفت می‌کند.',
  // ✗ En jouant, la nuit est passée vite.  ✓ En jouant, nous n’avons pas vu la nuit passer. (the same person acts)
  '857rlle':
    '✗ En jouant, la nuit est passée vite.  ✓ En jouant, nous n’avons pas vu la nuit passer. (فاعل هر دو باید یکسان باشد)',
  // What it can express
  '8h7otlz': 'چه معناهایی می‌تواند بیان کند؟',
  // Common meanings of the gérondif.
  '6dn31g5': 'معناهای رایج gérondif.',
  // by (means, manner)
  vq6y2x8: 'با (روش، وسیله)',
  // while (at the same time)
  mfdx5w4: 'در حالی که (همزمان)',
  // if (condition)
  '8wajo6l': 'اگر (شرط)',
  // while still … (opposition)
  bc7lyxp: 'در عین حال که … (تقابل)',
  // Add tout to stress that two actions happen together, often when they do not fit together: tout en regardant le
  zj3gq2t:
    'Tout را اضافه کنید تا تأکید کنید دو عمل همزمان رخ می‌دهند، به‌ویژه وقتی با هم ناسازگار به نظر می‌رسند: tout en regardant le match, il faisait ses devoirs.',
  // When the -ant word is an adjective
  wp9ds9r: 'وقتی واژهٔ -ant صفت است',
  // An adjectif verbal describes a noun and agrees with it like any adjective. The participle stays invariable. A
  yg0mq62:
    'Adjectif verbal یک اسم را توصیف می‌کند و مانند هر صفت دیگری با آن مطابقت می‌کند. وجه وصفی تغییرناپذیر می‌ماند. چند جفت واژه در املا تفاوت دارند، مانند fatigant (صفت) و fatiguant (وجه وصفی).',
  // It agrees like any adjective
  s5uuue2: 'مانند هر صفتی مطابقت می‌کند',
  // Test it: if you can put **très** in front of the word, or replace it with another adjective, it is an adjectif
  '12nbarn':
    'امتحانش کنید: اگر بتوانید **très** پیش از واژه بگذارید یا صفت دیگری جایگزین آن کنید، adjectif verbal است و مطابقت می‌کند: *une partie très passionnante, des résultats décevants*.',
  // Adjective or participle?
  hh0e2cv: 'صفت یا وجه وصفی؟',
  // yes: passionnante, décevants
  '0ms0av1': 'بله: passionnante، décevants',
  // Object or adverb
  '3ijszvn': 'مفعول یا قید',
  // Can follow être or très
  '35odkk6': 'می‌تواند پس از être یا très بیاید',
  // yes: Ce jeu est captivant.
  '0db7bd1': 'بله: Ce jeu est captivant.',
  // This board game is really captivating.
  uggk37h: 'این بازی رومیزی واقعاً مجذوب‌کننده است.',
  // The results were disappointing.
  '0krrrr9': 'نتایج ناامیدکننده بودند.',
  // Different spelling
  lhtls5a: 'املای متفاوت',
  // Some verbs spell the adjective differently from the participle. Learn the pairs; a mix-up is a typical written
  '9iewt5g':
    'در برخی فعل‌ها املای صفت با وجه وصفی فرق دارد. این جفت‌ها را یاد بگیرید؛ اشتباه گرفتن آن‌ها خطایی رایج در نوشتار است.',
  // Adjective and participle side by side.
  b3aoshq: 'صفت و وجه وصفی کنار هم.',
  // Rule of thumb
  nd8u280: 'قاعدهٔ سرانگشتی',
  // The adjective often keeps the sound of the infinitive in a simpler spelling: fatigant (no u), convaincant (c,
  '8c4tfxb':
    'صفت اغلب صدای مصدر را با املای ساده‌تر حفظ می‌کند: fatigant (بدون u)، convaincant (با c نه qu)، différent (با -ent).',
  // Same idea, different words for different people
  t218ome: 'یک ایده، واژه‌های متفاوت برای مخاطبان متفاوت',
  // French has several registers: populaire and familier for friends, courant for everyday situations, soutenu for f
  romc4ca:
    'فرانسوی چند سطح زبانی دارد: populaire و familier برای دوستان، courant برای موقعیت‌های روزمره، و soutenu برای فرانسوی رسمی یا نوشتاری. بر اساس مخاطب و بستر ارتباطی انتخاب کنید.',
  // The registers
  '57zflo7': 'سطح‌های زبان',
  // One idea, three registers.
  ineot8p: 'یک ایده، سه سطح زبان.',
  // Between the familier and the courant, speech often drops **ne** (*je sais pas*), uses **on** for *nous* and sh
  '94y4w1b':
    'میان familier و courant، گفتار اغلب **ne** را حذف می‌کند (*je sais pas*)، از **on** به‌جای *nous* استفاده می‌کند و واژه‌ها را کوتاه می‌کند. فرانسوی رسمی و نوشتاری **ne** را حفظ می‌کند، از وارونگی بهره می‌برد و واژه‌های دقیق‌تر و کمیاب‌تر را ترجیح می‌دهد.',
  // Choosing the right one
  c1lhdeu: 'انتخاب سطح مناسب',
  // Friends, family, SMS?
  '38xsn0t': 'دوستان، خانواده، پیامک؟',
  // Colleagues, shops, most situations?
  xlmhrrs: 'همکاران، فروشگاه‌ها، بیشتر موقعیت‌ها؟',
  // Letters, speeches, official texts?
  jk0jbve: 'نامه‌ها، سخنرانی‌ها، متن‌های رسمی؟',
  // Safe choice
  p54ps4e: 'انتخاب مطمئن',
  // When in doubt use the courant register. Slang can offend in a formal setting, and very formal French sounds st
  m15rrd2:
    'وقتی شک دارید از سطح courant استفاده کنید. زبان عامیانه در محیط رسمی ممکن است ناخوشایند باشد و فرانسوی بیش از حد رسمی میان دوستان خشک به نظر می‌رسد.',
  // ✗ Je vous prie d’excuser mon gamin, il était crevé. (mixed registers in one letter)
  '4tkrt1q': '✗ Je vous prie d’excuser mon gamin, il était crevé. (آمیختن سطح‌های زبان در یک نامه)',
  // Asking questions (3 ways)
  '4wirvgf': 'پرسیدن (۳ روش)',
  // Intonation, est-ce que or inversion
  kygrv5f: 'آهنگ صدا، est-ce que یا وارونگی',
  // Casual: raise your voice (Tu viens ?). Neutral: est-ce que + normal order. Formal: invert verb and pronoun (Vi
  ad1qifr:
    'خودمانی: بالا بردن آهنگ صدا (Tu viens ?). خنثی: est-ce que + ترتیب عادی. رسمی: وارونه کردن فعل و ضمیر (Viens-tu ?). پس از واکه -t- اضافه کنید (A-t-elle appelé ?).',
  // The first form is spoken, the third is written or formal. The question word can come last in casual speech (*T
  '67zgive':
    'شکل اول گفتاری و شکل سوم نوشتاری یا رسمی است. پرسش‌واژه در گفتار خودمانی می‌تواند در پایان بیاید (*Tu habites où ?*)، اما با **est-ce que** و وارونگی در ابتدا می‌آید.',
  // Inversion in detail
  j3zrghn: 'جزئیات وارونگی',
  // Put the pronoun after the verb and join them with a hyphen: *Parlez-vous français ?* If the verb ends in a vow
  xv7jvqy:
    'ضمیر را پس از فعل بگذارید و با خط تیره وصل کنید: *Parlez-vous français ?* اگر فعل به واکه ختم شود و ضمیر il، elle یا on باشد، **-t-** اضافه کنید: *A-t-elle appelé ? Parle-t-on français ici ?* با فاعل اسمی، اسم را نگه دارید و ضمیر متناظر را اضافه کنید: *Tes parents sont-ils venus ?*',
  // Where do your grandparents live?
  '3gintfs': 'پدربزرگ و مادربزرگت کجا زندگی می‌کنند؟',
  // Why did he leave?
  '6k16g6z': 'چرا او رفت؟',
  // Do the children agree?
  yde5r6d: 'آیا بچه‌ها موافق‌اند؟',
  // ✗ Est-ce que tu viens-tu ?  ✓ Est-ce que tu viens ? (do not combine two forms)
  kr8b38u: '✗ Est-ce que tu viens-tu ?  ✓ Est-ce que tu viens ? (دو روش را با هم ترکیب نکنید)',
  // Avoiding repetition with pronouns
  wa0n5iz: 'پرهیز از تکرار با ضمیرها',
  // A text picks up an earlier word with a pronoun: il, elle, le, lui, leur, en, y, l’un … l’autre, cela. Each pro
  kt59psp:
    'متن واژهٔ پیشین را با یک ضمیر بازمی‌گیرد: il، elle، le، lui، leur، en، y، l’un … l’autre، cela. هر ضمیر باید به یک مرجع روشن اشاره کند.',
  // Which pronoun takes up what?
  m37qhgz: 'کدام ضمیر جایگزین چه چیزی می‌شود؟',
  // The most useful pronouns of reprise.
  znms156: 'کاربردی‌ترین ضمیرهای ارجاعی.',
  // a person or thing, subject
  yjiq4tn: 'شخص یا شیء، فاعل',
  // de + noun, or a quantity
  yaid0b4: 'de + اسم، یا یک مقدار',
  // à, dans, en + place or thing
  '9dpyiwl': 'à، dans، en + مکان یا شیء',
  // two people or things
  jcs8us9: 'دو شخص یا دو چیز',
  // Keeping it clear
  '353wy3s': 'حفظ شفافیت',
  // Use a pronoun when there is **one** obvious antecedent close by. If two nouns of the same gender and number co
  '432na06':
    'وقتی **یک** مرجع آشکار در نزدیکی وجود دارد، از ضمیر استفاده کنید. اگر دو اسم هم‌جنس و هم‌شمار ممکن است مراد باشند، اسم را تکرار کنید یا از ce dernier (آخرین مورد ذکرشده) یا celui-ci / celle-ci استفاده کنید.',
  // The manager received the employee; the latter was worried.
  yccv8op: 'مدیر کارمند را به حضور پذیرفت؛ کارمند (دومی) نگران بود.',
  // I have two uncles: one lives in Lyon, the other in Nice.
  w87zvwg: 'دو عمو (یا دایی) دارم: یکی در Lyon زندگی می‌کند، دیگری در Nice.',
  // Avoiding repetition with noun phrases
  nj504bm: 'پرهیز از تکرار با گروه‌های اسمی',
  // A noun phrase can pick up an earlier word: ce, cet, cette or ces + a noun, a synonym, a more general word, a d
  '6eqr1kx':
    'یک گروه اسمی می‌تواند واژهٔ پیشین را بازبگیرد: ce، cet، cette یا ces + اسم، یک مترادف، واژه‌ای کلی‌تر، یک توصیف، یا اسمی که ایدهٔ قبلی را جمع‌بندی می‌کند.',
  // Ways to pick up a noun
  vtmd662: 'روش‌های بازگرفتن یک اسم',
  // Types of reprise nominale.
  ct5wmw2: 'انواع بازگیری اسمی (reprise nominale).',
  // same noun + demonstrative
  '2sfxo3a': 'همان اسم + صفت اشاره',
  // more general word
  '7o06w56': 'واژهٔ کلی‌تر',
  // noun that sums up an idea
  quf0iwn: 'اسمی که یک ایده را خلاصه می‌کند',
  // The demonstrative must agree: **ce** (masculine), **cet** (masculine before a vowel), **cette** (feminine), **
  ivgxo6h:
    'صفت اشاره باید مطابقت کند: **ce** (مذکر)، **cet** (مذکر پیش از واکه)، **cette** (مؤنث)، **ces** (جمع).',
  // Why use them?
  hhudpkh: 'چرا از آن‌ها استفاده کنیم؟',
  // Pronouns avoid repetition; noun phrases avoid repetition **and** add information or a point of view: *cette co
  b4zui6k:
    'ضمیرها از تکرار جلوگیری می‌کنند؛ گروه‌های اسمی هم از تکرار جلوگیری می‌کنند **و هم** اطلاعات یا دیدگاهی اضافه می‌کنند: *cette cohabitation*، *ce vieillissement de la population*. آن‌ها به متن نوشتاری انسجام می‌دهند و ویژگی مقاله‌ها و انشاها هستند.',
  // The antecedent is close and clear
  il4xg05: 'مرجع نزدیک و روشن است',
  // Noun phrase
  zq5fsvd: 'گروه اسمی',
  // You want to name, sum up or comment
  hc7dcww: 'می‌خواهید نام ببرید، جمع‌بندی یا اظهارنظر کنید',
  // In a long text vary the substitutes: repeating the same demonstrative phrase (ce phénomène … ce phénomène) sou
  g40hlw1:
    'در متن بلند جایگزین‌ها را متنوع کنید: تکرار یک عبارت اشاره‌ای (ce phénomène … ce phénomène) سنگین و خسته‌کننده به نظر می‌رسد.',
  // Background, event, and what came before
  '9l6qlwd': 'پس‌زمینه، رویداد و آنچه پیش‌تر رخ داده',
  // Use the imparfait for the setting, the passé composé for events that move the story on, and the plus-que-parfa
  gqawuon:
    'از imparfait برای فضاسازی، از passé composé برای رویدادهایی که داستان را پیش می‌برند و از plus-que-parfait برای آنچه از پیش رخ داده بود استفاده کنید.',
  // Three tenses, three jobs
  nn20k7u: 'سه زمان، سه نقش',
  // What each tense does in a story.
  kfvc65c: 'نقش هر زمان در یک داستان.',
  // events, one after another
  jaao5u6: 'رویدادها، یکی پس از دیگری',
  // before the main past moment
  yn00b42: 'پیش از لحظهٔ اصلی در گذشته',
  // The **plus-que-parfait** is the imparfait of **avoir** or **être** plus the past participle: *j’avais pris, el
  b4228ib:
    '**Plus-que-parfait** از imparfait فعل **avoir** یا **être** به‌اضافهٔ اسم مفعول ساخته می‌شود: *j’avais pris, elle était tombée, nous étions partis*. فعل‌هایی که در passé composé با être می‌آیند، اینجا هم با être می‌آیند.',
  // When I got to the ER, there were lots of people.
  nkn053u: 'وقتی به اورژانس رسیدم، آدم‌های زیادی آنجا بودند.',
  // She had broken her leg, so she went to hospital.
  '5g8pdh7': 'پایش را شکسته بود، پس به بیمارستان رفت.',
  // What was going on?
  '86qbwem': 'چه خبر بود؟ چه چیزی در جریان بود؟',
  // The tense of written narration
  '58d5ylc': 'زمان روایت نوشتاری',
  // The passé simple tells finished events in writing, mostly in the third person. Learn to recognise it: -a and -
  vvup3bh:
    'Passé simple رویدادهای تمام‌شده را در نوشتار، بیشتر در سوم‌شخص، بیان می‌کند. یاد بگیرید آن را بشناسید: -a و -èrent، -it و -irent، -ut و -urent، به علاوهٔ ریشه‌های بی‌قاعده.',
  // Passé simple of common verbs.
  c072abm: 'Passé simple فعل‌های پرکاربرد.',
  // The endings depend on the verb group: after the -é participle verbs take **-ai, -as, -a, -âmes, -âtes, -èrent*
  '3ec2iw3':
    'شناسه‌ها به گروه فعل بستگی دارند: فعل‌های دارای اسم مفعول -é شناسه‌های **-ai, -as, -a, -âmes, -âtes, -èrent** می‌گیرند؛ پس از -i شناسه‌های **-is, -is, -it, -îmes, -îtes, -irent**؛ و پس از -u شناسه‌های **-us, -us, -ut, -ûmes, -ûtes, -urent** می‌گیرند.',
  // It tells completed events of a story in **writing**: novels, history books, tales. In speech and in everyday w
  mfidd2i:
    'رویدادهای کامل‌شدهٔ داستان را در **نوشتار** بیان می‌کند: رمان‌ها، کتاب‌های تاریخ، قصه‌ها. در گفتار و نوشتار روزمره passé composé جایگزین آن می‌شود. Imparfait همچنان پس‌زمینه را توصیف می‌کند: *Il pleuvait. Le docteur ouvrit la porte et entra.*',
  // Napoleon was born in Ajaccio in 1769.
  t4kitax: 'ناپلئون در سال ۱۷۶۹ در Ajaccio به دنیا آمد.',
  // She cried out and fell.
  '5kh9xdr': 'او فریادی کشید و افتاد.',
  // Look for -a, -it, -ut, -int and -èrent / -irent endings in a text: they signal the passé simple. You will meet
  e89up9i:
    'در متن به دنبال پایان‌های -a، -it، -ut، -int و -èrent / -irent بگردید: این‌ها نشانهٔ passé simple هستند. در ادبیات بسیار بیشتر از آنچه خودتان بنویسید با آن برخورد خواهید کرد.',
  // Modalisation: how sure are you?
  i4k668i: 'وجه‌نمایی (Modalisation): چقدر مطمئنید؟',
  // Show certainty, possibility or doubt
  ega0ye7: 'نشان دادن قطعیت، احتمال یا تردید',
  // Modalisation shows how far the speaker stands behind what they say. Choose an expression of certainty, possibi
  gg9us1q:
    'وجه‌نمایی نشان می‌دهد گوینده تا چه اندازه پای گفتهٔ خود می‌ایستد. عبارتی برای قطعیت، احتمال یا تردید انتخاب کنید و به خاطر بسپارید کدام وجه پس از آن می‌آید: اخباری (indicatif) یا التزامی (subjonctif).',
  // From certain to doubtful
  y73ptnb: 'از قطعی تا مورد تردید',
  // Expressions by degree of certainty.
  qpv82wi: 'عبارت‌ها بر اساس درجهٔ اطمینان.',
  // Certainty
  bpp01hs: 'قطعیت',
  // Probability
  zkkbjcg: 'احتمال بالا',
  // Possibility
  noqvcx9: 'امکان / احتمال',
  // peut-être que + indicative; il se peut / il est possible que + subjunctive
  '43nb79y': 'peut-être que + اخباری؛ il se peut / il est possible que + التزامی',
  // Doubt
  '330dqij': 'تردید',
  // It is obvious that poverty is falling.
  e243cfy: 'بدیهی است که فقر در حال کاهش است.',
  // We may run short of volunteers.
  '0cmwas6': 'ممکن است با کمبود داوطلب روبه‌رو شویم.',
  // I doubt that this will be enough.
  '7nm46sp': 'تردید دارم که این کافی باشد.',
  // Taking your distance
  d6xg7tk: 'فاصله گرفتن از ادعا',
  // To report a claim without taking responsibility for it, use **selon**, **d’après**, **apparemment**, **il para
  q2e3fii:
    'برای گزارش یک ادعا بدون پذیرفتن مسئولیت آن، از **selon**، **d’après**، **apparemment**، **il paraît que** یا conditionnel استفاده کنید: *Selon l’ONG, les réfugiés seraient plus nombreux.* شرطی روزنامه‌نگاری یعنی: «این را گزارش می‌کنم، اما نمی‌توانم تأییدش کنم.»',
  // The more certain you are, the more likely the indicative: certainty → indicative, doubt → subjunctive. “Peut-ê
  tcb5519:
    'هرچه مطمئن‌تر باشید، احتمال کاربرد وجه اخباری بیشتر است: قطعیت → indicatif، تردید → subjonctif. «Peut-être que» استثنایی است که باید به خاطر بسپارید: با indicatif می‌آید.',
  // The mood of wishes, duty and doubt
  '22yjxel': 'وجه خواسته، وظیفه و تردید',
  // The present subjunctive is used after que when the speaker expresses a wish, a necessity, a feeling or a doubt
  jdflwui:
    'Subjonctif présent پس از que زمانی به کار می‌رود که گوینده خواسته، ضرورت، احساس یا تردیدی را بیان کند. فعل‌های باقاعده آن را از شکل ils می‌سازند؛ شمار اندکی از فعل‌ها بی‌قاعده‌اند.',
  // Take the **ils / elles** form of the present, drop **-ent**, and add **-e, -es, -e, -ions, -iez, -ent**: *ils
  vtvcmnu:
    'شکل **ils / elles** زمان حال را بگیرید، **-ent** را بردارید و **-e, -es, -e, -ions, -iez, -ent** اضافه کنید: *ils parlent → que je parle, que nous parlions*؛ *ils finissent → que je finisse*. Nous و vous شبیه imparfait هستند.',
  // Irregular subjunctives.
  ehdmzq4: 'فعل‌های بی‌قاعده در subjonctif.',
  // Common triggers.
  tvdmh01: 'محرک‌های رایج.',
  // Wish, will
  ur44upt: 'خواسته، اراده',
  // Conjunctions
  bz6mb8x: 'حروف ربط',
  // We must help the refugees.
  '8wie5nw': 'باید به پناهندگان کمک کنیم.',
  // I want her to come.
  pqsofuq: 'می‌خواهم که او بیاید.',
  // Although he is tired, he stays.
  qqgslg2: 'اگرچه خسته است، می‌ماند.',
  // ✗ Je pense qu’il vienne.  ✓ Je pense qu’il vient.  (affirmative penser → indicative)
  '022e495': '✗ Je pense qu’il vienne.  ✓ Je pense qu’il vient.  (penser مثبت → indicatif)',
  // ✗ Je ne pense pas qu’il vient.  ✓ Je ne pense pas qu’il vienne.  (negative → subjunctive)
  f660ppw: '✗ Je ne pense pas qu’il vient.  ✓ Je ne pense pas qu’il vienne.  (منفی → subjonctif)',
  // Same subject?
  v67o9tl: 'فاعل یکسان است؟',
  // When the subject does not change, use the infinitive instead: *Je veux partir.* but *Je veux que tu partes.* A
  vi7ukvt:
    'وقتی فاعل تغییر نمی‌کند، به‌جای آن از مصدر استفاده کنید: *Je veux partir.* اما *Je veux que tu partes.* وقتی فقط یک نفر درگیر است، از subjonctif پرهیز کنید.',
  // To say why you do something, use pour or afin de with an infinitive when the subject stays the same. When the
  m7y334v:
    'برای بیان هدف انجام کاری، وقتی فاعل یکسان می‌ماند از pour یا afin de با مصدر استفاده کنید. وقتی فاعل تغییر می‌کند، از pour que یا afin que با subjonctif استفاده کنید.',
  // Choosing the structure
  '7uveu6o': 'انتخاب ساختار',
  // Purpose expressions.
  zvsvhr9: 'عبارت‌های بیان هدف.',
  // pour / afin de / de façon à + infinitive
  vkgwzuw: 'pour / afin de / de façon à + مصدر',
  // pour que / afin que / de façon à ce que + subjunctive
  mgo3eah: 'pour que / afin que / de façon à ce que + subjonctif',
  // Avoiding something
  '49l44dy': 'پرهیز از چیزی',
  // de peur que / de crainte que + subjunctive
  zmjdxuk: 'de peur que / de crainte que + subjonctif',
  // He runs to break his record.
  '9jrynii': 'او می‌دود تا رکوردش را بشکند.',
  // The coach shouts so that we hear him.
  yv9dhn9: 'مربی فریاد می‌زند تا صدایش را بشنویم.',
  // Style and traps
  zfhzy4t: 'سبک و دام‌ها',
  // **Afin de / afin que** sound more formal than **pour / pour que**. Do not use pour que when the subject is the
  np8xtxx:
    '**Afin de / afin que** رسمی‌تر از **pour / pour que** هستند. وقتی فاعل یکسان است از pour que استفاده نکنید: بگویید *Je m’échauffe pour éviter une blessure*، نه *pour que j’évite*. با **de peur que**، فرانسوی نوشتاری اغلب یک *ne* بدون معنای منفی اضافه می‌کند: *de peur qu’il ne tombe*.',
  // Compound relative pronouns
  cwkqm6s: 'ضمیرهای موصولی مرکب',
  // lequel, auquel, duquel and dont
  ge8um2z: 'lequel، auquel، duquel و dont',
  // After a preposition, lequel and its forms take up a thing and agree with it. À and de contract with the plural
  wbyoix8:
    'پس از حرف اضافه، lequel و شکل‌های آن جایگزین شیء می‌شوند و با آن مطابقت می‌کنند. À و de با شکل‌های جمع و مذکر ادغام می‌شوند. Dont جایگزین de + اسم می‌شود.',
  // Compound relative pronouns.
  qmrp35l: 'ضمیرهای موصولی مرکب.',
  // The stadium they play in is new.
  ammlve7: 'ورزشگاهی که در آن بازی می‌کنند جدید است.',
  // The competition she takes part in starts.
  a2mhlxl: 'مسابقه‌ای که او در آن شرکت می‌کند آغاز می‌شود.',
  // The field next to which we are camping is flooded.
  '9qsmef6': 'زمینی که کنار آن چادر زده‌ایم زیر آب رفته است.',
  // Persons and dont
  '3d1qz32': 'اشخاص و dont',
  // After a preposition a **person** is usually taken up by **qui**: *l’entraîneur avec qui je travaille*. **Dont*
  xescepi:
    'پس از حرف اضافه، یک **شخص** معمولاً با **qui** بازگرفته می‌شود: *l’entraîneur avec qui je travaille*. **Dont** جایگزین **de + اسم** برای اشیاء و اشخاص می‌شود: *le sport dont je rêve* (rêver de)، *le club dont il est membre* (membre de). اما پس از حرف اضافهٔ مکانی مانند *à côté de*، از **duquel** استفاده کنید.',
  // What will have happened by then
  iettkii: 'آنچه تا آن زمان رخ داده خواهد بود',
  // The futur antérieur shows an action that will already be finished before another future action or a future dat
  '4gdgnsr':
    'Futur antérieur عملی را نشان می‌دهد که پیش از یک عمل آیندهٔ دیگر یا یک تاریخ آینده از پیش به پایان رسیده خواهد بود. این زمان از futur simple فعل avoir یا être به‌اضافهٔ اسم مفعول ساخته می‌شود.',
  // Verbs that take **être** in the passé composé (aller, partir, venir, arriver, the reflexive verbs) take **être
  tdtln20:
    'فعل‌هایی که در passé composé با **être** می‌آیند (aller، partir، venir، arriver، فعل‌های انعکاسی) اینجا هم با **être** می‌آیند و اسم مفعول با فاعل مطابقت می‌کند.',
  // When we have finished sorting, we will go out.
  '09lx2sv': 'وقتی تفکیک زباله را تمام کرده باشیم، بیرون خواهیم رفت.',
  // By 2040 the city will have cut its emissions.
  etfavfz: 'تا سال ۲۰۴۰، شهر انتشار آلاینده‌های خود را کاهش داده خواهد بود.',
  // He has probably forgotten his bag. (a guess about the past)
  mmjj8et: 'او احتمالاً کیفش را فراموش کرده است. (حدسی دربارهٔ گذشته)',
  // Typical triggers are **quand, lorsque, dès que, aussitôt que, une fois que, après que** and **d’ici** + a futu
  yhggma0:
    'محرک‌های رایج آن **quand, lorsque, dès que, aussitôt que, une fois que, après que** و **d’ici** + تاریخ آینده هستند. بند اصلی معمولاً در **futur simple** است. همین زمان می‌تواند حدسی دربارهٔ چیزی که از پیش رخ داده بیان کند.',
  // Link what happens to why it happens
  wdhkjnk: 'پیوند دادن آنچه رخ می‌دهد به دلیل آن',
  // Cause and consequence connectors link two ideas in either direction. Learn which ones introduce the cause and
  tl7j7d3:
    'ربط‌دهنده‌های علت و نتیجه دو ایده را در هر دو جهت به هم وصل می‌کنند. یاد بگیرید کدام‌ها علت و کدام‌ها نتیجه را معرفی می‌کنند و کدام‌ها اسم، فعل یا یک بند کامل می‌گیرند.',
  // Expressing cause.
  djr5xna: 'بیان علت.',
  // clause
  ejdbggr: 'بند',
  // known to both speakers
  rzh9cyd: 'شناخته‌شده برای هر دو طرف',
  // clause (start of sentence)
  mwpabuy: 'بند (آغاز جمله)',
  // clause (written)
  a2t1jq1: 'بند (نوشتاری)',
  // noun
  yzhj2ta: 'اسم',
  // positive cause
  dl3epdh: 'علت مثبت',
  // negative or neutral cause
  ny1wi0s: 'علت منفی یا خنثی',
  // Harvests fall because of the heatwave.
  ymxhjk4: 'برداشت محصولات به دلیل موج گرما کاهش می‌یابد.',
  // The city recycles more thanks to sorting.
  '4ptfovw': 'شهر به لطف تفکیک زباله، بازیافت بیشتری انجام می‌دهد.',
  // Expressing consequence.
  eze2lja: 'بیان نتیجه.',
  // Report what was said, in the right tense
  aiy0j9q: 'گزارش آنچه گفته شد، در زمان درست',
  // When the verb of saying is in the past, the reported verb moves one step back in time. When it is in the prese
  '948xnwb':
    'وقتی فعل نقل‌قول در گذشته باشد، فعل نقل‌شده یک گام در زمان به عقب می‌رود. وقتی در زمان حال باشد، چیزی تغییر نمی‌کند.',
  // The shift
  '3mckqgo': 'تغییر زمان',
  // Direct speech and reported speech after a past verb.
  ie10g0o: 'گفتار مستقیم و غیرمستقیم پس از فعل گذشته.',
  // He says he will come. (present reporting verb: no shift)
  a393zyb: 'او می‌گوید که خواهد آمد. (فعل نقل‌قول در حال: بدون تغییر زمان)',
  // He said he would come.
  '4rqshqh': 'او گفت که خواهد آمد.',
  // Time words change too
  lhbsdy4: 'واژه‌های زمانی نیز تغییر می‌کنند',
  // Time expressions in reported speech.
  ub70siw: 'عبارت‌های زمانی در گفتار غیرمستقیم.',
  // Time markers
  tp3k1s6: 'نشانگرهای زمان',
  // Choose the time marker by the question it answers: since when, for how long, how long ago, in how long, how fa
  a76f10l:
    'نشانگر زمان را بر اساس پرسشی که پاسخ می‌دهد انتخاب کنید: از چه وقت، برای چه مدت، چه مدت پیش، تا چه مدت دیگر، چقدر سریع، از کی، تا کی.',
  // Common time markers.
  ts4ayrn: 'نشانگرهای زمانی رایج.',
  // start of a state that continues
  fe8natg: 'آغاز وضعیتی که همچنان ادامه دارد',
  // a duration that is over
  '54thifs': 'مدتی که به پایان رسیده است',
  // how long ago
  q0zluy8: 'چه مدت پیش',
  // how long from now
  cn85hu4: 'چه مدت از اکنون به بعد',
  // year, month, or time needed
  wja3wfe: 'سال، ماه، یا زمان لازم برای انجام کار',
  // during an event
  iv9mq8g: 'در طول یک رویداد',
  // She has been studying history for ten years.
  t5j7jej: 'او ده سال است که تاریخ می‌خواند.',
  // She studied history for ten years. (it is over)
  mss1t9z: 'او به مدت ده سال تاریخ خواند. (تمام شده است)',
  // Common traps
  n43am14: 'دام‌های رایج',
  // **Depuis** goes with a present or imparfait verb for a state that continues; **pendant** goes with a past tens
  jdwijcy:
    '**Depuis** با فعل حال یا imparfait برای وضعیتی که ادامه دارد می‌آید؛ **pendant** با زمان گذشته برای دوره‌ای تمام‌شده می‌آید. **Il y a** به عقب و **dans** به جلو نگاه می‌کند و هر دو از اکنون شمرده می‌شوند. **En** به «چقدر طول کشید؟» و **dans** به «کی شروع می‌شود؟» پاسخ می‌دهد.',
  // Concession
  y24rcd2: 'امتیاز (Concession)',
  // Admit a fact, then contrast it
  nzf0xx2: 'پذیرش یک واقعیت، سپس تقابل با آن',
  // Concession accepts a fact that could have prevented the main idea, and states the main idea anyway. Each conne
  cfbwo2z:
    'ساختار امتیازی واقعیتی را می‌پذیرد که می‌توانست مانع ایدهٔ اصلی شود، اما ایدهٔ اصلی را به هر حال بیان می‌کند. هر ربط‌دهنده ساختار خاص خود را دارد: subjonctif، indicatif، اسم یا مصدر.',
  // Connectors and structures
  ejxi4y4: 'ربط‌دهنده‌ها و ساختارها',
  // Expressing concession.
  up9mrk2: 'بیان امتیاز.',
  // new sentence
  fi8s8gl: 'جملهٔ جدید',
  // Even if it rains, we go out.
  g7nbxff: 'حتی اگر باران ببارد، بیرون می‌رویم.',
  // Although it is raining, we go out.
  k0mm7q6: 'اگرچه باران می‌بارد، بیرون می‌رویم.',
  // Same meaning, different grammar
  q0u00kr: 'معنای یکسان، دستور متفاوت',
  // Bien que, malgré and pourtant say almost the same thing; pick by what comes next: a clause in the subjunctive,
  ia2s11d:
    'Bien que، malgré و pourtant تقریباً یک چیز می‌گویند؛ انتخاب را بر اساس آنچه پس از آن‌ها می‌آید انجام دهید: بندی در subjonctif، یک اسم، یا یک جملهٔ جدید.',
  // Indefinite adjectives and pronouns
  hynpyu2: 'صفت‌ها و ضمیرهای نامعین',
  // Indefinite words speak about people or things without saying exactly which: some, several, each, none. Learn w
  '6jcymf7':
    'واژه‌های نامعین دربارهٔ اشخاص یا اشیاء سخن می‌گویند بدون آن‌که دقیقاً مشخص کنند کدام‌یک: برخی، چند، هر، هیچ‌کدام. یاد بگیرید کدام‌ها مفردند، کدام‌ها جمع‌اند و کدام‌ها به ne نیاز دارند.',
  // The main ones
  c45x0ey: 'موارد اصلی',
  // Indefinite words by meaning.
  cvlz3ys: 'واژه‌های نامعین بر اساس معنا.',
  // some, several
  u8yk1pm: 'برخی، چند',
  // all, each
  x1kpcyg: 'همه، هر',
  // **Chacun, aucun, nul, personne** are singular: *chacun a*, *personne ne vient*. **Certains, plusieurs, tous**
  lbn9uca:
    '**Chacun, aucun, nul, personne** مفردند: *chacun a*، *personne ne vient*. **Certains, plusieurs, tous** جمع‌اند: *plusieurs sont venus*. **Aucun** و **chaque** از نظر جنسیت با اسم مطابقت می‌کنند: *aucune solution*، *chaque personne*. **Tout** صفت (*tout le monde*، *toute la ville*، *tous les jours*) یا ضمیر (*tous sont venus*، *tout est possible*) است.',
  // Some left, others stayed.
  '5xsnb14': 'برخی رفتند، برخی دیگر ماندند.',
  // No prejudice survives meeting people.
  my9b3fi: 'هیچ پیش‌داوری‌ای در برابر آشنایی با آدم‌ها دوام نمی‌آورد.',
  // Giving an appreciation
  ohgmmji: 'بیان ارزیابی و نقد',
  // Praise, nuance or criticise a film or a show
  wshgyco: 'تحسین، تعدیل یا نقد یک فیلم یا نمایش',
  // To review a film or show, choose expressions of praise, reservation or criticism, and watch the mood after your
  '4ebo3kr':
    'برای نقد یک فیلم یا نمایش، عبارت‌هایی برای تحسین، تردید یا انتقاد انتخاب کنید و مراقب وجه فعل پس از فعل بیان نظر باشید.',
  // Useful expressions
  t260700: 'عبارت‌های کاربردی',
  // Opinions about a film.
  ylqc1x7: 'دیدگاه‌ها دربارهٔ یک فیلم.',
  // Opinion
  bwy25p8: 'دیدگاه',
  // I loved this film, the screenplay is brilliant.
  '5of9ymt': 'عاشق این فیلم شدم، فیلمنامه‌اش درخشان است.',
  // It is rather good, but the ending disappointed me.
  vk6f8x8: 'نسبتاً خوب است، اما پایانش ناامیدم کرد.',
  // In the affirmative, **je trouve que, je pense que, il me semble que** + **indicative**. In the negative or a q
  '1pn0k80':
    'در حالت مثبت، **je trouve que, je pense que, il me semble que** + **indicatif**. در حالت منفی یا پرسشی، **subjonctif** رایج است: *Je ne trouve pas que ce soit drôle.* **احساسات** (être ravi / content / déçu que) همیشه با **subjonctif** می‌آیند: *Je suis ravi que tu aies aimé.*',
  // Politeness, hypothesis, rumour and regret
  '2pw5e0a': 'ادب، فرضیه، شایعه و حسرت',
  // The conditional is built on the future stem with the imparfait endings. It is used for polite requests, hypoth
  bk7qkdm:
    'Conditionnel بر پایهٔ ریشهٔ آینده با شناسه‌های imparfait ساخته می‌شود. برای درخواست‌های مودبانه، فرضیه‌ها، اطلاعات تأییدنشده و حسرت‌ها به کار می‌رود.',
  // Conditional present.
  jdsspmu: 'Conditionnel présent.',
  // The **past** conditional is the conditional of **avoir / être** + the participle: *j’aurais dû*, *il serait ve
  a1dq9lm:
    'Conditionnel **گذشته** از شکل شرطی **avoir / être** + اسم مفعول ساخته می‌شود: *j’aurais dû*، *il serait venu*.',
  // Uses
  u65qfqw: 'کاربردها',
  // Four main uses.
  burl5sh: 'چهار کاربرد اصلی.',
  // Hypothesis
  hwu8nma: 'فرضیه',
  // Regret, unreal past
  '8w16dmr': 'حسرت، گذشتهٔ غیرواقعی',
  // Prepositions with places
  jejaczo: 'حروف اضافه با مکان‌ها',
  // en, au, aux, à and de, du, des
  xsw8mf3: 'en، au، aux، à و de، du، des',
  // The preposition before a place depends on what kind of place it is: a city, a feminine country, a masculine co
  aj6tcl1:
    'حرف اضافه پیش از مکان به نوع آن بستگی دارد: شهر، کشور مؤنث، کشور مذکر یا نام جمع. جفت‌های «در / به» و «از» را یاد بگیرید.',
  // The pairs
  '437ewm1': 'جفت‌ها',
  // In / to and from.
  '17zvkm1': 'در / به و از.',
  // In / to
  lfeunk0: 'در / به',
  // From
  j6gecbe: 'از',
  // City
  spayy0p: 'شهر',
  // Feminine country, or vowel
  dfrgtjl: 'کشور مؤنث، یا آغازشده با واکه',
  // Masculine country
  p34i2mn: 'کشور مذکر',
  // Plural name
  gtg8ki1: 'نام جمع',
  // She lives in Belgium and works in Brussels.
  jjpx6qc: 'او در بلژیک زندگی می‌کند و در بروکسل کار می‌کند.',
  // He is coming back from Cameroon.
  '3br7hgj': 'او از کامرون برمی‌گردد.',
  // Notes
  l8swnwo: 'نکته‌ها',
  // Most country names ending in **-e** are feminine (*la Belgique*, *la Tunisie*); exceptions include *le Mexique
  '8a8xni2':
    'بیشتر نام‌های کشور که به **-e** ختم می‌شوند مؤنث‌اند (*la Belgique*، *la Tunisie*)؛ استثناها شامل *le Mexique* و *le Cambodge* می‌شوند. کشورهای مذکری که با واکه شروع می‌شوند **en** می‌گیرند (*en Iran*، *en Israël*). **جزیره‌ها** اغلب **à** می‌گیرند (*à Madagascar*، *à Cuba*، *à Haïti*)، اما برخی **en** می‌گیرند (*en Corse*). برای منطقه‌ای مانند Québec، **au Québec** استان و **à Québec** شهر است.',
  // Expressing a hypothesis
  ms4e8jo: 'بیان فرضیه',
  // A hypothesis can be real (possible), unreal in the present, or unreal in the past. Each type has its own tense
  ae6z9e0:
    'یک فرضیه می‌تواند واقعی (ممکن)، غیرواقعی در حال، یا غیرواقعی در گذشته باشد. هر نوع الگوی زمانی خاص خود را دارد و چند ربط‌دهنده subjonctif یا conditionnel می‌گیرند.',
  // The three si-patterns
  i32pa7t: 'سه الگوی si',
  // si-clause
  '6dknsyd': 'بند si',
  // Result clause
  '5w75slu': 'بند نتیجه',
  // futur (or present, imperative)
  sj7koj8: 'futur (یا حال، امر)',
  // Unreal past
  aqpa3vm: 'گذشتهٔ غیرواقعی',
  // Other connectors
  l0xb4dz: 'سایر ربط‌دهنده‌ها',
  // Hypothesis without si.
  ea6cpyo: 'فرضیه بدون si.',
  // present or imparfait
  dde6rex: 'حال یا imparfait',
  // Link and organise the ideas of an argument
  hdc819s: 'پیوند دادن و ساماندهی ایده‌های یک استدلال',
  // Connectors show how ideas relate: they add, oppose, order or conclude. A good argument uses a small set of the
  ylq45tf:
    'ربط‌دهنده‌ها نشان می‌دهند ایده‌ها چگونه به هم مرتبط‌اند: می‌افزایند، تقابل می‌سازند، ترتیب می‌دهند یا نتیجه‌گیری می‌کنند. یک استدلال خوب از مجموعهٔ کوچکی از آن‌ها با دقت و همیشه در آغاز ایدهٔ جدید استفاده می‌کند.',
  // By function
  hcq45m4: 'بر اساس کارکرد',
  // Connectors in an argument.
  nt348t8: 'ربط‌دهنده‌ها در یک استدلال.',
  // This plan is effective; moreover, it costs little.
  '2a8syyo': 'این طرح مؤثر است؛ افزون بر این، هزینهٔ کمی دارد.',
  // True, the idea is appealing, but it is unrealistic.
  y5jf0bn: 'درست است که این ایده جذاب است، اما واقع‌بینانه نیست.',
  // Do not stack connectors (*mais pourtant*); one is enough. **Or** is a formal pivot: *Tous les élèves ont un té
  h7b63xl:
    'ربط‌دهنده‌ها را روی هم انبار نکنید (*mais pourtant*)؛ یکی کافی است. **Or** یک چرخش رسمی است: *Tous les élèves ont un téléphone. Or, il perturbe la classe.* **Car** و **en effet** جملهٔ قبلی را توضیح می‌دهند؛ **donc** و **ainsi** نتیجهٔ آن را می‌گیرند. در یک مقاله، هر بند را با یک ربط‌دهندهٔ ترتیب یا افزودن و بند پایانی را با *en définitive* یا *pour conclure* نشانه‌گذاری کنید.',
  // The choice of mood after conjunctions and verbs
  brbnu45: 'انتخاب وجه پس از حروف ربط و فعل‌ها',
  // Some conjunctions and verbs take the indicative, others the subjunctive. When the subject does not change, man
  puzhyr2:
    'برخی حروف ربط و فعل‌ها indicatif می‌گیرند و برخی دیگر subjonctif. وقتی فاعل تغییر نمی‌کند، بسیاری از آن‌ها به مصدر تبدیل می‌شوند.',
  // After he spoke, the room applauded.
  yehwlym: 'پس از آن‌که سخن گفت، سالن تشویق کرد.',
  // I will speak until you understand.
  '2oz1md2': 'صحبت خواهم کرد تا بفهمید.',
  // Verbs and same subject
  dmpzsiw: 'فعل‌ها و فاعل یکسان',
  // Verbs of **certainty and belief in the affirmative** (savoir que, penser que) take the **indicative**; verbs o
  ckgbw4h:
    'فعل‌های **قطعیت و باور در حالت مثبت** (savoir que, penser que) وجه **indicatif** می‌گیرند؛ فعل‌های **خواسته، ضرورت، احساس و تردید** (vouloir que, il faut que, être content que, douter que) وجه **subjonctif** می‌گیرند. وقتی **فاعل تغییر نمی‌کند**، از **مصدر** استفاده کنید: *Je pars avant de manger*، *Il est parti sans dire au revoir*، *Je veux partir.*',
};

export default FR_C12_GRAMMAR_FA;
