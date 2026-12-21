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

const U = 'en-c1-2-prepositions';

const financeList = vocabList(U, 'مالی، حسابرسی و بدهی', [
  ['solvency', 'توان پرداخت بدهی', '🏦'],
  ['liquidity', 'نقدینگی', '💧'],
  ['ledger', 'دفتر کل حسابداری', '📒'],
  ['equity', 'سهام، ارزش خالص دارایی', '📈'],
  ['default', 'نکول، ناتوانی در بازپرداخت', '🚨'],
  ['volatility', 'نوسان شدید بازار', '📊'],
  ['overheads', 'هزینه‌های بالاسری', '🧾'],
  ['mortgage', 'وام مسکن', '🏠'],
  ['trustee', 'امین، متولی مالی', '🤝'],
  ['acquisition', 'تملک و خرید شرکت', '🏢'],
  ['accrue', 'انباشته شدن سود یا بهره', '⏳'],
  ['restructure', 'بازساختار کردن بدهی', '🔧'],
]);

const prepLexList = vocabList(U, 'دقت حرف اضافه‌ای در متن رسمی', [
  ['averse', 'بیزار، ریسک‌گریز', '🛑'],
  ['conducive', 'مساعد، زمینه‌ساز', '🌱'],
  ['tantamount', 'هم‌سنگ، به منزله‌ی', '⚖️'],
  ['oblivious', 'بی‌خبر، بی‌توجه', '🙈'],
  ['penchant', 'گرایش و علاقه‌ی خاص', '🎯'],
  ['discrepancy', 'مغایرت، ناهمخوانی', '🔍'],
  ['implication', 'پیامد و دلالت', '➡️'],
  ['in lieu of', 'به‌جای', '🔄'],
  ['by virtue of', 'به‌موجب، به سبب', '📜'],
  ['irrespective of', 'صرف‌نظر از', '🧭'],
  ['at the expense of', 'به بهای، به ضرر', '💸'],
  ['with a view to', 'به قصدِ، با هدفِ', '🔭'],
]);

const all = [...financeList, ...prepLexList];

