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

const U = 'en-c1-1-phrasals';

const phrasalList = vocabList(U, 'افعال عبارتی سه‌بخشی در محیط کار', [
  ['put up with', 'تحمل کردن', '😤'],
  ['get round to', 'بالاخره فرصت پیدا کردن برای', '🗓️'],
  ['come down to', 'در نهایت بستگی داشتن به', '⚖️'],
  ['live up to', 'در حد انتظار بودن', '⭐'],
  ['do away with', 'برچیدن، حذف کردن', '🗑️'],
  ['fall back on', 'در اضطرار تکیه کردن بر', '🛟'],
  ['make up for', 'جبران کردن', '🩹'],
  ['come up against', 'روبه‌رو شدن با مانع', '🧱'],
  ['keep up with', 'همگام ماندن با', '🏃'],
  ['cut back on', 'کاهش دادن (هزینه/مصرف)', '✂️'],
  ['face up to', 'شجاعانه روبه‌رو شدن با', '🧭'],
  ['stand up for', 'دفاع کردن از', '🛡️'],
]);

const nounList = vocabList(U, 'اسم‌های عبارتی و تحول سازمانی', [
  ['breakthrough', 'دستاورد بزرگ', '💡'],
  ['setback', 'عقب‌گرد، ناکامی موقت', '↩️'],
  ['outcome', 'پیامد، نتیجه', '🎯'],
  ['takeover', 'تصاحب شرکت', '🏢'],
  ['downturn', 'رکود، افت اقتصادی', '📉'],
  ['backlash', 'واکنش منفی شدید', '🔥'],
  ['upshot', 'نتیجه‌ی نهایی، مآل کار', '🏁'],
  ['outcry', 'اعتراض عمومی', '📢'],
  ['turnover', 'گردش مالی یا جابه‌جایی نیرو', '🔄'],
  ['layoff', 'تعدیل نیرو', '📦'],
  ['overhaul', 'بازسازی اساسی', '🔧'],
  ['burnout', 'فرسودگی شغلی', '🪫'],
]);

const all = [...phrasalList, ...nounList];

