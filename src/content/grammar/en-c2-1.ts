import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic, Section } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-c2-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});

const S = {
  register: wp('Register_(sociolinguistics)', 'Register (sociolinguistics)'),
  litotes: wp('Litotes', 'Litotes'),
  understatement: wp('Understatement', 'Understatement'),
  parallelism: wp('Parallelism_(grammar)', 'Parallelism (grammar)'),
  chiasmus: wp('Chiasmus', 'Chiasmus'),
  rhetoricalQuestion: wp('Rhetorical_question', 'Rhetorical question'),
  rhetoric: wp('Rhetoric', 'Rhetoric'),
  conceptualMetaphor: wp('Conceptual_metaphor', 'Conceptual metaphor'),
  binomial: wp('Binomial_pair', 'Binomial pair'),
  absolute: wp('Absolute_construction', 'Absolute construction'),
  extraposition: wp('Extraposition', 'Extraposition'),
  endWeight: wp('Heavy_NP_shift', 'Heavy NP shift'),
  implicature: wp('Implicature', 'Implicature'),
  irony: wp('Irony', 'Irony'),
  hedge: wp('Hedge_(linguistics)', 'Hedge (linguistics)'),
  subjunctive: wp('English_subjunctive', 'English subjunctive'),
  modals: wp('English_modal_verbs', 'English modal verbs'),
  headlinese: wp('Headlinese', 'Headlinese'),
  framing: wp('Framing_(social_sciences)', 'Framing (social sciences)'),
  presupposition: wp('Presupposition', 'Presupposition'),
  blend: wp('Blend_word', 'Blend word'),
  conversion: wp('Conversion_(word_formation)', 'Conversion (word formation)'),
  connotation: wp('Connotation', 'Connotation'),
};

const forms = (
  heading: string,
  caption: string,
  headers: string[],
  rows: string[][],
  ex: [string, string][],
  tipTitle: string,
  tipText: string,
): Section =>
  section('forms', heading, table(caption, headers, rows), examples(...ex), tip(tipTitle, tipText));

const mistakes = (...items: string[]): Section =>
  section('mistakes', 'اشتباه‌های رایج', mistake('مراقب باش', ...items));

