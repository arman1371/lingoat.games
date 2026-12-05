import type { Dict } from './translate';

/** Persian text of the B2.1 grammar lessons, keyed by hashText(English); the comments show the English. */
const Gb21: Dict = {
  // Nouns with prepositions
  ojjrcnc: 'اسم‌ها با حرف اضافه',
  // Many nouns need one fixed preposition, and the preposition decides the case: die Angst vor dem Test (dative),
  wb9m5y4:
    'بسیاری از اسم‌ها یک حرف اضافهٔ ثابت می‌خواهند و همین حرف اضافه حالت را تعیین می‌کند: die Angst vor dem Test (حالت داتیو)، die Hoffnung auf einen Neuanfang (حالت مفعولی). حرف اضافه را همراه اسم یاد بگیرید.',
  // What it is
  t4z3zq2: 'موضوع چیست؟',
  // In **Ich warte auf den Bus** the preposition **auf** is not chosen freely: the verb *warten* demands it. Nouns
  '9wby11j':
    'در **Ich warte auf den Bus** حرف اضافهٔ **auf** را آزادانه انتخاب نمی‌کنیم: فعل *warten* آن را می‌خواهد. اسم‌ها و صفت‌ها هم همین‌طورند. اسم **Angst** همیشه با **vor** می‌آید و اسم **Interesse** با **an**. کل عبارت، با حرف اضافه، همان چیزی است که جمله لازم دارد، و حالتِ بعد از حرف اضافه هم ثابت است.',
  // She is afraid of being alone.
  v6uhfc2: 'او از تنها بودن می‌ترسد.',
  // His interest in art is great.
  usqpbu9: 'علاقهٔ او به هنر زیاد است.',
  // I have great understanding for your situation.
  yclbvde: 'من درک زیادی از وضعیت شما دارم.',
  // Common nouns and their prepositions
  ovud1qs: 'اسم‌های پرکاربرد و حرف اضافه‌هایشان',
  // Nouns with a fixed preposition and the case that follows.
  z2m0fnp: 'اسم‌هایی با حرف اضافهٔ ثابت و حالتی که بعد از آن می‌آید.',
  // Often like the verb, but not always
  dr622pk: 'اغلب مثل فعل، اما نه همیشه',
  // A noun often keeps the preposition of the verb it comes from: **hoffen auf** → die Hoffnung **auf**, **Angst h
  v8gs8hj:
    'اسم اغلب حرف اضافهٔ فعلی را که از آن ساخته شده نگه می‌دارد: **hoffen auf** → die Hoffnung **auf**، **Angst haben vor** → die Angst **vor**، **sich ärgern über** → der Ärger **über**. اما نه همیشه، پس هر مورد را بررسی کنید: **sich interessieren für** ولی das Interesse **an**.',
  // Before a clause or a question
  md1ir47: 'پیش از جمله یا پرسش',
  // A noun can take a **dass**-clause or a **zu**-infinitive directly: **die Hoffnung, dass alles gut wird**, **di
  '7fw5bsn':
    'اسم می‌تواند مستقیم جملهٔ **dass** یا مصدر با **zu** بگیرد: **die Hoffnung, dass alles gut wird**، **die Angst, allein zu sein**. صفت‌ها و فعل‌ها از **da(r)- + حرف اضافه** به‌عنوان نشانه استفاده می‌کنند: **Ich bin stolz darauf, dass du es geschafft hast.** در پرسش دربارهٔ چیزها، حرف اضافه به **wo(r)-** می‌چسبد: **Wovor** hast du Angst؟ برای افراد از حرف اضافه و واژهٔ پرسشی استفاده کنید: **Vor wem** hast du Angst؟',
  // The hope of winning soon gave them strength.
  rtj13lu: 'امید به برد نزدیک به آن‌ها نیرو داد.',
  // What are you looking forward to? – The holiday.
  '7piqsr0': 'منتظر چه چیزی هستی؟ – تعطیلات.',
  // Who are you waiting for? – My sister.
  '4dnrdvd': 'منتظر چه کسی هستی؟ – خواهرم.',
  // Order in the Mittelfeld
  uj8gy2j: 'ترتیب واژه‌ها در Mittelfeld',
  // What goes where between the two verb parts?
  '3dlgd1r': 'بین دو بخش فعل چه چیزی کجا می‌آید؟',
  // Between the finite verb and the final verb part (the Mittelfeld) the usual order is: pronouns first, then noun
  '62k7qp4':
    'بین فعل صرف‌شده و بخش پایانی فعل (Mittelfeld) ترتیب معمول این است: اول ضمیرها، بعد اسم‌ها؛ قیدها به‌صورت زمان – دلیل – شیوه – مکان. دو ضمیر: مفعولی پیش از داتیو.',
  // What the Mittelfeld is
  '8v4613e': 'Mittelfeld چیست؟',
  // The conjugated verb stands in position 2, and the rest of the verb (participle, infinitive, separable prefix)
  h57xs8y:
    'فعل صرف‌شده در جایگاه ۲ می‌ایستد و بقیهٔ فعل (اسم مفعول، مصدر، پیشوند جداشدنی) در انتهای جمله می‌آید. هر چیزی که بین این دو باشد **Mittelfeld** (میدان میانی) است. چند مفعول و قید می‌توانند آنجا روی هم جمع شوند و آلمانی برای ترتیبشان عادت‌هایی دارد. این‌ها پیش‌فرض‌اند نه قانون: گوینده می‌تواند چیزی را برای تأکید جلو بیاورد.',
  // I sent you a message yesterday because of the traffic jam.
  i34dgta: 'دیروز به‌خاطر ترافیک برایت پیام فرستادم.',
  // Pronouns and objects
  tifleki: 'ضمیرها و مفعول‌ها',
  // Order of two objects.
  dos9pzi: 'ترتیب دو مفعول.',
  // Adverbials usually follow the pattern **te-ka-mo-lo**: **te**mporal, **ka**usal, **mo**dal, **lo**kal. It is o
  s88pzgi:
    'قیدها معمولاً الگوی **te-ka-mo-lo** را دنبال می‌کنند: **te**mporal (زمان)، **ka**usal (دلیل)، **mo**dal (شیوه)، **lo**kal (مکان). این فقط ترتیب خنثی است؛ اطلاعات تازه یا مهم‌ترین بخش آخر می‌آید.',
  // The usual order of adverbials.
  kr14f5q: 'ترتیب معمول قیدها.',
  // I am going to Berlin by train tomorrow because of the appointment.
  jxpxp7n: 'فردا به‌خاطر قرار ملاقات با قطار به برلین می‌روم.',
  // To report what someone else said, written German uses Konjunktiv I (er sei, sie habe, er komme). If a Konjunkt
  dgba2qk:
    'برای نقل گفتهٔ دیگران، آلمانیِ نوشتاری از Konjunktiv I استفاده می‌کند (er sei, sie habe, er komme). اگر شکل Konjunktiv I مثل حال ساده باشد، به‌جایش از Konjunktiv II استفاده کنید (sie hätten, sie kämen).',
  // What it is for
  l1z22mv: 'برای چه به کار می‌رود؟',
  // When you report another person’s words, you can keep a distance from the statement: you only pass it on, you d
  gsaxban:
    'وقتی سخن دیگری را نقل می‌کنید، می‌توانید از آن فاصله بگیرید: فقط آن را منتقل می‌کنید و تأییدش نمی‌کنید. **Konjunktiv I** این را نشان می‌دهد. آن را در گزارش‌های خبری، صورت‌جلسه‌ها، مصاحبه‌ها و متون علمی می‌بینید. در گفتار روزمره بیشتر مردم ساده از وجه اخباری (**Er hat gesagt, dass er müde ist.**) یا جملهٔ **dass** استفاده می‌کنند.',
  // the exact words
  ttpyyyt: 'عین کلمات',
  // The forms
  y6viak1: 'شکل‌ها',
  // Take the infinitive without **-en** and add **-e, -est, -e, -en, -et, -en**. Only **sein** is irregular (er **
  '4ah1rhg':
    'مصدر را بدون **-en** بگیرید و **-e, -est, -e, -en, -et, -en** را اضافه کنید. فقط **sein** بی‌قاعده است (er **sei**، بدون پایه). فعل‌های قوی ریشهٔ مصدر را نگه می‌دارند، پس تغییر مصوت ندارند: er **fahre** نه er fährt.',
  // Konjunktiv I of four important verbs.
  '608kink': 'Konjunktiv I چهار فعل مهم.',
  // The **er / sie / es** form is the one that differs clearly from the indicative (er kommt → er **komme**). The
  qobm77d:
    'شکل **er / sie / es** همان است که به‌وضوح با وجه اخباری فرق دارد (er kommt → er **komme**). شکل‌های **ich**، **wir** و **sie** (جمع) اغلب با وجه اخباری یکی‌اند و آن‌وقت خواننده نمی‌تواند بفهمد که نقل قول غیرمستقیم است.',
  // Which tense?
  '3viz8z8': 'کدام زمان؟',
  // The tense of Konjunktiv I follows the **time of the original statement**, not the tense of the introducing ver
  f9rao00:
    'زمانِ Konjunktiv I از **زمان گفتهٔ اصلی** پیروی می‌کند، نه از زمان فعلِ مقدمه (sagte, sagt). سه شکل وجود دارد.',
  // Direct speech and reported speech.
  '05hpeyb': 'گفتار مستقیم و گفتار غیرمستقیم.',
  // The past uses **habe / sei + participle**, the future **werde + infinitive**. Questions are reported with **ob
  pbsou9t:
    'گذشته با **habe / sei + اسم مفعول** ساخته می‌شود و آینده با **werde + مصدر**. پرسش‌ها با **ob** یا واژهٔ پرسشی نقل می‌شوند: **Sie fragte, ob er Zeit habe.**',
  // When Konjunktiv I looks like the indicative
  '8v6kctz': 'وقتی Konjunktiv I مثل وجه اخباری است',
  // If the Konjunktiv I form is identical to the indicative present, you cannot tell that it is reported speech. I
  zk11vd4:
    'اگر شکل Konjunktiv I با حال ساده یکی باشد، نمی‌توان فهمید که نقل قول غیرمستقیم است. در این صورت از **Konjunktiv II** استفاده کنید؛ اگر آن هم با Präteritum یکی بود، از **würde + مصدر** استفاده کنید.',
  // Reasons can be a clause (weil, da, denn), a main-clause adverb (deshalb, daher) or a noun phrase: aufgrund / i
  achn5yx:
    'دلیل می‌تواند جمله (weil, da, denn)، قید در جملهٔ اصلی (deshalb, daher) یا گروه اسمی باشد: aufgrund / infolge / angesichts + حالت اضافی (Genitiv)، dank + داتیو (یا Genitiv)، aus و vor + اسم بدون حرف تعریف.',
  // The question is always **Warum?** The word you pick decides the word order.
  zes1fnf: 'پرسش همیشه **Warum?** است. واژه‌ای که انتخاب می‌کنید ترتیب کلمات را تعیین می‌کند.',
  // Reasons with a verb.
  rzfv3tf: 'دلیل با فعل.',
  // Use **weil** to answer a direct “Warum?” and **da** when the listener already knows the reason or when the rea
  kxno36q:
    'برای پاسخ به «Warum?»ی مستقیم از **weil** استفاده کنید و وقتی شنونده دلیل را می‌داند یا دلیل اول می‌آید از **da**.',
  // Reasons with a noun
  hcg4df2: 'دلیل با اسم',
  // In formal and written German you often name the reason as a noun. The preposition decides the case.
  inae8sy:
    'در آلمانی رسمی و نوشتاری اغلب دلیل را به‌صورت اسم بیان می‌کنند. حرف اضافه حالت را تعیین می‌کند.',
  // Prepositions that give a reason.
  x07r6ot: 'حرف اضافه‌هایی که دلیل می‌رسانند.',
  // The genitive article (for aufgrund, infolge, angesichts, wegen).
  yhxbwac: 'حرف تعریف حالت اضافی (Genitiv) (برای aufgrund، infolge، angesichts، wegen).',
  // any reason
  '9ehs34k': 'هر دلیلی',
  // **aus + emotion** gives the **motive** behind something you do on purpose: aus Mitleid helfen, aus Neugier fra
  g9i387k:
    '**aus + احساس** **انگیزهٔ** کاری را می‌رساند که عمداً انجام می‌دهید: aus Mitleid helfen، aus Neugier fragen. **vor + احساس یا حالت** علت **واکنشی** را می‌گوید که در کنترل شما نیست: vor Kälte zittern، vor Freude weinen، vor Müdigkeit einschlafen. هر دو بدون حرف تعریف می‌آیند.',
  // Futur I with wohl or schon says what is probably true now (Er wird zu Hause sein). Futur II says what probably
  smlyb59:
    'Futur I با wohl یا schon می‌گوید چه چیزی احتمالاً اکنون درست است (Er wird zu Hause sein). Futur II می‌گوید چه چیزی احتمالاً رخ داده است (Er wird den Zug verpasst haben): werden + اسم مفعول + haben / sein.',
  // Assumption, not prediction
  '2ab4lia': 'حدس، نه پیش‌بینی',
  // German often uses **werden** not to talk about the future but to say what the speaker **assumes**. Adverbs suc
  '75p5hdt':
    'آلمانی اغلب از **werden** نه برای صحبت از آینده، بلکه برای بیان چیزی که گوینده **گمان می‌کند** استفاده می‌کند. قیدهایی مثل **wohl, schon, sicher, vermutlich, wahrscheinlich** حدس بودن را روشن می‌کنند.',
  // She is probably asleep. (now)
  '6l9t7av': 'او احتمالاً خواب است. (اکنون)',
  // He is probably at home.
  '0ocfnko': 'او احتمالاً در خانه است.',
  // He will have missed the train. (= probably he did)
  bqrmpy6: 'او قطار را از دست داده است. (= احتمالاً از دست داده)',
  // The **Futur II** (also called Futur perfekt) is **werden** + **participle** + **haben** or **sein** at the end
  nlozrz7:
    '**Futur II** (که Futur perfekt هم نامیده می‌شود) از **werden** + **اسم مفعول** + **haben** یا **sein** در انتها ساخته می‌شود. فعل کمکی همان فعل کمکی Perfekt است: **sein** برای فعل‌های حرکت و تغییر حالت، **haben** برای بقیه.',
  // Futur II of machen (haben) and abreisen (sein).
  uryutig: 'Futur II فعل‌های machen (haben) و abreisen (sein).',
  // Two uses: an assumption about the **past** (**Er wird wohl geschlafen haben.**), and an action that will be **
  ng1wqu3:
    'دو کاربرد دارد: حدس دربارهٔ **گذشته** (**Er wird wohl geschlafen haben.**) و عملی که **تا زمانی در آینده تمام شده است** (**Bis morgen werde ich den Text geschrieben haben.**).',
  // How sure are you?
  '5cc98vy': 'چقدر مطمئن هستید؟',
  // Expressing different degrees of certainty.
  '31880u2': 'بیان درجه‌های مختلف اطمینان.',
  // Modal verbs for assumptions get their own lesson.
  edvogx6: 'فعل‌های وجهی برای حدس درس جداگانه‌ای دارند.',
  // Futur I for facts
  '1k4kkdl': 'Futur I برای واقعیت‌ها',
  // es and dass-clauses
  b20gdb1: 'es و جمله‌های dass',
  // A dass-clause can be the subject or the object of a sentence. es often points ahead to it (Ich finde es schade
  di2ez7u:
    'جملهٔ dass می‌تواند نهاد یا مفعول جمله باشد. es اغلب به آن اشاره می‌کند (Ich finde es schade, dass du gehst)؛ با فعل + حرف اضافه از darauf، darüber … استفاده کنید (Ich warte darauf, dass du kommst). اگر نهاد یکی باشد، از zu + مصدر استفاده کنید.',
  // The dass-clause
  o7brmdd: 'جملهٔ dass',
  // A **dass**-clause says what you know, think or feel. It can be the **subject** (**Es ist bekannt, dass der Tag
  bzapmh1:
    'جملهٔ **dass** می‌گوید چه چیزی را می‌دانید، فکر می‌کنید یا احساس می‌کنید. می‌تواند **نهاد** (**Es ist bekannt, dass der Tag 24 Stunden hat.**) یا **مفعول** (**Ich wusste, dass …**) فعل اصلی باشد. فعل به انتها می‌رود.',
  // I think it is a pity that you are leaving already.
  wmg45xx: 'به نظرم حیف است که همین حالا می‌روی.',
  // It is important that we are on time.
  t3c5mjw: 'مهم است که سر وقت برسیم.',
  // With adjectives and some verbs **es** points ahead to the clause that follows (**Ich finde es schade, dass …**
  u6bw75m:
    'با صفت‌ها و بعضی فعل‌ها، **es** به جملهٔ بعدی اشاره می‌کند (**Ich finde es schade, dass …**). اگر جملهٔ **dass** اول بیاید، **es** حذف می‌شود: **Dass du schon gehst, finde ich schade.** در جمله‌ای مثل **Es ist wichtig, dass …** این es نهاد جانشین است.',
  // with es
  z8c53nd: 'با es',
  // Verbs with a preposition: darauf, darüber …
  zk5vjdf: 'فعل‌ها با حرف اضافه: darauf، darüber …',
  // If the verb takes a fixed preposition, the signpost is **da(r)- + preposition**: **Ich warte darauf, dass du k
  u9ftv2x:
    'اگر فعل حرف اضافهٔ ثابتی بگیرد، نشانه **da(r)- + حرف اضافه** است: **Ich warte darauf, dass du kommst.** همان حرف اضافه‌ای را به کار ببرید که در **warten auf** یا **sich ärgern über** هست.',
  // If the subject of both parts is the **same person**, use **zu + infinitive**. If the subjects are **different*
  ypkpir5:
    'اگر نهاد هر دو بخش **یک شخص** باشد، از **zu + مصدر** استفاده کنید. اگر نهادها **متفاوت** باشند، به جملهٔ **dass** نیاز دارید.',
  // werden + participle describes a process (Die Tür wird geschlossen); sein + participle describes the result (Di
  ckb14ao:
    'werden + اسم مفعول یک فرایند را توصیف می‌کند (Die Tür wird geschlossen)؛ sein + اسم مفعول نتیجه را توصیف می‌کند (Die Tür ist geschlossen). فاعل، اگر ذکر شود، با von (شخص) یا durch (علت یا وسیله) آورده می‌شود.',
  // The normal passive (**Vorgangspassiv**) is formed with **werden** and shows an action in progress. The **Zusta
  '6ftnk5h':
    'مجهول عادی (**Vorgangspassiv**) با **werden** ساخته می‌شود و عملی را در حال انجام نشان می‌دهد. **Zustandspassiv** (مجهول حالت) با **sein** ساخته می‌شود و **حالتی** را نشان می‌دهد که **در نتیجهٔ** عمل پدید آمده است: **Die Tür ist geschlossen** یعنی دیگر لازم نیست کسی در را ببندد.',
  // werden + participle: the process
  dav04ky: 'werden + اسم مفعول: فرایند',
  // sein + participle: the result
  gek2uq3: 'sein + اسم مفعول: نتیجه',
  // Vorgangspassiv and Zustandspassiv in three tenses.
  f0om2tb: 'Vorgangspassiv و Zustandspassiv در سه زمان.',
  // Only verbs that describe an action with a **result** form a state passive: öffnen, schließen, reparieren, buch
  wdb9m19:
    'فقط فعل‌هایی که عملی با **نتیجه** را توصیف می‌کنند مجهول حالت می‌سازند: öffnen، schließen، reparieren، buchen، ausverkaufen، verschieben. فعلی که فقط فعالیتی مداوم را توصیف می‌کند چنین نمی‌کند.',
  // Naming the doer: von or durch
  a68j9xp: 'ذکر فاعل: von یا durch',
  // Normally the doer is not mentioned. If it is: **von + dative** names a **person or institution** (the real age
  saz7edl:
    'معمولاً فاعل ذکر نمی‌شود. اگر ذکر شود: **von + داتیو** یک **شخص یا نهاد** (فاعل واقعی) را نام می‌برد، **durch + مفعولی** یک **علت یا وسیله** را.',
  // The contract was signed by the boss.
  aqv2kwz: 'قرارداد را رئیس امضا کرد.',
  // The roof was damaged by the storm. Now it is damaged.
  w1drgii: 'سقف را طوفان خراب کرد. اکنون خراب است.',
  // Timing with clauses
  dwnidft: 'زمان با جمله‌های پیرو',
  // solange (as long as), sobald (as soon as), ehe (before), seitdem (since then), sooft (whenever) and bis (until
  o8khfgb:
    'solange (تا وقتی که)، sobald (به محض اینکه)، ehe (پیش از اینکه)، seitdem (از آن زمان که)، sooft (هر بار که) و bis (تا) جملهٔ پیرو شروع می‌کنند: فعل به انتها می‌رود. اگر این جمله اول بیاید، جملهٔ اصلی با فعل ادامه می‌یابد.',
  // The connectors
  e3srfcy: 'حروف ربط',
  // All of them are **subordinating conjunctions**: the finite verb goes to the **end** of their clause. If the te
  ljpf8im:
    'همهٔ آن‌ها **حروف ربط پیوندی (subordinating conjunctions)** هستند: فعل صرف‌شده به **انتهای** جملهٔ آن‌ها می‌رود. اگر جملهٔ زمانی جلو بیاید، جایگاه ۱ را اشغال می‌کند و بنابراین جملهٔ اصلی با فعلش شروع می‌شود.',
  // verb of the main clause next
  v5ixslw: 'بعد فعل جملهٔ اصلی می‌آید',
  // **seitdem** can also be an **adverb**. Then it only fills position 1 and the verb stays in position 2: **Das G
  xi4x6yx:
    '**seitdem** می‌تواند **قید** هم باشد. آن‌وقت فقط جایگاه ۱ را پر می‌کند و فعل در جایگاه ۲ می‌ماند: **Das Gesetz gilt seit 1985. Seitdem haben sich viele Dinge geändert.** فقط حرف ربط یک‌کلمه نوشته می‌شود: **solange**. در **Ich bin so lange gelaufen, bis meine Beine schmerzten** قید **so lange** دو کلمه است.',
  // Formal German often says an action with a fixed noun + verb phrase (eine Entscheidung treffen) instead of one
  m8epqjc:
    'آلمانی رسمی اغلب عملی را با یک عبارت ثابت اسم + فعل بیان می‌کند (eine Entscheidung treffen) به‌جای یک فعل (entscheiden). معنا در اسم است و فعل فقط همراهی است که باید با اسم یاد بگیرید.',
  // What they are
  qj605o2: 'چه هستند؟',
  // In a **Nomen-Verb-Verbindung** (also called *Funktionsverbgefüge*) the verb has lost most of its own meaning a
  dagg8gc:
    'در **Nomen-Verb-Verbindung** (که *Funktionsverbgefüge* هم نامیده می‌شود) فعل بیشتر معنای خودش را از دست داده و فقط نقش فعل ربطی دارد: **in Kraft treten** هیچ ربطی به «قدم گذاشتن» ندارد. معنا در اسم است، پس باید **کل عبارت** را با حرف اضافه و حرف تعریفش یاد بگیرید.',
  // We will make a decision tomorrow.
  ev71pm8: 'فردا تصمیم می‌گیریم.',
  // This offer is out of the question for me.
  e8cru31: 'این پیشنهاد برای من قابل‌قبول نیست.',
  // The club provides rooms.
  ec0udpi: 'باشگاه اتاق‌ها را فراهم می‌کند.',
  // Phrases to know
  ff7nobu: 'عبارت‌های مهم',
  // Common noun-verb phrases and a plain alternative.
  w5ed233: 'عبارت‌های اسم + فعل پرکاربرد و یک جایگزین ساده.',
  // Not every phrase has a one-word alternative. Some have none at all.
  '3oxgq68': 'هر عبارتی جایگزین تک‌کلمه‌ای ندارد. بعضی اصلاً ندارند.',
  // How they behave
  '4uqxhwx': 'رفتار آن‌ها',
  // wer, wen, wem and wessen start a clause about people in general (“whoever”). Their case comes from the verb in
  ul1y459:
    'wer، wen، wem و wessen جمله‌ای دربارهٔ افراد به‌طور کلی شروع می‌کنند («هرکس که»). حالت آن‌ها از فعلِ داخل همان جمله می‌آید؛ جملهٔ اصلی اغلب با der، den یا dem ادامه می‌یابد. فعل جملهٔ wer به انتها می‌رود.',
  // Clauses without a noun to refer to
  o2f9st1: 'جمله‌هایی بدون اسمِ مرجع',
  // An ordinary relative clause belongs to a noun (**der Mann, der …**). A **wer**-clause has no noun: it talks ab
  wb23opr:
    'جملهٔ موصولی معمولی به یک اسم تعلق دارد (**der Mann, der …**). جملهٔ **wer** اسمی ندارد: دربارهٔ **هر کسی که** یا **همهٔ کسانی که** صحبت می‌کند. برای قانون‌ها، توصیه‌ها، اطلاعیه‌ها و ضرب‌المثل‌ها به کار می‌رود.',
  // Whoever comes late has to wait outside.
  oqv7rtf: 'هرکس دیر بیاید باید بیرون منتظر بماند.',
  // Anyone looking for a flat needs patience.
  e1f6ccm: 'هرکس دنبال آپارتمان است صبر لازم دارد.',
  // Whoever finds the rent too high looks for a cooperative.
  '8p4x6sg': 'هرکس اجاره را زیاد می‌داند دنبال تعاونی مسکن می‌گردد.',
  // The case
  '6wt4m1b': 'حالت دستوری',
  // wer-clauses by case; the second column often continues the main clause.
  mj5zpoz: 'جمله‌های wer بر اساس حالت؛ ستون دوم اغلب جملهٔ اصلی را ادامه می‌دهد.',
  // Two verbs decide two cases. The case of **wer / wen / wem** comes from the verb **inside the wer-clause** (stö
  zunpmzi:
    'دو فعل دو حالت را تعیین می‌کنند. حالتِ **wer / wen / wem** از فعل **داخل جملهٔ wer** می‌آید (stören + مفعولی → wen) و حالتِ **der / den / dem** از فعل **جملهٔ اصلی** (bitten + مفعولی → den). اگر هر دو حالت یکی باشند، **der** اغلب حذف می‌شود: **Wer rastet, der rostet** یا **Wer rastet, rostet.** اگر متفاوت باشند، آن را نگه دارید: **Wen die Nachbarn stören, dem rate ich zu reden.**',
  // with a noun
  inwgazd: 'با اسم',
  // For things use **was**: **Alles, was du brauchst, ist hier.** and **Was glänzt, ist nicht immer Gold.**
  y5tc6ku:
    'برای چیزها از **was** استفاده کنید: **Alles, was du brauchst, ist hier.** و **Was glänzt, ist nicht immer Gold.**',
  // falls, sofern and clauses without wenn
  jvpmzyg: 'falls، sofern و جمله‌های بدون wenn',
  // falls (in case) and sofern (provided that) are alternatives to wenn. You can also drop wenn and put the verb f
  de3in2m:
    'falls (در صورتی که) و sofern (مشروط بر اینکه) جایگزین wenn هستند. می‌توانید wenn را حذف کنید و فعل را اول بیاورید (Hätte ich mehr Zeit, würde ich reisen). Andernfalls (در غیر این صورت) جملهٔ اصلی شروع می‌کند و bei + داتیو شرط را به‌صورت اسم می‌رساند.',
  // Three kinds of conditions
  ppqutnv: 'سه نوع شرط',
  // Real and unreal conditions.
  '72fu84g': 'شرط‌های واقعی و غیرواقعی.',
  // Conjunctions for a condition.
  g2wt5nk: 'حروف ربط شرط.',
  // All three send the verb to the end. falls and sofern cannot mean “whenever”.
  cuh3r7s: 'هر سه فعل را به انتها می‌فرستند. falls و sofern نمی‌توانند معنی «هر وقت» بدهند.',
  // You can drop **wenn** and put the verb at the start. This is common with Konjunktiv II (**Hätte ich … / Wäre e
  n98mp9m:
    'می‌توانید **wenn** را حذف کنید و فعل را اول جمله بگذارید. این در Konjunktiv II (**Hätte ich … / Wäre er …**) و با **sollte** در متون رسمی رایج است. جملهٔ اصلی آن‌وقت اغلب با **dann** یا با فعل ادامه می‌یابد.',
  // If I had more time I would travel more often.
  dtp3xbr: 'اگر وقت بیشتری داشتم بیشتر سفر می‌کردم.',
  // If the rent were lower we would stay.
  zhb4t0q: 'اگر اجاره کمتر بود می‌ماندیم.',
  // Should you have questions, call us.
  '1nfz2pm': 'اگر سؤالی داشتید، با ما تماس بگیرید.',
  // If you come early we can still go for a meal.
  n18fig8: 'اگر زود بیایی هنوز می‌توانیم برای غذا برویم.',
  // **andernfalls** and **ansonsten** (otherwise) stand in a new sentence and take position 1: the verb follows. W
  aqewcgw:
    '**andernfalls** و **ansonsten** (در غیر این صورت) در جملهٔ جدید می‌آیند و جایگاه ۱ را می‌گیرند: فعل بعد از آن‌ها می‌آید. با اسم می‌توانید همین را با **bei + داتیو** بگویید: **bei Regen**، **bei Verspätung**.',
  // Pay on time. Otherwise you have to pay a fee.
  ssahang: 'به‌موقع پرداخت کنید. در غیر این صورت باید جریمه بدهید.',
  // If it rains, the party is cancelled.
  zpfczee: 'اگر باران ببارد، مهمانی لغو می‌شود.',
  // Reference words that link sentences
  '765zw8z': 'واژه‌های ارجاعی که جمله‌ها را به هم وصل می‌کنند',
  // da(r)- + preposition (dadurch, damit, dafür, darüber, dabei) points back to something just mentioned. It must
  i0sojoo:
    'da(r)- + حرف اضافه (dadurch, damit, dafür, darüber, dabei) به چیزی که همین الان گفته شد برمی‌گردد. باید با حرف اضافهٔ فعل بخواند: sich ärgern über → darüber. برای وصل کردن جمله‌ها بدون تکرار واژه‌ها از آن استفاده کنید.',
  // A text hangs together because its sentences refer to each other. One way is a **pronominal adverb**: **da(r)-*
  '2961y4m':
    'متن به این دلیل منسجم است که جمله‌هایش به هم ارجاع می‌دهند. یک راه **قید ضمیری (pronominal adverb)** است: **da(r)-** به‌علاوهٔ یک حرف اضافه. جای **حرف اضافه + چیزی (نه شخص)** را می‌گیرد که همین الان گفته‌اید.',
  // The boss praised me. I was very happy about that.
  '5rif6cg': 'رئیس از من تعریف کرد. از آن خیلی خوشحال شدم.',
  // The battery is empty. Because of that the device switches off.
  pqg6c4m: 'باتری خالی است. به همین دلیل دستگاه خاموش می‌شود.',
  // She started a podcast. With it she reaches many people.
  mwe9fif: 'او یک پادکست راه انداخت. با آن به افراد زیادی می‌رسد.',
  // The most useful words
  sfuswj8: 'کاربردی‌ترین واژه‌ها',
  // Reference words and what they mean.
  '1z6s36e': 'واژه‌های ارجاعی و معنای آن‌ها.',
  // The **r** appears before a vowel: **da + auf = darauf**, **da + über = darüber**, but **da + mit = damit**.
  ywjoo8c:
    '**r** پیش از مصوت ظاهر می‌شود: **da + auf = darauf**، **da + über = darüber**، اما **da + mit = damit**.',
  // Match the preposition of the verb
  bs18nx0: 'با حرف اضافهٔ فعل هماهنگ کنید',
  // Take the preposition your verb needs: **sich ärgern über** → **darüber**, **denken an** → **daran**, **Wert le
  mg4q1sj:
    'همان حرف اضافه‌ای را بگیرید که فعلتان می‌خواهد: **sich ärgern über** → **darüber**، **denken an** → **daran**، **Wert legen auf** → **darauf**. برای **افراد** از حرف اضافه + ضمیر استفاده کنید: **Sie denkt an ihn** (نه «daran»). **damit** حرف ربط هدف هم هست و فعل در انتها می‌آید: **Ich spare, damit ich reisen kann.**',
  // Different ways to avoid repeating a word.
  nz2ih9w: 'راه‌های مختلف برای پرهیز از تکرار یک واژه.',
  // Instead of werden + participle German often uses sich lassen + infinitive, sein + zu + infinitive, an adjectiv
  tlufnv9:
    'به‌جای werden + اسم مفعول، آلمانی اغلب از sich lassen + مصدر، sein + zu + مصدر، صفتی با پسوند -bar یا man استفاده می‌کند. این‌ها معمولاً یعنی «می‌شود انجام داد» یا «باید انجام شود». مجهول بدون نهاد (Hier wird gearbeitet) جایی مناسب است که فاعل مهم نیست.',
  // The alternatives at a glance
  a5qhkr4: 'جایگزین‌ها در یک نگاه',
  // Ways to say something passive.
  a5rxju6: 'راه‌های بیان معنای مجهول.',
  // How each one works
  mp4jsrp: 'هرکدام چگونه کار می‌کند',
  // The passive without a subject
  v8m7m59: 'مجهول بدون نهاد',
  // A verb without an accusative object can also be made passive. There is **no subject**; **es** only appears as
  '966cq61':
    'فعلی که مفعول مستقیم (مفعولی) ندارد هم می‌تواند مجهول شود. **نهاد وجود ندارد**؛ **es** فقط وقتی در جایگاه ۱ ظاهر می‌شود که چیز دیگری آنجا نباشد و نقش جانشین دارد.',
  // People work here. / Work is going on here.
  mqdrk8r: 'اینجا مردم کار می‌کنند. / اینجا کار در جریان است.',
  // There was a lot of dancing. · Yesterday there was a lot of dancing.
  ujsd8w3: 'خیلی رقصیده شد. · دیروز خیلی رقصیده شد.',
  // Smoking is not allowed here.
  dzt6hma: 'سیگار کشیدن اینجا ممنوع است.',
  // Even if, even though, although … but …
  culxsd1: 'حتی اگر، با اینکه، هرچند … اما …',
  // auch wenn and selbst wenn start a subordinate clause (verb at the end): auch wenn for a fact or a possibility,
  on4ifdk:
    'auch wenn و selbst wenn جملهٔ پیرو شروع می‌کنند (فعل در انتها): auch wenn برای یک واقعیت یا امکان، selbst wenn برای حالتی بعید. zwar … aber / jedoch نکته‌ای را می‌پذیرد. dennoch و allerdings قید هستند: فعل مستقیم بعد از آن‌ها می‌آید.',
  // Giving way, and carrying on
  bop4ifz: 'پذیرفتن و ادامه دادن',
  // A **concession** says: something would usually stop you, but it does not. The expected result does not happen
  sg3hxph:
    '**Konzession** (تقابل ناشی از پذیرش) می‌گوید: چیزی معمولاً جلوی شما را می‌گیرد، اما نمی‌گیرد. نتیجهٔ مورد انتظار رخ نمی‌دهد (**Auch wenn es regnet, gehen wir spazieren.**). آلمانی هم جمله‌هایی با فعل در انتها دارد و هم قیدهایی که فعل را در جایگاه ۲ نگه می‌دارند.',
  // Concessive expressions in this lesson.
  i5sqly6: 'عبارت‌های Konzession در این درس.',
  // After **selbst wenn** you often meet **Konjunktiv II** (hätte, wäre, käme, würde + infinitive). You can intens
  '56gmohq':
    'بعد از **selbst wenn** اغلب **Konjunktiv II** می‌بینید (hätte, wäre, käme, würde + مصدر). می‌توانید با **noch so** تقابل را تقویت کنید: **Auch wenn sie noch so müde war, …** از **trotzdem** به‌عنوان حرف ربط با فعل در انتها استفاده نکنید؛ قید است.',
  // zwar … aber and dennoch
  '1906a4h': 'zwar … aber و dennoch',
  // **zwar** admits a point in the first part, **aber** or **jedoch** introduces the counter-argument. **aber** st
  pjz48lb:
    '**zwar** در بخش اول نکته‌ای را می‌پذیرد و **aber** یا **jedoch** استدلال مقابل را وارد می‌کند. **aber** در جایگاه ۰ است و ترتیب کلمات را تغییر نمی‌دهد؛ **jedoch** و **dennoch** جایگاه ۱ را می‌گیرند یا بعد از فعل می‌آیند و فعل در جایگاه ۲ می‌ماند.',
  // He is young, it is true, but very experienced.
  nxlle7x: 'او جوان است، درست است، اما بسیار باتجربه.',
  // The room is small, but very bright.
  r5ixizr: 'اتاق کوچک است، اما بسیار روشن.',
  // She was ill. Nevertheless she went to work.
  '0uz0dfe': 'او بیمار بود. با این حال سر کار رفت.',
  // On the one hand … on the other hand …
  xnfbzlx: 'از یک طرف … از طرف دیگر …',
  // To contrast two facts, während (whereas) starts a subordinate clause. dagegen, hingegen and jedoch are adverbs
  q1eur7p:
    'برای مقابلهٔ دو واقعیت، während (در حالی که) جملهٔ پیرو شروع می‌کند. dagegen، hingegen و jedoch قید هستند: جایگاه ۱ را می‌گیرند یا بعد از نهاد می‌آیند و فعل در جایگاه ۲ می‌ماند. aber و doch در جایگاه ۰ هستند.',
  // A **contrast** compares two things that are different: it is not a concession (where one thing was expected to
  x11ug8p:
    '**تقابل (Gegensatz)** دو چیز متفاوت را مقایسه می‌کند: Konzession نیست (که در آن انتظار می‌رفت یکی جلوی دیگری را بگیرد). به دو گزارهٔ قابل‌مقایسه نیاز دارد: **Der Norden ist reich, der Süden hat Probleme.**',
  // Prices rise. Wages, by contrast, stay the same.
  b25j1v5: 'قیمت‌ها بالا می‌روند. در مقابل، دستمزدها ثابت می‌مانند.',
  // Dogs can swim well, cats on the other hand avoid water.
  ksz4nnt: 'سگ‌ها خوب شنا می‌کنند، اما گربه‌ها از آب دوری می‌کنند.',
  // The words
  '0lpytor': 'واژه‌ها',
  // Words for a contrast.
  '4c67vg7': 'واژه‌هایی برای تقابل.',
  // **Warning:** **während** also means **“while”** (at the same time). Only the context shows which: **Während ic
  ucyorte:
    '**هشدار:** **während** معنی **«در حین»** (هم‌زمانی) هم دارد. فقط بافت نشان می‌دهد کدام است: **Während ich zu Fuß gehe, fährt mein Sohn mit dem Auto** تقابل است.',
  // Where do dagegen and hingegen go?
  pyfhfa6: 'dagegen و hingegen کجا می‌آیند؟',
  // They can open the sentence (**Hingegen hat der Süden Probleme.**) or come **after the subject or the verb**: *
  vatgcnv:
    'می‌توانند جمله را شروع کنند (**Hingegen hat der Süden Probleme.**) یا **بعد از نهاد یا فعل** بیایند: **Der Süden hat hingegen Probleme. / Der Süden hingegen hat Probleme.** فعل صرف‌شده همیشه در جایگاه ۲ است.',
  // Verbs and adjectives as nouns
  vitwb7x: 'فعل‌ها و صفت‌ها به‌صورت اسم',
  // Formal texts turn verbs and adjectives into nouns: -ung (entscheiden → die Entscheidung), no suffix (steigen →
  zc2tvvp:
    'متون رسمی فعل‌ها و صفت‌ها را به اسم تبدیل می‌کنند: -ung (entscheiden → die Entscheidung)، بدون پسوند (steigen → der Anstieg)، مصدر (lesen → das Lesen)، -keit / -heit (möglich → die Möglichkeit). فاعل به حالت اضافی (Genitiv) یا عبارت با von تبدیل می‌شود: die Entscheidung des Chefs.',
  // What and why
  eomse64: 'چه و چرا',
  // In **Nominalstil** (nominal style) the information sits in nouns instead of verbs. This makes texts shorter an
  kfwgclo:
    'در **Nominalstil** (سبک اسمی) اطلاعات به‌جای فعل در اسم‌ها قرار می‌گیرد. این کار متن را کوتاه‌تر و رسمی‌تر می‌کند: اخبار، نامه‌های اداری، نوشته‌های علمی. برای خواندن و نوشتن این متون به آن نیاز دارید.',
  // Prices rise. → the rise in prices
  a2is5er: 'قیمت‌ها بالا می‌روند. → افزایش قیمت‌ها',
  // someone decides → the decision
  ldkwh44: 'کسی تصمیم می‌گیرد → تصمیم',
  // How to build the noun
  fy3jns5: 'اسم را چگونه بسازیم',
  // Nouns in **-ung**, **-keit** and **-heit** are always **feminine**. For the others learn the article with the
  y0qnkdh:
    'اسم‌های دارای **-ung**، **-keit** و **-heit** همیشه **مؤنث** هستند. برای بقیه حرف تعریف را همراه واژه یاد بگیرید.',
  // From clause to noun phrase
  kxzdtfb: 'از جمله به گروه اسمی',
  // The **subject** and the **object** of the verb become **genitive attributes** (or von + dative). Conjunctions
  d4dorj6:
    '**فاعل** و **مفعول** فعل به **مضاف‌الیه در حالت اضافی (Genitiv)** (یا von + داتیو) تبدیل می‌شوند. حروف ربط به **حرف اضافه** و فعل به اسم تبدیل می‌شود.',
  // Same meaning as a clause and as a noun phrase.
  rj7sj4l: 'همان معنا به‌صورت جمله و به‌صورت گروه اسمی.',
};

export default Gb21;
