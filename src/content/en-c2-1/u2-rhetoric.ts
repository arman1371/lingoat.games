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

const U = 'en-c2-1-rhetoric';

const rhetoricList = vocabList(U, 'بلاغت و آرایه‌های کلام', [
  ['tricolon', 'سه‌گانه‌ی هم‌وزن', '3️⃣'],
  ['antithesis', 'تقابل و تضاد کلامی', '⚖️'],
  ['chiasmus', 'تقارن معکوس', '🔀'],
  ['parallelism', 'توازن نحوی', '📐'],
  ['eloquence', 'فصاحت و شیوایی', '🎙️'],
  ['cadence', 'آهنگ و افت‌وخیز کلام', '🎵'],
  ['oratory', 'سخنوری', '🏛️'],
  ['cogent', 'مستدل و قانع‌کننده', '🧠'],
  ['polemic', 'جدلی و حمله‌آمیز', '⚔️'],
  ['tenacious', 'سرسخت و پیگیر', '🪨'],
  ['persuasive', 'متقاعدکننده', '✨'],
  ['resounding', 'قاطع و پرطنین', '📣'],
]);

const debateList = vocabList(U, 'امتیازدهی و رد در مناظره', [
  ['rebuttal', 'ردیه، پاسخ دندان‌شکن', '🛡️'],
  ['concession', 'امتیازدهی، پذیرش بخشی از حرف مقابل', '🤝'],
  ['counterargument', 'برهان متقابل', '↩️'],
  ['premise', 'مقدمه و پیش‌فرض استدلال', '🧱'],
  ['fallacy', 'مغالطه', '⚠️'],
  ['unassailable', 'خدشه‌ناپذیر', '🏰'],
  ['tenuous', 'سست و کم‌بنیه', '🕸️'],
  ['specious', 'ظاهرفریب و سست', '🎭'],
  ['refute', 'ابطال کردن، رد کردن', '❌'],
  ['substantiate', 'با مدرک اثبات کردن', '📑'],
  ['undermine', 'تضعیف کردن، زیر سؤال بردن', '⛏️'],
  ['compelling', 'بسیار گیرا و مستحکم', '🧲'],
]);

const all = [...rhetoricList, ...debateList];

