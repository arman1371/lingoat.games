import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic, Section } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-c1-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});

const S = {
  cohesion: wp('Cohesion_(linguistics)', 'Cohesion (linguistics)'),
  anaphora: wp('Anaphora_(linguistics)', 'Anaphora (linguistics)'),
  ellipsis: wp('Ellipsis_(linguistics)', 'Ellipsis (linguistics)'),
  gapping: wp('Gapping', 'Gapping'),
  vpEllipsis: wp('Verb_phrase_ellipsis', 'Verb phrase ellipsis'),
  locative: wp('Locative_inversion', 'Locative inversion'),
  inversion: wp('Inversion_(linguistics)', 'Inversion (linguistics)'),
  saInversion: wp('Subject%E2%80%93auxiliary_inversion', 'Subject–auxiliary inversion'),
  passive: wp('English_passive_voice', 'English passive voice'),
  causative: wp('Causative', 'Causative'),
  ergative: wp('Labile_verb', 'Labile verb'),
  conditional: wp('English_conditional_sentences', 'English conditional sentences'),
  counterfactual: wp('Counterfactual_conditional', 'Counterfactual conditional'),
  extraposition: wp('Extraposition', 'Extraposition'),
  dummyPronoun: wp('Dummy_pronoun', 'Dummy pronoun'),
  existential: wp('Existential_clause', 'Existential clause'),
  postpositive: wp('Postpositive_adjective', 'Postpositive adjective'),
  compoundMod: wp('Compound_modifier', 'Compound modifier'),
  preposition: wp('Preposition_and_postposition', 'Preposition and postposition'),
  adverb: wp('Sentence_adverb', 'Sentence adverb'),
  hedge: wp('Hedge_(linguistics)', 'Hedge (linguistics)'),
  politeness: wp('Politeness_theory', 'Politeness theory'),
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
 * English C1.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENC12_TOPICS: GrammarTopic[] = [
  // ---- unit 1: Flow & Cohesion -----------------------------------------------------------------
  {
    id: 'en-c12-reference-chains',
    title: 'زنجیره‌ی ارجاع: the former / the latter و اسم‌های پوسته',
    tagline: 'اولی و دومی، چنین اقدام‌هایی، این روند …',
    level: LEVEL,
    summary:
      'برای پیوسته کردن متن دانشگاهی بدون تکرار ملال‌آور، از **the former** (مورد اول) و **the latter** (مورد دوم)، **such + اسم** (چنین …) و **اسم‌های پوسته‌ای** (shell nouns) مانند **this trend**، **such measures** و **this phenomenon** استفاده می‌کنیم تا کل ایده‌ی جمله‌ی قبل را در یک عبارت جمع کنیم.',
    sections: [
      forms(
        'ابزارهای ارجاع در متن',
        'پیوند جمله‌ها با ارجاع و اسم‌های پوسته',
        ['ابزار', 'کاربرد', 'مثال'],
        [
          [
            'the former / the latter',
            'اشاره به اولی و دومی از دو مورد',
            'We compared loans and grants; the former add debt, whereas the latter do not.',
          ],
          [
            'such + اسم جمع / غیرقابل‌شمارش',
            'ارجاع به نوعی که پیش‌تر توضیح داده شده',
            'Such measures rarely fix structural inequality.',
          ],
          [
            'such + a/an + اسم مفرد',
            'ارجاع به یک مورد خاص از همان جنس',
            'Such an approach demands careful fieldwork.',
          ],
          [
            'this / these + اسم پوسته',
            'جمع‌بندی کل جمله‌ی قبل در یک برچسب',
            'Enrolment dropped by 12%; this trend worried the dean.',
          ],
          [
            'the said / the aforementioned',
            'ارجاع بسیار رسمی در متن‌های اداری و حقوقی',
            'The aforementioned study examined four cohorts.',
          ],
        ],
        [
          [
            'Both lecture notes and seminar recordings are online; the latter are captioned.',
            'هم جزوه‌های درس و هم فایل‌های ضبط‌شده‌ی سمینار آنلاین‌اند؛ دومی‌ها زیرنویس دارند.',
          ],
          [
            'Many students now edit essays with automated tools, a phenomenon that divides lecturers.',
            'بسیاری از دانشجویان اکنون مقاله‌ها را با ابزارهای خودکار ویرایش می‌کنند؛ پدیده‌ای که استادان را دو دسته کرده است.',
          ],
          [
            'These findings challenge the earlier hypothesis.',
            'این یافته‌ها فرضیه‌ی پیشین را به چالش می‌کشند.',
          ],
        ],
        'انتخاب اسم پوسته‌ی مناسب',
        'وقتی به‌جای **This is worrying** می‌گویی **This trend is worrying** یا **This discrepancy is worrying**، هم ابهام **this** برطرف می‌شود و هم زاویه‌ی دیدت را نشان می‌دهی. توجه کن که **the former / the latter** فقط برای **دو مورد** به کار می‌روند، نه سه مورد یا بیشتر.',
      ),
      mistakes(
        '✗ Such a measures are expensive.  ✓ Such measures are expensive. (قبل از جمع a نمی‌آید)',
        '✗ Three campuses were inspected; the latter was largest.  ✓ … the last was largest. (the latter فقط برای دو مورد است)',
        '✗ The former refer to funding.  ✓ The former refers to funding. (با مرجع مفرد، فعل مفرد می‌آید)',
      ),
    ],
    related: ['en-c12-textual-ellipsis', 'en-b22-ellipsis-substitution', 'en-b22-nominalisation'],
    sources: [S.cohesion, S.anaphora],
  },
  {
    id: 'en-c12-textual-ellipsis',
    title: 'حذف متنی: gapping، حذف بعد از to و not so much X as Y',
    tagline: 'کوتاه، دقیق و بدون تکرار اضافی',
    level: LEVEL,
    summary:
      'در متن پیشرفته، واژه‌هایی را که از بافت کاملاً روشن‌اند حذف می‌کنیم: **gapping** (حذف فعل در بند دوم)، **حذف بعد از to** (I’d love to)، **حذف گروه فعلی** پس از فعل کمکی (and so did he / though she didn’t) و ساختار **not so much X as Y** برای اصلاح و دقیق‌تر کردن بیان.',
    sections: [
      forms(
        'الگوهای حذف و مقایسه',
        'انواع حذف متنی در سطح C1',
        ['الگو', 'ساختار', 'مثال'],
        [
          [
            'Gapping (حذف فعل)',
            'فاعل ۱ + فعل + مفعول ۱، و فاعل ۲ + مفعول ۲',
            'Sara drafted the abstract, and Amir the methodology.',
          ],
          [
            'To-ellipsis (حذف بعد از to)',
            'فعل + to (بدون تکرار مصدر)',
            'She urged me to apply, so I intend to.',
          ],
          [
            'حذف گروه فعلی (VP ellipsis)',
            'فعل کمکی بدون فعل اصلی',
            'He finished the review early, even though I hadn’t.',
          ],
          [
            'not so much X as Y',
            'تصحیح برچسب: نه آن‌قدر X بلکه Y',
            'The delay was not so much a failure as a precaution.',
          ],
          [
            'حذف فاعل و be در بند قیدی',
            'when / while / if / though + صفت یا اسم مفعول',
            'Though brief, the paper reshaped the debate.',
          ],
        ],
        [
          [
            'The first lab tested soil samples, and the second water samples.',
            'آزمایشگاه اول نمونه‌های خاک را بررسی کرد و دومی نمونه‌های آب را.',
          ],
          [
            'We didn’t attend the symposium, though we had hoped to.',
            'در همایش شرکت نکردیم، هرچند امیدوار بودیم شرکت کنیم.',
          ],
          [
            'Her critique was not so much hostile as remarkably blunt.',
            'نقد او نه آن‌قدر خصمانه که به‌طرزی چشمگیر صریح بود.',
          ],
        ],
        'مراقب فعل کمکی و be باش',
        'در حذف بعد از **to**، اگر فعل حذف‌شده **be** باشد معمولاً آن را نگه می‌داریم: **He isn’t ready, though he claims to be.** همچنین در **not so much X as Y** دو بخش **X** و **Y** باید از نظر دستوری هم‌تراز باشند (دو اسم، دو صفت یا دو عبارت حرف اضافه‌ای).',
      ),
      mistakes(
        '✗ She isn’t a tutor, though she pretends to.  ✓ She isn’t a tutor, though she pretends to be.',
        '✗ It is not so much expensive than impractical.  ✓ It is not so much expensive as impractical.',
        '✗ I meant to go, but I couldn’t to.  ✓ I meant to go, but I couldn’t. (بعد از modal حرف to نمی‌آید)',
      ),
    ],
    related: [
      'en-c12-reference-chains',
      'en-b22-ellipsis-substitution',
      'en-b21-participle-clauses',
    ],
    sources: [S.ellipsis, S.gapping, S.vpEllipsis],
  },

  // ---- unit 2: Place, Movement & Style ---------------------------------------------------------
  {
    id: 'en-c12-locative-inversion',
    title: 'وارونگی مکانی و حرکتی: On the hill stood… و Here comes…',
    tagline: 'آغاز جمله با مکان یا جهت برای فضاسازی و تأکید',
    level: LEVEL,
    summary:
      'وقتی عبارت مکان یا جهت در آغاز جمله می‌آید، می‌توانیم فعل حالتی یا حرکتی را بدون **do/does/did** پیش از **فاعل اسمی** بیاوریم: **On the hill stood an old abbey.**، **Out rushed the crowd.**، **Here comes the train.**، **Attached is the file.** اما اگر فاعل **ضمیر** باشد، وارونگی انجام نمی‌شود: **Here he comes.**',
    sections: [
      forms(
        'انواع وارونگی مکانی و حرکتی',
        'ساختار وارونگی مکانی و استثنای ضمیر',
        ['الگو', 'ساختار', 'مثال'],
        [
          [
            'مکان + فعل حالتی + فاعل',
            'عبارت مکان + stand / lie / sit / hang / be + اسم',
            'Beyond the river lay a quiet valley.',
          ],
          [
            'جهت + فعل حرکتی + فاعل',
            'Out / Down / In / Away / Up + فعل ساده + اسم',
            'Out burst the readers into the courtyard.',
          ],
          [
            'Here / There + فعل + فاعل اسمی',
            'Here / There + comes / goes / is + اسم',
            'Here comes the keynote speaker.',
          ],
          [
            'استثنای ضمیر (بدون وارونگی)',
            'Here / There / Out + ضمیر + فعل',
            'There she goes. / Away they ran.',
          ],
          [
            'وجه وصفی + be + فاعل',
            'Attached / Enclosed / Standing… + be + اسم',
            'Attached is the revised chapter.',
          ],
        ],
        [
          [
            'At the centre of the library stood a spiral staircase.',
            'در مرکز کتابخانه یک راه‌پله‌ی مارپیچ قرار داشت.',
          ],
          ['Down came the heavy velvet curtain.', 'پرده‌ی سنگین مخملی پایین آمد.'],
          [
            'Standing by the archway was an elderly archivist.',
            'کنار طاق‌نما یک بایگان سالخورده ایستاده بود.',
          ],
        ],
        'تفاوت با وارونگی منفی',
        'در وارونگی منفی (**Never did I…**) از **فعل کمکی** استفاده می‌کنیم، اما در وارونگی مکانی خود **فعل اصلی** (stood، lay، rushed، comes) پیش از فاعل اسمی می‌آید و **do/did** اضافه نمی‌شود. همچنین فعل با **فاعلِ پس از خود** از نظر مفرد و جمع مطابقت می‌کند: **On the desk lie two letters.**',
      ),
      mistakes(
        '✗ Here comes he at last.  ✓ Here he comes at last. (با ضمیر وارونه نمی‌شود)',
        '✗ On the hill did stand a castle.  ✓ On the hill stood a castle. (did لازم نیست)',
        '✗ Enclosed are the signed contract.  ✓ Enclosed is the signed contract. (contract مفرد است)',
      ),
    ],
    related: ['en-c12-comparative-inversion', 'en-b22-negative-inversion', 'en-b22-fronting'],
    sources: [S.locative, S.inversion],
  },
  {
    id: 'en-c12-comparative-inversion',
    title: 'وارونگی مقایسه‌ای و سبکی: as did…، than were…، so does…',
    tagline: 'همان‌طور که …، بیش از آنچه …، و نثر ادبی',
    level: LEVEL,
    summary:
      'در نثر رسمی و ادبی، پس از **as** و **than** می‌توانیم فعل کمکی یا **be** را پیش از **فاعل اسمی** بیاوریم: **as did her mentor**، **more poems than were published**. همین وارونگی پس از **so / neither / nor** (so does، neither did) و قید **Little** در روایت ادبی نیز دیده می‌شود.',
    sections: [
      forms(
        'الگوهای وارونگی مقایسه‌ای و سبکی',
        'as، than، so / neither و Little در نثر رسمی',
        ['نشانه', 'ساختار', 'مثال'],
        [
          [
            'as + فعل کمکی + فاعل',
            'تطبیق با جمله‌ی قبل (رسمی)',
            'The preface drew praise, as did the epilogue.',
          ],
          [
            'than + فعل کمکی / be + فاعل',
            'مقایسه‌ی رسمی با فاعل اسمی',
            'Fewer letters survived than were originally written.',
          ],
          [
            'so + فعل کمکی + فاعل',
            'همراهی با جمله‌ی مثبت',
            'The trilogy captivated critics, and so did the film.',
          ],
          [
            'neither / nor + فعل کمکی + فاعل',
            'همراهی با جمله‌ی منفی',
            'He never sought fame, nor did he expect it.',
          ],
          [
            'Little + did / does + فاعل + فعل ساده',
            'تأکید ادبی: اصلاً خبر نداشت که …',
            'Little did the narrator suspect what awaited him.',
          ],
        ],
        [
          [
            'Her early essays broke with convention, as did her later novels.',
            'مقاله‌های اولیه‌ی او سنت‌شکن بودند، همان‌طور که رمان‌های بعدی‌اش.',
          ],
          [
            'The archive held more notebooks than had been catalogued.',
            'بایگانی دفترچه‌های بیشتری از آنچه فهرست شده بود در خود داشت.',
          ],
          [
            'The hero did not flinch, neither did his companions.',
            'قهرمان جا نخورد و همراهانش هم همین‌طور.',
          ],
        ],
        'انتخاب فعل کمکی درست',
        'فعل کمکی پس از **as**، **so** و **neither** باید با زمان و ساختار جمله‌ی اول هماهنگ باشد: اگر جمله‌ی اول گذشته‌ی ساده است از **did**، اگر **was/were** دارد از **was/were** و اگر **have/had** دارد از همان کمکی استفاده کن. با فاعل **ضمیر** بعد از **as** معمولاً ترتیب عادی می‌آید: **as she did**.',
      ),
      mistakes(
        '✗ The poem moved readers, as the novel did moved them.  ✓ … as did the novel.',
        '✗ She rarely gave interviews, and so did her editor.  ✓ … and neither did her editor. (rarely منفی است)',
        '✗ Little did he knew the truth.  ✓ Little did he know the truth. (بعد از did فعل ساده می‌آید)',
      ),
    ],
    related: ['en-c12-locative-inversion', 'en-b22-negative-inversion', 'en-b12-so-neither'],
    sources: [S.saInversion, S.inversion],
  },

  // ---- unit 3: Advanced Passive ----------------------------------------------------------------
  {
    id: 'en-c12-passive-patterns',
    title: 'الگوهای پیشرفته‌ی مجهول: have/get، need + -ing و be to be',
    tagline: 'تجربه‌ی ناخواسته، نیاز به انجام و دستور رسمی',
    level: LEVEL,
    summary:
      'فراتر از مجهول ساده، انگلیسی سه الگوی کلیدی دارد: ۱) **have/get + مفعول + اسم مفعول / -ing** برای تجربه‌های ناخواسته یا به جریان انداختن کار؛ ۲) **need / require / want + -ing** با معنای مجهول؛ ۳) **be + to be + اسم مفعول** برای دستور، مقررات و برنامه‌ی رسمی.',
    sections: [
      forms(
        'سه الگوی پیشرفته‌ی مجهول',
        'have/get، need + -ing و be to be',
        ['ساختار', 'کاربرد و معنا', 'مثال'],
        [
          [
            'have + مفعول + اسم مفعول (تجربه)',
            'اتفاق ناخواسته برای کسی',
            'The defendant had his passport seized.',
          ],
          [
            'get + مفعول + اسم مفعول',
            'به سرانجام رساندن یا اتفاق (کمی محاوره‌ای‌تر)',
            'We must get the affidavit notarised today.',
          ],
          [
            'have / get + مفعول + -ing',
            'تحمل وضعیت یا به کار انداختن چیزی',
            'I won’t have witnesses shouting in court.',
          ],
          [
            'need + -ing (= need to be + pp)',
            'نیاز به تعمیر، بررسی یا اصلاح',
            'This statute urgently needs amending.',
          ],
          [
            'be + to be + اسم مفعول',
            'دستور، حکم یا مقرره‌ی رسمی',
            'All exhibits are to be sealed immediately.',
          ],
        ],
        [
          [
            'Several citizens had their bank accounts frozen during the inquiry.',
            'چند شهروند در جریان تحقیق حساب‌های بانکی‌شان مسدود شد.',
          ],
          [
            'The appeal documents need checking before the filing deadline.',
            'مدارک تجدیدنظر پیش از مهلت ثبت نیاز به بررسی دارند.',
          ],
          [
            'No confidential records are to be removed from the chamber.',
            'هیچ سند محرمانه‌ای نباید از تالار خارج شود.',
          ],
        ],
        'تفاوت have + O + pp در خدمت و تجربه',
        'جمله‌ی **She had her lock changed** یعنی خودش خواست قفل را عوض کنند (خدمت)، اما **She had her briefcase stolen** یعنی کیفش را دزدیدند (تجربه‌ی ناخواسته). همچنین **need + -ing** هم‌ارز **need to be + pp** است و هرگز به‌شکل **need to + -ing** به کار نمی‌رود.',
      ),
      mistakes(
        '✗ The clause needs to revising.  ✓ The clause needs revising. / needs to be revised.',
        '✗ All reports are to submit by Friday.  ✓ All reports are to be submitted by Friday.',
        '✗ He had stolen his wallet on the train.  ✓ He had his wallet stolen on the train. (مفعول قبل از اسم مفعول می‌آید)',
      ),
    ],
    related: ['en-c12-ergative-verbs', 'en-b12-have-something-done', 'en-b21-causatives'],
    sources: [S.passive, S.causative],
  },
  {
    id: 'en-c12-ergative-verbs',
    title: 'فعل‌های ارگاتیو: The door opened و Sales increased',
    tagline: 'وقتی مفعول فاعل می‌شود، بی‌نیاز از مجهول',
    level: LEVEL,
    summary:
      'فعل‌های **ارگاتیو** (ergative / labile verbs) دو نقش دارند: در حالت متعدی فاعل کار را انجام می‌دهد (**The judge adjourned the trial**)، اما وقتی می‌خواهیم روی خودِ تغییر تمرکز کنیم بدون ذکر عامل، مفعول را فاعل می‌کنیم و فعل **معلوم** می‌ماند (**The trial adjourned**)، بدون اینکه مجهول بسازیم.',
    sections: [
      forms(
        'فعل‌های ارگاتیو پرکاربرد',
        'کاربرد متعدی در برابر کاربرد ارگاتیو (بدون مجهول)',
        ['دسته', 'متعدی (با عامل)', 'ارگاتیو (تمرکز بر تغییر)'],
        [
          ['تغییر وضعیت', 'The blast shattered the window.', 'The window shattered.'],
          ['شروع و پایان', 'Police broke up the rally.', 'The rally broke up.'],
          ['آمار و روندها', 'Reforms reduced waiting times.', 'Waiting times dropped / increased.'],
          ['حرکت و باز/بسته شدن', 'The bailiff opened the doors.', 'The doors opened slowly.'],
          ['تغییر فیزیکی', 'Heat melted the wax seal.', 'The wax seal melted.'],
        ],
        [
          [
            'Tensions escalated rapidly after the verdict was leaked.',
            'پس از درز کردن حکم، تنش‌ها به‌سرعت بالا گرفت.',
          ],
          [
            'The committee dissolved once its mandate expired.',
            'کمیته به محض پایان مأموریتش منحل شد.',
          ],
          [
            'His alibi collapsed under cross-examination.',
            'بهانه‌ی نبودنش در محل جرم زیر بازجویی متقابل فرو ریخت.',
          ],
        ],
        'ارگاتیو یا مجهول؟',
        'وقتی **عامل انسانی یا قانونی** مهم است یا می‌خواهی بگویی کسی عمداً کاری کرده، از **مجهول** استفاده کن (**The door was opened by the guard**). وقتی تغییر به‌نظر **خودبه‌خودی** می‌رسد یا فقط روند برایت مهم است، شکل ارگاتیو طبیعی‌تر است (**The door opened**). فعل‌هایی مثل **happen، occur، collapse، vanish** اصلاً مجهول نمی‌شوند.',
      ),
      mistakes(
        '✗ The accident was happened at midnight.  ✓ The accident happened at midnight. (happen مجهول نمی‌شود)',
        '✗ Crime rates were increased last year.  ✓ Crime rates increased last year.',
        '✗ The meeting was broke up early.  ✓ The meeting broke up early. (یا was broken up by police)',
      ),
    ],
    related: ['en-c12-passive-patterns', 'en-b11-passive', 'en-b21-passive-reporting'],
    sources: [S.ergative, S.passive],
  },

  // ---- unit 4: Beyond If -----------------------------------------------------------------------
  {
    id: 'en-c12-conditional-alternatives',
    title: 'جایگزین‌های if: but for، supposing، on condition that',
    tagline: 'شرط‌های دقیق و رسمی بدون کلمه‌ی if',
    level: LEVEL,
    summary:
      'در بحث‌های رسمی و تحلیلی، به‌جای **if** از عبارت‌های دقیق‌تر استفاده می‌کنیم: **but for / without + اسم** (اگر … نبود)، **were it not for** (حال) و **had it not been for** (گذشته)، **supposing / assuming (that)** (فرض کنیم)، **on condition that** (به‌شرط اینکه) و **in the event of + اسم** (در صورت وقوع).',
    sections: [
      forms(
        'ساختارهای جایگزین if',
        'شرط با گروه اسمی و با جمله‌واره',
        ['عبارت', 'دنباله‌ی دستوری', 'مثال'],
        [
          [
            'But for / Without',
            '+ گروه اسمی (نتیجه با would / would have)',
            'But for the glacier melt, the valley would remain dry.',
          ],
          [
            'Were it not for',
            '+ گروه اسمی (خیالیِ حال)',
            'Were it not for coral reefs, coastlines would erode faster.',
          ],
          [
            'Had it not been for',
            '+ گروه اسمی (خیالیِ گذشته)',
            'Had it not been for the pact, emissions would have doubled.',
          ],
          [
            'Supposing / Assuming (that)',
            '+ جمله‌واره (فرض برای بحث)',
            'Assuming that funding arrives, the grid will upgrade.',
          ],
          [
            'On condition that',
            '+ جمله‌واره (شرط سخت‌گیرانه)',
            'Loans are approved on condition that firms cut waste.',
          ],
          [
            'In the event of',
            '+ گروه اسمی / -ing (رسمی، برای هشدار)',
            'In the event of a drought, rationing begins automatically.',
          ],
        ],
        [
          [
            'Supposing sea levels rose by a metre, how would port cities adapt?',
            'فرض کنیم سطح دریا یک متر بالا بیاید؛ شهرهای بندری چطور سازگار می‌شوند؟',
          ],
          [
            'In the event of a wildfire, residents must evacuate northward.',
            'در صورت وقوع آتش‌سوزی جنگلی، ساکنان باید به سمت شمال تخلیه شوند.',
          ],
          [
            'Had it not been for early warnings, casualties would have been far higher.',
            'اگر هشدارهای زودهنگام نبود، تلفات بسیار بیشتر می‌شد.',
          ],
        ],
        'گروه اسمی یا جمله‌واره؟',
        'بعد از **but for**، **without**، **were it not for**، **had it not been for** و **in the event of** همیشه **اسم یا گروه اسمی** می‌آید (نه جمله‌ی کامل). در مقابل، بعد از **on condition that**، **assuming (that)**، **supposing (that)** و **in the event that** جمله‌واره‌ی کامل می‌آید.',
      ),
      mistakes(
        '✗ But for it rained, we would have hiked.  ✓ But for the rain, we would have hiked. (بعد از but for اسم می‌آید)',
        '✗ Had it not been for the treaty, temperatures will rise.  ✓ … temperatures would have risen.',
        '✗ In the event of the power fails, use the stairs.  ✓ In the event of a power failure, use the stairs.',
      ),
    ],
    related: [
      'en-c12-conditional-nuance',
      'en-b22-formal-conditionals',
      'en-b21-mixed-conditionals',
    ],
    sources: [S.conditional, S.counterfactual],
  },
  {
    id: 'en-c12-conditional-nuance',
    title: 'ظرافت‌های شرطی: if + will/would، if + should، even if',
    tagline: 'ادب، میل، احتمال کم و تمایز even if از only if',
    level: LEVEL,
    summary:
      'قاعده‌ی عمومی می‌گوید بعد از **if** از **will/would** استفاده نکن، اما در سطح پیشرفته استثناهای مهمی هست: **if + will/would** برای **درخواست مؤدبانه** یا **میل و امتناع**، **if + should** برای احتمال اندک، **whether or not** برای بی‌تأثیر بودن شرط، و تمایز مهم **even if** (حتی اگر) از **only if** (فقط در صورتی که).',
    sections: [
      forms(
        'ظرافت‌های معنایی در جمله‌های شرطی',
        'if + will/would، if + should، whether or not، even if و only if',
        ['ساختار', 'ظرافت معنایی', 'مثال'],
        [
          [
            'If + فاعل + will (میل / امتناع)',
            'اگر حاضر باشی / اگر همچنان …',
            'If industries won’t cut carbon, regulators must act.',
          ],
          [
            'If + فاعل + would (درخواست مؤدبانه)',
            'درخواست بسیار رسمی و محترمانه',
            'If you would kindly sign the accord, we can close.',
          ],
          [
            'If + فاعل + should (احتمال کم)',
            'اگر احیاناً … پیش بیاید',
            'If the reservoir should run low, backup pumps will start.',
          ],
          [
            'whether … or not',
            'نتیجه در هر دو حالت یکی است',
            'The summit will proceed whether or not they attend.',
          ],
          [
            'even if',
            'حتی اگر (شرط نتیجه را عوض نمی‌کند)',
            'Even if subsidies end, solar remains cheaper.',
          ],
          [
            'only if (+ وارونگی در آغاز جمله)',
            'فقط و فقط در صورتی که',
            'Only if nations cooperate will emissions fall.',
          ],
        ],
        [
          [
            'If you will just wait a moment, the envoy will join us.',
            'اگر لطفاً لحظه‌ای منتظر بمانید، فرستاده به ما ملحق می‌شود.',
          ],
          [
            'Even if we halt deforestation today, recovery will take decades.',
            'حتی اگر جنگل‌زدایی را امروز متوقف کنیم، احیا دهه‌ها طول می‌کشد.',
          ],
          [
            'Only if the treaty is ratified can enforcement begin.',
            'فقط در صورتی که معاهده تصویب شود، اجرا می‌تواند آغاز شود.',
          ],
        ],
        'وارونگی با Only if',
        'وقتی **Only if** در **آغاز جمله** قرار می‌گیرد، بخش **اصلی** جمله (جمله‌ی نتیجه) وارونه می‌شود: **Only if costs fall will buyers switch.** اما اگر وسط جمله بیاید وارونگی نداریم: **Buyers will switch only if costs fall.** همچنین **even if** برای شرط فرضی است، در حالی که **even though** برای واقعیت مسلم.',
      ),
      mistakes(
        '✗ If it will rain tomorrow, we will cancel.  ✓ If it rains tomorrow, we will cancel. (اینجا میل یا درخواست نیست)',
        '✗ Only if we act now we can save the wetlands.  ✓ Only if we act now can we save the wetlands.',
        '✗ I will go even if it’s raining right now (واقعیت قطعی).  ✓ I am going even though it’s raining.',
      ),
    ],
    related: ['en-c12-conditional-alternatives', 'en-b22-only-not-until', 'en-b21-concession'],
    sources: [S.conditional, S.saInversion],
  },

  // ---- unit 5: Preparatory It & There ----------------------------------------------------------
  {
    id: 'en-c12-preparatory-it',
    title: 'ساختار مقدماتی it: find it + صفت + to/that',
    tagline: 'قرار دادن it به‌عنوان مفعول مقدماتی پیش از مصدر یا بند that',
    level: LEVEL,
    summary:
      'وقتی مفعول فعل‌هایی مانند **find، make، consider، deem، feel، think** یا **owe** یک مصدر (**to …**) یا بند **that** است، انگلیسی یک **it مقدماتی** بلافاصله پس از فعل می‌گذارد و عبارت طولانی را به آخر جمله می‌برد: **Doctors find it crucial to track symptoms.** همین الگو در **take it for granted that** و **see to it that** نیز ثابت است.',
    sections: [
      forms(
        'الگوهای مفعول مقدماتی it',
        'فعل + it + صفت/اسم + مصدر یا بند that',
        ['الگو', 'ساختار', 'مثال'],
        [
          [
            'find / consider / deem + it + صفت + to',
            'ارزیابی یک کار',
            'Patients find it hard to follow strict diets.',
          ],
          [
            'make + it + صفت/اسم + to / that',
            'ایجاد امکان یا مانع',
            'New scanners make it possible to spot tumours early.',
          ],
          [
            'owe it to + شخص + to',
            'دین و وظیفه در قبال کسی',
            'We owe it to our bodies to sleep properly.',
          ],
          [
            'take it for granted (that)',
            'چیزی را بدیهی و مسلم فرض کردن',
            'Many people take it for granted that clean water is safe.',
          ],
          [
            'see to it that',
            'مطمئن شدن از انجام کاری',
            'The nurse saw to it that every chart was updated.',
          ],
          [
            'appreciate / hate / love + it + when / if',
            'واکنش به موقعیت با بند شرطی یا زمانی',
            'Patients appreciate it when doctors speak plainly.',
          ],
        ],
        [
          [
            'Nutritionists consider it unwise to skip breakfast entirely.',
            'متخصصان تغذیه حذف کامل صبحانه را غیرعاقلانه می‌دانند.',
          ],
          [
            'Clear labelling makes it easier for shoppers to avoid allergens.',
            'برچسب‌گذاری شفاف باعث می‌شود خریداران راحت‌تر از مواد حساسیت‌زا پرهیز کنند.',
          ],
          [
            'Please see to it that the vaccines stay refrigerated.',
            'لطفاً اطمینان حاصل کنید که واکسن‌ها در یخچال بمانند.',
          ],
        ],
        'چرا it را نمی‌توان حذف کرد؟',
        'در فارسی می‌گوییم «مهم می‌دانم که بخوابم» بدون ضمیر اضافه، اما در انگلیسی حذف **it** پس از **find / make / consider / see to / appreciate** جمله را نادرست می‌کند: همیشه **find it important to…**، **make it clear that…** و **take it for granted that…** بگو.',
      ),
      mistakes(
        '✗ I find difficult to cut out sugar.  ✓ I find it difficult to cut out sugar.',
        '✗ The clinic made possible to book online.  ✓ The clinic made it possible to book online.',
        '✗ Don’t take for granted that you are immune.  ✓ Don’t take it for granted that you are immune.',
      ),
    ],
    related: ['en-c12-existential-there', 'en-b22-it-cleft', 'en-b22-noun-clauses'],
    sources: [S.extraposition, S.dummyPronoun],
  },
  {
    id: 'en-c12-existential-there',
    title: 'ساختارهای وجودی there: There appears to be و There being…',
    tagline: 'فراتر از there is / there are در نثر دقیق',
    level: LEVEL,
    summary:
      'در سطح پیشرفته، **there** علاوه بر **be** با فعل‌های احتیاطی (**appear / seem / happen / tend to be**)، ساختارهای کاربردی (**There is no point / use + -ing**، **There is no need to**)، ساختارهای روایی (**There comes a time when**) و بند وصفی رسمی (**There being + اسم**) به کار می‌رود.',
    sections: [
      forms(
        'ساختارهای پیشرفته‌ی there',
        'تنوع فعل‌ها و عبارت‌ها با there وجودی',
        ['ساختار', 'معنا و کاربرد', 'مثال'],
        [
          [
            'There appears / seems to be',
            'به نظر می‌رسد وجود دارد (مطابقت با اسم بعد)',
            'There appear to be two distinct strains.',
          ],
          [
            'There is likely / bound to be',
            'احتمالاً / حتماً وجود خواهد داشت',
            'There is bound to be some mild fatigue.',
          ],
          [
            'There is no point / use (in) + -ing',
            'فایده‌ای ندارد که …',
            'There is no point taking antibiotics for a virus.',
          ],
          [
            'There comes a time / point when',
            'زمانی می‌رسد که …',
            'There comes a point when rest matters more than exercise.',
          ],
          [
            'There being + اسم، …',
            'بند وصفی رسمی به‌معنای «از آنجا که … وجود دارد/ندارد»',
            'There being no vacant beds, the patient was transferred.',
          ],
        ],
        [
          [
            'There seems to be a strong link between gut health and mood.',
            'به نظر می‌رسد پیوند محکمی میان سلامت روده و خلق‌وخو وجود دارد.',
          ],
          [
            'There is no use panicking before the lab results arrive.',
            'پیش از رسیدن جواب آزمایش، وحشت کردن فایده‌ای ندارد.',
          ],
          [
            'There being little evidence of toxicity, the trial moved to phase two.',
            'از آنجا که شواهد چندانی از سمیت نبود، کارآزمایی وارد مرحله‌ی دوم شد.',
          ],
        ],
        'مطابقت مفرد و جمع و شکل -ing',
        'در **There appear to be several risks** چون **several risks** جمع است، فعل **appear** بدون **s** می‌آید. همچنین پس از **There is no point / There is no use** همیشه فعل **-ing** می‌آید، اما پس از **There is no need** مصدر با **to** می‌آید (**There is no need to fast**).',
      ),
      mistakes(
        '✗ There appears to be many side effects.  ✓ There appear to be many side effects.',
        '✗ There is no point to argue with the diagnosis.  ✓ There is no point arguing with the diagnosis.',
        '✗ It being no doctor on duty, we waited.  ✓ There being no doctor on duty, we waited.',
      ),
    ],
    related: ['en-c12-preparatory-it', 'en-there-is', 'en-b22-hedging'],
    sources: [S.existential, S.dummyPronoun],
  },

  // ---- unit 6: Adjective & Noun Power ----------------------------------------------------------
  {
    id: 'en-c12-postpositive-adjectives',
    title: 'صفت‌های پس‌اسمی: the people involved و matters concerned',
    tagline: 'وقتی صفت پس از اسم می‌آید و معنا را عوض می‌کند',
    level: LEVEL,
    summary:
      'در انگلیسی بیشتر صفت‌ها پیش از اسم می‌آیند، اما دسته‌ای از صفت‌ها **پس از اسم** (postpositive) قرار می‌گیرند: با ضمیرهای نامعین (**something worth noting**)، پس از **only / every / superlative** (**the only route available**)، در لقب‌های ثابت (**the president elect**) و صفت‌هایی مثل **involved، concerned، responsible، present** که جایگاهشان معنا را تغییر می‌دهد.',
    sections: [
      forms(
        'جایگاه صفت و تغییر معنا',
        'صفت‌های پس‌اسمی و مقایسه‌ی پیش‌اسمی با پس‌اسمی',
        ['الگو / صفت', 'پیش از اسم', 'پس از اسم (پس‌اسمی)'],
        [
          [
            'concerned',
            'concerned residents (ساکنان نگران)',
            'the residents concerned (ساکنانِ مربوطه / ذی‌نفع)',
          ],
          [
            'involved',
            'an involved process (فرایندی پیچیده)',
            'the planners involved (برنامه‌ریزانِ درگیر در ماجرا)',
          ],
          [
            'present',
            'the present mayor (شهردار کنونی)',
            'all councillors present (همه‌ی اعضای حاضر در جلسه)',
          ],
          [
            'responsible',
            'a responsible official (مقام مسئولیت‌پذیر)',
            'the official responsible (مقامِ مسئول این خطا)',
          ],
          [
            'available / possible / imaginable',
            'the best available seat',
            'the only green space available',
          ],
          [
            'عبارت‌های ثابت و ضمیرهای نامعین',
            '—',
            'the president elect / attorney general / something worth noting',
          ],
        ],
        [
          [
            'Every architect involved praised the new pedestrian bridge.',
            'هر معماری که درگیر پروژه بود پل عابر جدید را تحسین کرد.',
          ],
          [
            'We explored every funding option imaginable to save the tramway.',
            'هر گزینه‌ی مالیِ قابل‌تصوری را برای نجات خط تراموا بررسی کردیم.',
          ],
          [
            'There is nothing worth salvaging in the derelict warehouse.',
            'در آن انبار متروکه هیچ چیزِ ارزشمند برای نجات دادن باقی نمانده است.',
          ],
        ],
        'چرا صفت بعد از اسم می‌رود؟',
        'بسیاری از صفت‌های پس‌اسمی در واقع شکل کوتاه‌شده‌ی یک جمله‌واره‌ی وصفی‌اند: **the people involved = the people who are involved**. همچنین هر وقت صفت خودش متمم داشته باشد (مثل **worth noting** یا **keen on cycling**) ناچار است بعد از اسم یا ضمیر نامعین بیاید.',
      ),
      mistakes(
        '✗ The concerned residents about the project voted (به معنی ذی‌نفع).  ✓ The residents concerned voted.',
        '✗ A worth noting detail appeared in the plan.  ✓ A detail worth noting appeared in the plan.',
        '✗ The elect mayor took office in May.  ✓ The mayor elect took office in May.',
      ),
    ],
    related: ['en-c12-compound-modifiers', 'en-b21-reduced-relative', 'en-b21-adjective-order'],
    sources: [S.postpositive],
  },
  {
    id: 'en-c12-compound-modifiers',
    title: 'صفت‌های مرکب و خط تیره: well-documented و far-reaching',
    tagline: 'فشرده‌سازی توصیف‌های دقیق با صفت مرکب',
    level: LEVEL,
    summary:
      'صفت مرکب از ترکیب دو یا چند واژه پیش از اسم ساخته می‌شود و با **خط تیره (hyphen)** به هم وصل می‌گردد: **well-documented**، **far-reaching**، **thought-provoking**، **ill-equipped**، **state-of-the-art**، **self-defeating**. در حالت مسندی (پس از فعل **be**) معمولاً خط تیره حذف می‌شود، و ترکیبِ **قیدِ -ly + صفت** خط تیره نمی‌گیرد.',
    sections: [
      forms(
        'الگوهای ساخت صفت مرکب و قواعد خط تیره',
        'انواع صفت مرکب پیش از اسم و پس از فعل',
        ['ساختار', 'پیش از اسم (با خط تیره)', 'پس از فعل / نکته'],
        [
          [
            'قید (بدون -ly) + اسم مفعول',
            'a well-documented study / an ill-equipped clinic',
            'The study is well documented. (بدون خط تیره)',
          ],
          [
            'قید / اسم + وجه وصفی -ing',
            'far-reaching reforms / a thought-provoking talk',
            'Reforms that reach far → far-reaching',
          ],
          [
            'اسم / عدد + اسم (مفرد!)',
            'a ten-year masterplan / a low-carbon district',
            'اسم داخل صفت مرکب جمع بسته نمی‌شود (نه ten-years)',
          ],
          [
            'عبارت چندواژه‌ای',
            'state-of-the-art trams / out-of-date zoning',
            'The trams are state of the art.',
          ],
          [
            'self- + وجه وصفی',
            'a self-defeating policy / a self-sustaining grid',
            'ترکیب‌های self- معمولاً در هر جایگاه خط تیره دارند',
          ],
          [
            'قیدِ -ly + صفت (بدون خط تیره)',
            'a densely populated suburb / a widely admired park',
            'پس از قید ختم به -ly خط تیره نمی‌گذاریم',
          ],
        ],
        [
          [
            'The city launched a far-reaching programme to curb congestion.',
            'شهر برنامه‌ای دامنه‌دار برای مهار ترافیک راه‌اندازی کرد.',
          ],
          [
            'Expanding motorways is often a self-defeating way to reduce traffic.',
            'گسترش بزرگراه‌ها اغلب روشی خودویرانگر برای کاهش ترافیک است.',
          ],
          [
            'Our old drainage network is ill-equipped to handle flash floods.',
            'شبکه‌ی زهکشی قدیمی ما برای مقابله با سیلاب‌های ناگهانی کم‌تجهیز است.',
          ],
        ],
        'عدد + اسم مفرد و قیدهای -ly',
        'دو نکته‌ی طلایی در آزمون‌ها و نگارش حرفه‌ای: ۱) در صفت مرکب عددی، اسم همیشه **مفرد** است (**a five-kilometre cycle lane**، نه five-kilometres)؛ ۲) پس از قیدهایی که به **-ly** ختم می‌شوند (**highly efficient**، **rapidly growing**) خط تیره نمی‌گذاریم.',
      ),
      mistakes(
        '✗ a ten-years housing strategy  ✓ a ten-year housing strategy',
        '✗ a densely-populated neighbourhood  ✓ a densely populated neighbourhood (-ly خط تیره نمی‌گیرد)',
        '✗ a thought-provoked lecture  ✓ a thought-provoking lecture (سخنرانی برانگیزنده‌ی فکر است: فاعلی -ing)',
      ),
    ],
    related: ['en-c12-postpositive-adjectives', 'en-b21-adjective-order', 'en-b22-word-families'],
    sources: [S.compoundMod],
  },

  // ---- unit 7: Prepositional Precision ---------------------------------------------------------
  {
    id: 'en-c12-complex-prepositions',
    title: 'حروف اضافه‌ی مرکب: in light of، in lieu of، with a view to',
    tagline: 'پیوندهای رسمی برای گزارش‌های مالی، حقوقی و اداری',
    level: LEVEL,
    summary:
      'در متن‌های حرفه‌ای و مالی، حروف اضافه‌ی چندکلمه‌ای رابطه‌های منطقی را فشرده و دقیق بیان می‌کنند: **in light of** (با توجه به)، **in lieu of** (به‌جای)، **with a view to + -ing** (به قصدِ)، **on behalf of** (از طرف)، **by virtue of** (به‌موجب)، **at the expense of** (به بهای) و **irrespective of** (صرف‌نظر از).',
    sections: [
      forms(
        'حروف اضافه‌ی مرکب کلیدی',
        'معنا، دنباله‌ی دستوری و کاربرد',
        ['حرف اضافه‌ی مرکب', 'معنای فارسی', 'مثال'],
        [
          ['in light of', 'با توجه به، در پرتوِ', 'In light of the audit, spending was frozen.'],
          [
            'in lieu of',
            'به‌جای (در قرارداد و پرداخت)',
            'Staff received extra leave in lieu of overtime pay.',
          ],
          [
            'with a view to + -ing / اسم',
            'به قصدِ، با هدفِ',
            'They merged divisions with a view to cutting overheads.',
          ],
          [
            'on behalf of',
            'از طرفِ، به نمایندگی از',
            'The trustee signed on behalf of the shareholders.',
          ],
          ['by virtue of', 'به‌موجبِ، به سببِ', 'She sits on the board by virtue of her office.'],
          [
            'at the expense of',
            'به بهایِ، به ضررِ',
            'Short-term gains came at the expense of solvency.',
          ],
          [
            'irrespective of',
            'صرف‌نظر از، بدون توجه به',
            'Interest accrues irrespective of market swings.',
          ],
        ],
        [
          [
            'We restructured the loan with a view to lowering monthly repayments.',
            'وام را با هدف کاهش اقساط ماهانه بازساختار کردیم.',
          ],
          [
            'In light of fresh inflation data, analysts revised their forecasts.',
            'با توجه به داده‌های تازه‌ی تورم، تحلیلگران پیش‌بینی‌هایشان را بازنگری کردند.',
          ],
          [
            'The borrower accepted equity in lieu of cash compensation.',
            'وام‌گیرنده به‌جای غرامت نقدی، سهام پذیرفت.',
          ],
        ],
        'تله‌ی with a view to + -ing',
        'در عبارت **with a view to**، واژه‌ی **to** حرف اضافه است نه نشانه‌ی مصدر؛ بنابراین پس از آن **فعلِ -ing** یا **اسم** می‌آید (**with a view to expanding**، نه with a view to expand). همه‌ی حروف اضافه‌ی مرکب بالا با **گروه اسمی** یا **-ing** می‌آیند، نه با جمله‌ی کامل.',
      ),
      mistakes(
        '✗ with a view to reduce debt  ✓ with a view to reducing debt',
        '✗ in lieu to cash  ✓ in lieu of cash',
        '✗ irrespective to the risk  ✓ irrespective of the risk',
      ),
    ],
    related: ['en-c12-adj-noun-preps', 'en-b22-formal-register', 'en-b22-discourse-markers'],
    sources: [S.preposition],
  },
  {
    id: 'en-c12-adj-noun-preps',
    title: 'حروف اضافه‌ی ثابت پس از صفت و اسم: averse to و discrepancy between',
    tagline: 'انتخاب حرف اضافه‌ی دقیق برای واژگان سطح C1',
    level: LEVEL,
    summary:
      'بسیاری از صفت‌ها و اسم‌های رسمی فقط با یک حرف اضافه‌ی مشخص هم‌نشین می‌شوند: **averse to**، **conducive to**، **tantamount to**، **oblivious to** (همه با **to** + اسم یا **-ing**)، **penchant for**، **implications for** و **discrepancy between**. حفظ واژه همراه حرف اضافه‌اش جلوی خطاهای ظریف را می‌گیرد.',
    sections: [
      forms(
        'هم‌نشینی صفت و اسم با حرف اضافه',
        'صفت‌ها و اسم‌های کلیدی و حرف اضافه‌ی ثابت آن‌ها',
        ['عبارت', 'معنای فارسی', 'مثال'],
        [
          [
            'averse to (+ اسم / -ing)',
            'بیزار از، ریسک‌گریز نسبت به',
            'Pension funds are generally averse to taking speculative bets.',
          ],
          [
            'conducive to (+ اسم / -ing)',
            'مساعد برای، زمینه‌سازِ',
            'Stable inflation is conducive to long-term investment.',
          ],
          [
            'tantamount to (+ اسم / -ing)',
            'هم‌سنگِ، به منزله‌ی',
            'Withholding those figures was tantamount to fraud.',
          ],
          [
            'oblivious to (+ اسم)',
            'بی‌خبر از، بی‌توجه به',
            'Management seemed oblivious to the liquidity crisis.',
          ],
          [
            'a penchant for (+ اسم / -ing)',
            'گرایش یا علاقه‌ی خاص به',
            'The founder had a penchant for risky acquisitions.',
          ],
          [
            'implications for (+ اسم)',
            'پیامدها برای',
            'Higher interest rates have serious implications for mortgages.',
          ],
          [
            'a discrepancy between A and B',
            'مغایرت میان دو چیز',
            'Auditors found a discrepancy between revenue and invoices.',
          ],
        ],
        [
          [
            'High volatility is rarely conducive to steady economic growth.',
            'نوسان بالا به‌ندرت زمینه‌ساز رشد اقتصادی پایدار است.',
          ],
          [
            'Refusing to honour the bond would be tantamount to defaulting.',
            'خودداری از پرداخت اوراق قرضه به منزله‌ی نکول خواهد بود.',
          ],
          [
            'The tax reform has far-reaching implications for small lenders.',
            'اصلاح مالیاتی پیامدهای دامنه‌داری برای وام‌دهندگان کوچک دارد.',
          ],
        ],
        'to حرف اضافه است، نه مصدر!',
        'پس از **averse to**، **conducive to**، **tantamount to** و **oblivious to** اگر فعل بیاید باید شکل **-ing** بگیرد (**tantamount to admitting guilt**، نه tantamount to admit). همچنین توجه کن که **implications** معمولاً با **for** می‌آید، نه **on**.',
      ),
      mistakes(
        '✗ They are averse of risk.  ✓ They are averse to risk.',
        '✗ This climate is conducive for growth.  ✓ This climate is conducive to growth.',
        '✗ Delaying payment is tantamount to default (فعل).  ✓ Delaying payment is tantamount to defaulting.',
      ),
    ],
    related: [
      'en-c12-complex-prepositions',
      'en-b22-advanced-collocations',
      'en-b12-gerund-infinitive',
    ],
    sources: [S.preposition],
  },

  // ---- unit 8: Critique & Evaluation -----------------------------------------------------------
  {
    id: 'en-c12-evaluative-language',
    title: 'زبان نقد و قیدهای ارزیابی: tellingly، ironically، ostensibly',
    tagline: 'داوری ظریف، فاصله‌گذاری و قاب‌بندی نقد',
    level: LEVEL,
    summary:
      'قیدهای نظر (**comment adverbs**) در نقد هنری و تحلیلی، موضع نویسنده را در یک کلمه نشان می‌دهند: **tellingly** (به‌طرزی گویا)، **ironically** (از قضا)، **ostensibly** (در ظاهر)، **purportedly** (بنابر ادعا) و **remarkably** (به‌طرزی چشمگیر). همراه با قاب‌بندی ارزیابانه (**What elevates the film is…**) نقد را عمیق و حرفه‌ای می‌کنند.',
    sections: [
      forms(
        'قیدهای ارزیابی و قاب‌بندی نقد',
        'کاربرد comment adverbs در آغاز یا میان جمله',
        ['قید / عبارت', 'کارکرد در نقد', 'مثال'],
        [
          [
            'Tellingly,',
            'نکته‌ی کوچکی که حقیقت مهمی را لو می‌دهد',
            'Tellingly, the sequel drops the subplot critics disliked.',
          ],
          [
            'Ironically,',
            'تضاد طنزآمیز میان انتظار و نتیجه',
            'Ironically, the low-budget indie outgrossed the blockbuster.',
          ],
          [
            'Ostensibly,',
            'در ظاهر چنین است، اما در باطن چیز دیگری است',
            'Ostensibly a comedy, the play examines grief.',
          ],
          [
            'Purportedly,',
            'بنابر ادعا (با فاصله‌گیری و تردید منتقد)',
            'The script is purportedly drawn from true letters.',
          ],
          [
            'Remarkably / Refreshingly,',
            'تحسینِ شگفت‌زده یا حس تازگی',
            'Refreshingly, the film resists an easy moral.',
          ],
          [
            'Where X falters is… / What elevates X is…',
            'قاب‌بندی نقطه‌ی ضعف یا قوت در نقد',
            'Where the screenplay falters is its rushed finale.',
          ],
        ],
        [
          [
            'Tellingly, not a single reviewer praised the pacing of the final act.',
            'به‌طرزی گویا، حتی یک منتقد هم از ریتم پرده‌ی پایانی تعریف نکرد.',
          ],
          [
            'Ostensibly a heist movie, it functions as a sharp satire of greed.',
            'در ظاهر فیلمی درباره‌ی سرقت است، اما در عمل هجویه‌ای تیز از طمع است.',
          ],
          [
            'Purportedly shot in one continuous take, the scene relies on hidden cuts.',
            'این صحنه که بنابر ادعا در یک پلان پیوسته فیلم‌برداری شده، بر کات‌های پنهان تکیه دارد.',
          ],
        ],
        'جایگاه قید و ویرگول',
        'وقتی قید نظر در **آغاز جمله** می‌آید، کل جمله را ارزیابی می‌کند و پس از آن **ویرگول** می‌گذاریم (**Ironically, the remake felt dated.**). توجه کن که **ostensibly** تقریباً همیشه مقدمه‌ی یک تضاد است («در ظاهر X، اما در واقع Y») و **purportedly** نشان می‌دهد منتقد ادعا را به عهده‌ی خودش نمی‌گیرد.',
      ),
      mistakes(
        '✗ Telling, the director cut the opening scene.  ✓ Tellingly, the director cut the opening scene. (قید لازم است)',
        '✗ Ostensible a drama, it feels like a farce.  ✓ Ostensibly a drama, it feels like a farce.',
        '✗ Remarkably the score works (بدون ویرگول).  ✓ Remarkably, the score works.',
      ),
    ],
    related: ['en-c12-diplomatic-softening', 'en-b22-hedging', 'en-b22-wh-cleft'],
    sources: [S.adverb, S.hedge],
  },
  {
    id: 'en-c12-diplomatic-softening',
    title: 'نرم‌سازی دیپلماتیک: I was wondering if… و With respect…',
    tagline: 'نقد سازنده و مخالفت محترمانه بدون تندی',
    level: LEVEL,
    summary:
      'در جلسه‌های نقد، ویرایش و گفت‌وگوی حرفه‌ای، به‌جای احکام تند از ساختارهای نرم‌کننده استفاده می‌کنیم: **I was wondering if…**، **It might be worth + -ing**، **I’m not entirely convinced that…**، **With respect, I’d beg to differ** و قیدهای تعدیل‌کننده مانند **slightly**، **somewhat** و **a touch**.',
    sections: [
      forms(
        'ابزارهای نقد دیپلماتیک',
        'تبدیل بیان مستقیم به بیان حرفه‌ای و محترمانه',
        ['بیان مستقیم (تند)', 'بیان دیپلماتیک (حرفه‌ای)', 'نکته‌ی ساختاری'],
        [
          [
            'Cut the opening scene.',
            'I was wondering if we might trim the opening scene.',
            'گذشته‌ی استمراری + might برای فاصله‌ی محترمانه',
          ],
          [
            'Change the ending.',
            'It might be worth revisiting the ending.',
            'worth + فعلِ -ing (نه to + فعل)',
          ],
          [
            'That subplot doesn’t work.',
            'I’m not entirely convinced that the subplot works.',
            'منفی کردنِ قید مثبت (not entirely) به‌جای صفت تند',
          ],
          [
            'You’re wrong about the score.',
            'With respect, I’d beg to differ on the score.',
            'عبارت ثابت و بسیار مؤدبانه برای مخالفت',
          ],
          [
            'The dialogue is stiff.',
            'The dialogue feels somewhat / slightly stiff in places.',
            'تعدیل با somewhat / slightly / in places',
          ],
        ],
        [
          [
            'It might be worth tightening the dialogue in the courtroom scene.',
            'شاید بد نباشد گفت‌وگوی صحنه‌ی دادگاه را کمی جمع‌وجورتر کنیم.',
          ],
          [
            'I’m not entirely convinced that the twist earns its emotional weight.',
            'کاملاً قانع نشده‌ام که این چرخش داستانی بار عاطفی‌اش را توجیه کند.',
          ],
          [
            'While the cinematography is striking, the middle act drags slightly.',
            'در حالی که فیلم‌برداری چشمگیر است، پرده‌ی میانی اندکی کش می‌آید.',
          ],
        ],
        'دلیل استفاده از زمان گذشته در ادب انگلیسی',
        'در **I was wondering if you could…** یا **I thought it might help to…** زمان گذشته به گذشته اشاره ندارد؛ بلکه **فاصله‌ی اجتماعی و ادب** می‌سازد. همچنین بعد از **worth** همیشه **-ing** می‌آید (**worth rethinking**، نه worth to rethink).',
      ),
      mistakes(
        '✗ It might be worth to rewrite the finale.  ✓ It might be worth rewriting the finale.',
        '✗ With respect, I beg to differing.  ✓ With respect, I’d beg to differ.',
        '✗ I am not completely disagreeing (مبهم و ناطبیعی).  ✓ I’m not entirely convinced that …',
      ),
    ],
    related: ['en-c12-evaluative-language', 'en-b22-hedging', 'en-b22-formal-register'],
    sources: [S.politeness, S.hedge],
  },
];
