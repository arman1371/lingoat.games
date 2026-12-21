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

const U = 'en-c2-1-metaphor';

const metaphorList = vocabList(U, 'استعاره‌های اقتصادی و عمومی', [
  ['weather the storm', 'از بحران جان سالم به در بردن', '⛈️'],
  ['bolster', 'تقویت کردن، پشتیبانی کردن', '🏛️'],
  ['erode', 'فرسایش دادن، کم‌کم از بین بردن', '🪨'],
  ['watershed', 'نقطه‌ی عطف تاریخی', '🌊'],
  ['ripple effect', 'اثر موجی و زنجیره‌ای', '💧'],
  ['bottleneck', 'گلوگاه و گره کار', '🍾'],
  ['cornerstone', 'سنگ‌بنا، پایه‌ی اصلی', '🧱'],
  ['shore up', 'سرپا نگه داشتن، استحکام بخشیدن', '🪵'],
  ['derail', 'از مسیر خارج کردن', '🚂'],
  ['stay afloat', 'سرپا ماندن (مالی)', '⛵'],
  ['gain traction', 'جان گرفتن، مورد استقبال واقع شدن', '⚙️'],
  ['fend off', 'دفع کردن، جلوی حمله را گرفتن', '🛡️'],
]);

const binomialList = vocabList(U, 'جفت‌واژه‌های ثابت', [
  ['by and large', 'به‌طور کلی، روی هم رفته', '🌐'],
  ['null and void', 'باطل و بی‌اعتبار', '🚫'],
  ['pros and cons', 'مزایا و معایب', '⚖️'],
  ['wear and tear', 'فرسودگی ناشی از مصرف عادی', '🔧'],
  ['trial and error', 'آزمون و خطا', '🧪'],
  ['far and wide', 'از همه‌جا، در دوردست‌ها', '🗺️'],
  ['part and parcel', 'بخش جدایی‌ناپذیر', '📦'],
  ['safe and sound', 'سالم و سلامت', '🛟'],
  ['give and take', 'بده‌بستان و سازش', '🤝'],
  ['ups and downs', 'فراز و نشیب‌ها', '📈'],
  ['rank and file', 'بدنه و اعضای عادی سازمان', '👥'],
  ['ins and outs', 'زیر و بم، جزئیات کامل', '🔍'],
]);

const all = [...metaphorList, ...binomialList];

