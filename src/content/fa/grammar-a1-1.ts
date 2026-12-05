import type { Dict } from './translate';

/** Persian text of the A1-1 grammar lessons, keyed by hashText(English); the comments show the English. */
const A11_GRAMMAR_FA: Dict = {
  // Verb in position 2
  gtr3jwg: 'فعل در جایگاه دوم',
  // Where does the verb go?
  r5gk4gd: 'فعل کجا می‌رود؟',
  // In a German statement the conjugated verb is always the second element. Whatever comes first, the verb stays s
  dzpg3ks:
    'در جملهٔ خبری آلمانی، فعل صرف‌شده همیشه عنصر دوم است. هر چیزی اول بیاید، فعل دوم می‌ماند و فاعل پشت آن می‌رود.',
  // The rule
  rw4sj98: 'قاعده',
  // A German statement has a fixed skeleton: the conjugated verb (the one that has a person ending) sits in **posi
  w544cqg:
    'جملهٔ خبری آلمانی یک اسکلت ثابت دارد: فعل صرف‌شده (فعلی که پایان شخص دارد) در **جایگاه ۲** می‌نشیند. جایگاه ۱ تقریباً هر چیزی می‌تواند باشد: فاعل، قید زمان، مکان یا مفعول. «جایگاه ۲» یعنی *عنصر* دوم، نه واژهٔ دوم، و یک عنصر می‌تواند چند واژه باشد (**Am Montag**, **Meine Schwester**).',
  // The verb stays in position 2 whatever comes first.
  fylxpia: 'هر چیزی اول بیاید، فعل در جایگاه ۲ می‌ماند.',
  // Position 1
  '0q3bxxh': 'جایگاه ۱',
  // Position 2 (verb)
  q5otsnz: 'جایگاه ۲ (فعل)',
  // Middle
  '41q0q1j': 'میانه',
  // End
  '4cub0o3': 'پایان',
  // The subject moves behind the verb
  kr3a2oy: 'فاعل پشت فعل می‌رود',
  // When something other than the subject comes first, the subject moves behind the verb. English keeps “Today I g
  '3xy8naa':
    'وقتی چیزی غیر از فاعل اول بیاید، فاعل پشت فعل می‌رود. در انگلیسی «Today I go …» می‌ماند، ولی آلمانی آن را برمی‌گرداند: **Heute gehe ich …**',
  // Watch out
  scvjv55: 'مراقب باشید',
  // Other verb parts go to the end
  rbmfoop: 'بقیهٔ اجزای فعل به انتها می‌روند',
  // Verb parts that belong to the conjugated verb go to the very end of the clause: the infinitive after a modal v
  m4n41ng:
    'اجزایی از فعل که به فعل صرف‌شده تعلق دارند به انتهای جمله می‌روند: مصدر بعد از فعل وجهی، اسم مفعول در Perfekt و پیشوند فعل جداشدنی. این اجزا همراه فعل جایگاه ۲ قابی دور بقیهٔ جمله می‌سازند.',
  // I cannot come today.
  yxkakjx: 'من امروز نمی‌توانم بیایم.',
  // We bought bread.
  y7z13j3: 'ما نان خریدیم.',
  // The train leaves at 9 o’clock.
  ulfag3u: 'قطار ساعت ۹ حرکت می‌کند.',
  // Questions and the other positions
  hfw3xs6: 'پرسش‌ها و جایگاه‌های دیگر',
  // A yes/no question starts with the verb (**Kommst du?**), a W-question with the question word and then the verb
  '02qziqd':
    'پرسش بله/خیر با فعل شروع می‌شود (**Kommst du?**) و پرسش W با پرسش‌واژه و بعد فعل (**Wann kommst du?**). بعد از und, oder, aber و denn ترتیب واژه‌ها تغییر نمی‌کند؛ جمله‌های پیرو با weil یا dass فعل را به انتها می‌فرستند (در سطح‌های بعدی با آنها آشنا می‌شوید).',
  // Asking questions
  uw53yw6: 'پرسیدن',
  // How do I ask?
  '4zfbtz8': 'چطور بپرسم؟',
  // W-questions start with a question word and the verb comes second. Yes/no questions start with the verb.
  g8kegi8:
    'پرسش‌های W با یک پرسش‌واژه شروع می‌شوند و فعل دوم می‌آید. پرسش‌های بله/خیر با فعل شروع می‌شوند.',
  // W-questions
  amyzrqr: 'پرسش‌های W',
  // Most question words start with **W** (that is where the name comes from). The question word is position 1, the
  z9kpc6s:
    'بیشتر پرسش‌واژه‌ها با **W** شروع می‌شوند (نام‌شان از همین‌جاست). پرسش‌واژه جایگاه ۱ است، فعل صرف‌شده جایگاه ۲ و بعد فاعل می‌آید.',
  // Common question words.
  fscn4dc: 'پرسش‌واژه‌های رایج.',
  // Question word
  ia0wmom: 'پرسش‌واژه',
  // Asks for
  j0ykczb: 'دربارهٔ چه می‌پرسد',
  // Example
  r47suu5: 'مثال',
  // a person
  or8ymg7: 'یک شخص',
  // a thing
  twcii0e: 'یک چیز',
  // a place
  '5pqq0k7': 'یک مکان',
  // where from
  bs5c16l: 'از کجا',
  // where to
  '98b348v': 'به کجا',
  // a time
  ieng098: 'یک زمان',
  // how
  dgijkmf: 'چطور',
  // a number
  m51w4un: 'یک عدد',
  // a reason
  eyfzcxx: 'یک دلیل',
  // which one
  l4t4tdx: 'کدام یک',
  // Yes/no questions
  '48gyxet': 'پرسش‌های بله/خیر',
  // A question that can be answered with “yes” or “no” starts with the **verb**. Answer with **Ja** or **Nein**. I
  '44m8xat':
    'پرسشی که می‌توان با «بله» یا «نه» پاسخ داد با **فعل** شروع می‌شود. با **Ja** یا **Nein** جواب بدهید. اگر پرسش منفی باشد، **Doch** یعنی «بله، هست».',
  // Do you live in Berlin? – Yes, I live in Berlin.
  x1lkc8t: 'در برلین زندگی می‌کنی؟ – بله، من در برلین زندگی می‌کنم.',
  // Do you have time? – No, unfortunately not.
  fo07dl6: 'وقت داری؟ – نه، متأسفانه نه.',
  // Don’t you have time? – Yes, I do.
  ipiv7p3: 'وقت نداری؟ – چرا، دارم.',
  // The verb stays in position 2
  de998yo: 'فعل در جایگاه ۲ می‌ماند',
  // After a question word the subject does not come before the verb. The pattern is always question word + verb +
  lc68tta: 'بعد از پرسش‌واژه فاعل پیش از فعل نمی‌آید. الگو همیشه پرسش‌واژه + فعل + فاعل است.',
  // Personal pronouns
  budajak: 'ضمیرهای شخصی',
  // ich, du, er … and du or Sie?
  a2551ak: 'ich, du, er … و du یا Sie؟',
  // The pronoun decides the verb ending. du is for one person you know well, ihr for several, and the polite Sie (
  bzfny85:
    'ضمیر پایان فعل را تعیین می‌کند. du برای یک نفر که خوب می‌شناسید است، ihr برای چند نفر، و Sie مؤدبانه (همیشه با S بزرگ) برای یک یا چند نفر که رسمی خطابشان می‌کنید.',
  // The pronouns
  qv4liwx: 'ضمیرها',
  // Personal pronouns in the nominative.
  lntrkty: 'ضمیرهای شخصی در حالت فاعلی.',
  // Person
  '7lbr4wk': 'شخص',
  // Singular
  uk7165j: 'مفرد',
  // Plural
  b51w3ze: 'جمع',
  // 1st person
  xbr46m7: 'اول‌شخص',
  // ich (I)
  '8v1cxtt': 'ich (من)',
  // wir (we)
  tyde108: 'wir (ما)',
  // 2nd person, informal
  hi18757: 'دوم‌شخص، دوستانه',
  // du (you)
  qv06zw7: 'du (تو)',
  // ihr (you)
  dawvh3b: 'ihr (شما)',
  // 2nd person, formal
  odh1uxa: 'دوم‌شخص، رسمی',
  // Sie (you)
  tkp7w7h: 'Sie (شما)',
  // 3rd person
  '4hkbetx': 'سوم‌شخص',
  // er / sie / es (he / she / it)
  dz4xe6u: 'er / sie / es (او مرد / او زن / آن)',
  // sie (they)
  poy5beg: 'sie (آنها)',
  // du or Sie?
  '204olcy': 'du یا Sie؟',
  // **du** (plural **ihr**) is the familiar form for friends, family, children and in most casual settings. **Sie*
  r3319hv:
    '**du** (جمع: **ihr**) شکل صمیمی برای دوستان، خانواده، کودکان و بیشتر موقعیت‌های غیررسمی است. **Sie** شکل رسمی و مؤدبانه برای بزرگسالانی است که نمی‌شناسید، در مغازه‌ها، ادارات و موقعیت‌های رسمی، تا وقتی کسی du را به شما پیشنهاد کند. Sie همیشه با S بزرگ نوشته می‌شود و همان شکل فعل **sie** (آنها) را می‌گیرد.',
  // What is your name? (to a friend)
  lxhe10v: 'اسمت چیست؟ (به یک دوست)',
  // What is your name? (formal)
  br5iz7j: 'اسم شما چیست؟ (رسمی)',
  // Where are you (all) from?
  eizms4s: 'شما (همه) اهل کجایید؟',
  // The 3rd person pronoun follows the **grammatical gender** of the noun, not what it is: der Tisch → **er**, die
  tva9tiw:
    'ضمیر سوم‌شخص از **جنسیت دستوری** اسم پیروی می‌کند، نه از آنچه آن اسم هست: der Tisch ← **er**, die Lampe ← **sie**, das Buch ← **es**. جمله‌ای مثل «sie ist» می‌تواند «او (زن) است» یا «آن است» باشد؛ **sie sind** یعنی «آنها هستند».',
  // Where is the key? – It is here.
  xzhi9mr: 'کلید کجاست؟ – اینجاست.',
  // Where is the lamp? – It is over there.
  rjqme02: 'چراغ کجاست؟ – آنجاست.',
  // The pronoun decides the verb form
  '16ailon': 'ضمیر شکل فعل را تعیین می‌کند',
  // The present tense of sein and haben.
  zpyf8vm: 'زمان حال sein و haben.',
  // Present tense endings
  r1g4dtg: 'پایان‌های فعل در زمان حال',
  // How does the verb change?
  d38pype: 'فعل چطور تغییر می‌کند؟',
  // Take the stem (the infinitive minus -en) and add the ending for the person: -e, -st, -t, -en, -t, -en. Some st
  '4yvmw7c':
    'ریشه (مصدر منهای -en) را بگیرید و پایان شخص را اضافه کنید: -e، -st، -t، -en، -t، -en. بعضی ریشه‌ها تغییر می‌کنند و sein و haben بی‌قاعده‌اند.',
  // Regular verbs
  euj75e0: 'فعل‌های باقاعده',
  // Remove **-en** from the infinitive to get the stem (spielen → spiel-) and add the ending. The **wir** and **si
  o1ftvsa:
    '**-en** را از مصدر بردارید تا ریشه به دست آید (spielen ← spiel-) و پایان را اضافه کنید. شکل‌های **wir** و **sie/Sie** همیشه مثل مصدرند (به‌جز sein).',
  // Regular verbs in the present tense.
  yt2kd99: 'فعل‌های باقاعده در زمان حال.',
  // Stems that add an extra e
  i11z1vw: 'ریشه‌هایی که e اضافه می‌گیرند',
  // If the stem ends in **-t** or **-d** (arbeiten, finden) an **e** is inserted before **-st** and **-t** so that
  '5nke19t':
    'اگر ریشه به **-t** یا **-d** ختم شود (arbeiten, finden) پیش از **-st** و **-t** یک **e** اضافه می‌شود تا تلفظ شود: du arbeit**e**st, er arbeit**e**t. اگر ریشه به **-s, -ß یا -z** ختم شود (heißen, tanzen) شکل du فقط **-t** می‌گیرد: du heißt.',
  // Verbs with an e before -st / -t, and a stem ending in -ß.
  xjt1h51: 'فعل‌هایی با e پیش از -st / -t، و ریشه‌ای که به -ß ختم می‌شود.',
  // Vowel changes in du and er/sie/es
  '9z8uw0v': 'تغییر واکه در du و er/sie/es',
  // Many common verbs change their stem vowel in the **du** and **er/sie/es** forms only: **e → i / ie** (sprechen
  '5ay96e3':
    'بسیاری از فعل‌های رایج واکهٔ ریشه را فقط در شکل‌های **du** و **er/sie/es** تغییر می‌دهند: **e ← i / ie** (sprechen, lesen, essen) و **a ← ä** (fahren, schlafen). اشخاص دیگر باقاعده‌اند. آنها را همراه فعل یاد بگیرید.',
  // Verbs with a vowel change.
  s3jl55q: 'فعل‌هایی با تغییر واکه.',
  // sein, haben and werden
  iwyz76v: 'sein, haben و werden',
  // These three have to be learned by heart, because they are used all the time.
  mjj5r4z: 'این سه فعل را باید از حفظ کرد، چون دائماً به کار می‌روند.',
  // Irregular verbs in the present tense.
  gbfrwnr: 'فعل‌های بی‌قاعده در زمان حال.',
  // Which article does the noun take?
  '9mzw0wk': 'اسم کدام حرف تعریف را می‌گیرد؟',
  // Every German noun has a gender: der (masculine), die (feminine) or das (neuter). The plural is always die. Lea
  rngc1p3:
    'هر اسم آلمانی یک جنسیت دارد: der (مذکر)، die (مؤنث) یا das (خنثی). جمع همیشه die است. هر اسم را همراه حرف تعریفش یاد بگیرید.',
  // Three genders
  xym97l8: 'سه جنسیت',
  // Each noun has one fixed gender. The gender is **grammatical**, not natural: das Mädchen (the girl) is neuter.
  zhzs1y6:
    'هر اسم یک جنسیت ثابت دارد. جنسیت **دستوری** است، نه طبیعی: das Mädchen (دختر) خنثی است. پس همیشه حرف تعریف را همراه اسم یاد بگیرید: **der Tisch**، نه فقط «Tisch». حرف تعریف جمع برای همهٔ جنسیت‌ها **die** است.',
  // Definite and indefinite article in the nominative.
  p05t79w: 'حرف تعریف معرفه و نکره در حالت فاعلی.',
  // Form
  ok6ubm7: 'شکل',
  // plural
  a6vis6g: 'جمع',
  // Definite
  gx6o3oh: 'معرفه',
  // Indefinite
  k0pordu: 'نکره',
  // Endings that help
  '0crdoho': 'پایان‌هایی که کمک می‌کنند',
  // Gender is largely arbitrary, but some word endings are good hints. They are guides, not laws.
  mj4c8ds:
    'جنسیت تا حد زیادی دلخواه است، ولی بعضی پایان‌های واژه سرنخ‌های خوبی‌اند. اینها راهنما هستند، نه قانون.',
  // Word endings that usually give the gender.
  h50c7g8: 'پایان‌هایی که معمولاً جنسیت را نشان می‌دهند.',
  // Ending
  mqqlbke: 'پایان',
  // Article
  i9gcjwz: 'حرف تعریف',
  // Examples
  ms4p35q: 'مثال‌ها',
  // -in (a woman)
  un82xh9: '-in (یک زن)',
  // Definite or indefinite?
  gz2b3q0: 'معرفه یا نکره؟',
  // Use **ein/eine** when you mention something for the first time and **der/die/das** when it is known or clear w
  uv3tm88:
    'وقتی چیزی را برای اولین بار می‌گویید از **ein/eine** و وقتی شناخته یا روشن است از **der/die/das** استفاده کنید. در جمع حرف تعریف نکره وجود ندارد: آن را حذف می‌کنید.',
  // I have a dog. The dog is called Max.
  qgzsk57: 'من یک سگ دارم. سگ ماکس نام دارد.',
  // There are books lying there.
  '8nnt4fo': 'آنجا کتاب‌هایی افتاده است.',
  // The article changes with the case
  yrbyy9f: 'حرف تعریف با حالت تغییر می‌کند',
  // The forms above are the nominative. In the accusative only the masculine changes (der → den); in the dative th
  blxi7z9:
    'شکل‌های بالا فاعلی‌اند. در مفعولی فقط مذکر تغییر می‌کند (der ← den)؛ در Dativ شکل‌ها برای هر جنسیت عوض می‌شوند. درس‌های حالت مفعولی و Dativ را ببینید.',
  // The definite article in three cases.
  '44eo1wq': 'حرف تعریف معرفه در سه حالت.',
  // Case
  r98iiv2: 'حالت',
  // Nominative
  '8n2hd8r': 'فاعلی (Nominativ)',
  // Accusative
  tq2g5ye: 'مفعولی (Akkusativ)',
  // Dative
  py4fguk: 'Dativ',
  // nicht or kein?
  aiclpi7: 'nicht یا kein؟',
  // How do I say “not”?
  dvt7aet: '«نه» را چطور بگویم؟',
  // kein negates a noun that has ein or no article. nicht negates everything else: verbs, adjectives, adverbs and
  zgfgi5i:
    'kein اسمی را منفی می‌کند که ein دارد یا بدون حرف تعریف است. nicht بقیه چیزها را منفی می‌کند: فعل، صفت، قید و اسم‌هایی با der/die/das یا صفت ملکی.',
  // kein: no, not a
  '3jeqvhw': 'kein: نه، هیچ',
  // **kein** is the negative of **ein**, and it also negates nouns that have no article (including all plurals). I
  ifaofo4:
    '**kein** منفی **ein** است و اسم‌های بدون حرف تعریف (از جمله همهٔ جمع‌ها) را هم منفی می‌کند. پایان‌هایش مثل ein است و جمعش **keine** است.',
  // kein in three cases.
  '22c5kmj': 'kein در سه حالت.',
  // I have a car. → I do not have a car.
  u71xps8: 'من یک ماشین دارم. ← من ماشین ندارم.',
  // I have time. → I have no time.
  u3g3m88: 'من وقت دارم. ← من وقت ندارم.',
  // We have no apples.
  qjwda8n: 'ما سیب نداریم.',
  // nicht: not
  '50yzjdl': 'nicht: نه',
  // **nicht** negates verbs, adjectives, adverbs and nouns that have **der/die/das** or a possessive. It stands at
  n11om8d:
    '**nicht** فعل، صفت، قید و اسم‌هایی را که **der/die/das** یا صفت ملکی دارند منفی می‌کند. وقتی کل جمله را منفی می‌کند در انتها می‌آید (Ich kenne ihn **nicht**)، درست پیش از واژه‌ای که منفی می‌کند (Das ist **nicht** gut) و پیش از مصدر، اسم مفعول یا مکان در انتها (Ich kann **nicht** kommen).',
  // I am not coming.
  qip01so: 'من نمی‌آیم.',
  // That is not good.
  eudqqe6: 'این خوب نیست.',
  // That is not my car.
  e2cct3d: 'این ماشین من نیست.',
  // Which one do I need?
  j1ls6q8: 'کدام را لازم دارم؟',
  // Choosing between kein and nicht.
  ziuckk4: 'انتخاب بین kein و nicht.',
  // Positive
  f0nufkg: 'مثبت',
  // Negative
  krret8s: 'منفی',
  // Why
  '56hfmwf': 'چرا',
  // no article → kein
  vq9rsgl: 'بدون حرف تعریف ← kein',
  // Plural forms
  '4cenf5q': 'شکل‌های جمع',
  // How do I make the plural?
  vwtx5sf: 'جمع را چطور بسازم؟',
  // German has several plural patterns, so learn the plural with the noun. The plural article is always die.
  '7xkq2m8':
    'آلمانی چند الگوی جمع دارد، پس جمع را همراه اسم یاد بگیرید. حرف تعریف جمع همیشه die است.',
  // The main patterns
  '7bfj11z': 'الگوهای اصلی',
  // A noun forms its plural with an ending, with an umlaut (a → ä, o → ö, u → ü, au → äu), with both, or with no c
  jn3l5u7:
    'اسم جمع خود را با یک پایان، با Umlaut (a ← ä, o ← ö, u ← ü, au ← äu)، با هر دو یا بدون تغییر می‌سازد. بر اساس جنسیت گرایشی هست، ولی قاعدهٔ مطمئنی نیست: اسم‌های مؤنث بیشتر **-(e)n** می‌گیرند، مذکر **-e** و خنثی **-er**.',
  // Plural patterns with examples.
  nuadtfl: 'الگوهای جمع همراه مثال.',
  // Pattern
  '6y8rh1q': 'الگو',
  // Typical for
  kego3p9: 'معمولاً برای',
  // most feminine nouns
  jtjleu9: 'بیشتر اسم‌های مؤنث',
  // feminine nouns in -in
  hw49q7m: 'اسم‌های مؤنث ختم‌شده به -in',
  // -e (often with umlaut)
  steg5ze: '-e (اغلب با Umlaut)',
  // many masculine nouns
  '1l9s5ov': 'بسیاری از اسم‌های مذکر',
  // -er (with umlaut if possible)
  of4ekub: '-er (در صورت امکان با Umlaut)',
  // many neuter nouns
  b1kjsdh: 'بسیاری از اسم‌های خنثی',
  // no ending (sometimes umlaut)
  pebogn6: 'بدون پایان (گاهی Umlaut)',
  // nouns in -er, -el, -en
  uaubwwu: 'اسم‌های ختم‌شده به -er, -el, -en',
  // many foreign words
  dqej5zu: 'بسیاری از واژه‌های خارجی',
  // Learn the plural with the noun
  ybbzdv7: 'جمع را همراه اسم یاد بگیرید',
  // Dictionaries give the plural right after the noun: **der Tisch, -e** means die Tische. When you learn a word,
  er9yvdy:
    'فرهنگ لغت جمع را درست بعد از اسم می‌آورد: **der Tisch, -e** یعنی die Tische. وقتی واژه‌ای یاد می‌گیرید سه چیز را یاد بگیرید: حرف تعریف، اسم و جمع.',
  // the apple, the apples
  rb5o4v7: 'سیب، سیب‌ها',
  // the child, the children
  lm2d3wm: 'کودک، کودکان',
  // Using the plural
  jfw2ki1: 'به کار بردن جمع',
  // Use the plural after numbers other than one (**drei Bücher**). The plural article is **die** for every gender,
  wpex2h1:
    'بعد از عددهای غیر از یک از جمع استفاده کنید (**drei Bücher**). حرف تعریف جمع برای همهٔ جنسیت‌ها **die** است و در جمع حرف تعریف نکره نداریم. در Dativ جمع بیشتر اسم‌ها **-n** می‌گیرند (mit den Kindern)، مگر اینکه جمع از قبل به -n یا -s ختم شود.',
  // Whose is it?
  '82bxs0a': 'مال کیست؟',
  // The stem shows the owner (mein = my, sein = his, ihr = her or their, Ihr = your, polite). The ending agrees wi
  hccz4ba:
    'ریشه صاحب را نشان می‌دهد (mein = مال من، sein = مال او (مرد)، ihr = مال او (زن) یا مال آنها، Ihr = مال شما، مؤدبانه). پایان با چیزِ مالکیت‌شده جور می‌شود و مثل ein/kein کار می‌کند.',
  // The owner decides the stem
  '8q1ycdn': 'صاحب ریشه را تعیین می‌کند',
  // Possessive articles by owner.
  c8n4ekn: 'صفت‌های ملکی بر اساس صاحب.',
  // Owner
  z0fx6pw: 'صاحب',
  // Stem
  '5oakfy9': 'ریشه',
  // sie (she)
  q4fitgs: 'sie (او، زن)',
  // The choice between **sein** and **ihr** depends on the *owner*, not on the thing owned: das Haus des Bruders →
  kctybqh:
    'انتخاب بین **sein** و **ihr** به *صاحب* بستگی دارد، نه به چیز مالکیت‌شده: das Haus des Bruders ← **sein** Haus, das Haus der Schwester ← **ihr** Haus.',
  // The thing owned decides the ending
  eozwx05: 'چیز مالکیت‌شده پایان را تعیین می‌کند',
  // The ending follows the noun you put it in front of and is the same as for **ein/kein**: nothing for masculine
  tzlrfh9:
    'پایان از اسمی که بعدش می‌آید پیروی می‌کند و مثل **ein/kein** است: برای مذکر و خنثی در حالت فاعلی هیچ، برای مؤنث و جمع **-e** و برای مذکر در مفعولی **-en**. با **euer** هنگام افزودن پایان e پیش از r حذف می‌شود (eure Eltern).',
  // mein in the nominative and accusative.
  yoix2wk: 'mein در حالت فاعلی و مفعولی.',
  // That is my brother.
  zwasew6: 'این برادر من است.',
  // I am visiting my brother.
  '90yejh6': 'من به دیدن برادرم می‌روم.',
  // My parents live in Cologne.
  bdvzif4: 'والدین من در کلن زندگی می‌کنند.',
  // How do I say when?
  e1hl1yq: 'چطور بگویم «کی»؟',
  // um for clock times, am for days and parts of the day, im for months and seasons. seit = since or for (still go
  hdjlxln:
    'um برای ساعت، am برای روزها و بخش‌های روز، im برای ماه‌ها و فصل‌ها. seit = از … / به‌مدت … (هنوز ادامه دارد)، vor = پیش، ab = از … به بعد، bis = تا، nach = بعد از.',
  // Saying when
  ijoepyk: 'گفتن زمان',
  // Time prepositions.
  ds54nn7: 'حرف‌های اضافهٔ زمان.',
  // Preposition
  at405ds: 'حرف اضافه',
  // Use
  wzdxomg: 'کاربرد',
  // clock time
  '71rzr4c': 'ساعت',
  // days and parts of the day
  mbmwz9z: 'روزها و بخش‌های روز',
  // months and seasons
  '6lfnrax': 'ماه‌ها و فصل‌ها',
  // from … until
  l8lt6y5: 'از … تا',
  // from (a start)
  '26273pd': 'از … به بعد (آغاز)',
  // after
  '5qvhtch': 'بعد از',
  // ago / before
  '8vi7pcr': 'پیش / قبل از',
  // since / for (not finished)
  nxkflgt: 'از / به‌مدت (تمام نشده)',
  // **am** and **im** are contractions of an dem and in dem. The prepositions **seit, vor, nach** and **ab** are f
  ztjom1c:
    '**am** و **im** ادغام an dem و in dem هستند. بعد از حرف‌های اضافهٔ **seit, vor, nach** و **ab** حالت Dativ می‌آید.',
  // seit or vor?
  '5lokf9c': 'seit یا vor؟',
  // **seit** is used for something that began in the past and is still going on, so you use the present tense (Ich
  y3ljul5:
    '**seit** برای چیزی به کار می‌رود که در گذشته شروع شده و هنوز ادامه دارد، پس زمان حال می‌آید (Ich wohne **seit einem Jahr** hier). **vor** یعنی «پیش» و به زمانی تمام‌شده در گذشته اشاره می‌کند، پس معمولاً Perfekt یا Präteritum می‌آید (Ich bin **vor einem Jahr** gekommen).',
  // I have been learning German for three months.
  zhurdun: 'من سه ماه است آلمانی یاد می‌گیرم.',
  // I moved to Berlin three months ago.
  ulp7jb2: 'من سه ماه پیش به برلین نقل مکان کردم.',
  // From Monday I work until 5 p.m.
  '0lf93ri': 'از دوشنبه تا ساعت ۵ عصر کار می‌کنم.',
  // Separable verbs
  '4n75zy4': 'فعل‌های جداشدنی',
  // Why does the verb split in two?
  og2b2c2: 'چرا فعل دو تکه می‌شود؟',
  // In a main clause the prefix of a separable verb splits off and goes to the end. With a modal verb it stays att
  '1yzfwcb':
    'در جملهٔ اصلی پیشوند فعل جداشدنی جدا می‌شود و به انتها می‌رود. با فعل وجهی پیوسته می‌ماند؛ در Perfekt ge- بین پیشوند و فعل می‌آید.',
  // Verb and prefix split
  l8vdgou: 'فعل و پیشوند جدا می‌شوند',
  // Many German verbs have a stressed prefix that can be separated: **auf**stehen, **an**rufen, **ein**kaufen, **m
  g1i2zmu:
    'بسیاری از فعل‌های آلمانی پیشوندی تکیه‌دار دارند که جدا می‌شود: **auf**stehen, **an**rufen, **ein**kaufen, **mit**kommen. در جملهٔ اصلی فعل صرف‌شده در جایگاه ۲ می‌ماند و پیشوند به آخر جمله می‌رود.',
  // aufstehen in the present tense.
  '8tflsz6': 'aufstehen در زمان حال.',
  // I get up at 7 o’clock.
  unyw917: 'من ساعت ۷ بیدار می‌شوم.',
  // When the verb stays together
  baxbqit: 'وقتی فعل یک‌تکه می‌ماند',
  // The verb is not split when it is an infinitive: after a modal verb, in the infinitive with **zu** (the zu goes
  '99rw94j':
    'وقتی فعل مصدر است جدا نمی‌شود: بعد از فعل وجهی، در مصدر با **zu** (zu بین پیشوند و ریشه می‌آید: aufzustehen) و در جمله‌های پیرو که فعل در انتهاست.',
  // I have to get up early.
  e5878d7: 'باید زود بیدار شوم.',
  // I will call you. / I would like to call you.
  ehh7eoq: 'به تو زنگ می‌زنم. / می‌خواهم به تو زنگ بزنم.',
  // In the Perfekt
  zi2fua2: 'در Perfekt',
  // The participle puts **ge-** between prefix and verb and the prefix stays attached: **aufgestanden, angerufen,
  in4dn67:
    'در اسم مفعول **ge-** بین پیشوند و فعل می‌آید و پیشوند چسبیده می‌ماند: **aufgestanden, angerufen, eingekauft**. فعل‌هایی با پیشوند ناجدا (be-, ver-, ent-, er-, zer-, ge-) جداشدنی نیستند و ge- اضافه نمی‌گیرند: bestellt, verstanden.',
  // I did the shopping.
  qzme6fv: 'من خرید کردم.',
  // We got up at 6 o’clock.
  se8dwfh: 'ما ساعت ۶ بیدار شدیم.',
  // Tip
  cnncqiy: 'نکته',
  // aufstehen splits (Ich stehe auf), verstehen does not (Ich verstehe).
  p2rujpk: 'aufstehen جدا می‌شود (Ich stehe auf)، verstehen نه (Ich verstehe).',
  // Accusative (Wen? Was?)
  u2usfsd: 'حالت مفعولی (Wen? Was?)',
  // The direct object
  q94jzn4: 'مفعول مستقیم',
  // The direct object is in the accusative. Only the masculine changes: der → den, ein → einen, kein → keinen. Fem
  h7eo76c:
    'مفعول مستقیم در حالت مفعولی است. فقط مذکر تغییر می‌کند: der ← den، ein ← einen، kein ← keinen. مؤنث، خنثی و جمع مثل فاعلی‌اند.',
  // What it is
  t4z3zq2: 'چیست',
  // Every German noun has a case that shows its job in the sentence. The **nominative** is the subject (Wer? Was?
  of2pmg7:
    'هر اسم آلمانی حالتی دارد که نقشش را در جمله نشان می‌دهد. **حالت فاعلی (Nominativ)** فاعل است (Wer? Was? – چه کسی انجامش می‌دهد). **حالت مفعولی (Akkusativ)** مفعول مستقیم است: شخص یا چیزی که کار روی آن انجام می‌شود و با پرسش **Wen?** یا **Was?** پیدا می‌شود.',
  // I buy the table. (Was kaufe ich? – den Tisch)
  s58h3h0: 'من میز را می‌خرم. (Was kaufe ich? – den Tisch)',
  // She visits her brother. (Wen besucht sie?)
  ggbv8pr: 'او به دیدن برادرش می‌رود. (Wen besucht sie?)',
  // When it is used
  '56g8ji9': 'کی به کار می‌رود',
  // **Direct object** of most verbs: haben, sehen, kaufen, brauchen, besuchen, essen, trinken, lieben (Ich habe ei
  '2fy8reg':
    '**مفعول مستقیم** بیشتر فعل‌ها: haben, sehen, kaufen, brauchen, besuchen, essen, trinken, lieben (Ich habe einen Bruder).',
  // **Accusative prepositions**, always followed by the accusative: durch, für, gegen, ohne, um (für den Lehrer, o
  yghd8uz:
    '**حرف‌های اضافهٔ مفعولی** که همیشه حالت مفعولی بعدشان می‌آید: durch, für, gegen, ohne, um (für den Lehrer, ohne meinen Hund).',
  // **Two-way prepositions** when they answer **Wohin?** (in, an, auf, neben, vor, hinter, über, unter, zwischen):
  '10c4dtu':
    '**حرف‌های اضافهٔ دوحالته** وقتی به **Wohin?** پاسخ می‌دهند (in, an, auf, neben, vor, hinter, über, unter, zwischen): Ich lege das Buch auf den Tisch.',
  // The forms
  y6viak1: 'شکل‌ها',
  // Compared with the nominative, only the **masculine singular** is different in the accusative. All other forms
  fpnmg4l:
    'در مقایسه با حالت فاعلی، در مفعولی فقط **مذکر مفرد** فرق می‌کند. بقیهٔ شکل‌ها همان می‌مانند.',
  // The definite article; the accusative row is highlighted.
  lceqp33: 'حرف تعریف معرفه؛ ردیف مفعولی پررنگ شده است.',
  // The indefinite article in three cases.
  agwoda3: 'حرف تعریف نکره در سه حالت.',
  // ein, kein and mein in the accusative.
  tls9vy8: 'ein, kein و mein در حالت مفعولی.',
  // Personal pronouns in the accusative.
  nzvyop5: 'ضمیرهای شخصی در حالت مفعولی.',
  // Like the nouns, only **er** changes to **ihn** among the third-person forms. **sie** and **es** stay the same.
  '09c4uhc':
    'مثل اسم‌ها، در شکل‌های سوم‌شخص فقط **er** به **ihn** تغییر می‌کند. **sie** و **es** همان می‌مانند. شکل‌های Dativ (mir, dir, ihm …) در درس «mich یا mir؟» هستند.',
  // Nominative or accusative?
  bg6g5tg: 'فاعلی یا مفعولی؟',
  // Wer? Was?
  fr12evn: 'Wer? Was?',
  // Wen? Was?
  e292htj: 'Wen? Was?',
  // Accusative prepositions
  g7wimgk: 'حرف‌های اضافهٔ مفعولی',
  // Some prepositions are always followed by the accusative: **durch, für, gegen, ohne, um**. (Der Zug fährt **dur
  q7per2y:
    'بعد از بعضی حرف‌های اضافه همیشه حالت مفعولی می‌آید: **durch, für, gegen, ohne, um**. (Der Zug fährt **durch den** Tunnel. Das Geschenk ist **für dich**.)',
  // The bus goes through the town.
  zdvk2ry: 'اتوبوس از میان شهر می‌گذرد.',
  // The gift is for the teacher.
  se6omjm: 'هدیه برای معلم است.',
  // Modal verbs
  hw5rile: 'فعل‌های وجهی',
  // können, müssen, wollen …
  o052dcb: 'können, müssen, wollen …',
  // The modal verb is conjugated in position 2 and the main verb goes to the end in the infinitive. ich and er/sie
  '3r9oyb8':
    'فعل وجهی در جایگاه ۲ صرف می‌شود و فعل اصلی به شکل مصدر به انتها می‌رود. ich و er/sie/es شکل یکسان و بدون پایان دارند: ich kann, er kann.',
  // Modal verbs say whether you can, must, may, want to or should do something. They have an irregular singular: *
  r1scnh8:
    'فعل‌های وجهی می‌گویند می‌توانید، باید، اجازه دارید، می‌خواهید یا بهتر است کاری انجام دهید. مفرد آنها بی‌قاعده است: **ich** و **er/sie/es** شکل یکسان و بدون پایان دارند و واکه اغلب با مصدر فرق دارد.',
  // Modal verbs in the present tense.
  '4cm3vx0': 'فعل‌های وجهی در زمان حال.',
  // **möchte** (would like) is a form of mögen: ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie
  '5r60xgy':
    '**möchte** (دوست دارم) شکلی از mögen است: ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie möchten. راه مؤدبانهٔ گفتن آنچه می‌خواهید است.',
  // Word order
  uqdpvxc: 'ترتیب واژه‌ها',
  // The modal verb takes position 2 and the main verb goes to the **end** as an infinitive. Without a second verb
  r240gh7:
    'فعل وجهی جایگاه ۲ را می‌گیرد و فعل اصلی به شکل مصدر به **انتها** می‌رود. بدون فعل دوم، اگر روشن باشد می‌توان فعل اصلی را حذف کرد (Ich muss nach Hause).',
  // He has to work tomorrow.
  kqnsmgm: 'او فردا باید کار کند.',
  // We want to go to the cinema.
  nag1ezh: 'ما می‌خواهیم به سینما برویم.',
  // What they mean
  nuujylr: 'چه معنایی دارند',
  // Meanings of the modal verbs.
  '00mzcth': 'معنی فعل‌های وجهی.',
  // Verb
  '2c6op3j': 'فعل',
  // Meaning
  cwaxvwu: 'معنی',
  // ability or possibility
  d6aps3l: 'توانایی یا امکان',
  // necessity
  '6rrupr4': 'ضرورت',
  // permission
  '66c4fce': 'اجازه',
  // duty or advice from someone
  ygtyaqq: 'وظیفه یا توصیه از طرف کسی',
  // a strong wish or plan
  vqhhfv4: 'یک آرزو یا برنامهٔ قوی',
  // a polite wish
  xbij4in: 'یک آرزوی مؤدبانه',
  // er, sie, es replace nouns
  zro6p82: 'er, sie, es جای اسم‌ها می‌نشینند',
  // der, die, das
  rq34eoa: 'der, die, das',
  // mein, dein, sein, ihr …
  '9d3neo7': 'mein, dein, sein, ihr …',
  // Time words: um, am, im, seit, vor …
  jh7cl4a: 'حرف‌های زمان: um, am, im, seit, vor …',
};

export default A11_GRAMMAR_FA;
