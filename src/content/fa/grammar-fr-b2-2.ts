import type { Dict } from './translate';

/** Persian text of the FR-B2-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_B22_GRAMMAR_FA: Dict = {
  // In reported speech the words of someone else become a clause with que, si or a question word. After a past ver
  qgdbzaf:
    'در نقل‌قول غیرمستقیم، سخنان فرد دیگر به بند پیرو با que، si یا یک کلمه پرسشی تبدیل می‌شود. پس از فعل نقل‌قول در زمان گذشته، زمان فعل‌ها یک پله به عقب برمی‌گردد و قیدهای زمان تغییر می‌کنند؛ اما پس از فعل زمان حال هیچ تغییری رخ نمی‌دهد.',
  // The tenses shift back after a past verb
  quh7mfv: 'عقب‌رفتن زمان فعل‌ها پس از فعل گذشته',
  // When the verb of saying is in the **passé composé** or the **imparfait** (*elle a dit*, *il annonçait*), the v
  can19k5:
    'وقتی فعل نقل‌قول در **passé composé** یا **imparfait** باشد (*elle a dit*، *il annonçait*)، فعلِ جملهٔ نقل‌شده یک پله در زمان به عقب می‌رود. ضمایر شخصی و ملکی نیز مطابق با دیدگاه گویندهٔ گزارش تغییر می‌کنند.',
  // Direct speech and reported speech after a verb of saying in the past.
  orui5wq: 'نقل‌قول مستقیم و غیرمستقیم پس از فعل نقل‌قول در زمان گذشته.',
  // No shift after a present verb
  '59air2t': 'بدون تغییر زمان پس از فعل حال',
  // Il explique que le dossier est complet. Elle dit qu’elle viendra. The reported verb keeps its tense when the v
  afqfers:
    'Il explique que le dossier est complet. Elle dit qu’elle viendra. وقتی فعل نقل‌قول در زمان حال یا آینده باشد، فعل نقل‌شده زمان خود را حفظ می‌کند.',
  // Time and place words change
  ylxioez: 'تغییر قیدهای زمان و مکان',
  // Words that point to the moment of speaking are replaced in the report.
  k6cqjur: 'واژه‌هایی که به لحظهٔ گفتار اشاره دارند، در گزارش جایگزین می‌شوند.',
  // I will leave tomorrow.
  g0vfuha: 'فردا می‌روم.',
  // He said he would leave the next day.
  '2kxwi2b': 'گفت که روز بعد خواهد رفت.',
  // Reporting a question
  td6h3ry: 'نقل‌قول غیرمستقیم پرسش',
  // A question loses its inversion and its question mark. A **yes/no question** becomes a clause with **si**. A qu
  p6gzhta:
    'جملهٔ پرسشی وارونگی و علامت سؤال خود را از دست می‌دهد. **پرسش بله/خیر** به بندی با **si** تبدیل می‌شود. پرسش دارای کلمه پرسشی، همان کلمه را حفظ می‌کند و *qu’est-ce que* به **ce que** و *qu’est-ce qui* به **ce qui** تبدیل می‌شود.',
  // Yes/no question
  mf5qrsg: 'پرسش بله/خیر',
  // Choose the verb that shows the attitude
  '878emcc': 'فعلی را انتخاب کنید که موضع گوینده را نشان دهد',
  // *Dire* is neutral, but a more precise verb tells the reader how the words were meant: **affirmer**, **déclarer
  lcx0yer:
    '*Dire* خنثی است، اما یک فعل دقیق‌تر به خواننده می‌گوید که منظور از آن سخنان چه بوده است: **affirmer**، **déclarer**، **annoncer**، **préciser**، **souligner** و **rappeler** از خنثی تا تأکیدی هستند؛ **reconnaître** و **avouer** به چیزی اعتراف می‌کنند؛ **nier** و **démentir** آن را تکذیب می‌کنند؛ **prétendre** نشان می‌دهد کسی ادعایی دارد که ممکن است درست نباشد.',
  // To put one part of a sentence in the spotlight, frame it with c’est … qui (when it is the subject) or c’est …
  vq8hj6f:
    'برای برجسته‌کردن بخشی از جمله، آن را در چارچوب c’est … qui (وقتی فاعل باشد) یا c’est … que (مفعول، زمان، مکان) قرار دهید. برای تأکید بر یک بند کامل، جمله را با ce qui، ce que یا ce dont آغاز و با c’est تمام کنید.',
  // Frame the word you want to stress
  '619zxy7': 'واژهٔ مورد تأکید را در قاب بگذارید',
  // Take a plain sentence, move the stressed word after **c’est** and join the rest with **qui** or **que**. Use *
  '7ixkfqd':
    'یک جملهٔ ساده بردارید، واژهٔ مورد تأکید را پس از **c’est** بیاورید و بقیهٔ جمله را با **qui** یا **que** به آن وصل کنید. وقتی واژهٔ مورد تأکید **فاعل** است از **qui** استفاده کنید؛ برای **مفعول** یا متمم **زمان و مکان** از **que** (پیش از حرف صدادار **qu’**) استفاده کنید.',
  // One plain sentence, three ways to stress it.
  z1hmpvw: 'یک جملهٔ ساده و سه روش برای تأکید در آن.',
  // time
  '6zlt9b0': 'زمان',
  // place or person with à
  z33h41b: 'مکان یا شخص با à',
  // Before a plural noun or ils / elles, c’est becomes ce sont in careful writing: Ce sont les réseaux sociaux qui
  '2sweqxr':
    'پیش از اسم جمع یا ils / elles، در نگارش دقیق c’est به ce sont تبدیل می‌شود: Ce sont les réseaux sociaux qui ont amplifié la polémique. در گفتار، c’est نیز رایج است.',
  // Stress a whole clause: ce qui, ce que, ce dont
  zbe3bfo: 'تأکید بر یک بند کامل: ce qui، ce que، ce dont',
  // Start with **ce** and a relative pronoun, say what you want to highlight, then **c’est**. The pronoun follows
  ru13pvk:
    'با **ce** و یک ضمیر موصولی شروع کنید، آنچه را می‌خواهید برجسته کنید بگویید و سپس **c’est** بیاورید. ضمیر از قاعدهٔ معمول پیروی می‌کند: **ce qui** برای فاعل، **ce que** برای مفعول، و **ce dont** برای فعلی که حرف اضافهٔ de می‌گیرد.',
  // Pseudo-cleft sentences.
  '5xcvhaw': 'جمله‌های شبه‌شکافته (تأکیدی).',
  // subject of the verb
  rv4wf5v: 'فاعل فعل',
  // object of the verb
  o50dw7b: 'مفعول فعل',
  // verb + de (avoir besoin de)
  rbyokww: 'فعل + de (avoir besoin de)',
  // After a preposition other than de, a thing is replaced by lequel, laquelle, lesquels or lesquelles. With à and
  z2spxnu:
    'پس از حروف اضافهٔ غیر از de، به جای شیء از lequel، laquelle، lesquels یا lesquelles استفاده می‌شود. با à و de، شکل‌های مذکر و جمع ادغام می‌شوند: auquel، auxquels، duquel، desquels. برای اشخاص معمولاً از qui استفاده می‌شود.',
  // Composed relative pronouns agree with the noun they replace.
  wxp2vuq: 'ضمایر موصولی مرکب با اسمی که جایگزین آن می‌شوند مطابقت دارند.',
  // Here is the article she worked on.
  '971b9ro': 'این مقاله‌ای است که او روی آن کار کرده است.',
  // The reasons why he lied.
  os6czv4: 'دلایلی که به خاطرشان دروغ گفت.',
  // The poll after which the minister resigned.
  '7pnpb8g': 'نظرسنجی‌ای که پس از آن وزیر استعفا داد.',
  // When to use them
  srqgzg4: 'چه زمانی از آن‌ها استفاده کنیم',
  // Use them when the relative clause starts with a **preposition** such as *sur*, *avec*, *pour*, *dans*, *à la s
  '75qk90d':
    'زمانی از آن‌ها استفاده کنید که بند موصولی با یک **حرف اضافه** مانند *sur*، *avec*، *pour*، *dans*، *à la suite de* یا *au sujet de* آغاز شود. حرف اضافه در ابتدا باقی می‌ماند: *le dossier dans lequel …*. برای **اشخاص** شکل کوتاه‌تر با **qui** رایج است: *la collègue avec qui je travaille*.',
  // verb or noun + de, short form
  cb90vl6: 'فعل یا اسم + de، شکل کوتاه',
  // after a prepositional phrase with de
  jqlg4iw: 'پس از عبارت حرف‌اضافه‌ای با de',
  // verb or noun + à (things)
  qi5ebde: 'فعل یا اسم + à (برای اشیاء)',
  // Will, necessity, feeling and doubt are followed by the subjunctive. When both verbs have the same subject Fren
  '1hfgsnr':
    'اراده، ضرورت، احساس و تردید با وجه التزامی (subjonctif) می‌آیند. وقتی هر دو فعل یک فاعل داشته باشند، فرانسوی مصدر را ترجیح می‌دهد. باور و یقین با وجه اخباری می‌آیند.',
  // When the subjunctive is needed
  ez30yus: 'چه زمانی به وجه التزامی نیاز است',
  // The subjunctive follows expressions of **will** (*vouloir que*, *tenir à ce que*), **necessity** (*il faut que
  oqvij5w:
    'وجه التزامی پس از عبارات **اراده** (*vouloir que*، *tenir à ce que*)، **ضرورت** (*il faut que*، *il est essentiel que*)، **احساس** (*être content que*، *regretter que*، *craindre que*) و **تردید** (*douter que*، *il se peut que*) می‌آید. این وجه از صورت *ils* در زمان حال ساخته می‌شود: *ils prennent* → *que je prenne*، اما *nous* و *vous* ریشهٔ imparfait را حفظ می‌کنند: *que nous prenions*.',
  // Irregular subjunctives that must be learned.
  ivp9xag: 'فعل‌های بی‌قاعده در وجه التزامی که باید حفظ شوند.',
  // I doubt she has the courage.
  jcod1an: 'تردید دارم که او این شهامت را داشته باشد.',
  // Same subject: the infinitive
  x9dtxnm: 'فاعل یکسان: مصدر',
  // When the subject of both verbs is the same, drop **que** and use the **infinitive**. If the subjects differ, t
  '613qsu4':
    'وقتی فاعل هر دو فعل یکسان باشد، **que** را حذف کنید و از **مصدر** استفاده کنید. اگر فاعل‌ها متفاوت باشند، وجه التزامی لازم است. عبارات غیرشخصی بدون فاعل مشخص نیز مصدر می‌گیرند: *il vaut mieux prévenir*.',
  // Je veux + infinitive
  '3cq3aea': 'Je veux + مصدر',
  // Je veux que + subjunctive
  hxpev1g: 'Je veux que + وجه التزامی',
  // Belief or certainty
  '8zy2y6w': 'باور یا یقین',
  // Negation changes the mood
  '8axs2vq': 'نفی، وجه فعل را تغییر می‌دهد',
  // Je pense qu’il est malade (indicative). Je ne pense pas qu’il soit malade (subjunctive): doubt appears once th
  ib6s2v8:
    'Je pense qu’il est malade (وجه اخباری). Je ne pense pas qu’il soit malade (وجه التزامی): به‌محض اینکه باور نفی یا پرسشی شود، تردید پدید می‌آید.',
  // The ne explétif
  w8kse6x: 'ne explétif (حرف ne زینتی)',
  // Careful French adds a ne that carries no negation after verbs of fear, avant que, à moins que, de peur que and
  mu90c95:
    'در فرانسوی دقیق و ادبی، یک ne بدون معنای منفی پس از فعل‌های ترس، avant que، à moins que، de peur que و ساختارهای تفضیلی اضافه می‌شود. این ne اختیاری و بیشتر نوشتاری است؛ نفی واقعی همچنان به pas نیاز دارد.',
  // Where it appears
  tg08haf: 'کجا ظاهر می‌شود',
  // Expressions that can take a ne without negative meaning.
  hs6azed: 'عباراتی که می‌توانند ne بدون معنای منفی بگیرند.',
  // After
  rr97kqx: 'پس از',
  // I am afraid it will rain.
  yx9pcs0: 'می‌ترسم باران ببارد.',
  // Let us leave before it rains.
  '70l7qqr': 'بیایید پیش از آنکه باران ببارد برویم.',
  // Come, unless you are busy.
  '1iu7lox': 'بیا، مگر اینکه سرت شلوغ باشد.',
  // He speaks softly for fear of being heard.
  gmirtx8: 'آرام صحبت می‌کند مبادا صدایش را بشنوند.',
  // He runs faster than I thought.
  '57x5luh': 'سریع‌تر از آنچه فکر می‌کردم می‌دود.',
  // The verb after these expressions is in the **subjunctive** (except after a comparative). The **ne** is dropped
  '7ho3q34':
    'فعل پس از این عبارات در **وجه التزامی** است (به جز پس از ساختار تفضیلی). **ne** در گفتار حذف می‌شود و هرگز الزامی نیست.',
  // Do not confuse it with a real negation
  xpvkd2c: 'آن را با نفی واقعی اشتباه نگیرید',
  // A real negation uses **ne … pas** (or *jamais*, *rien* …). Compare *Je crains qu’il ne vienne* (I fear he will
  e4mk7oa:
    'نفی واقعی از **ne … pas** (یا *jamais*، *rien* …) استفاده می‌کند. *Je crains qu’il ne vienne* (می‌ترسم بیاید) را با *Je crains qu’il ne vienne pas* (می‌ترسم نیاید) مقایسه کنید.',
  // no negative meaning
  g4o3r69: 'بدون معنای منفی',
  // real negation
  t5v3l0m: 'نفی واقعی',
  // ✗ I fear she is ill → Je crains qu’elle ne soit pas malade.
  '4fc8hlg': '✗ می‌ترسم بیمار باشد → Je crains qu’elle ne soit pas malade.',
  // ✓ I fear she is ill → Je crains qu’elle soit malade / qu’elle ne soit malade.
  sga47hn: '✓ می‌ترسم بیمار باشد → Je crains qu’elle soit malade / qu’elle ne soit malade.',
  // The passive turns the object of an active sentence into the subject: être in the tense of the active verb plus
  tr1xvwr:
    'ساختار مجهول، مفعولِ جملهٔ معلوم را به فاعل تبدیل می‌کند: فعل être در همان زمان فعل معلوم به علاوهٔ صفت مفعولی که با فاعل مطابقت دارد. کنشگر با par یا پس از فعل‌های حالت و احساس با de معرفی می‌شود.',
  // Take the **object** of the active sentence as the new subject, put **être** in the same tense as the active ve
  wp09t9d:
    '**مفعول** جملهٔ معلوم را به‌عنوان فاعل جدید بردارید، **être** را در همان زمان فعل معلوم بگذارید، **صفت مفعولی** (مطابق با فاعل) را اضافه کنید و انجام‌دهندهٔ کار را با **par** بیاورید.',
  // The same sentence in several tenses.
  '9bl8jc1': 'همان جمله در چند زمان مختلف.',
  // Active or passive?
  jztqth3: 'معلوم یا مجهول؟',
  // Only verbs with a direct object can be made passive. Elle est partie is not a passive: partir takes être as an
  '6otq7h7':
    'تنها فعل‌هایی که مفعول مستقیم دارند می‌توانند مجهول شوند. Elle est partie مجهول نیست: partir در passé composé فعل کمکی être می‌گیرد.',
  // Par or de?
  r7jja4l: 'Par یا de؟',
  // Use **par** when someone or something acts (*organisé par des bénévoles*). **De** appears with states, feeling
  ztg5f1a:
    'وقتی شخص یا چیزی عملی انجام می‌دهد از **par** استفاده کنید (*organisé par des bénévoles*). **De** با حالت‌ها، احساسات و توصیف‌ها می‌آید (*entouré de jardins*، *aimé de tous*، *couvert de neige*). وقتی انجام‌دهنده ناشناخته یا بی‌اهمیت باشد، به‌سادگی حذف می‌شود: *Les repas sont servis à 19 h.*',
  // an agent acts
  gupmb0l: 'کنشگر عملی انجام می‌دهد',
  // a state or a feeling
  '0jg3ypl': 'حالت یا احساس',
  // Se faire + infinitive
  zb11pyc: 'Se faire + مصدر',
  // Se faire + infinitive reports something that happens to the subject, often something unpleasant. It is a livel
  kweqk5g:
    'ساختار Se faire + مصدر اتفاقی را گزارش می‌دهد که برای فاعل می‌افتد، اغلب اتفاقی ناخوشایند. این ساختار جایگزینی زنده و طبیعی برای مجهول است. اشیاء نیز می‌توانند فاعل مجهول انعکاسی باشند: ce vin se boit frais.',
  // Something happens to you
  z93rqy8: 'اتفاقی برایتان می‌افتد',
  // **Se faire** + **infinitive** is very common in speech: *Il s’est fait agresser*, *Elle s’est fait licencier*.
  '5zd6amn':
    '**Se faire** + **مصدر** در گفتار بسیار رایج است: *Il s’est fait agresser*، *Elle s’est fait licencier*. فعل پس از *faire* همیشه **مصدر** است و صفت مفعولی *fait* حتی با فاعل مؤنث یا جمع **بدون تغییر** می‌ماند.',
  // He had his phone stolen.
  ip8075m: 'گوشی‌اش را دزدیدند.',
  // They got help from a neighbour.
  abd5c6a: 'از همسایه‌ای کمک گرفتند.',
  // I got thrown out of the shop.
  boi5s1o: 'از مغازه بیرونم انداختند.',
  // A **thing** can be the subject of a **reflexive-looking verb** that has a passive meaning, with no agent: *Le
  dp9q200:
    'یک **شیء** می‌تواند فاعلِ **فعلی با ظاهر انعکاسی** و معنای مجهول باشد، بدون ذکر کنشگر: *Le riz se vend en vrac*، *Cela ne se dit pas*، *Ce vin se boit frais*. این ساختار بیانگر شیوهٔ معمول انجام کارهاست.',
  // a specific event
  v2wt25b: 'یک رویداد مشخص',
  // a general habit
  or2wigu: 'یک عادت یا قاعدهٔ کلی',
  // Si clauses
  hdr4rnr: 'جمله‌های شرطی با si',
  // French has three si-systems: real possibility (si + présent → futur), unreal present (si + imparfait → conditi
  xt9liqc:
    'فرانسوی سه الگوی شرطی با si دارد: امکان واقعی (si + présent → futur)، شرط غیرواقعی در زمان حال (si + imparfait → conditionnel) و شرط غیرواقعی در گذشته (si + plus-que-parfait → conditionnel passé). پس از si هرگز وجه شرطی نمی‌آید.',
  // The three systems
  bh12fj5: 'سه الگوی شرطی',
  // Tenses on each side of the si-clause.
  ys86tjq: 'زمان فعل‌ها در دو طرف جملهٔ شرطی با si.',
  // unreal, past
  d1cdv4d: 'غیرواقعی، گذشته',
  // Never after si
  mixi2f8: 'هرگز پس از si نیاورید',
  // The conditional and the future never follow si in a condition. Say si j’avais su, not si j’aurais su. Si can m
  tahfhil:
    'وجه شرطی و زمان آینده هرگز پس از si شرطی نمی‌آیند. بگویید si j’avais su، نه si j’aurais su. البته si در پرسش غیرمستقیم می‌تواند به معنای «آیا» باشد (Je me demande s’il viendra): در آن حالت زمان آینده مجاز است.',
  // Building the forms
  dyn3igz: 'ساختن شکل‌های فعل',
  // The **conditionnel présent** is the future stem plus the imparfait endings: *je serais*, *tu irais*, *nous pou
  '45xkhk7':
    '**conditionnel présent** از ریشهٔ آینده به علاوهٔ شناسه‌های imparfait ساخته می‌شود: *je serais*، *tu irais*، *nous pourrions*. **plus-que-parfait** از imparfait فعل *avoir* یا *être* به علاوهٔ صفت مفعولی ساخته می‌شود: *j’avais su*، *elle était partie*. **conditionnel passé** از conditionnel فعل *avoir* یا *être* به علاوهٔ صفت مفعولی ساخته می‌شود: *j’aurais su*، *elle serait partie*.',
  // Conditions: à condition que, au cas où
  iwq00g5: 'شرط‌ها: à condition que، au cas où',
  // Besides si, French expresses a condition with connectors that decide the mood: subjunctive after à condition q
  pta7kh9:
    'علاوه بر si، فرانسوی شرط را با رابط‌هایی بیان می‌کند که وجه فعل را تعیین می‌کنند: وجه التزامی پس از à condition que، à moins que و pourvu que؛ وجه شرطی پس از au cas où؛ و وجه اخباری پس از sauf si و même si.',
  // Connectors and moods
  iv6xqri: 'رابط‌ها و وجه‌های فعل',
  // Condition connectors.
  bmpv49t: 'رابط‌های شرط.',
  // provided that
  p6p3g8y: 'به شرط آنکه',
  // subjunctive (+ ne)
  xva0irn: 'وجه التزامی (+ ne)',
  // in case
  '3i6zsr8': 'در صورتی که / محض احتیاط اگر',
  // Choosing between them
  eqjnqrw: 'انتخاب میان آن‌ها',
  // + subjunctive
  '9ospwgf': '+ وجه التزامی',
  // + indicative
  iqst8wl: '+ وجه اخباری',
  // + conditional
  '36cg1p9': '+ وجه شرطی',
  // Subjunctive after superlatives
  fajw7yu: 'وجه التزامی پس از صفت عالی',
  // A relative clause that qualifies a superlative, le seul, l’unique, le premier, le dernier or a negative antece
  h7sbukq:
    'بند موصولی‌ای که صفت عالی، le seul، l’unique، le premier، le dernier یا مرجع منفی (personne، rien، aucun) را توصیف می‌کند، در فرانسوی دقیق وجه التزامی می‌گیرد. بیان سادهٔ یک واقعیت قطعی وجه اخباری را حفظ می‌کند.',
  // When the subjunctive follows
  ww6z7xh: 'چه زمانی وجه التزامی می‌آید',
  // Antecedents that call for the subjunctive.
  f2c0tda: 'مرجع‌هایی که وجه التزامی می‌طلبند.',
  // chercher un… qui (not yet found)
  m9awjwf: 'chercher un… qui (هنوز پیدا نشده)',
  // The relative clause expresses an **opinion or an evaluation**, not a fact. When the speaker simply states some
  le5bx51:
    'بند موصولی بیانگر **نظر یا ارزیابی** است، نه یک واقعیت قطعی. وقتی گوینده صرفاً امر قطعی را بیان می‌کند، **وجه اخباری** باقی می‌ماند: *Je sais que c’est le premier film qu’il a tourné*.',
  // Forms to know
  bpkdxyr: 'شکل‌هایی که باید بدانید',
  // Many of these sentences need the past subjunctive: **que j’aie vu**, **que nous ayons lu**, **qu’il ait été**.
  dpr7oog:
    'بسیاری از این جمله‌ها به وجه التزامی گذشته (subjonctif passé) نیاز دارند: **que j’aie vu**، **que nous ayons lu**، **qu’il ait été**. این زمان از وجه التزامی *avoir* یا *être* به علاوهٔ صفت مفعولی ساخته می‌شود. توجه کنید که فعل با مرجع خود مطابقت دارد: *la seule œuvre qui soit capable*.',
  // Verbs with à / de, y and en
  ge0ziwb: 'فعل‌های دارای à / de، ضمایر y و en',
  // Each verb has its own construction: with à, with de, or with a direct object. The complement that follows à is
  wzy5hir:
    'هر فعلی ساختار ویژهٔ خود را دارد: با à، با de یا با مفعول مستقیم. متممی که پس از à می‌آید (برای اشیاء) با y و متمم پس از de با en جایگزین می‌شود.',
  // Which preposition?
  '57ojghj': 'کدام حرف اضافه؟',
  // Common verbs by construction.
  ulya1f1: 'فعل‌های پرکاربرد بر اساس ساختار.',
  // Direct object
  ic7rlxw: 'مفعول مستقیم',
  // Replacing the complement
  ofuj9rc: 'جایگزینی متمم',
  // For things, **à + noun → y** and **de + noun → en**: *Tu penses à l’exposition ? — Oui, j’y pense.* *Tu te sou
  uatf2mm:
    'برای اشیاء، **à + اسم → y** و **de + اسم → en**: *Tu penses à l’exposition ? — Oui, j’y pense.* *Tu te souviens de ce roman ? — Oui, je m’en souviens.* برای اشخاص، penser à و s’intéresser à ضمیر تأکیدی را حفظ می‌کنند: *Je pense à lui.*',
  // à + thing
  jgqcx98: 'à + شیء',
  // de + thing
  uhm7pqy: 'de + شیء',
  // à + person (penser, s’intéresser)
  auve2wq: 'à + شخص (penser، s’intéresser)',
  // à + stressed pronoun
  yqwsjeq: 'à + ضمیر تأکیدی',
  // Expressing cause
  '8j4qfzy': 'بیان علت',
  // Cause is expressed with a clause or with a noun. Most cause connectors take the indicative; ce n’est pas que a
  '3p7zyof':
    'علت با یک بند یا یک اسم بیان می‌شود. بیشتر رابط‌های علت وجه اخباری می‌گیرند؛ ce n’est pas que و non que وجه التزامی می‌گیرند. پیش از اسم، grâce à برای علت مثبت، à cause de برای علت ناخوشایند و en raison de رسمی است.',
  // Cause + clause
  bmsmohx: 'علت + بند',
  // Cause connectors with a verb.
  x8qei9a: 'رابط‌های علت همراه با فعل.',
  // Nuance
  tdnutfh: 'ظرافت معنایی',
  // the new information
  qrrx41x: 'اطلاعات جدید',
  // a cause the listener knows
  j14ojk4: 'علتی که شنونده از آن آگاه است',
  // a cause that is denied
  jt4xyou: 'علتی که رد می‌شود',
  // Cause + noun
  '5us849h': 'علت + اسم',
  // favourable cause
  '4xm3ml1': 'علت مثبت',
  // unwelcome cause
  bak6w9g: 'علت ناخوشایند',
  // formal, neutral
  erqu6e5: 'رسمی، خنثی',
  // Consequence and aim
  '7iblr4f': 'نتیجه و هدف',
  // A consequence that has happened takes the indicative (donc, par conséquent, si bien que, tellement … que). An
  ro8vof8:
    'نتیجه‌ای که رخ داده وجه اخباری می‌گیرد (donc، par conséquent، si bien que، tellement … que). هدفی که هنوز باید به آن رسید وجه التزامی می‌گیرد (de façon que، de sorte que).',
  // A result: the indicative
  l01cmtb: 'نتیجه: وجه اخباری',
  // Connectors for a result.
  d7cnckb: 'رابط‌های بیان نتیجه.',
  // An aim: the subjunctive
  wr6eczo: 'هدف: وجه التزامی',
  // When the clause says what the speaker **wants to achieve**, French uses the **subjunctive**: *Il explique de f
  '5mxxg2d':
    'وقتی بند نشان دهد گوینده **به دنبال دستیابی به چه چیزی است**، فرانسوی از **وجه التزامی** استفاده می‌کند: *Il explique de façon que tout le monde comprenne*. **De sorte que** برای نتیجه وجه اخباری و برای هدف وجه التزامی می‌گیرد.',
  // result
  yf28trf: 'نتیجه',
  // aim
  ej4ehw6: 'هدف',
  // Concession admits a fact and then opposes another. Bien que, quoique and sans que take the subjunctive; même s
  '0pl4hrt':
    'جملهٔ تقابلی (تضاد) واقعیتی را می‌پذیرد و سپس واقعیت دیگری را در برابر آن می‌گذارد. Bien que، quoique و sans que وجه التزامی می‌گیرند؛ même si، alors que و tandis que وجه اخباری می‌گیرند؛ malgré و en dépit de اسم می‌گیرند؛ و avoir beau مصدر می‌گیرد.',
  // Connectors and what follows
  fsbe40k: 'رابط‌ها و آنچه پس از آن‌ها می‌آید',
  // Concession connectors.
  '4d5jatx': 'رابط‌های تقابل و تضاد.',
  // concession + objection
  '02x970t': 'پذیرش + مخالفت',
  // Frequent mistakes
  '764phc0': 'اشتباه‌های رایج',
  // When both clauses share a subject, a participle or a noun phrase is often lighter: Bien que fatigué, il a cont
  '28kj75p':
    'وقتی هر دو بند یک فاعل مشترک داشته باشند، استفاده از صفت مفعولی یا گروه اسمی اغلب سبک‌تر و روان‌تر است: Bien que fatigué, il a continué.',
  // Comparing
  zwtvv7l: 'مقایسه کردن',
  // Compare with plus, moins or aussi + adjective/adverb + que, and with plus de, moins de or autant de + noun + q
  '76hfr5i':
    'مقایسه با plus، moins یا aussi + صفت/قید + que و همچنین با plus de، moins de یا autant de + اسم + que انجام می‌شود. صفت تفضیلی bon برابر meilleur و قید تفضیلی bien برابر mieux است. Plus … plus، de plus en plus و d’autant plus … que تناسب و روند افزایشی را بیان می‌کنند.',
  // as much
  jc97u54: 'به‌همان اندازه',
  // Irregular forms: **bon → meilleur** (adjective), **bien → mieux** (adverb). The superlative adds the article:
  ja95lyk:
    'شکل‌های بی‌قاعده: **bon → meilleur** (صفت)، **bien → mieux** (قید). در صفت عالی حرف تعریف اضافه می‌شود: *le plus intéressant*، *le moins cher*، *le meilleur*.',
  // Proportion and progression
  uaekszx: 'تناسب و روند تدریجی',
  // proportion
  j3h5frq: 'تناسب',
  // progression
  q4snimo: 'روند تدریجی',
  // all the more as
  dhf7xmo: 'به‌ویژه از آن رو که / هرچه بیشتر چون',
  // The passé simple is the tense of written narration. At B2 you must recognise it, above all the third person si
  k9qxh0e:
    'passé simple زمان روایت نوشتاری است. در سطح B2 باید آن را بشناسید، به‌ویژه سوم‌شخص مفرد و جمع، و بتوانید آن را در کنار imparfait قرار دهید. در گفتار، passé composé جایگزین آن می‌شود.',
  // Endings of the passé simple.
  m25jh5v: 'شناسه‌های passé simple.',
  // -oir, -ir irregular
  uq5dyln: '-oir، -ir بی‌قاعده',
  // Irregular forms you will meet often.
  wmyr7xo: 'شکل‌های بی‌قاعده‌ای که زیاد با آن‌ها روبه‌رو خواهید شد.',
  // Where it is used
  gk8v7e0: 'کجا به کار می‌رود',
  // The **passé simple** appears in history books, novels and press reports of the past. It states **completed eve
  io9iniz:
    '**passé simple** در کتاب‌های تاریخ، رمان‌ها و گزارش‌های مطبوعاتی دربارهٔ گذشته به کار می‌رود و **رویدادهای کامل‌شده** را یکی پس از دیگری بیان می‌کند: *Il entra, regarda autour de lui et sortit.* در مکالمه و نوشتار روزمره، فرانسوی به‌جای آن از **passé composé** استفاده می‌کند: *Il est entré, il a regardé et il est sorti.*',
  // Do you have to produce it?
  p65d6ln: 'آیا لازم است خودتان آن را به کار ببرید؟',
  // Not in speech. Produce the third person (il fut, ils prirent) if you write narrative; recognise all forms when
  yhw1saj:
    'در گفتار نه. اگر متن روایی می‌نویسید، سوم‌شخص (il fut، ils prirent) را به کار ببرید؛ هنگام خواندن همهٔ شکل‌ها را بشناسید.',
  // Narrative tenses
  zjfre8h: 'زمان‌های روایی',
  // In a story the passé simple or passé composé gives the events, the imparfait the background and habits, and th
  j02sc08:
    'در یک داستان، passé simple یا passé composé رویدادها را بیان می‌کند، imparfait پس‌زمینه و عادت‌ها را نشان می‌دهد و plus-que-parfait کارهایی را بیان می‌کند که پیش‌تر انجام شده بودند.',
  // Three tenses, three roles
  a6qnvlp: 'سه زمان، سه نقش',
  // How the tenses work together.
  a0gmmhj: 'چگونه این زمان‌ها در کنار هم عمل می‌کنند.',
  // the events in sequence
  gegpntu: 'رویدادها به ترتیب وقوع',
  // background, description, habit
  l3z228s: 'پس‌زمینه، توصیف، عادت',
  // what had happened before
  '9f0jph8': 'آنچه پیش‌تر رخ داده بود',
  // The **plus-que-parfait** is the imparfait of *avoir* or *être* plus the participle: *j’avais fini*, *elle étai
  e2872rp:
    '**plus-que-parfait** از imparfait فعل *avoir* یا *être* به علاوهٔ صفت مفعولی ساخته می‌شود: *j’avais fini*، *elle était partie*، *nous nous étions levés*. این زمان اغلب پس از فعل‌های نقل‌قول و به‌یادآوردن در گذشته می‌آید: *Il dit qu’il avait perdu la bataille.*',
  // Choosing the tense
  '9mbfy1g': 'انتخاب زمان فعل',
  // the scene
  '6hhiy4n': 'صحنه و پس‌زمینه',
  // the new event
  m1a8vbo: 'رویداد جدید',
  // before that
  rzjus3c: 'پیش از آن',
  // Past participle agreement
  bdbyt1v: 'مطابقت صفت مفعولی',
  // The past participle agrees with the subject after être, with a preceding direct object after avoir, and with t
  nawrpy5:
    'صفت مفعولی پس از être با فاعل، پس از avoir با مفعول مستقیمِ پیشین، و در فعل انعکاسی وقتی se مفعول مستقیم باشد با فاعل مطابقت می‌کند. Fait پیش از مصدر و صفت‌های مفعولی با مفعولِ پسین بدون تغییر می‌مانند.',
  // The four cases
  ybfcf1x: 'چهار حالت اصلی',
  // When does the participle agree?
  '4j45fzh': 'چه زمانی صفت مفعولی مطابقت می‌کند؟',
  // agrees with the subject
  d5h1g2i: 'با فاعل مطابقت می‌کند',
  // avoir + COD before
  yeysqpn: 'avoir + مفعول مستقیم (COD) پیش از فعل',
  // agrees with the COD
  d05e8d0: 'با مفعول مستقیم (COD) مطابقت می‌کند',
  // avoir + COD after
  l1jo0j3: 'avoir + مفعول مستقیم (COD) پس از فعل',
  // pronominal, se = direct object
  wp9mhdg: 'فعل انعکاسی، se = مفعول مستقیم',
  // pronominal, se = indirect object
  '70wpkwb': 'فعل انعکاسی، se = مفعول غیرمستقیم',
  // Ask the question quoi? or qui? after the verb. If the answer is before the participle (que, les, la, quels…),
  uj0e0ir:
    'پس از فعل بپرسید quoi? یا qui?. اگر پاسخ پیش از صفت مفعولی آمده باشد (que، les، la، quels…)، مطابقت دهید. اگر چنین پاسخی وجود ندارد یا پس از فعل آمده، مطابقت ندهید.',
  // Gérondif and participe présent
  ynlf9uq: 'Gérondif و participe présent',
  // Three -ant forms look alike but behave differently: the gérondif (en + -ant, how or when), the participe prése
  g9pzhiv:
    'سه شکل با پسوند -ant شبیه هم هستند اما کارکرد متفاوتی دارند: gérondif (en + -ant، چگونگی یا زمان)، participe présent (جایگزین qui + فعل یا بیانگر علت، بدون مطابقت) و adjectif verbal (صفتی که مطابقت می‌کند).',
  // Three forms with -ant
  '80121nq': 'سه شکل با پسوند -ant',
  // Gérondif, participe présent and adjectif verbal.
  jypyfsn: 'Gérondif، participe présent و adjectif verbal.',
  // how, when, why: the same subject
  wnx1ek9: 'چگونگی، زمان، علت: با فاعل یکسان',
  // like qui + verb, or a cause
  k1b4158: 'مانند qui + فعل، یا بیانگر علت',
  // describes a noun
  '7q8pz34': 'اسمی را توصیف می‌کند',
  // Some adjectives are spelt differently from the participle: **convaincant** (convainquant), **fatigant** (fatig
  '3w64ze3':
    'املای برخی صفت‌ها با صفت فاعلی متفاوت است: **convaincant** (در برابر convainquant)، **fatigant** (در برابر fatiguant)، **différent** (در برابر différant)، **précédent** (در برابر précédant).',
  // -ant alone
  jeo655w: '-ant به‌تنهایی',
  // agrees
  ilaem6g: 'مطابقت می‌کند',
  // Compound form
  xto6pay: 'شکل مرکب',
  // Expressing purpose
  em75w7a: 'بیان هدف',
  // Purpose answers pourquoi in the sense of what for. With two subjects it takes que + subjunctive (pour que, afi
  '5vmpzrq':
    'هدف به پرسش pourquoi به معنای «برای چه» پاسخ می‌دهد. با دو فاعل متفاوت، que + وجه التزامی می‌گیرد (pour que، afin que، de peur que). با یک فاعل، فرانسوی از مصدر استفاده می‌کند (pour، afin de، de peur de).',
  // Subjunctive or infinitive
  '83lf7j6': 'وجه التزامی یا مصدر',
  // Purpose connectors.
  '66lfsqc': 'رابط‌های هدف.',
  // Same subject → infinitive
  i3ukur5: 'فاعل یکسان → مصدر',
  // Different subjects → subjunctive
  v2204u1: 'فاعل‌های متفاوت → وجه التزامی',
  // so that, in order to
  fsiw570: 'تا اینکه، به منظورِ',
  // with the aim of
  updueq2: 'با هدفِ',
  // for fear of
  c6gbo3n: 'از ترس اینکه / مبادا',
  // He campaigns so that everyone is heard.
  eu5t0ls: 'او فعالیت می‌کند تا صدای همه شنیده شود.',
  // She gets involved to defend the weakest.
  t3gjjdp: 'او برای دفاع از ضعیف‌ترین‌ها وارد عمل می‌شود.',
  // He speaks low for fear of being overheard.
  ieebpaq: 'آرام صحبت می‌کند از ترس اینکه صدایش را بشنوند.',
  // Cause or purpose?
  '9te9d7k': 'علت یا هدف؟',
  // Parce que tells why something happened (a cause, indicative). Pour que tells what it is done for (a purpose, s
  k48vsfi:
    'Parce que می‌گوید چرا چیزی رخ داده است (علت، وجه اخباری). Pour que می‌گوید آن کار برای چه انجام می‌شود (هدف، وجه التزامی).',
  // The conditionnel passé
  g26wsu3: 'زمان conditionnel passé',
  // The conditionnel passé (aurais / serais + participle) expresses regret and reproach, the result of an unreal p
  '91mwwdv':
    'conditionnel passé (aurais / serais + صفت مفعولی) بیانگر حسرت و سرزنش، نتیجهٔ شرط غیرواقعی در گذشته و خبر نقل‌شدهٔ تأییدنشده است.',
  // Forms and uses
  '09d5uq4': 'شکل‌ها و کاربردها',
  // Three main uses.
  c3mt9uo: 'سه کاربرد اصلی.',
  // regret, reproach
  fglxokw: 'حسرت، سرزنش',
  // unreal past result
  '00vr66y': 'نتیجهٔ غیرواقعی در گذشته',
  // unconfirmed news
  c7jjuuu: 'خبر تأییدنشده',
  // The minister has reportedly resigned.
  vh7kaut: 'گفته می‌شود وزیر استعفا داده است.',
  // It is built with the **conditionnel** of *avoir* or *être* plus the **past participle**: *j’aurais fait*, *ell
  uelbur1:
    'این زمان با **conditionnel** فعل *avoir* یا *être* به علاوهٔ **صفت مفعولی** ساخته می‌شود: *j’aurais fait*، *elle serait partie*، *ils auraient été informés*. قواعد انتخاب فعل کمکی و مطابقت دقیقاً همان قواعد passé composé است.',
  // Press and prudence
  t1tnc6e: 'مطبوعات و احتیاط خبری',
  // Journalists use the conditionnel passé to report **something not yet verified**: *Deux personnes auraient été
  '4occeyk':
    'روزنامه‌نگاران از conditionnel passé برای گزارش **چیزی که هنوز تأیید نشده** استفاده می‌کنند: *Deux personnes auraient été blessées*. conditionnel présent نیز همین کارکرد را برای رویدادهای حال یا آینده دارد: *Le ministre démissionnerait*.',
  // ✗ J’avais dû t’écouter (for a regret).  ✓ J’aurais dû t’écouter.
  r7st5qx: '✗ J’avais dû t’écouter (برای بیان حسرت).  ✓ J’aurais dû t’écouter.',
  // Time connectors
  whaog3m: 'رابط‌های زمانی',
  // Connectors of time decide the mood: avant que, jusqu’à ce que and en attendant que take the subjunctive; après
  twkjmqw:
    'رابط‌های زمانی وجه فعل را تعیین می‌کنند: avant que، jusqu’à ce que و en attendant que وجه التزامی می‌گیرند؛ après que، dès que، pendant que، lorsque و au moment où وجه اخباری می‌گیرند.',
  // Time connectors by mood.
  '6n0qq1m': 'رابط‌های زمانی بر اساس وجه فعل.',
  // Careful French uses the indicative after après que (après qu’ils sont partis). The subjunctive is often heard
  '1a1li2y':
    'در فرانسوی دقیق پس از après que از وجه اخباری استفاده می‌شود (après qu’ils sont partis). وجه التزامی زیاد شنیده می‌شود اما نادرست به شمار می‌رود.',
  // Same subject: preposition + infinitive
  onj5prt: 'فاعل یکسان: حرف اضافه + مصدر',
  // When both clauses share a subject, prefer **avant de + infinitive** (*Je lis avant de dormir*) and **après + p
  xzanpoa:
    'وقتی هر دو بند فاعل مشترک دارند، **avant de + مصدر** (*Je lis avant de dormir*) و **après + مصدر گذشته** (*Après avoir lu, je dors*) را ترجیح دهید. **Jusqu’à ce que** بند خود را حفظ می‌کند.',
  // The futur antérieur
  dnkm659: 'زمان futur antérieur',
  // The futur antérieur (future of avoir or être + participle) presents an action as completed before another futu
  id8nznp:
    'futur antérieur (آیندهٔ avoir یا être + صفت مفعولی) کاری را نشان می‌دهد که پیش از لحظه‌ای دیگر در آینده کامل شده است. وقتی فعل اصلی در زمان آینده باشد، این زمان پس از quand، dès que، lorsque، une fois que و après que می‌آید.',
  // Use it after **quand, lorsque, dès que, aussitôt que, une fois que, après que** when the main clause is in the
  mlfcs5o:
    'وقتی بند اصلی در زمان **آینده** است، پس از **quand، lorsque، dès que، aussitôt que، une fois que، après que** از آن استفاده کنید: *Une fois que la loi sera votée, elle s’appliquera.* همچنین برای بیان **مهلت زمانی** به کار می‌رود: *D’ici 2030, le pays aura réduit ses émissions.*',
  // A guess about the past
  xo1dp4z: 'حدس دربارهٔ گذشته',
  // The futur antérieur can express a **supposition about the past**: *Il n’est pas là ; il aura oublié.* (He is n
  jdlabu6:
    'futur antérieur می‌تواند بیانگر **حدس و گمان دربارهٔ گذشته** باشد: *Il n’est pas là ; il aura oublié.* (او اینجا نیست؛ احتمالاً فراموش کرده است.)',
  // the second action
  wjctspr: 'کار دوم',
  // the first, completed action
  j7gtsmp: 'کار اولِ کامل‌شده',
  // ✗ Quand j’aurai fini, je t’appelle (in a formal text).  ✓ Quand j’aurai fini, je t’appellerai.
  w8iiwir:
    '✗ Quand j’aurai fini, je t’appelle (در متن رسمی).  ✓ Quand j’aurai fini, je t’appellerai.',
  // Logical connectors
  '27t8dsz': 'رابط‌های منطقی',
  // Connectors give an argument its structure: they order the steps, add a point, contrast, concede and conclude.
  '89c4chv':
    'رابط‌ها به استدلال ساختار می‌دهند: مراحل را مرتب می‌کنند، نکته‌ای می‌افزایند، تقابل و پذیرش ایجاد می‌کنند و نتیجه‌گیری می‌کنند. انتخاب درست آن‌ها مرز میان فهرستی از ایده‌ها و یک متن مستدل است.',
  // What each connector does
  qkxdma6: 'کارکرد هر رابط',
  // concession
  vhzwrep: 'پذیرش و تقابل',
  // consequence
  u3d1xw2: 'نتیجه',
  // new subject
  '4vfbz1u': 'موضوع جدید',
  // A simple plan
  jpp6rzd: 'یک طرح ساده',
  // A short argument follows: **thesis** → **argument 1** (*d’abord*) → **argument 2** (*en outre*) → **objection
  pj4gzab:
    'یک استدلال کوتاه این ساختار را دنبال می‌کند: **مدعا** → **دلیل ۱** (*d’abord*) → **دلیل ۲** (*en outre*) → **اشکال و پاسخ** (*certes … mais*) → **نتیجه‌گیری** (*en conclusion*). هر رابط را یک بار به کار ببرید؛ تکرار *mais* یا *donc* متن را سنگین می‌کند.',
  // Register: familiar to formal
  usjiikl: 'سطح زبان: از خودمانی تا رسمی',
  // French has three broad registers: familiar, standard and formal. They differ in vocabulary, in grammar (ne, in
  hg2o1om:
    'فرانسوی سه سطح زبانی اصلی دارد: خودمانی، معیار و رسمی. این سطوح در واژگان، دستور زبان (ne، وارونگی، tu / vous) و عبارات قالبی، به‌ویژه در نامه‌ها و ایمیل‌های رسمی، با هم تفاوت دارند.',
  // Vocabulary and grammar
  '4nde8h7': 'واژگان و دستور زبان',
  // Three registers.
  '4mhqla6': 'سه سطح زبانی.',
  // Formal letters and emails
  xbmg776: 'نامه‌ها و ایمیل‌های رسمی',
  // Please excuse me.
  d40g04h: 'لطفاً مرا ببخشید.',
  // Would you be so kind as to tell me…
  obkrlq6: 'آیا ممکن است لطف کنید و به من بگویید…',
  // Yours faithfully.
  '7ujj8ht': 'با تقدیم احترام.',
  // Adapt, do not pile up
  '1kh8iy6': 'متناسب بنویسید، روی هم انباشته نکنید',
  // Do not mix registers in one text: a formal letter keeps vous, ne and inversion from start to finish. In a mess
  ztd11rc:
    'سطوح زبانی را در یک متن با هم مخلوط نکنید: یک نامهٔ رسمی از ابتدا تا انتها vous، ne و وارونگی را حفظ می‌کند. در پیام به یک دوست، عبارات رسمی لحن طعنه‌آمیز پیدا می‌کنند.',
};

export default FR_B22_GRAMMAR_FA;
