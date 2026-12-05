import type { Dict } from './translate';

/** Persian text of the A1-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const A12_GRAMMAR_FA: Dict = {
  // Dative (Wem?)
  llrj3s0: 'حالت را (Dativ) (Wem؟)',
  // Who receives it? To or for whom?
  q9wxxik: 'چه کسی دریافتش می‌کند؟ به چه کسی یا برای چه کسی؟',
  // The dative marks the person or thing that receives something or is affected by it: Ich gebe dem Mann das Buch.
  nif8c0j:
    'Dativ شخص یا چیزی را نشان می‌دهد که چیزی را دریافت می‌کند یا کار روی آن اثر می‌گذارد: Ich gebe dem Mann das Buch. بعد از بعضی فعل‌ها و حرف‌های اضافه هم می‌آید.',
  // German shows the job of a noun with its **case** instead of with word order. The **dative** (the “Wem?” case)
  q6e9f89:
    'آلمانی نقش اسم را با **حالت** نشان می‌دهد نه با ترتیب واژه‌ها. **Dativ** (حالت «Wem؟») حالت **مفعول غیرمستقیم** است: شخص یا چیزی که چیزی را دریافت می‌کند یا کاری برایش یا روی او انجام می‌شود. پرسش‌واژه **Wem؟** است (به چه کسی، برای چه کسی).',
  // I give the man the book. (Wem gebe ich das Buch? – dem Mann)
  a724zcp: 'من کتاب را به مرد می‌دهم. (Wem gebe ich das Buch? – dem Mann)',
  // She helps the woman.
  c9k19kb: 'او به آن زن کمک می‌کند.',
  // I like the dress. (literally: the dress is pleasing to me)
  '359sc46': 'من لباس را دوست دارم. (تحت‌اللفظی: لباس برای من خوشایند است)',
  // **Indirect object** of verbs of giving and telling: geben, schenken, zeigen, schicken, sagen, erklären (Ich sc
  v3xax86:
    '**مفعول غیرمستقیم** فعل‌های دادن و گفتن: geben, schenken, zeigen, schicken, sagen, erklären (Ich schenke meiner Mutter Blumen).',
  // **Dative verbs** that take only a dative: helfen, gefallen, gehören, danken, antworten, gratulieren, passen, s
  bw1lf4i:
    '**فعل‌های Dativ** که فقط Dativ می‌گیرند: helfen, gefallen, gehören, danken, antworten, gratulieren, passen, schmecken (Ich helfe dir).',
  // **Dative prepositions**, always followed by the dative: aus, außer, bei, mit, nach, seit, von, zu, gegenüber (
  it4171r:
    '**حرف‌های اضافهٔ Dativ** که همیشه Dativ بعدشان می‌آید: aus, außer, bei, mit, nach, seit, von, zu, gegenüber (mit dem Auto, bei meiner Oma, zu mir).',
  // **Two-way prepositions** when they answer **Wo?** (in, an, auf, neben, vor, hinter, über, unter, zwischen): Da
  '2kh0c9m':
    '**حرف‌های اضافهٔ دوحالته** وقتی به **Wo؟** پاسخ می‌دهند (in, an, auf, neben, vor, hinter, über, unter, zwischen): Das Buch liegt auf dem Tisch.',
  // The dative changes the article of **every** gender. Masculine and neuter share **dem** (einem), feminine is **
  lsht7gs:
    'Dativ حرف تعریف **هر** جنسیتی را تغییر می‌دهد. مذکر و خنثی **dem** (einem) مشترک دارند، مؤنث **der** (einer) و جمع **den** است. بیشتر اسم‌ها در Dativ جمع **-n** هم می‌گیرند.',
  // The definite article in three cases; the dative row is highlighted.
  w0one0p: 'حرف تعریف معرفه در سه حالت؛ ردیف Dativ پررنگ شده است.',
  // Personal pronouns in the dative.
  prk6xty: 'ضمیرهای شخصی در حالت Dativ.',
  // In the dative plural a noun adds **-n** (die Kinder → mit den Kinder**n**), unless the plural already ends in
  '3sayoog':
    'در Dativ جمع اسم **-n** می‌گیرد (die Kinder ← mit den Kinder**n**)، مگر اینکه جمع از قبل به **-n** یا **-s** ختم شود: mit den Auto**s**.',
  // Dative or accusative?
  w36s9v6: 'Dativ یا مفعولی؟',
  // Wem?
  zexcz7r: 'Wem؟',
  // With verbs that have two objects the dative (the receiver) comes first and the accusative (the thing) second:
  '2kteu1i':
    'با فعل‌هایی که دو مفعول دارند، Dativ (گیرنده) اول می‌آید و مفعولی (چیز) دوم: **Ich gebe dem Mann das Buch.** ضمیر پیش از اسم می‌آید: Ich gebe **ihm** das Buch. با دو ضمیر مفعولی اول می‌آید: Ich gebe **es ihm**.',
  // Typical mistakes
  '784kdz6': 'اشتباهات رایج',
  // mich or mir?
  vjelfgy: 'mich یا mir؟',
  // Pronouns in the accusative and dative
  nxfrgzh: 'ضمیرها در حالت مفعولی و Dativ',
  // Accusative pronouns are direct objects (mich, dich, ihn, sie, es, uns, euch, sie, Sie). Dative pronouns are re
  le32ofk:
    'ضمیرهای مفعولی مفعول مستقیم‌اند (mich, dich, ihn, sie, es, uns, euch, sie, Sie). ضمیرهای Dativ گیرنده‌اند و بعد از فعل‌هایی مثل helfen, gefallen و gehören می‌آیند (mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen).',
  // Personal pronouns by case.
  rarythm: 'ضمیرهای شخصی بر اساس حالت.',
  // Only a few forms are the same in both cases: **uns** and **euch**. Everything else you have to tell apart.
  u3to5ig: 'فقط چند شکل در هر دو حالت یکی‌اند: **uns** و **euch**. بقیه را باید از هم تشخیص دهید.',
  // The verb decides. Most verbs take the accusative. A group of common verbs takes the dative instead, and they a
  xb5ds8i:
    'فعل تصمیم می‌گیرد. بیشتر فعل‌ها مفعولی می‌گیرند. گروهی از فعل‌های رایج به‌جای آن Dativ می‌گیرند و ارزش دارد فهرستشان را یاد بگیرید.',
  // Verbs with an accusative or a dative object.
  '8w3b2t9': 'فعل‌هایی با مفعول مفعولی یا Dativ.',
  // How are you?
  ydoqglk: 'حالت چطور است؟',
  // I am cold. / My head hurts.
  epsqh5q: 'من سردم است. / سرم درد می‌کند.',
  // I like the jacket.
  x6cbb6b: 'من ژاکت را دوست دارم.',
  // Two objects
  md3gohy: 'دو مفعول',
  // With verbs like geben or schenken the dative pronoun comes first when the other object is a noun, and the accu
  '4t6xbjs':
    'با فعل‌هایی مثل geben یا schenken وقتی مفعول دیگر اسم است ضمیر Dativ اول می‌آید و وقتی هر دو ضمیرند ضمیر مفعولی اول می‌آید.',
  // I give him the book.
  hstuvx9: 'من کتاب را به او می‌دهم.',
  // I give it to him.
  quf4ex7: 'من آن را به او می‌دهم.',
  // Wo? or Wohin?
  '8fq651s': 'Wo؟ یا Wohin؟',
  // Dative for position, accusative for movement
  a1a65bw: 'Dativ برای وضعیت، مفعولی برای حرکت',
  // in, an, auf, über, unter, vor, hinter, neben and zwischen take the dative when they answer Wo? (position) and
  zfd9du3:
    'in, an, auf, über, unter, vor, hinter, neben و zwischen وقتی به Wo؟ (وضعیت) پاسخ می‌دهند Dativ می‌گیرند و وقتی به Wohin؟ (حرکت به سوی مکانی) پاسخ می‌دهند مفعولی.',
  // The rule
  rw4sj98: 'قاعده',
  // Nine prepositions are “two-way” prepositions: **an, auf, hinter, in, neben, über, unter, vor, zwischen**. Ask
  '8cxhsem':
    'نه حرف اضافهٔ «دوحالته» داریم: **an, auf, hinter, in, neben, über, unter, vor, zwischen**. بپرسید: **Wo؟** (کجاست؟) ← **Dativ**. **Wohin؟** (به کجا؟) ← **مفعولی**.',
  // The same preposition with the dative (position) and the accusative (movement).
  fesrl1u: 'یک حرف اضافه با Dativ (وضعیت) و با مفعولی (حرکت).',
  // Wo? (dative)
  zqenfgr: 'Wo؟ (Dativ)',
  // Ich gehe in den Park.
  '9nhplg2': 'Ich gehe in den Park.',
  // The other prepositions work the same way: hinter (behind), über (above, over), unter (under) and zwischen (bet
  c4p9nzo:
    'حرف‌های اضافهٔ دیگر هم همین‌طور کار می‌کنند: hinter (پشت)، über (بالای)، unter (زیر) و zwischen (بین).',
  // Verbs that go with them
  l5y4mep: 'فعل‌هایی که با آنها می‌آیند',
  // German uses two different verbs: one for a position (no movement) and one for putting something somewhere (mov
  ppk93cz:
    'آلمانی دو فعل متفاوت دارد: یکی برای وضعیت (بدون حرکت) و یکی برای گذاشتن چیزی در جایی (حرکت). گروه اول با **Wo؟ + Dativ** می‌آید و گروه دوم با **Wohin؟ + مفعولی**.',
  // Position verbs and placing verbs.
  nsu07s5: 'فعل‌های وضعیت و فعل‌های گذاشتن.',
  // Wo? (position, dative)
  nv4a9yv: 'Wo؟ (وضعیت، Dativ)',
  // stehen (to stand)
  fitaekg: 'stehen (ایستاده بودن)',
  // stellen (to put upright)
  v9elk1l: 'stellen (ایستاده گذاشتن)',
  // liegen (to lie)
  v72qkxw: 'liegen (افتاده بودن)',
  // legen (to lay down)
  setdszu: 'legen (خوابانده گذاشتن)',
  // sitzen (to sit)
  wv5rh8f: 'sitzen (نشسته بودن)',
  // setzen (to seat), sich setzen (to sit down)
  '9bevgb9': 'setzen (نشاندن)، sich setzen (نشستن)',
  // hängen (to hang, intransitive)
  udorz04: 'hängen (آویزان بودن، لازم)',
  // hängen (to hang something up)
  zmco4tl: 'hängen (چیزی را آویختن)',
  // Short forms
  '8wbqe9g': 'شکل‌های کوتاه',
  // Some prepositions join the article: **in dem → im**, **an dem → am**, **in das → ins**, **an das → ans**, **au
  joqi5ee:
    'بعضی حرف‌های اضافه با حرف تعریف ادغام می‌شوند: **in dem ← im**, **an dem ← am**, **in das ← ins**, **an das ← ans**, **auf das ← aufs**.',
  // I am at the cinema.
  '6ojgm9l': 'من در سینما هستم.',
  // We are going to the cinema.
  rgwfvqf: 'ما به سینما می‌رویم.',
  // The imperative
  d68o38h: 'امر',
  // Commands, instructions and invitations
  phh2r4k: 'دستور، راهنمایی و دعوت',
  // du: the stem without -st and without du (Komm!). ihr: the present tense form without ihr (Kommt!). Sie: the ve
  lo94y2c:
    'du: ریشه بدون -st و بدون du (Komm!). ihr: شکل زمان حال بدون ihr (Kommt!). Sie: اول فعل، بعد Sie (Kommen Sie!).',
  // The three forms
  hfo1egj: 'سه شکل',
  // The imperative of common verbs.
  sbcuvoz: 'امر فعل‌های رایج.',
  // For **du** take the present tense form (du kommst), drop **-st** and the pronoun: **Komm!** An **-e** is added
  zz5i0ob:
    'برای **du** شکل زمان حال را بگیرید (du kommst)، **-st** و ضمیر را حذف کنید: **Komm!** بعد از ریشه‌های ختم‌شده به **-t / -d** یک **-e** اضافه می‌شود (Warte! Arbeite!) و بعد از بیشتر ریشه‌های دیگر اختیاری است. برای **ihr** شکل فعل را نگه دارید و ضمیر را حذف کنید. برای **Sie** فعل را اول بگذارید: **Kommen Sie!**',
  // Vowel changes
  sbskxme: 'تغییر واکه',
  // Verbs with **e → i / ie** keep that change in the du form: **Gib! Nimm! Lies! Iss!** Verbs with an umlaut (a →
  vwxofpv:
    'فعل‌هایی با **e ← i / ie** این تغییر را در شکل du نگه می‌دارند: **Gib! Nimm! Lies! Iss!** فعل‌هایی با Umlaut (a ← ä) آن را حذف می‌کنند: **Fahr! Schlaf! Lauf!** (نه «Fähr!»). شکل‌های ihr و Sie هرگز واکه را عوض نمی‌کنند.',
  // The prefix goes to the end, as in a statement: **Steh auf! Ruft mich an! Kommen Sie mit!**
  '6ybtzlw': 'پیشوند مثل جمله خبری به انتها می‌رود: **Steh auf! Ruft mich an! Kommen Sie mit!**',
  // Get up at 7 o’clock!
  zajnz6c: 'ساعت ۷ بیدار شو!',
  // Go straight ahead!
  crcxlbf: 'مستقیم بروید!',
  // Please be quiet!
  bqw9uf2: 'لطفاً ساکت باشید!',
  // Being polite
  bw421sz: 'مؤدب بودن',
  // Add **bitte** to sound friendly: **Kommen Sie bitte herein.** For requests to people you do not know well, a q
  bp0h5fd:
    'برای دوستانه‌تر شدن **bitte** اضافه کنید: **Kommen Sie bitte herein.** برای درخواست از کسانی که خوب نمی‌شناسید، پرسشی با könnte/würde مؤدبانه‌تر از دستور است و تابلوها و دستور پخت‌ها اغلب از مصدر استفاده می‌کنند (Nicht rauchen!). با **wir** هم فعل اول می‌آید: **Gehen wir!** (برویم!)',
  // war, hatte and the simple past
  r171koc: 'war، hatte و گذشتهٔ ساده',
  // In everyday speech only a few verbs use the simple past: sein (war), haben (hatte) and the modal verbs. Other
  imorixh:
    'در گفتار روزمره فقط چند فعل از گذشتهٔ ساده استفاده می‌کنند: sein (war)، haben (hatte) و فعل‌های وجهی. فعل‌های دیگر وقتی صحبت می‌کنید Perfekt می‌گیرند و وقتی داستان می‌نویسید Präteritum.',
  // war and hatte
  chxsyz4: 'war و hatte',
  // For **sein** and **haben** the simple past (Präteritum) is more common than the Perfekt, even in speech. **ich
  chfcmxe:
    'برای **sein** و **haben** گذشتهٔ ساده (Präteritum) حتی در گفتار از Perfekt رایج‌تر است. **ich** و **er/sie/es** شکل یکسان دارند.',
  // Präteritum of sein and haben.
  ww7ocpy: 'Präteritum فعل‌های sein و haben.',
  // Person
  '7lbr4wk': 'شخص',
  // Yesterday I was ill.
  '3au3m1v': 'دیروز من بیمار بودم.',
  // We had no time.
  o5trvn5: 'ما وقت نداشتیم.',
  // How was the weather?
  ovb1ur1: 'هوا چطور بود؟',
  // Modal verbs
  hw5rile: 'فعل‌های وجهی',
  // The modal verbs are also mostly used in the Präteritum when you talk about the past. They add **-te** to the s
  i7thas2:
    'فعل‌های وجهی هم وقتی دربارهٔ گذشته صحبت می‌کنید بیشتر در Präteritum به کار می‌روند. آنها **-te** به ریشه اضافه می‌کنند، بدون Umlaut (können ← konnte).',
  // Präteritum of the modal verbs (ich / er, sie, es).
  msr9mch: 'Präteritum فعل‌های وجهی (ich / er, sie, es).',
  // Infinitive
  bhuoc97: 'مصدر',
  // Other verbs
  '8u5olzy': 'فعل‌های دیگر',
  // Regular verbs add **-te** (wohnen → ich wohnte), strong verbs change their vowel (fahren → ich fuhr, lesen → i
  '2py6uei':
    'فعل‌های باقاعده **-te** می‌گیرند (wohnen ← ich wohnte)، فعل‌های قوی واکه را عوض می‌کنند (fahren ← ich fuhr, lesen ← ich las). در گفتگو معمولاً برای اینها **Perfekt** به کار می‌رود؛ Präteritum زمان داستان‌های نوشتاری، گزارش و اخبار است. در جنوب منطقهٔ آلمانی‌زبان Perfekt حتی رایج‌تر است.',
  // I bought bread yesterday.
  zmu24he: 'من دیروز نان خریدم.',
  // She bought bread and went home.
  bqo47l1: 'او نان خرید و به خانه رفت.',
  // The Perfekt
  '9kd8e51': 'Perfekt',
  // How to talk about the past
  rsou8c1: 'چطور دربارهٔ گذشته صحبت کنیم',
  // haben or sein in position 2 plus the participle at the end: Ich habe gearbeitet. Wir sind gefahren. Verbs of m
  pdmepq1:
    'haben یا sein در جایگاه ۲ به‌علاوهٔ اسم مفعول در انتها: Ich habe gearbeitet. Wir sind gefahren. فعل‌های حرکت یا تغییر حالت و sein/bleiben از sein استفاده می‌کنند.',
  // How it is built
  g5lc6r0: 'چطور ساخته می‌شود',
  // The Perfekt is the normal past tense of everyday speech. It has two parts: a conjugated form of **haben** or *
  c01bt7w:
    'Perfekt زمان گذشتهٔ معمول گفتار روزمره است. دو بخش دارد: شکل صرف‌شدهٔ **haben** یا **sein** در جایگاه ۲ و **اسم مفعول (Partizip II)** در انتهای جمله.',
  // The Perfekt with haben and with sein.
  pn0ch31: 'Perfekt با haben و با sein.',
  // with haben
  rjo90q5: 'با haben',
  // with sein
  q3suxz2: 'با sein',
  // I played football yesterday.
  a2n0vuv: 'من دیروز فوتبال بازی کردم.',
  // We went to Vienna.
  x0vdov4: 'ما به وین رفتیم.',
  // The participle
  '5tfwcgg': 'اسم مفعول',
  // How the participle is formed.
  lyd2f66: 'اسم مفعول چطور ساخته می‌شود.',
  // Type
  fdtk1dy: 'نوع',
  // Pattern
  '6y8rh1q': 'الگو',
  // Examples
  ms4p35q: 'مثال‌ها',
  // regular
  yfu181t: 'باقاعده',
  // ge- + stem + -t
  '1e7rwh1': 'ge- + ریشه + -t',
  // stem in -t / -d
  s4t5u37: 'ریشه به -t / -d ختم می‌شود',
  // ge- + stem + -et
  udmvwyi: 'ge- + ریشه + -et',
  // strong
  im3fae5: 'قوی',
  // ge- + stem (vowel often changes) + -en
  i079e4m: 'ge- + ریشه (واکه اغلب تغییر می‌کند) + -en',
  // no ge-
  y8e378o: 'بدون ge-',
  // verbs in -ieren and with be-, er-, ver-, ent-, zer-
  fz8mi5u: 'فعل‌های -ieren و فعل‌هایی با be-, er-, ver-, ent-, zer-',
  // separable
  j0jmble: 'جداشدنی',
  // prefix + ge- + stem
  ae4ggg2: 'پیشوند + ge- + ریشه',
  // Learn the participle of every strong verb together with its infinitive (dictionaries list it).
  sqx7rh0: 'اسم مفعول هر فعل قوی را همراه مصدرش یاد بگیرید (فرهنگ‌های لغت آن را می‌آورند).',
  // haben or sein?
  bhojkg7: 'haben یا sein؟',
  // Most verbs use **haben**. Use **sein** for verbs of **movement** from A to B (gehen, fahren, kommen, fliegen),
  jnlp9h8:
    'بیشتر فعل‌ها از **haben** استفاده می‌کنند. **sein** را برای فعل‌های **حرکت** از A به B (gehen, fahren, kommen, fliegen)، برای **تغییر حالت** (aufstehen, einschlafen, werden) و برای خود **sein** و **bleiben** به کار ببرید.',
  // Word order
  uqdpvxc: 'ترتیب واژه‌ها',
  // haben/sein stays in position 2 and the participle moves to the very end, however long the sentence is: **Geste
  vf9m3ka:
    'haben/sein در جایگاه ۲ می‌ماند و اسم مفعول به انتهای جمله می‌رود، جمله هر قدر هم که طولانی باشد: **Gestern habe ich im Supermarkt Brot und Milch gekauft.** با فعل جداشدنی پیشوند به اسم مفعول چسبیده می‌ماند.',
  // bigger, biggest, as big as
  ywwadbn: 'بزرگ‌تر، بزرگ‌ترین، به‌بزرگی',
  // Comparative: adjective + -er + als (schneller als). Superlative: am + adjective + -sten (am schnellsten). Equa
  '0xtuzpl':
    'صفت تفضیلی: صفت + -er + als (schneller als). صفت عالی: am + صفت + -sten (am schnellsten). برابری: so … wie. gut, viel و gern بی‌قاعده‌اند.',
  // Adjectives have three degrees. The **comparative** adds **-er**, the **superlative** (after **am**) adds **-st
  '8mx6qzr':
    'صفت‌ها سه درجه دارند. **تفضیلی** **-er** اضافه می‌کند، **عالی** (بعد از **am**) **-sten** (بعد از -t, -d, -s, -ß, -z **-esten**). بسیاری از صفت‌های کوتاه **Umlaut** می‌گیرند.',
  // Regular comparison.
  wlsexzn: 'مقایسهٔ باقاعده.',
  // Positive
  f0nufkg: 'ساده',
  // Comparative
  haouzy8: 'تفضیلی',
  // Superlative
  bf0hhfc: 'عالی',
  // Irregular forms
  olmeplt: 'شکل‌های بی‌قاعده',
  // Irregular comparison.
  kth4c9j: 'مقایسهٔ بی‌قاعده.',
  // In sentences
  hudrs5p: 'در جمله‌ها',
  // Compare with **als** (than) after a comparative and with **so … wie** (as … as) for things that are equal. **n
  '4495ryg':
    'بعد از صفت تفضیلی با **als** (از) و برای چیزهای برابر با **so … wie** (به اندازهٔ) مقایسه کنید. **nicht so … wie** یعنی یکی کمتر از دیگری است.',
  // My brother is older than I am.
  k9mhkkj: 'برادرم از من بزرگ‌تر است.',
  // I am as tall as you.
  fbao6yk: 'من به اندازهٔ تو قدبلندم.',
  // That is the best.
  ptuhfg4: 'این بهترین است.',
  // I like pizza, but I prefer pasta and like ice cream best.
  '2lcsgso':
    'من پیتزا را دوست دارم، ولی ماکارونی را ترجیح می‌دهم و بستنی را از همه بیشتر دوست دارم.',
  // Ordinal numbers and dates
  tw22g8y: 'عددهای ترتیبی و تاریخ',
  // der erste, der zweite, der dritte …
  o1s4otj: 'der erste, der zweite, der dritte …',
  // Up to 19 add -te (der zweite), from 20 add -ste (der zwanzigste). Exceptions: erste, dritte, siebte, achte. Fo
  '4gc2wj1':
    'تا ۱۹ پایان -te اضافه می‌شود (der zweite) و از ۲۰ به بعد -ste (der zwanzigste). استثناها: erste, dritte, siebte, achte. برای تاریخ am + -ten به کار می‌رود: am ersten Mai.',
  // Ordinal numbers say the position in a row: first, second, third. In writing they are shown with a **period** a
  '7ibeeov':
    'عددهای ترتیبی جایگاه در یک ردیف را می‌گویند: اول، دوم، سوم. در نوشتار با یک **نقطه** بعد از رقم نشان داده می‌شوند: **der 3. Oktober**. پایان صفت می‌گیرند، پس باید پایان درست را به ریشه اضافه کنید.',
  // Ordinal numbers (stem + -e) and the form in dates (am + -en).
  ayn3sl8: 'عددهای ترتیبی (ریشه + -e) و شکل آنها در تاریخ (am + -en).',
  // Number
  hkscddn: 'عدد',
  // Exceptions
  lp3t5qo: 'استثناها',
  // 1 → erste, 3 → dritte, 7 → siebte, 8 → achte. From 20 the ending is -ste (zwanzigste, dreißigste).
  ttj8rl3:
    '۱ ← erste، ۳ ← dritte، ۷ ← siebte، ۸ ← achte. از ۲۰ به بعد پایان -ste است (zwanzigste, dreißigste).',
  // Dates and floors
  '79rl159': 'تاریخ و طبقه‌ها',
  // For “on a date” use **am** + the ordinal ending in **-en**. For “which date is it?” use the nominative: **Heut
  ovaeye3:
    'برای «در یک تاریخ» از **am** + عدد ترتیبی با پایان **-en** استفاده کنید. برای «امروز چندم است؟» حالت فاعلی: **Heute ist der 3. Mai.** همین الگو برای طبقه‌ها هم کار می‌کند: **im dritten Stock**.',
  // My birthday is on 1 May.
  yusvxzu: 'تولد من اول مه است.',
  // Today is 3 October.
  ikwy2t5: 'امروز سوم اکتبر است.',
  // She lives on the fourth floor.
  kmlhibs: 'او در طبقهٔ چهارم زندگی می‌کند.',
  // Joining two sentences
  '2m4ld2x': 'وصل کردن دو جمله',
  // These conjunctions join two main clauses and do not change the word order: the verb stays in position 2 after
  bdhmjz9:
    'این حرف‌های ربط دو جملهٔ اصلی را وصل می‌کنند و ترتیب واژه‌ها را تغییر نمی‌دهند: فعل بعد از آنها در جایگاه ۲ می‌ماند. denn دلیل می‌آورد؛ sondern یک جملهٔ منفی را اصلاح می‌کند (nicht …, sondern …).',
  // The five conjunctions
  knvtx7f: 'پنج حرف ربط',
  // Coordinating conjunctions.
  f0onflz: 'حرف‌های ربط هم‌پایه.',
  // Conjunction
  v1f4tpa: 'حرف ربط',
  // Meaning
  cwaxvwu: 'معنی',
  // and (adds)
  ba0a19g: 'و (افزودن)',
  // or (alternative)
  q9wbyje: 'یا (انتخاب)',
  // but (contrast)
  q6tcyta: 'اما (تضاد)',
  // because (reason)
  b2v9cnh: 'چون (دلیل)',
  // but rather (after a negative)
  p321ywf: 'بلکه (بعد از منفی)',
  // The word order stays the same
  '2jx3r60': 'ترتیب واژه‌ها همان می‌ماند',
  // After these conjunctions each clause keeps its normal order, with the verb in position 2. The conjunction coun
  mbl9ppb:
    'بعد از این حرف‌های ربط هر جمله ترتیب عادی خود را نگه می‌دارد و فعل در جایگاه ۲ است. حرف ربط «جایگاه ۰» حساب می‌شود. این با **weil** (آن هم «چون») فرق دارد که فعل را به انتها می‌فرستد.',
  // verb in position 2
  lyp598r: 'فعل در جایگاه ۲',
  // weil
  w1ge9s3: 'weil',
  // verb at the end
  '3da4sf7': 'فعل در انتها',
  // aber or sondern?
  xdmohoe: 'aber یا sondern؟',
  // Use **sondern** when the first part is negative and the second part replaces it. Use **aber** for a contrast t
  hwdaxfh:
    'وقتی بخش اول منفی است و بخش دوم جایگزینش می‌شود از **sondern** استفاده کنید. برای تضادی که چیزی را جایگزین نمی‌کند از **aber** استفاده کنید.',
  // That is not red but orange.
  '81zk8i6': 'این قرمز نیست، بلکه نارنجی است.',
  // The dress is beautiful, but expensive.
  i7gfun2: 'لباس زیباست، اما گران.',
  // Polite requests
  o4qima8: 'درخواست مؤدبانه',
  // Könnten Sie …? Ich hätte gern …
  j5f2obz: 'Könnten Sie …؟ Ich hätte gern …',
  // Use Konjunktiv II forms to sound polite: Könnten Sie …? Würden Sie …? Ich hätte gern … Ich möchte … The main v
  bzxps8v:
    'برای مؤدب بودن از شکل‌های Konjunktiv II استفاده کنید: Könnten Sie …؟ Würden Sie …؟ Ich hätte gern … Ich möchte … فعل اصلی به انتها می‌رود.',
  // Why use them
  d371gya: 'چرا از آنها استفاده کنیم',
  // A direct question or a command can sound blunt in German. The **Konjunktiv II** forms of a few common verbs so
  amhfiz3:
    'در آلمانی یک پرسش یا دستور مستقیم می‌تواند خشن به نظر برسد. شکل‌های **Konjunktiv II** چند فعل رایج درخواست یا آرزو را نرم‌تر می‌کنند. در مغازه‌ها، ادارات و پشت تلفن همیشه به کار می‌روند.',
  // Blunt
  y9jzq36: 'خشن',
  // sounds direct
  d1d5rkb: 'مستقیم به نظر می‌رسد',
  // Polite
  abfmpd6: 'مؤدبانه',
  // sounds friendly
  '3ch9m7f': 'دوستانه به نظر می‌رسد',
  // Konjunktiv II of four important verbs.
  b7k5fhk: 'Konjunktiv II چهار فعل مهم.',
  // With **würde** you can make a polite form of almost any verb: **würde + infinitive** (Ich würde gern ein Eis e
  uqezpkl:
    'با **würde** می‌توانید برای تقریباً هر فعلی شکل مؤدبانه بسازید: **würde + مصدر** (Ich würde gern ein Eis essen). **möchte** (دوست دارم) شکل مؤدبانهٔ mögen است.',
  // Phrases to learn
  '8ca5a29': 'عبارت‌هایی برای یادگیری',
  // Could you please help me?
  '4nngccp': 'لطفاً می‌توانید کمکم کنید؟',
  // Would you please repeat that?
  sp59e33: 'لطفاً می‌توانید تکرار کنید؟',
  // I would like a coffee.
  sxs9wxy: 'من یک قهوه می‌خواهم.',
  // I would like to go to the cinema.
  '9xsh8uw': 'دوست دارم به سینما بروم.',
  // I would like to make an appointment.
  c79hgrb: 'می‌خواهم قرار بگذارم.',
  // Comparing: -er als, am -sten
  ezmdhc0: 'مقایسه: -er als, am -sten',
  // und, oder, aber, denn, sondern
  qyw93tq: 'und, oder, aber, denn, sondern',
  // denn
  '4z3r7og': 'denn',
};

export default A12_GRAMMAR_FA;