/**
 * English C2.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENC21_TOPICS: GrammarTopic[] = [
  // ---- unit 1: Register & Tone ------------------------------------------------------------------
  {
    id: 'en-c21-register-shift',
    title: 'تغییر سطح زبان: سه‌گانه‌های ریشه‌ای و قیدهای رسمی',
    tagline: 'ask / question / interrogate و قیدهای whereby، hitherto، thereafter',
    level: LEVEL,
    summary:
      'واژگان انگلیسی اغلب سه لایه‌ی تاریخی دارند: **آنگلوساکسون** (روزمره و صمیمی)، **فرانسوی** (خنثی و نیمه‌رسمی) و **لاتینی** (رسمی، حقوقی و علمی). در کنار آن، قیدهای رسمی و کهن مثل **whereby**، **hitherto** و **thereafter** متن را فشرده و دقیق می‌کنند.',
    sections: [
      forms(
        'سه‌گانه‌های سطح زبان',
        'مقایسه‌ی سه لایه‌ی واژگانی در انگلیسی',
        ['آنگلوساکسون (روزمره)', 'فرانسوی (خنثی)', 'لاتینی (رسمی)'],
        [
          ['ask', 'question', 'interrogate'],
          ['end', 'finish', 'terminate'],
          ['rise', 'mount', 'ascend'],
          ['kingly', 'royal', 'regal'],
          ['time', 'age', 'epoch'],
          ['fear', 'terror', 'trepidation'],
        ],
        [
          [
            'The agreement establishes a framework whereby both parties share risk.',
            'این توافق چارچوبی می‌سازد که از طریق آن هر دو طرف ریسک را تقسیم می‌کنند.',
          ],
          [
            'Hitherto unpublished diaries shed light on the treaty.',
            'خاطراتی که تاکنون منتشر نشده بودند، ابعادی از پیمان را روشن کردند.',
          ],
          [
            'The licence was revoked, and thereafter operations ceased.',
            'مجوز لغو شد و پس از آن فعالیت‌ها متوقف گردید.',
          ],
        ],
        'انتخاب درست سطح زبان',
        'همیشه رسمی‌ترین واژه بهترین نیست. در ایمیل دوستانه **terminate a chat** خنده‌دار است؛ در قرارداد رسمی هم **end the deal** زیادی خودمانی به نظر می‌رسد. **whereby** یعنی «که به وسیله‌ی آن» و بعدش یک جمله‌ی کامل می‌آید.',
      ),
      mistakes(
        '✗ A process whereby reducing waste.  ✓ A process whereby waste is reduced. (بعد از whereby بند کامل می‌آید)',
        '✗ Hitherto tomorrow we will wait.  ✓ Hitherto, no consensus has emerged. (hitherto فقط به گذشته تا الان اشاره دارد)',
        '✗ Let’s interrogate the waiter about dessert.  ✓ Let’s ask the waiter about dessert.',
      ),
    ],
    related: ['en-c21-understatement', 'en-b22-formal-register', 'en-b22-nominalisation'],
    sources: [S.register],
  },
  {
    id: 'en-c21-understatement',
    title: 'کم‌گویی و نفیِ ضد: Litotes و Meiosis',
    tagline: 'not unimpressive، hardly ideal، no small feat',
    level: LEVEL,
    summary:
      'در انگلیسیِ بریتانیایی و نثر سنجیده، به‌جای اغراق از **نفیِ ضد** (**litotes**: **not unimpressive**، **no small feat**) و **کم‌گویی** (**meiosis**: **hardly ideal**، **rather unfortunate**، **a touch ambitious**) استفاده می‌کنند. شنونده‌ی ماهر می‌فهمد منظور بسیار جدی‌تر از ظاهر ملایم جمله است.',
    sections: [
      forms(
        'ساختارهای کم‌گویی',
        'ظاهر ملایم و معنای واقعی در کم‌گویی',
        ['عبارت', 'نوع', 'معنای واقعی'],
        [
          ['not unimpressive', 'نفیِ ضد (Litotes)', 'خیلی چشمگیر'],
          ['no small feat', 'نفیِ ضد (Litotes)', 'دستاورد بسیار بزرگ'],
          ['not without its flaws', 'نفیِ ضد (Litotes)', 'ایرادهای جدی دارد'],
          ['hardly ideal', 'کم‌گویی (Meiosis)', 'اصلاً مناسب نیست / فاجعه است'],
          ['rather unfortunate', 'کم‌گویی (Meiosis)', 'خیلی بد و دردسرساز'],
          ['a touch ambitious', 'کم‌گویی (Meiosis)', 'بیش از حد بلندپروازانه / غیرواقع‌بینانه'],
        ],
        [
          [
            'Rebuilding the rail network in five years was no small feat.',
            'بازسازی شبکه‌ی ریلی ظرف پنج سال اصلاً کار کوچکی نبود.',
          ],
          [
            'A power cut ten minutes before the broadcast is hardly ideal.',
            'قطع برق ده دقیقه پیش از پخش زنده اصلاً ایدئال نیست.',
          ],
          [
            'The proposed timetable strikes me as a touch ambitious.',
            'زمان‌بندی پیشنهادی به نظرم کمی زیادی بلندپروازانه است.',
          ],
        ],
        'لحن و بافت',
        'نفیِ ضد با **not + پیشوند منفی** (**not uncommon**، **not inconceivable**) قضاوت را محتاط و باوقار می‌کند، اما زیاده‌روی در آن متن را مبهم و طفره‌آمیز می‌کند.',
      ),
      mistakes(
        '✗ Finishing early was not small feat.  ✓ Finishing early was no small feat. (با اسم مفرد no می‌آید)',
        '✗ The delay is hardly not ideal.  ✓ The delay is hardly ideal. (hardly خودش منفی است)',
        '✗ It is a touch too much ambitious.  ✓ It is a touch ambitious.',
      ),
    ],
    related: ['en-c21-register-shift', 'en-c21-irony-implicature', 'en-b22-hedging'],
    sources: [S.litotes, S.understatement],
  },

  // ---- unit 2: Rhetoric & Persuasion ------------------------------------------------------------
  {
    id: 'en-c21-parallelism',
    title: 'توازن نحوی: سه‌گانه، تضاد و تقارن معکوس',
    tagline: 'Tricolon، Antithesis و Chiasmus در سخنرانی و نثر',
    level: LEVEL,
    summary:
      'توازن نحوی (**parallelism**) یعنی اجزای هم‌نقش جمله شکل دستوری یکسان بگیرند. سه ابزار طلایی بلاغت روی همین پایه بنا می‌شوند: **سه‌گانه** (**tricolon**)، **تضاد** (**antithesis**) و **تقارن معکوس** (**chiasmus**: A–B / B–A).',
    sections: [
      forms(
        'سه ابزار توازن',
        'الگوهای بلاغی توازن نحوی',
        ['آرایه', 'الگو', 'مثال'],
        [
          [
            'Parallelism',
            'شکل دستوری همسان',
            'The policy aims to cut waste, boost output, and protect jobs.',
          ],
          ['Tricolon', 'سه عضو هم‌وزن', 'Clear in purpose, bold in scope, fair in outcome.'],
          ['Antithesis', 'دو قطب روبه‌رو', 'Speech is silver; silence is golden.'],
          ['Chiasmus', 'ترتیب معکوس A–B / B–A', 'We do not live to work; we work to live.'],
          [
            'Correlative balance',
            'not only … but also / neither … nor',
            'Neither haste nor hesitation serves justice.',
          ],
        ],
        [
          [
            'Great leaders listen with patience, decide with clarity, and act with resolve.',
            'رهبران بزرگ با صبر می‌شنوند، با روشنی تصمیم می‌گیرند و با قاطعیت عمل می‌کنند.',
          ],
          [
            'Short-term silence can breed long-term resentment.',
            'سکوت کوتاه‌مدت می‌تواند کینه‌ی بلندمدت بپروراند.',
          ],
          [
            'Let us never negotiate out of fear, nor fear to negotiate.',
            'هرگز از سر ترس مذاکره نکنیم و هرگز از مذاکره نهراسیم.',
          ],
        ],
        'آزمون هم‌ترازی',
        'اگر در فهرستی دو عضو با **to + verb** شروع شدند، عضو سوم هم باید **to + verb** باشد (نه اسم یا **-ing**). بعد از **not only … but also** هر دو طرف باید نقش دستوری یکسان داشته باشند.',
      ),
      mistakes(
        '✗ She likes to read, writing, and to debate.  ✓ She likes reading, writing, and debating.',
        '✗ Not only did he cut costs, but also improved speed.  ✓ Not only did he cut costs, but he also improved speed.',
        '✗ The plan is both efficient and saves money.  ✓ The plan is both efficient and economical.',
      ),
    ],
    related: ['en-c21-rhetorical-devices', 'en-b22-negative-inversion', 'en-b22-fronting'],
    sources: [S.parallelism, S.chiasmus],
  },
  {
    id: 'en-c21-rhetorical-devices',
    title: 'پرسش بلاغی و امتیازدهی رسمی در مناظره',
    tagline: 'Be that as it may، Far be it from me to، Tempting though it is',
    level: LEVEL,
    summary:
      'در مناظره‌ی سطح بالا، پیش از رد کردنِ نظر رقیب، بخشی از حرف او را باوقار می‌پذیرند و سپس ورق را برمی‌گردانند. ساختارهایی مثل **Be that as it may**، **Far be it from me to …**، **Tempting though it is** و **Much though one might wish** همراه با **پرسش بلاغی** این کار را می‌کنند.',
    sections: [
      forms(
        'عبارت‌های امتیازدهی و رد',
        'ابزارهای اقناع و امتیازدهی در مناظره',
        ['عبارت', 'کارکرد', 'مثال'],
        [
          [
            'Be that as it may,',
            'پذیرش موقت و عبور به نکته‌ی اصلی',
            'Be that as it may, the deficit remains unsustainable.',
          ],
          [
            'Far be it from me to + فعل ساده',
            'تواضع ظاهری پیش از انتقاد',
            'Far be it from me to lecture an expert, yet the figures do not tally.',
          ],
          [
            'Tempting though it is (to …)',
            'پذیرش جذابیت یک گزینه و رد آن',
            'Tempting though it is to postpone reform, delay will cost more.',
          ],
          [
            'Much though one might wish …',
            'همدلی رسمی پیش از واقع‌بینی',
            'Much though one might wish otherwise, funding is finite.',
          ],
          [
            'پرسش بلاغی',
            'به‌چالش کشیدن بی‌نیاز از پاسخ',
            'Who among us would willingly trade safety for speed?',
          ],
        ],
        [
          [
            'Tempting though it is to blame algorithms, editorial choices still matter.',
            'هرچند وسوسه‌انگیز است که الگوریتم‌ها را مقصر بدانیم، انتخاب‌های تحریریه هنوز مهم‌اند.',
          ],
          [
            'Far be it from me to dampen enthusiasm, but the prototype lacks independent testing.',
            'دور از من باد که شور و شوق را کم کنم، اما نمونه هنوز آزمون مستقل ندارد.',
          ],
          [
            'Can any democracy afford to treat public trust as expendable?',
            'آیا هیچ دموکراسی‌ای می‌تواند اعتماد عمومی را مصرف‌شدنی بداند؟',
          ],
        ],
        'ترتیب کلمه‌ها در امتیازدهی',
        'در **Tempting though it is** و **Much though I admire her** صفت یا قید **اول جمله** می‌آید و بعدش **though / as** و سپس فاعل و فعل. بعد از **Far be it from me** همیشه **to + فعل ساده** می‌آید.',
      ),
      mistakes(
        '✗ Far be it from me questioning your judgement.  ✓ Far be it from me to question your judgement.',
        '✗ Be that as it might, we must proceed.  ✓ Be that as it may, we must proceed.',
        '✗ Though tempting it is to wait, we cannot.  ✓ Tempting though it is to wait, we cannot.',
      ),
    ],
    related: ['en-c21-parallelism', 'en-c21-formulaic-subjunctive', 'en-b22-fronting'],
    sources: [S.rhetoricalQuestion, S.rhetoric],
  },

  // ---- unit 3: Conceptual Metaphor --------------------------------------------------------------
  {
    id: 'en-c21-metaphor-families',
    title: 'خانواده‌های استعاره‌ی مفهومی در اقتصاد و گفتمان عمومی',
    tagline: 'weather the storm، bolster، erode، watershed، ripple effect، bottleneck',
    level: LEVEL,
    summary:
      'انگلیسیِ اقتصادی و تحلیلی از **استعاره‌های مفهومیِ منظم** ساخته می‌شود: بازار مانند **دریا و آب** (weather the storm، watershed، ripple effect)، نهادها مانند **ساختمان** (bolster، erode، cornerstone)، و فرایندها مانند **مسیر و نبرد** (bottleneck، spearhead).',
    sections: [
      forms(
        'چهار خانواده‌ی اصلی استعاره',
        'استعاره‌های پرکاربرد در اقتصاد و رسانه',
        ['خانواده', 'واژه‌ها و تعبیرها', 'مثال'],
        [
          [
            'آب و طوفان',
            'weather the storm, watershed, ripple effect, stay afloat',
            'Local banks managed to weather the storm.',
          ],
          [
            'معماری و سازه',
            'bolster, erode, cornerstone, shore up, crumble',
            'High fees gradually erode investor trust.',
          ],
          [
            'مسیر و حرکت',
            'bottleneck, crossroads, derail, gain traction',
            'Supply bottlenecks delayed the rollout.',
          ],
          [
            'نبرد و دفاع',
            'fend off, brace for, battleground, rally',
            'The firm fended off a hostile takeover.',
          ],
        ],
        [
          [
            'The court ruling proved a watershed moment for data privacy.',
            'رأی دادگاه نقطه‌ی عطفی برای حریم خصوصی داده‌ها شد.',
          ],
          [
            'Targeted grants were introduced to bolster regional manufacturers.',
            'کمک‌هزینه‌های هدفمند برای تقویت تولیدکنندگان منطقه‌ای معرفی شد.',
          ],
          [
            'A shortage of microchips created a severe bottleneck across the sector.',
            'کمبود ریزتراشه گلوگاه شدیدی در سراسر صنعت ایجاد کرد.',
          ],
        ],
        'پرهیز از استعاره‌ی آشفته',
        'در یک جمله دو تصویر متضاد را قاطی نکن (مثلاً «weather the bottleneck»). اگر جمله را با استعاره‌ی **آب** شروع کردی، با همان تصویر ادامه بده تا متن یکدست و حرفه‌ای بماند.',
      ),
      mistakes(
        '✗ The firm weathered through the storm.  ✓ The firm weathered the storm. (فعل متعدی است، بدون through)',
        '✗ Inflation made a ripple affect on prices.  ✓ Inflation had a ripple effect on prices. (effect اسم است)',
        '✗ A watershed point of time.  ✓ A watershed moment. (هم‌نشینی طبیعی)',
      ),
    ],
    related: ['en-c21-fixed-binomials', 'en-b22-idioms', 'en-b22-advanced-collocations'],
    sources: [S.conceptualMetaphor],
  },
  {
    id: 'en-c21-fixed-binomials',
    title: 'جفت‌واژه‌های ثابت: Binomials',
    tagline: 'by and large، null and void، pros and cons، wear and tear',
    level: LEVEL,
    summary:
      '**جفت‌واژه‌های ثابت** (**fixed binomials**) دو واژه‌اند که با **and** یا **or** با **ترتیب غیرقابل تغییر** کنار هم می‌آیند: **by and large**، **null and void**، **pros and cons**، **wear and tear**، **trial and error**، **far and wide**، **part and parcel**، **safe and sound**.',
    sections: [
      forms(
        'جفت‌واژه‌های پرکاربرد C2',
        'معنی و کاربرد جفت‌واژه‌های ثابت',
        ['جفت‌واژه', 'معنای فارسی', 'مثال'],
        [
          [
            'by and large',
            'به‌طور کلی، روی هم رفته',
            'By and large, investors welcomed the forecast.',
          ],
          ['null and void', 'باطل و بی‌اعتبار', 'Without signatures, the clause is null and void.'],
          ['pros and cons', 'مزایا و معایب', 'We weighed the pros and cons of outsourcing.'],
          [
            'wear and tear',
            'فرسودگی ناشی از مصرف عادی',
            'The lease covers ordinary wear and tear.',
          ],
          ['trial and error', 'آزمون و خطا', 'They refined the alloy through trial and error.'],
          ['far and wide', 'از همه‌جا، در دوردست‌ها', 'Delegates travelled from far and wide.'],
          [
            'part and parcel (of)',
            'بخش جدایی‌ناپذیر',
            'Volatility is part and parcel of emerging markets.',
          ],
          ['safe and sound', 'سالم و سلامت', 'The cargo arrived safe and sound.'],
        ],
        [
          [
            'Peer review is part and parcel of credible scholarship.',
            'داوری همتا بخش جدایی‌ناپذیر پژوهش معتبر است.',
          ],
          [
            'The regulator declared the irregular bid null and void.',
            'نهاد ناظر آن پیشنهاد غیرقانونی را باطل اعلام کرد.',
          ],
        ],
        'ترتیب ثابت است',
        'برخلاف جفت‌های معمولی، در این تعبیرها نمی‌شود جای دو واژه را عوض کرد: **safe and sound** درست است، نه sound and safe؛ **part and parcel of** همیشه با حرف اضافه‌ی **of** می‌آید.',
      ),
      mistakes(
        '✗ large and by  ✓ by and large',
        '✗ void and null  ✓ null and void',
        '✗ Risk is part and parcel in investing.  ✓ Risk is part and parcel of investing.',
      ),
    ],
    related: ['en-c21-metaphor-families', 'en-b22-idioms', 'en-b22-discourse-markers'],
    sources: [S.binomial],
  },

  // ---- unit 4: Architectural Syntax -------------------------------------------------------------
  {
    id: 'en-c21-absolute-clauses',
    title: 'جمله‌واره‌ی مطلق (Nominative Absolute)',
    tagline: 'All things considered، Weather permitting، The deal having been signed',
    level: LEVEL,
    summary:
      '**جمله‌واره‌ی مطلق** فاعلِ خودش را دارد (متفاوت از فاعل جمله‌ی اصلی) و به‌جای فعل صرف‌شده از **صفت فاعلی (-ing)**، **صفت مفعولی (-ed / p.p.)** یا **گروه صفتی/حرف‌اضافه‌ای** استفاده می‌کند. این ساختار در گزارش، پژوهش و ادبیات جمله‌ها را بسیار فشرده و شکیل می‌کند.',
    sections: [
      forms(
        'ساختارهای جمله‌واره‌ی مطلق',
        'انواع جمله‌واره‌ی مطلق در انگلیسی',
        ['الگو', 'ساختار', 'مثال'],
        [
          ['فاعل + -ing', 'زمان یا شرط هم‌زمان', 'Weather permitting, the trial starts on Monday.'],
          [
            'فاعل + اسم مفعول',
            'حالت یا کار انجام‌شده',
            'All things considered, the model performed well.',
          ],
          [
            'فاعل + having (been) + p.p.',
            'رویداد مقدم بر جمله‌ی اصلی',
            'The dataset having been cleaned, training began.',
          ],
          [
            'فاعل + گروه حرف‌اضافه‌ای',
            'توصیف صحنه یا جزئیات',
            'Eyes fixed on the telemetry, she awaited the alert.',
          ],
          [
            'عبارت ثابت',
            'That said / Other things being equal',
            'That said, further validation is required.',
          ],
        ],
        [
          [
            'Funding secured, the lab recruited six postdocs.',
            'پس از تأمین بودجه، آزمایشگاه شش پژوهشگر پسادکتری جذب کرد.',
          ],
          [
            'Other things being equal, a simpler architecture is easier to audit.',
            'در صورت یکسان بودن سایر شرایط، معماری ساده‌تر آسان‌تر ممیزی می‌شود.',
          ],
          [
            'His voice steady, the engineer addressed the inquiry.',
            'در حالی که صدایش استوار بود، مهندس در برابر هیئت تحقیق سخن گفت.',
          ],
        ],
        'تفاوت با جمله‌واره‌ی وصفی (Participle clause)',
        'در جمله‌واره‌ی وصفیِ معمولی فاعلِ هر دو بخش یکی است (**Walking home, I saw…**). هر وقت **فاعل بخش اول فرق داشته باشد**، آن فاعل را صریحاً می‌آوری تا **جمله‌واره‌ی مطلق** ساخته شود (**The rain having stopped, we set off**).',
      ),
      mistakes(
        '✗ Weather permitted, we will fly tomorrow.  ✓ Weather permitting, we will fly tomorrow. (فعال است)',
        '✗ All things considering, the test succeeded.  ✓ All things considered, the test succeeded. (مجهول است)',
        '✗ The deal having signed, work began.  ✓ The deal having been signed, work began.',
      ),
    ],
    related: ['en-c21-extraposition-weight', 'en-b21-participle-clauses', 'en-b22-noun-clauses'],
    sources: [S.absolute],
  },
  {
    id: 'en-c21-extraposition-weight',
    title: 'وزن پایان جمله و برون‌نهادن (Extraposition)',
    tagline: 'It is evident that…، find it remarkable that…، That + بند به‌عنوان فاعل',
    level: LEVEL,
    summary:
      'در انگلیسیِ خوش‌ساخت، اصل **وزن پایان جمله (end-weight)** می‌گوید اجزای طولانی و اطلاعات جدید بهتر است به **آخر جمله** بروند. با **برون‌نهادن (extraposition)** یک **it** ساختگی در جای فاعل یا مفعول می‌گذاریم و بند طولانی را به پایان می‌بریم. در نثر بسیار رسمی می‌توان **That + بند** را در جایگاه فاعل نگه داشت.',
    sections: [
      forms(
        'الگوهای برون‌نهادن و فاعل سنگین',
        'جابه‌جایی بندهای طولانی برای خوش‌خوانی',
        ['الگو', 'ساختار', 'مثال'],
        [
          [
            'برون‌نهادن فاعل (that)',
            'It + فعل + صفت/اسم + that …',
            'It is striking that the bias persisted.',
          ],
          [
            'برون‌نهادن فاعل (to-inf)',
            'It + فعل + صفت + to + فعل',
            'It proved difficult to replicate the benchmark.',
          ],
          [
            'برون‌نهادن مفعول',
            'فعل + it + صفت + that / to …',
            'Researchers consider it vital to publish negative results.',
          ],
          [
            'فاعل رسمی (That-clause)',
            'That + بند + فعل مفرد',
            'That the model generalised so quickly amazed the reviewers.',
          ],
          [
            'برون‌نهادن با whether',
            'It remains uncertain whether …',
            'It remains unclear whether the signal is causal.',
          ],
        ],
        [
          [
            'We owe it to users to explain how decisions are automated.',
            'ما به کاربران مدیونیم که توضیح دهیم تصمیم‌ها چگونه خودکار می‌شوند.',
          ],
          [
            'It took nearly a decade for the method to gain clinical approval.',
            'تقریباً یک دهه طول کشید تا این روش تأیید بالینی بگیرد.',
          ],
          [
            'That nobody noticed the flaw earlier raises serious questions.',
            'اینکه هیچ‌کس زودتر متوجه نقص نشد پرسش‌های جدی برمی‌انگیزد.',
          ],
        ],
        'فعلِ مفرد و it واجب',
        'در **برون‌نهادن مفعول** بعد از فعل‌هایی مثل **find، consider، make، think** وجود **it** اجباری است (**find it odd that…**). وقتی **That + بند** فاعل جمله است، فعل اصلی همیشه **مفرد** می‌آید.',
      ),
      mistakes(
        '✗ We find remarkable that it worked.  ✓ We find it remarkable that it worked.',
        '✗ That the sensors failed were unexpected.  ✓ That the sensors failed was unexpected.',
        '✗ It is no doubt that the data helps.  ✓ There is no doubt that the data helps. / It is clear that…',
      ),
    ],
    related: ['en-c21-absolute-clauses', 'en-b22-noun-clauses', 'en-b22-it-cleft'],
    sources: [S.extraposition, S.endWeight],
  },

  // ---- unit 5: Between the Lines ----------------------------------------------------------------
  {
    id: 'en-c21-irony-implicature',
    title: 'کنایه و معنای ضمنی (Irony & Implicature)',
    tagline: 'As if…، Don’t tell me…، Not that I’m complaining، Tell me about it',
    level: LEVEL,
    summary:
      'در گفت‌وگوی پیشرفته، نیمی از پیام **میان سطرها**ست (**implicature**). گوینده با عبارت‌های کوتاه مثل **As if…**، **Don’t tell me…**، **Not that I’m complaining** و **Tell me about it** ناباوری، طعنه‌ی خشک یا همدلیِ خسته را بدون گفتنِ مستقیم منتقل می‌کند.',
    sections: [
      forms(
        'عبارت‌های کنایی و ضمنی',
        'ظاهر جمله در برابر معنای کاربردی',
        ['عبارت', 'معنای واقعی در بافت', 'مثال'],
        [
          ['As if …!', 'اصلاً محال است / عمراً!', 'As if the client will approve it by noon!'],
          [
            'Don’t tell me …',
            'نگو که باز همان اتفاق بد افتاد!',
            'Don’t tell me the server crashed again.',
          ],
          [
            'Not that I’m complaining, (but)…',
            'در واقع دارم با کنایه گله می‌کنم',
            'Not that I’m complaining, but three meetings before nine is a lot.',
          ],
          [
            'Tell me about it!',
            'دقیقاً! خودم هم همان دردسر را کشیده‌ام',
            'The new form is endless. — Tell me about it!',
          ],
          [
            'You don’t say!',
            'جدی؟ (اغلب با طعنه به چیز بدیهی)',
            'Traffic was awful on Friday evening? You don’t say!',
          ],
        ],
        [
          [
            'He promised a brief update — as if his briefings ever last under an hour.',
            'قول یک گزارش کوتاه داد؛ انگار گزارش‌هایش اصلاً زیر یک ساعت تمام می‌شود.',
          ],
          [
            'Don’t tell me they rescheduled the audit without emailing us.',
            'نگو که بدون ایمیل زدن زمان ممیزی را عوض کرده‌اند.',
          ],
          [
            'Working across four time zones is exhausting. — Tell me about it.',
            'کار کردن در چهار منطقه‌ی زمانی فرساینده است. — به من نگو که خودم می‌دانم.',
          ],
        ],
        'آهنگ صدا و بافت',
        '**Tell me about it** هرگز درخواست توضیح بیشتر نیست؛ یک واکنش همدلانه و گلایه‌آمیز است. در **As if**، اگر جمله‌ی کامل بیاید، زمانِ گذشته یا حال می‌تواند حالت تمسخرآمیز بسازد (**As if I had time for that!**).',
      ),
      mistakes(
        '✗ Tell me about it = «برایم توضیح بده»  ✓ Tell me about it = «کاملاً درکت می‌کنم، خودم کشیده‌ام»',
        '✗ Not that I complain, but…  ✓ Not that I’m complaining, but… (شکل استمراری ثابت است)',
        '✗ Don’t say me you forgot!  ✓ Don’t tell me you forgot!',
      ),
    ],
    related: ['en-c21-vague-distancing', 'en-c21-understatement', 'en-b22-as-if'],
    sources: [S.implicature, S.irony],
  },
  {
    id: 'en-c21-vague-distancing',
    title: 'فاصله‌گذاری و بیان غیرقطعی',
    tagline: 'so to speak، as it were، or words to that effect، supposedly',
    level: LEVEL,
    summary:
      'وقتی می‌خواهیم از دقیق بودنِ لفظیِ یک استعاره فاصله بگیریم، یا مسئولیت یک نقل‌قول و ادعا را بر عهده نگیریم، از نشانه‌های فاصله‌گذاری استفاده می‌کنیم: **so to speak**، **as it were**، **in a manner of speaking**، **loosely speaking**، **or words to that effect** و **supposedly**.',
    sections: [
      forms(
        'ابزارهای فاصله‌گذاری',
        'کاربرد نشانه‌های فاصله‌گذاری و احتیاط',
        ['عبارت', 'کارکرد', 'مثال'],
        [
          [
            'so to speak / as it were',
            'نشان می‌دهد تعبیر استعاری یا تقریبی است',
            'She became, as it were, the compass of the team.',
          ],
          [
            'in a manner of speaking',
            'از یک جهت و به‌طور مجازی درست است',
            'We are competitors, in a manner of speaking.',
          ],
          [
            'loosely speaking',
            'بدون دقت فنی و اصطلاحی',
            'Loosely speaking, the archive acts as a backup.',
          ],
          [
            'or words to that effect',
            'نقل به مضمونِ غیرلفظی',
            'He called the deadline unrealistic, or words to that effect.',
          ],
          [
            'supposedly / ostensibly',
            'فاصله گرفتن از صحت ادعا',
            'The tool was supposedly vetted by legal.',
          ],
        ],
        [
          [
            'The memo asked staff to trim discretionary spending, or words to that effect.',
            'در یادداشت از کارکنان خواسته شد هزینه‌های اختیاری را کم کنند، یا چیزی به این مضمون.',
          ],
          [
            'After the merger, the old office was put out to pasture, so to speak.',
            'پس از ادغام، دفتر قدیمی به‌اصطلاح بازنشسته شد.',
          ],
          [
            'Ostensibly a routine review, the audit focused on one division.',
            'این ممیزی که به‌ظاهر بررسی عادی بود، روی یک بخش متمرکز شد.',
          ],
        ],
        'جایگاه ویرگول',
        '**as it were** و **so to speak** مثل جمله‌ی معترضه میان دو ویرگول یا در پایان جمله می‌آیند و هرگز تغییر شکل نمی‌دهند (**as it was** غلط است).',
      ),
      mistakes(
        '✗ He is, as it was, our mentor.  ✓ He is, as it were, our mentor. (همیشه were)',
        '✗ or words to that affect  ✓ or words to that effect (effect اسم است)',
        '✗ so to say (در انگلیسی استاندارد معیار کمتر رایج است)  ✓ so to speak',
      ),
    ],
    related: ['en-c21-irony-implicature', 'en-b22-hedging', 'en-c21-framing-bias'],
    sources: [S.hedge, S.implicature],
  },

  // ---- unit 6: Formulaic Mood -------------------------------------------------------------------
  {
    id: 'en-c21-formulaic-subjunctive',
    title: 'وجه التزامی ثابت (Formulaic Subjunctive)',
    tagline: 'Suffice it to say، Come what may، Heaven forbid، Lest we forget',
    level: LEVEL,
    summary:
      'علاوه بر وجه التزامی دستوری (**suggest that he be**)، انگلیسی مجموعه‌ای از **عبارت‌های ثابت التزامی** دارد که شکل ساده‌ی فعل (بدون **-s** و بدون زمان) را حفظ کرده‌اند: **Suffice it to say**، **Come what may**، **Be that as it may**، **Far be it from me**، **Heaven forbid**، **Lest we forget** و **So be it**.',
    sections: [
      forms(
        'عبارت‌های ثابت التزامی',
        'ساختار و کاربرد وجه التزامی ثابت',
        ['عبارت', 'معنی', 'مثال'],
        [
          [
            'Suffice it to say (that)…',
            'همین بس که …',
            'Suffice it to say, the biopsy came back clear.',
          ],
          ['Come what may', 'هرچه پیش آید', 'Come what may, the emergency ward stays open.'],
          [
            'Be that as it may',
            'هرطور که هست / با این همه',
            'Be that as it may, protocol must be followed.',
          ],
          [
            'Far be it from me to …',
            'دور از من باد که …',
            'Far be it from me to override a surgeon.',
          ],
          [
            'Heaven forbid (that)…',
            'خدای ناکرده / مبادا',
            'Heaven forbid that the supply chain fail again.',
          ],
          ['Lest + فاعل + فعل ساده', 'مبادا که …', 'Record every dose, lest an error occur.'],
          ['So be it', 'باشد، هرچه بادا باد', 'If they insist on a second opinion, so be it.'],
        ],
        [
          [
            'Suffice it to say that early screening saved hundreds of lives.',
            'همین بس که غربالگری زودهنگام جان صدها نفر را نجات داد.',
          ],
          [
            'The nurse double-checked the chart lest any allergy go unnoticed.',
            'پرستار پرونده را دوباره بررسی کرد مبادا حساسیتی از چشم بیفتد.',
          ],
        ],
        'چرا s سوم‌شخص ندارد؟',
        'در **Suffice it to say** و **Heaven forbid** و بعد از **lest**، فعل در وجه **التزامیِ ساده** است؛ به همین دلیل **Suffices** یا **forbids** یا **occurs** (در لحن رسمی بعد از lest) غلط یا نامناسب است.',
      ),
      mistakes(
        '✗ Suffices it to say, the treatment worked.  ✓ Suffice it to say, the treatment worked.',
        '✗ Lest we don’t forget.  ✓ Lest we forget. (lest خودش معنای منفی «مبادا» دارد)',
        '✗ Come whatever may come.  ✓ Come what may.',
      ),
    ],
    related: ['en-c21-modal-subtlety', 'en-b22-mandative-subjunctive', 'en-c21-rhetorical-devices'],
    sources: [S.subjunctive],
  },
  {
    id: 'en-c21-modal-subtlety',
    title: 'ظرافت‌های افعال وجهی و نیمه‌وجهی',
    tagline: 'might as well، would rather have done، should happen to، dare / need',
    level: LEVEL,
    summary:
      'در سطح C2 افعال وجهی ظرافت‌های احساسی و رسمی می‌سازند: **may / might as well** (حالا که این‌طور است، بهتر است…)، **would rather have + اسم مفعول** (حسرت انتخاب گذشته)، **should happen to** (اگر احیاناً…)، و کاربرد نیمه‌وجهی **dare** و **need** بدون **do**.',
    sections: [
      forms(
        'ساختارهای وجهی ظریف',
        'کاربرد و معنای ساختارهای وجهی پیشرفته',
        ['ساختار', 'معنی و لحن', 'مثال'],
        [
          [
            'may / might as well + فعل ساده',
            'بی‌میلی یا انتخاب منطقی بدون گزینه‌ی بهتر',
            'The lab is quiet, so we might as well finish the assay now.',
          ],
          [
            'would rather have + p.p.',
            'ترجیح یا حسرت درباره‌ی گذشته',
            'I would rather have received the diagnosis in person.',
          ],
          [
            'If … should happen to / Should … happen to',
            'احتمال خیلی کم در شرط رسمی',
            'Should you happen to experience dizziness, stop the course.',
          ],
          [
            'needn’t / Need + فاعل + فعل ساده',
            'کاربرد وجهیِ need (فقط منفی و پرسشی)',
            'Need I remind the panel of the ethical guidelines?',
          ],
          [
            'daren’t / Dare + فاعل + فعل ساده',
            'کاربرد وجهیِ dare در لحن رسمی یا ثابت',
            'Dare I suggest a more conservative dosage?',
          ],
        ],
        [
          [
            'She would rather have waited for the full pathology report.',
            'ترجیح می‌داد منتظر گزارش کامل آسیب‌شناسی مانده بود.',
          ],
          [
            'If you should happen to see Dr Karim, please pass on the file.',
            'اگر احیاناً دکتر کریم را دیدید، لطفاً پرونده را به او بدهید.',
          ],
          [
            'We need hardly point out that sterile conditions are non-negotiable.',
            'نیازی نیست یادآوری کنیم که شرایط استریل غیرقابل مذاکره است.',
          ],
        ],
        'need و dare به‌عنوان وجهی یا فعل عادی',
        'در شکل **نیمه‌وجهی**، بعد از **need** و **dare** حرف **to** نمی‌آید (**Need we wait?**، **Dare I ask?**). اگر با **do** بیایند، فعل عادی‌اند و معمولاً **to** می‌گیرند (**Do we need to wait?**).',
      ),
      mistakes(
        '✗ Need we to sign this form today?  ✓ Need we sign this form today? (یا Do we need to sign…?)',
        '✗ We might as well to go home.  ✓ We might as well go home. (مصدر بدون to)',
        '✗ I would rather have went yesterday.  ✓ I would rather have gone yesterday.',
      ),
    ],
    related: ['en-c21-formulaic-subjunctive', 'en-b21-would-rather', 'en-b22-formal-conditionals'],
    sources: [S.modals],
  },

  // ---- unit 7: Headlines & Framing --------------------------------------------------------------
  {
    id: 'en-c21-headlinese',
    title: 'زبان تیترها (Headlinese)',
    tagline: 'حال ساده برای گذشته، to-inf برای آینده، حذف be و فعل‌های کوتاه تیتر',
    level: LEVEL,
    summary:
      'تیترهای خبری انگلیسی دستور فشرده‌ای دارند: **حال ساده** برای رویداد گذشته، **مصدر با to** برای برنامه‌ی آینده، **اسم مفعول بدون be** برای مجهول، حذف حروف تعریف (**a / the**)، ردیف کردن اسم‌ها (**stacked noun modifiers**) و فعل‌های کوتاه و کوبنده مثل **vow، slam، spark، bid، axe**.',
    sections: [
      forms(
        'قواعد دستور تیترها',
        'تبدیل جمله‌ی کامل خبری به تیتر',
        ['قاعده', 'تیتر', 'جمله‌ی کامل'],
        [
          [
            'حال ساده ← گذشته',
            'Minister Quits Over Leak',
            'The minister has resigned over the leak.',
          ],
          [
            'to + فعل ← آینده',
            'Council to Review Bus Fares',
            'The council is going to review bus fares.',
          ],
          [
            'اسم مفعول ← مجهول',
            'Rail Line Closed After Storm',
            'The rail line was closed after the storm.',
          ],
          [
            'اسم‌های ردیف‌شده',
            'City Water Bill Freeze Row',
            'A dispute over freezing city water bills.',
          ],
          [
            'فعل‌های کوتاه تیتر',
            'Union Slams Plan; Firm Vows Cuts',
            'The union criticised the plan; the firm promised cuts.',
          ],
        ],
        [
          [
            'Energy Watchdog Axes Standing Charge in Bid to Curb Bills',
            'نهاد ناظر انرژی هزینه‌ی ثابت را در تلاشی برای مهار قبض‌ها حذف کرد.',
          ],
          [
            'Draft Housing Policy Sparks Backlash Among Mayors',
            'پیش‌نویس سیاست مسکن موجی از واکنش منفی میان شهرداران برانگیخت.',
          ],
        ],
        'فرهنگ کوچک فعل‌های تیتر',
        '**vow** = قول جدی دادن، **slam** = به شدت انتقاد کردن، **spark** = باعث شروع واکنش یا بحران شدن، **bid** = تلاش (اسم یا فعل)، **axe** = لغو یا اخراج کردن، **curb** = مهار کردن، **probe** = تحقیق رسمی.',
      ),
      mistakes(
        '✗ «PM to Visit Rome» به معنی گذشته است  ✓ «to + فعل» در تیتر همیشه آینده است',
        '✗ «Bridge Damaged» یعنی پل آسیب زد  ✓ اسم مفعول تنها در تیتر معنای مجهول دارد (آسیب دید)',
        '✗ «Firm Axes 200 Jobs» یعنی تبر خرید  ✓ axe در تیتر یعنی حذف یا تعدیل کردن',
      ),
    ],
    related: ['en-c21-framing-bias', 'en-c21-register-shift', 'en-b21-be-to-about-to'],
    sources: [S.headlinese],
  },
  {
    id: 'en-c21-framing-bias',
    title: 'قاب‌بندی خبری، فعل‌های جهت‌دار و پیش‌فرض',
    tagline: 'claim در برابر reveal، admit در برابر explain، allegedly در برابر reportedly',
    level: LEVEL,
    summary:
      'در خبر و تحلیل، انتخاب یک **فعل گزارشگر** می‌تواند ادعایی را قطعی، مشکوک یا اعتراف‌آمیز جلوه دهد (**framing**). فعل‌هایی مثل **reveal** و **confirm** صدق خبر را **پیش‌فرض** می‌گیرند، اما **claim** و **allege** فاصله و تردید ایجاد می‌کنند.',
    sections: [
      forms(
        'طیف جهت‌گیری در فعل‌ها و قیدهای گزارش',
        'مقایسه‌ی بار پیش‌فرض در افعال و قیدهای خبری',
        ['واژه', 'پیش‌فرض و جهت‌گیری', 'مثال'],
        [
          [
            'reveal / expose / confirm',
            'گزاره را حقیقتِ اثبات‌شده فرض می‌کند',
            'Documents revealed systematic underreporting.',
          ],
          [
            'claim / allege',
            'فاصله می‌گیرد و تردید می‌اندازد',
            'The witness claimed he had never seen the memo.',
          ],
          [
            'admit / concede',
            'پذیرشِ ناخوشایندِ تقصیر یا ضعف را القا می‌کند',
            'The agency conceded that forecasts were flawed.',
          ],
          [
            'point out / note / explain',
            'خنثی‌تر و متوازن‌تر',
            'Analysts pointed out that turnout fell nationwide.',
          ],
          ['allegedly', 'اتهام حقوقیِ اثبات‌نشده', 'The contractor allegedly inflated invoices.'],
          [
            'reportedly',
            'نقل از منابع بدون تأیید مستقل رسانه',
            'Talks have reportedly stalled over tariffs.',
          ],
        ],
        [
          [
            'Critics argue the headline framed a cautious estimate as a failed promise.',
            'منتقدان می‌گویند تیتر، یک برآورد محتاطانه را به‌شکل وعده‌ای شکست‌خورده قاب‌بندی کرد.',
          ],
          [
            'The official explained the delay, whereas the rival paper said he admitted failure.',
            'مقام رسمی تأخیر را توضیح داد، حال آنکه روزنامه‌ی رقیب نوشت به شکست اعتراف کرد.',
          ],
        ],
        'آزمون خوانش انتقادی',
        'وقتی تیتر یا گزارش می‌خوانی، فعل گزارشگر را عوض کن و ببین حس جمله چقدر تغییر می‌کند: **X revealed Y** در برابر **X claimed Y** دو داوری کاملاً متفاوت درباره‌ی واقعیت دارند.',
      ),
      mistakes(
        '✗ The suspect revealed he was innocent.  ✓ The suspect claimed / maintained he was innocent. (reveal برای حقیقت اثبات‌شده است)',
        '✗ Reportedly = کاملاً اثبات‌شده  ✓ Reportedly = طبق گزارش منابع (هنوز مستقل تأیید نشده)',
        '✗ Allegedly برای هر خبر معمولی  ✓ Allegedly بیشتر برای اتهام یا تخلفِ اثبات‌نشده به کار می‌رود',
      ),
    ],
    related: ['en-c21-headlinese', 'en-c21-vague-distancing', 'en-b21-passive-reporting'],
    sources: [S.framing, S.presupposition],
  },

  // ---- unit 8: Lexical Mastery ------------------------------------------------------------------
  {
    id: 'en-c21-neologisms-blends',
    title: 'واژه‌سازی نوین: آمیخته‌ها، تغییر نقش و پیشوندهای زایا',
    tagline: 'fintech، to spearhead، to greenlight، meta-، pseudo-، quasi-، hyper-',
    level: LEVEL,
    summary:
      'زبان انگلیسیِ امروز به‌سرعت واژه‌ی تازه می‌سازد: **آمیخته‌ها** (**portmanteaus / blends** مثل **fintech** و **infodemic**)، **تغییر نقش بدون پسوند** (**conversion**: اسم ← فعل مثل **to spearhead**، **to greenlight**، **to benchmark**)، و **پیشوندهای زایا** (**meta-**، **pseudo-**، **quasi-**، **hyper-**).',
    sections: [
      forms(
        'سه موتور واژه‌سازی معاصر',
        'الگوهای تولید واژه‌های تازه در انگلیسی معاصر',
        ['روش', 'الگو', 'نمونه‌ها'],
        [
          [
            'آمیخته‌سازی (Blending)',
            'ترکیب بخش‌هایی از دو واژه',
            'fintech (finance+tech), netizen, infodemic, webinar',
          ],
          [
            'تغییر نقش (Conversion)',
            'فعل‌سازی مستقیم از اسم',
            'to spearhead, to greenlight, to benchmark, to streamline',
          ],
          [
            'پیشوند meta-',
            'فرا / درباره‌ی خودِ آن پدیده',
            'metadata, meta-analysis, meta-commentary',
          ],
          ['پیشوند pseudo-', 'شبه / قلابی (بار منفی)', 'pseudoscience, pseudo-intellectual'],
          [
            'پیشوند quasi-',
            'نیمه / شبیه به (خنثی یا تحلیلی)',
            'quasi-official, quasi-judicial, quasi-autonomous',
          ],
          [
            'پیشوند hyper-',
            'بیش‌ازحد / افراطی',
            'hyper-personalised, hyper-connected, hyper-local',
          ],
        ],
        [
          [
            'She was chosen to spearhead the digital accessibility overhaul.',
            'او برای هدایت بازطراحی دسترس‌پذیری دیجیتال انتخاب شد.',
          ],
          [
            'Executives greenlit the rollout after benchmarking latency across regions.',
            'مدیران پس از محک زدن تأخیر در مناطق مختلف، چراغ سبز انتشار را دادند.',
          ],
          [
            'The panel dismissed the claim as pseudoscience dressed in technical jargon.',
            'هیئت داوران این ادعا را شبه‌علمی در لباس اصطلاحات فنی دانست.',
          ],
        ],
        'تفاوت pseudo- و quasi-',
        '**pseudo-** معمولاً بار انتقادی دارد و یعنی «قلابی یا ادعایی» (**pseudoscience**). در مقابل **quasi-** لحن تحلیلی و رسمی دارد و یعنی «از جهاتی شبیه به» (**a quasi-independent regulator**).',
      ),
      mistakes(
        '✗ The board greenlighted / greenlit?  ✓ هر دو رایج‌اند (greenlit در خبرنویسی و greenlighted در انگلیسی رسمی)',
        '✗ pseudo-judicial (به‌جای نهاد شبه‌قضایی قانونی)  ✓ quasi-judicial',
        '✗ to spearhead to a project  ✓ to spearhead a project (فعل متعدی بی‌حرف‌اضافه)',
      ),
    ],
    related: ['en-c21-subtle-synonyms', 'en-b22-prefixes-suffixes', 'en-b22-word-families'],
    sources: [S.blend, S.conversion],
  },
  {
    id: 'en-c21-subtle-synonyms',
    title: 'ظرافت مترادف‌ها: معنای پایه در برابر بار معنایی',
    tagline:
      'frugal/stingy، assertive/pushy، renowned/notorious، candid/blunt، meticulous/pedantic',
    level: LEVEL,
    summary:
      'دو واژه ممکن است **معنای پایه‌ی (denotation)** تقریباً یکسانی داشته باشند، اما **بار معنایی و داوریِ (connotation)** کاملاً متفاوتی بسازند. انتخاب اشتباه در این جفت‌ها لحن تحسین را ناخواسته به توهین تبدیل می‌کند.',
    sections: [
      forms(
        'جفت‌های کلیدی مثبت و منفی',
        'مقایسه‌ی بار معنایی در مترادف‌های نزدیک',
        ['مثبت / سنجیده', 'منفی / انتقادی', 'معنای پایه'],
        [
          ['frugal', 'stingy', 'کم‌خرج و محتاط در پول'],
          ['assertive', 'pushy', 'پیگیر و قاطع در بیان خواسته'],
          ['renowned', 'notorious', 'بسیار شناخته‌شده'],
          ['candid', 'blunt', 'رک و بی‌پرده در گفتار'],
          ['meticulous', 'pedantic', 'بسیار دقیق در جزئیات'],
          ['curious', 'nosy', 'کنجکاو درباره‌ی امور'],
        ],
        [
          [
            'A frugal startup extends its runway; a stingy one starves product quality.',
            'استارتاپ صرفه‌جو عمر مالی‌اش را زیاد می‌کند؛ استارتاپ خسیس کیفیت محصول را می‌خشکاند.',
          ],
          [
            'Her candid assessment was welcome, even though some found his tone too blunt.',
            'ارزیابی صریح او خوشایند بود، هرچند عده‌ای لحن آن آقا را زیادی بی‌پرده دانستند.',
          ],
          [
            'The lab is renowned for precision, not notorious for missed deadlines.',
            'آزمایشگاه به دقت مشهور است، نه به بدنامیِ جا ماندن از مهلت‌ها.',
          ],
        ],
        'تله‌ی notorious',
        'واژه‌ی **notorious** همیشه معنای **بدنام** دارد (برای کیفیت منفی یا دردسرساز). برای شهرت مثبت از **renowned**، **celebrated** یا **acclaimed** استفاده کن.',
      ),
      mistakes(
        '✗ She is notorious for her kindness.  ✓ She is renowned for her kindness.',
        '✗ Our pedantic designer makes every pixel shine. (اگر قصد تحسین داری)  ✓ Our meticulous designer makes every pixel shine.',
        '✗ Be pushy in negotiations. (لحن منفی دارد)  ✓ Be assertive in negotiations.',
      ),
    ],
    related: ['en-c21-neologisms-blends', 'en-c21-register-shift', 'en-b22-confusable-words'],
    sources: [S.connotation],
  },
];