export const prepositions: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 7,
    title: 'Prepositional Precision',
    subtitle:
      'حروف اضافه‌ی مرکب و ثابت: in light of، in lieu of، with a view to -ing، averse to، conducive to و discrepancy between',
    emoji: '💶',
    goals: [
      'حروف اضافه‌ی مرکب رسمی مانند in light of، in lieu of، by virtue of و at the expense of را دقیق به کار ببرم',
      'بعد از with a view to، averse to، conducive to و tantamount to از اسم یا شکل -ing استفاده کنم',
      'هم‌نشینی دقیق صفت‌ها و اسم‌ها با حروف اضافه (penchant for، implications for، discrepancy between) را رعایت کنم',
      'در گزارش‌ها و گفت‌وگوهای مالی بدون خطای حرف اضافه‌ای استدلال کنم',
    ],
    grammar: [
      'complex prepositions (in light of, in lieu of, with a view to -ing, on behalf of, by virtue of, at the expense of, irrespective of)',
      'adjective & noun prepositions (averse to, conducive to, tantamount to, oblivious to, penchant for, implications for, discrepancy between)',
    ],
    vocabFields: ['مالی، حسابرسی و بدهی', 'دقت حرف اضافه‌ای در متن رسمی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'finance-debt', {
      a: {
        title: 'مالی، حسابرسی و بدهی',
        description: 'واژگان کلیدی بانکی، حسابرسی و مدیریت بدهی.',
        words: financeList,
      },
      b: {
        title: 'دقت حرف اضافه‌ای در متن رسمی',
        description: 'صفت‌ها، اسم‌ها و حروف اضافه‌ی مرکب سطح C1.',
        words: prepLexList,
      },
      listen: [
        'solvency',
        'liquidity',
        'volatility',
        'overheads',
        'acquisition',
        'conducive',
        'tantamount',
        'discrepancy',
      ],
      spell: [
        ['unscramble', 'solvency', 'توان پرداخت بدهی', '🏦'],
        ['unscramble', 'conducive', 'مساعد، زمینه‌ساز', '🌱'],
        ['type', 'liquidity', 'نقدینگی', '💧'],
        ['type', 'discrepancy', 'مغایرت، ناهمخوانی', '🔍'],
        ['type', 'tantamount', 'هم‌سنگ، به منزله‌ی', '⚖️'],
        ['type', 'oblivious', 'بی‌خبر، بی‌توجه', '🙈'],
      ],
    }),

    activity(
      U,
      'sort-prepositions',
      'sortit',
      meta(
        'کدام حرف اضافه می‌آید؟',
        'واژه‌ها و عبارت‌ها را بر اساس حرف اضافه‌ی ثابتشان دسته‌بندی کن.',
        ['grammar', 'en-c12-adj-noun-preps'],
        1,
        3,
      ),
      {
        instruction: 'این واژه یا عبارت با کدام حرف اضافه می‌آید؟',
        buckets: [
          { id: 'to', label: '+ to', emoji: '➡️' },
          { id: 'for', label: '+ for', emoji: '🎯' },
          { id: 'of', label: '+ of', emoji: '📜' },
        ],
        items: cards('c', [
          ['averse ___ speculative debt', 'to', 'بیزار از بدهی سفته‌بازانه'],
          ['a penchant ___ risky acquisitions', 'for', 'گرایش خاص به تملک‌های پرریسک'],
          ['in lieu ___ a cash bonus', 'of', 'به‌جای پاداش نقدی'],
          ['conducive ___ steady investment', 'to', 'مساعد برای سرمایه‌گذاری پایدار'],
          ['serious implications ___ small lenders', 'for', 'پیامدهای جدی برای وام‌دهندگان کوچک'],
          ['by virtue ___ her seat on the board', 'of', 'به‌موجب کرسی او در هیئت‌مدیره'],
          ['tantamount ___ defaulting on the bond', 'to', 'به منزله‌ی نکول اوراق قرضه'],
          ['irrespective ___ market volatility', 'of', 'صرف‌نظر از نوسان بازار'],
          ['oblivious ___ the liquidity crunch', 'to', 'بی‌خبر از بحران نقدینگی'],
          ['with a view ___ cutting overheads', 'to', 'با هدف کاهش هزینه‌های بالاسری'],
        ]),
      },
    ),

    activity(
      U,
      'gap-complex',
      'gapfill',
      meta(
        'حروف اضافه‌ی مرکب رسمی',
        'حرف اضافه‌ی مرکب دقیق را بر اساس رابطه‌ی معنایی جمله انتخاب کن.',
        ['grammar', 'en-c12-complex-prepositions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ the sudden inflation spike, the central bank delayed interest-rate cuts.',
            'In light of',
            [
              ['In lieu of', 'in lieu of یعنی «به‌جای»، اما اینجا معنا «با توجه به» است.'],
              ['On behalf of', 'on behalf of یعنی «از طرفِ کسی».'],
              ['By virtue of', 'by virtue of یعنی «به‌موجبِ» یک حق یا ویژگی.'],
            ],
            'با توجه به جهش ناگهانی تورم، بانک مرکزی کاهش نرخ بهره را به تعویق انداخت.',
          ),
          g(
            'g2',
            'Senior partners accepted company equity ___ an annual cash bonus.',
            'in lieu of',
            [
              ['in light of', 'in light of یعنی «با توجه به»، نه «به‌جای».'],
              ['at the expense of', 'معنای اینجا جایگزینی توافقی است («به‌جای»)، نه آسیب زدن.'],
              ['irrespective of', 'irrespective of یعنی «صرف‌نظر از».'],
            ],
            'شرکای ارشد به‌جای پاداش نقدی سالانه، سهام شرکت را پذیرفتند.',
          ),
          g(
            'g3',
            'The firm restructured its short-term debt with a view to ___ monthly repayments.',
            'lowering',
            [
              [
                'lower',
                'در عبارت with a view to، کلمه‌ی to حرف اضافه است و فعلِ -ing می‌گیرد: lowering.',
              ],
              [
                'be lowered',
                'به‌جز نبود -ing، ساختار معلومِ lowering با فاعل The firm هماهنگ است.',
              ],
              ['have lowered', 'بعد از حرف اضافه‌ی to از مصدر ساده استفاده نمی‌کنیم.'],
            ],
            'شرکت بدهی کوتاه‌مدت خود را با هدف کاهش اقساط ماهانه بازساختار کرد.',
          ),
          g(
            'g4',
            'The trustee signed the restructuring deed ___ all minority shareholders.',
            'on behalf of',
            [
              ['at the expense of', 'امین به نمایندگی از سهامداران امضا کرد، نه به ضرر آن‌ها.'],
              ['in lieu of', 'in lieu of یعنی «به‌جای»، اما اینجا نمایندگی رسمی مدنظر است.'],
              ['with a view to', 'with a view to یعنی «به قصدِ».'],
            ],
            'متولی مالی سند بازساختار را از طرف همه‌ی سهامداران خرد امضا کرد.',
          ),
          g(
            'g5',
            'Pursuing rapid quarterly profits ___ long-term solvency proved disastrous.',
            'at the expense of',
            [
              [
                'on behalf of',
                'معنای جمله قربانی کردن توان پرداخت بدهی به بهای سود کوتاه‌مدت است.',
              ],
              ['by virtue of', 'by virtue of یعنی «به‌موجبِ».'],
              ['in light of', 'in light of یعنی «با توجه به».'],
            ],
            'دنبال کردن سود سریع فصلی به بهای توان پرداخت بدهی بلندمدت فاجعه‌بار شد.',
          ),
          g(
            'g6',
            'Interest continues to accrue on overdue balances ___ temporary market dips.',
            'irrespective of',
            [
              ['in lieu of', 'in lieu of یعنی «به‌جای».'],
              ['on behalf of', 'on behalf of یعنی «از طرفِ».'],
              ['with a view to', 'with a view to یعنی «با هدفِ».'],
            ],
            'بهره بر مانده‌های سررسیدگذشته صرف‌نظر از افت‌های موقت بازار همچنان انباشته می‌شود.',
          ),
          g(
            'g7',
            'She chairs the audit committee ___ her twenty years in sovereign banking.',
            'by virtue of',
            [
              ['at the expense of', 'معنای جمله «به سببِ / به‌موجبِ» سابقه است، نه به ضرر آن.'],
              ['in lieu of', 'in lieu of یعنی «به‌جای».'],
              ['irrespective of', 'irrespective of معنا را برعکس می‌کند («صرف‌نظر از»).'],
            ],
            'او به سبب بیست سال سابقه‌اش در بانکداری دولتی، ریاست کمیته‌ی حسابرسی را بر عهده دارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-adj-noun',
      'gapfill',
      meta(
        'حروف اضافه‌ی ثابت پس از صفت و اسم',
        'حرف اضافه یا شکل فعل درست را پس از صفت‌ها و اسم‌های مالی انتخاب کن.',
        ['grammar', 'en-c12-adj-noun-preps'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Conservative pension funds are generally averse ___ taking leveraged bets.',
            'to',
            [
              ['of', 'صفت averse همیشه با to می‌آید: averse to.'],
              ['from', 'حرف اضافه‌ی averse کلمه‌ی to است، نه from.'],
              ['against', 'با averse از to استفاده می‌کنیم.'],
            ],
            'صندوق‌های بازنشستگی محافظه‌کار معمولاً از ریسک‌های اهرمی بیزارند.',
          ),
          g(
            'g2',
            'Predictable tax policy is far more conducive ___ steady capital investment.',
            'to',
            [
              ['for', 'با conducive همیشه حرف اضافه‌ی to می‌آید، نه for.'],
              ['with', 'عبارت ثابت conducive to است.'],
              ['in', 'حرف اضافه‌ی درست to است.'],
            ],
            'سیاست مالیاتی قابل‌پیش‌بینی بسیار بیشتر زمینه‌ساز سرمایه‌گذاری پایدار است.',
          ),
          g(
            'g3',
            'Concealing off-balance-sheet debt is tantamount to ___ the regulators.',
            'misleading',
            [
              [
                'mislead',
                'در tantamount to، کلمه‌ی to حرف اضافه است و فعلِ -ing می‌گیرد: misleading.',
              ],
              ['misled', 'اینجا فاعلی/جراند لازم است، نه اسم مفعول.'],
              ['to mislead', 'دوباره to آوردن نادرست است.'],
            ],
            'پنهان کردن بدهی خارج از ترازنامه به منزله‌ی گمراه کردن نهادهای ناظر است.',
          ),
          g(
            'g4',
            'Auditors flagged a glaring discrepancy ___ the quarterly ledger and bank statements.',
            'between',
            [
              [
                'among',
                'وقتی دقیقاً دو مورد (ledger and bank statements) مقایسه می‌شوند، between درست است.',
              ],
              ['from', 'اسم discrepancy برای مقایسه‌ی دو چیز با between می‌آید.'],
              ['to', 'حرف اضافه‌ی استاندارد discrepancy between A and B است.'],
            ],
            'حسابرسان مغایرتی آشکار میان دفتر کل فصلی و صورت‌حساب‌های بانکی گزارش کردند.',
          ),
          g(
            'g5',
            'Rising mortgage rates carry serious implications ___ first-time buyers.',
            'for',
            [
              ['to', 'اسم implications معمولاً با for می‌آید: implications for.'],
              ['on', 'به‌جای on، هم‌نشین دقیق implications حرف اضافه‌ی for است.'],
              ['at', 'implications با at ترکیب نمی‌شود.'],
            ],
            'افزایش نرخ وام مسکن پیامدهای جدی برای خریداران خانه اولی دارد.',
          ),
          g(
            'g6',
            'The former chief executive had a costly penchant ___ debt-fuelled acquisitions.',
            'for',
            [
              ['to', 'اسم penchant همیشه با for می‌آید: a penchant for.'],
              ['of', 'هم‌نشین ثابت penchant کلمه‌ی for است، نه of.'],
              ['in', 'عبارت درست penchant for است.'],
            ],
            'مدیرعامل پیشین گرایش پرهزینه‌ای به تملک‌های مبتنی بر بدهی داشت.',
          ),
          g(
            'g7',
            'Until liquidity dried up, the board remained oblivious ___ the mounting default risk.',
            'to',
            [
              ['about', 'صفت oblivious با to (یا گاهی of) می‌آید، نه about.'],
              ['from', 'oblivious با from به کار نمی‌رود.'],
              ['with', 'عبارت استاندارد oblivious to است.'],
            ],
            'تا زمانی که نقدینگی خشک نشد، هیئت‌مدیره از خطر فزاینده‌ی نکول بی‌خبر ماند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با دقت حرف اضافه‌ای',
        'واژه‌ها را مرتب کن تا جمله‌ای رسمی و مالی بسازی.',
        ['grammar', 'en-c12-complex-prepositions'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'او به‌جای پاداش نقدی سهام شرکت را پذیرفت.',
            ['She', 'accepted', 'shares', 'in', 'lieu', 'of', 'a', 'cash', 'bonus.'],
            { extra: ['to'] },
          ),
          sent(
            's2',
            'آن‌ها با هدف کاهش هزینه‌های بالاسری بدهی را بازساختار کردند.',
            [
              'They',
              'restructured',
              'the',
              'debt',
              'with',
              'a',
              'view',
              'to',
              'cutting',
              'overheads.',
            ],
            { extra: ['cut'] },
          ),
          sent('s3', 'حسابرسان مغایرتی میان دو دفتر کل یافتند.', [
            'Auditors',
            'found',
            'a',
            'discrepancy',
            'between',
            'the',
            'two',
            'ledgers.',
          ]),
          sent(
            's4',
            'تورم باثبات برای سرمایه‌گذاری بلندمدت مساعد است.',
            ['Stable', 'inflation', 'is', 'conducive', 'to', 'long-term', 'investment.'],
            { extra: ['for'] },
          ),
          sent('s5', 'این سیاست پیامدهایی برای وام‌گیرندگان خرد دارد.', [
            'This',
            'policy',
            'has',
            'implications',
            'for',
            'small',
            'borrowers.',
          ]),
          sent('s6', 'با توجه به ممیزی، بانک هزینه‌ها را مسدود کرد.', [
            'In',
            'light',
            'of',
            'the',
            'audit,',
            'the',
            'bank',
            'froze',
            'spending.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز حروف اضافه‌ی پیچیده', 'درست یا غلط؟', ['grammar', 'en-c12-adj-noun-preps'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'عبارت «with a view to reducing overheads» درست است.', true),
          tf(
            'b2',
            'عبارت «with a view to reduce overheads» درست است.',
            false,
            'در with a view to واژه‌ی to حرف اضافه است و شکل -ing می‌گیرد: reducing.',
          ),
          tf('b3', 'عبارت «conducive to steady growth» درست است.', true),
          tf(
            'b4',
            'عبارت «averse of high risk» درست است.',
            false,
            'صفت averse با to می‌آید: averse to high risk.',
          ),
          tf('b5', 'عبارت «in lieu of overtime pay» یعنی به‌جای اضافه‌کاری و درست است.', true),
          tf(
            'b6',
            'عبارت «irrespective to market volatility» درست است.',
            false,
            'عبارت ثابت irrespective of است، نه irrespective to.',
          ),
          tf('b7', 'عبارت «a discrepancy between revenue and invoices» درست است.', true),
          tf(
            'b8',
            'عبارت «tantamount to default» وقتی default فعل باشد درست است.',
            false,
            'بعد از tantamount to باید اسم یا فعلِ -ing بیاید: tantamount to defaulting.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست حسابرسی مالی',
        'با حسابرس ارشد درباره‌ی گزارش فصلی، نقدینگی و بازساختار بدهی حرف بزن.',
        ['communication', 'finance-debt'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'audit-review',
            title: 'بازبینی گزارش مالی فصلی',
            emoji: '💶',
            setting: 'در اتاق جلسات بانک با حسابرس ارشد درباره‌ی بدهی یک شرکت بحث می‌کنی.',
            turns: [
              say(
                'Meera',
                'Why did the lenders suddenly pause the credit line this morning?',
                'چرا وام‌دهندگان امروز صبح ناگهان خط اعتباری را متوقف کردند؟',
              ),
              you(
                'In light of the audit, they spotted a discrepancy between two ledgers.',
                [
                  'In lieu of the audit, they spotted a discrepancy between two ledgers.',
                  'in lieu of یعنی «به‌جای»؛ اینجا معنای «با توجه به» (In light of) لازم است.',
                ],
                [
                  'In light of the audit, they spotted a discrepancy to two ledgers.',
                  'discrepancy برای مقایسه‌ی دو چیز با between می‌آید.',
                ],
              ),
              say(
                'Meera',
                'And what is the restructuring team proposing for the next quarter?',
                'و تیم بازساختار برای فصل آینده چه پیشنهادی دارد؟',
              ),
              you(
                'They are trimming overheads with a view to restoring liquidity.',
                [
                  'They are trimming overheads with a view to restore liquidity.',
                  'بعد از with a view to شکل -ing می‌آید: restoring.',
                ],
                [
                  'They are trimming overheads with a view for restoring liquidity.',
                  'حرف اضافه‌ی ثابت این عبارت to است: with a view to.',
                ],
              ),
              say(
                'Meera',
                'Will conservative investors back the new bond issue?',
                'آیا سرمایه‌گذاران محافظه‌کار از انتشار اوراق جدید حمایت می‌کنند؟',
              ),
              you(
                'Not easily—most of them are averse to taking on such volatility.',
                [
                  'Not easily—most of them are averse of taking on such volatility.',
                  'حرف اضافه‌ی averse کلمه‌ی to است: averse to.',
                ],
                [
                  'Not easily—most of them are averse to take on such volatility.',
                  'اینجا to حرف اضافه است و شکل -ing می‌گیرد: taking.',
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
        'چالش: حروف اضافه‌ی پیچیده',
        'همه‌ی واژگان مالی و حروف اضافه‌ی این درس را بیازما.',
        ['vocabulary', 'finance-debt'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'solvency', 'توان پرداخت بدهی', [
            'نوسان بازار',
            'هزینه‌های بالاسری',
            'وام مسکن',
          ]),
          qs('c2', 'penchant', 'گرایش و علاقه‌ی خاص', ['مغایرت', 'نقدینگی', 'تملک شرکت']),
          q('c3', 'The firm sold two branches with a view to ___ its core debt.', 'settling', [
            'settle',
            'settled',
            'be settle',
          ]),
          q('c4', 'High volatility is rarely conducive ___ patient retirement savings.', 'to', [
            'for',
            'with',
            'of',
          ]),
          q('c5', 'Delaying repayment another quarter would be tantamount ___ default.', 'to', [
            'with',
            'for',
            'of',
          ]),
          qs('c6', 'accrue', 'انباشته شدن سود یا بهره', [
            'بازساختار کردن',
            'نکول کردن',
            'حسابرسی کردن',
          ]),
          q(
            'c7',
            'Chasing short-term equity gains ___ solvency hurt the bank.',
            'at the expense of',
            ['on behalf of', 'in lieu of', 'by virtue of'],
          ),
          q('c8', 'The new lending cap has major implications ___ regional mortgages.', 'for', [
            'on',
            'at',
            'with',
          ]),
        ],
      },
    ),
  ],
};