export const metaphor: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 3,
    title: 'Conceptual Metaphor',
    subtitle: 'خانواده‌های استعاره در اقتصاد و گفتمان عمومی و جفت‌واژه‌های ثابت (Binomials)',
    emoji: '🌊',
    goals: [
      'استعاره‌های آب، معماری، مسیر و نبرد را در تحلیل‌های اقتصادی به کار ببرم',
      'از قاطی کردن استعاره‌های ناهماهنگ در یک جمله پرهیز کنم',
      'جفت‌واژه‌های ثابت مثل by and large و null and void را با ترتیب درست استفاده کنم',
      'حرف اضافه و هم‌نشینی دقیق این تعبیرها را در متن رسمی رعایت کنم',
    ],
    grammar: ['conceptual metaphor families', 'fixed binomial pairs'],
    vocabFields: ['استعاره‌های اقتصادی و عمومی', 'جفت‌واژه‌های ثابت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-economy', {
      a: {
        title: 'استعاره‌های اقتصادی و عمومی',
        description: 'تصویرهای رایج برای بحران، رشد و فرسایش در اقتصاد.',
        words: metaphorList,
      },
      b: {
        title: 'جفت‌واژه‌های ثابت',
        description: 'ترکیب‌های دوکلمه‌ای با ترتیب تغییرناپذیر.',
        words: binomialList,
      },
      listen: [
        'watershed',
        'bottleneck',
        'bolster',
        'erode',
        'cornerstone',
        'ripple effect',
        'null and void',
        'part and parcel',
      ],
      spell: [
        ['unscramble', 'bolster', 'تقویت کردن، پشتیبانی کردن', '🏛️'],
        ['unscramble', 'watershed', 'نقطه‌ی عطف تاریخی', '🌊'],
        ['type', 'bottleneck', 'گلوگاه و گره کار', '🍾'],
        ['type', 'cornerstone', 'سنگ‌بنا، پایه‌ی اصلی', '🧱'],
        ['type', 'erode', 'فرسایش دادن، کم‌کم از بین بردن', '🪨'],
        ['type', 'derail', 'از مسیر خارج کردن', '🚂'],
      ],
    }),

    activity(
      U,
      'sort-metaphors',
      'sortit',
      meta(
        'آب، معماری یا مسیر؟',
        'هر استعاره را به خانواده‌ی مفهومی‌اش وصل کن.',
        ['grammar', 'en-c21-metaphor-families'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت استعاری از کدام حوزه‌ی تصویری گرفته شده است؟',
        buckets: [
          { id: 'water', label: 'آب و طوفان', emoji: '🌊' },
          { id: 'building', label: 'معماری و سازه', emoji: '🏛️' },
          { id: 'journey', label: 'مسیر و حرکت', emoji: '🚂' },
        ],
        items: cards('c', [
          ['weather the storm', 'water', 'از طوفان و بحران گذر کردن'],
          ['a ripple effect', 'water', 'اثر موجی و زنجیره‌ای'],
          ['stay afloat', 'water', 'روی آب و سرپا ماندن'],
          ['a watershed moment', 'water', 'نقطه‌ی عطف سرنوشت‌ساز'],
          ['bolster confidence', 'building', 'اعتماد را تقویت کردن'],
          ['erode purchasing power', 'building', 'قدرت خرید را فرسایش دادن'],
          ['the cornerstone of policy', 'building', 'سنگ‌بنای سیاست'],
          ['shore up reserves', 'building', 'ذخایر را استحکام بخشیدن'],
          ['a supply bottleneck', 'journey', 'گلوگاه زنجیره‌ی تأمین'],
          ['derail negotiations', 'journey', 'مذاکرات را از ریل خارج کردن'],
        ]),
      },
    ),

    activity(
      U,
      'gap-metaphor',
      'gapfill',
      meta(
        'استعاره‌های دقیق در متن اقتصادی',
        'واژه‌ی استعاری هم‌خوان با تصویر جمله را انتخاب کن.',
        ['grammar', 'en-c21-metaphor-families'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Family-owned exporters relied on cash reserves to ___ the storm during the downturn.',
            'weather',
            [
              [
                'weather through',
                'weather در این تعبیر متعدی است و بدون through می‌آید: weather the storm.',
              ],
              ['erode', 'erode یعنی فرسایش دادن و با طوفان هم‌نشین نمی‌شود.'],
              ['bolster', 'bolster یعنی تقویت کردن، نه جان سالم به در بردن از طوفان.'],
            ],
            'صادرکنندگان خانوادگی در دوران رکود برای گذر از طوفان به ذخایر نقدی تکیه کردند.',
          ),
          g(
            'g2',
            'Years of double-digit inflation gradually ___ household savings.',
            'eroded',
            [
              ['derailed', 'derail برای فرایند یا برنامه به کار می‌رود، نه کاهش تدریجی پس‌انداز.'],
              ['bolstered', 'bolster معنای برعکس دارد (تقویت کردن).'],
              ['fended off', 'fend off یعنی دفع کردن حمله، نه فرسایش دادن.'],
            ],
            'سال‌ها تورم دورقمی به‌تدریج پس‌انداز خانوارها را فرسایش داد.',
          ),
          g(
            'g3',
            'A port strike in Rotterdam sent a ___ across European assembly lines.',
            'ripple effect',
            [
              ['ripple affect', 'affect فعل است؛ اینجا اسم effect لازم است.'],
              ['cornerstone', 'cornerstone یعنی سنگ‌بنا و با ارسال موج هم‌خوانی ندارد.'],
              ['watershed', 'watershed به نقطه‌ی عطف زمانی اشاره دارد، نه اثر زنجیره‌ای.'],
            ],
            'اعتصاب بندر روتردام اثر موجی در سراسر خطوط مونتاژ اروپا ایجاد کرد.',
          ),
          g(
            'g4',
            'Emergency credit lines were approved to ___ fragile regional lenders.',
            'bolster',
            [
              ['erode', 'erode یعنی تضعیف و فرسایش دادن، برعکس هدف خط اعتباری اضطراری.'],
              ['derail', 'derail یعنی از مسیر خارج کردن.'],
              ['bottleneck', 'bottleneck اسم است و اینجا فعل به معنای تقویت لازم است.'],
            ],
            'خطوط اعتباری اضطراری برای تقویت وام‌دهندگان شکننده‌ی منطقه‌ای تصویب شد.',
          ),
          g(
            'g5',
            'Customs delays created a severe ___ that halted component deliveries.',
            'bottleneck',
            [
              ['watershed', 'watershed به تحول بزرگ اشاره دارد، نه انسداد جریان کالا.'],
              ['cornerstone', 'cornerstone معنای مثبت و بنیادی دارد.'],
              ['afloat', 'afloat صفت/قید است و پس از a severe اسم لازم است.'],
            ],
            'تأخیرهای گمرکی گلوگاه شدیدی ساخت که تحویل قطعات را متوقف کرد.',
          ),
          g(
            'g6',
            'The central bank’s independence remains the ___ of price stability.',
            'cornerstone',
            [
              ['bottleneck', 'bottleneck مانع و گره است، نه پایه‌ی استوار.'],
              ['ripple effect', 'ripple effect پیامد زنجیره‌ای است، نه سنگ‌بنا.'],
              ['shore up', 'shore up فعل عبارتی است، در حالی که بعد از the اسم لازم است.'],
            ],
            'استقلال بانک مرکزی همچنان سنگ‌بنای ثبات قیمت‌هاست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-binomials',
      'gapfill',
      meta(
        'جفت‌واژه‌های ثابت با ترتیب درست',
        'جفت‌واژه‌ی مناسب را در جمله بگذار.',
        ['grammar', 'en-c21-fixed-binomials'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___, the fiscal reforms achieved their core inflation targets.',
            'By and large',
            [
              ['Large and by', 'ترتیب جفت‌واژه‌ی ثابت تغییر نمی‌کند: By and large.'],
              ['Far and wide', 'Far and wide به مکان اشاره دارد (از همه‌جا)، نه «به‌طور کلی».'],
              ['Safe and sound', 'Safe and sound به سلامت رسیدن اشاره دارد.'],
            ],
            'روی هم رفته، اصلاحات مالی به اهداف اصلی تورم دست یافتند.',
          ),
          g(
            'g2',
            'Without the notary’s stamp, the addendum was declared ___.',
            'null and void',
            [
              ['void and null', 'ترتیب ثابت حقوقی همیشه null and void است.'],
              ['wear and tear', 'wear and tear به فرسودگی اشیا اشاره دارد.'],
              ['part and parcel', 'part and parcel یعنی بخش جدایی‌ناپذیر، نه باطل.'],
            ],
            'بدون مهر دفترخانه، الحاقیه باطل و بی‌اعتبار اعلام شد.',
          ),
          g(
            'g3',
            'Sudden currency swings are ___ of exporting to volatile markets.',
            'part and parcel',
            [
              ['parcel and part', 'ترتیب ثابت این تعبیر همیشه part and parcel است.'],
              ['trial and error', 'trial and error یعنی آزمون و خطا و با of در این معنا نمی‌آید.'],
              ['pros and cons', 'pros and cons یعنی مزایا و معایب، نه «بخش جدایی‌ناپذیر».'],
            ],
            'نوسان‌های ناگهانی ارز بخش جدایی‌ناپذیر صادرات به بازارهای پرتلاطم است.',
          ),
          g(
            'g4',
            'The lease excludes damage beyond ordinary ___.',
            'wear and tear',
            [
              ['tear and wear', 'ترتیب ثابت همیشه wear and tear است.'],
              ['ups and downs', 'ups and downs به فراز و نشیب زندگی یا بازار اشاره دارد.'],
              ['give and take', 'give and take به سازش متقابل اشاره دارد.'],
            ],
            'اجاره‌نامه خسارتِ فراتر از فرسودگی عادی را شامل نمی‌شود.',
          ),
          g(
            'g5',
            'Engineers calibrated the turbine largely through ___.',
            'trial and error',
            [
              ['error and trial', 'ترتیب ثابت همیشه trial and error است.'],
              ['null and void', 'null and void به بطلان حقوقی اشاره دارد.'],
              ['far and wide', 'far and wide قید مکان است، نه روش کار.'],
            ],
            'مهندسان توربین را عمدتاً با آزمون و خطا تنظیم کردند.',
          ),
          g(
            'g6',
            'Investors travelled from ___ to attend the sovereign debt summit.',
            'far and wide',
            [
              ['wide and far', 'ترتیب ثابت همیشه far and wide است.'],
              ['by and large', 'by and large یعنی به‌طور کلی و پس از from نمی‌آید.'],
              ['ins and outs', 'ins and outs یعنی زیر و بم یک موضوع.'],
            ],
            'سرمایه‌گذاران از دور و نزدیک برای حضور در نشست بدهی دولتی سفر کردند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با استعاره و جفت‌واژه',
        'واژه‌ها را به ترتیب درست کنار هم بگذار.',
        ['grammar', 'en-c21-fixed-binomials'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'روی هم رفته، اقتصاد از رکود جان سالم به در برد.',
            ['By', 'and', 'large,', 'the', 'economy', 'weathered', 'the', 'storm.'],
            { extra: ['through'] },
          ),
          sent('s2', 'بند امضانشده باطل و بی‌اعتبار اعلام شد.', [
            'The',
            'unsigned',
            'clause',
            'was',
            'declared',
            'null',
            'and',
            'void.',
          ]),
          sent(
            's3',
            'ریسک بخش جدایی‌ناپذیر هر سرمایه‌گذاری بلندمدت است.',
            ['Risk', 'is', 'part', 'and', 'parcel', 'of', 'any', 'long-term', 'investment.'],
            { extra: ['in'] },
          ),
          sent('s4', 'قبل از تصمیم‌گیری مزایا و معایب را سنجیدیم.', [
            'We',
            'weighed',
            'the',
            'pros',
            'and',
            'cons',
            'before',
            'deciding.',
          ]),
          sent('s5', 'محموله پس از تأخیر سالم و سلامت رسید.', [
            'The',
            'shipment',
            'arrived',
            'safe',
            'and',
            'sound',
            'after',
            'the',
            'delay.',
          ]),
          sent('s6', 'تورم مداوم می‌تواند اعتماد عمومی را فرسایش دهد.', [
            'Persistent',
            'inflation',
            'can',
            'erode',
            'public',
            'confidence.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز استعاره و جفت‌واژه',
        'درست یا غلط؟',
        ['grammar', 'en-c21-metaphor-families'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'عبارت «weather the storm» بدون حرف اضافه‌ی through به کار می‌رود.', true),
          tf(
            'b2',
            'می‌توان گفت «void and null» به‌جای «null and void».',
            false,
            'جفت‌واژه‌های ثابت ترتیب تغییرناپذیر دارند: همیشه null and void.',
          ),
          tf('b3', '«a watershed moment» یعنی لحظه‌ای که نقطه‌ی عطف و تغییر مسیر است.', true),
          tf(
            'b4',
            'عبارت «part and parcel» با حرف اضافه‌ی in می‌آید (part and parcel in).',
            false,
            'حرف اضافه‌ی ثابت آن of است: part and parcel of.',
          ),
          tf('b5', 'فعل «bolster» از خانواده‌ی استعاره‌های معماری به معنای تقویت کردن است.', true),
          tf(
            'b6',
            '«wear and tear» به معنای «مزایا و معایب» است.',
            false,
            'wear and tear یعنی فرسودگی ناشی از مصرف عادی؛ مزایا و معایب می‌شود pros and cons.',
          ),
          tf('b7', '«ripple effect» به پیامد زنجیره‌ای یک رویداد اشاره دارد.', true),
          tf(
            'b8',
            '«by and large» یعنی «از دور و نزدیک».',
            false,
            'by and large یعنی «به‌طور کلی»؛ «از دور و نزدیک» می‌شود far and wide.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'گفت‌وگوی تحلیل بازار',
        'در اتاق تحلیل مالی درباره‌ی تاب‌آوری شرکت‌ها و قراردادها حرف بزن.',
        ['communication', 'c21-economy'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'market-briefing',
            title: 'جلسه‌ی تحلیل فصلی',
            emoji: '📊',
            setting: 'با تحلیلگر ارشد درباره‌ی گزارش فصلی یک شرکت صنعتی گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Nadia',
                'Margins shrank last quarter, yet the firm still beat analyst expectations.',
                'حاشیه‌ی سود فصل قبل کوچک شد، اما شرکت باز هم از پیش‌بینی تحلیلگران بهتر عمل کرد.',
              ),
              you(
                'By and large, their diversified supply chain helped them weather the storm.',
                [
                  'Large and by, their diversified supply chain helped them weather the storm.',
                  'ترتیب جفت‌واژه‌ی ثابت By and large است.',
                ],
                [
                  'By and large, their diversified supply chain helped them weather through the storm.',
                  'فعل weather در این اصطلاح بدون through می‌آید.',
                ],
              ),
              say(
                'Nadia',
                'What about the dispute over the expired warehouse lease?',
                'درباره‌ی اختلاف بر سر اجاره‌نامه‌ی منقضی‌شده‌ی انبار چه؟',
              ),
              you(
                'Counsel confirmed the renewal option is null and void, so they are renegotiating.',
                [
                  'Counsel confirmed the renewal option is void and null, so they are renegotiating.',
                  'ترتیب ثابت حقوقی null and void است.',
                ],
                [
                  'Counsel confirmed the renewal option is wear and tear, so they are renegotiating.',
                  'wear and tear به فرسودگی عادی اشاره دارد، نه باطل شدن.',
                ],
              ),
              say(
                'Nadia',
                'Should clients worry about the short-term volatility in the shares?',
                'آیا مشتریان باید نگران نوسان کوتاه‌مدت سهام باشند؟',
              ),
              you(
                'Not overly; occasional turbulence is part and parcel of an energy transition.',
                [
                  'Not overly; occasional turbulence is part and parcel in an energy transition.',
                  'حرف اضافه‌ی درست of است: part and parcel of.',
                ],
                [
                  'Not overly; occasional turbulence is parcel and part of an energy transition.',
                  'ترتیب ثابت این جفت‌واژه همیشه part and parcel است.',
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
        'چالش: استعاره و جفت‌واژه',
        'همه‌ی تعبیرهای اقتصادی و جفت‌واژه‌ها را آزمایش کن.',
        ['vocabulary', 'c21-economy'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'watershed', 'نقطه‌ی عطف تاریخی', ['گلوگاه کار', 'فرسایش تدریجی', 'بده‌بستان']),
          qs('c2', 'rank and file', 'بدنه و اعضای عادی سازمان', [
            'زیر و بم',
            'آزمون و خطا',
            'فراز و نشیب‌ها',
          ]),
          q('c3', 'Higher borrowing costs could ___ the housing recovery.', 'derail', [
            'afloat',
            'watershed',
            'cornerstone',
          ]),
          q('c4', 'Because the witness never signed, the deed is ___.', 'null and void', [
            'void and null',
            'wear and tear',
            'safe and sound',
          ]),
          qs('c5', 'shore up', 'سرپا نگه داشتن، استحکام بخشیدن', [
            'از مسیر خارج کردن',
            'دفع کردن',
            'جان گرفتن',
          ]),
          q('c6', 'Learning to handle critique is ___ of academic life.', 'part and parcel', [
            'parcel and part',
            'far and wide',
            'by and large',
          ]),
          qs('c7', 'ins and outs', 'زیر و بم، جزئیات کامل', [
            'مزایا و معایب',
            'سالم و سلامت',
            'روی هم رفته',
          ]),
          q('c8', 'Rising tariffs had a ___ across regional suppliers.', 'ripple effect', [
            'ripple affect',
            'trial and error',
            'give and take',
          ]),
        ],
      },
    ),
  ],
};
