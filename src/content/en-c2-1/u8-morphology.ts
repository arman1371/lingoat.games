import { vocabList } from '../builders';
import {
  activity,
  cards,
  g,
  meta,
  q,
  qs,
  say,
  sent,
  tf,
  unitEn,
  vocabGames,
  you,
  type UnitContent,
} from '../en-a1-1/helpers';

const U = 'en-c2-1-morphology';

const neologismList = vocabList(U, 'واژه‌سازی نوین و پیشوندهای زایا', [
  ['spearhead', 'هدایت و پیشگامی کردن در طرح', '🚀'],
  ['greenlight', 'چراغ سبز و مجوز اجرا دادن', '🟢'],
  ['benchmark', 'محک زدن در برابر معیار', '📏'],
  ['streamline', 'روان و چابک کردن فرایند', '⚡'],
  ['fintech', 'فناوری مالی (آمیخته)', '💳'],
  ['netizen', 'شهروند فضای مجازی (آمیخته)', '🌐'],
  ['infodemic', 'همه‌گیری اطلاعات نادرست (آمیخته)', '📱'],
  ['metadata', 'فراداده', '🗂️'],
  ['pseudoscience', 'شبه‌علم', '🧪'],
  ['quasi-official', 'نیمه‌رسمی', '🏛️'],
  ['hyper-personalised', 'بیش‌ازحد شخصی‌سازی‌شده', '🎯'],
  ['echo chamber', 'اتاق پژواک (تکرار همفکران)', '🔊'],
]);

const synonymList = vocabList(U, 'مترادف‌های ظریف و بار معنایی', [
  ['frugal', 'صرفه‌جو و مقتصد (مثبت)', '💰'],
  ['stingy', 'خسیس و تنگ‌نظر (منفی)', '🤏'],
  ['assertive', 'قاطع و مطمئن (مثبت)', '🦁'],
  ['pushy', 'سماجت‌کار و مزاحم (منفی)', '😤'],
  ['renowned', 'نامدار و خوش‌نام (مثبت)', '🌟'],
  ['notorious', 'بدنام و انگشت‌نما (منفی)', '🚨'],
  ['candid', 'صریح و روراست (مثبت)', '💬'],
  ['blunt', 'تند و بی‌پرده (منفی)', '🪓'],
  ['meticulous', 'بسیار دقیق و وسواسیِ مثبت', '🔬'],
  ['pedantic', 'ایرادگیر و خرده‌گیر (منفی)', '📐'],
  ['curious', 'کنجکاو و جوینده (مثبت)', '🧭'],
  ['nosy', 'فضول و سرک‌کش (منفی)', '👀'],
]);

const all = [...neologismList, ...synonymList];

