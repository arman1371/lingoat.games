import type { Dict } from './translate';

/** Persian text of the A2-1 grammar lessons, keyed by hashText(English); the comments show the English. */
const A21_GRAMMAR_FA: Dict = {
  // weil, wenn, dass: verb at the end
  fktg8wm: 'weil, wenn, dass: فعل در انتها',
  // Sentences inside sentences
  i2eoqhe: 'جمله‌ها درون جمله‌ها',
  // After weil, wenn, dass and ob the conjugated verb moves to the end of the clause: Ich bleibe zu Hause, weil ic
  ybq2n41:
    'بعد از weil, wenn, dass و ob فعل صرف‌شده به انتهای جمله می‌رود: Ich bleibe zu Hause, weil ich krank bin. اگر جمله اول بیاید، جملهٔ اصلی با فعلش شروع می‌شود.',
  // A **main clause** can stand alone (Ich bleibe zu Hause). A **subordinate clause** (Nebensatz) cannot: it depen
  '7f707bp':
    '**جملهٔ اصلی** می‌تواند تنها بایستد (Ich bleibe zu Hause). **جملهٔ پیرو** (Nebensatz) نمی‌تواند: به جملهٔ اصلی وابسته است و با یک **حرف ربط وابسته** مثل **weil**, **wenn**, **dass** یا **ob** شروع می‌شود. در جملهٔ پیرو **فعل صرف‌شده به انتهای جمله می‌رود**.',
  // Common subordinating conjunctions.
  '4on2d8n': 'حرف‌های ربط وابستهٔ رایج.',
  // if / whenever
  '130fpfz': 'اگر / هر وقت',
  // that
  jujfxcx: 'که',
  // whether, if (yes/no)
  gm2uyvl: 'آیا (بله/خیر)',
  // There is always a **comma** between the main clause and the subordinate clause.
  '8wi5km8': 'بین جملهٔ اصلی و جملهٔ پیرو همیشه **ویرگول** هست.',
  // Where the verbs go
  kgd9j0l: 'فعل‌ها کجا می‌روند',
  // Only the **conjugated verb** moves to the end. Everything else keeps its place. If the clause has more than on
  bcofq90:
    'فقط **فعل صرف‌شده** به انتها می‌رود. بقیه سر جایشان می‌مانند. اگر جمله بیش از یک فعل دارد، فعل صرف‌شده **آخر** می‌آید. فعل جداشدنی در جملهٔ پیرو **جدا نمی‌شود**.',
  // I learn German because I live in Berlin.
  '0ftqhts': 'من آلمانی یاد می‌گیرم چون در برلین زندگی می‌کنم.',
  // I stay at home because I have to work. (modal verb last)
  r0cx2u3: 'من در خانه می‌مانم چون باید کار کنم. (فعل وجهی آخر)',
  // He is tired because he gets up early. (auf|stehen stays together)
  lv4ab5q: 'او خسته است چون زود بیدار می‌شود. (auf|stehen یک‌تکه می‌ماند)',
  // She is angry because I forgot it. (Perfekt: participle, then haben)
  idico1x: 'او عصبانی است چون من فراموش کردم. (Perfekt: اسم مفعول، بعد haben)',
  // Subordinate clause first
  zi7mahg: 'جملهٔ پیرو اول',
  // You can start the sentence with the subordinate clause. The whole clause then fills **position 1**, so the mai
  '6bxvqab':
    'می‌توانید جمله را با جملهٔ پیرو شروع کنید. در این صورت کل جملهٔ پیرو **جایگاه ۱** را پر می‌کند و جملهٔ اصلی با **فعل در جایگاه ۲** ادامه می‌یابد: فعل – ویرگول – فعل.',
  // Main clause first
  dzsk4y8: 'جملهٔ اصلی اول',
  // Ich + verb …
  z9tf4uf: 'Ich + فعل …',
  // … , verb + ich …
  '6f5ccg2': '… , فعل + ich …',
  // weil or denn?
  se1dh06: 'weil یا denn؟',
  // Both give a reason. **denn** joins two main clauses and the verb stays in position 2; **weil** starts a subord
  pdqehts:
    'هر دو دلیل می‌آورند. **denn** دو جملهٔ اصلی را وصل می‌کند و فعل در جایگاه ۲ می‌ماند؛ **weil** جملهٔ پیرو شروع می‌کند و فعل به انتها می‌رود.',
  // wenn: if and whenever
  yi24g9b: 'wenn: اگر و هر وقت',
  // **wenn** names a condition (**if**) or something that happens again and again (**whenever**). It is used for t
  qxitp97:
    '**wenn** شرط (**اگر**) یا چیزی که بارها تکرار می‌شود (**هر وقت**) را می‌گوید. برای حال و آینده به کار می‌رود. برای یک رویداد در گذشته از **als** استفاده کنید (درس جمله‌های زمانی را ببینید).',
  // If it is cold / When it is cold, I wear a jacket.
  '1v7s8ub': 'وقتی / اگر هوا سرد باشد، ژاکت می‌پوشم.',
  // If you have time, you can call me.
  lzdb6yo: 'اگر وقت داری، می‌توانی به من زنگ بزنی.',
  // Quick check
  b9m614v: 'بررسی سریع',
  // Count the verbs: in a weil/wenn/dass clause the conjugated verb is the last word, and after a clause at the st
  cewbabv:
    'فعل‌ها را بشمارید: در جملهٔ weil/wenn/dass فعل صرف‌شده آخرین واژه است و بعد از جمله‌ای که اول آمده واژهٔ بعدی فعل است.',
  // deshalb, trotzdem, dann: verb right after
  p4ll6l9: 'deshalb, trotzdem, dann: فعل بلافاصله بعد',
  // Linking words that behave like any other first word
  edskris: 'واژه‌های پیوندی که مثل هر واژهٔ اول جمله رفتار می‌کنند',
  // deshalb, trotzdem, dann, danach and zuerst fill position 1, so the verb follows immediately and the subject co
  jj03hml:
    'deshalb, trotzdem, dann, danach و zuerst جایگاه ۱ را پر می‌کنند، پس فعل بلافاصله می‌آید و فاعل بعد از آن: Es regnet, deshalb bleibe ich zu Hause.',
  // What they do
  l8oe6iv: 'چه می‌کنند',
  // These words connect a sentence with the **previous** sentence. They are adverbs, not conjunctions: they take a
  f6x516k:
    'این واژه‌ها جمله را به جملهٔ **قبلی** وصل می‌کنند. آنها قیدند نه حرف ربط: مثل «heute» یا «morgen» **جایی در جمله** می‌گیرند. برای همین فعل را به انتها **نمی‌فرستند**.',
  // Linking adverbs.
  ebjo14g: 'قیدهای پیوندی.',
  // Word
  '5ijn0ip': 'واژه',
  // therefore, that is why (result)
  '30iik0h': 'برای همین (نتیجه)',
  // nevertheless (contrast)
  '3f42g7w': 'با این حال (تضاد)',
  // first, then (order)
  m05gpkp: 'اول، بعد (ترتیب)',
  // after that
  w7w10bi: 'بعد از آن',
  // The word order
  o0213b0: 'ترتیب واژه‌ها',
  // When the word is in **position 1**, the **verb is in position 2** and the **subject follows the verb**: deshal
  oh8np84:
    'وقتی واژه در **جایگاه ۱** باشد، **فعل در جایگاه ۲** است و **فاعل بعد از فعل** می‌آید: deshalb **gehe ich** – نه «deshalb ich gehe». این واژه می‌تواند دیرتر در جمله هم بیاید: Ich gehe **deshalb** ins Bett.',
  // I am hungry. That is why I am eating.
  dfcu6fl: 'من گرسنه‌ام. برای همین غذا می‌خورم.',
  // He is ill. Even so he works.
  cmhb9jr: 'او بیمار است. با این حال کار می‌کند.',
  // I work anyway. (in the middle of the clause)
  '77vjpho': 'من به هر حال کار می‌کنم. (وسط جمله)',
  // deshalb or weil?
  ekp3hia: 'deshalb یا weil؟',
  // The two sentences say the same thing from different directions. **weil** gives the **reason**, **deshalb** giv
  '0nmk8zs':
    'دو جمله یک چیز را از دو سو می‌گویند. **weil** **دلیل** را می‌دهد، **deshalb** **نتیجه** را.',
  // weil (reason, verb at the end)
  '5q2lfeu': 'weil (دلیل، فعل در انتها)',
  // Why do you stay at home?
  kj3414u: 'چرا در خانه می‌مانی؟',
  // deshalb (result, verb next)
  '9htzgkl': 'deshalb (نتیجه، فعل بعد)',
  // What follows from it?
  svgckfu: 'چه نتیجه‌ای از آن می‌شود؟',
  // Reflexive verbs
  '0l5zf1z': 'فعل‌های بازتابی',
  // Ich freue mich · Ich wasche mir die Hände
  h2hspig: 'Ich freue mich · Ich wasche mir die Hände',
  // A reflexive verb has a pronoun that refers back to the subject: mich, dich, sich, uns, euch, sich. If the sent
  k1ho211:
    'فعل بازتابی ضمیری دارد که به فاعل برمی‌گردد: mich, dich, sich, uns, euch, sich. اگر جمله از قبل مفعول Akkusativ دارد، ضمیر Dativ می‌شود: mir, dir.',
  // With a **reflexive verb** the action goes back to the subject: Ich freue **mich**. The little word **mich** is
  qn9kp2a:
    'با **فعل بازتابی** کار به فاعل برمی‌گردد: Ich freue **mich**. واژهٔ کوچک **mich** **ضمیر بازتابی** است. بعضی فعل‌ها همیشه بازتابی‌اند (sich freuen, sich bewerben, sich beeilen)، بعضی می‌توانند بازتابی باشند یا نه (waschen: Ich wasche das Auto. / Ich wasche mich).',
  // sich freuen (accusative reflexive pronoun).
  rhs4e3g: 'sich freuen (ضمیر بازتابی مفعولی).',
  // The pronoun changes with the person, but for **er, sie, es, wir, sie** it is easy: **sich** for the third pers
  f7ugtj4:
    'ضمیر با شخص تغییر می‌کند، ولی برای **er, sie, es, wir, sie** آسان است: برای سوم‌شخص **sich** و برای «wir» **uns**.',
  // Where the pronoun goes
  '18rbvhk': 'ضمیر کجا می‌آید',
  // The reflexive pronoun stands **right after the conjugated verb** in a main clause and, in a subordinate clause
  '4pw1se5':
    'ضمیر بازتابی در جملهٔ اصلی **درست بعد از فعل صرف‌شده** می‌آید و در جملهٔ پیرو معمولاً **درست بعد از فاعل یا حرف ربط**. در Perfekt نزدیک فعل کمکی می‌ماند.',
  // I am looking forward to the weekend.
  tf9w7io: 'من مشتاق آخر هفته هستم.',
  // We meet at eight today.
  mw4i1sf: 'ما امروز ساعت هشت همدیگر را می‌بینیم.',
  // I hurried. (Perfekt: haben + participle, mich after haben)
  wsdcw9f: 'من عجله کردم. (Perfekt: haben + اسم مفعول، mich بعد از haben)',
  // I know that he is applying. (sich before the verb at the end)
  '7va85nm': 'می‌دانم که او درخواست می‌دهد. (sich پیش از فعل در انتها)',
  // Accusative or dative pronoun?
  hxrc908: 'ضمیر مفعولی یا Dativ؟',
  // Normally the reflexive pronoun is **accusative** (mich, dich). If the verb already has an **accusative object*
  jcpta3b:
    'معمولاً ضمیر بازتابی **مفعولی** است (mich, dich). اگر فعل از قبل یک **مفعول مفعولی** داشته باشد – مثلاً یک عضو بدن – ضمیر **Dativ** می‌شود (mir, dir): شخص «گیرنده» است.',
  // Reflexive pronouns.
  ngwqtzc: 'ضمیرهای بازتابی.',
  // sich die Hände waschen (dative reflexive pronoun).
  '876hs4e': 'sich die Hände waschen (ضمیر بازتابی Dativ).',
  // no other object
  '9wm23aa': 'بدون مفعول دیگر',
  // another accusative object
  '4j57ahu': 'مفعول مفعولی دیگر',
  // With a preposition
  lcd9ege: 'با حرف اضافه',
  // Many reflexive verbs need a **fixed preposition** and case. Learn the verb together with its preposition.
  hlx2wea:
    'بسیاری از فعل‌های بازتابی **حرف اضافه و حالت ثابتی** لازم دارند. فعل را همراه حرف اضافه‌اش یاد بگیرید.',
  // Reflexive verbs with prepositions (all accusative).
  sof703n: 'فعل‌های بازتابی با حرف اضافه (همه مفعولی).',
  // man, jemand, einer, welche
  '9f2fi4s': 'man, jemand, einer, welche',
  // Words for “people”, “somebody” and “one of them”
  '8o042dp': 'واژه‌هایی برای «آدم‌ها»، «کسی» و «یکی از آنها»',
  // man (one, you) takes the er/sie/es form. jemand / niemand are people, etwas / nichts / alles are things. To re
  l9010lg:
    'man (آدم، شما) شکل er/sie/es فعل را می‌گیرد. jemand / niemand برای افراد و etwas / nichts / alles برای چیزهایند. برای جایگزین کردن اسم از einen, eine, eins, keinen … و برای جمع از welche استفاده کنید.',
  // man: people in general
  xetn00s: 'man: آدم‌ها به‌طور کلی',
  // **man** means “people in general”, “one” or “you” (not you personally). It is always followed by the **er/sie/
  ss6699w:
    '**man** یعنی «آدم‌ها به‌طور کلی»، «آدم» یا «شما» (نه شخص خاص). همیشه بعدش **شکل er/sie/es فعل** می‌آید: man kann, man darf, man muss. فقط در نقش فاعل وجود دارد. در مفعولی و Dativ **einen** و **einem** جایش را می‌گیرند.',
  // You can hand in the application here.
  '81n97cv': 'می‌توانید درخواست را اینجا تحویل دهید.',
  // In Germany people often eat bread in the evening.
  '6s9cvu2': 'در آلمان آدم‌ها اغلب شب‌ها نان می‌خورند.',
  // Rain makes you tired. (einen = accusative of man)
  '5nt0g3u': 'باران آدم را خسته می‌کند. (einen = مفعولی man)',
  // Not the same word
  n6fbilt: 'یک واژه نیستند',
  // **man** (people) has one n; **der Mann** (the man) has two.
  '8in2t2i': '**man** (آدم‌ها) یک n دارد؛ **der Mann** (مرد) دو n.',
  // jemand, niemand and etwas, nichts, alles
  '52m4qbl': 'jemand, niemand و etwas, nichts, alles',
  // **jemand** (somebody) and **niemand** (nobody) are for **people**. They have no gender and no plural, but they
  squw6fs:
    '**jemand** (کسی) و **niemand** (هیچ‌کس) برای **افراد** هستند. جنسیت و جمع ندارند، ولی در **مفعولی (-en)** و **Dativ (-em)** تغییر می‌کنند. **etwas** (چیزی)، **nichts** (هیچ‌چیز) و **alles** (همه‌چیز) برای **چیزها**ند و هرگز تغییر نمی‌کنند.',
  // jemand and niemand in the cases.
  '0v0u29x': 'jemand و niemand در حالت‌ها.',
  // I need something to drink.
  ovajthz: 'من چیزی برای نوشیدن لازم دارم.',
  // Do you have everything? – Yes, I forgot nothing.
  mss3lq1: 'همه‌چیز را داری؟ – بله، چیزی را فراموش نکردم.',
  // When the noun is already known, you can leave it out and use a **pronoun**: Hast du **einen** Stift? – Ja, ich
  uunqe17:
    'وقتی اسم از قبل معلوم است می‌توانید آن را حذف کنید و از **ضمیر** استفاده کنید: Hast du **einen** Stift? – Ja, ich habe **einen**. پایان جنسیت اسم را نشان می‌دهد، پس شکل‌ها مثل **ein-/kein-** است، با این تفاوت که **خنثی به -s ختم می‌شود** (eins, keins). برای **جمع بدون حرف تعریف** از **welche** (مثبت) یا **keine** (منفی) استفاده کنید.',
  // Replacing a noun (nominative / accusative).
  '9b5ewxh': 'جایگزینی اسم (فاعلی / مفعولی).',
  // Noun
  qohuzia: 'اسم',
  // The superlative
  '2d53t3q': 'صفت عالی',
  // the fastest, the best, the most
  gsnst8n: 'سریع‌ترین، بهترین، بیشترین',
  // After a verb use am + -sten (Er läuft am schnellsten). Before a noun use the article and an adjective ending (
  o8m7vty:
    'بعد از فعل am + -sten به کار می‌رود (Er läuft am schnellsten). پیش از اسم حرف تعریف و پایان صفت می‌آید (der schnellste Läufer). صفت‌های ختم‌شده به -t, -d, -s, -z پایان -esten می‌گیرند.',
  // After a verb: am … -sten
  tj0afp7: 'بعد از فعل: am … -sten',
  // To say that someone or something is the **most** of all, use **am** + the adjective + **-sten**. This form nev
  jfbdtvk:
    'برای گفتن اینکه کسی یا چیزی از همه **بیشتر** است از **am** + صفت + **-sten** استفاده کنید. این شکل هرگز تغییر نمی‌کند. صفت‌های ختم‌شده به **-d, -t, -s, -ß, -z** پایان **-esten** می‌گیرند (am ältesten, am heißesten) و بسیاری **Umlaut** می‌گیرند (am kältesten, am längsten).',
  // Superlative after a verb.
  ipyxftb: 'صفت عالی بعد از فعل.',
  // Adjective
  j32uplj: 'صفت',
  // It is coldest in January.
  '9gp2c87': 'در ژانویه از همه سردتر است.',
  // The train is the fastest.
  bagieov: 'قطار از همه سریع‌تر است.',
  // I like to eat pizza best of all.
  p1x5iuz: 'از همه بیشتر پیتزا خوردن را دوست دارم.',
  // Before a noun: der schnellste Zug
  '3bxjsot': 'پیش از اسم: der schnellste Zug',
  // In front of a noun the superlative is an **adjective** and gets an ending. It comes with the **definite articl
  o4rfgzc:
    'پیش از اسم صفت عالی یک **صفت** است و پایان می‌گیرد. با **حرف تعریف معرفه** (der, die, das) می‌آید، پس پایان‌ها ضعیف‌اند: **-e** در فاعلی مفرد و مفعولی مؤنث/خنثی، در بقیه **-en**.',
  // The superlative after der, die, das.
  '4ojiv2t': 'صفت عالی بعد از der, die, das.',
  // That is the highest mountain in Germany.
  h7k76ro: 'این بلندترین کوه آلمان است.',
  // She is the best pupil.
  sd92t8h: 'او بهترین دانش‌آموز است.',
  // I take the cheapest train. (masculine accusative: -en)
  '29z3pjy': 'من ارزان‌ترین قطار را می‌گیرم. (مفعولی مذکر: -en)',
  // Which form do I need?
  pemicmw: 'کدام شکل را لازم دارم؟',
  // after sein or another verb
  hugpp7j: 'بعد از sein یا فعل دیگر',
  // before a noun
  y2j51om: 'پیش از اسم',
  // Prepositions that always take the dative
  g8cj7er: 'حرف‌های اضافه‌ای که همیشه Dativ می‌گیرند',
  // aus, bei, mit, nach, seit, von, zu and gegenüber always take the dative, whatever the sentence: mit dem Bus, b
  k6dum8i:
    'aus, bei, mit, nach, seit, von, zu و gegenüber همیشه Dativ می‌گیرند، در هر جمله‌ای: mit dem Bus, bei meiner Oma. zu dem ← zum, zu der ← zur, von dem ← vom, bei dem ← beim.',
  // The prepositions
  a11kgmq: 'حرف‌های اضافه',
  // Some prepositions are followed by the **dative** every time. You do not have to decide between accusative and
  '001chn4':
    'بعد از بعضی حرف‌های اضافه هر بار **Dativ** می‌آید. لازم نیست بین مفعولی و Dativ تصمیم بگیرید – فقط باید فهرست را بدانید.',
  // Prepositions with the dative.
  '9s8d45c': 'حرف‌های اضافه با Dativ.',
  // out of, from (a place)
  fmzwvmm: 'از (درون مکانی)',
  // at, near, with (a person or firm)
  v8j5621: 'در، نزدیک، پیش (یک شخص یا شرکت)',
  // with, by (transport)
  t4sb380: 'با (وسیله)',
  // to (cities, countries), after
  fubzt43: 'به (شهرها، کشورها)، بعد از',
  // since, for (still going on)
  jgzdmfu: 'از … / به‌مدت … (هنوز ادامه دارد)',
  // from, of
  ueaqp93: 'از، مال',
  // to (people, buildings)
  zk1rdnw: 'به (افراد، ساختمان‌ها)',
  // opposite
  qcq2gkc: 'روبه‌روی',
  // Definite article by case; the dative row is highlighted.
  ro7cbg3: 'حرف تعریف معرفه بر اساس حالت؛ ردیف Dativ پررنگ شده است.',
  // Masculine and neuter use **dem**, feminine **der** and the plural **den** (and the noun usually adds **-n**).
  '8cs8bkz':
    'مذکر و خنثی **dem** می‌گیرند، مؤنث **der** و جمع **den** (و اسم معمولاً **-n** می‌گیرد).',
  // by car · by train · with the child · with the children
  '1ysam22': 'با ماشین · با قطار · با کودک · با کودکان',
  // Some prepositions melt together with **dem** and **der**. The short form is the normal one in speaking and wri
  b766g8i:
    'بعضی حرف‌های اضافه با **dem** و **der** ادغام می‌شوند. شکل کوتاه در گفتار و نوشتار معمول است.',
  // Contractions.
  jzn2z3u: 'ادغام‌ها.',
  // Long
  fo2m46e: 'بلند',
  // Short
  w45u4sb: 'کوتاه',
  // nach or zu?
  '1heamyi': 'nach یا zu؟',
  // Wohin? cities, countries, “home”
  hwcgu60: 'Wohin؟ شهرها، کشورها، «خانه»',
  // Wohin? people and buildings
  t7rm4vx: 'Wohin؟ افراد و ساختمان‌ها',
  // The genitive answers “Wessen?” (whose?). With names add -s without an apostrophe: Annas Bruder. In speaking vo
  etrn4a5:
    'حالت اضافه (Genitiv) به «Wessen؟» (مال چه کسی؟) پاسخ می‌دهد. با نام‌ها بدون آپوستروف -s اضافه کنید: Annas Bruder. در گفتار von + Dativ رایج است: das Auto von meiner Mutter. با حرف تعریف از des (مذکر/خنثی) و der (مؤنث/جمع) استفاده کنید.',
  // Names: add -s
  ezrlkil: 'نام‌ها: -s اضافه کنید',
  // To say that something belongs to a person, put the **name first** and add **-s**: **Annas** Bruder, **Peters**
  '0ctp208':
    'برای گفتن اینکه چیزی به شخصی تعلق دارد، **نام را اول** بگذارید و **-s** اضافه کنید: **Annas** Bruder, **Peters** Frau. **آپوستروف نمی‌آید** (برخلاف انگلیسی). نام‌هایی که از قبل به صدای s ختم می‌شوند در نوشتار آپوستروف می‌گیرند: Klaus’ Auto. پرسش‌واژه **Wessen؟** (مال چه کسی) است.',
  // Anna’s brother lives in Cologne.
  ieckq9z: 'برادر آنا در کلن زندگی می‌کند.',
  // Whose car is that? – That is Peter’s car.
  ofj797h: 'این ماشین مال کیست؟ – ماشین پتر است.',
  // Everything else in speaking: von + dative
  '66mli58': 'بقیه در گفتار: von + Dativ',
  // For other nouns, spoken German usually avoids the genitive and uses **von + dative** instead. It works with ev
  tews2gv:
    'برای اسم‌های دیگر آلمانیِ گفتاری معمولاً از Genitiv پرهیز می‌کند و **von + Dativ** به کار می‌برد. با هر اسمی کار می‌کند، پس انتخاب مطمئنی است.',
  // Wessen? in conversation
  '94yekyg': 'Wessen؟ در گفتگو',
  // Written: genitive
  '5y7w0pv': 'نوشتاری: Genitiv',
  // Wessen? in a text
  sc2r0mo: 'Wessen؟ در یک متن',
  // The genitive articles
  '7usy1bj': 'حرف‌های تعریف Genitiv',
  // The definite article in the four cases; the genitive row is highlighted.
  '2165puw': 'حرف تعریف معرفه در چهار حالت؛ ردیف Genitiv پررنگ شده است.',
  // Genitive
  mbsrxv6: 'حالت اضافه (Genitiv)',
  // Masculine and neuter nouns also get **-s** (or **-es** after a sibilant or in one-syllable words): das Auto de
  gqgue2c:
    'اسم‌های مذکر و خنثی هم **-s** (یا بعد از صدای سایشی و در واژه‌های تک‌هجایی **-es**) می‌گیرند: das Auto des Vater**s**, das Ende des Film**s**, das Dach des Hause**s**.',
  // Later
  '592nojq': 'بعداً',
  // Some prepositions take the genitive too (wegen, trotz, während). You will meet them at higher levels.
  ris5nxt:
    'بعضی حرف‌های اضافه هم Genitiv می‌گیرند (wegen, trotz, während). در سطح‌های بالاتر با آنها آشنا می‌شوید.',
  // einen, eine, eins, keinen, welche
  '8wgeczb': 'einen, eine, eins, keinen, welche',
  // am … -sten
  ofa33uz: 'am … -sten',
  // der … -ste
  '7amq4ej': 'der … -ste',
  // mit, von, zu, seit … + dative
  '9p9y0qt': 'mit, von, zu, seit … + Dativ',
  // nach
  jyaq0vo: 'nach',
  // zu
  qtcfcwx: 'zu',
  // Genitive: Annas Auto, das Auto des Vaters
  lnmkcok: 'Genitiv: Annas Auto, das Auto des Vaters',
  // Spoken: von + dative
  dac90ob: 'در گفتار: von + Dativ',
};

export default A21_GRAMMAR_FA;