export const rhetoric: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 2,
    title: 'Rhetoric & Persuasion',
    subtitle: 'توازن نحوی، سه‌گانه، تضاد، تقارن معکوس و هنر امتیازدهی و رد در مناظره',
    emoji: '🎙️',
    goals: [
      'جمله‌های متوازن با سه‌گانه (tricolon)، تضاد (antithesis) و تقارن معکوس (chiasmus) بسازم',
      'خطای برهم‌خوردن توازن نحوی را در نثر و سخنرانی اصلاح کنم',
      'با Be that as it may و Far be it from me to امتیازدهی حرفه‌ای انجام دهم',
      'از پرسش بلاغی و ساختارهای Tempting though it is برای اقناع بهره ببرم',
    ],
    grammar: [
      'parallelism / tricolon / antithesis / chiasmus',
      'rhetorical questions & formal concessions',
    ],
    vocabFields: ['بلاغت و آرایه‌های کلام', 'امتیازدهی و رد در مناظره'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-debate', {
      a: {
        title: 'بلاغت و آرایه‌های کلام',
        description: 'اصطلاحات سخنوری و کیفیت استدلال.',
        words: rhetoricList,
      },
      b: {
        title: 'امتیازدهی و رد در مناظره',
        description: 'واژگان نقد، اثبات و پاسخ در مناظره‌های جدی.',
        words: debateList,
      },
      listen: [
        'antithesis',
        'chiasmus',
        'tricolon',
        'rebuttal',
        'concession',
        'eloquence',
        'polemic',
        'unassailable',
      ],
      spell: [
        ['unscramble', 'rebuttal', 'ردیه، پاسخ دندان‌شکن', '🛡️'],
        ['unscramble', 'cadence', 'آهنگ و افت‌وخیز کلام', '🎵'],
        ['type', 'antithesis', 'تقابل و تضاد کلامی', '⚖️'],
        ['type', 'chiasmus', 'تقارن معکوس', '🔀'],
        ['type', 'fallacy', 'مغالطه', '⚠️'],
        ['type', 'substantiate', 'با مدرک اثبات کردن', '📑'],
      ],
    }),

    activity(
      U,
      'sort-figures',
      'sortit',
      meta(
        'سه‌گانه، تضاد یا تقارن معکوس؟',
        'هر جمله‌ی بلاغی را در دسته‌ی درست قرار بده.',
        ['grammar', 'en-c21-parallelism'],
        1,
        3,
      ),
      {
        instruction: 'در این جمله کدام آرایه‌ی توازن نحوی به کار رفته است؟',
        buckets: [
          { id: 'tricolon', label: 'سه‌گانه (Tricolon)', emoji: '3️⃣' },
          { id: 'antithesis', label: 'تضاد (Antithesis)', emoji: '⚖️' },
          { id: 'chiasmus', label: 'تقارن معکوس (Chiasmus)', emoji: '🔀' },
        ],
        items: cards('c', [
          [
            'We came to listen, to learn, and to act.',
            'tricolon',
            'آمدیم که بشنویم، بیاموزیم و عمل کنیم.',
          ],
          [
            'Clear in purpose, bold in scope, fair in outcome.',
            'tricolon',
            'در هدف روشن، در دامنه جسور و در نتیجه منصفانه.',
          ],
          [
            'Patience builds trust; haste destroys it.',
            'antithesis',
            'صبر اعتماد می‌سازد؛ شتاب آن را ویران می‌کند.',
          ],
          [
            'We do not live to work; we work to live.',
            'chiasmus',
            'برای کار زندگی نمی‌کنیم؛ برای زندگی کار می‌کنیم.',
          ],
          [
            'They promised reform, delivered delay, and blamed rivals.',
            'tricolon',
            'وعده‌ی اصلاح دادند، تأخیر تحویل دادند و رقبا را مقصر دانستند.',
          ],
          [
            'Better a harsh truth than a comforting illusion.',
            'antithesis',
            'حقیقت تلخ بهتر از توهم دلگرم‌کننده است.',
          ],
          [
            'Fail to prepare, and you prepare to fail.',
            'chiasmus',
            'اگر در آماده‌سازی کوتاهی کنی، برای شکست آماده می‌شوی.',
          ],
          [
            'Small savings today prevent huge debts tomorrow.',
            'antithesis',
            'پس‌انداز کوچک امروز مانع بدهی بزرگ فردا می‌شود.',
          ],
          [
            'Never let a fool kiss you, or a kiss fool you.',
            'chiasmus',
            'هرگز نگذار نادانی ببوسدت یا بوسه‌ای بفریبدت.',
          ],
          [
            'Built by craft, tested by time, trusted by all.',
            'tricolon',
            'ساخته‌ی مهارت، آزموده‌ی زمان، مورد اعتماد همگان.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-parallelism',
      'gapfill',
      meta(
        'حفظ توازن نحوی در جمله',
        'گزینه‌ای را انتخاب کن که ساختار دستوری هم‌تراز بسازد.',
        ['grammar', 'en-c21-parallelism'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The charter pledges to protect privacy, to widen access, and ___ transparent governance.',
            'to ensure',
            [
              [
                'ensuring',
                'دو عضو قبل با to + فعل ساده آمده‌اند؛ پس عضو سوم هم باید to ensure باشد.',
              ],
              ['the assurance of', 'تبدیل فعل به اسم توازن سه‌گانه را می‌شکند.'],
              ['ensured', 'زمان گذشته با دو مصدر قبلی هم‌تراز نیست.'],
            ],
            'منشور تعهد می‌دهد از حریم خصوصی محافظت کند، دسترسی را گسترش دهد و حکمرانی شفاف را تضمین نماید.',
          ),
          g(
            'g2',
            'Her argument was neither overly technical ___ devoid of human warmth.',
            'nor',
            [
              ['or', 'جفت ثابت neither همیشه nor است، نه or.'],
              ['and not', 'در ساختار هم‌تراز neither … nor نمی‌توان and not آورد.'],
              ['but', 'but با neither جفت نمی‌شود.'],
            ],
            'استدلال او نه بیش‌ازحد فنی بود و نه خالی از گرمای انسانی.',
          ),
          g(
            'g3',
            'True leadership requires listening with humility, deciding with clarity, and ___ with courage.',
            'acting',
            [
              ['to act', 'دو بخش قبلی اسم مصدر (-ing) هستند؛ پس acting توازن را حفظ می‌کند.'],
              ['act', 'فعل ساده با listening و deciding هم‌شکل نیست.'],
              ['action', 'اسم ساده به جای فعل -ing ریتم سه‌گانه را برهم می‌زند.'],
            ],
            'رهبری واقعی مستلزم شنیدن با فروتنی، تصمیم‌گیری با روشنی و عمل با شجاعت است.',
          ),
          g(
            'g4',
            'Not only did the report expose wasted funds, ___ practical alternatives.',
            'but it also proposed',
            [
              [
                'but also proposed',
                'چون بخش اول بند کامل وارونه است، در بخش دوم فاعل (it) توازن را کامل می‌کند.',
              ],
              ['and it proposed', 'جفت توازن‌ساز Not only همیشه but (also) است.'],
              ['but also proposing', 'اسم مصدر با بند صرف‌شده‌ی اول هم‌تراز نیست.'],
            ],
            'گزارش نه‌تنها هدررفت بودجه را افشا کرد، بلکه راهکارهای عملی هم پیشنهاد داد.',
          ),
          g(
            'g5',
            'The policy is bold in vision yet ___ in execution.',
            'cautious',
            [
              ['cautiously', 'عضو اول صفت (bold) است؛ پس عضو مقابل بعد از yet هم باید صفت باشد.'],
              ['caution', 'اسم caution با صفت bold هم‌نقش نیست.'],
              ['with caution', 'ساختار «صفت + in + اسم» اینجا صفت cautious می‌خواهد.'],
            ],
            'این سیاست در چشم‌انداز جسور اما در اجرا محتاطانه است.',
          ),
          g(
            'g6',
            'We must judge reforms not by the promises they make, ___ by the outcomes they deliver.',
            'but',
            [
              ['rather', 'ساختار متوازن «not by X, but by Y» با but کامل می‌شود.'],
              ['than', 'than برای مقایسه است، نه تضاد not … but.'],
              ['yet', 'در جفت رسمی not by …, but by … از but استفاده می‌شود.'],
            ],
            'باید اصلاحات را نه بر اساس وعده‌هایشان، بلکه بر اساس نتایجی که می‌آورند داوری کنیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-concession',
      'gapfill',
      meta(
        'امتیازدهی و رد رسمی',
        'ساختار بلاغی مناسب برای پذیرش و پاسخ را انتخاب کن.',
        ['grammar', 'en-c21-rhetorical-devices'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___, the committee still lacks a credible funding model.',
            'Be that as it may',
            [
              ['Be that as it might', 'عبارت ثابت با may ساخته می‌شود: Be that as it may.'],
              ['Being that as it may', 'این ساختار با وجه التزامی Be شروع می‌شود، نه Being.'],
              ['Be it as that may', 'ترتیب ثابت واژه‌ها Be that as it may است.'],
            ],
            'با این همه، کمیته هنوز الگوی تأمین مالی معتبری ندارد.',
          ),
          g(
            'g2',
            'Far be it from me ___ an economist, yet those projections overlook inflation.',
            'to lecture',
            [
              ['lecturing', 'بعد از Far be it from me همیشه مصدر با to می‌آید.'],
              ['lecture', 'مصدر بدون to در این عبارت درست نیست.'],
              ['for lecturing', 'حرف اضافه‌ی for اینجا اشتباه است؛ ساختار ثابت to + verb است.'],
            ],
            'دور از من باد که به یک اقتصاددان درس بدهم، اما آن پیش‌بینی‌ها تورم را نادیده می‌گیرند.',
          ),
          g(
            'g3',
            '___ to postpone the vote, delaying further will only deepen the impasse.',
            'Tempting though it is',
            [
              [
                'Though tempting it is',
                'در امتیازدهی پیش‌آمده، صفت Tempting باید اول بیاید، پیش از though.',
              ],
              [
                'Tempting although it is',
                'در این ساختار از though یا as استفاده می‌شود، نه although.',
              ],
              [
                'Tempted though it is',
                'فاعل it به کارِ به تعویق انداختن اشاره دارد و وسوسه‌انگیز است (Tempting).',
              ],
            ],
            'هرچند وسوسه‌انگیز است که رأی‌گیری را به تعویق بیندازیم، تأخیر بیشتر فقط بن‌بست را عمیق‌تر می‌کند.',
          ),
          g(
            'g4',
            '___ one might wish for an effortless transition, real reform demands patience.',
            'Much though',
            [
              ['Much although', 'در ساختار پیش‌آمده از though یا as استفاده می‌کنیم، نه although.'],
              ['Very though', 'قید ثابت در این ساختار Much است، نه Very.'],
              ['Though much', 'Much باید پیش از though قرار بگیرد: Much though one might wish.'],
            ],
            'هرچند انسان آرزوی گذاری بی‌دردسر دارد، اصلاح واقعی صبر می‌طلبد.',
          ),
          g(
            'g5',
            'Who among us ___ willingly surrender due process for mere convenience?',
            'would',
            [
              ['does', 'در پرسش بلاغی فرضی، would لحن چالشی و شرطیِ طبیعی می‌سازد.'],
              ['is', 'پیش از فعل ساده‌ی surrender نمی‌توان is آورد.'],
              ['has', 'بعد از has اسم مفعول لازم است، نه فعل ساده‌ی surrender.'],
            ],
            'کدام‌یک از ما حاضر است دادرسی عادلانه را فدای صرفِ راحتی کند؟',
          ),
          g(
            'g6',
            'Convincing ___ the opening speech sounded, it failed to address the data.',
            'as',
            [
              ['although', 'پس از صفت پیش‌آمده فقط as یا though می‌آید، نه although.'],
              ['despite', 'despite حرف اضافه است و بند با فاعل و فعل نمی‌گیرد.'],
              ['while', 'while در جایگاه پس از صفت پیش‌آمده به کار نمی‌رود.'],
            ],
            'هرچند سخنرانی آغازین قانع‌کننده به نظر می‌رسید، به داده‌ها نپرداخت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی بلاغی',
        'واژه‌ها را با توازن و ترتیب درست بچین.',
        ['grammar', 'en-c21-rhetorical-devices'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'هرچند وسوسه‌انگیز است که منتظر بمانیم، باید امروز اقدام کنیم.',
            ['Tempting', 'though', 'it', 'is', 'to', 'wait,', 'we', 'must', 'act', 'today.'],
            { extra: ['although'] },
          ),
          sent('s2', 'دور از من باد که نیت داوران را زیر سؤال ببرم.', [
            'Far',
            'be',
            'it',
            'from',
            'me',
            'to',
            'question',
            'the',
            'judges’',
            'motives.',
          ]),
          sent(
            's3',
            'با این همه، بودجه هنوز کافی نیست.',
            ['Be', 'that', 'as', 'it', 'may,', 'the', 'budget', 'is', 'still', 'insufficient.'],
            { extra: ['might'] },
          ),
          sent('s4', 'صبر اعتماد می‌سازد؛ شتاب آن را ویران می‌کند.', [
            'Patience',
            'builds',
            'trust;',
            'haste',
            'destroys',
            'it.',
          ]),
          sent('s5', 'ما برای کار زندگی نمی‌کنیم؛ برای زندگی کار می‌کنیم.', [
            'We',
            'do',
            'not',
            'live',
            'to',
            'work;',
            'we',
            'work',
            'to',
            'live.',
          ]),
          sent('s6', 'هرچند ممکن است آرزوی خلافش را داشته باشیم، منابع محدودند.', [
            'Much',
            'though',
            'one',
            'might',
            'wish',
            'otherwise,',
            'resources',
            'are',
            'finite.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز بلاغت و مناظره', 'درست یا غلط؟', ['grammar', 'en-c21-parallelism'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «We came to listen, to learn, and to act.» نمونه‌ای از tricolon است.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «She enjoys reading, to debate, and writing.» توازن نحوی درستی دارد.',
            false,
            'برای توازن نحوی هر سه باید هم‌شکل باشند: reading, debating, and writing.',
          ),
          tf('b3', 'در chiasmus ترتیب دو عنصر در بخش دوم برعکس می‌شود (A–B / B–A).', true),
          tf(
            'b4',
            'بعد از «Far be it from me» باید فعل با -ing بیاید.',
            false,
            'ساختار ثابت با مصدر با to است: Far be it from me to …',
          ),
          tf(
            'b5',
            'عبارت «Be that as it may» بخشی از حرف مقابل را می‌پذیرد اما نتیجه را رد می‌کند.',
            true,
          ),
          tf(
            'b6',
            'می‌توان گفت «Tempting although it is to delay…».',
            false,
            'بعد از صفت پیش‌آمده فقط though یا as می‌آید، نه although.',
          ),
          tf('b7', 'پرسش بلاغی برای تأکید و اقناع است، نه گرفتن اطلاعات تازه.', true),
          tf(
            'b8',
            'واژه‌ی «specious» به معنای «استدلال محکم و خدشه‌ناپذیر» است.',
            false,
            'specious یعنی ظاهرفریب؛ استدلالی که در ظاهر درست است اما در اصل سست است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'مناظره‌ی سالن شهر',
        'با ابزارهای امتیازدهی و توازن نحوی در مناظره دفاع کن.',
        ['communication', 'c21-debate'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'town-hall-debate',
            title: 'مناظره بر سر طرح حمل‌ونقل',
            emoji: '🏛️',
            setting:
              'روی صحنه‌ی مناظره به انتقادهای نماینده‌ی مخالف درباره‌ی طرح قطار شهری پاسخ می‌دهی.',
            turns: [
              say(
                'Marcus',
                'Your rail plan sounds visionary, yet the initial cost is undeniably steep.',
                'طرح ریلی شما چشم‌انداز بلندی دارد، اما هزینه‌ی اولیه‌اش بی‌تردید سنگین است.',
              ),
              you(
                'Be that as it may, inaction will cost commuters far more over the next decade.',
                [
                  'Be that as it might, inaction will cost commuters far more over the next decade.',
                  'عبارت ثابت Be that as it may است، نه might.',
                ],
                [
                  'Being that as it may, inaction will cost commuters far more over the next decade.',
                  'این ساختار با شکل ساده‌ی التزامی Be شروع می‌شود.',
                ],
              ),
              say(
                'Marcus',
                'Could we not simply expand the existing bus lanes and revisit rail in five years?',
                'آیا نمی‌شود فقط خطوط اتوبوس فعلی را گسترش دهیم و پنج سال دیگر سراغ قطار برویم؟',
              ),
              you(
                'Tempting though it is to choose a quick fix, bus lanes cannot carry peak demand.',
                [
                  'Tempting although it is to choose a quick fix, bus lanes cannot carry peak demand.',
                  'بعد از صفت پیش‌آمده فقط though یا as درست است، نه although.',
                ],
                [
                  'Though tempting it is to choose a quick fix, bus lanes cannot carry peak demand.',
                  'در این ساختار صفت باید پیش از though قرار بگیرد.',
                ],
              ),
              say(
                'Marcus',
                'And how would you summarise the case for voters still on the fence?',
                'و چگونه استدلالتان را برای رأی‌دهندگانی که هنوز مرددند خلاصه می‌کنید؟',
              ),
              you(
                'We need transit that is clean in design, reliable in service, and fair in price.',
                [
                  'We need transit that is clean in design, reliably serving, and fair in price.',
                  'برای توازن سه‌گانه هر سه عضو باید ساختار یکسان «صفت + in + اسم» داشته باشند.',
                ],
                [
                  'We need transit that is clean in design, reliable in service, and pricing fairly.',
                  'عضو سوم هم باید هم‌تراز با دو عضو اول باشد: fair in price.',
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
        'چالش: بلاغت و اقناع',
        'واژگان و ساختارهای مناظره‌ی این درس را بسنج.',
        ['vocabulary', 'c21-debate'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'rebuttal', 'ردیه، پاسخ دندان‌شکن', ['مغالطه', 'سخنوری', 'امتیازدهی']),
          qs('c2', 'specious', 'ظاهرفریب و سست', ['مستدل و قانع‌کننده', 'خدشه‌ناپذیر', 'پرطنین']),
          q(
            'c3',
            'Far be it from me ___ your methodology, yet the sample is tiny.',
            'to challenge',
            ['challenging', 'challenge', 'for challenging'],
          ),
          q('c4', 'The proposal aims to lower costs, raise quality, and ___ waste.', 'eliminate', [
            'eliminating',
            'the elimination of',
            'eliminated',
          ]),
          qs('c5', 'tenuous', 'سست و کم‌بنیه', ['سرسخت و پیگیر', 'بسیار گیرا', 'شیوا']),
          q('c6', '___ one might wish for unanimity, debate strengthens policy.', 'Much though', [
            'Much although',
            'Very though',
            'Though much',
          ]),
          qs('c7', 'substantiate', 'با مدرک اثبات کردن', [
            'ابطال کردن',
            'تضعیف کردن',
            'اعتراض کردن',
          ]),
          q(
            'c8',
            'Neither reckless speed ___ endless hesitation will save the enterprise.',
            'nor',
            ['or', 'but', 'and not'],
          ),
        ],
      },
    ),
  ],
};
