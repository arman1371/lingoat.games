import type { Dict } from './translate';

/** Persian text of the B1-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const B12_GRAMMAR_FA: Dict = {
  // je … desto / umso
  fybzp9x: 'je … desto / umso',
  // The more …, the more …
  vo7nevs: 'هرچه بیشتر …، بیشتر …',
  // je + comparative starts a subordinate clause (verb at the end); desto or umso + comparative starts the main cl
  '6jr4xzp':
    'je + صفت تفضیلی جملهٔ پیرو شروع می‌کند (فعل در انتها)؛ desto یا umso + صفت تفضیلی جملهٔ اصلی را شروع می‌کند و فعل درست بعد از صفت تفضیلی می‌آید: Je mehr ich arbeite, desto müder bin ich.',
  // The pattern **je … desto** links two comparatives and says that two things **grow together**: when the first c
  r1xewep:
    'الگوی **je … desto** دو صفت تفضیلی را وصل می‌کند و می‌گوید دو چیز **با هم رشد می‌کنند**: وقتی اولی تغییر می‌کند، دومی هم در همان جهت تغییر می‌کند. در فارسی: «هرچه … بیشتر، … بیشتر».',
  // The more I work, the more tired I am.
  uqf59qi: 'هرچه بیشتر کار می‌کنم، خسته‌تر می‌شوم.',
  // The earlier we start, the sooner we are done.
  tpp0agk: 'هرچه زودتر شروع کنیم، زودتر تمام می‌شود.',
  // The longer I looked at the picture, the clearer its beauty became.
  ks7bsxx: 'هرچه بیشتر به تصویر نگاه کردم، زیبایی‌اش روشن‌تر شد.',
  // The two halves of the sentence.
  gp05qss: 'دو نیمهٔ جمله.',
  // Part
  o2c7ba8: 'بخش',
  // Clause 1
  c0e3vz5: 'جملهٔ ۱',
  // Clause 2
  '9mspyg0': 'جملهٔ ۲',
  // Start
  rgr2bx8: 'آغاز',
  // je + comparative
  jovs778: 'je + صفت تفضیلی',
  // at the end (subordinate clause)
  v00q91a: 'در انتها (جملهٔ پیرو)',
  // directly after the comparative (position 2 of the whole sentence)
  '8g45m2g': 'بلافاصله بعد از صفت تفضیلی (جایگاه ۲ کل جمله)',
  // **desto** and **umso** mean the same; umso is a little more common in writing. The comparative is the **adject
  cep6jiq:
    '**desto** و **umso** یک معنی دارند؛ umso در نوشتار کمی رایج‌تر است. صفت تفضیلی **صفت یا قید با -er** است (müder, schneller, besser) یا **mehr / weniger**. صفت‌های تفضیلی je و desto لازم نیست از یک نوع باشند: Je **mehr** ich übe, desto **besser** spreche ich.',
  // In short or spoken versions desto can be left out, and je can be repeated: **Je länger geredet wurde, je wenig
  f2vs6hj:
    'در شکل‌های کوتاه یا گفتاری desto را می‌توان حذف کرد و je را تکرار: **Je länger geredet wurde, je weniger kam die Diskussion voran.** شکل بسیار کوتاه بدون فعل هم ممکن است: **Je mehr, umso besser.**',
  // Comparatives you need
  hidtfv9: 'صفت‌های تفضیلی لازم',
  // Regular and irregular comparatives.
  qnnxhrz: 'صفت‌های تفضیلی باقاعده و بی‌قاعده.',
  // Other uses of je
  '86qcf6b': 'کاربردهای دیگر je',
  // **je = ever** in questions and negative statements: Hast du das je gesehen? Das ist die beste Idee, die ich je
  ypfl9cm:
    '**je = تاکنون** در پرسش‌ها و جمله‌های منفی: Hast du das je gesehen? Das ist die beste Idee, die ich je gehört habe.',
  // **je nachdem** = depending on: Je nachdem, wie das Wetter ist, gehen wir spazieren.
  toqbr29: '**je nachdem** = بسته به اینکه: Je nachdem, wie das Wetter ist, gehen wir spazieren.',
  // **je nach** + noun (dative) = depending on: je nach Testergebnis.
  pr6g4az: '**je nach** + اسم (Dativ) = بسته به: je nach Testergebnis.',
  // als ob + Konjunktiv II
  '1stcyd9': 'als ob + Konjunktiv II',
  // It looks as if …, he acts as if …
  guhhl3e: 'به نظر می‌رسد که …، او طوری رفتار می‌کند که انگار …',
  // als ob (as if) starts a subordinate clause for a comparison that is not true or not sure. The verb stands at t
  h4q88r8:
    'als ob (انگار که) برای مقایسه‌ای نادرست یا نامطمئن جملهٔ پیرو شروع می‌کند. فعل در انتهاست، معمولاً در Konjunktiv II: Er tut so, als ob er alles wüsste.',
  // **als ob** compares something with an **imagined situation**: it is how things seem, not how they are. The syn
  ke3jmzr:
    '**als ob** چیزی را با یک **موقعیت تصوری** مقایسه می‌کند: چیزها چطور به نظر می‌رسند، نه چطور هستند. مترادف‌های **als wenn** و **wie wenn** هم ممکن‌اند، **als ob** رایج‌ترین است.',
  // He acts as if he knew everything.
  '110gyvg': 'او طوری رفتار می‌کند که انگار همه‌چیز را می‌داند.',
  // You look as if you had not slept.
  b1mozmq: 'طوری به نظر می‌رسی که انگار نخوابیده‌ای.',
  // It looks as if it was going to rain.
  '7j7vyfz': 'به نظر می‌رسد که انگار می‌خواهد باران ببارد.',
  // Which verb form?
  naay77g: 'کدام شکل فعل؟',
  // The verb goes to the **end** of the als ob clause and is usually in the **Konjunktiv II**, because the compari
  u2x0ztf:
    'فعل به **انتهای** جملهٔ als ob می‌رود و معمولاً در **Konjunktiv II** است، چون مقایسه غیرواقعی است. برای حال از **wäre, hätte, könnte, wüsste** یا **würde + مصدر** استفاده کنید. برای چیزی که پیش‌تر بوده **hätte / wäre + اسم مفعول**.',
  // als ob with the present and the past Konjunktiv II.
  '8polz36': 'als ob با Konjunktiv II حال و گذشته.',
  // Time
  rod4539: 'زمان',
  // now
  i73m73x: 'حالا',
  // earlier
  '8d6iwq0': 'پیش‌تر',
  // wäre and hätte.
  ptd66jh: 'wäre و hätte.',
  // Variants
  diqvizf: 'گونه‌ها',
  // **als + verb:** the same meaning with the verb right after als: Er tut so, als wüsste er alles. (no ob, so the
  e5ouvq0:
    '**als + فعل:** همان معنی با فعل درست بعد از als: Er tut so, als wüsste er alles. (بدون ob، پس فعل در جایگاه ۲ جملهٔ als است)',
  // **Real impressions** can also be in the indicative, above all after es sieht so aus / es scheint: Es sieht so
  jrtykra:
    '**برداشت‌های واقعی** را می‌توان در اخباری هم گفت، به‌ویژه بعد از es sieht so aus / es scheint: Es sieht so aus, als ob es regnet.',
  // **so tun, als ob** = to pretend, **aussehen, als ob** = to look as if, **sich fühlen, als ob** = to feel as if
  xf7g139:
    '**so tun, als ob** = وانمود کردن، **aussehen, als ob** = طوری به نظر رسیدن که انگار، **sich fühlen, als ob** = طوری احساس کردن که انگار.',
  // als ob or wenn?
  f1t8ver: 'als ob یا wenn؟',
  // unreal comparison
  dv2wot1: 'مقایسهٔ غیرواقعی',
  // condition
  x4kbw3b: 'شرط',
  // Participles as adjectives
  zpdl2dd: 'اسم فاعل و مفعول در نقش صفت',
  // das lachende Kind, das gekochte Ei
  '6o252s4': 'das lachende Kind, das gekochte Ei',
  // Partizip I (lachend) describes an action happening at the same time; Partizip II (gekocht) describes a finishe
  cuh1lll:
    'Partizip I (lachend) کاری را توصیف می‌کند که هم‌زمان رخ می‌دهد؛ Partizip II (gekocht) کاری یا وضعیتی تمام‌شده را. پیش از اسم هر دو پایان‌های معمول صفت را می‌گیرند.',
  // How they are formed
  m53lwqp: 'چطور ساخته می‌شوند',
  // Partizip I and Partizip II.
  ug7pic8: 'Partizip I و Partizip II.',
  // Participle
  icnhgul: 'اسم فاعل/مفعول',
  // Formation
  '5wcj5jo': 'ساختار',
  // infinitive + d
  cn5w6sg: 'مصدر + d',
  // ge- + stem + -t / -en (like the Perfekt)
  '3yltpnb': 'ge- + ریشه + -t / -en (مثل Perfekt)',
  // Verbs ending in **-eln / -ern** drop the e (lächelnd, wandernd). **sein** and **tun** form **seiend** and **tu
  e74ym0l:
    'فعل‌های ختم‌شده به **-eln / -ern** e را حذف می‌کنند (lächelnd, wandernd). **sein** و **tun** **seiend** و **tuend** می‌سازند که نادرند.',
  // **Partizip I** is **active** and **simultaneous**: the noun is doing something right now. **Partizip II** look
  '38hrq96':
    '**Partizip I** **معلوم** و **هم‌زمان** است: اسم همین الان کاری می‌کند. **Partizip II** به **کاری تمام‌شده یا نتیجه‌اش** نگاه می‌کند؛ با بیشتر فعل‌ها **مجهول** است (چیزی بر اسم انجام شده).',
  // Partizip I or Partizip II?
  rchy8yd: 'Partizip I یا Partizip II؟',
  // Partizip I (active, now)
  pp87wyl: 'Partizip I (معلوم، حالا)',
  // Partizip II (finished or passive)
  rze6nas: 'Partizip II (تمام‌شده یا مجهول)',
  // kochendes Wasser (the water is boiling)
  '6t1ltdx': 'kochendes Wasser (آب دارد می‌جوشد)',
  // gekochtes Wasser (the water has been boiled)
  '36c16zd': 'gekochtes Wasser (آب جوشانده شده است)',
  // die liebende Mutter (a mother who loves)
  rfj331v: 'die liebende Mutter (مادری که دوست دارد)',
  // die geliebte Mutter (a mother who is loved)
  j62xs90: 'die geliebte Mutter (مادری که دوستش دارند)',
  // die steigenden Preise (prices that are rising)
  vaq833m: 'die steigenden Preise (قیمت‌هایی که دارند بالا می‌روند)',
  // die gestiegenen Preise (prices that have risen)
  kk7xurh: 'die gestiegenen Preise (قیمت‌هایی که بالا رفته‌اند)',
  // ein überzeugendes Argument (it convinces)
  hmq3tyv: 'ein überzeugendes Argument (متقاعد می‌کند)',
  // ein überzeugter Kunde (he has been convinced)
  mc03ge9: 'ein überzeugter Kunde (او متقاعد شده است)',
  // Partizip II of **verbs of change or movement with sein** has an **active** meaning: das **eingeschlafene** Kin
  o6xj3pg:
    'Partizip II **فعل‌های تغییر یا حرکت با sein** معنی **معلوم** دارد: das **eingeschlafene** Kind (به خواب رفته)، die **eingetroffenen** Gäste (رسیده‌اند)، das **verrostete** Fahrrad (زنگ زده است). فعل‌هایی که چیزی را تغییر نمی‌دهند، مثل schlafen، به‌ندرت این اسم مفعول را می‌سازند: **ein schlafendes Kind** بگویید نه ein geschlafenes Kind.',
  // The endings
  w4cwrz7: 'پایان‌ها',
  // A participle before a noun is declined **like an adjective**: the ending depends on the article, the gender an
  zbz8nge:
    'اسم فاعل/مفعول پیش از اسم **مثل صفت** صرف می‌شود: پایان به حرف تعریف، جنسیت و حالت بستگی دارد.',
  // Endings in the nominative (the masculine accusative is den lachenden Mann / einen lachenden Mann).
  hm57evf: 'پایان‌ها در حالت فاعلی (مفعولی مذکر den lachenden Mann / einen lachenden Mann است).',
  // Participles can also be **compared** (die gelungenste Vorstellung), take **un-** (unpassend, unbezahlt) and be
  uxpm0z2:
    'اسم فاعل/مفعول را می‌توان **مقایسه** کرد (die gelungenste Vorstellung)، **un-** گرفت (unpassend, unbezahlt) و پایهٔ **واژهٔ مرکب** شد (handgemacht). می‌توانند اسم هم بشوند: **die Studierenden**, **der Reisende**, **der Angestellte** (به صفت در نقش اسم نگاه کنید).',
  // Not after sein
  seh1k7y: 'بعد از sein نه',
  // Partizip I is almost always an **attribute before a noun**. After sein it is rare: say Das Argument ist **über
  '03vd938':
    'Partizip I تقریباً همیشه **صفت پیش از اسم** است. بعد از sein نادر است: Das Argument ist **überzeugend** بگویید، ولی نه ✗ Der Mann ist lesend. Partizip II بعد از sein ممکن است، ولی آن‌وقت اغلب مجهولِ وضعیت است: Der Kurs **ist ausgebucht**.',
  // doch, ja, mal, denn, eigentlich
  gzc7e47: 'doch, ja, mal, denn, eigentlich',
  // Small words that give a sentence its tone
  '42cug4q': 'واژه‌های کوچکی که به جمله لحن می‌دهند',
  // Modal particles add attitude, not facts: denn makes questions friendlier, mal and doch soften requests, ja mar
  q634vo9:
    'ادات وجهی نگرش اضافه می‌کنند نه واقعیت: denn پرسش را دوستانه‌تر می‌کند، mal و doch درخواست را نرم‌تر، ja چیزی را نشان می‌دهد که هر دو طرف می‌دانند، eigentlich جمله را محدود می‌کند. بعد از فعل می‌آیند و تکیه ندارند.',
  // **Modal particles** (Abtönungspartikeln) show how the speaker feels about a statement: interested, surprised,
  tbzycxw:
    '**ادات وجهی** (Abtönungspartikeln) نشان می‌دهند گوینده دربارهٔ جمله چه احساسی دارد: علاقه، تعجب، بی‌حوصلگی، دوستانه بودن. آنچه جمله می‌گوید را تغییر نمی‌دهند و بسیاری معادل مستقیم فارسی ندارند. در آلمانی گفتاری بسیار رایج‌اند.',
  // The most important particles.
  xf1o931: 'مهم‌ترین ادات.',
  // Particle
  pqk97h7: 'ادات',
  // What it adds
  si7ydgq: 'چه اضافه می‌کند',
  // interest in a question; friendly
  og2jyhv: 'علاقه به پرسش؛ دوستانه',
  // softens an imperative; protest
  pjfy76g: 'امر را نرم می‌کند؛ اعتراض',
  // makes a request light and short
  k2vp6ns: 'درخواست را سبک و کوتاه می‌کند',
  // something both of you know; surprise
  '3dx0h6r': 'چیزی که هر دو می‌دانید؛ تعجب',
  // by the way; “actually”
  wb7gihv: 'راستی؛ «در واقع»',
  // resignation; it is just so
  '39mj709': 'تسلیم؛ همین است که هست',
  // doubt about the relevance
  tf0ychx: 'تردید دربارهٔ مرتبط بودن',
  // How they behave
  '4uqxhwx': 'چطور رفتار می‌کنند',
  // They stand **in the middle of the sentence**, usually right after the verb and the subject pronoun: Hast du **
  hkhi109: '**وسط جمله** می‌آیند، معمولاً درست بعد از فعل و ضمیر فاعل: Hast du **denn** Zeit؟',
  // They **cannot be the first word** of the sentence and are normally not stressed.
  t1m51sv: '**نمی‌توانند اولین واژهٔ جمله** باشند و معمولاً تکیه ندارند.',
  // They **cannot be negated** and cannot be linked with und or oder.
  bxtdcnk: '**نمی‌توان آنها را منفی کرد** و با und یا oder وصل نمی‌شوند.',
  // Many particles are **also normal words**: ja and doch can be answers (“Doch!”), denn is also a conjunction (Ic
  qz1ncbv:
    'بسیاری از ادات **واژهٔ معمولی هم هستند**: ja و doch می‌توانند پاسخ باشند («Doch!»)، denn حرف ربط هم هست (Ich bleibe, denn ich bin müde)، mal بخشی از einmal است.',
  // You can use two together; **doch mal** is a typical pair: Komm doch mal her.
  '6nru108':
    'می‌توانید دو تا را با هم به کار ببرید؛ **doch mal** جفت معمول است: Komm doch mal her.',
  // When to use which
  '2ap23ub': 'کدام را کی به کار ببرید',
  // Typical uses.
  e9m74kn: 'کاربردهای معمول.',
  // Situation
  w770m2a: 'موقعیت',
  // Be friendly in a question
  qbrxncv: 'در پرسش دوستانه باشید',
  // Ask for something lightly
  y4bz1o3: 'چیزی را سبک بخواهید',
  // Suggest or invite
  '8dbzuk9': 'پیشنهاد یا دعوت کنید',
  // Remind someone of what is clear
  i8d7wek: 'چیز روشنی را یادآوری کنید',
  // Change the topic
  bfs3ctv: 'موضوع را عوض کنید',
  // Particles belong to informal speaking. In formal letters, e-mails and exams use them sparingly, and never pile
  '0n1p13o':
    'ادات به گفتار غیررسمی تعلق دارند. در نامه‌ها و ایمیل‌های رسمی و امتحان کم از آنها استفاده کنید و هرگز چند تا را روی هم نریزید.',
  // ✗ Ja das ist witzig! (as a particle at the start) ✓ Das ist ja witzig!
  t0g6e2h: '✗ Ja das ist witzig! (به‌عنوان ادات در آغاز)  ✓ Das ist ja witzig!',
  // indem, ohne dass, statt dass
  qmzlal3: 'indem, ohne dass, statt dass',
  // How? Without what? Instead of what?
  '5d7loeq': 'چطور؟ بدون چه چیزی؟ به‌جای چه چیزی؟',
  // indem (by …ing) says how something is done. ohne dass / ohne … zu (without …ing) and statt dass / statt … zu (
  dquegg6:
    '**indem** (با …) می‌گوید کاری چطور انجام می‌شود. **ohne dass / ohne … zu** (بدون اینکه …) و **statt dass / statt … zu** (به‌جای اینکه …) می‌گویند چه چیزی اتفاق نمی‌افتد یا به‌جایش چه می‌شود. فعل در انتهاست.',
  // Three ways to describe an action.
  e9uclp1: 'سه راه برای توصیف یک کار.',
  // Connector
  j8jkl95: 'رابط',
  // by …ing (the means)
  '3nx85m5': 'با … (وسیله)',
  // **indem** answers the question **Wie?** (how?). It is the same as **dadurch, dass**: Er erreicht sein Ziel, in
  i5iv22a:
    '**indem** به پرسش **Wie؟** (چطور؟) پاسخ می‌دهد. معادل **dadurch, dass** است: Er erreicht sein Ziel, indem er alle finanziellen Mittel einsetzt.',
  // All three start a **subordinate clause**: the finite verb goes to the end. **indem** always needs a finite ver
  '63itifg':
    'هر سه **جملهٔ پیرو** شروع می‌کنند: فعل صرف‌شده به انتها می‌رود. **indem** همیشه فعل صرف‌شده با فاعل خودش لازم دارد و **هرگز zu نمی‌گیرد**.',
  // You save money by heating less.
  qhy2nw7: 'با کمتر گرم کردن پول پس‌انداز می‌کنید.',
  // He left without anyone noticing.
  lw923oi: 'او رفت بدون اینکه کسی متوجه شود.',
  // Instead of calling, she prefers to write a message.
  f762oke: 'به‌جای زنگ زدن، ترجیح می‌دهد پیام بنویسد.',
  // dass or zu?
  e6hc60i: 'dass یا zu؟',
  // If **both parts have the same subject**, you can use the shorter **ohne … zu** or **statt … zu** (an infinitiv
  '3i4wkot':
    'اگر **هر دو بخش فاعل یکسان دارند** می‌توانید از **ohne … zu** یا **statt … zu** کوتاه‌تر استفاده کنید (مصدر با zu و ویرگول): Er ging, ohne zu bezahlen. Sie bleibt sitzen, statt uns zu helfen. اگر فاعل‌ها **متفاوت‌اند** **ohne dass** / **statt dass** لازم است: Er ging, ohne dass jemand es merkte.',
  // Same subject or different subject.
  x8u66xm: 'فاعل یکسان یا فاعل متفاوت.',
  // Same subject
  pcllml4: 'فاعل یکسان',
  // Different subjects
  e8t3dy2: 'فاعل‌های متفاوت',
  // indem or um … zu?
  v56p6g3: 'indem یا um … zu؟',
  // Wie? (the means)
  kh7yz6i: 'Wie؟ (وسیله)',
  // Wozu? (the aim)
  rxgwo9c: 'Wozu؟ (هدف)',
  // The passive in the past
  '9pdu27i': 'مجهول در گذشته',
  // Die Mauer wurde 1961 gebaut.
  '92eru58': 'Die Mauer wurde 1961 gebaut.',
  // Präteritum passive: wurde + participle. Perfekt passive: ist + participle + worden (not geworden). The doer is
  lyiyp1z:
    'مجهول Präteritum: wurde + اسم مفعول. مجهول Perfekt: ist + اسم مفعول + worden (نه geworden). کننده با von + Dativ و علت یا وسیله با durch + Akkusativ افزوده می‌شود.',
  // In the **passive** the thing that is done to something becomes the subject, and **who does it** is less import
  ip35bob:
    'در **مجهول** چیزی که کار روی آن انجام می‌شود فاعل می‌شود و **چه کسی انجامش می‌دهد** اهمیت کمتری دارد. در جملهٔ معلوم مفعول مفعولی فاعل جملهٔ مجهول می‌شود.',
  // Active and passive.
  '2v1wh5f': 'معلوم و مجهول.',
  // The tenses
  gciahn6: 'زمان‌ها',
  // The passive uses **werden** + **participle**. For the past use **wurde** (Präteritum). The Perfekt and Plusqua
  h8ngh3a:
    'مجهول از **werden** + **اسم مفعول** استفاده می‌کند. برای گذشته **wurde** (Präteritum). Perfekt و Plusquamperfekt از **sein** + اسم مفعول + **worden** استفاده می‌کنند.',
  // The passive of bauen in all tenses.
  '5b33wbe': 'مجهول bauen در همهٔ زمان‌ها.',
  // wurde in the Präteritum.
  fm2jwxy: 'wurde در Präteritum.',
  // worden or geworden?
  wnlwe6e: 'worden یا geworden؟',
  // The participle of **werden** has two forms. **worden** (without ge-) belongs to the **passive**. **geworden**
  v5ld9yh:
    'اسم مفعول **werden** دو شکل دارد. **worden** (بدون ge-) به **مجهول** تعلق دارد. **geworden** برای **werden به‌عنوان فعل اصلی** (شدن) است.',
  // passive: worden
  zihqjs5: 'مجهول: worden',
  // something is done to the subject
  dse3dd1: 'چیزی روی فاعل انجام می‌شود',
  // full verb: geworden
  tbln0kc: 'فعل اصلی: geworden',
  // to become
  wh5kngf: 'شدن',
  // Who did it?
  '5w8m456': 'چه کسی انجامش داد؟',
  // The doer is optional and is added with **von + dative** (people, groups, institutions): Das Gesetz wurde **vom
  js9o3xk:
    'کننده اختیاری است و با **von + Dativ** (افراد، گروه‌ها، نهادها) اضافه می‌شود: Das Gesetz wurde **vom Parlament** beschlossen. **علت یا وسیله** **durch + Akkusativ** می‌گیرد: Das Dorf wurde **durch ein Erdbeben** zerstört.',
  // In a **subordinate clause** the verbs stand at the end; the auxiliary comes last: … , weil die Mauer 1961 geba
  ix1ptgb:
    'در **جملهٔ پیرو** فعل‌ها در انتها می‌آیند؛ فعل کمکی آخر می‌آید: … , weil die Mauer 1961 gebaut **wurde**. … , dass die Grenze 1989 geöffnet worden **ist**. با **فعل وجهی** مصدر مجهول پیش از آن می‌آید: Der Blutdruck **musste** gemessen **werden**.',
  // Relative clauses with wo and was
  xz1c1ey: 'جمله‌های موصولی با wo و was',
  // die Stadt, wo ich wohne – alles, was du brauchst
  vxs8vun: 'die Stadt, wo ich wohne – alles, was du brauchst',
  // wo refers to a place (die Stadt, wo …). was refers to alles, nichts, etwas, vieles, das, to a superlative used
  r3k11r8:
    'wo به مکان اشاره می‌کند (die Stadt, wo …). was به alles, nichts, etwas, vieles, das، صفت عالی در نقش اسم (das Beste) یا یک جملهٔ کامل اشاره می‌کند. فعل به انتها می‌رود.',
  // A relative clause adds information about a word in the main clause. Besides **der, die, das**, two other relat
  pzzb1z0:
    'جملهٔ موصولی اطلاعاتی دربارهٔ واژه‌ای در جملهٔ اصلی اضافه می‌کند. علاوه بر **der, die, das** دو واژهٔ موصولی دیگر هم بسیار رایج‌اند: **wo** برای مکان‌ها و **was** برای چیزهای نشمردنی یا یک جملهٔ کامل.',
  // wo: for places and times
  wnxowjl: 'wo: برای مکان‌ها و زمان‌ها',
  // **wo** refers to a **place** and replaces **in dem / in der / an dem …**: Das ist die Bar, **wo** ich mich ein
  r95gb1y:
    '**wo** به **مکان** اشاره می‌کند و جای **in dem / in der / an dem …** می‌نشیند: Das ist die Bar, **wo** ich mich einmal die Woche mit meinen Freunden treffe. بعد از **نام مکان‌های بدون حرف تعریف** انتخاب معمول است: In Hamburg, **wo** ich geboren bin, … می‌تواند به **زمان** هم اشاره کند: Zu dem Zeitpunkt, **wo** es an der Tür klingelte, …',
  // wo or a preposition + relative pronoun.
  a25o3j9: 'wo یا حرف اضافه + ضمیر موصولی.',
  // with preposition
  nwlf7h4: 'با حرف اضافه',
  // with wo
  f1qiprx: 'با wo',
  // Do not use wo for **people**. In some regions you hear **Kennst du die Frau, wo am Steuer saß?**, but the stan
  x1tuu1r:
    'wo را برای **افراد** به کار نبرید. در بعضی مناطق **Kennst du die Frau, wo am Steuer saß؟** شنیده می‌شود، ولی شکل استاندارد **die Frau, die am Steuer saß** است.',
  // was: after alles, nichts, etwas …
  oltgodc: 'was: بعد از alles, nichts, etwas …',
  // When to use was.
  '9udztyl': 'کی was به کار می‌رود.',
  // After
  rr97kqx: 'بعد از',
  // das (a pronoun)
  daiijd8: 'das (ضمیر)',
  // a superlative used as a noun
  nd9ojir: 'صفت عالی در نقش اسم',
  // a whole clause
  ia5w78w: 'یک جملهٔ کامل',
  // With a **preposition**, **was** becomes **wo(r) + preposition**: Alles, **worauf** du Lust hast. Nichts, **wom
  gnwk8tv:
    'با **حرف اضافه** **was** به **wo(r) + حرف اضافه** تبدیل می‌شود: Alles, **worauf** du Lust hast. Nichts, **womit** ich gerechnet habe. Das Einzige, **wofür** ich Zeit habe.',
  // Use **das**, not was, after a **concrete neuter noun**: **das Auto, das** ich gekauft habe, **das Haus, das**
  gaz8wvx:
    'بعد از **اسم خنثی عینی** به‌جای was از **das** استفاده کنید: **das Auto, das** ich gekauft habe, **das Haus, das** er baut.',
  // Where does nicht go?
  '6swbeyb': 'nicht کجا می‌رود؟',
  // Negating the whole sentence or one part
  '9qe2ewh': 'منفی کردن کل جمله یا یک بخش',
  // To negate the whole sentence, nicht stands as far to the end as possible, but before the second verb part, bef
  x9zj1yo:
    'برای منفی کردن کل جمله، nicht تا جای ممکن به انتها می‌رود، ولی پیش از بخش دوم فعل، پیش از گروه‌های حرف‌اضافه‌دار و پیش از بیشتر صفت‌ها. برای منفی کردن یک واژه nicht درست پیش از آن می‌آید، اغلب همراه sondern.',
  // Two kinds of negation
  zebv6zk: 'دو نوع نفی',
  // There are two different things you can negate. With **sentence negation** (Satznegation) the whole statement i
  '4hijnm2':
    'دو چیز متفاوت را می‌توان منفی کرد. با **نفی جمله** (Satznegation) کل گزاره نادرست است: Es regnet **nicht**. با **نفی جزئی** (Teilnegation) فقط یک بخش نادرست است و اغلب با **sondern** اصلاحش می‌کنید: Nicht das Bild, sondern der Rahmen ist alt.',
  // Negating the whole sentence
  '04r39wn': 'منفی کردن کل جمله',
  // Where nicht stands.
  k49m08t: 'nicht کجا می‌آید.',
  // at the end of a simple sentence
  '8bxdg1x': 'در انتهای جملهٔ ساده',
  // before the second verb part (participle, infinitive, separable prefix)
  v343qlv: 'پیش از بخش دوم فعل (اسم مفعول، مصدر، پیشوند جداشدنی)',
  // before a predicative adjective or noun
  vep9fdi: 'پیش از صفت یا اسم گزاره‌ای',
  // before a prepositional phrase or a place
  '79b26p6': 'پیش از گروه حرف‌اضافه‌ای یا مکان',
  // before an adverb of manner
  h3evn17: 'پیش از قید حالت',
  // after time words
  '6kai9dd': 'بعد از قیدهای زمان',
  // In a **subordinate clause** nicht stands before the verb at the end: … , weil ich ihn **nicht** kenne. … , das
  uaty6ph:
    'در **جملهٔ پیرو** nicht پیش از فعل انتها می‌آید: … , weil ich ihn **nicht** kenne. … , dass er **nicht** gekommen ist.',
  // Negating one part
  pv05n60: 'منفی کردن یک بخش',
  // Put **nicht directly in front of** the word or phrase that is wrong. Often the correct information follows aft
  w4oyk7n:
    '**nicht را درست پیش از** واژه یا عبارت نادرست بگذارید. اغلب اطلاعات درست بعد از **sondern** می‌آید.',
  // I am not going to Berlin but to Hamburg.
  rrx5tkz: 'من به برلین نمی‌روم، بلکه به هامبورگ.',
  // It was not I who said that but my brother.
  '06u1exx': 'این من نبودم که آن را گفتم، بلکه برادرم.',
  // Anna did not buy the car yesterday (she bought it another day).
  u936wws: 'آنا دیروز ماشین را نخرید (روز دیگری خرید).',
  // A noun with an **indefinite article or no article** is negated with **kein**, not with nicht: Ich habe **kein*
  '96cfmlw':
    'اسمی با **حرف تعریف نکره یا بدون حرف تعریف** با **kein** منفی می‌شود نه nicht: Ich habe **kein** Auto. اسمی با **حرف تعریف معرفه یا صفت ملکی** با **nicht**: Ich kenne den Künstler **nicht**.',
  // sodass and so … dass
  y51zzbb: 'sodass و so … dass',
  // Saying what the result was
  fp03s7a: 'گفتن نتیجه',
  // sodass and so … dass give the result of something (with the result that). Both start a subordinate clause with
  iwrhzyg:
    'sodass و so … dass نتیجهٔ چیزی را می‌گویند (به‌طوری‌که). هر دو جملهٔ پیرو با فعل در انتها شروع می‌کنند. با so … dass، واژهٔ so در جملهٔ اصلی پیش از صفت می‌آید.',
  // A **consecutive clause** says what **follows** from a fact in the main clause. It comes **after** the main cla
  x2gop4k:
    '**جملهٔ نتیجه** می‌گوید از واقعیتی در جملهٔ اصلی **چه نتیجه می‌شود**. **بعد از** جملهٔ اصلی می‌آید و با ویرگول جدا می‌شود.',
  // It rained heavily, so the party was cancelled.
  '61nkc9k': 'باران شدید بارید، به‌طوری‌که مهمانی لغو شد.',
  // The talk was so long that everyone got tired.
  s1aasdv: 'سخنرانی آنقدر طولانی بود که همه خسته شدند.',
  // She is so tired that she falls asleep immediately.
  xor0v0u: 'او آنقدر خسته است که فوراً به خواب می‌رود.',
  // sodass or so … dass?
  o1c2oil: 'sodass یا so … dass؟',
  // The two patterns.
  vqvhs1c: 'دو الگو.',
  // a result of the whole situation
  '04shg2o': 'نتیجهٔ کل وضعیت',
  // a result of a degree: how much / how very
  m6flrsr: 'نتیجهٔ یک درجه: چقدر / خیلی',
  // nothing special
  cnvl25p: 'چیز خاصی نیست',
  // so + adjective, adverb or viel / wenig
  xuqs4np: 'so + صفت، قید یا viel / wenig',
  // Spelling
  p6wdrw6: 'املا',
  // sodass (also: so dass)
  '9awpqjk': 'sodass (همچنین: so dass)',
  // so and dass are separate words
  iryrq3h: 'so و dass واژه‌های جدا هستند',
  // In both patterns the **verb goes to the end** of the clause: …, sodass das Fest **ausfiel**.
  o9gdhcr: 'در هر دو الگو **فعل به انتهای** جمله می‌رود: …, sodass das Fest **ausfiel**.',
  // sodass or deshalb?
  m7qmyil: 'sodass یا deshalb؟',
  // **deshalb, deswegen, daher** and **darum** express the same idea in a **main clause**: the verb follows direct
  k74t7i2:
    '**deshalb, deswegen, daher** و **darum** همین ایده را در **جملهٔ اصلی** بیان می‌کنند: فعل بلافاصله بعد از آنها می‌آید.',
  // Result in a subordinate clause and in a main clause.
  '4tcsum4': 'نتیجه در جملهٔ پیرو و در جملهٔ اصلی.',
  // Result or purpose?
  '80putyn': 'نتیجه یا هدف؟',
  // what happened as a result
  '2b8eu36': 'آنچه در نتیجه اتفاق افتاد',
  // what the speaker wanted
  z4bnmcg: 'آنچه گوینده می‌خواست',
  // Too … to
  lder48e: 'خیلی … که',
  // For a **negative result** use **zu … um … zu**: Wir sind **zu** weit gekommen, **um** jetzt **aufzugeben**. In
  dgne2gi:
    'برای **نتیجهٔ منفی** از **zu … um … zu** استفاده کنید: Wir sind **zu** weit gekommen, **um** jetzt **aufzugeben**. در آلمانی رسمی **zu … als dass** با Konjunktiv II هم هست: Das Risiko ist **zu** groß, **als dass** wir es eingehen **könnten**.',
};

export default B12_GRAMMAR_FA;
