import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic, Section } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-c2-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});

const S = {
  fid: wp('Free_indirect_speech', 'Free indirect speech'),
  inversion: wp('Inversion_(linguistics)', 'Inversion (linguistics)'),
  zeugma: wp('Zeugma_and_syllepsis', 'Zeugma and syllepsis'),
  ellipsis: wp('Ellipsis_(linguistics)', 'Ellipsis (linguistics)'),
  metonymy: wp('Metonymy', 'Metonymy'),
  synecdoche: wp('Synecdoche', 'Synecdoche'),
  oxymoron: wp('Oxymoron', 'Oxymoron'),
  figureOfSpeech: wp('Figure_of_speech', 'Figure of speech'),
  legalEnglish: wp('Legal_English', 'Legal English'),
  shall: wp('Shall_and_will', 'Shall and will'),
  nounPhrase: wp('Noun_phrase', 'Noun phrase'),
  nominalization: wp('Nominalization', 'Nominalization'),
  ukUsDiff: wp(
    'Comparison_of_American_and_British_English',
    'Comparison of American and British English',
  ),
  collectiveNoun: wp('Collective_noun', 'Collective noun'),
  proverb: wp('Proverb', 'Proverb'),
  allusion: wp('Allusion', 'Allusion'),
  latinPhrases: wp('List_of_Latin_phrases_(full)', 'List of Latin phrases'),
  conjunctive: wp('Conjunctive_adverb', 'Conjunctive adverb'),
  counterfactual: wp('Counterfactual_conditional', 'Counterfactual conditional'),
  collocation: wp('Collocation', 'Collocation'),
  compoundModifier: wp('Compound_modifier', 'Compound modifier'),
  concessive: wp('Concessive_clause', 'Concessive clause'),
  quantifier: wp('Quantifier_(linguistics)', 'Quantifier (linguistics)'),
  discourseMarker: wp('Discourse_marker', 'Discourse marker'),
  usage: wp('English_usage_controversies', 'English usage controversies'),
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
 * English C2.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENC22_TOPICS: GrammarTopic[] = [
  // ---- unit 1: Literary Style -------------------------------------------------------------------
  {
    id: 'en-c22-literary-syntax',
    title: 'نحو ادبی: گفتار غیرمستقیم آزاد، وارونگی و حذف',
    tagline: 'چطور نثر ادبی ریتم، زاویه‌دید و فشردگی می‌سازد',
    level: LEVEL,
    summary:
      'در داستان و نثر ادبی، نویسنده از چهار ابزار نحوی کلیدی بهره می‌گیرد: **گفتار غیرمستقیم آزاد** (صدای درونی شخصیت در سوم‌شخص بدون «او فکر کرد»)، **وارونگی شاعرانه و کهن** (جلو آوردن قید مکان یا صفت پیش از فعل)، **زنجیره‌ی وجه وصفی** برای پیوستگی حرکت، و **ایجاز (zeugma و ellipsis)** برای تیز کردن معنا.',
    sections: [
      forms(
        'ابزارهای نحوی نثر ادبی',
        'الگوهای نحو ادبی',
        ['ابزار', 'کارکرد', 'مثال'],
        [
          [
            'Free indirect discourse',
            'بازتاب ذهن شخصیت بدون فعل نقل‌قول و با حفظ زمان گذشته',
            'Could she really abandon the house before dawn? Never.',
          ],
          [
            'Poetic / locative inversion',
            'جلو آوردن قید مکان یا جهت + فعل کامل + فاعل',
            'Down fell the autumn leaves onto the cobblestones.',
          ],
          [
            'Participle chaining',
            'پشت سر هم آوردن بندهای وصفی برای ریتم پیوسته',
            'Turning the key, pausing at the threshold, he stepped inside.',
          ],
          [
            'Zeugma',
            'یک فعل که هم‌زمان یک مفعول عینی و یک مفعول انتزاعی می‌گیرد',
            'She broke his car and his heart in the same week.',
          ],
          [
            'Literary ellipsis',
            'حذف فعل یا بخش تکراری در دو بند متقارن',
            'Some sought wealth; others, merely peace.',
          ],
        ],
        [
          [
            'Across the misty harbour echoed the lonely horn of a ferry.',
            'در سراسر بندر مه‌آلود، بوق تنهای یک کشتی مسافربری طنین انداخت.',
          ],
          [
            'Why had nobody warned her? Tomorrow would be far too late.',
            'چرا هیچ‌کس به او هشدار نداده بود؟ فردا دیگر خیلی دیر بود.',
          ],
          [
            'He held his breath and his temper until the guests departed.',
            'تا رفتن مهمانان، نفسش را در سینه و خشمش را در دل نگه داشت.',
          ],
        ],
        'فاعل ضمیری در وارونگی مکانی',
        'وقتی فاعل **اسم** است، بعد از قید مکان فعل جلوی فاعل می‌آید (**Down came the rain**). اما اگر فاعل **ضمیر** باشد وارونگی نمی‌شود: **Down it came** (نه Down came it). همچنین در زنجیره‌ی وجه وصفی، همه‌ی وجه وصفی‌ها باید به یک فاعل واحد برگردند.',
      ),
      mistakes(
        '✗ Down came it through the roof.  ✓ Down it came through the roof. (ضمیر وارونه نمی‌شود)',
        '✗ Walking along the bridge, the river looked dark.  ✓ Walking along the bridge, she noticed the river looked dark. (وجه وصفی معلق)',
        '✗ He asked could she really leave? (مخلوط کردن نقل‌قول مستقیم و غیرمستقیم)  ✓ Could she really leave? (گفتار غیرمستقیم آزاد)',
      ),
    ],
    related: [
      'en-c22-figurative-devices',
      'en-b22-negative-inversion',
      'en-b21-participle-clauses',
    ],
    sources: [S.fid, S.inversion, S.zeugma, S.ellipsis],
  },
  {
    id: 'en-c22-figurative-devices',
    title: 'آرایه‌های ادبی: مجاز، کنایه، پارادوکس و حسن‌تعبیر',
    tagline: 'فراتر از استعاره و تشبیه در خوانش و نگارش سطح C2',
    level: LEVEL,
    summary:
      'شناخت دقیق آرایه‌ها هم درک متن‌های ادبی و رسانه‌ای را عمیق می‌کند و هم به نوشتار ظرافت می‌دهد: **metonymy** (نامی مرتبط به‌جای مفهوم)، **synecdoche** (جزء به‌جای کل یا برعکس)، **oxymoron** (دو مفهوم متضاد کنار هم)، **euphemism** (بیان نرم‌تر برای موضوع ناخوشایند)، **hyperbole** (اغراق آگاهانه) و **personification** (جان‌بخشی).',
    sections: [
      forms(
        'شش آرایه‌ی کلیدی',
        'آرایه‌های ادبی و بلاغی',
        ['آرایه', 'تعریف', 'مثال'],
        [
          ['Metonymy', 'جایگزینی با چیزی نزدیک و مرتبط', 'The Crown declined to comment.'],
          [
            'Synecdoche',
            'گفتن جزء به‌جای کل (یا کل به‌جای جزء)',
            'All hands on deck before the storm hits.',
          ],
          [
            'Oxymoron',
            'کنار هم گذاشتن دو واژه‌ی متضاد',
            'A deafening silence filled the courtroom.',
          ],
          ['Euphemism', 'جایگزین نرم برای واقعیتی تلخ یا تند', 'The company let fifty workers go.'],
          ['Hyperbole', 'اغراق عمدی برای تأکید یا طنز', 'I have told you a million times.'],
          [
            'Personification',
            'نسبت دادن ویژگی انسانی به چیزهای بی‌جان',
            'The old staircase groaned beneath our feet.',
          ],
        ],
        [
          ['The pen is mightier than the sword.', 'قلم از شمشیر نیرومندتر است. (مجاز مرسل)'],
          ['She bought a sleek new set of wheels.', 'یک ماشین نو و شیک خرید. (مجاز جزء به کل)'],
          [
            'His bitter-sweet memoir captured an entire era.',
            'خاطره‌نگاری تلخ‌وشیرین او یک دوران کامل را ثبت کرد. (پارادوکس واژگانی)',
          ],
        ],
        'تفاوت metonymy و synecdoche',
        'در **synecdoche** رابطه‌ی **جزء و کل** برقرار است: چرخ‌ها (wheels) بخشی از ماشین‌اند و دست‌ها (hands) بخشی از ملوان‌ها. در **metonymy** رابطه از نوع **مجاورت و تداعی** است، نه جزء و کل: «کاخ سفید» یا «تاج» بخشی از دولت نیستند، بلکه نشانه‌ی آن‌اند.',
      ),
      mistakes(
        '✗ “The White House announced” را synecdoche نامیدن  ✓ این metonymy است (مکان به‌جای نهاد).',
        '✗ استفاده از hyperbole در گزارش رسمی یا حقوقی  ✓ در نثر رسمی به جای اغراق، از عدد و لحن دقیق استفاده کن.',
        '✗ اشتباه گرفتن oxymoron با تناقض سهوی  ✓ oxymoron ترکیبی آگاهانه و فشرده مثل open secret یا living dead است.',
      ),
    ],
    related: ['en-c22-literary-syntax', 'en-c22-cultural-allusions', 'en-b22-idioms'],
    sources: [S.metonymy, S.synecdoche, S.oxymoron, S.figureOfSpeech],
  },

  // ---- unit 2: Law & Governance -----------------------------------------------------------------
  {
    id: 'en-c22-legal-structures',
    title: 'ساختارهای حقوقی: shall، whereas، notwithstanding',
    tagline: 'زبان قرارداد، قانون‌گذاری و آیین‌نامه',
    level: LEVEL,
    summary:
      'در انگلیسی حقوقی، واژه‌هایی که در زبان روزمره کهنه یا نادرند نقش فنی دقیق دارند: **shall** الزام قانونی می‌آورد (نه صرفاً آینده)، **whereas** مقدمه‌های قرارداد را می‌چیند، **notwithstanding** یعنی «با وجود»، **pursuant to** یعنی «به موجب»، **subject to** یعنی «مشروط به» و **without prejudice to** یعنی «بدون لطمه به حقوق دیگر».',
    sections: [
      forms(
        'عبارت‌های کلیدی حقوقی',
        'ساختارهای زبان حقوق',
        ['ساختار', 'معنی و کاربرد', 'مثال'],
        [
          [
            'shall + فعل ساده',
            'الزام قانونی (مکلف است)',
            'The lessee shall maintain the premises.',
          ],
          [
            'Whereas …',
            'نظر به اینکه … (بندهای مقدماتی قرارداد)',
            'Whereas the parties wish to collaborate …',
          ],
          [
            'Notwithstanding + اسم',
            'علی‌رغم، با وجود (حتی اگر خلافش باشد)',
            'Notwithstanding Clause 3, liability remains capped.',
          ],
          [
            'Pursuant to + اسم',
            'به موجب، در اجرای',
            'Pursuant to Section 12, an appeal was lodged.',
          ],
          ['Subject to + اسم', 'مشروط به، تابع', 'Approval is subject to board ratification.'],
          [
            'Without prejudice to + اسم',
            'بدون لطمه به (حفظ حقوق دیگر)',
            'Payments are made without prejudice to future claims.',
          ],
        ],
        [
          [
            'Either party shall provide thirty days’ written notice prior to termination.',
            'هر یک از طرفین مکلف است سی روز پیش از فسخ، اخطار کتبی بدهد.',
          ],
          [
            'Notwithstanding any prior oral assurances, this written deed governs.',
            'علی‌رغم هرگونه تضمین شفاهی پیشین، این سند کتبی حاکم است.',
          ],
          [
            'The licence is granted subject to strict compliance with safety norms.',
            'این مجوز مشروط به رعایت دقیق معیارهای ایمنی اعطا می‌شود.',
          ],
        ],
        'چرا بعد از این عبارت‌ها اسم می‌آید؟',
        '**notwithstanding**، **pursuant to**، **subject to** و **without prejudice to** نقش حرف اضافه دارند، بنابراین معمولاً با **گروه اسمی** می‌آیند (نه یک جمله‌ی کامل با فعل صرف‌شده). فقط **whereas** حرف ربط است و با جمله‌ی کامل می‌آید.',
      ),
      mistakes(
        '✗ Pursuant the statute, he filed a claim.  ✓ Pursuant to the statute, he filed a claim.',
        '✗ Notwithstanding of the delay, the contract stands.  ✓ Notwithstanding the delay, the contract stands. (بدون of)',
        '✗ The tenant shall pays the rent on time.  ✓ The tenant shall pay the rent on time. (فعل ساده بعد از shall)',
      ),
    ],
    related: ['en-c22-nominal-density', 'en-b22-formal-register', 'en-b22-mandative-subjunctive'],
    sources: [S.legalEnglish, S.shall],
  },
  {
    id: 'en-c22-nominal-density',
    title: 'فشردگی اسمی و عبارت‌های the extent / degree to which',
    tagline: 'ساختن گروه‌های اسمی چندلایه در نثر حقوقی و حکمرانی',
    level: LEVEL,
    summary:
      'نثر رسمی و حقوقی به‌جای چند جمله‌ی کوتاه، اطلاعات را در یک **گروه اسمی فشرده** با پیش‌وابسته (صفت و وجه وصفی) و پس‌وابسته (عبارت حرف‌اضافه‌ای و بند وصفی) جمع می‌کند. همچنین برای بیان میزان و دامنه در سبک رسمی از **the extent to which** و **the degree to which** استفاده می‌شود.',
    sections: [
      forms(
        'لایه‌های گروه اسمی و the extent to which',
        'فشردگی اسمی',
        ['الگو', 'اجزا', 'مثال'],
        [
          [
            'پیش‌وابسته‌ی چندلایه',
            'قید + اسم مفعول + اسم توصیفی + اسم هسته',
            'a newly enacted municipal zoning ordinance',
          ],
          [
            'پس‌وابسته‌ی حرف‌اضافه‌ای',
            'اسم + of / on / regarding + اسم',
            'the systematic erosion of judicial independence',
          ],
          [
            'the extent to which + بند',
            'میزان و دامنه‌ای که …',
            'The extent to which the ruling binds lower courts is clear.',
          ],
          [
            'the degree to which + بند',
            'درجه‌ای که …',
            'The degree to which oversight succeeds depends on funding.',
          ],
          [
            'to a large / lesser extent',
            'تا حد زیاد / کمتر',
            'Compliance depends, to a large extent, on transparency.',
          ],
        ],
        [
          [
            'The rapidly expanding scope of regulatory oversight alarmed smaller firms.',
            'دامنه‌ی به‌سرعت رو‌به‌گسترش نظارت مقرراتی شرکت‌های کوچک‌تر را نگران کرد.',
          ],
          [
            'Scholars debate the extent to which executive orders may bypass parliament.',
            'پژوهشگران درباره‌ی میزانی که فرمان‌های اجرایی می‌توانند پارلمان را دور بزنند بحث می‌کنند.',
          ],
        ],
        'فعل با اسم هسته مطابقت می‌کند',
        'در گروه‌های اسمی طولانی، فعل را با **اسم هسته** (head noun) هماهنگ کن، نه با آخرین اسمِ پیش از فعل: The rapid **erosion** of democratic safeguards **remains** (نه remain) a concern. همچنین بعد از **the extent / degree** همیشه **to which** می‌آید، نه **to that**.',
      ),
      mistakes(
        '✗ The extent to that the law applies is unclear.  ✓ The extent to which the law applies is unclear.',
        '✗ The degree which voters trust institutions fell.  ✓ The degree to which voters trust institutions fell.',
        '✗ The implementation of these strict new rules have failed.  ✓ The implementation of these strict new rules has failed.',
      ),
    ],
    related: ['en-c22-legal-structures', 'en-b22-nominalisation', 'en-b22-relative-advanced'],
    sources: [S.nounPhrase, S.nominalization],
  },

  // ---- unit 3: Global Englishes -----------------------------------------------------------------
  {
    id: 'en-c22-uk-us-grammar',
    title: 'تفاوت‌های دستوری انگلیسی بریتانیایی و آمریکایی',
    tagline: 'اسم‌های جمع‌نما، gotten، زمان فعل با just/yet و حروف اضافه',
    level: LEVEL,
    summary:
      'اگرچه دستور انگلیسی بریتانیایی و آمریکایی عمدتاً یکسان است، چند تفاوت ظریف در سطح C2 اهمیت دارد: **اسم‌های جمع‌نما** (The team are / is)، شکل **gotten** در آمریکا، کاربرد **گذشته‌ی ساده** با just / already / yet در آمریکا در برابر **حال کامل** در بریتانیا، **have you got / do you have** و حرف اضافه پس از **different**.',
    sections: [
      forms(
        'مقایسه‌ی دستور بریتانیایی و آمریکایی',
        'تفاوت‌های دستوری UK و US',
        ['نکته', 'بریتانیایی (UK)', 'آمریکایی (US)'],
        [
          ['اسم جمع‌نما', 'The team are / is playing well.', 'The team is playing well.'],
          [
            'اسم مفعول get',
            'has got (دریافت/تغییر)',
            'has gotten (دریافت/تغییر) · has got (مالکیت)',
          ],
          ['مالکیت در سؤال', 'Have you got a pen?', 'Do you have a pen?'],
          [
            'با just / already / yet',
            'Have you eaten yet?',
            'Did you eat yet? / Have you eaten yet?',
          ],
          ['حرف اضافه با different', 'different from / to', 'different from / than'],
          [
            'حرف اضافه با زمان/مکان',
            'at the weekend · in hospital',
            'on the weekend · in the hospital',
          ],
        ],
        [
          [
            'UK: The government have announced a new budget. · US: The government has announced a new budget.',
            'دولت بودجه‌ی جدیدی اعلام کرده است.',
          ],
          [
            'UK: She has just finished the manuscript. · US: She just finished the manuscript.',
            'او همین الان دست‌نوشته را تمام کرده است.',
          ],
          [
            'UK: My view is different to yours. · US: My view is different than yours.',
            'دیدگاه من با دیدگاه تو متفاوت است.',
          ],
        ],
        'یکدست بمان',
        'در هر نوشته یا سخنرانی، **یکدستی** مهم‌ترین اصل است: اگر با گونه‌ی بریتانیایی می‌نویسی، املا (colour, organise) و دستور (at the weekend, has got) را همان‌طور نگه دار. **different from** در هر دو گونه کاملاً استاندارد و بی‌ایراد است.',
      ),
      mistakes(
        '✗ در آمریکا: Have you gotten a car? (برای مالکیت)  ✓ Have you got a car? / Do you have a car? (gotten برای مالکیت نیست)',
        '✗ در بریتانیا: The committee has agreed, and they are signing it. (خلط مفرد و جمع در یک بند کوتاه)  ✓ یکدست بمان: has … it یا have … they.',
        '✗ She is in the hospital (در بریتانیا وقتی خودش بیمار است)  ✓ UK: in hospital · US: in the hospital',
      ),
    ],
    related: ['en-c22-uk-us-lexis', 'en-b11-pp-vs-past', 'en-b22-mandative-subjunctive'],
    sources: [S.ukUsDiff, S.collectiveNoun],
  },
  {
    id: 'en-c22-uk-us-lexis',
    title: 'واژه‌های دوپهلو در انگلیسی بریتانیایی و آمریکایی',
    tagline: 'وقتی یک واژه‌ی یکسان دو معنای متفاوت یا متضاد دارد',
    level: LEVEL,
    summary:
      'در سطح پیشرفته چالش واقعی فقط واژه‌هایی مثل lift/elevator نیست؛ بلکه **دوستان دروغین درون‌زبانی** هستند که در بریتانیا و آمریکا معنای متفاوت یا حتی متضاد دارند: **table a motion**، **quite**، **momentarily**، **homely**، **presently** و واژه‌هایی مثل **fortnight**.',
    sections: [
      forms(
        'دوپهلوهای مهم UK و US',
        'تفاوت‌های معنایی و سبکی',
        ['واژه / عبارت', 'معنای بریتانیایی (UK)', 'معنای آمریکایی (US)'],
        [
          ['table a motion', 'طرح کردن روی میز جلسه برای بحث', 'کنار گذاشتن و به تعویق انداختن'],
          ['quite + صفت ملایم', 'نسبتاً، بدک نیست (quite good)', 'خیلی، کاملاً (quite good)'],
          ['momentarily', 'برای لحظه‌ای کوتاه (مدت)', 'تا لحظاتی دیگر، به‌زودی (زمان شروع)'],
          ['homely', 'دنج، گرم و خودمانی (مثبت)', 'ساده و نازیبا، بی‌جلوه (معمولاً برای چهره)'],
          ['presently', 'به‌زودی، تا چند لحظه‌ی دیگر', 'در حال حاضر، اکنون'],
          ['fortnight', 'دو هفته (کاملاً رایج)', 'بسیار نادر / ادبی'],
        ],
        [
          [
            'In London, tabling an amendment opens debate; in Washington, it shelves it.',
            'در لندن، table کردن یک اصلاحیه بحث را باز می‌کند؛ در واشینگتن آن را بایگانی می‌کند.',
          ],
          [
            'The British guest meant “a cosy, homely cottage”, not an unattractive one.',
            'مهمان بریتانیایی منظورش «کلبه‌ای دنج و گرم» بود، نه کلبه‌ای نازیبا.',
          ],
          [
            'The pilot said we would land momentarily—meaning very soon in US English.',
            'خلبان گفت تا لحظاتی دیگر فرود می‌آییم — که در انگلیسی آمریکایی یعنی به‌زودی.',
          ],
        ],
        'تله‌ی quite با صفت‌ها',
        'در بریتانیا **quite** با صفت‌های درجه‌پذیر (quite interesting) اغلب لحن **کاهنده و محتاط** دارد («بد نیست، ولی فوق‌العاده هم نیست»)، در حالی که با صفت‌های حدی (quite impossible, quite right) در هر دو گونه به معنای **کاملاً** است.',
      ),
      mistakes(
        '✗ ترجمه‌ی US “They tabled the bill” به «لایحه را مطرح کردند»  ✓ در آمریکا یعنی بررسی لایحه را متوقف یا به تعویق انداختند.',
        '✗ تعریف کردن از چهره‌ی یک دوست آمریکایی با “homely”  ✓ در آمریکا homely برای چهره بار منفی دارد؛ از warm یا approachable استفاده کن.',
        '✗ استفاده از “fortnight” در مکاتبات روزمره‌ی آمریکایی بدون توضیح  ✓ در مخاطب بین‌المللی “two weeks” روشن‌تر است.',
      ),
    ],
    related: ['en-c22-uk-us-grammar', 'en-b22-confusable-words', 'en-b22-hedging'],
    sources: [S.ukUsDiff],
  },

  // ---- unit 4: Proverbs & Allusions -------------------------------------------------------------
  {
    id: 'en-c22-proverb-grammar',
    title: 'ساختار حذفی در ضرب‌المثل‌های انگلیسی',
    tagline: 'کوتاه‌نویسی، تقارن و شکل‌های کهن در مثل‌ها',
    level: LEVEL,
    summary:
      'ضرب‌المثل‌های انگلیسی برای ماندگاری در ذهن اغلب از **حذف (ellipsis)**، **تقارن دوپاره** و گاهی **دستور کهن** بهره می‌گیرند: **Out of sight, out of mind**، **Easy come, easy go**، **Better safe than sorry**، **The sooner, the better** و **Waste not, want not**.',
    sections: [
      forms(
        'الگوهای نحوی ضرب‌المثل‌ها',
        'دستور ضرب‌المثل‌ها',
        ['الگو', 'ضرب‌المثل', 'معادل یا مفهوم فارسی'],
        [
          ['حذف فاعل و فعل be', 'Out of sight, out of mind.', 'از دل برود هر آنکه از دیده برفت.'],
          ['تقارن بدون فعل کامل', 'Easy come, easy go.', 'بادآورده را باد می‌برد.'],
          ['مقایسه‌ی حذفی', 'Better safe than sorry.', 'احتیاط شرط عقل است.'],
          ['The + تفضیلی، the + تفضیلی', 'The sooner, the better.', 'هرچه زودتر، بهتر.'],
          ['امر منفی کهن (فعل + not)', 'Waste not, want not.', 'اسراف نکن تا محتاج نشوی.'],
          [
            'حذف در جمله‌ی شرطی کوتاه',
            'Nothing ventured, nothing gained.',
            'نابرده رنج گنج میسر نمی‌شود.',
          ],
        ],
        [
          [
            'No pain, no gain; mastery requires steady effort.',
            'نابرده رنج گنج میسر نمی‌شود؛ استادی تلاش پیوسته می‌خواهد.',
          ],
          [
            'Once bitten, twice shy, she checked every clause carefully.',
            'مارگزیده از ریسمان سیاه و سفید می‌ترسد؛ او همه‌ی بندها را دقیق خواند.',
          ],
          ['The more haste, the less speed.', 'عجله کار را کندتر می‌کند.'],
        ],
        'ضرب‌المثل‌ها را تغییر نده',
        'الگوی **Waste not, want not** از انگلیسی کهن باقی مانده و در جمله‌های عادی امروز به جای آن از **Don’t waste** استفاده می‌کنیم. در کاربرد ضرب‌المثل‌ها ساختار ثابتشان را حفظ کن و در نوشتار رسمی زیاده‌روی نکن.',
      ),
      mistakes(
        '✗ Out of the sight, out of the mind.  ✓ Out of sight, out of mind. (بدون the)',
        '✗ More soon, more better.  ✓ The sooner, the better.',
        '✗ Do not waste, do not want (به‌عنوان نقل ضرب‌المثل)  ✓ Waste not, want not.',
      ),
    ],
    related: ['en-c22-cultural-allusions', 'en-b22-ellipsis-substitution', 'en-b22-idioms'],
    sources: [S.proverb, S.ellipsis],
  },
  {
    id: 'en-c22-cultural-allusions',
    title: 'اشارات فرهنگی و ادبی: Achilles’ heel، catch-22 و …',
    tagline: 'فهم ارجاع‌های اسطوره‌ای، تاریخی و ادبی در گفتار و رسانه',
    level: LEVEL,
    summary:
      'در مطبوعات، سخنرانی‌ها و ادبیات انگلیسی، ارجاع به اسطوره‌های یونانی، تاریخ باستان و رمان‌های مشهور یک وضعیت پیچیده را در دو واژه خلاصه می‌کند: **Achilles’ heel**، **Pandora’s box**، **Pyrrhic victory**، **catch-22**، **ivory tower**، **Trojan horse**، **Hobson’s choice** و **red herring**.',
    sections: [
      forms(
        'هشت اشاره‌ی پرکاربرد',
        'اشارات فرهنگی و ادبی',
        ['عبارت', 'ریشه', 'معنا در کاربرد امروز'],
        [
          [
            'Achilles’ heel',
            'اسطوره‌ی آشیل در یونان',
            'تنها نقطه‌ضعف مهلک در فرد یا سامانه‌ای قدرتمند',
          ],
          [
            'Pandora’s box',
            'اسطوره‌ی پاندورا',
            'کاری که زنجیره‌ای از دردسرهای غیرقابل‌کنترل را آزاد می‌کند',
          ],
          [
            'Pyrrhic victory',
            'پیرهوس، پادشاه اپیروس',
            'پیروزی‌ای که هزینه‌اش به‌اندازه‌ی شکست سنگین است',
          ],
          ['catch-22', 'رمان جوزف هلر (۱۹۶۱)', 'بن‌بستی که دو شرط متناقض راه خروج را می‌بندند'],
          ['ivory tower', 'استعاره‌ی ادبی قرن ۱۹', 'انزوای دانشگاهی یا فکری دور از واقعیت روزمره'],
          ['Trojan horse', 'اسب تروا', 'تهدید یا ترفندی پنهان در پوشش هدیه یا ابزار مفید'],
          [
            'Hobson’s choice',
            'توماس هابسون (قرن ۱۷)',
            'انتخاب ظاهری که در واقع فقط «بگیر یا نگیر» است',
          ],
          ['red herring', 'ردپاسازی در شکار', 'موضوع انحرافی برای پرت کردن حواس از اصل مسئله'],
        ],
        [
          [
            'Opening that dispute could unlock a Pandora’s box of competing claims.',
            'باز کردن آن اختلاف می‌تواند درِ جعبه‌ی پاندورایی از ادعاهای متعارض را بگشاید.',
          ],
          [
            'Critics accused the committee of theorising from an ivory tower.',
            'منتقدان کمیته را متهم کردند که از برج عاج نظریه‌پردازی می‌کند.',
          ],
          [
            'The debate over logos was a red herring meant to distract from budget cuts.',
            'بحث درباره‌ی لوگوها ترفندی انحرافی برای پرت کردن حواس از کاهش بودجه بود.',
          ],
        ],
        'تفاوت catch-22 و Hobson’s choice',
        'در **catch-22** دو قاعده همدیگر را نقض می‌کنند (برای گرفتن وام باید سابقه‌ی اعتبار داشته باشی، اما برای ساختن سابقه باید وام بگیری). در **Hobson’s choice** فقط یک گزینه وجود دارد و تنها انتخاب دیگر، هیچ‌چیز نگرفتن است.',
      ),
      mistakes(
        '✗ گفتن “a Pyrrhic victory” برای هر پیروزی سخت  ✓ فقط وقتی پیروزی چنان پرهزینه است که عملاً به سود برنده نیست.',
        '✗ اشتباه نوشتن مالکیت: Achilles heel  ✓ Achilles’ heel (با آپاستروف مالکیت)',
        '✗ استفاده از “red herring” به معنای تهدید پنهان  ✓ تهدید پنهان در پوشش دوست Trojan horse است؛ red herring موضوع انحرافی است.',
      ),
    ],
    related: ['en-c22-proverb-grammar', 'en-c22-figurative-devices', 'en-b22-idioms'],
    sources: [S.allusion],
  },

  // ---- unit 5: Philosophy & Ethics --------------------------------------------------------------
  {
    id: 'en-c22-logical-connectors',
    title: 'پیوندهای منطقی و فلسفی: ergo، vis-à-vis، a priori',
    tagline: 'دقت استدلال در مقاله‌های فلسفی، اخلاقی و علمی',
    level: LEVEL,
    summary:
      'برای نشان دادن رابطه‌ی دقیق میان مقدمه‌ها و نتایج، نثر فلسفی و تحلیلی از پیوندهای دقیق و اصطلاحات لاتین/فرانسوی استفاده می‌کند: **ergo** (بنابراین)، **ipso facto** (به‌خودی‌خود)، **a priori** (پیشینی/پیش از تجربه)، **vis-à-vis** (نسبت به/در قبال)، **conversely** (برعکس)، **by the same token** (به همان قیاس)، **that is to say** (به بیان دیگر) و **mutatis mutandis** (با اعمال تغییرات لازم).',
    sections: [
      forms(
        'کاربرد دقیق پیوندهای منطقی',
        'پیوندها و اصطلاحات منطقی',
        ['عبارت', 'معنی', 'مثال'],
        [
          [
            'ergo',
            'بنابراین (نتیجه‌ی منطقی مستقیم)',
            'All humans are fallible; ergo, no system is infallible.',
          ],
          [
            'ipso facto',
            'به خودی خود، در نتیجه همین واقعیت',
            'Breaking the oath renders him, ipso facto, ineligible.',
          ],
          [
            'a priori',
            'پیشینی، بر پایه‌ی استدلال نه تجربه',
            'We cannot assume a priori that the model is unbiased.',
          ],
          [
            'vis-à-vis',
            'در قبال، در مقایسه یا رابطه‌با',
            'What is the state’s duty vis-à-vis private data?',
          ],
          [
            'conversely',
            'برعکس، در جهت مقابل',
            'High trust lowers costs; conversely, suspicion slows trade.',
          ],
          [
            'by the same token',
            'به همان دلیل، به همان قیاس',
            'Freedom brings choice; by the same token, it brings responsibility.',
          ],
          [
            'that is to say',
            'یعنی، به عبارت دقیق‌تر',
            'The rule is universal—that is to say, no one is exempt.',
          ],
          [
            'mutatis mutandis',
            'با اعمال تغییرات متناسب لازم',
            'The same argument applies, mutatis mutandis, to medical AI.',
          ],
        ],
        [
          [
            'The premise is unsupported; ergo, the ethical conclusion does not follow.',
            'مقدمه بی‌بنیاد است؛ بنابراین، نتیجه‌ی اخلاقی از آن به دست نمی‌آید.',
          ],
          [
            'Rights protect individuals; by the same token, they constrain the majority.',
            'حقوق از افراد محافظت می‌کند؛ به همان قیاس، اکثریت را نیز محدود می‌سازد.',
          ],
        ],
        'نشانه‌گذاری پیوندهای منطقی',
        'پیوندهایی مثل **ergo**، **conversely** و **by the same token** حرف ربط ساده مثل *and* یا *because* نیستند. اگر دو جمله‌ی کامل را به هم وصل می‌کنند، پیش از آن‌ها **نقطه‌ویرگول (؛) یا نقطه** بگذار و بعدشان **ویرگول**.',
      ),
      mistakes(
        '✗ The rule failed, ergo we revised it. (خطای ویرگول)  ✓ The rule failed; ergo, we revised it.',
        '✗ a priori به معنای «مهم‌تر/در اولویت»  ✓ a priori در منطق یعنی «پیش از تجربه» (در برابر a posteriori)، نه «در اولویت».',
        '✗ vis-à-vis + جمله‌ی کامل  ✓ vis-à-vis حرف اضافه است و قبل از گروه اسمی می‌آید: vis-à-vis the new law.',
      ),
    ],
    related: ['en-c22-counterfactual-chains', 'en-b22-discourse-markers', 'en-b22-hedging'],
    sources: [S.latinPhrases, S.conjunctive],
  },
  {
    id: 'en-c22-counterfactual-chains',
    title: 'زنجیره‌های شرطی خلاف واقع: Even had …، Were it to have …',
    tagline: 'سنجش پیامدهای فرضی و اعتبار منطقی استدلال',
    level: LEVEL,
    summary:
      'در اخلاق، حقوق و تحلیل تاریخی، اغلب یک فرض خلاف واقع را در چند لایه بررسی می‌کنیم: **Even had + فاعل + اسم مفعول** (حتی اگر در گذشته …)، **Were + فاعل + to have + اسم مفعول** (اگر فرضاً چنین شده بود …) و **What if + فاعل + were to + فعل ساده** (چه می‌شد اگر …). این ساختارها بدون *if* و با وارونگی ساخته می‌شوند.',
    sections: [
      forms(
        'ساختارهای شرطی چندلایه',
        'زنجیره‌های خلاف واقع',
        ['ساختار', 'کاربرد', 'مثال'],
        [
          [
            'Even had + فاعل + pp',
            'تقابل شدید با شرط گذشته‌ی خلاف واقع',
            'Even had they disclosed the risk, few would have withdrawn.',
          ],
          [
            'Were + فاعل + to have + pp',
            'فرض بسیار رسمی و دور در گذشته',
            'Were the court to have upheld the ban, protests would have escalated.',
          ],
          [
            'What if + فاعل + were to + فعل ساده',
            'آزمون فکری درباره‌ی آینده یا فرض',
            'What if an algorithm were to decide parole?',
          ],
          [
            'Had it not been for + اسم',
            'اگر به خاطر … نبود',
            'Had it not been for whistleblowers, the breach would still be hidden.',
          ],
          [
            'نتیجه‌ی ترکیبی (گذشته → حال)',
            'would / might + فعل ساده (امروز)',
            'Even had the treaty passed, the ocean would still be warming today.',
          ],
        ],
        [
          [
            'Even had the premise been true, the inference would still have been invalid.',
            'حتی اگر مقدمه درست بود، استنتاج باز هم نامعتبر می‌بود.',
          ],
          [
            'Were regulators to have acted a decade ago, trust in the sector would be higher now.',
            'اگر نهادهای ناظر یک دهه پیش اقدام کرده بودند، اعتماد به این بخش اکنون بیشتر بود.',
          ],
        ],
        'آیا if را هم می‌آوریم؟',
        'در شکل وارونه (**Even had she known**، **Were it to happen**) دیگر **if** نمی‌آید؛ خودِ وارونگی جای *if* را می‌گیرد. در صورت منفی، **not** بعد از فاعل می‌آید و مخفف نمی‌شود: **Had they not intervened** (نه Hadn’t they intervened).',
      ),
      mistakes(
        '✗ Even if had they known, they would have stayed.  ✓ Even had they known, they would have stayed.',
        '✗ Hadn’t she warned us, the bridge would have collapsed.  ✓ Had she not warned us, the bridge would have collapsed.',
        '✗ Were it to happened, the crisis would worsen.  ✓ Were it to have happened, the crisis would have worsened.',
      ),
    ],
    related: [
      'en-c22-logical-connectors',
      'en-b22-formal-conditionals',
      'en-b21-mixed-conditionals',
    ],
    sources: [S.counterfactual],
  },

  // ---- unit 6: Aesthetics & Culture -------------------------------------------------------------
  {
    id: 'en-c22-sensory-modifiers',
    title: 'توصیف‌گرهای حسی و نقد هنری: قید + صفت',
    tagline: 'هم‌نشینی‌های دقیق قید و صفت برای نقد اثر هنری',
    level: LEVEL,
    summary:
      'نقد هنری در سطح C2 به جای صفت‌های کلی مثل *very nice* یا *really good* از **هم‌نشینی‌های قید + صفت** دقیق استفاده می‌کند: **painstakingly crafted**، **hauntingly evocative**، **starkly minimalist**، **deeply resonant**، **richly textured** و **subtly nuanced**.',
    sections: [
      forms(
        'هم‌نشینی‌های نقد و زیبایی‌شناسی',
        'توصیف‌گرهای حسی و هنری',
        ['هم‌نشینی', 'معنی', 'مثال'],
        [
          [
            'painstakingly crafted',
            'با دقت و وسواس فراوان ساخته شده',
            'A painstakingly crafted wooden cello',
          ],
          [
            'hauntingly evocative',
            'برانگیزاننده و دیرپا در ذهن',
            'A hauntingly evocative violin score',
          ],
          [
            'starkly minimalist',
            'به‌شدت ساده و مینیمال',
            'The gallery’s starkly minimalist atrium',
          ],
          [
            'deeply resonant',
            'عمیقاً تأثیرگذار و طنین‌انداز',
            'A deeply resonant meditation on grief',
          ],
          ['richly textured', 'پربافت و غنی از لایه‌ها', 'A richly textured oil painting'],
          [
            'exquisitely rendered',
            'با ظرافت کم‌نظیر اجرا شده',
            'An exquisitely rendered charcoal sketch',
          ],
        ],
        [
          [
            'The director delivers a hauntingly evocative portrait of a vanishing town.',
            'کارگردان تصویری برانگیزاننده و ماندگار از شهری در حال ناپدید شدن ارائه می‌دهد.',
          ],
          [
            'Every ceramic vessel in the wing was painstakingly crafted by hand.',
            'هر ظرف سفالی در آن تالار با وسواس فراوان با دست ساخته شده بود.',
          ],
        ],
        'قید + صفت خط تیره می‌گیرد؟',
        'قیدهایی که به **-ly** ختم می‌شوند (**painstakingly crafted**، **starkly minimalist**) هیچ‌وقت با خط تیره به صفت وصل نمی‌شوند. خط تیره برای ترکیب‌های بدون *-ly* مثل **well-crafted** یا **hand-painted** است.',
      ),
      mistakes(
        '✗ a painstakingly-crafted vase  ✓ a painstakingly crafted vase (بعد از قید -ly خط تیره نمی‌آید)',
        '✗ very minimalist / very exquisite  ✓ starkly minimalist / truly exquisite (با صفت‌های خاص از قید هم‌نشین استفاده کن)',
        '✗ deeply crafted  ✓ painstakingly / meticulously crafted',
      ),
    ],
    related: ['en-c22-participle-adjectives-c2', 'en-b22-advanced-collocations'],
    sources: [S.collocation],
  },
  {
    id: 'en-c22-participle-adjectives-c2',
    title: 'صفت‌های مرکب وصفی: awe-inspiring، much-vaunted، hard-won',
    tagline: 'صفت‌های فشرده و خوش‌آهنگ پیش از اسم در نثر فاخر',
    level: LEVEL,
    summary:
      'انگلیسی سطح پیشرفته توصیف‌های طولانی را در **صفت‌های مرکب وصفی** می‌فشرد: ترکیب با **-ing** برای اثر فعال (**awe-inspiring**، **thought-provoking**، **long-standing**) و ترکیب با **اسم مفعول** برای وضعیت پذیرفته یا حاصل‌شده (**much-vaunted**، **little-known**، **hard-won**، **ill-fated**).',
    sections: [
      forms(
        'ساخت و کاربرد صفت‌های مرکب',
        'صفت‌های مرکب وصفی',
        ['الگو', 'نمونه', 'معنی و مثال'],
        [
          [
            'اسم + وجه وصفی (-ing)',
            'awe-inspiring, thought-provoking',
            'An awe-inspiring cathedral dome',
          ],
          [
            'قید/صفت + وجه وصفی (-ing)',
            'long-standing, far-reaching',
            'A long-standing artistic rivalry',
          ],
          [
            'قید + اسم مفعول',
            'much-vaunted, little-known, ill-fated',
            'The much-vaunted retrospective opened late.',
          ],
          [
            'صفت + اسم مفعول',
            'hard-won, clear-cut, short-lived',
            'Their hard-won autonomy inspired peers.',
          ],
          ['اسم + اسم مفعول', 'hand-woven, sun-drenched', 'A sun-drenched courtyard in Shiraz'],
        ],
        [
          [
            'The curator unearthed a little-known fresco behind the plaster.',
            'نمایشگاه‌گردان نقاشی دیواری کمترشناخته‌شده‌ای پشت گچ کشف کرد.',
          ],
          [
            'That ill-fated opera closed after just three performances.',
            'آن اپرای بدفرجام پس از تنها سه اجرا تعطیل شد.',
          ],
          [
            'The exhibition’s design is both awe-inspiring and intimate.',
            'طراحی نمایشگاه هم شکوهمند است و هم صمیمی.',
          ],
        ],
        'خط تیره پیش و پس از اسم',
        'وقتی صفت مرکب **پیش از اسم** می‌آید خط تیره می‌گیرد (**a little-known painter**، **a hard-won victory**). اما اگر پس از فعل ربطی بیاید، بسیاری از ترکیب‌ها بدون خط تیره نوشته می‌شوند (**The painter is little known**)، مگر آن‌هایی که در فرهنگ لغت همیشه خط‌تیره‌دارند مثل **awe-inspiring** یا **ill-fated**.',
      ),
      mistakes(
        '✗ a much-vaunting exhibition  ✓ a much-vaunted exhibition (نمایشگاه مورد ستایش قرار گرفته، پس اسم مفعول)',
        '✗ an awe-inspired cathedral (برای توصیف خود کلیسا)  ✓ an awe-inspiring cathedral (کلیسا شگفتی می‌آفریند)',
        '✗ a long-stood tradition  ✓ a long-standing tradition',
      ),
    ],
    related: ['en-c22-sensory-modifiers', 'en-b21-participle-clauses', 'en-b22-prefixes-suffixes'],
    sources: [S.compoundModifier],
  },

  // ---- unit 7: Policy & Futures -----------------------------------------------------------------
  {
    id: 'en-c22-complex-clauses-c2',
    title: 'جمله‌واره‌های قیدی و شرطی پیچیده: however، whatever، no matter',
    tagline: 'تعمیم، تقابل و شرط در متن‌های سیاست‌گذاری و آینده‌پژوهی',
    level: LEVEL,
    summary:
      'در متن‌های سیاست‌گذاری اقلیمی و عمومی، برای بیان این‌که نتیجه‌ای مستقل از دشواری یا تغییر شرایط پابرجاست از بندهای تقابلی-تعمیمی استفاده می‌کنیم: **however + صفت/قید + فاعل + (may) فعل**، **whatever + اسم**، **no matter how / what / who** و **whoever / whichever**.',
    sections: [
      forms(
        'الگوهای بندهای تعمیمی و تقابلی',
        'ساختارهای however و no matter',
        ['الگو', 'ساختار', 'مثال'],
        [
          [
            'however + صفت/قید',
            'However + adj/adv + فاعل + (may) + فعل',
            'However daunting the transition may seem, we must act.',
          ],
          [
            'whatever + اسم',
            'Whatever + اسم + (فاعل + فعل)',
            'Whatever the short-term cost, clean grids pay off.',
          ],
          [
            'no matter how / what / who',
            'No matter + کلمه‌ی پرسشی + بند',
            'No matter how strict the target is, compliance takes funding.',
          ],
          [
            'whoever / whichever',
            'نقش فاعلی یا تقابلی',
            'Whoever wins the election will inherit this deficit.',
          ],
          [
            'be it … or …',
            'تقابل رسمی بدون if',
            'Every sector, be it aviation or steel, must decarbonise.',
          ],
        ],
        [
          [
            'However urgently scientists warn, legislative calendars move slowly.',
            'هرقدر هم دانشمندان با فوریت هشدار دهند، تقویم قانون‌گذاری کند پیش می‌رود.',
          ],
          [
            'No matter what subsidy is introduced, rural grids need storage.',
            'هر یارانه‌ای هم که وضع شود، شبکه‌های روستایی به ذخیره‌سازی نیاز دارند.',
          ],
        ],
        'However را با how اشتباه نگیر',
        'بعد از **however** بلافاصله **صفت یا قید** می‌آید، نه فاعل: **However costly it is** (نه However it is costly). همین قاعده برای **no matter how** هم برقرار است: **No matter how costly it is**. بعد از **may** نیز فعل ساده می‌آید و ترتیب بند عادی است.',
      ),
      mistakes(
        '✗ However it may seem daunting, we must proceed.  ✓ However daunting it may seem, we must proceed.',
        '✗ No matter how is the plan ambitious, it needs funds.  ✓ No matter how ambitious the plan is, it needs funds.',
        '✗ Whoever will win the vote faces tough choices.  ✓ Whoever wins the vote faces tough choices. (در بند شرطی/تعمیمی حال ساده می‌آید)',
      ),
    ],
    related: ['en-c22-precision-quantifiers', 'en-b21-concession', 'en-b22-noun-clauses'],
    sources: [S.concessive],
  },
  {
    id: 'en-c22-precision-quantifiers',
    title: 'مقدارنماهای دقیق: a fraction of، upwards of، all but',
    tagline: 'بیان دقیق نسبت‌ها، آمار و حد و مرزها در گزارش',
    level: LEVEL,
    summary:
      'در گزارش‌های علمی و سیاست‌گذاری، مقدارنماهای دقیق جانشین کلمه‌های مبهمی مثل *many* یا *very little* می‌شوند: **a fraction of** (کسری اندک از)، **the overwhelming majority of** (اکثریت قاطع)، **upwards of** (بیش از)، **scarcely any** (تقریباً هیچ)، **virtually none** (عملاً هیچ)، **all but** (تقریباً به‌طور کامل) و **anything but** (اصلاً نه / کاملاً برعکس).',
    sections: [
      forms(
        'مقدارنماهای سطح استادی',
        'مقدارنماها و دقت آماری',
        ['عبارت', 'معنی', 'مثال'],
        [
          ['a fraction of', 'کسری کوچک از', 'Only a fraction of plastic waste is recycled.'],
          [
            'the overwhelming majority of',
            'اکثریت قاطع',
            'The overwhelming majority of climatologists concur.',
          ],
          [
            'upwards of + عدد',
            'بیش از (تخمین بالا)',
            'Adaptation could cost upwards of ten billion euros.',
          ],
          [
            'scarcely any',
            'به‌زحمت، تقریباً هیچ',
            'Scarcely any rainfall was recorded all summer.',
          ],
          [
            'virtually none (of)',
            'عملاً هیچ‌یک',
            'Virtually none of the pledges are legally binding.',
          ],
          ['all but + صفت/فعل', 'تقریباً به‌طور کامل', 'The glacier has all but vanished.'],
          [
            'anything but + صفت',
            'به‌هیچ‌وجه، کاملاً برعکس',
            'The transition will be anything but painless.',
          ],
        ],
        [
          [
            'Upwards of forty coastal municipalities signed the flood pact.',
            'بیش از چهل شهرداری ساحلی پیمان مقابله با سیل را امضا کردند.',
          ],
          [
            'A mere fraction of the promised aid has reached island nations.',
            'تنها کسری ناچیز از کمک وعده‌داده‌شده به کشورهای جزیره‌ای رسیده است.',
          ],
          [
            'Coal generation in the region has all but ceased.',
            'تولید برق با زغال‌سنگ در منطقه تقریباً به‌کلی متوقف شده است.',
          ],
        ],
        'تفاوت all but و anything but',
        '**all but** یعنی «همه‌چیز جز یک ذره = تقریباً کاملاً» (*all but impossible* = تقریباً غیرممکن). اما **anything but** دقیقاً برعکس است و یعنی «هرچیزی جز این = اصلاً نه» (*anything but easy* = اصلاً آسان نیست، یعنی خیلی سخت است). همچنین فعل پس از **a fraction of / majority of** با اسم بعد از *of* مطابقت می‌کند.',
      ),
      mistakes(
        '✗ The task is all but easy. (وقتی منظورت «سخت است»)  ✓ The task is anything but easy.',
        '✗ Scarcely no cities met the target. (نفی مضاعف)  ✓ Scarcely any cities met the target.',
        '✗ Upwards ten million people live on the delta.  ✓ Upwards of ten million people live on the delta.',
      ),
    ],
    related: ['en-c22-complex-clauses-c2', 'en-b11-quantifiers', 'en-b22-hedging'],
    sources: [S.quantifier],
  },

  // ---- unit 8: Total Mastery --------------------------------------------------------------------
  {
    id: 'en-c22-nuance-particles',
    title: 'نشانه‌های ظرافت و موضع‌گیری: mind you، if anything، for all that',
    tagline: 'تنظیم دقیق لحن، اعتراف، اصلاح و کناره‌گیری در گفتار و نوشتار',
    level: LEVEL,
    summary:
      'گویندگان مسلط لحن و زاویه‌ی موضع خود را با نشانه‌های ظریف هدایت می‌کنند: **incidentally** (به‌مناسبت/در حاشیه)، **frankly** (صادقانه)، **admittedly** (باید اذعان کرد)، **mind you** (البته حواست باشد/با این حال)، **by all means** (حتماً/بی‌تعارف)، **for all that** (با همه‌ی این احوال) و **if anything** (اگر قرار باشد داوری دقیق‌تری کرد، حتی بیشتر).',
    sections: [
      forms(
        'هفت نشانه‌ی موضع‌گیری',
        'نشانه‌های ظرافت و موضع‌گیری',
        ['نشانه', 'کارکرد لحنی', 'مثال'],
        [
          [
            'incidentally',
            'افزودن نکته‌ای فرعی ولی مرتبط',
            'Incidentally, have you read the appendix?',
          ],
          ['frankly', 'بیان بی‌پرده و صادقانه', 'Frankly, the proposal overlooks rural voters.'],
          [
            'admittedly',
            'پذیرش یک نقطه‌ضعف پیش از دفاع',
            'Admittedly, the pilot was slow, yet it worked.',
          ],
          [
            'mind you',
            'افزودن تعدیل یا تذکر متقابل (محاوره‌ای-فرهیخته)',
            'It is pricey—mind you, it lasts a lifetime.',
          ],
          ['by all means', 'اجازه یا تشویق گرم', 'By all means, send me your revised draft.'],
          [
            'for all that',
            'نتیجه‌گیری علی‌رغم موارد پیشین',
            'He had critics; for all that, he won re-election.',
          ],
          [
            'if anything',
            'تصحیح ملایم یا تشدید جهت مقابل',
            'She was not annoyed; if anything, she was amused.',
          ],
        ],
        [
          [
            'Admittedly, the sample was small; for all that, the trend is unmistakable.',
            'باید پذیرفت نمونه کوچک بود؛ با همه‌ی این‌ها، روند کاملاً آشکار است.',
          ],
          [
            'The new interface did not slow users down—if anything, it sped them up.',
            'رابط کاربری جدید سرعت کاربران را کم نکرد؛ اگر چیزی باشد، حتی تندترشان کرد.',
          ],
        ],
        'تفاوت by all means و by no means',
        '**by all means** یعنی «حتماً، با کمال میل» (اجازه و استقبال)، اما **by no means** یعنی «به‌هیچ‌وجه» و در ابتدای جمله وارونگی می‌آورد (*By no means is this final*). این دو را با هم جابه‌جا نکن.',
      ),
      mistakes(
        '✗ By all means is this true. (به‌جای نفی)  ✓ By no means is this true. (به‌هیچ‌وجه)',
        '✗ If anything, he did not agree. (به‌جای تشدید یا تصحیح)  ✓ He did not soften his stance; if anything, he grew firmer.',
        '✗ Mind to you, the train leaves early.  ✓ Mind you, the train leaves early.',
      ),
    ],
    related: ['en-c22-c2-synthesis', 'en-b22-discourse-markers', 'en-b22-hedging'],
    sources: [S.discourseMarker],
  },
  {
    id: 'en-c22-c2-synthesis',
    title: 'جمع‌بندی ظرایف C2: like/as، fewer/less، lie/lay، imply/infer',
    tagline: 'تله‌های دقیق واژگانی و دستوری در آزمون‌ها و نگارش حرفه‌ای',
    level: LEVEL,
    summary:
      'در سطح استادی، دقت در جفت‌های نزدیک مرز میان انگلیسی خوب و انگلیسی بی‌نقص است: **like** (مانند) در برابر **as** (به‌عنوان/در نقش)، **fewer** (شمارا) در برابر **less** (ناشمارا)، **lie / lay**، **rise / raise**، **imply / infer**، **disinterested / uninterested** و **comprise / consist of**.',
    sections: [
      forms(
        'هفت جفت کلیدی سطح C2',
        'تله‌های دقت سطح C2',
        ['جفت', 'تفاوت دقیق', 'مثال'],
        [
          [
            'like vs as',
            'like = شبیه؛ as = در نقش واقعی',
            'He works as a surgeon. / He argues like a lawyer.',
          ],
          [
            'fewer vs less',
            'fewer + اسم جمع شمارا؛ less + ناشمارا',
            'Fewer errors and less wasted time',
          ],
          [
            'lie vs lay',
            'lie (لازم: lay, lain)؛ lay (متعدی: laid, laid)',
            'Lie down and rest. / Lay the report on the desk.',
          ],
          [
            'rise vs raise',
            'rise (لازم: rose, risen)؛ raise (متعدی: raised)',
            'Prices rose sharply. / They raised the tariff.',
          ],
          [
            'imply vs infer',
            'گوینده implies؛ شنونده/خواننده infers',
            'Her silence implied consent; we inferred she agreed.',
          ],
          [
            'disinterested vs uninterested',
            'disinterested = بی‌طرف؛ uninterested = بی‌علاقه',
            'A judge must be disinterested, never uninterested.',
          ],
          [
            'comprise vs consist of',
            'کل comprises اجزا (بدون of)؛ consist of با of',
            'The council comprises nine members / consists of nine members.',
          ],
        ],
        [
          [
            'She laid the key on the hall table and lay down for an hour.',
            'کلید را روی میز راهرو گذاشت و یک ساعت دراز کشید.',
          ],
          [
            'Are you implying that the committee ignored the data? That is what I inferred.',
            'آیا اشاره می‌کنی که کمیته داده‌ها را نادیده گرفت؟ من همین را برداشت کردم.',
          ],
          [
            'The anthology comprises twelve essays from five continents.',
            'این گلچین شامل دوازده جستار از پنج قاره است.',
          ],
        ],
        'تله‌ی زمان گذشته در lie و lay',
        'گذشته‌ی ساده‌ی **lie** (دراز کشیدن) می‌شود **lay** — دقیقاً هم‌شکل حال ساده‌ی **lay** (گذاشتن)! پس همیشه ببین مفعول هست یا نه: اگر مفعول دارد (put something down) از **lay / laid / laid** استفاده کن، وگرنه از **lie / lay / lain**.',
      ),
      mistakes(
        '✗ The team is comprised of six analysts. (در سبک سخت‌گیرانه‌ی رسمی)  ✓ The team comprises six analysts. / The team consists of six analysts.',
        '✗ Less people attended the lecture.  ✓ Fewer people attended the lecture.',
        '✗ He inferred that I was wrong. (وقتی او اشاره کرده)  ✓ He implied that I was wrong.',
      ),
    ],
    related: ['en-c22-nuance-particles', 'en-b22-confusable-words', 'en-c22-precision-quantifiers'],
    sources: [S.usage],
  },
];
