import type { Dict } from './translate';

/** Persian text of the B2.2 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gb22: Dict = {
  // More nouns with fixed prepositions
  '1lady5i': 'اسم‌های بیشتر با حرف اضافهٔ ثابت',
  // Some nouns take two different prepositions with different meanings (Angst vor = afraid of, Angst um = worried
  vmts65l:
    'بعضی اسم‌ها دو حرف اضافهٔ متفاوت می‌گیرند که معنی را عوض می‌کند (Angst vor = ترس از، Angst um = نگرانی برای). هر اسم را همراه حرف اضافه و حالتش یاد بگیرید و دربارهٔ چیزها با wo(r)- و دربارهٔ آدم‌ها با حرف اضافه + wer / wen / wem بپرسید.',
  // Nouns for relationships and society
  '0zmdklf': 'اسم‌های مربوط به روابط و جامعه',
  // You already know the principle: a noun asks for one preposition and that preposition asks for one case. Here a
  qbzdtjr:
    'اصل کار را از قبل می‌دانید: یک اسم یک حرف اضافه می‌خواهد و آن حرف اضافه یک حالت. این‌ها اسم‌های بیشتری از موضوع‌های رابطه، خانواده و تنوع هستند.',
  // Nouns with a fixed preposition.
  '2dd45bd': 'اسم‌ها با حرف اضافهٔ ثابت.',
  // A few nouns change their meaning with the preposition. Look at the preposition first, then at what the sentenc
  zxj4eed:
    'چند اسم با تغییر حرف اضافه معنایشان عوض می‌شود. اول به حرف اضافه نگاه کنید، بعد به آنچه جمله می‌گوید.',
  // afraid of
  '1766a1k': 'ترسیدن از',
  // a quarrel with a person
  gprc668: 'دعوا با یک نفر',
  // Ask about a **thing** with **wo(r)- + preposition**: **Worauf** hofft er? **Wofür** ist er verantwortlich? Ask
  bbrkuge:
    'دربارهٔ یک **چیز** با **wo(r)- + حرف اضافه** بپرسید: **Worauf** hofft er? **Wofür** ist er verantwortlich? دربارهٔ یک **شخص** با **حرف اضافه + کلمهٔ پرسشی**: **Auf wen** hofft er? **Mit wem** streitet sie? قبل از مصوت **r** اضافه می‌شود: wo**r**auf، wo**r**über، wo**r**an.',
  // What is she afraid of? – Being alone.
  nf6c5f1: 'او از چه می‌ترسد؟ – از تنها بودن.',
  // Who is she afraid of? – Her boss.
  ej8fn9t: 'او از چه کسی می‌ترسد؟ – از رئیسش.',
  // What does he hope for? – An answer.
  j5ut99k: 'او به چه امیدوار است؟ – به یک پاسخ.',
  // Comparing with als and wie
  yvdb2w8: 'مقایسه با als و wie',
  // Equal: so / genauso … wie. Unequal: comparative + als. Both can introduce a whole clause with the verb at the
  m7wv96d:
    'برابری: so / genauso … wie. نابرابری: صفت تفضیلی + als. هر دو می‌توانند یک جملهٔ کامل را با فعل در انتها شروع کنند، اغلب با Plusquamperfekt (schöner, als ich gedacht hatte). anders als چیزهای ناهمسان را مقایسه می‌کند؛ je nachdem, ob … می‌گوید بستگی دارد.',
  // Equal and unequal
  xa9okvy: 'برابری و نابرابری',
  // Comparing with a word or a clause.
  rop4pxc: 'مقایسه با یک کلمه یا یک جمله.',
  // The part after **wie** or **als** can be a single word (**Er ist größer als ich**) or a whole subordinate clau
  grihls5:
    'بخش بعد از **wie** یا **als** می‌تواند یک کلمهٔ تنها باشد (**Er ist größer als ich**) یا یک جملهٔ پیرو کامل با فعل در انتها.',
  // Comparing with a clause
  j226vuw: 'مقایسه با یک جمله',
  // When you compare reality with an **earlier expectation**, the clause after **als** often stands in the **Plusq
  '5bzeg09':
    'وقتی واقعیت را با یک **انتظار قبلی** مقایسه می‌کنید، جملهٔ بعد از **als** اغلب در **Plusquamperfekt** می‌آید (دربارهٔ چیزی است که پیش از لحظهٔ اکنون بوده): **Es war billiger, als ich gedacht hatte.** اگر انتظار مربوط به همان زمان باشد، حال یا Präteritum کافی است: **Martin kocht besser, als Robert annimmt.**',
  // It was just as expensive as I had expected.
  dlndvmt: 'درست به همان اندازه‌ای گران بود که انتظار داشتم.',
  // The studies were harder than I had thought.
  '615gvg8': 'بررسی‌ها سخت‌تر از آنچه فکر می‌کردم بودند.',
  // He behaves differently from what we expected.
  fujl74s: 'او برخلاف انتظار ما رفتار می‌کند.',
  // Comparisons of manner
  lrazwnh: 'مقایسهٔ شیوه و چگونگی',
  // For things that really are the case use **wie** (equal) and **als** (different). For an **imagined** compariso
  b2takht:
    'برای چیزهایی که واقعاً چنین‌اند از **wie** (برابر) و **als** (متفاوت) استفاده کنید. برای مقایسهٔ **فرضی** از **als ob** یا **als wenn** با Konjunktiv II استفاده کنید: **Er tut, als ob er alles wüsste.**',
  // It depends: je nachdem
  w8lghum: 'بستگی دارد: je nachdem',
  // **je nachdem, ob / wie / was / wo …** says that the answer varies with a circumstance: **Wir fahren mit dem Au
  b1kyy46:
    '**je nachdem, ob / wie / was / wo …** می‌گوید پاسخ به یک شرایط بستگی دارد: **Wir fahren mit dem Auto oder der Bahn, je nachdem, wie das Wetter wird.** فعل به انتها می‌رود.',
  // sollen and wollen: reporting claims
  ksndjeg: 'sollen و wollen: گزارش ادعاها',
  // Er soll berühmt sein. Er will es nicht gewusst haben.
  sh0zhbc: 'Er soll berühmt sein. Er will es nicht gewusst haben.',
  // sollen = “it is said that” (you only heard it), wollen = “claims that” (the subject says it about themselves,
  gdm5pbb:
    'sollen = «گفته می‌شود که» (فقط شنیده‌اید)، wollen = «ادعا می‌کند که» (خود فاعل دربارهٔ خودش می‌گوید و شما شک دارید). برای گذشته، مصدر Perfekt را بعد از فعل کمکی وجهی بگذارید: Er soll krank gewesen sein.',
  // Two modal verbs that report
  '8ltwep5': 'دو فعل وجهی که گزارش می‌دهند',
  // Modal verbs usually say what someone **must, may, can or wants to do**. Two of them can also **pass on informa
  lbvtkch:
    'افعال وجهی معمولاً می‌گویند کسی **باید، مجاز است، می‌تواند یا می‌خواهد** کاری انجام دهد. دو تای آن‌ها می‌توانند **اطلاعاتی را هم منتقل کنند** که گوینده درستی‌اش را تضمین نمی‌کند.',
  // sollen and wollen as reporting verbs.
  t9ydgau: 'sollen و wollen به عنوان فعل‌های گزارشی.',
  // he says so himself
  mt7dbod: 'خودش این را می‌گوید',
  // The forms
  y6viak1: 'صورت‌ها',
  // Present of sollen and wollen.
  gfr1vuq: 'زمان حال sollen و wollen.',
  // Use the present form of the modal and the **infinitive** of the main verb at the end. The meaning “reporting”
  iptdrvy:
    'صورت حال فعل وجهی و **مصدر** فعل اصلی را در انتها بیاورید. معنای «گزارشی» صورت دیگری ندارد: بافت جمله است که آن را از «باید» و «می‌خواهد» جدا می‌کند.',
  // About the past
  '8iongii': 'دربارهٔ گذشته',
  // To say that something is **reported to have happened**, use the **infinitive Perfekt** (participle + haben / s
  uz1r00j:
    'برای گفتن اینکه **گزارش شده چیزی رخ داده است**، **مصدر Perfekt** (اسم مفعول + haben / sein) را در انتها بگذارید. خود فعل وجهی در زمان حال می‌ماند.',
  // Present and past with sollen and wollen.
  dr4l3uu: 'حال و گذشته با sollen و wollen.',
  // Not the same as the everyday meaning
  vze87e7: 'با معنای روزمره یکی نیست',
  // Everyday meaning and reporting meaning.
  z12zdu9: 'معنای روزمره و معنای گزارشی.',
  // sodass and so … dass start a clause with the verb at the end. In a new main clause folglich, infolgedessen, so
  '753jnez':
    'sodass و so … dass جمله‌ای با فعل در انتها شروع می‌کنند. در یک جملهٔ اصلی تازه، بعد از folglich، infolgedessen، somit، daher و deshalb فعل مستقیماً می‌آید. zu … , als dass + Konjunktiv II یعنی «بیش از حد … برای اینکه».',
  // The result in a clause
  al6y0fz: 'نتیجه در یک جمله',
  // A **consecutive clause** says what **follows** from the main clause. The connector starts a subordinate clause
  b8o9q7w:
    '**جملهٔ نتیجه‌ای** می‌گوید از جملهٔ اصلی **چه چیزی نتیجه می‌شود**. حرف ربط یک جملهٔ پیرو شروع می‌کند: فعل صرف‌شده به انتها می‌رود.',
  // Connectors that start a clause.
  adaxwnj: 'حروف ربطی که جمله شروع می‌کنند.',
  // In **so … dass** the word **so** (or **derart**) stands in the main clause before the adjective or adverb and
  oi514ac:
    'در **so … dass** کلمهٔ **so** (یا **derart**) در جملهٔ اصلی پیش از صفت یا قید می‌آید و درجه را نشان می‌دهد.',
  // The result in a new sentence
  busut5k: 'نتیجه در یک جملهٔ تازه',
  // The connectors **folglich** (consequently), **infolgedessen** (as a result), **somit** (thus, so), **daher** a
  mvfcli7:
    'حروف ربط **folglich** (در نتیجه)، **infolgedessen** (به‌دنبال آن)، **somit** (بدین‌ترتیب، پس)، **daher** و **deshalb** قید هستند. آن‌ها جایگاه ۱ را پر می‌کنند، پس **فعل بعد از آن‌ها** می‌آید: **Er hatte kaum Zeit. Folglich musste er absagen.**',
  // Adverbs that state a consequence.
  '30vda1l': 'قیدهایی که نتیجه را بیان می‌کنند.',
  // Too … to: zu … als dass
  yvgakke: 'بیش از حد … برای اینکه: zu … als dass',
  // For a **negative consequence** you can use **zu + adjective … , als dass + Konjunktiv II**: the result is not
  wcvcu16:
    'برای یک **نتیجهٔ منفی** می‌توانید از **zu + صفت … , als dass + Konjunktiv II** استفاده کنید: نتیجه ممکن نیست چون خیلی زیاد است. با فاعل یکسان، **zu … um … zu** ساده‌تر است.',
  // The rent is too high for me to pay it.
  j82jqdo: 'اجاره برای من آن‌قدر بالاست که نمی‌توانم بپردازمش.',
  // It is too late for us to still help.
  j6vj6p2: 'برای ما خیلی دیر است که هنوز کمک کنیم.',
  // He is too young to travel alone.
  ifizqyk: 'او آن‌قدر جوان است که نمی‌تواند تنها سفر کند.',
  // irgend- makes a word indefinite (irgendwer, irgendetwas, irgendein, irgendwo). For quantities use einige, manc
  '00jcrkc':
    'irgend- یک کلمه را نامعین می‌کند (irgendwer, irgendetwas, irgendein, irgendwo). برای مقدار از einige، manche، mehrere، etliche یا sämtliche (همه) استفاده کنید؛ بعد از آن‌ها صفت پایان جمع صفتِ بدون حرف تعریف را می‌گیرد: einige gute Ideen.',
  // irgend-: “any”, “some”
  iy4eori: 'irgend-: «هر»، «یک»',
  // The prefix **irgend-** stresses that it does not matter which person, thing or place, or that you do not know.
  pjrwhij:
    'پیشوند **irgend-** تأکید می‌کند که مهم نیست کدام شخص، چیز یا مکان، یا اینکه نمی‌دانید. ضمیرهای زیادی آن را می‌گیرند.',
  // Words with irgend-.
  vshrwb0: 'کلمه‌هایی با irgend-.',
  // **irgendein** is singular and declines like **ein**, with an extra **-e-** in some forms (irgend**einem**, irg
  ifizzk6:
    '**irgendein** مفرد است و مثل **ein** صرف می‌شود، با یک **-e-** اضافه در بعضی صورت‌ها (irgend**einem**، irgend**einer**، irgend**eines**).',
  // Words for a quantity
  '7t6t44e': 'کلمه‌هایی برای مقدار',
  // **mehrere** is plural only (mehrere, mehrerer, mehreren, mehrere). **einige** and **manche** are mainly plural
  hs28a8x:
    '**mehrere** فقط جمع است (mehrere, mehrerer, mehreren, mehrere). **einige** و **manche** هم عمدتاً جمع‌اند.',
  // Adjective endings after them
  xt2l9w7: 'پایان صفت بعد از آن‌ها',
  // After **einige, mehrere, etliche** an adjective has the endings it would have **without an article**: nominati
  l6rikrg:
    'بعد از **einige، mehrere، etliche** صفت همان پایان‌هایی را می‌گیرد که **بدون حرف تعریف** می‌گرفت: حالت فاعلی و مفعولی **-e**، Dativ **-en**، Genitiv **-er**. بعد از **manche** و **sämtliche** در حالت فاعلی و مفعولی همین پایان قوی معمول است، هرچند پایان ضعیف **-en** هم دیده می‌شود.',
  // with a few good ideas
  ax4qj04: 'با چند ایدهٔ خوب',
  // all the new employees
  m1zk3xa: 'همهٔ کارمندان جدید',
  // How? By what means?
  tk2vcvq: 'چگونه؟ با چه وسیله‌ای؟',
  // indem (by …ing) and dadurch, dass give the means in a clause with the verb at the end. Shorter: durch + accusa
  xmo84xr:
    'indem («با انجام دادن …») و dadurch, dass وسیله را در جمله‌ای با فعل در انتها بیان می‌کنند. کوتاه‌تر: durch + مفعولی، mithilfe von + Dativ، mittels + Genitiv. ohne dass / ohne … zu آنچه را کم است نام می‌برند.',
  // The means: indem and dadurch, dass
  ncfvy1m: 'وسیله: indem و dadurch, dass',
  // A clause with **indem** answers **Wie? Auf welche Weise?** It names the **method**. **dadurch, dass** means th
  zympxan:
    'جملهٔ دارای **indem** به **Wie? Auf welche Weise?** (چگونه؟ به چه شیوه‌ای؟) پاسخ می‌دهد. **روش** را نام می‌برد. **dadurch, dass** همین معنی را دارد و کمی رسمی‌تر است. هر دو فعل را به انتها می‌فرستند و فاعل هر دو بخش یک نفر یا یک چیز است.',
  // You stay fit by exercising regularly.
  aumyien: 'با ورزش منظم سرحال می‌مانید.',
  // He improved by practising every day.
  t3wq1y8: 'او با تمرین هر روزه بهتر شد.',
  // Do not confuse
  '3ygwshy': 'اشتباه نگیرید',
  // The means as a noun
  '2seingl': 'وسیله به صورت اسم',
  // Ways to name a means without a clause.
  '5cd2bfk': 'راه‌های نام بردن از یک وسیله بدون جمله.',
  // What is missing: ohne dass, ohne … zu
  x91xg1n: 'آنچه کم است: ohne dass، ohne … zu',
  // **ohne dass** (verb at the end) and **ohne … zu + infinitive** say that something happens **without** somethin
  lebb045:
    '**ohne dass** (فعل در انتها) و **ohne … zu + مصدر** می‌گویند چیزی **بدون** چیز دیگر رخ می‌دهد. وقتی فاعل هر دو بخش یکی است از **zu** و وقتی فاعل‌ها فرق دارند از **dass** استفاده کنید.',
  // The extended participle
  lt8u9ik: 'صفت مفعولی گسترده (Partizip گسترده)',
  // Before a noun a participle can carry more information: article + extra information + participle with an adject
  '24dw15x':
    'قبل از یک اسم، اسم فاعل/مفعول می‌تواند اطلاعات بیشتری حمل کند: حرف تعریف + اطلاعات اضافه + Partizip با پایان صفت + اسم. Partizip I (-d) یعنی «هم‌زمان»، Partizip II یعنی «تمام‌شده» یا مجهول. با تبدیل آن به جملهٔ موصولی بررسی کنید.',
  // What it is
  t4z3zq2: 'این چیست',
  // The extended participle packs a whole relative clause in front of a noun. It is typical of written and officia
  '6w0lt6h':
    'Partizip گسترده یک جملهٔ موصولی کامل را جلوی یک اسم فشرده می‌کند. این ساختار مشخصهٔ آلمانی نوشتاری و اداری است و به همین دلیل بعضی جمله‌ها طولانی و سنگین به نظر می‌رسند. **آن را از اسم به عقب بخوانید.**',
  // The same idea as an extended participle and as a relative clause.
  idngs03: 'یک مفهوم، هم به صورت Partizip گسترده و هم به صورت جملهٔ موصولی.',
  // Partizip I and Partizip II
  '52ta58q': 'Partizip I و Partizip II',
  // **Partizip I** = infinitive + **-d** (lachen → lachend). It is always **active** and happens **at the same tim
  n2j3okc:
    '**Partizip I** = مصدر + **-d** (lachen → lachend). همیشه **معلوم** است و **هم‌زمان** با فعل اصلی رخ می‌دهد: **die steigenden Preise** = die Preise, die steigen. **Partizip II** به گذشته نگاه می‌کند: با فعل **متعدی** **مجهول** است (**das bestellte Produkt** = das bestellt wurde)، با فعل حرکت یا تغییر که با **sein** صرف می‌شود **معلوم** است (**die gestern angekommenen Gäste** = die angekommen sind).',
  // Which participle?
  '251p6or': 'کدام Partizip؟',
  // Order and endings
  or2t8k5: 'ترتیب و پایان‌ها',
  // The pattern is **article – extra information – participle – noun**. The participle takes the ending of an adje
  j5yroa9:
    'الگو **حرف تعریف – اطلاعات اضافه – Partizip – اسم** است. Partizip پایان صفت را می‌گیرد (از حرف تعریف و حالت پیروی می‌کند): **das bestellte Produkt**، **dem bestellten Produkt**، **ein bestelltes Produkt**. هر چیزی که بین حرف تعریف و Partizip می‌آید متعلق به Partizip است.',
  // the product the customer ordered yesterday
  f0qmudf: 'محصولی که مشتری دیروز سفارش داد',
  // We check the enquiries that have come in with us.
  v0m2mfj: 'ما درخواست‌هایی را که به دست ما رسیده است بررسی می‌کنیم.',
  // während and wohingegen start a clause with the verb at the end. dagegen, hingegen, jedoch and demgegenüber ope
  '710s4d8':
    'während و wohingegen جمله‌ای با فعل در انتها شروع می‌کنند. dagegen، hingegen، jedoch و demgegenüber یک جملهٔ اصلی را باز می‌کنند، پس فعل مستقیماً بعد از آن‌ها می‌آید. im Gegensatz zu با Dativ می‌آید؛ einerseits … andererseits دو طرف را می‌سنجد.',
  // A clause with a contrast
  '6blzgit': 'جمله‌ای با تضاد',
  // You know **während** from the contrast lesson in B2.1. **wohingegen** (whereas) works the same way and sounds
  ymuwtj9:
    '**während** را از درس تضاد در B2.1 می‌شناسید. **wohingegen** (در حالی که) به همان شکل کار می‌کند و نوشتاری‌تر به نظر می‌رسد: فعل به انتها می‌رود.',
  // He likes mountains, whereas she loves the sea.
  '1kmhlf1': 'او کوه را دوست دارد، در حالی که او (زن) عاشق دریاست.',
  // He went home, whereas she stayed.
  h2qivgz: 'او به خانه رفت، در حالی که او (زن) ماند.',
  // Adverbs: the verb is next
  dg8jy9f: 'قیدها: فعل بعدی است',
  // Words that contrast, with the verb in position 2.
  ee93qw9: 'کلمه‌هایی که تضاد نشان می‌دهند، با فعل در جایگاه ۲.',
  // **demgegenüber** is formal and written. It sets something against a fact that was just mentioned. All four can
  '8hl0m4g':
    '**demgegenüber** رسمی و نوشتاری است. چیزی را در برابر واقعیتی که همین الان گفته شد می‌گذارد. هر چهار کلمه می‌توانند در جایگاه ۱ یا بعد از فاعل یا فعل بیایند.',
  // Contrast with a noun: im Gegensatz zu
  '7moq21a': 'تضاد با یک اسم: im Gegensatz zu',
  // **im Gegensatz zu + dative** puts two things side by side: **Im Gegensatz zu Wien ist Graz ruhiger.** The prep
  h3vuuen:
    '**im Gegensatz zu + Dativ** دو چیز را کنار هم می‌گذارد: **Im Gegensatz zu Wien ist Graz ruhiger.** حرف اضافهٔ **zu** Dativ می‌خواهد: zum Segelfliegen, zu anderen Ländern.',
  // To weigh two sides, introduce the first with **einerseits** and the second with **andererseits**. Both are adv
  a7v3eqn:
    'برای سنجیدن دو طرف، اولی را با **einerseits** و دومی را با **andererseits** شروع کنید. هر دو قید هستند: فعل درست بعد از آن‌ها (یا بعد از فاعل) در جایگاه ۲ می‌ماند.',
  // On the one hand the city is expensive, on the other hand it offers many chances.
  knslxyr: 'شهر از یک طرف گران است، از طرف دیگر فرصت‌های زیادی ارائه می‌دهد.',
  // Agriculture is on the one hand a victim of climate change, on the other hand it contributes to it.
  kix6ctb: 'کشاورزی از یک طرف قربانی تغییرات اقلیمی است، از طرف دیگر خودش به آن کمک می‌کند.',
  // Despite that: concessive connectors
  asil40e: 'با وجود آن: حروف ربط تقابلی (concessive)',
  // obwohl, obgleich, wenngleich and auch wenn start clauses with the verb at the end. dennoch and trotzdem open a
  yvdgenq:
    'obwohl، obgleich، wenngleich و auch wenn جمله‌هایی با فعل در انتها شروع می‌کنند. dennoch و trotzdem یک جملهٔ اصلی را باز می‌کنند: فعل در جایگاه دوم. zwar … aber / jedoch پیش از ادعای مخالف، نکته‌ای را می‌پذیرند. trotz و ungeachtet Genitiv می‌گیرند.',
  // Clauses with the verb at the end
  bfnshlw: 'جمله‌هایی با فعل در انتها',
  // A **concessive clause** names something that would usually prevent the main statement but does not. **obwohl**
  dfdfbt0:
    '**جملهٔ تقابلی** چیزی را نام می‌برد که معمولاً مانع گزارهٔ اصلی می‌شود اما نمی‌شود. **obwohl** کلمهٔ خنثی است. **obgleich** و **wenngleich** همان معنی را دارند و نوشتاری‌ترند.',
  // **dennoch** and **trotzdem** are adverbs: they take position 1 or come after the verb, and the verb stays in p
  '593yfg2':
    '**dennoch** و **trotzdem** قید هستند: جایگاه ۱ را می‌گیرند یا بعد از فعل می‌آیند و فعل در جایگاه ۲ می‌ماند. **zwar … aber / jedoch** ابتدا نکته‌ای را می‌پذیرند و بعد با آن مخالفت می‌کنند.',
  // It was raining, nevertheless we went for a walk.
  '00i8zza': 'باران می‌بارید، با این حال به پیاده‌روی رفتیم.',
  // He is young, it is true, but very experienced.
  nxlle7x: 'او البته جوان است، اما بسیار باتجربه.',
  // The task was easy, but it took long.
  '9vhi606': 'کار آسان بود، اما زمان زیادی برد.',
  // With a noun: trotz and ungeachtet
  aitqkoe: 'با یک اسم: trotz و ungeachtet',
  // Prepositions of concession.
  g801zz6: 'حروف اضافهٔ تقابلی.',
  // Perfekt with a double infinitive
  wrbvyrl: 'Perfekt با مصدر مضاعف',
  // With a modal verb or with hören, sehen, lassen + infinitive the Perfekt uses a second infinitive instead of th
  qxj0u8g:
    'با یک فعل وجهی یا با hören، sehen، lassen + مصدر، Perfekt به جای اسم مفعول از یک مصدر دوم استفاده می‌کند: Ich habe ihn kommen hören. در جملهٔ پیرو، haben پیش از دو مصدر می‌آید: …, weil ich ihn habe kommen hören.',
  // The rule
  rw4sj98: 'قاعده',
  // Normally the Perfekt has **haben** or **sein** and a **participle** (gemacht). If the verb has another **infin
  '7je7qph':
    'معمولاً Perfekt از **haben** یا **sein** و یک **اسم مفعول (Partizip)** (gemacht) ساخته می‌شود. اگر فعل در کنارش **مصدر** دیگری هم داشته باشد، اسم مفعول با یک **مصدر** جایگزین می‌شود. این همان **Ersatzinfinitiv** (مصدر مضاعف) است.',
  // Without and with a second infinitive.
  '1yvq79q': 'بدون مصدر دوم و با مصدر دوم.',
  // Which verbs?
  '3uovchk': 'کدام فعل‌ها؟',
  // The auxiliary is **haben**. With a modal verb you can also just use the **Präteritum** (**Ich musste gehen**),
  jlp54mg:
    'فعل کمکی **haben** است. با فعل وجهی می‌توانید به‌سادگی از **Präteritum** هم استفاده کنید (**Ich musste gehen**) که در گفتار معمولاً ساده‌تر است.',
  // In a subordinate clause the conjugated verb normally goes last. Here it moves **in front of the two infinitive
  j8z2zyd:
    'در جملهٔ پیرو فعل صرف‌شده معمولاً آخر می‌آید. اینجا **جلوی دو مصدر** می‌رود: **… dass er hat gehen müssen**، **… weil ich ihn habe kommen hören.**',
  // haben before the infinitives
  ttevbty: 'haben پیش از مصدرها',
  // Adjectives with fixed prepositions
  lsccfqk: 'صفت‌ها با حرف اضافهٔ ثابت',
  // Many adjectives need a fixed preposition and case: stolz auf + accusative, zufrieden mit + dative, abhängig vo
  qawu65e:
    'بسیاری از صفت‌ها حرف اضافه و حالت ثابتی می‌خواهند: stolz auf + مفعولی، zufrieden mit + Dativ، abhängig von + Dativ، verantwortlich für + مفعولی، interessiert an + Dativ، bereit zu + Dativ. با wo(r)- بپرسید؛ پیش از یک جمله از da(r)- استفاده کنید.',
  // Like verbs and nouns, some adjectives are tied to **one preposition**, and the preposition fixes the **case**.
  t7nddzw:
    'مثل فعل‌ها و اسم‌ها، بعضی صفت‌ها به **یک حرف اضافه** وابسته‌اند و آن حرف اضافه **حالت** را تعیین می‌کند. آن‌ها را به صورت جفت یاد بگیرید.',
  // She is proud of her daughter.
  '2xzrym0': 'او به دخترش افتخار می‌کند.',
  // We are satisfied with the service.
  uw2p7rs: 'ما از خدمات راضی هستیم.',
  // He is dependent on his parents.
  '2mvqpq8': 'او به والدینش وابسته است.',
  // Adjectives with a fixed preposition.
  ss7wr1q: 'صفت‌ها با حرف اضافهٔ ثابت.',
  // Questions and clauses
  tww1abb: 'سؤال‌ها و جمله‌ها',
  // Ask about a thing with **wo(r)- + preposition**: **Worauf** ist die Stadt stolz? **Womit** bist du zufrieden?
  '5b0a22i':
    'دربارهٔ یک چیز با **wo(r)- + حرف اضافه** بپرسید: **Worauf** ist die Stadt stolz? **Womit** bist du zufrieden? برای یک شخص، حرف اضافه + wer / wen / wem: **Auf wen** ist sie stolz? پیش از یک جملهٔ **dass** یا یک مصدر با **zu**، از **da(r)- + حرف اضافه** استفاده کنید: **Ich bin stolz darauf, dass du es geschafft hast.**',
  // The project that the city is proud of is a park.
  g99x56e: 'پروژه‌ای که شهر به آن افتخار می‌کند، یک پارک است.',
  // He is ready to pay more.
  ny5c7uj: 'او آمادهٔ پرداخت بیشتر است.',
  // Assumptions with modal verbs
  izxivwc: 'حدس زدن با افعال وجهی',
  // Present: muss (sure), dürfte (probably), könnte (maybe) + infinitive. Past: modal + infinitive Perfekt: Er mus
  '50no0b2':
    'حال: muss (مطمئن)، dürfte (احتمالاً)، könnte (شاید) + مصدر. گذشته: فعل وجهی + مصدر Perfekt: Er muss es vergessen haben. kann nicht … sein یعنی غیرممکن است. wohl و vielleicht حدس را ضعیف‌تر می‌کنند.',
  // Guessing with modal verbs
  ul12yrv: 'حدس زدن با افعال وجهی',
  // Modal verbs can express how **sure** you are about something. This use is called **epistemic**. The sentence i
  '5mthyau':
    'افعال وجهی می‌توانند نشان دهند دربارهٔ چیزی **چقدر مطمئن** هستید. این کاربرد **epistemic** (معرفتی) نامیده می‌شود. جمله دربارهٔ وظیفه یا اجازه نیست، بلکه یک **نتیجه‌گیری یا حدس** است.',
  // Degrees of certainty.
  z4un43t: 'درجات یقین.',
  // from clues
  pmelr8x: 'از روی نشانه‌ها',
  // Present of müssen, dürfen and können.
  r2r7zrc: 'زمان حال müssen، dürfen و können.',
  // For “probably” the modal **dürfen** stands in the **Konjunktiv II**: **dürfte** (er / sie / es), **dürften** (
  no6zon1:
    'برای «احتمالاً» فعل وجهی **dürfen** در **Konjunktiv II** می‌آید: **dürfte** (er / sie / es)، **dürften** (wir / sie) و فعل اصلی مصدر در انتهاست. **können** هم برای حدس ضعیف‌تر می‌تواند در Konjunktiv II بیاید (**könnte**).',
  // To guess about the **past** put the **infinitive Perfekt** (participle + haben / sein) at the end. The modal s
  scxiv6x:
    'برای حدس دربارهٔ **گذشته**، **مصدر Perfekt** (اسم مفعول + haben / sein) را در انتها بگذارید. فعل وجهی در حال (muss) یا Konjunktiv II (dürfte، könnte) می‌ماند.',
  // Present and past.
  '3gp0cvs': 'حال و گذشته.',
};

export default Gb22;
