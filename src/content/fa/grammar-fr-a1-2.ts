import type { Dict } from './translate';

/** Persian text of the FR-A1-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_A12_GRAMMAR_FA: Dict = {
  // Pronominal verbs
  '8xl83tt': 'فعل‌های ضمیری (دووضعی)',
  // Why is there a little word before the verb?
  '2h9n6jf': 'چرا پیش از فعل یک واژهٔ کوچک می‌آید؟',
  // A pronominal verb comes with a pronoun that matches the subject: me, te, se, nous, vous, se. Me, te and se sho
  azvrck8:
    'فعل ضمیری همراه با ضمیری می‌آید که با فاعل مطابقت دارد: me، te، se، nous، vous، se. ضمیرهای me، te و se پیش از واکه یا h به m’، t’، s’ کوتاه می‌شوند. در جملهٔ منفی، ne پیش از این ضمیر می‌آید.',
  // The pronoun changes with the subject
  '22wh9zd': 'ضمیر همراه با فاعل تغییر می‌کند',
  // Verbs like **se lever** (to get up) are built with a pronoun that points back to the subject. You cannot leave
  kbozurp:
    'فعل‌هایی مانند **se lever** (بلند شدن) با ضمیری ساخته می‌شوند که به فاعل برمی‌گردد. نمی‌توانید آن را حذف کنید: *je me lève*، نه *je lève* (که به معنی «بلند می‌کنم» است).',
  // Present tense of three pronominal verbs.
  hudwwnp: 'زمان حال سه فعل ضمیری.',
  // Spot the pattern
  l33pbfd: 'الگو را پیدا کنید',
  // The pronoun is me, te, se, nous, vous, se: it always repeats the person of the subject.
  '57mxmwr': 'ضمیر یکی از me، te، se، nous، vous، se است و همیشه شخص فاعل را تکرار می‌کند.',
  // Before a vowel or a silent h the short pronouns elide: je m’habille, tu t’habilles, elle s’habille.
  '7td03cq':
    'پیش از واکه یا h صامت، ضمیرهای کوتاه ادغام می‌شوند: je m’habille، tu t’habilles، elle s’habille.',
  // Saying no, and the infinitive
  bweo2pt: 'منفی کردن و حالت مصدری',
  // Put **ne** before the pronoun and **pas** after the verb: *Je ne me lève pas tôt.* In the infinitive the prono
  g3d1rfx:
    '**ne** را پیش از ضمیر و **pas** را پس از فعل بگذارید: *Je ne me lève pas tôt.* در حالت مصدری هم ضمیر باقی می‌ماند و با فاعل مطابقت می‌کند: *Je vais me coucher. Nous allons nous reposer.*',
  // I wake up at six.
  '7m6v1qe': 'من ساعت شش بیدار می‌شوم.',
  // She gets dressed quickly.
  onioa6c: 'او سریع لباس می‌پوشد.',
  // We do not go to bed early.
  txwzu9d: 'ما زود به رختخواب نمی‌رویم.',
  // How often?
  qqvoxt2: 'هر چند وقت یک‌بار؟',
  // Always, often, sometimes, never
  '9k45k9y': 'همیشه، اغلب، گاهی، هرگز',
  // Toujours, souvent, rarement and parfois go right after the verb. Never is ne … jamais around the verb, without
  r9eef8e:
    'واژه‌های toujours، souvent، rarement و parfois بلافاصله پس از فعل می‌آیند. برای «هرگز» از ne … jamais در دو طرف فعل استفاده می‌شود، بدون pas. عبارت‌های tous les jours، d’habitude و parfois می‌توانند در آغاز جمله هم بیایند.',
  // From always to never
  qp0hnvl: 'از همیشه تا هرگز',
  // Frequency words, from most to least often.
  uakcvts: 'قیدهای تکرار، از بیشترین تا کمترین.',
  // always
  e9zpwbh: 'همیشه',
  // usually
  pevaa9r: 'معمولاً',
  // often
  vrl4w1h: 'اغلب',
  // sometimes
  '6s7g7pi': 'گاهی',
  // from time to time
  r92pafn: 'گاهی اوقات',
  // never
  e7lttic: 'هرگز',
  // Short adverbs sit right **after the conjugated verb**: *Il se couche souvent tard.* Longer phrases (tous les j
  au8xw1p:
    'قیدهای کوتاه دقیقاً **پس از فعل صرف‌شده** قرار می‌گیرند: *Il se couche souvent tard.* عبارت‌های بلندتر (tous les jours، de temps en temps، d’habitude) و parfois در آغاز جمله هم بسیار رایج‌اند: *Tous les jours, je travaille.*',
  // **Jamais** is a negative word that works like pas: **ne** goes before the verb (and before a pronominal verb’s
  k5ovieh:
    '**Jamais** واژه‌ای منفی است که مانند pas عمل می‌کند: **ne** پیش از فعل (و پیش از ضمیر فعل ضمیری) و **jamais** پس از آن می‌آید. هرگز pas اضافه نکنید.',
  // We never have dinner before eight.
  wxxrhdk: 'ما هرگز پیش از ساعت هشت شام نمی‌خوریم.',
  // He never arrives late.
  '8dq74ks': 'او هرگز دیر نمی‌رسد.',
  // In an answer
  t2bzfh3: 'در پاسخ',
  // In a short spoken answer jamais can stand alone: “Tu fais la vaisselle ? – Jamais !”
  zz8iblz:
    'در پاسخ کوتاه گفتاری، jamais می‌تواند به تنهایی بیاید: «Tu fais la vaisselle ? – Jamais !»',
  // First, then, finally
  '3uhm25v': 'اول، بعد، در نهایت',
  // Putting the day in order and giving the time
  rd3hty0: 'مرتب کردن کارهای روز و گفتن ساعت',
  // Order a day with d’abord, ensuite or puis, and enfin. Avant and après take a noun. For clock times use à (exac
  '0zssf0l':
    'کارهای روز را با d’abord، ensuite یا puis و enfin مرتب کنید. پس از avant و après اسم می‌آید. برای ساعت از à (دقیق)، vers (حدود) و de … à … (از … تا) استفاده کنید.',
  // The order of a day
  r8fc05t: 'ترتیب کارهای روز',
  // Words that put events in order.
  '3826cvi': 'واژه‌هایی که رویدادها را به ترتیب می‌آورند.',
  // then, next
  '84e9fmx': 'بعد، سپس',
  // avant + noun
  '50nnsfd': 'avant + اسم',
  // before
  dld9jmf: 'پیش از',
  // après + noun
  k30t4z4: 'après + اسم',
  // after
  '5qvhtch': 'پس از',
  // Use **d’abord** for the first step, **ensuite** or **puis** for the next ones and **enfin** for the last. Enfi
  ztan25h:
    'از **d’abord** برای مرحلهٔ اول، از **ensuite** یا **puis** برای مراحل بعدی و از **enfin** برای آخرین مرحله استفاده کنید. Enfin فهرست را می‌بندد: آن را برای مرحلهٔ دوم به کار نبرید.',
  // À, vers and de … à …
  '72aoii4': 'À، vers و de … à …',
  // Three ways to give a time.
  h1fnet6: 'سه روش برای گفتن زمان.',
  // at exactly
  y8ll32t: 'دقیقاً در ساعت',
  // from … to …
  hhwmugr: 'از … تا …',
  // I come home around half past six.
  uf1fmz5: 'حدود ساعت شش و نیم به خانه برمی‌گردم.',
  // We have dinner at eight.
  '99y6iir': 'ساعت هشت شام می‌خوریم.',
  // The passé composé with avoir
  y2v2qpy: 'passé composé با avoir',
  // How do I say what happened?
  m40tieg: 'چطور بگویم چه اتفاقی افتاد؟',
  // The passé composé is avoir in the present plus a past participle: j’ai mangé, nous avons fini. Regular partici
  drvv244:
    'passé composé از زمان حال avoir به همراه اسم مفعول ساخته می‌شود: j’ai mangé، nous avons fini. اسم مفعول‌های باقاعده به -é (فعل‌های -er)، -i (فعل‌های -ir) و -u (فعل‌های -re) ختم می‌شوند؛ برخی نیز بی‌قاعده‌اند. ne … pas دو طرف avoir قرار می‌گیرد.',
  // Avoir + past participle
  '5sqbxhz': 'avoir + اسم مفعول',
  // The **passé composé** talks about finished events. It has two parts: the present of **avoir** and the **past p
  '1n8gsdg':
    '**passé composé** دربارهٔ رویدادهای تمام‌شده صحبت می‌کند. دو بخش دارد: زمان حال **avoir** و **اسم مفعول** فعل. اسم مفعول پس از avoir تغییر نمی‌کند.',
  // The passé composé of manger, finir and attendre.
  i8w2ymm: 'passé composé فعل‌های manger، finir و attendre.',
  // Form the participle
  hhzbv3s: 'ساختن اسم مفعول',
  // Irregular participles and the negative
  uqnv94r: 'اسم مفعول‌های بی‌قاعده و جملهٔ منفی',
  // Common irregular participles.
  '0uvoagf': 'اسم مفعول‌های بی‌قاعدهٔ رایج.',
  // In the negative **ne … pas** goes around **avoir**, not around the participle: *Je n’ai pas mangé.*
  wsbtoqh:
    'در جملهٔ منفی **ne … pas** دو طرف **avoir** قرار می‌گیرد، نه دو طرف اسم مفعول: *Je n’ai pas mangé.*',
  // Last night I watched a film.
  '4pbiyj5': 'دیشب یک فیلم تماشا کردم.',
  // We have not finished.
  mve6ffb: 'هنوز تمام نکرده‌ایم.',
  // Past and future time markers
  dtmf8vt: 'نشانه‌های زمانی گذشته و آینده',
  // Last week, next month, two days ago, in two days
  '5w7b646': 'هفتهٔ گذشته، ماه آینده، دو روز پیش، تا دو روز دیگر',
  // Look back with hier, avant-hier and il y a + a length of time. Look ahead with demain, après-demain and dans +
  bbgn4ji:
    'برای اشاره به گذشته از hier، avant-hier و il y a + مدت زمان استفاده کنید. برای اشاره به آینده از demain، après-demain و dans + مدت زمان استفاده کنید. dernier و prochain پس از اسم می‌آیند و با آن مطابقت می‌کنند.',
  // Looking back and looking ahead
  '4a4wd4p': 'نگاه به گذشته و نگاه به آینده',
  // Time markers by direction.
  ynuoih3: 'نشانه‌های زمانی بر اساس جهت زمان.',
  // **Il y a** + a length of time means *ago*; **dans** + a length of time means *in*. They are never interchangea
  rnj72uw:
    '**Il y a** + مدت زمان یعنی *پیش/قبل*؛ **dans** + مدت زمان یعنی *تا … دیگر*. این دو هرگز جایگزین هم نمی‌شوند.',
  // dernier and prochain
  wmrm9pf: 'dernier و prochain',
  // With time nouns **dernier** (last) and **prochain** (next) go after the noun and agree with it: *la semaine de
  zantmbt:
    'با اسم‌های زمانی، **dernier** (گذشته) و **prochain** (آینده) پس از اسم می‌آیند و با آن مطابقت می‌کنند: *la semaine dernière* (مؤنث)، *le mois prochain* (مذکر)، *samedi dernier*.',
  // My niece called last week.
  mzchbua: 'خواهرزاده‌ام/برادرزاده‌ام هفتهٔ گذشته تماس گرفت.',
  // My cousin arrives in two days.
  s9ef396: 'پسرعمو/دخترعمویم تا دو روز دیگر می‌رسد.',
  // Say “it” and “them” without repeating the noun
  '2dovek4': 'گفتن «آن» و «آن‌ها» بدون تکرار اسم',
  // Le, la, l’ and les replace a known thing and go right before the verb: je la prends. With an infinitive they g
  abxh031:
    'ضمیرهای le، la، l’ و les جایگزین چیزی می‌شوند که قبلاً شناخته شده و دقیقاً پیش از فعل قرار می‌گیرند: je la prends. با مصدر، پیش از مصدر می‌آیند. در جملهٔ منفی ne پیش از ضمیر می‌آید و در passé composé ضمیر پیش از avoir قرار می‌گیرد.',
  // Which pronoun?
  bc94whg: 'کدام ضمیر؟',
  // Instead of repeating a noun that was already mentioned, use a **direct object pronoun**. It has the same gende
  b9mnmem:
    'به جای تکرار اسمی که قبلاً به آن اشاره شده، از **ضمیر مفعول مستقیم** استفاده کنید. این ضمیر همان جنس و شمار اسمی را دارد که جایگزینش می‌شود.',
  // Direct object pronouns for things.
  cmv26fr: 'ضمیرهای مفعول مستقیم برای اشیا.',
  // le lit (masculine)
  yeyu0ku: 'le lit (مذکر)',
  // la lampe (feminine)
  jp1xdhy: 'la lampe (مؤنث)',
  // l’armoire (vowel)
  fq7edlg: 'l’armoire (واکه)',
  // les rideaux (plural)
  nkvlmr1: 'les rideaux (جمع)',
  // The pronoun comes before the verb, the opposite of the English word order: je prends la lampe becomes je la pr
  zqvwphf:
    'ضمیر پیش از فعل می‌آید، برخلاف ترتیب واژه‌ها در انگلیسی: je prends la lampe تبدیل به je la prends می‌شود.',
  // Le and la both become l’ before a vowel or a silent h.
  thosfg3: 'هر دو ضمیر le و la پیش از واکه یا h صامت به l’ تبدیل می‌شوند.',
  // Where does it go?
  qnjvjje: 'کجا قرار می‌گیرد؟',
  // The pronoun stands directly before the conjugated verb. With **aller** or **vouloir** + infinitive it stands b
  fgypz5b:
    'ضمیر دقیقاً پیش از فعل صرف‌شده قرار می‌گیرد. با **aller** یا **vouloir** + مصدر، پیش از مصدر می‌آید. در جملهٔ منفی، **ne** پیش از ضمیر و **pas** پس از فعل قرار می‌گیرد. در passé composé ضمیر پیش از **avoir** می‌آید.',
  // The same sentence in four patterns.
  k7qxjll: 'یک جمله در چهار الگو.',
  // With an infinitive
  '900ao5w': 'با مصدر',
  // The plumber repairs the shower. He repairs it.
  ub0015x: 'لوله‌کش دوش را تعمیر می‌کند. او آن را تعمیر می‌کند.',
  // Do you like these armchairs? Yes, I like them.
  n9omtz5: 'این مبل‌های تک‌نفره را دوست دارید؟ بله، آن‌ها را دوست دارم.',
  // The little word y
  bx4l7ti: 'واژهٔ کوچک y',
  // Replace “there” with a single letter
  ki1hwb5: 'جایگزین کردن «آنجا» با یک حرف',
  // Y replaces a place introduced by à, dans, chez or en. It stands before the verb, like le, la and les: j’y vais
  ofn2jra:
    'y جایگزین مکانی می‌شود که با à، dans، chez یا en آمده باشد. مانند le، la و les پیش از فعل قرار می‌گیرد: j’y vais. در جملهٔ منفی ne پیش از y می‌آید و با مصدر، y پیش از مصدر قرار می‌گیرد.',
  // One letter for a whole place
  iza7m18: 'یک حرف به جای کل یک مکان',
  // When the place is already known, do not repeat it. **Y** means *there*: *Tu vas à la cave ? — Oui, j’y vais.*
  lafw3h2:
    'وقتی مکان از قبل مشخص است، آن را تکرار نکنید. **Y** به معنی *آنجا* است: *Tu vas à la cave ? — Oui, j’y vais.* این ضمیر جایگزین عبارتی مانند **à la cave**، **dans la chambre** یا **en ville** می‌شود.',
  // A place phrase and its replacement with y.
  qnjgymm: 'عبارت مکانی و جایگزین آن با y.',
  // With the place
  u155snr: 'با اسم مکان',
  // With y
  '7tpv6up': 'با y',
  // Y always comes right before the verb, never at the end of the sentence.
  xu06mhk: 'y همیشه دقیقاً پیش از فعل می‌آید و هرگز در پایان جمله قرار نمی‌گیرد.',
  // Before a vowel, je and ne drop their vowel: j’y vais, je n’y vais pas.
  '3gv8n2p': 'پیش از واکه، je و ne واکهٔ خود را از دست می‌دهند: j’y vais، je n’y vais pas.',
  // Position with an infinitive
  '6s5bflm': 'جایگاه با مصدر',
  // With **aller** + infinitive, y stands before the infinitive: *Je vais y aller. Nous allons y habiter.* In the
  yeqwzio:
    'با **aller** + مصدر، y پیش از مصدر قرار می‌گیرد: *Je vais y aller. Nous allons y habiter.* در جملهٔ منفی، دو بخش **ne … pas** دو طرف فعل صرف‌شده قرار می‌گیرند: *Je ne vais pas y aller.*',
  // Are you going to the garage? — No, I am not going there.
  gh3jlzj: 'به گاراژ می‌روید؟ — نه، آنجا نمی‌روم.',
  // They are going to live there next year.
  mc3e5rj: 'آن‌ها سال آینده قرار است آنجا زندگی کنند.',
  // Rules and orders
  xkn84up: 'قوانین و دستورها',
  // How signs and house rules are written
  '9klrgkx': 'تابلوها و قوانین خانه چطور نوشته می‌شوند',
  // Written rules on signs use the infinitive (Ne pas fumer) or il est interdit de + infinitive. To tell someone d
  ircxn1n:
    'قوانین نوشتاری روی تابلوها از مصدر (Ne pas fumer) یا il est interdit de + مصدر استفاده می‌کنند. برای خطاب مستقیم به کسی، از وجه امری استفاده کنید (Fermez la porte !). در حالت منفی، ne … pas دو طرف فعل قرار می‌گیرد.',
  // On a sign: the infinitive
  ff6m07h: 'روی تابلو: مصدر',
  // A sign speaks to everybody, so it uses the **infinitive**: *Ne pas fumer. Ne pas entrer. Ne pas déranger.* A m
  '93t069b':
    'تابلو همه را خطاب قرار می‌دهد، بنابراین از **مصدر** استفاده می‌کند: *Ne pas fumer. Ne pas entrer. Ne pas déranger.* قانون رسمی‌تر از **il est interdit de** + مصدر استفاده می‌کند، از *interdit* (ممنوع).',
  // Two ways to write a rule.
  '14gsv5h': 'دو روش برای نوشتن یک قانون.',
  // Formal
  '4q6ym7k': 'رسمی',
  // In a negative infinitive, ne pas stay together before the verb: ne pas fumer, not ne fumer pas.
  h0tgrbn: 'در مصدر منفی، ne pas کنار هم و پیش از فعل می‌مانند: ne pas fumer، نه ne fumer pas.',
  // To a person: the imperative
  uohdesh: 'خطاب به یک شخص: وجه امری',
  // When you speak to someone, use the **imperative**: it is the present tense of tu, nous or vous without the pro
  cv8aqk6:
    'وقتی با کسی صحبت می‌کنید، از **وجه امری** استفاده کنید: همان زمان حال tu، nous یا vous بدون ضمیر فاعلی. در فعل‌های -er، شکل tu حرف -s خود را از دست می‌دهد: *tu fermes* می‌شود *ferme*. در حالت منفی **ne … pas** دو طرف فعل قرار می‌گیرد: *Ne faites pas de bruit !*',
  // The imperative of fermer and faire.
  k60h35t: 'وجه امری فعل‌های fermer و faire.',
  // faire (negative)
  anh3egt: 'faire (منفی)',
  // Smoking is forbidden in the building.
  vaft9wy: 'سیگار کشیدن در ساختمان ممنوع است.',
  // Do not leave your keys outside!
  '5iw2znj': 'کلیدهایتان را بیرون نگذارید!',
  // Say exactly where something is
  fxp23i8: 'دقیقاً بگویید چیزی کجاست',
  // Longer place words end in de: au-dessus de, en dessous de, au milieu de, autour de, à l’intérieur de, au fond
  ipu2ozp:
    'عبارت‌های مکانی بلندتر به de ختم می‌شوند: au-dessus de، en dessous de، au milieu de، autour de، à l’intérieur de، au fond de. حرف de با حرف تعریف ادغام می‌شود: du (de + le) و des (de + les)، اما de la و de l’ ثابت می‌مانند.',
  // Place words that end in de
  iixrydx: 'عبارت‌های مکانی که به de ختم می‌شوند',
  // You already know **sur**, **sous**, **devant**, **derrière** and **à côté de**. These longer expressions work
  z6u6bde:
    'شما از قبل **sur**، **sous**، **devant**، **derrière** و **à côté de** را می‌شناسید. این عبارت‌های بلندتر مانند **à côté de** عمل می‌کنند: ابتدا **de** و سپس مکان می‌آید.',
  // Place expressions with de.
  '0mbjs4d': 'عبارت‌های مکانی با de.',
  // Expression
  st5j831: 'عبارت',
  // in the middle of
  v12vk6u: 'در وسطِ',
  // at the back of
  ma7me74: 'در انتهایِ / تهِ',
  // de joins the article
  '2lyjs70': 'ادغام de با حرف تعریف',
  // **De** merges with **le** and **les**: de + le = **du**, de + les = **des**. With **la** and **l’** nothing ch
  z6qg3i2:
    '**De** با **le** و **les** ادغام می‌شود: de + le = **du**، de + les = **des**. با **la** و **l’** هیچ تغییری رخ نمی‌دهد.',
  // De + article.
  e5zxfmf: 'de + حرف تعریف.',
  // The mirror is above the sink.
  vnv0zpp: 'آینه بالای روشویی است.',
  // The children play in the middle of the garden.
  '4urhmkc': 'بچه‌ها وسط باغ بازی می‌کنند.',
  // Which hotel is cheaper? Which beach is nicer?
  tz3ll6d: 'کدام هتل ارزان‌تر است؟ کدام ساحل زیباتر است؟',
  // Compare two things with plus, moins or aussi + adjective + que. The adjective agrees with the first noun. Bon
  '13iy6gl':
    'دو چیز را با plus، moins یا aussi + صفت + que مقایسه کنید. صفت با اسم اول مطابقت می‌کند. bon استثناست: صورت مقایسه‌ای آن meilleur است و هرگز plus bon گفته نمی‌شود.',
  // More, less, as
  '6ie55m7': 'بیشتر، کمتر، به اندازهٔ',
  // Put the little word before the adjective and **que** before the thing you compare with. **Plus** means *more*,
  zgqs0fg:
    'واژهٔ کوچک را پیش از صفت و **que** را پیش از چیزی که با آن مقایسه می‌کنید بگذارید. **Plus** یعنی *بیشتر*، **moins** یعنی *کمتر*، **aussi** یعنی *به اندازهٔ …*.',
  // Three ways to compare.
  vlqy7ze: 'سه روش برای مقایسه.',
  // more
  '4929ofy': 'بیشتر',
  // plus + adjective + que
  tih76tk: 'plus + صفت + que',
  // less
  frk96tq: 'کمتر',
  // moins + adjective + que
  '6m069kq': 'moins + صفت + que',
  // aussi + adjective + que
  vs9e1hc: 'aussi + صفت + que',
  // The adjective does not change form for the comparison, but it still agrees with the first noun: la chambre est
  ihp94mr:
    'صفت برای مقایسه شکل خاصی نمی‌گیرد، اما همچنان با اسم اول مطابقت می‌کند: la chambre est moins chère، les prix sont moins chers.',
  // Que becomes qu’ before a vowel: plus grand qu’avant.
  dsorz6k: 'que پیش از واکه به qu’ تبدیل می‌شود: plus grand qu’avant.',
  // bon becomes meilleur
  w3ssmkw: 'bon تبدیل به meilleur می‌شود',
  // The adjective **bon** (good) has its own comparative: **meilleur**, **meilleure**, **meilleurs**, **meilleures
  kdkmrm0:
    'صفت **bon** (خوب) صورت مقایسه‌ای مخصوص به خود دارد: **meilleur**، **meilleure**، **meilleurs**، **meilleures**. در فرانسوی هرگز *plus bon* نمی‌گویند. برای *کمتر خوب* از **moins bon** استفاده کنید.',
  // The campsite is cheaper than the hotel.
  mwpc2nz: 'کمپینگ از هتل ارزان‌تر است.',
  // This beach is better for children.
  fvd3zvx: 'این ساحل برای بچه‌ها بهتر است.',
  // -ir verbs that do not follow finir
  b04ypq0: 'فعل‌های -ir که از الگوی finir پیروی نمی‌کنند',
  // Partir, sortir and dormir are -ir verbs without -iss-. The singular drops the last consonant of the stem and a
  fwd9bfy:
    'فعل‌های partir، sortir و dormir فعل‌های -ir بدون -iss- هستند. در مفرد، آخرین همخوان ریشه حذف می‌شود و پایان‌های -s، -s، -t اضافه می‌شوند (je pars، tu pars، il part)؛ جمع آن‌ها باقاعده است (nous partons).',
  // One pattern for three verbs
  f6hdbzh: 'یک الگو برای سه فعل',
  // Present tense of partir, sortir and dormir.
  xiqbjsn: 'زمان حال فعل‌های partir، sortir و dormir.',
  // Compare with finir: nous finissons, but nous partons. There is no -iss- in these verbs.
  o836ujn:
    'با finir مقایسه کنید: nous finissons، اما nous partons. در این فعل‌ها -iss- وجود ندارد.',
  // In the singular the t of part- and the m of dorm- disappear: je pars, je dors.
  img42ys: 'در مفرد، حرف t در part- و حرف m در dorm- حذف می‌شوند: je pars، je dors.',
  // Where to? With what?
  k52etcb: 'به کجا؟ با چه کسی؟',
  // **Partir** takes **à** or **en** for a destination (*partir à Rome, partir en France*) and **de** for the star
  f3bshj2:
    '**Partir** برای مقصد با **à** یا **en** می‌آید (*partir à Rome، partir en France*) و برای مبدأ با **de** (*partir de Paris*). **Sortir** یعنی بیرون رفتن و **sortir avec** یعنی با کسی بیرون رفتن.',
  // I am leaving on holiday on Monday.
  '2x8b8n9': 'دوشنبه به تعطیلات می‌روم.',
  // They are sleeping in a tent.
  '1bo67th': 'آن‌ها در چادر می‌خوابند.',
  // The passé composé with être
  z03aosl: 'passé composé با être',
  // Verbs of movement and change (aller, arriver, partir, rester, sortir, venir …) form the passé composé with êtr
  p9i438y:
    'فعل‌های حرکت و تغییر وضعیت (aller، arriver، partir، rester، sortir، venir …) گذشتهٔ passé composé را با être می‌سازند. در این حالت اسم مفعول با فاعل مطابقت می‌کند: elle est allée، nous sommes partis.',
  // être instead of avoir
  elef426: 'être به جای avoir',
  // Most verbs take **avoir** (*j’ai mangé*). A small group takes **être** in the present plus the participle. The
  '30g11ed':
    'بیشتر فعل‌ها با **avoir** می‌آیند (*j’ai mangé*). گروه کوچکی با زمان حال **être** به همراه اسم مفعول ساخته می‌شوند. اسم مفعول مانند صفت رفتار می‌کند: برای مؤنث **-e** و برای جمع **-s** اضافه کنید.',
  // aller in the passé composé.
  ubxlovp: 'فعل aller در passé composé.',
  // Je suis allé / allée and tu es allé / allée sound the same: the agreement shows only in writing.
  qyvt4vc:
    'تلفظ Je suis allé / allée و tu es allé / allée یکسان است: مطابقت فقط در نوشتار دیده می‌شود.',
  // Nous sommes allés, vous êtes allés and ils sont allés add -s; elles sont allées adds -es.
  rcozkq9:
    'در Nous sommes allés، vous êtes allés و ils sont allés حرف -s و در elles sont allées پسوند -es اضافه می‌شود.',
  // Which verbs take être?
  h7vcais: 'کدام فعل‌ها با être می‌آیند؟',
  // Learn them as a group: **aller, venir, arriver, partir, rester, sortir, entrer, rentrer, tomber, monter, desce
  cfp98bf:
    'آن‌ها را به صورت یک گروه یاد بگیرید: **aller, venir, arriver, partir, rester, sortir, entrer, rentrer, tomber, monter, descendre, naître, mourir**. بقیهٔ فعل‌هایی که می‌شناسید (visiter، réserver، prendre، dormir …) با avoir می‌آیند.',
  // être or avoir?
  hmtpfbu: 'être یا avoir؟',
  // My parents left on Monday.
  '8h2st27': 'پدر و مادرم دوشنبه رفتند.',
  // Léa did not stay at the hotel.
  wygz3c8: 'لئا در هتل نماند.',
  // Describing a place or a holiday in the past
  ma1ge32: 'توصیف یک مکان یا تعطیلات در گذشته',
  // To describe how things were, use c’était (it was), il y avait (there was, there were) and il faisait beau (the
  a49c42q:
    'برای توصیف اینکه اوضاع چطور بود، از c’était (بود)، il y avait (وجود داشت/داشتند) و il faisait beau (هوا خوب بود) استفاده کنید. این عبارت‌ها برای مفرد و جمع تغییر نمی‌کنند.',
  // Three phrases to describe the past
  vxs76tg: 'سه عبارت برای توصیف گذشته',
  // The tense that describes a situation in the past is the **imparfait**. For now you only need three fixed phras
  '0ltrj5c':
    'زمانی که وضعیتی در گذشته را توصیف می‌کند **imparfait** است. فعلاً فقط به سه عبارت ثابت نیاز دارید که از فعل‌های آشنا ساخته می‌شوند: *être* → **c’était**، *avoir* → **il y avait**، *faire* → **il faisait**.',
  // Present and past.
  '3gp0cvs': 'حال و گذشته.',
  // The endings -ais, -ait, -aient sound the same: était, avait and faisait all end in the sound [ɛ].
  h1kvi8e:
    'پایان‌های -ais، -ait و -aient تلفظ یکسانی دارند: était، avait و faisait همگی به صدای [ɛ] ختم می‌شوند.',
  // Il y avait does not become il y avaient with a plural: il y avait des touristes.
  '5q4f6kr': 'il y avait با اسم جمع به il y avaient تبدیل نمی‌شود: il y avait des touristes.',
  // Describing or telling what happened?
  rpogj4k: 'توصیف یا تعریف کردن اتفاق؟',
  // Use **c’était** and **il y avait** to *describe* (the weather, the hotel, how it felt). Use the **passé compos
  '7dmnb2x':
    'از **c’était** و **il y avait** برای *توصیف* (هوا، هتل، حس و حال) استفاده کنید. از **passé composé** برای گفتن اینکه چه *اتفاقی افتاد* استفاده کنید: *Nous sommes allés à la plage. C’était super !*',
  // At the hotel there was a swimming pool.
  x4b0c7g: 'در هتل یک استخر وجود داشت.',
  // The weather was nice and it was quiet.
  nue3yfv: 'هوا خوب بود و آنجا آرام بود.',
  // Where does it hurt?
  rpme8z1: 'کجایتان درد می‌کند؟',
  // Say where it hurts with avoir mal à + the part of the body. À joins the article: à + le = au, à + les = aux; à
  '83gzkvo':
    'برای گفتن اینکه کجا درد می‌کند، از avoir mal à + عضو بدن استفاده کنید. حرف à با حرف تعریف ادغام می‌شود: à + le = au، à + les = aux؛ اما à la و à l’ تغییر نمی‌کنند.',
  // avoir mal + à + article + body part
  ln7o63j: 'avoir mal + à + حرف تعریف + عضو بدن',
  // French uses **avoir** (not être) with **mal**: *J’ai mal à la tête* literally means *I have pain at the head*.
  '9yj5bv6':
    'در فرانسوی با **mal** از **avoir** (نه être) استفاده می‌شود: *J’ai mal à la tête* به معنای تحت‌اللفظی یعنی *درد در سر دارم*. فعل با شخص مطابقت می‌کند و عضو بدن پس از **à** می‌آید.',
  // À and the article.
  lu85z4u: 'à و حرف تعریف.',
  // Body part
  y9fzdxd: 'عضو بدن',
  // la tête (feminine)
  i15wxfx: 'la tête (مؤنث)',
  // le dos (masculine)
  w00vv1v: 'le dos (مذکر)',
  // l’oreille (vowel)
  jg1nflx: 'l’oreille (واکه)',
  // les dents (plural)
  lfylrha: 'les dents (جمع)',
  // It is the same à + le = au and à + les = aux you know from au café and aux toilettes.
  '4kg6ly9': 'همان قاعدهٔ à + le = au و à + les = aux است که از au café و aux toilettes می‌شناسید.',
  // Common mistakes
  l6jpb23: 'اشتباه‌های رایج',
  // Does your foot hurt?
  '6kbpiey': 'پایتان درد می‌کند؟',
  // I have had a sore throat since yesterday.
  '7zqo3vn': 'از دیروز گلودرد دارم.',
  // devoir and il faut
  '8ovlyqh': 'devoir و il faut',
  // What you must do, and what you must not do
  fx7hkds: 'کاری که باید انجام دهید و کاری که نباید انجام دهید',
  // Devoir is irregular (je dois, nous devons, ils doivent) and takes an infinitive. Il faut + infinitive says wha
  pk2shim:
    'devoir بی‌قاعده است (je dois، nous devons، ils doivent) و پس از آن مصدر می‌آید. il faut + مصدر بیان می‌کند چه کاری به طور کلی لازم است؛ il ne faut pas یعنی نباید.',
  // devoir + infinitive
  smz9gfs: 'devoir + مصدر',
  // Present tense of devoir.
  oqo61dk: 'زمان حال فعل devoir.',
  // Use it like **vouloir** and **pouvoir**: the second verb stays in the infinitive. *Je dois aller chez le médec
  b2dmq8p:
    'آن را مانند **vouloir** و **pouvoir** به کار ببرید: فعل دوم به صورت مصدر می‌ماند. *Je dois aller chez le médecin.* در جملهٔ منفی، **ne … pas** دو طرف **devoir** قرار می‌گیرد: *Vous ne devez pas fumer.*',
  // il faut: a general rule
  afxhe70: 'il faut: یک قاعدهٔ کلی',
  // **Il faut** (from *falloir*) has only the form *il*. It talks about what is necessary for anybody. Followed by
  v1lnrbf:
    '**Il faut** (از مصدر *falloir*) فقط شکل *il* دارد و دربارهٔ چیزی صحبت می‌کند که برای هر کسی لازم است. پس از آن مصدر می‌آید: *Il faut se reposer.* عبارت **Il ne faut pas** به معنی منع و ممنوعیت است، نه «لازم نیست».',
  // You need to take this syrup three times a day.
  sgqr94c: 'باید این شربت را روزی سه بار بخورید.',
  // We must call the emergency services.
  lhhdben: 'باید با اورژانس تماس بگیریم.',
  // lui and leur
  '06q3hjp': 'lui و leur',
  // Replace “to him / to her” and “to them”
  '73f5wmm': 'جایگزین کردن «به او» و «به آن‌ها»',
  // Lui replaces à + one person (man or woman) and leur replaces à + several people. Both go before the verb. They
  hd0hcwa:
    'lui جایگزین à + یک شخص (مرد یا زن) و leur جایگزین à + چند نفر می‌شود. هر دو پیش از فعل قرار می‌گیرند و با فعل‌هایی مانند parler، téléphoner، donner، dire، demander و répondre به کار می‌روند.',
  // One person or several?
  d8u5uax: 'یک نفر یا چند نفر؟',
  // With **parler à**, **téléphoner à**, **donner à**, **dire à**, **demander à** and **répondre à** the person is
  '0xiyj7v':
    'با فعل‌های **parler à**، **téléphoner à**، **donner à**، **dire à**، **demander à** و **répondre à** شخص با **à** معرفی می‌شود. *à + شخص* را با **lui** (یک نفر) یا **leur** (چند نفر) جایگزین کنید. برای مرد و زن هر دو از lui استفاده می‌شود.',
  // Replace à + person.
  uji29xj: 'جایگزین کردن à + شخص.',
  // With à + person
  nz3vwq3: 'با à + شخص',
  // With the pronoun
  '244ieiw': 'با ضمیر',
  // Like le, la and les, lui and leur stand right before the verb, and ne goes before them: je ne lui réponds pas.
  rkl7h28:
    'مانند le، la و les، ضمیرهای lui و leur دقیقاً پیش از فعل قرار می‌گیرند و ne پیش از آن‌ها می‌آید: je ne lui réponds pas.',
  // Leur as a pronoun never takes an -s, and it is never written with an apostrophe.
  ditz6gt: 'leur در نقش ضمیر هرگز -s نمی‌گیرد و هرگز با آپاستروف نوشته نمی‌شود.',
  // le/la or lui?
  eufr2sz: 'le/la یا lui؟',
  // Ask yourself whether the verb takes **à**. *Je regarde Paul → je le regarde* (no à). *Je téléphone à Paul → je
  '6kklo50':
    'از خود بپرسید آیا فعل با **à** می‌آید یا نه. *Je regarde Paul → je le regarde* (بدون à). *Je téléphone à Paul → je lui téléphone* (با à). ضمیرهای **me**، **te**، **nous** و **vous** در هر دو نوع فعل یکسان می‌مانند.',
  // The pharmacist explains the ointment to us.
  is617ee: 'داروساز نحوهٔ مصرف پماد را برایمان توضیح می‌دهد.',
  // I ask them for advice.
  '6mquvbp': 'از آن‌ها مشورت می‌گیرم.',
  // Pronominal verbs in the past
  kj6hblq: 'فعل‌های ضمیری در گذشته',
  // Pronominal verbs always form the passé composé with être: the pronoun, then être, then the participle. The par
  w1o323n:
    'فعل‌های ضمیری همیشه passé composé را با être می‌سازند: ابتدا ضمیر، سپس être و بعد اسم مفعول. اسم مفعول با فاعل مطابقت می‌کند و ne … pas دو طرف ضمیر و être قرار می‌گیرد.',
  // Pronoun + être + participle
  uyetk57: 'ضمیر + être + اسم مفعول',
  // Passé composé of se blesser (masculine / feminine).
  ihec34r: 'passé composé فعل se blesser (مذکر / مؤنث).',
  // The small pronoun (me, te, se, nous, vous, se) comes first, then être, then the participle: je me suis blessé.
  emft1f7:
    'ابتدا ضمیر کوچک (me، te، se، nous، vous، se)، سپس être و بعد اسم مفعول می‌آید: je me suis blessé.',
  // Me and te become m’ and t’ before a vowel: tu t’es reposé.
  styr6dd: 'me و te پیش از واکه به m’ و t’ تبدیل می‌شوند: tu t’es reposé.',
  // Saying no, and the agreement
  tzjli22: 'منفی کردن و مطابقت',
  // Put **ne** before the pronoun and **pas** after **être**: *Je ne me suis pas reposé.* The participle agrees wi
  yfjr25m:
    '**ne** را پیش از ضمیر و **pas** را پس از **être** بگذارید: *Je ne me suis pas reposé.* اسم مفعول مانند همهٔ فعل‌هایی که با être می‌آیند، با فاعل مطابقت می‌کند: *Elle s’est blessée.* اگر پس از آن عضو بدن بیاید، بدون تغییر می‌ماند: *Elle s’est cassé le bras.*',
  // Yesterday I hurt my knee.
  mhba7gu: 'دیروز زانویم آسیب دید.',
  // We rested all weekend.
  c6pew9r: 'تمام آخر هفته استراحت کردیم.',
  // Ask for a reason, give a reason, say the result
  wfb4o78: 'پرسیدن دلیل، آوردن دلیل و بیان نتیجه',
  // Ask for a reason with pourquoi and answer with parce que (parce qu’ before a vowel). Alors introduces the resu
  ijxuiou:
    'با pourquoi دلیل بپرسید و با parce que پاسخ دهید (پیش از واکه parce qu’). واژهٔ alors نتیجهٔ چیزی را که تازه گفته‌اید معرفی می‌کند.',
  // Why? Because
  '6ignsp8': 'چرا؟ چون',
  // **Pourquoi** asks *why*. The answer starts with **parce que**. Before **il**, **elle**, **on**, **un** or **un
  '2t79jhn':
    '**Pourquoi** می‌پرسد *چرا*. پاسخ با **parce que** شروع می‌شود. پیش از **il**، **elle**، **on**، **un** یا **une** به **parce qu’** کوتاه می‌شود. آن‌ها را با هم اشتباه نگیرید: *pourquoi* برای پرسش و *parce que* برای پاسخ است.',
  // Reason and result.
  '1wsb39l': 'دلیل و نتیجه.',
  // Use
  wzdxomg: 'کاربرد',
  // asks for a reason
  ff55ju5: 'دلیل می‌پرسد',
  // gives the reason
  r89islm: 'دلیل را بیان می‌کند',
  // gives the result
  '7b521u6': 'نتیجه را بیان می‌کند',
  // Reason first or result first
  yjijcic: 'اول دلیل یا اول نتیجه',
  // You can give either one first. *Je reste au lit parce que je suis malade* and *Je suis malade, alors je reste
  c1rg34t:
    'می‌توانید هر کدام را که می‌خواهید اول بیاورید. *Je reste au lit parce que je suis malade* و *Je suis malade, alors je reste au lit* یک معنا را با دو ترتیب مختلف می‌گویند. پس از parce que باید جملهٔ کامل بیاید، نه فقط یک اسم.',
  // – Why are you coughing? – Because I have a cold.
  n3nvvha: '– چرا سرفه می‌کنی؟ – چون سرما خورده‌ام.',
  // He fell, so his knee hurts.
  kproubg: 'او زمین خورد، برای همین زانویش درد می‌کند.',
  // What you can do, what you may do, what you want
  e9zeipj: 'کاری که بلدید، کاری که اجازه دارید و کاری که می‌خواهید',
  // Savoir is a skill you have learnt, pouvoir is a possibility or permission, vouloir is a wish. All three are ir
  '4s8hg37':
    'savoir برای مهارتی است که یاد گرفته‌اید، pouvoir برای امکان یا اجازه، و vouloir برای خواسته. هر سه بی‌قاعده‌اند و پس از آن‌ها مصدر می‌آید.',
  // Three irregular verbs
  '7cqocf3': 'سه فعل بی‌قاعده',
  // Present tense.
  c49givd: 'زمان حال.',
  // The three singular forms of pouvoir and vouloir sound alike: je peux, tu peux, il peut. They end in -x, -x, -t
  '09xyfsc':
    'سه صورت مفرد pouvoir و vouloir تلفظ یکسانی دارند: je peux، tu peux، il peut. پایان‌های آن‌ها -x، -x، -t است.',
  // Savoir has no -x: je sais, tu sais, il sait.
  efzzeqh: 'savoir حرف -x ندارد: je sais، tu sais، il sait.',
  // savoir or pouvoir?
  cb07xeb: 'savoir یا pouvoir؟',
  // Use **savoir** for something you learnt: *Je sais nager* (I learnt it). Use **pouvoir** for a possibility, per
  y45tdvd:
    'از **savoir** برای چیزی استفاده کنید که یاد گرفته‌اید: *Je sais nager* (بلدم شنا کنم). از **pouvoir** برای امکان، اجازه یا درخواست استفاده کنید: *Je peux venir demain* (وقتم آزاد است)، *Je peux entrer ?* (اجازه هست وارد شوم؟). در انگلیسی «can» هر دو را پوشش می‌دهد، اما فرانسوی آن‌ها را از هم جدا می‌کند.',
  // ✗ Je peux conduire. (meaning: I learnt it)  ✓ Je sais conduire.
  ws1caiy: '✗ Je peux conduire. (به معنی: یادش گرفته‌ام)  ✓ Je sais conduire.',
  // He knows how to use this software.
  '7jclu65': 'او بلد است با این نرم‌افزار کار کند.',
  // Can you start on Monday?
  q8ue9ny: 'می‌توانید دوشنبه شروع کنید؟',
  // si + present
  pdks2iy: 'si + زمان حال',
  // If you want, you can
  fw12zsr: 'اگر بخواهی، می‌توانی',
  // After si (if) the verb is in the present, never the future. The result can be the present, the near future (al
  b2xn1b2:
    'پس از si (اگر)، فعل در زمان حال می‌آید و هرگز آینده نیست. بخش نتیجه می‌تواند زمان حال، آیندهٔ نزدیک (aller + مصدر) یا وجه امری باشد.',
  // si + present, then …
  x6px080: 'si + زمان حال، آن‌گاه …',
  // **Si** introduces a condition that is possible. The verb after si is in the **present**; the result can be the
  '9x2yjun':
    '**Si** شرطی ممکن را معرفی می‌کند. فعل پس از si در زمان **حال** است؛ نتیجه می‌تواند زمان حال، آیندهٔ نزدیک یا وجه امری باشد.',
  // Three results after si + present.
  '86y3kdh': 'سه نوع نتیجه پس از si + زمان حال.',
  // present
  '7mhuo7z': 'زمان حال',
  // near future
  a0pm1im: 'آیندهٔ نزدیک',
  // imperative
  jxz7ma3: 'وجه امری',
  // The two halves can swap places: Tu peux m’aider si tu as le temps. The condition still has si + present.
  '6b3wefc':
    'جای دو بخش جمله می‌تواند عوض شود: Tu peux m’aider si tu as le temps. بخش شرط همچنان si + زمان حال دارد.',
  // No future after si
  vnga7jg: 'پس از si آینده نمی‌آید',
  // If you want, you can come.
  zgvlepa: 'اگر می‌خواهی، می‌توانی بیایی.',
  // If there is too much work, he resigns.
  tg5wlzz: 'اگر کار بیش از حد زیاد باشد، استعفا می‌دهد.',
  // depuis and pendant
  '0lt2gju': 'depuis و pendant',
  // Since when? For how long?
  md4u6hk: 'از کی؟ به مدت چقدر؟',
  // Depuis + present says how long something has lasted until now and gives its starting point. Pendant + passé co
  '2inoruq':
    'depuis + زمان حال نشان می‌دهد چیزی تا الان چقدر طول کشیده و نقطهٔ شروع آن را بیان می‌کند. pendant + passé composé نشان می‌دهد چیزی در گذشته چه مدت طول کشید.',
  // Still going on, or finished?
  cdg1z3n: 'هنوز ادامه دارد یا تمام شده؟',
  // depuis and pendant.
  eopgwh0: 'depuis و pendant.',
  // depuis + present
  '9pvk69g': 'depuis + زمان حال',
  // still true now
  lvnc794: 'همچنان برقرار است',
  // English uses “have been … for” for depuis (I have been working here for three years), and French simply uses t
  huq91h2:
    'انگلیسی برای depuis از ساختار «have been … for» استفاده می‌کند (I have been working here for three years)، اما فرانسوی به سادگی زمان حال را به کار می‌برد.',
  // Do not mix them up: **depuis** looks from now back to the start; **pendant** gives the length of a past period
  p94uqy0:
    'آن‌ها را با هم اشتباه نگیرید: **depuis** از الان به نقطهٔ شروع نگاه می‌کند؛ **pendant** طول یک بازهٔ زمانی گذشته را می‌گوید؛ **il y a** می‌گوید *چقدر پیش* اتفاقی افتاد (در درس ۲ یاد گرفتید)؛ **dans** می‌گوید *تا چقدر دیگر* از الان.',
  // ✗ J’ai habité à Nice depuis cinq ans. (and I left)  ✓ J’ai habité à Nice pendant cinq ans.
  sxr553l:
    '✗ J’ai habité à Nice depuis cinq ans. (و دیگر آنجا نیستم)  ✓ J’ai habité à Nice pendant cinq ans.',
  // She has been looking for a job since January.
  '5kpb7zo': 'او از ژانویه دنبال کار می‌گردد.',
  // He slept for ten hours.
  ibrdwf2: 'او به مدت ده ساعت خوابید.',
  // qui and que
  t60idks: 'qui و que',
  // A job that I like, a boss who is nice
  oxnzsav: 'شغلی که دوست دارم، رئیسی که خوش‌اخلاق است',
  // Qui and que join two sentences. Qui replaces the subject of the second part, que replaces its object. Que beco
  '7q2mi6x':
    'qui و que دو جمله را به هم وصل می‌کنند. qui جایگزین فاعل بخش دوم و que جایگزین مفعول آن می‌شود. que پیش از واکه به qu’ تبدیل می‌شود.',
  // Subject: qui, object: que
  xqbyv2s: 'فاعل: qui، مفعول: que',
  // Instead of repeating a noun, use a **relative pronoun**. Ask what the noun does in the second part. If it is t
  mxviaq0:
    'به جای تکرار اسم، از **ضمیر موصولی** استفاده کنید. بپرسید اسم در بخش دوم چه نقشی دارد: اگر *فاعل* است (کار را انجام می‌دهد)، از **qui** استفاده کنید؛ اگر *مفعول* است (کار روی آن انجام می‌شود)، از **que** استفاده کنید.',
  // qui or que?
  hrz7ikr: 'qui یا que؟',
  // After qui comes the verb. After que comes a subject (je, elle, mon ami …) and then the verb.
  '41ga2af': 'پس از qui فعل می‌آید. پس از que یک فاعل (je، elle، mon ami …) و سپس فعل می‌آید.',
  // Que becomes qu’ before a vowel: qu’elle, qu’il, qu’on. Qui never changes.
  yes2599:
    'que پیش از واکه به qu’ تبدیل می‌شود: qu’elle، qu’il، qu’on. اما qui هرگز تغییر نمی‌کند.',
  // The company that hired me is big.
  '63iumue': 'شرکتی که مرا استخدام کرد بزرگ است.',
  // The job I like is difficult.
  j3bvr2d: 'شغلی که دوست دارم سخت است.',
  // How much? Very, too, quite, a little
  '09zfpsr': 'چقدر؟ خیلی، بیش از حد، به اندازهٔ کافی، کمی',
  // Très, assez, trop and un peu go before an adjective or adverb. With a verb use beaucoup, trop or un peu after
  '6iyvczf':
    'très، assez، trop و un peu پیش از صفت یا قید می‌آیند. با فعل، از beaucoup، trop یا un peu پس از فعل استفاده کنید. پیش از اسم، de اضافه کنید: trop de travail.',
  // A scale of degree
  '1nntu46': 'مقیاس مقدار و شدت',
  // From little to too much.
  atahl3k: 'از کم تا بیش از حد.',
  // a little
  '1l3eqp8': 'کمی',
  // too (much)
  cqun399: 'بیش از حد',
  // Très modifies adjectives and adverbs only: très bien, très tard. It never goes with a verb.
  '72h8wem': 'très فقط صفت‌ها و قیدها را توصیف می‌کند: très bien، très tard. هرگز با فعل نمی‌آید.',
  // With a verb, with a noun
  wzucn7u: 'با فعل، با اسم',
  // After a verb use **beaucoup** (a lot), **trop** (too much) or **un peu** (a little): *Il travaille beaucoup. E
  hg5h1p3:
    'پس از فعل از **beaucoup** (زیاد)، **trop** (بیش از حد) یا **un peu** (کمی) استفاده کنید: *Il travaille beaucoup. Elle parle un peu.* پیش از اسم **de** اضافه کنید: *beaucoup de travail، trop de collègues، assez de temps، un peu de patience*.',
  // I am very happy with my job.
  bjdw4c1: 'از شغلم خیلی راضی‌ام.',
  // We have enough time.
  hl9wyt4: 'وقت کافی داریم.',
  // More noise, less pollution, as many trees
  ly9ylsn: 'سر و صدای بیشتر، آلودگی کمتر، به همان اندازه درخت',
  // Compare quantities of a noun with plus de, moins de or autant de, then que. De becomes d’ before a vowel: auta
  zx0fwy7:
    'مقدار یک اسم را با plus de، moins de یا autant de و سپس que مقایسه کنید. de پیش از واکه به d’ تبدیل می‌شود: autant d’arbres que de maisons.',
  // Comparing nouns
  yz73w8a: 'مقایسهٔ اسم‌ها',
  // You already know **plus … que** with adjectives. With a **noun** the little word is followed by **de**: *Il y
  sgllhyw:
    'ساختار **plus … que** را با صفت‌ها می‌شناسید. با **اسم**، پس از واژهٔ مقایسه‌ای **de** می‌آید: *Il y a plus de bruit en ville.* پس از آن حرف تعریف نمی‌آید.',
  // Comparing quantities.
  kej8cbk: 'مقایسهٔ مقدارها.',
  // plus de + noun (+ que)
  e9n7dla: 'plus de + اسم (+ que)',
  // moins de + noun (+ que)
  ykuu1zs: 'moins de + اسم (+ que)',
  // as much / as many
  d9vrdg9: 'به همان اندازه / به همان تعداد',
  // autant de + noun (+ que)
  jz5z7w6: 'autant de + اسم (+ que)',
  // De becomes d’ before a vowel: plus d’arbres, moins d’habitants, autant d’animaux.
  e0bres6: 'de پیش از واکه به d’ تبدیل می‌شود: plus d’arbres، moins d’habitants، autant d’animaux.',
  // Que also elides: qu’à la campagne, qu’ici.
  p7962lc: 'que نیز ادغام می‌شود: qu’à la campagne، qu’ici.',
  // There is less traffic here.
  '56t32bf': 'اینجا ترافیک کمتر است.',
  // We have as many trees as houses.
  '0iyivab': 'به همان تعداد که خانه داریم، درخت داریم.',
  // The pronoun en
  chpmzxw: 'ضمیر en',
  // Do you have any? Yes, I have three
  '0ujdext': 'داری؟ بله، سه تا دارم',
  // En replaces du, de la, des or de + a noun that was already named. It stands right before the verb. A number or
  ajlxk01:
    'en جایگزین du، de la، des یا de + اسمی می‌شود که قبلاً ذکر شده است و دقیقاً پیش از فعل قرار می‌گیرد. عدد یا واژهٔ مقدار پس از فعل می‌ماند: j’en ai trois، il y en a beaucoup.',
  // One word instead of de + noun
  '7xj4rr0': 'یک واژه به جای de + اسم',
  // When a noun with **du**, **de la**, **des** or **de** is already known, do not repeat it: replace it with **en
  cs64hsv:
    'وقتی اسمی با **du**، **de la**، **des** یا **de** از قبل مشخص است، آن را تکرار نکنید: با **en** جایگزینش کنید. مانند le، la، les و y دقیقاً پیش از فعل قرار می‌گیرد.',
  // Noun phrase and en.
  '5kkhvzw': 'گروه اسمی و en.',
  // With the noun
  n9czzgl: 'با اسم',
  // With en
  mfizir3: 'با en',
  // A number or a quantity word (trois, beaucoup, un peu) stays after the verb: j’en ai trois.
  i3ajz6s: 'عدد یا واژهٔ مقدار (trois، beaucoup، un peu) پس از فعل می‌ماند: j’en ai trois.',
  // In the negative ne goes before en: je n’en ai pas, il n’y en a pas.
  szcqkbp: 'در جملهٔ منفی، ne پیش از en می‌آید: je n’en ai pas، il n’y en a pas.',
  // How many rabbits do you have? I have three.
  i0dskef: 'چند تا خرگوش دارید؟ سه تا دارم.',
  // There are lots of them in the field.
  '248qf0u': 'تعداد زیادی از آن‌ها در مزرعه هست.',
  // Adverbs in -ment
  g932jw7: 'قیدهای با پسوند -ment',
  // Slowly, calmly, completely
  '9xiub3o': 'آهسته، با آرامش، کاملاً',
  // Many French adverbs end in -ment. Take the feminine form of the adjective and add -ment: lent, lente, lentemen
  n776xfy:
    'بسیاری از قیدهای فرانسوی به -ment ختم می‌شوند. شکل مؤنث صفت را بگیرید و -ment اضافه کنید: lent، lente، lentement. اگر صفت از قبل به -e ختم شود، فقط -ment اضافه کنید: calmement. قید پس از فعل می‌آید.',
  // How to build them
  ik1a2cx: 'چطور ساخته می‌شوند',
  // Adjective, feminine, adverb.
  auku38m: 'صفت، مؤنث، قید.',
  // Adjective
  j32uplj: 'صفت',
  // Adverb
  qr2jpqo: 'قید',
  // Think of English -ly: slow → slowly. In French the base is the feminine adjective.
  '203d6lr': 'مانند -ly در انگلیسی: slow → slowly. در فرانسوی پایهٔ قید، صفت مؤنث است.',
  // The adverb is invariable: it never takes -e or -s.
  k4cober: 'قید تغییرناپذیر است: هرگز -e یا -s نمی‌گیرد.',
  // A short adverb goes right **after the verb**: *Il marche lentement.* In the passé composé it usually stands be
  '7s80lkj':
    'قید کوتاه دقیقاً **پس از فعل** می‌آید: *Il marche lentement.* در passé composé معمولاً بین فعل کمکی و اسم مفعول قرار می‌گیرد: *Elle a complètement changé de vie.* برخی قیدهای رایج این‌طور ساخته نمی‌شوند: **bien**، **mal**، **vite**.',
  // She works quietly in her garden.
  p72evrz: 'او با آرامش در باغچه‌اش کار می‌کند.',
  // Luckily they found a house.
  inuwizq: 'خوشبختانه خانه‌ای پیدا کردند.',
  // me, te, nous, vous as objects
  wru9rbm: 'me، te، nous، vous در نقش مفعول',
  // He helps me, I understand you
  ur7aup2: 'او به من کمک می‌کند، من تو را می‌فهمم',
  // Me, te, nous and vous work as direct and indirect objects. They go right before the verb or the infinitive. Me
  '497ocfx':
    'me، te، nous و vous هم به عنوان مفعول مستقیم و هم غیرمستقیم به کار می‌روند و دقیقاً پیش از فعل یا مصدر می‌آیند. me و te پیش از واکه به m’ و t’ تبدیل می‌شوند؛ در جملهٔ منفی ne پیش از آن‌ها قرار می‌گیرد.',
  // One set for both kinds of object
  '1zesigj': 'یک مجموعه برای هر دو نوع مفعول',
  // For the first and second person French needs no distinction between “direct” and “indirect”: the same four wor
  '318nibo':
    'برای اول‌شخص و دوم‌شخص، فرانسوی نیازی به تفکیک بین «مستقیم» و «غیرمستقیم» ندارد: همان چهار واژه برای هر دو کار می‌کنند. فقط سوم‌شخص فرق می‌کند (le، la، les و lui، leur).',
  // Object pronouns by person.
  wwkf9mo: 'ضمیرهای مفعولی بر اساس شخص.',
  // me
  rxhsx11: 'مرا / به من',
  // you (tu)
  asxbg7z: 'تو را / به تو (tu)',
  // us
  '8nstzev': 'ما را / به ما',
  // you (vous)
  jny6khf: 'شما را / به شما (vous)',
  // The pronoun always stands before the verb: il m’aide, not il aide moi.
  d0i4biu: 'ضمیر همیشه پیش از فعل قرار می‌گیرد: il m’aide، نه il aide moi.',
  // Me and te lose their vowel before a vowel or a silent h: m’écoute, t’aide.
  '1hforwz': 'me و te پیش از واکه یا h صامت واکهٔ خود را از دست می‌دهند: m’écoute، t’aide.',
  // Position in other patterns
  '7co9l83': 'جایگاه در الگوهای دیگر',
  // With **aller** or **vouloir** + infinitive the pronoun stands before the infinitive: *Elle va nous expliquer l
  '5r16bc4':
    'با **aller** یا **vouloir** + مصدر، ضمیر پیش از مصدر قرار می‌گیرد: *Elle va nous expliquer la règle.* در جملهٔ منفی **ne** پیش از ضمیر و **pas** پس از فعل می‌آید: *Ils ne me répondent pas.* در passé composé ضمیر پیش از **avoir** می‌آید: *Il m’a aidé.*',
  // Are you listening to me?
  e55ykon: 'داری به من گوش می‌دهی؟',
  // She does not answer us.
  bbbqsw2: 'او به ما جواب نمی‌دهد.',
  // Giving an opinion
  hm09siy: 'بیان نظر',
  // In my opinion, I agree, I do not agree
  qdwsbjn: 'به نظر من، موافقم، موافق نیستم',
  // Give your opinion with à mon avis, je pense que or je trouve que, followed by a full sentence. Agree with je s
  qgtzg3u:
    'نظرتان را با à mon avis، je pense que یا je trouve que و به دنبال آن یک جملهٔ کامل بیان کنید. با je suis d’accord یا tu as raison موافقت و با je ne suis pas d’accord یا tu as tort مخالفت کنید.',
  // Saying what you think
  kveiqnk: 'گفتن آنچه فکر می‌کنید',
  // Use **à mon avis** (in my opinion) before a sentence, or **je pense que** and **je trouve que** to introduce o
  '0m8rnz4':
    'از **à mon avis** (به نظر من) پیش از یک جمله، یا از **je pense que** و **je trouve que** برای آغاز آن استفاده کنید. پس از **que** یک جملهٔ کامل با فاعل و فعل خودش می‌آید.',
  // Opinion, agreement and disagreement.
  yc0pzuj: 'نظر، موافقت و مخالفت.',
  // Phrase
  fmibisg: 'عبارت',
  // opinion
  '5ueeohu': 'نظر',
  // Être d’accord uses être, but avoir raison and avoir tort use avoir: je suis d’accord, tu as raison.
  un771eg:
    'être d’accord با فعل être می‌آید، اما avoir raison و avoir tort با avoir: je suis d’accord، tu as raison.',
  // Agreeing and disagreeing politely
  k88tpvs: 'موافقت و مخالفت مؤدبانه',
  // Soften a disagreement with **peut-être** or **je ne suis pas sûr** before you say no. To agree with someone el
  gbztroy:
    'مخالفت را پیش از گفتن «نه» با **peut-être** یا **je ne suis pas sûr** ملایم‌تر کنید. برای موافقت با جملهٔ منفیِ طرف مقابل بگویید **moi non plus** و برای موافقت با جملهٔ مثبت بگویید **moi aussi**.',
  // I think you are right.
  '4huhz4a': 'فکر می‌کنم حق با توست.',
  // – I do not like exercises. – Neither do I.
  lfim8dg: '– من تمرین‌ها را دوست ندارم. – من هم همین‌طور.',
  // Verbs followed by à or de
  '4ccvb8c': 'فعل‌هایی که با à یا de می‌آیند',
  // Many verbs need à or de before an infinitive, and you must learn them with the verb: apprendre à, commencer à,
  kxw3yob:
    'بسیاری از فعل‌ها پیش از مصدر به à یا de نیاز دارند و باید آن‌ها را همراه با فعل یاد بگیرید: apprendre à، commencer à، essayer de، arrêter de، avoir peur de. برخی نیز مستقیماً مصدر می‌گیرند (vouloir، pouvoir، savoir).',
  // à or de?
  '0f39lzt': 'à یا de؟',
  // Common verbs and their little word.
  snphkr0: 'فعل‌های رایج و حرف اضافهٔ آن‌ها.',
  // no word
  dhr3001: 'بدون حرف اضافه',
  // There is no rule that predicts à or de: learn the little word together with the verb.
  kq0mfiq:
    'قاعده‌ای برای پیش‌بینی à یا de وجود ندارد: این واژهٔ کوچک را همراه با خود فعل یاد بگیرید.',
  // De becomes d’ before a vowel: j’ai décidé d’apprendre.
  ibbif4a: 'de پیش از واکه به d’ تبدیل می‌شود: j’ai décidé d’apprendre.',
  // apprendre and comprendre
  '98tmvkl': 'apprendre و comprendre',
  // Present tense: two verbs like prendre.
  wv8netc: 'زمان حال: دو فعل مانند prendre.',
  // I am starting to understand films.
  pwpgpqt: 'دارم کم‌کم فیلم‌ها را متوجه می‌شوم.',
  // She stopped translating every word.
  aojhy7v: 'او دیگر تک‌تک واژه‌ها را ترجمه نمی‌کند.',
  // Which tense?
  '3viz8z8': 'کدام زمان؟',
  // Present, passé composé, near future or c’était
  '0x5hhzn': 'حال، passé composé، آیندهٔ نزدیک یا c’était',
  // Choose the tense from what you want to say: the present for habits and now, the passé composé for what happene
  cuvchhr:
    'زمان را بر اساس چیزی که می‌خواهید بگویید انتخاب کنید: حال برای عادت‌ها و اکنون، passé composé برای آنچه اتفاق افتاد، آیندهٔ نزدیک برای برنامه‌ها، و c’était و il y avait برای توصیف گذشته.',
  // Four tenses, four jobs
  '4y7osog': 'چهار زمان، چهار کارکرد',
  // What each tense does.
  l5uz7ot: 'کارکرد هر زمان.',
  // Tense
  e3mldlq: 'زمان',
  // Job
  '2v9xfkp': 'کارکرد',
  // Time words
  e31wc1s: 'نشانه‌های زمانی',
  // what happened
  '6m5yezv': 'چه اتفاقی افتاد',
  // how things were
  bi366w7: 'اوضاع چطور بود',
  // The time word is your clue: hier points back, demain points forward, d’habitude says every time.
  n358o15:
    'واژهٔ زمانی سرنخ شماست: hier به گذشته اشاره دارد، demain به آینده و d’habitude به هر بار و عادت.',
  // Telling a story
  wnzwad1: 'تعریف کردن یک داستان',
  // In a short story the tenses work together: the **passé composé** tells what happened, **c’était** and **il y a
  s6dghsj:
    'در یک داستان کوتاه، زمان‌ها کنار هم کار می‌کنند: **passé composé** می‌گوید چه اتفاقی افتاد، **c’était** و **il y avait** صحنه را توصیف می‌کنند و **aller** + مصدر می‌گوید بعد چه خواهد شد. *Hier, nous sommes allés au cinéma. C’était super ! Demain, nous allons y retourner.*',
  // Last week we visited Lyon. It was magnificent.
  wibcbwr: 'هفتهٔ گذشته به لیون رفتیم. فوق‌العاده بود.',
  // I am going to learn French every day.
  syv5svd: 'قرار است هر روز فرانسوی یاد بگیرم.',
};

export default FR_A12_GRAMMAR_FA;