export const phrasals: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 3,
    title: 'Three-Part Phrasals',
    subtitle:
      'افعال عبارتی سه‌بخشی (put up with، get round to، live up to) و اسم‌های عبارتی (breakthrough، backlash)',
    emoji: '🧩',
    goals: [
      'افعال عبارتی سه‌بخشی پرکاربرد محیط کار را دقیق به کار ببرم',
      'بدانم ضمیر و فعل-ing بعد از حرف اضافه‌ی آخر این افعال می‌آیند',
      'اسم‌های ساخته‌شده از افعال عبارتی مثل setback، takeover و upshot را بشناسم',
      'در گفت‌وگوی حرفه‌ای درباره‌ی تغییر سازمانی و چالش‌های کاری حرف بزنم',
    ],
    grammar: ['three-part phrasal verbs', 'phrasal nouns'],
    vocabFields: ['افعال عبارتی سه‌بخشی در محیط کار', 'اسم‌های عبارتی و تحول سازمانی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'workplace', {
      a: {
        title: 'افعال عبارتی سه‌بخشی در محیط کار',
        description: 'فعل + قید + حرف اضافه برای موقعیت‌های حرفه‌ای.',
        words: phrasalList,
      },
      b: {
        title: 'اسم‌های عبارتی و تحول سازمانی',
        description: 'اسم‌های فشرده‌ی خبری و سازمانی ساخته‌شده از افعال عبارتی.',
        words: nounList,
      },
      listen: [
        'put up with',
        'get round to',
        'live up to',
        'do away with',
        'breakthrough',
        'downturn',
        'backlash',
        'overhaul',
      ],
      spell: [
        ['unscramble', 'setback', 'عقب‌گرد، ناکامی موقت', '↩️'],
        ['unscramble', 'backlash', 'واکنش منفی شدید', '🔥'],
        ['type', 'breakthrough', 'دستاورد بزرگ', '💡'],
        ['type', 'downturn', 'رکود، افت اقتصادی', '📉'],
        ['type', 'takeover', 'تصاحب شرکت', '🏢'],
        ['type', 'overhaul', 'بازسازی اساسی', '🔧'],
      ],
    }),

    activity(
      U,
      'sort-phrasals',
      'sortit',
      meta(
        'فعل سه‌بخشی یا اسم عبارتی؟',
        'نقش ساختار برجسته در هر جمله را تشخیص بده.',
        ['grammar', 'en-c11-phrasal-nouns'],
        1,
        3,
      ),
      {
        instruction: 'این جمله بر فعل عبارتی سه‌بخشی تکیه دارد یا اسم عبارتی؟',
        buckets: [
          { id: 'verb', label: 'فعل عبارتی سه‌بخشی', emoji: '⚙️' },
          { id: 'noun', label: 'اسم عبارتی', emoji: '📦' },
        ],
        items: cards('c', [
          [
            'We came up against unexpected legal hurdles.',
            'verb',
            'با موانع حقوقی غیرمنتظره‌ای روبه‌رو شدیم.',
          ],
          [
            'The hostile takeover unsettled the whole branch.',
            'noun',
            'تصاحب خصمانه کل شعبه را نگران کرد.',
          ],
          [
            'She hasn’t got round to reviewing the rota yet.',
            'verb',
            'او هنوز فرصت نکرده برنامه‌ی شیفت‌ها را بررسی کند.',
          ],
          [
            'Despite an early setback, the launch went ahead.',
            'noun',
            'با وجود یک عقب‌گرد اولیه، راه‌اندازی پیش رفت.',
          ],
          [
            'The firm decided to do away with paper timesheets.',
            'verb',
            'شرکت تصمیم گرفت برگه‌های ساعت‌زنی کاغذی را برچیند.',
          ],
          [
            'The policy change provoked an immediate backlash.',
            'noun',
            'تغییر سیاست واکنش منفی فوری برانگیخت.',
          ],
          [
            'Her energy more than makes up for her inexperience.',
            'verb',
            'انرژی‌اش کم‌تجربگی‌اش را کاملاً جبران می‌کند.',
          ],
          [
            'The upshot of the review was a shorter working week.',
            'noun',
            'نتیجه‌ی نهایی بازنگری، هفته‌ی کاری کوتاه‌تر بود.',
          ],
          [
            'It all comes down to clear communication.',
            'verb',
            'همه‌چیز در نهایت به ارتباط شفاف برمی‌گردد.',
          ],
          [
            'High staff turnover slowed the onboarding process.',
            'noun',
            'جابه‌جایی بالای کارکنان روند پذیرش نیروهای جدید را کند کرد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-three-part',
      'gapfill',
      meta(
        'انتخاب فعل سه‌بخشی درست',
        'فعل عبارتی مناسب را برای هر موقعیت کاری انتخاب کن.',
        ['grammar', 'en-c11-three-part-phrasals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I simply cannot ___ this constant micromanagement any longer.',
            'put up with',
            [
              [
                'do away with',
                'do away with یعنی حذف و لغو کردن (توسط مدیریت/قانون)، نه تحمل کردن.',
              ],
              ['fall back on', 'fall back on یعنی در زمان اضطرار به چیزی تکیه کردن.'],
              ['live up to', 'live up to یعنی در حد انتظار بودن.'],
            ],
            'دیگر به‌هیچ‌وجه نمی‌توانم این مدیریتِ ریزبینانه‌ی دائمی را تحمل کنم.',
          ),
          g(
            'g2',
            'Did you ever ___ replying to the compliance team’s email?',
            'get round to',
            [
              ['come down to', 'come down to یعنی «بستگی داشتن به»، نه «فرصت پیدا کردن برای».'],
              ['get round for', 'حرف اضافه‌ی درست get round to است، نه for.'],
              ['make up for', 'make up for یعنی جبران کردن.'],
            ],
            'اصلاً فرصت کردی به ایمیل تیم انطباق پاسخ بدهی؟',
          ),
          g(
            'g3',
            'The redesigned workflow failed to ___ the promises made during training.',
            'live up to',
            [
              ['come up against', 'come up against یعنی با مانع روبه‌رو شدن، نه در حد وعده بودن.'],
              ['put up with', 'put up with یعنی تحمل کردن.'],
              ['live up with', 'حرف اضافه‌ی درست live up to است، نه with.'],
            ],
            'فرآیند بازطراحی‌شده نتوانست در حد وعده‌های داده‌شده در دوره باشد.',
          ),
          g(
            'g4',
            'The board voted to ___ mandatory attendance on Fridays.',
            'do away with',
            [
              ['fall back on', 'fall back on یعنی به گزینه‌ی پشتیبان تکیه کردن.'],
              ['do away from', 'حرف اضافه‌ی درست do away with است، نه from.'],
              ['make up for', 'make up for یعنی جبران کردن.'],
            ],
            'هیئت‌مدیره رأی داد حضور اجباری در جمعه‌ها برچیده شود.',
          ),
          g(
            'g5',
            'Every negotiation eventually ___ finding terms both sides can defend.',
            'comes down to',
            [
              ['comes up against', 'come up against یعنی برخورد کردن با مانع، نه «خلاصه شدن در».'],
              ['falls back on', 'fall back on یعنی تکیه به پشتیبان در اضطرار.'],
              ['gets round to', 'get round to یعنی بالاخره فرصت پیدا کردن.'],
            ],
            'هر مذاکره‌ای در نهایت به یافتن شرایطی می‌رسد که هر دو طرف بتوانند از آن دفاع کنند.',
          ),
          g(
            'g6',
            'Our IT upgrade ___ fierce resistance from regional managers.',
            'came up against',
            [
              ['made up for', 'make up for یعنی جبران کردن، نه روبه‌رو شدن با مخالفت.'],
              ['lived up to', 'live up to یعنی در حد انتظار بودن.'],
              ['came up with', 'come up with یعنی ایده مطرح کردن، نه برخورد با مقاومت.'],
            ],
            'به‌روزرسانی فناوری اطلاعات ما با مقاومت سرسختانه‌ی مدیران منطقه‌ای روبه‌رو شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-phrasal-grammar',
      'gapfill',
      meta(
        'جای ضمیر و فعل-ing در افعال سه‌بخشی',
        'ترتیب درست و شکل فعل پس از حرف اضافه را انتخاب کن.',
        ['grammar', 'en-c11-three-part-phrasals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The noise from the renovation is awful, yet the team has to ___.',
            'put up with it',
            [
              ['put it up with', 'افعال سه‌بخشی جدانشدنی‌اند؛ ضمیر it همیشه در پایان می‌آید.'],
              ['put up it with', 'ضمیر را وسط ذره‌ها نمی‌گذاریم: put up with it.'],
              ['put with up it', 'ترتیب ثابت فعل put up with است.'],
            ],
            'سر و صدای بازسازی وحشتناک است، اما تیم مجبور است تحملش کند.',
          ),
          g(
            'g2',
            'I still haven’t got round to ___ the quarterly expense sheets.',
            'auditing',
            [
              ['audit', 'در get round to کلمه‌ی to حرف اضافه است؛ پس فعل بعدش -ing می‌گیرد.'],
              ['audited', 'بعد از حرف اضافه اسم مفعول خالی نمی‌آید.'],
              ['be audit', 'شکل دستوری درست اسم مصدر (auditing) است.'],
            ],
            'هنوز فرصت نکرده‌ام برگه‌های هزینه‌ی فصلی را بررسی کنم.',
          ),
          g(
            'g3',
            'If our main supplier defaults, we have two local workshops to ___.',
            'fall back on',
            [
              ['fall on back', 'ترتیب درست ذره‌ها fall back on است.'],
              ['fall back to', 'حرف اضافه‌ی درست fall back on است، نه to.'],
              ['fall them back on', 'افعال سه‌بخشی جدا نمی‌شوند و مفعول قبلاً آمده است.'],
            ],
            'اگر تأمین‌کننده‌ی اصلی بدقولی کند، دو کارگاه محلی داریم که به آن‌ها تکیه کنیم.',
          ),
          g(
            'g4',
            'She missed Monday’s briefing, so she stayed late to ___.',
            'make up for it',
            [
              ['make it up for', 'افعال سه‌بخشی جدانشدنی‌اند؛ ضمیر در آخر می‌آید: make up for it.'],
              ['make up it for', 'ضمیر وسط ذره‌ها نمی‌آید.'],
              ['make for up it', 'ترتیب ثابت make up for است.'],
            ],
            'او جلسه‌ی دوشنبه را از دست داد، برای همین دیرتر ماند تا جبرانش کند.',
          ),
          g(
            'g5',
            'Choosing the right candidate comes down to ___ reliability over flashiness.',
            'valuing',
            [
              ['value', 'to در come down to حرف اضافه است و بعدش فعل-ing می‌آید.'],
              ['valued', 'بعد از حرف اضافه‌ی to فعل-ing لازم است.'],
              ['to value', 'تکرار to غلط است؛ valuing درست است.'],
            ],
            'انتخاب نامزد درست در نهایت به ارزش قائل شدن برای قابل‌اعتماد بودن به‌جای زرق‌وبرق برمی‌گردد.',
          ),
          g(
            'g6',
            'We need to face up to ___ our legacy software before it crashes.',
            'replacing',
            [
              ['replace', 'to در face up to حرف اضافه است؛ پس فعل بعدش -ing می‌گیرد.'],
              ['replaced', 'بعد از حرف اضافه باید -ing بیاید.'],
              ['be replace', 'شکل درست اسم مصدر (replacing) است.'],
            ],
            'باید با واقعیت جایگزین کردن نرم‌افزار قدیمی‌مان پیش از از کار افتادنش روبه‌رو شویم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-phrasal-nouns',
      'gapfill',
      meta(
        'اسم‌های عبارتی در خبر و سازمان',
        'دقیق‌ترین اسم عبارتی را در جای خالی بگذار.',
        ['grammar', 'en-c11-phrasal-nouns'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Cutting parental leave triggered an immediate ___ from employees and unions.',
            'backlash',
            [
              ['breakthrough', 'breakthrough یعنی دستاورد مثبت بزرگ، نه واکنش منفی شدید.'],
              ['takeover', 'takeover یعنی تصاحب شرکت.'],
              ['upshot', 'upshot یعنی نتیجه‌ی نهایی یک ماجرا، نه موج اعتراض و واکنش منفی.'],
            ],
            'کاهش مرخصی والدین واکنش منفی فوری کارکنان و اتحادیه‌ها را برانگیخت.',
          ),
          g(
            'g2',
            'After months of stalled talks, Friday’s agreement marked a genuine ___.',
            'breakthrough',
            [
              ['setback', 'setback یعنی عقب‌گرد، در حالی که توافق پس از بن‌بست موفقیت است.'],
              ['downturn', 'downturn یعنی رکود و افت.'],
              ['outcry', 'outcry یعنی فریاد اعتراض عمومی.'],
            ],
            'پس از ماه‌ها مذاکره‌ی راکد، توافق روز جمعه یک دستاورد واقعی بود.',
          ),
          g(
            'g3',
            'The ___ of the six-week audit was a complete overhaul of our security rules.',
            'upshot',
            [
              ['downturn', 'downturn یعنی رکود اقتصادی.'],
              ['layoff', 'layoff یعنی تعدیل نیرو.'],
              ['burnout', 'burnout یعنی فرسودگی شغلی.'],
            ],
            'نتیجه‌ی نهایی ممیزی شش‌هفته‌ای، بازسازی کامل مقررات امنیتی ما بود.',
          ),
          g(
            'g4',
            'During the economic ___, the company froze hiring instead of announcing layoffs.',
            'downturn',
            [
              ['outcry', 'outcry یعنی اعتراض عمومی.'],
              ['outcome', 'outcome یعنی پیامد یک روند، نه دوره‌ی رکود اقتصادی.'],
              ['breakthrough', 'breakthrough یعنی پیشرفت بزرگ.'],
            ],
            'در طول رکود اقتصادی، شرکت به‌جای اعلام تعدیل نیرو استخدام را متوقف کرد.',
          ),
          g(
            'g5',
            'Losing our lead developer was a temporary ___, not the end of the product.',
            'setback',
            [
              ['takeover', 'takeover یعنی تصاحب شرکت.'],
              ['upshot', 'upshot یعنی مآل و نتیجه‌ی نهایی.'],
              ['overhaul', 'overhaul یعنی بازسازی اساسی.'],
            ],
            'از دست دادن برنامه‌نویس ارشدمان یک عقب‌گرد موقت بود، نه پایان محصول.',
          ),
          g(
            'g6',
            'Plans to close the community clinic sparked a public ___ across the town.',
            'outcry',
            [
              ['turnover', 'turnover یعنی گردش مالی یا جابه‌جایی نیرو.'],
              ['outcome', 'outcome یعنی نتیجه، نه اعتراض همگانی.'],
              ['setback', 'setback یعنی عقب‌گرد، نه فریاد اعتراض عمومی.'],
            ],
            'طرح تعطیلی درمانگاه محلی اعتراض عمومی در سراسر شهر به راه انداخت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های محیط کار',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-three-part-phrasals'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'هنوز فرصت نکرده‌ام به گزارش ممیزی پاسخ بدهم.',
            ['I', 'haven’t', 'got', 'round', 'to', 'answering', 'the', 'audit', 'report', 'yet.'],
            { extra: ['answer'] },
          ),
          sent(
            's2',
            'این پیشنهاد در نهایت به اعتماد و شفافیت بستگی دارد.',
            ['This', 'proposal', 'comes', 'down', 'to', 'trust', 'and', 'transparency.'],
            { extra: ['against'] },
          ),
          sent('s3', 'شرکت تصمیم گرفت قوانین قدیمی پوشاک را برچیند.', [
            'The',
            'company',
            'decided',
            'to',
            'do',
            'away',
            'with',
            'outdated',
            'dress',
            'codes.',
          ]),
          sent(
            's4',
            'تصاحب ناگهانی واکنش منفی شدیدی میان کارکنان برانگیخت.',
            [
              'The',
              'sudden',
              'takeover',
              'triggered',
              'a',
              'fierce',
              'backlash',
              'among',
              'staff.',
            ],
            { extra: ['outcry'] },
          ),
          sent('s5', 'او با وجود یک عقب‌گرد اولیه به دستاورد بزرگی رسید.', [
            'Despite',
            'an',
            'early',
            'setback,',
            'she',
            'achieved',
            'a',
            'major',
            'breakthrough.',
          ]),
          sent('s6', 'طرح ما با مخالفت سرسختانه‌ی هیئت‌مدیره روبه‌رو شد.', [
            'Our',
            'plan',
            'came',
            'up',
            'against',
            'stiff',
            'opposition',
            'from',
            'the',
            'board.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز افعال سه‌بخشی', 'درست یا غلط؟', ['grammar', 'en-c11-three-part-phrasals'], 2, 2),
      {
        seconds: 55,
        statements: [
          tf('b1', 'جمله‌ی «We can’t put up with it any longer.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «We can’t put it up with any longer.» درست است.',
            false,
            'افعال عبارتی سه‌بخشی جدانشدنی‌اند؛ ضمیر همیشه در آخر می‌آید: put up with it.',
          ),
          tf('b3', 'بعد از «get round to» اگر فعل بیاید باید شکل -ing بگیرد.', true),
          tf(
            'b4',
            'جمله‌ی «I haven’t got round to call the client yet.» درست است.',
            false,
            'to در get round to حرف اضافه است؛ پس calling، نه call.',
          ),
          tf('b5', 'واژه‌ی «upshot» به معنی نتیجه‌ی نهایی یک ماجرا یا تصمیم است.', true),
          tf(
            'b6',
            'عبارت «come up against» یعنی ایده‌ی تازه‌ای مطرح کردن.',
            false,
            'come up against یعنی با مانع یا مخالفت روبه‌رو شدن (come up with یعنی ایده مطرح کردن).',
          ),
          tf(
            'b7',
            'در اسم‌های عبارتی مثل takeover و setback تکیه‌ی تلفظ معمولاً روی بخش اول است.',
            true,
          ),
          tf(
            'b8',
            'جمله‌ی «The firm decided to do away the old policy.» درست است.',
            false,
            'حرف اضافه‌ی with لازم است: do away with the old policy.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بازنگری در محیط کار',
        'با همکارت درباره‌ی تغییرات سازمانی و واکنش کارکنان صحبت کن.',
        ['communication', 'workplace'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'restructure',
            title: 'بعد از جلسه‌ی بازساختاردهی',
            emoji: '🏢',
            setting: 'در کافه‌ی شرکت با همکارت درباره‌ی تغییرات جدید حرف می‌زنی.',
            turns: [
              say(
                'Maya',
                'Did the new scheduling tool live up to what management promised?',
                'آیا ابزار زمان‌بندی جدید در حد وعده‌های مدیریت بود؟',
              ),
              you(
                'Not really — it came up against a huge backlash on the very first day.',
                [
                  'Not really — it came up with a huge backlash on the very first day.',
                  'برای روبه‌رو شدن با مخالفت از came up against استفاده می‌کنیم، نه came up with.',
                ],
                [
                  'Not really — it did away with a huge backlash on the very first day.',
                  'do away with یعنی حذف کردن، نه روبه‌رو شدن با واکنش منفی.',
                ],
              ),
              say(
                'Maya',
                'Have you sent HR our feedback on the extra admin work yet?',
                'آیا بازخورد ما درباره‌ی کار اداری اضافی را به منابع انسانی فرستاده‌ای؟',
              ),
              you(
                'Not yet — I haven’t got round to drafting the memo.',
                [
                  'Not yet — I haven’t got round to draft the memo.',
                  'بعد از get round to فعل-ing می‌آید: drafting.',
                ],
                [
                  'Not yet — I haven’t got it round to drafting.',
                  'افعال سه‌بخشی جدانشدنی‌اند؛ مفعول بعد از to می‌آید.',
                ],
              ),
              say(
                'Maya',
                'So what’s the upshot? Are they keeping the old system as a backup?',
                'پس نتیجه‌ی نهایی چه شد؟ سیستم قدیمی را به‌عنوان پشتیبان نگه می‌دارند؟',
              ),
              you(
                'Thankfully yes, so we still have something reliable to fall back on.',
                [
                  'Thankfully yes, so we still have something reliable to fall back to.',
                  'حرف اضافه‌ی درست fall back on است، نه to.',
                ],
                [
                  'Thankfully yes, so we still have something reliable to put up with.',
                  'put up with یعنی تحمل کردن، نه تکیه کردن در اضطرار.',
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
        'چالش: افعال و اسم‌های عبارتی',
        'همه‌ی واژه‌ها و ساختارهای محیط کار را بسنج.',
        ['vocabulary', 'workplace'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'upshot', 'نتیجه‌ی نهایی، مآل کار', ['رکود', 'تعدیل نیرو', 'فرسودگی شغلی']),
          qs('c2', 'fall back on', 'در اضطرار تکیه کردن بر', [
            'حذف کردن',
            'جبران کردن',
            'تحمل کردن',
          ]),
          q('c3', 'I haven’t got round to ___ the revised contract yet.', 'signing', [
            'sign',
            'signed',
            'to sign',
          ]),
          q('c4', 'The sudden fee hike triggered a furious customer ___.', 'backlash', [
            'breakthrough',
            'takeover',
            'turnover',
          ]),
          q('c5', 'Management plans to ___ paper receipts next quarter.', 'do away with', [
            'live up to',
            'come up against',
            'put up with',
          ]),
          qs('c6', 'overhaul', 'بازسازی اساسی', ['عقب‌گرد', 'اعتراض عمومی', 'تصاحب شرکت']),
          q('c7', 'Their poor customer service is impossible to ___.', 'put up with', [
            'put with up',
            'put up it with',
            'put up for',
          ]),
          q(
            'c8',
            'Ultimately, project success ___ setting realistic milestones.',
            'comes down to',
            ['comes up against', 'makes up for', 'gets round to'],
          ),
        ],
      },
    ),
  ],
};
