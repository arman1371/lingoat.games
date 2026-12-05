import type { Dict } from './translate';

/** Persian text of the C1.1 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gc11: Dict = {
  // Connectors that link two sentences precisely
  '3kwrmlm': 'حروف ربط‌هایی که دو جمله را دقیق به هم وصل می‌کنند',
  // Adverb connectors such as andernfalls, folglich, dennoch and hingegen link two main clauses and behave like an
  eh5ac62:
    'قیدهای ربطی مانند andernfalls، folglich، dennoch و hingegen دو جملهٔ اصلی را به هم وصل می‌کنند و مثل هر قید دیگری رفتار می‌کنند: می‌توانند در جایگاه ۱ بیایند و فعل بلافاصله بعد از آن‌ها می‌آید. außer wenn فعل را به انتهای جمله می‌برد، در حالی که es sei denn با جمله‌ای ادامه می‌یابد که فعلش در جایگاه ۲ است.',
  // What they do
  l8oe6iv: 'کارکردشان',
  // Beyond **und, aber, weil** and **obwohl**, formal German has a large set of connectors that say exactly how tw
  ja0hsdy:
    'علاوه بر **und, aber, weil** و **obwohl**، آلمانی رسمی مجموعهٔ بزرگی از حروف ربط دارد که دقیقاً می‌گویند دو جمله چه نسبتی با هم دارند: نتیجه، تضاد، تقابل یا جایگزینی. حروف ربط این درس **قید** هستند (در دستور زبان به آن‌ها Konjunktionaladverbien می‌گویند). این‌ها حرف ربط (Konjunktion) نیستند: ترتیب کلمات جمله‌ای را که در آن قرار دارند تغییر نمی‌دهند. مثل هر قید دیگری جا می‌گیرند، پس فعل صرف‌شده در **جایگاه ۲** می‌ماند.',
  // We have to save; otherwise the money will not be enough.
  hi522tx: 'باید پس‌انداز کنیم؛ وگرنه پول کافی نخواهد بود.',
  // The train is cancelled; consequently we will be late.
  '4xw18q8': 'قطار لغو شده است؛ در نتیجه دیر می‌رسیم.',
  // Peter is very tidy, whereas Maria is chaotic.
  c0df1vg: 'پیتر خیلی مرتب است، در حالی که ماریا بی‌نظم است.',
  // The most useful connectors
  eqr4wha: 'کاربردی‌ترین حروف ربط',
  // Most of them are written after a full stop or a semicolon, but they can also move into the middle of their cla
  zw13vg9:
    'بیشتر آن‌ها بعد از نقطه یا نقطه‌ویرگول نوشته می‌شوند، اما می‌توانند به وسط جملهٔ خودشان هم بروند (فعل باز هم در جایگاه ۲ است): **Das Angebot ist gut. Es ist allerdings teuer.**',
  // Position and verb
  '3o92x2w': 'جایگاه و فعل',
  // Three kinds of connectors exist, and the difference is the position of the verb. Check which kind you have bef
  nl1wvk4:
    'سه نوع حرف ربط وجود دارد و تفاوتشان در جایگاه فعل است. پیش از ساختن جمله بررسی کنید با کدام نوع سروکار دارید.',
  // Three kinds of connectors.
  d6cnukh: 'سه نوع حرف ربط.',
  // Because the adverb takes position 1, the **subject moves behind the verb**: dennoch **arbeitet er**, not denno
  '6zis42i':
    'چون قید جایگاه ۱ را می‌گیرد، **فاعل پشت فعل می‌رود**: dennoch **arbeitet er**، نه dennoch er arbeitet.',
  // Exceptions: außer wenn and es sei denn
  fvf0mjj: 'استثناها: außer wenn و es sei denn',
  // Both introduce an exception (“unless”), but they behave differently. **außer wenn** is a subordinating conjunc
  usf1km0:
    'هر دو استثنا را بیان می‌کنند («مگر اینکه»)، اما رفتارشان فرق دارد. **außer wenn** حرف ربط پیرو است، پس فعل به انتها می‌رود. بعد از **es sei denn** جمله‌ای با ترتیب عادی جملهٔ اصلی می‌آید (فعل در جایگاه ۲)؛ با ویرگول جدا می‌شود و **dass** اختیاری است (با dass فعل به انتها می‌رود).',
  // Verb at the end
  oxmzl5u: 'فعل در انتها',
  // In your own writing
  g5q46vq: 'در نوشتهٔ خودتان',
  // Modal verbs that report, guess or doubt
  '0mjdckc': 'افعال کمکی‌ای که گزارش می‌دهند، حدس می‌زنند یا تردید می‌کنند',
  // Besides ability and obligation, modal verbs can express how sure the speaker is. sollen = people say, wollen =
  m58im4i:
    'افعال کمکی علاوه بر توانایی و الزام می‌توانند میزان اطمینان گوینده را بیان کنند. sollen = می‌گویند، wollen = (او) ادعا می‌کند، müssen = مطمئنم، dürfte = احتمالاً، könnte = شاید. برای رویداد قبل‌تر از infinitive perfect استفاده کنید: gewesen sein، gemacht haben.',
  // Two meanings of one verb
  v8hovcl: 'دو معنی برای یک فعل',
  // Every modal verb has an **objective** meaning (permission, ability, obligation: Er muss arbeiten = he has to w
  i9hpd1o:
    'هر فعل کمکی یک معنی **عینی** (objektiv) دارد (اجازه، توانایی، الزام: Er muss arbeiten = او باید کار کند) و بسیاری از آن‌ها یک معنی **ذهنی** (subjektiv) هم دارند که در آن گوینده می‌گوید گزاره را چقدر قطعی می‌داند. فاعل به کاری «مجبور» نمی‌شود؛ گوینده دارد وضعیت را **ارزیابی** می‌کند.',
  // He has to work. (objective)
  zm1ksh1: 'او باید کار کند. (عینی)',
  // He must be ill. (subjective: I am sure)
  a9j6h59: 'او حتماً بیمار است. (ذهنی: مطمئنم)',
  // The minister is said to have resigned. (subjective: people say)
  z57wax0: 'گفته می‌شود وزیر استعفا داده است. (ذهنی: می‌گویند)',
  // The meanings
  pxwmw0w: 'معنی‌ها',
  // Subjective use of the modal verbs.
  rmfz024: 'کاربرد ذهنی افعال کمکی.',
  // **sollen** and **wollen** are the “hearsay” modals. With sollen someone else says it; with wollen the **subjec
  jbmpymt:
    '**sollen** و **wollen** افعال کمکیِ «شنیده‌ها» هستند. با sollen فرد دیگری این را می‌گوید؛ با wollen خودِ **فاعل** این را می‌گوید: Er **will** reich gewesen sein (او ادعا می‌کند)، Er **soll** reich gewesen sein (می‌گویند چنین بوده).',
  // Talking about the past
  g7pm9ff: 'صحبت دربارهٔ گذشته',
  // The modal stays in the **present tense** (or Konjunktiv II: dürfte, könnte), and the **infinitive perfect** sh
  tjiu4sc:
    'فعل کمکی در **زمان حال** می‌ماند (یا Konjunktiv II: dürfte، könnte) و **infinitive perfect** نشان می‌دهد رویداد قبل‌تر بوده است: Partizip II + **haben** یا **sein**.',
  // Present and past with the subjective modals.
  '87qpkvz': 'حال و گذشته با افعال کمکیِ ذهنی.',
  // Assessment by the speaker
  mry081g: 'ارزیابی گوینده',
  // Other words can carry the same meanings: **wahrscheinlich, vermutlich, sicherlich, angeblich** (soll / will),
  e79tzf0:
    'کلمات دیگر هم می‌توانند همین معانی را برسانند: **wahrscheinlich, vermutlich, sicherlich, angeblich** (soll / will)، **anscheinend**. فعل کمکی جمله را کوتاه‌تر و رسمی‌تر می‌کند.',
  // Formal and written German often replaces a clause with a noun phrase: Weil es regnet → wegen des Regens; Als e
  o9z4px4:
    'آلمانی رسمی و نوشتاری اغلب یک جمله را با گروه اسمی جایگزین می‌کند: Weil es regnet → wegen des Regens؛ Als er ankam → bei seiner Ankunft؛ Indem man liest → durch Lesen. اسم‌هایی با پایانهٔ -ung، -heit، -keit و -ion این کار را انجام می‌دهند و حرف اضافه منطق جمله را نشان می‌دهد.',
  // Verbal style and nominal style
  gqoaf1v: 'سبک فعلی و سبک اسمی',
  // In **verbal style** the action is a verb: Die Firma lehnte den Vorschlag ab. In **nominal style** it becomes a
  n10g9ma:
    'در **سبک فعلی** کنش یک فعل است: Die Firma lehnte den Vorschlag ab. در **سبک اسمی** به اسم تبدیل می‌شود و یک فعل عمومی اضافه می‌شود: Die **Ablehnung** des Vorschlags führte zu Ärger. سبک اسمی فشرده است (جملهٔ پیرو را کم می‌کند) و ویژهٔ متن‌های اداری، علمی و فنی، گزارش‌های خبری و نامه‌های رسمی است. در گفتار و داستان، آلمانی بیشتر فعلی است.',
  // The company rejected the proposal, which led to anger. (verbal)
  vsxu3gm: 'شرکت پیشنهاد را رد کرد و این به نارضایتی انجامید. (فعلی)',
  // The company’s rejection of the proposal led to anger. (nominal)
  il7ieus: 'رد پیشنهاد از سوی شرکت به نارضایتی انجامید. (اسمی)',
  // From clause to noun phrase
  kxzdtfb: 'از جمله تا گروه اسمی',
  // The logic stays; the preposition carries it.
  oc3x204: 'منطق ثابت می‌ماند؛ حرف اضافه آن را حمل می‌کند.',
  // The subject of the clause becomes a **genitive** attribute (or von + dative): dass die Preise steigen → **der
  gcwr7wp:
    'فاعل جمله به **مضاف‌الیه** (Genitiv-Attribut) تبدیل می‌شود (یا von + حالت داتیو): dass die Preise steigen → **der Anstieg der Preise**؛ dass der Minister ankündigte → **die Ankündigung des Ministers**.',
  // The nouns you need
  yebfcvr: 'اسم‌هایی که لازم دارید',
  // Often a **general verb** is needed to replace the verb you removed: erfolgen (take place), stattfinden, vorneh
  hld12ki:
    'اغلب برای جایگزینی فعلی که حذف کرده‌اید، به یک **فعل عمومی** نیاز است: erfolgen (انجام شدن)، stattfinden، vornehmen (انجام دادن)، führen zu، sich ergeben. «Die Prüfung erfolgt durch den Lehrer» جای «Der Lehrer prüft» می‌نشیند.',
  // A typical feature of nominal style is the **noun-verb phrase** (Funktionsverbgefüge): a noun plus a verb with
  yf6eyw0:
    'ویژگی بارز سبک اسمی **ترکیب اسم–فعل** (Funktionsverbgefüge) است: یک اسم به‌همراه فعلی که معنای مستقل کمی دارد. بسیاری از آن‌ها معادل تک‌کلمه‌ای دارند، اما نه همه.',
  // Noun-verb phrases and their one-word forms.
  ca4rpqi: 'ترکیب‌های اسم–فعل و معادل تک‌کلمه‌ای‌شان.',
  // The many jobs of es
  vivm014: 'کارهای متعدد es',
  // Required es, pointer es and filler es
  z4qjb9h: 'es اجباری، es اشاره‌گر و es پرکننده',
  // es can be required by the verb (Es regnet. Es geht um …), a pointer to a clause that follows (Ich bereue es, d
  ge1piuz:
    'es را ممکن است فعل لازم داشته باشد (Es regnet. Es geht um …)، یا به جمله‌ای که بعدش می‌آید اشاره کند (Ich bereue es, dass …)، یا یک پرکنندهٔ اختیاری در جایگاه ۱ باشد (Es kamen viele Gäste). وقتی عنصر دیگری جایگاه ۱ را بگیرد، پرکننده حذف می‌شود.',
  // The small word **es** has three jobs in German, and each one follows its own rule. The question to ask is: **c
  w93m9ch:
    'کلمهٔ کوچک **es** در آلمانی سه کار دارد و هر کدام قاعدهٔ خودش را دارد. پرسشی که باید بپرسید این است: **آیا می‌توانم es را حذف کنم؟**',
  // The three functions of es.
  ef1ftqa: 'سه کارکرد es.',
  // es is required
  ck5qyjc: 'es اجباری است',
  // Weather verbs, expressions of time and a long list of fixed phrases have **es** as a formal subject. It cannot
  ubbu8hu:
    'افعال مربوط به آب‌وهوا، عبارت‌های زمانی و فهرست بلندی از عبارت‌های ثابت، **es** را به‌عنوان فاعل صوری دارند. نمی‌توان آن را حذف کرد و به چیزی ارجاع نمی‌دهد.',
  // es points to a clause
  '1ngjt1m': 'es به یک جمله اشاره می‌کند',
  // A **dass-clause** or a **zu-infinitive** can be the object of a verb. Then **es** may stand in the main clause
  riufheu:
    'یک **جملهٔ dass** یا یک **zu-Infinitiv** می‌تواند مفعول فعل باشد. آن‌گاه **es** می‌تواند در جملهٔ اصلی به‌عنوان اشاره‌گر بیاید. با بعضی افعال اجباری و با بعضی اختیاری است.',
  // I think it’s great that you are coming. (es required)
  '9mfollt': 'فکر می‌کنم عالی است که می‌آیی. (es اجباری)',
  // I regret that I said nothing. (es optional)
  dfhnv49: 'پشیمانم که چیزی نگفتم. (es اختیاری)',
  // He managed to win the race.
  '9qcx31i': 'او توانست مسابقه را ببرد.',
  // I am glad that you are coming.
  ve1a54i: 'خوشحالم که می‌آیی.',
  // The pointer **disappears** when the clause moves to position 1: **Dass du kommst, freut mich.** (not “… freut
  '2s9q0dx':
    'وقتی جمله به جایگاه ۱ می‌رود، اشاره‌گر **حذف می‌شود**: **Dass du kommst, freut mich.** (نه «… freut es mich»). با افعالی که حرف اضافه می‌خواهند، اشاره‌گر **da(r)- + حرف اضافه** است: Ich warte **darauf**, dass du anrufst.',
  // German main clauses need something in position 1. When the subject comes after the verb and nothing else is in
  '8y9qic7':
    'جملهٔ اصلی در آلمانی باید در جایگاه ۱ چیزی داشته باشد. وقتی فاعل بعد از فعل می‌آید و چیز دیگری جلوی آن نیست، **es** می‌تواند جایگاه ۱ را پر کند. فعل با **فاعل واقعی** مطابقت می‌کند، نه با es.',
  // The filler es appears only in position 1.
  '996rpvt': 'es پرکننده فقط در جایگاه ۱ ظاهر می‌شود.',
  // In the second column es is gone; it is **never** used in the middle of the sentence for this purpose.
  '2nom2an': 'در ستون دوم es حذف شده است؛ برای این منظور **هرگز** در وسط جمله به کار نمی‌رود.',
  // How strong is it? ziemlich, sehr, äußerst, zu
  '6wlt10v': 'چقدر قوی است؟ ziemlich، sehr، äußerst، zu',
  // Adverbs set the strength of an adjective: ziemlich, recht, ganz < sehr, äußerst, höchst, überaus < zu (too muc
  vlqslm6:
    'قیدها شدت صفت را تعیین می‌کنند: ziemlich، recht، ganz < sehr، äußerst، höchst، überaus < zu (بیش از حد). درست پیش از صفت می‌آیند و هرگز صرف نمی‌شوند؛ فقط صفت پایانه می‌گیرد.',
  // A **Steigerungspartikel** (intensifier) says that a property is below, at or above the level the speaker consi
  '2bb1myg':
    '**Steigerungspartikel** (شدت‌دهنده) می‌گوید یک ویژگی پایین‌تر از، برابر با یا بالاتر از سطحی است که گوینده عادی می‌داند. **بلافاصله پیش از** صفت (یا قید دیگر) می‌آید و شکلش تغییر نمی‌کند. صفت طبق معمول پایانه می‌گیرد.',
  // That is rather expensive.
  '34va4ky': 'این نسبتاً گران است.',
  // The task is highly demanding.
  '9ya9yux': 'این کار بسیار پرزحمت است.',
  // The scale
  x0qn8or: 'مقیاس',
  // Intensifiers from weak to excessive.
  '7ehzrzk': 'شدت‌دهنده‌ها از ضعیف تا افراطی.',
  // Careful with **ganz**: **ganz gut** means “fairly good”, not “completely good”. The word **genug** (enough) fo
  jq2zty6:
    'مراقب **ganz** باشید: **ganz gut** یعنی «نسبتاً خوب»، نه «کاملاً خوب». کلمهٔ **genug** (کافی) بعد از صفت می‌آید: Das ist **groß genug**.',
  // With comparatives
  '4o8bnyu': 'با صفت تفضیلی',
  // **sehr** does not combine with a comparative. Use **viel, weit, deutlich, wesentlich** or **noch** (and **etwa
  '6fmquza':
    '**sehr** با صفت تفضیلی ترکیب نمی‌شود. از **viel, weit, deutlich, wesentlich** یا **noch** استفاده کنید (و برای تفاوت کم از **etwas**).',
  // Intensifiers with the comparative and the superlative.
  x5tnb9g: 'شدت‌دهنده‌ها با صفت تفضیلی و عالی.',
  // sein … zu and sich lassen
  i06f2tl: 'sein … zu و sich lassen',
  // Formal ways to say must, can and may be done
  dxjo68k: 'راه‌های رسمی برای گفتن «باید انجام شود»، «می‌تواند انجام شود» و «ممکن است انجام شود»',
  // Formal German often replaces a modal verb: sein + zu + infinitive (must / can be done), sich lassen + infiniti
  '8vj3goj':
    'آلمانی رسمی اغلب فعل کمکی را جایگزین می‌کند: sein + zu + مصدر (باید / می‌تواند انجام شود)، sich lassen + مصدر (می‌تواند انجام شود)، haben + zu + مصدر (باید انجام دهد). این ساختارها اغلب مجهول با فعل کمکی را بیان می‌کنند.',
  // The structures
  '5n2sv43': 'ساختارها',
  // Instead of **muss / kann … werden** (passive with a modal verb), instructions, laws and reports prefer a short
  meq8dwa:
    'به جای **muss / kann … werden** (مجهول با فعل کمکی)، دستورالعمل‌ها، قوانین و گزارش‌ها شکل معلوم کوتاه را ترجیح می‌دهند. سه الگو بیشتر موارد را پوشش می‌دهند.',
  // Modal verb and its alternative.
  isryinq: 'فعل کمکی و جایگزین آن.',
  // The subject is the thing that is done, as in the passive. The meaning is **“must be”** (obligation) or **“can
  '8k7jqar':
    'فاعل چیزی است که انجام می‌شود، مثل مجهول. معنی «**باید انجام شود**» (الزام) یا «**می‌تواند انجام شود**» (امکان) است و بافت تعیین می‌کند. **nicht zu** اغلب یعنی «نمی‌تواند انجام شود». در فعل جداشدنی، **zu** بین پیشوند و فعل قرار می‌گیرد: **einzureichen, abzugeben, anzumelden**.',
  // The registration must be handed in by 1 May.
  paggwr1: 'ثبت‌نام باید تا اول ماه مه تحویل داده شود.',
  // The difference can hardly be seen.
  etvgll6: 'تفاوت را به‌سختی می‌توان دید.',
  // That cannot be overlooked.
  lmz6gry: 'این را نمی‌شود نادیده گرفت.',
  // **sich lassen** means **“can be done”** and nothing more, which makes it clearer than sein … zu. The thing tha
  btndmfv:
    '**sich lassen** فقط یعنی «**می‌تواند انجام شود**»، و همین آن را از sein … zu روشن‌تر می‌کند. چیزی که انجام می‌شود فاعل است؛ از فاعل انجام‌دهنده ذکری نمی‌شود. **nicht** آن را به «نمی‌تواند انجام شود» تبدیل می‌کند. برای شیوهٔ انجام یک قید اضافه کنید: **gut, leicht, schwer**.',
  // The window cannot be opened.
  rytybtw: 'پنجره باز نمی‌شود.',
  // The book reads well.
  bh84lg8: 'کتاب روان خوانده می‌شود.',
  // From this one can conclude that …
  '46vabsj': 'از این می‌توان نتیجه گرفت که …',
  // haben, bleiben and stehen + zu
  '82wxkxx': 'haben، bleiben و stehen + zu',
  // Where you see them
  axl13o2: 'کجا آن‌ها را می‌بینید',
  // Participles before nouns
  '8075dlw': 'صفت‌های فعلی پیش از اسم',
  // Partizip I (infinitive + d) is active and happening now: die steigenden Preise. Partizip II is completed or pa
  '5g1en23':
    'Partizip I (مصدر + d) معلوم است و در حال انجام شدن: die steigenden Preise. Partizip II کامل‌شده یا مجهول است: die gestiegenen Preise، das gelöste Problem. zu + Partizip I یعنی باید یا می‌تواند انجام شود: die zu zahlende Rechnung. همه پایانهٔ صفت می‌گیرند.',
  // Forms and meaning
  uijeyb7: 'شکل‌ها و معنی',
  // A participle can stand before a noun like an adjective. Which participle you choose tells the reader who does
  xpkpnkx:
    'صفت فعلی می‌تواند مثل صفت پیش از اسم بیاید. انتخاب صفت فعلی به خواننده می‌گوید چه کسی چه کاری و چه زمانی انجام می‌دهد.',
  // The **Partizip I** is the infinitive + **d**: steigen → steigend, lächeln → lächelnd, sein → seiend, tun → tue
  mrpj5nk:
    '**Partizip I** عبارت است از مصدر + **d**: steigen → steigend، lächeln → lächelnd، sein → seiend، tun → tuend. همیشه معلوم است.',
  // The participle takes the usual adjective endings. After der / die / das it ends in **-e** or **-en**, after ei
  e825alm:
    'صفت فعلی پایانه‌های معمول صفت را می‌گیرد. بعد از der / die / das به **-e** یا **-en** ختم می‌شود و بعد از ein از الگوی حرف تعریف پیروی می‌کند.',
  // Participles with adjective endings (nominative).
  '62h50hf': 'صفت‌های فعلی با پایانهٔ صفت (حالت فاعلی).',
  // Which participle?
  '251p6or': 'کدام صفت فعلی؟',
  // the examined application
  ezkejgc: 'درخواستِ بررسی‌شده',
  // the rising prices
  '9oehhnf': 'قیمت‌های در حال افزایش',
  // the bill that has to be paid
  yltsh5b: 'صورت‌حسابی که باید پرداخت شود',
  // Many participles have become nouns and keep the adjective ending: **der Studierende** (die Studierende, die St
  mvnvje3:
    'بسیاری از صفت‌های فعلی به اسم تبدیل شده‌اند و پایانهٔ صفت را نگه می‌دارند: **der Studierende** (die Studierende، die Studierenden)، **der / die Auszubildende**، **der Angestellte**، **der Vorsitzende**، **das Gesagte**.',
  // Which prefix splits off, and what happens to the participle
  '3dapaxl': 'کدام پیشوند جدا می‌شود و صفت مفعولی چه می‌شود',
  // Stressed prefixes (an-, auf-, aus-, ein-, mit-, vor-) split off: Er gibt auf. Unstressed prefixes (be-, ent-,
  '5cqh8k1':
    'پیشوندهای تکیه‌دار (an-، auf-، aus-، ein-، mit-، vor-) جدا می‌شوند: Er gibt auf. پیشوندهای بی‌تکیه (be-، ent-، er-، ver-، zer-، miss-) هرگز جدا نمی‌شوند و Partizip ge- ندارد: verzichtet. über-، um-، unter-، durch- هر دو حالت را دارند و معنی را عوض می‌کنند.',
  // The rule
  rw4sj98: 'قاعده',
  // Whether a prefix splits off is decided by the **stress**. A prefix that carries the stress is **separable**; a
  l7hsq4s:
    'جدا شدن پیشوند را **تکیه** تعیین می‌کند. پیشوندی که تکیه دارد **جداشدنی** است؛ پیشوند بی‌تکیه **جدانشدنی** است و روی فعل می‌ماند.',
  // Three groups of prefixes.
  b3yscg3: 'سه گروه پیشوند.',
  // Prefixes that can be both
  '03g6f6s': 'پیشوندهایی که هر دو حالت را دارند',
  // With **durch-, über-, um-, unter-** the stress decides. Separable (stress on the prefix) usually keeps the **l
  j410nbo:
    'با **durch-, über-, um-, unter-** تکیه تعیین می‌کند. جداشدنی (تکیه روی پیشوند) معمولاً معنی **تحت‌اللفظی** را نگه می‌دارد؛ جدانشدنی (تکیه روی فعل) معمولاً معنی **مجازی** دارد.',
  // The same verb in two versions.
  p2w5kwl: 'یک فعل در دو نسخه.',
  // In the Perfekt: **übergesetzt / umgefahren / durchgelesen / wiedergeholt** (ge- in the middle) versus **überse
  '64hickt':
    'در Perfekt: **übergesetzt / umgefahren / durchgelesen / wiedergeholt** (ge- در میان) در برابر **übersetzt / umfahren / durchschaut / wiederholt** (بدون ge-).',
  // What the unstressed prefixes mean
  dsjmo5j: 'پیشوندهای بی‌تکیه چه معنایی دارند',
  // Common meanings of inseparable prefixes.
  nrvel9j: 'معانی رایج پیشوندهای جدانشدنی.',
  // The participle of all inseparable verbs has **no ge-**: besucht, entdeckt, erklärt, verkauft, zerstört, **miss
  sioni9u:
    'Partizip همهٔ افعال جدانشدنی **ge- ندارد**: besucht، entdeckt، erklärt، verkauft، zerstört، **missverstanden**.',
  // How to know
  c5mxnkp: 'چطور بفهمیم',
  // so … dass and zu … als dass
  c89s5bn: 'so … dass و zu … als dass',
  // Real results and impossible results
  kq25lhb: 'نتیجهٔ واقعی و نتیجهٔ غیرممکن',
  // so … dass reports a real result. zu … als dass + Konjunktiv II says the result is impossible (too … to). sodas
  aj1gk9i:
    'so … dass نتیجه‌ای واقعی را گزارش می‌کند. zu … als dass + Konjunktiv II می‌گوید نتیجه غیرممکن است (بیش از حد … برای اینکه …). sodass نتیجه‌ای ساده را معرفی می‌کند. در جملهٔ بعد از dass / sodass / als dass فعل در انتها می‌آید.',
  // A **Konsekutivsatz** says what follows from a quality or an event. German has patterns for a **real** result (
  zd4yv9j:
    '**Konsekutivsatz** (جملهٔ نتیجه) می‌گوید از یک ویژگی یا رویداد چه چیزی نتیجه می‌شود. آلمانی برای نتیجهٔ **واقعی** (رخ داده است) و نتیجهٔ **غیرواقعی** (غیرممکن است یا رخ نمی‌دهد) الگو دارد.',
  // Patterns for results.
  ceusedl: 'الگوهای نتیجه.',
  // The real result
  '96micli': 'نتیجهٔ واقعی',
  // With **so … dass** the word **so** stands before the adjective in the main clause and **dass** starts the resu
  '1qp332u':
    'در **so … dass** کلمهٔ **so** در جملهٔ اصلی پیش از صفت می‌آید و **dass** جملهٔ نتیجه را شروع می‌کند (فعل در انتها). برای اشاره به یک اسم می‌توان از **solch- / derart / dermaßen** استفاده کرد. **sodass** یک‌کلمه یا دوکلمه‌ای نوشته می‌شود و نتیجه‌ای را معرفی می‌کند که به درجه بستگی ندارد.',
  // The book was so exciting that I read it in one night.
  ku86x1w: 'کتاب آن‌قدر هیجان‌انگیز بود که آن را در یک شب خواندم.',
  // She spoke so quietly that nobody understood her.
  '7c4bvcj': 'او آن‌قدر آهسته صحبت کرد که هیچ‌کس حرفش را نفهمید.',
  // To say that a quality is **too strong for** something to happen, German uses **zu** + adjective in the main cl
  qudqyyz:
    'برای گفتن اینکه ویژگی‌ای **آن‌قدر شدید است که** چیزی رخ **نمی‌دهد**، آلمانی در جملهٔ اصلی **zu** + صفت و در جملهٔ نتیجه **als dass** را به کار می‌برد. فعل به انتها می‌رود و در **Konjunktiv II** است، چون نتیجه غیرواقعی است. فعل کمکی رایج است: **könnte, würde, dürfte**.',
  // The text is too difficult for me to understand it.
  nolooqo: 'متن برای من بیش از حد دشوار است که بتوانم آن را بفهمم.',
  // It is too late for us to change anything.
  av0jwx6: 'برای ما خیلی دیر شده است که بتوانیم چیزی را تغییر دهیم.',
  // The mistake was too big to have been overlooked.
  t7xnh6b: 'اشتباه آن‌قدر بزرگ بود که نمی‌شد نادیده گرفته شده باشد.',
  // When both clauses have the **same subject**, the shorter version **zu … um … zu** is usual: Der Text ist zu sc
  '34oadvd':
    'وقتی هر دو جمله **فاعل یکسان** دارند، شکل کوتاه‌تر **zu … um … zu** رایج است: Der Text ist zu schwierig, **um** ihn **zu** verstehen. با فاعل‌های متفاوت به **als dass** نیاز دارید.',
  // What is the result? (a fact)
  lao3cwm: 'نتیجه چیست؟ (یک واقعیت)',
  // What is the purpose? (an intention)
  raqd7z8: 'هدف چیست؟ (یک قصد)',
  // Conceding and restricting a statement
  '6uj8yiw': 'پذیرفتن و محدود کردن یک گزاره',
  // obgleich / obschon / wenngleich work like obwohl (verb at the end). Restrictions: es sei denn (unless, verb in
  tnxkmu5:
    'obgleich / obschon / wenngleich مثل obwohl کار می‌کنند (فعل در انتها). محدودکننده‌ها: es sei denn (مگر اینکه، فعل در جایگاه ۲)، außer wenn و nur dass (فعل در انتها). so sehr … auch یعنی «هر قدر هم که …».',
  // A **concessive clause** names something that would normally prevent the main statement, but does not. **obwohl
  '31vb0xs':
    '**جملهٔ تقابلی** (Konzessivsatz) چیزی را نام می‌برد که در حالت عادی مانع گزارهٔ اصلی می‌شود، اما نمی‌شود. **obwohl** کلمهٔ معمول است؛ آلمانی رسمی و نوشتاری چند کلمهٔ دیگر هم دارد. همه فعل را به انتها می‌برند.',
  // **obwohl** is for a fact (he was tired). **auch wenn** can introduce a fact as well, but it is the normal choi
  '8v5hif5':
    '**obwohl** برای یک واقعیت است (او خسته بود). **auch wenn** هم می‌تواند واقعیتی را معرفی کند، اما انتخاب عادی برای «حتی اگر» است (شاید باران ببارد). جملهٔ اصلی به trotzdem نیاز ندارد؛ جملهٔ تقابلی و جملهٔ اصلی از قبل در تضاد با هم هستند.',
  // These constructions mean **“no matter how …”**. The word order is that of a subordinate clause (verb at the en
  fa2o10l:
    'این ساختارها یعنی «**هر قدر هم که …**». ترتیب کلمات مثل جملهٔ پیرو است (فعل در انتها) و **auch** در جمله بعد از آن می‌آید. جملهٔ اصلیِ بعدی با فعل شروع می‌شود.',
  // However hard he tried, he could not convince her.
  ocgagw9: 'هر قدر هم که تلاش کرد، نتوانست او را قانع کند.',
  // No matter how clever he is, this task is too much for him.
  p82vn6m: 'هر قدر هم که باهوش باشد، این کار برایش زیاد است.',
  // **zwar** admits a point and **aber / jedoch / allerdings** then restricts it. The verb is in position 2 in bot
  '3kbswsr':
    '**zwar** نکته‌ای را می‌پذیرد و **aber / jedoch / allerdings** سپس آن را محدود می‌کنند. فعل در هر دو بخش در جایگاه ۲ است (zwar قید است و aber حرف ربط در جایگاه ۰).',
  // He is young, it is true, but very experienced.
  nxlle7x: 'درست است که او جوان است، اما بسیار باتجربه است.',
  // The car is expensive, but it uses little.
  pgonoao: 'ماشین گران است، اما مصرف کمی دارد.',
  // Restriction: unless, except that
  mwfvd51: 'محدودیت: مگر اینکه، جز اینکه',
  // Something should stop it, but does not
  ywdi5xv: 'چیزی باید مانع شود، اما نمی‌شود',
  // An exception to the statement
  '8w1i8xp': 'استثنا از گزاره',
};

export default Gc11;