export const morphology: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 8,
    title: 'Lexical Mastery',
    subtitle: 'آمیخته‌ها، تغییر نقش (Conversion)، پیشوندهای زایا و بار معنایی مترادف‌های نزدیک',
    emoji: '🧪',
    goals: [
      'آمیخته‌های معاصر (fintech، infodemic) و فعل‌های تغییرنقش‌یافته (spearhead، greenlight) را بشناسم',
      'پیشوندهای meta-، pseudo-، quasi- و hyper- را با دقت معنایی به کار ببرم',
      'معنای پایه (denotation) و بار معنایی (connotation) مترادف‌ها را از هم جدا کنم',
      'در ارزیابی افراد و محصولات میان جفت‌هایی مثل frugal/stingy و meticulous/pedantic درست انتخاب کنم',
    ],
    grammar: [
      'blends, conversion & productive prefixes',
      'denotation vs connotation in near-synonyms',
    ],
    vocabFields: ['واژه‌سازی نوین و پیشوندهای زایا', 'مترادف‌های ظریف و بار معنایی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-digital-life', {
      a: {
        title: 'واژه‌سازی نوین و پیشوندهای زایا',
        description: 'واژگان دیجیتال، تغییر نقش و پیشوندهای معاصر.',
        words: neologismList,
      },
      b: {
        title: 'مترادف‌های ظریف و بار معنایی',
        description: 'جفت‌واژه‌هایی با معنای پایه‌ی نزدیک و داوری متضاد.',
        words: synonymList,
      },
      listen: [
        'spearhead',
        'greenlight',
        'benchmark',
        'pseudoscience',
        'meticulous',
        'pedantic',
        'notorious',
        'renowned',
      ],
      spell: [
        ['unscramble', 'frugal', 'صرفه‌جو و مقتصد (مثبت)', '💰'],
        ['unscramble', 'candid', 'صریح و روراست (مثبت)', '💬'],
        ['type', 'spearhead', 'هدایت و پیشگامی کردن در طرح', '🚀'],
        ['type', 'meticulous', 'بسیار دقیق و وسواسیِ مثبت', '🔬'],
        ['type', 'pedantic', 'ایرادگیر و خرده‌گیر (منفی)', '📐'],
        ['type', 'notorious', 'بدنام و انگشت‌نما (منفی)', '🚨'],
      ],
    }),

    activity(
      U,
      'sort-connotation',
      'sortit',
      meta(
        'بار معنایی مثبت یا منفی؟',
        'هر صفت را بر اساس داوری و بار احساسی‌اش دسته‌بندی کن.',
        ['grammar', 'en-c21-subtle-synonyms'],
        1,
        3,
      ),
      {
        instruction: 'این واژه معمولاً چه بار معنایی (connotation) منتقل می‌کند؟',
        buckets: [
          { id: 'positive', label: 'مثبت / سنجیده', emoji: '🌟' },
          { id: 'negative', label: 'منفی / انتقادی', emoji: '⚠️' },
        ],
        items: cards('c', [
          ['frugal', 'positive', 'صرفه‌جو و عاقلانه در خرج'],
          ['stingy', 'negative', 'خسیس و تنگ‌نظر'],
          ['assertive', 'positive', 'قاطع و بااعتمادبه‌نفس'],
          ['pushy', 'negative', 'مزاحم و بیش‌ازحد پیله'],
          ['renowned', 'positive', 'نامدار و خوش‌نام'],
          ['notorious', 'negative', 'بدنام و انگشت‌نما'],
          ['candid', 'positive', 'صریح و صادقانه'],
          ['blunt', 'negative', 'تند و بی‌ملاحظه در گفتار'],
          ['meticulous', 'positive', 'بسیار دقیق و منظم'],
          ['pedantic', 'negative', 'خرده‌گیر و گیرِ جزئیات بی‌اهمیت'],
        ]),
      },
    ),

    activity(
      U,
      'gap-neologisms',
      'gapfill',
      meta(
        'واژه‌سازی نوین و پیشوندها',
        'فعل تغییرنقش‌یافته یا واژه‌ی پیشوندی مناسب را انتخاب کن.',
        ['grammar', 'en-c21-neologisms-blends'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The CTO was appointed to ___ the migration to zero-trust security.',
            'spearhead',
            [
              ['spearhead to', 'spearhead فعل متعدی است و بدون حرف اضافه‌ی to می‌آید.'],
              ['spearheading', 'بعد از to مصدر ساده لازم است.'],
              ['pseudoscience', 'اینجا فعل به معنای هدایت طرح لازم است، نه اسم.'],
            ],
            'مدیر فنی برای هدایت و پیشگامی در مهاجرت به امنیت بی‌اعتماد منصوب شد.',
          ),
          g(
            'g2',
            'Executives ___ the redesign after reviewing the usability scores.',
            'greenlit',
            [
              [
                'greenlight',
                'با زمان گذشته‌ی reviewing، شکل گذشته‌ی greenlit (یا greenlighted) لازم است.',
              ],
              ['greenlighting', 'جمله به فعل اصلی صرف‌شده نیاز دارد.'],
              ['benchmark', 'benchmark یعنی محک زدن، نه مجوز اجرا دادن.'],
            ],
            'مدیران پس از بررسی امتیازهای کاربردپذیری، چراغ سبز بازطراحی را دادند.',
          ),
          g(
            'g3',
            'Before pricing the app, the analysts ___ its speed against four rivals.',
            'benchmarked',
            [
              ['spearheaded', 'spearhead با against برای سنجش مقایسه نمی‌آید.'],
              ['greenlit', 'greenlight یعنی مجوز دادن، نه مقایسه کردن با رقبا.'],
              ['streamline', 'زمان گذشته لازم است و streamline به معنای مقایسه نیست.'],
            ],
            'پیش از قیمت‌گذاری اپلیکیشن، تحلیلگران سرعت آن را در برابر چهار رقیب محک زدند.',
          ),
          g(
            'g4',
            'Critics dismissed the wellness gadget’s claims as ___ dressed up in tech jargon.',
            'pseudoscience',
            [
              ['quasi-science', 'برای علم قلابی با بار انتقادی واژه‌ی معیار pseudoscience است.'],
              ['metadata', 'metadata به داده‌های توصیف‌کننده‌ی فایل اشاره دارد.'],
              ['fintech', 'fintech آمیخته‌ی فناوری مالی است.'],
            ],
            'منتقدان ادعاهای آن ابزار سلامت را شبه‌علمی در لباس اصطلاحات فنی دانستند.',
          ),
          g(
            'g5',
            'The platform relies on ___ feeds that rarely expose users to opposing views.',
            'hyper-personalised',
            [
              ['meta-personalised', 'برای افراط و شدت بالا پیشوند hyper- به کار می‌رود، نه meta-.'],
              [
                'pseudo-personalised',
                'اینجا شدتِ بیش‌ازحد شخصی‌سازی مد نظر است، نه قلابی بودن آن.',
              ],
              ['quasi-personalised', 'quasi- یعنی نیمه/شبیه به، نه بیش‌ازحد.'],
            ],
            'این پلتفرم بر خوراک‌های بیش‌ازحد شخصی‌سازی‌شده تکیه دارد که به‌ندرت کاربران را با دیدگاه‌های مخالف روبه‌رو می‌کنند.',
          ),
          g(
            'g6',
            'A ___ body handles domain disputes without formal court hearings.',
            'quasi-judicial',
            [
              [
                'pseudo-judicial',
                'pseudo- بار منفی «قلابی» دارد؛ برای نهاد قانونی شبه‌قضایی quasi- درست است.',
              ],
              ['hyper-judicial', 'hyper- به معنای بیش‌ازحد است و اینجا کاربرد ندارد.'],
              ['meta-judicial', 'meta- یعنی فرا/درباره‌ی خودش، نه شبه‌قضایی.'],
            ],
            'یک نهاد شبه‌قضایی بدون جلسات رسمی دادگاه به اختلافات دامنه رسیدگی می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-synonyms',
      'gapfill',
      meta(
        'انتخاب دقیق بار معنایی',
        'مترادفی را بگذار که با قضاوت مثبت یا منفی جمله هماهنگ باشد.',
        ['grammar', 'en-c21-subtle-synonyms'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The lab is ___ worldwide for open-source cryptography tools.',
            'renowned',
            [
              ['notorious', 'notorious بار منفی دارد (بدنام) و برای تحسین دستاورد علمی غلط است.'],
              ['pedantic', 'pedantic یعنی خرده‌گیر و به شهرت ربطی ندارد.'],
              ['stingy', 'stingy به خست مالی اشاره دارد.'],
            ],
            'آزمایشگاه در سراسر جهان به ابزارهای رمزنگاری متن‌باز خوش‌نام و مشهور است.',
          ),
          g(
            'g2',
            'That legacy app became ___ for draining batteries within two hours.',
            'notorious',
            [
              ['renowned', 'renowned شهرت مثبت است، در حالی که خالی کردن باتری عیب جدی است.'],
              ['candid', 'candid به صراحت گفتار اشاره دارد.'],
              ['frugal', 'frugal یعنی صرفه‌جو.'],
            ],
            'آن اپلیکیشن قدیمی به خالی کردن باتری ظرف دو ساعت بدنام شد.',
          ),
          g(
            'g3',
            'Her ___ code reviews catch subtle security bugs without slowing the sprint.',
            'meticulous',
            [
              ['pedantic', 'pedantic بار منفی دارد (ایرادگیری بی‌مورد که کار را کند می‌کند).'],
              ['blunt', 'blunt یعنی تند و بی‌پرده در لحن.'],
              ['pushy', 'pushy به سماجت آزاردهنده اشاره دارد.'],
            ],
            'بازبینی‌های دقیق کد او باگ‌های امنیتی ظریف را بدون کند کردن اسپرینت شکار می‌کند.',
          ),
          g(
            'g4',
            'Staying ___ with cloud spend helped the startup survive the funding winter.',
            'frugal',
            [
              [
                'stingy',
                'stingy لحن انتقادی و تحقیرآمیز دارد، در حالی که جمله از مدیریت هوشمندانه تعریف می‌کند.',
              ],
              ['nosy', 'nosy یعنی فضول.'],
              ['notorious', 'notorious به بدنامی اشاره دارد.'],
            ],
            'صرفه‌جو ماندن در هزینه‌ی سرور ابری به استارتاپ کمک کرد از زمستان سرمایه‌گذاری جان سالم به در ببرد.',
          ),
          g(
            'g5',
            'I appreciated her ___ feedback; it was honest yet genuinely constructive.',
            'candid',
            [
              [
                'blunt',
                'blunt اغلب بار منفی و بی‌ملاحظه دارد و با genuinely constructive کمتر می‌خواند.',
              ],
              ['pedantic', 'pedantic به گیر دادن به جزئیات کم‌اهمیت اشاره دارد.'],
              ['stingy', 'stingy به خست اشاره دارد.'],
            ],
            'قدردان بازخورد صریح او بودم؛ صادقانه و در عین حال واقعاً سازنده بود.',
          ),
          g(
            'g6',
            'Negotiators should be firm and ___ without coming across as aggressive or pushy.',
            'assertive',
            [
              [
                'pushy',
                'pushy بار منفی دارد (سمج و مزاحم) و به‌عنوان ویژگی مثبت در کنار firm نمی‌نشیند.',
              ],
              ['blunt', 'blunt به صراحت تند کلامی اشاره دارد، نه قاطعیت محترمانه در مذاکره.'],
              ['nosy', 'nosy به فضولی اشاره دارد، نه قاطعیت در مذاکره.'],
            ],
            'مذاکره‌کنندگان باید استوار و قاطع باشند بی‌آنکه تهاجمی یا مزاحم به نظر برسند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با ظرافت واژگانی',
        'واژه‌ها را با ترتیب درست مرتب کن.',
        ['grammar', 'en-c21-neologisms-blends'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'او برای هدایت بازطراحی دسترس‌پذیری انتخاب شد.',
            ['She', 'was', 'chosen', 'to', 'spearhead', 'the', 'accessibility', 'overhaul.'],
            { extra: ['into'] },
          ),
          sent('s2', 'هیئت‌مدیره پس از محک زدن رقبا، چراغ سبز طرح را داد.', [
            'The',
            'board',
            'greenlit',
            'the',
            'plan',
            'after',
            'benchmarking',
            'rivals.',
          ]),
          sent('s3', 'او در مدیریت منابع صرفه‌جو است، نه خسیس.', [
            'She',
            'is',
            'frugal',
            'with',
            'resources,',
            'not',
            'stingy.',
          ]),
          sent(
            's4',
            'یک ویراستار دقیق خطاها را می‌گیرد، اما فرد خرده‌گیر پیشرفت را متوقف می‌کند.',
            [
              'A',
              'meticulous',
              'editor',
              'catches',
              'errors;',
              'a',
              'pedantic',
              'one',
              'stalls',
              'progress.',
            ],
          ),
          sent('s5', 'خوراک‌های بیش‌ازحد شخصی‌سازی‌شده می‌توانند اتاق پژواک بسازند.', [
            'Hyper-personalised',
            'feeds',
            'can',
            'create',
            'echo',
            'chambers.',
          ]),
          sent('s6', 'این استودیو به طراحی تمیز مشهور است، نه به بدنامیِ تأخیر.', [
            'The',
            'studio',
            'is',
            'renowned',
            'for',
            'clean',
            'design,',
            'not',
            'notorious',
            'for',
            'delays.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز واژه‌سازی و بار معنایی',
        'درست یا غلط؟',
        ['grammar', 'en-c21-subtle-synonyms'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'واژه‌ی «notorious» بار معنایی منفی دارد و به معنای «بدنام» است.', true),
          tf(
            'b2',
            'جمله‌ی «She is notorious for her generosity.» یک تعریف طبیعی و مثبت است.',
            false,
            'برای شهرت مثبت باید از renowned یا celebrated استفاده کرد، نه notorious.',
          ),
          tf(
            'b3',
            'فعل‌سازی مستقیم از اسم (مثل to spearhead و to benchmark) نمونه‌ی conversion است.',
            true,
          ),
          tf(
            'b4',
            'پیشوند «pseudo-» و «quasi-» دقیقاً بار معنایی یکسانی دارند.',
            false,
            'pseudo- معمولاً بار انتقادی «قلابی» دارد، اما quasi- تحلیلی و خنثی است (نیمه/شبیه به).',
          ),
          tf('b5', 'واژه‌ی «fintech» یک آمیخته (blend) از finance و technology است.', true),
          tf(
            'b6',
            'واژه‌ی «pedantic» صفتی مثبت برای ستایش دقت یک همکار است.',
            false,
            'pedantic بار منفی خرده‌گیری و ایرادجویی دارد؛ برای ستایش دقت از meticulous استفاده کن.',
          ),
          tf('b7', '«frugal» بار مثبت صرفه‌جویی دارد، اما «stingy» بار منفی خست.', true),
          tf(
            'b8',
            '«metadata» به معنای اطلاعات جعلی و شبه‌علمی است.',
            false,
            'metadata یعنی فراداده (اطلاعاتی درباره‌ی خودِ داده‌ها).',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست محصول دیجیتال',
        'با هم‌بنیان‌گذار محصول درباره‌ی نقشه راه، واژه‌سازی فنی و ارزیابی تیم گفت‌وگو کن.',
        ['communication', 'c21-digital-life'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'product-sync',
            title: 'تصمیم‌گیری پیش از انتشار نسخه',
            emoji: '🌐',
            setting:
              'در جلسه‌ی هفتگی استارتاپ درباره‌ی مجوز انتشار قابلیت جدید و توصیف عملکرد اعضای تیم حرف می‌زنی.',
            turns: [
              say(
                'Leyla',
                'Who should lead the privacy dashboard project once leadership approves it?',
                'وقتی مدیران طرح داشبورد حریم خصوصی را تأیید کردند، چه کسی باید هدایتش را بر عهده بگیرد؟',
              ),
              you(
                'Once the board greenlights it, Amir should spearhead the rollout.',
                [
                  'Once the board greenlights it, Amir should spearhead to the rollout.',
                  'فعل spearhead متعدی است و بدون حرف اضافه‌ی to می‌آید.',
                ],
                [
                  'Once the board greenlights it, Amir should pseudoscience the rollout.',
                  'pseudoscience اسم است و به معنای هدایت پروژه نیست.',
                ],
              ),
              say(
                'Leyla',
                'In his performance note, I wrote that he is "pedantic about security details". Does that sound right?',
                'در ارزیابی‌اش نوشتم نسبت به جزئیات امنیتی «pedantic» است. به نظرت درست است؟',
              ),
              you(
                'Swap "pedantic" for "meticulous" — pedantic sounds critical rather than appreciative.',
                [
                  'Swap "pedantic" for "notorious" — notorious sounds much more appreciative.',
                  'notorious به معنای بدنام است و بار منفی دارد.',
                ],
                [
                  'Swap "pedantic" for "stingy" — stingy praises careful work.',
                  'stingy به معنای خسیس است و بار منفی دارد.',
                ],
              ),
              say(
                'Leyla',
                'Good catch! And how should we describe our recommendation engine in the white paper?',
                'نکته‌ی خوبی بود! و در گزارش فنی چطور موتور پیشنهاددهنده‌مان را توصیف کنیم؟',
              ),
              you(
                'Explain how we benchmark transparency so users avoid hyper-personalised echo chambers.',
                [
                  'Explain how we benchmark transparency so users avoid pseudo-personalised echo chambers.',
                  'برای شخصی‌سازی افراطی پیشوند hyper- درست است، نه pseudo-.',
                ],
                [
                  'Explain how we notorious transparency so users avoid hyper-personalised echo chambers.',
                  'notorious صفت است و اینجا فعل benchmark لازم است.',
                ],
              ),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta(
        'چالش: واژه‌سازی و ظرافت معنایی',
        'آمیخته‌ها، پیشوندها و بار معنایی مترادف‌ها را بسنج.',
        ['vocabulary', 'c21-digital-life'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'infodemic', 'همه‌گیری اطلاعات نادرست (آمیخته)', [
            'فناوری مالی',
            'فراداده',
            'اتاق پژواک',
          ]),
          qs('c2', 'candid', 'صریح و روراست (مثبت)', ['تند و بی‌پرده', 'خرده‌گیر', 'بدنام']),
          q('c3', 'The new director was hired to ___ the regional expansion.', 'spearhead', [
            'spearhead to',
            'notorious',
            'pedantic',
          ]),
          q('c4', 'She is ___ for her groundbreaking essays on digital ethics.', 'renowned', [
            'notorious',
            'stingy',
            'nosy',
          ]),
          qs('c5', 'streamline', 'روان و چابک کردن فرایند', [
            'محک زدن',
            'چراغ سبز دادن',
            'هدایت کردن',
          ]),
          q('c6', 'A ___ committee reviews appeals outside the regular courts.', 'quasi-judicial', [
            'pseudo-judicial',
            'hyper-judicial',
            'meta-judicial',
          ]),
          qs('c7', 'stingy', 'خسیس و تنگ‌نظر (منفی)', [
            'صرفه‌جو و مقتصد',
            'قاطع و مطمئن',
            'دقیق و منظم',
          ]),
          q(
            'c8',
            'A ___ proofreader improves clarity; a ___ one argues over harmless style choices.',
            'meticulous … pedantic',
            ['pedantic … meticulous', 'frugal … stingy', 'curious … nosy'],
          ),
        ],
      },
    ),
  ],
};
