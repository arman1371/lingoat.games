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

const U = 'en-b2-1-forecast';

const trendList = vocabList(U, 'پیش‌بینی و روند', [
  ['projection', 'پیش‌بینی آماری', '📈'],
  ['trend', 'روند، گرایش', '📊'],
  ['outlook', 'چشم‌انداز', '🔭'],
  ['prospect', 'احتمال، چشم‌انداز آینده', '🌅'],
  ['anticipate', 'پیش‌بینی کردن، انتظار داشتن', '🧐'],
  ['gauge', 'سنجیدن، ارزیابی کردن', '🧮'],
  ['inevitable', 'اجتناب‌ناپذیر', '🌊'],
  ['emerging', 'نوظهور', '🌱'],
  ['breakthrough', 'پیشرفت بزرگ', '💡'],
  ['on the horizon', 'در افق، در راه', '🌄'],
  ['in the long run', 'در درازمدت', '⌛'],
  ['cutting-edge', 'پیشرفته‌ترین', '⚡'],
]);

const techList = vocabList(U, 'فناوری و تغییر', [
  ['automate', 'خودکار کردن', '🤖'],
  ['innovate', 'نوآوری کردن', '🧪'],
  ['obsolete', 'منسوخ', '📼'],
  ['adopt', 'پذیرفتن، به کار گرفتن', '🧲'],
  ['prototype', 'نمونه‌ی اولیه', '🛠️'],
  ['upgrade', 'ارتقا دادن', '⬆️'],
  ['algorithm', 'الگوریتم', '🧬'],
  ['self-driving', 'خودران', '🚗'],
  ['wearable', 'پوشیدنی (فناوری)', '⌚'],
  ['renewable', 'تجدیدپذیر', '♻️'],
  ['virtual', 'مجازی', '🕶️'],
  ['robotics', 'رباتیک', '🦾'],
]);

const all = [...trendList, ...techList];

export const forecast: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 4,
    title: 'What lies ahead',
    subtitle:
      'پیش‌بینی: will have been doing، be to / be about to / be due to، hope و expect و predict',
    emoji: '🔭',
    goals: [
      'درباره‌ی پیش‌بینی، روند و فناوری آینده حرف بزنم',
      'با will have been doing مدت ادامه‌دار تا زمانی در آینده را بگویم',
      'با be to، be about to، be due to و be bound to برنامه‌ی رسمی، فوریت و اطمینان را نشان بدهم',
      'hope، expect، predict و anticipate را درست به کار ببرم',
    ],
    grammar: [
      'future perfect continuous',
      'be to, be about to, be due to, be bound to',
      'hope, expect, predict, anticipate',
    ],
    vocabFields: ['پیش‌بینی و روند', 'فناوری و تغییر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'future-technology', {
      a: { title: 'پیش‌بینی و روند', description: 'پیش‌بینی، روند و چشم‌انداز.', words: trendList },
      b: { title: 'فناوری و تغییر', description: 'خودکارسازی، نوآوری و ارتقا.', words: techList },
      listen: [
        'projection',
        'trend',
        'outlook',
        'inevitable',
        'automate',
        'obsolete',
        'algorithm',
        'renewable',
      ],
      spell: [
        ['unscramble', 'projection', 'پیش‌بینی آماری', '📈'],
        ['unscramble', 'prototype', 'نمونه‌ی اولیه', '🛠️'],
        ['type', 'outlook', 'چشم‌انداز', '🔭'],
        ['type', 'gauge', 'سنجیدن، ارزیابی کردن', '🧮'],
        ['type', 'upgrade', 'ارتقا دادن', '⬆️'],
        ['type', 'virtual', 'مجازی', '🕶️'],
      ],
    }),

    activity(
      U,
      'sort-duration',
      'sortit',
      meta(
        'مدت یا نتیجه؟',
        'will have been doing مدت را نشان می‌دهد، will have done نتیجه را.',
        ['grammar', 'en-b21-future-perfect-continuous'],
        1,
        3,
      ),
      {
        instruction: 'جمله بر مدتِ ادامه‌دار تأکید دارد یا بر کار تمام‌شده؟',
        buckets: [
          { id: 'duration', label: 'مدت (will have been doing)', emoji: '⏳' },
          { id: 'done', label: 'تمام‌شده (will have done)', emoji: '✅' },
        ],
        items: cards('c', [
          [
            'By June, I will have been working here for ten years.',
            'duration',
            'تا ژوئن ده سال است اینجا کار می‌کنم.',
          ],
          ['By June, I will have finished the report.', 'done', 'تا ژوئن گزارش را تمام کرده‌ام.'],
          [
            'At six, she will have been driving for five hours.',
            'duration',
            'تا ساعت شش پنج ساعت است که رانندگی می‌کند.',
          ],
          [
            'By tomorrow, they will have signed the contract.',
            'done',
            'تا فردا قرارداد را امضا کرده‌اند.',
          ],
          [
            'Next year we will have been living here for a decade.',
            'duration',
            'سال آینده ده سال است که اینجا زندگی می‌کنیم.',
          ],
          [
            'By the time you arrive, I will have cooked dinner.',
            'done',
            'تا تو برسی، شام را پخته‌ام.',
          ],
          [
            'In May he will have been studying English for three years.',
            'duration',
            'در ماه مه سه سال است که انگلیسی می‌خواند.',
          ],
          ['By midnight the shop will have closed.', 'done', 'تا نیمه‌شب مغازه بسته شده است.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-fpc',
      'gapfill',
      meta(
        'آینده‌ی کامل استمراری',
        'شکل درست فعل را برای مدت یا نتیجه انتخاب کن.',
        ['grammar', 'en-b21-future-perfect-continuous'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'By the end of this month, I ___ here for five years.',
            'will have been working',
            [
              [
                'will be working',
                'will be working فقط کار در جریان را نشان می‌دهد؛ برای مدتِ «پنج سال» will have been working لازم است.',
              ],
              ['would have been working', 'would برای آینده‌ی واقعی نمی‌آید؛ will لازم است.'],
              ['will have been work', 'بعد از been باید -ing بیاید: working.'],
            ],
            'تا آخر این ماه پنج سال می‌شود که اینجا کار می‌کنم.',
          ),
          g(
            'g2',
            'In May, they ___ married for twenty years.',
            'will have been',
            [
              [
                'will have been being',
                'be فعل حالتی است و استمراری نمی‌شود: will have been married.',
              ],
              ['would have been', 'would برای آینده‌ی واقعی نمی‌آید؛ will لازم است.'],
              ['will have', 'بعد از will have باید been بیاید.'],
            ],
            'در ماه مه بیست سال است که ازدواج کرده‌اند.',
          ),
          g(
            'g3',
            'By the time you wake up, I ___ for three hours.',
            'will have been driving',
            [
              [
                'will drive',
                'برای مدتِ «سه ساعت» تا زمانی در آینده will have been driving لازم است.',
              ],
              ['will have been drive', 'بعد از been باید -ing بیاید: driving.'],
              ['have driven', 'درباره‌ی آینده will لازم است: will have been driving.'],
            ],
            'تا تو بیدار شوی سه ساعت است که رانندگی می‌کنم.',
          ),
          g(
            'g4',
            'By next week, it ___ for a whole month.',
            'will have been raining',
            [
              ['will rain', 'برای مدت «یک ماه» تا زمانی در آینده will have been raining لازم است.'],
              ['will have been rain', 'بعد از been باید -ing بیاید: raining.'],
              ['is raining', 'حال استمراری با for a whole month و by next week جور نیست.'],
            ],
            'تا هفته‌ی آینده یک ماه تمام است که باران می‌بارد.',
          ),
          g(
            'g5',
            'We ___ the whole city by the end of the tour.',
            'will have seen',
            [
              ['have seen', 'درباره‌ی آینده will لازم است: will have seen.'],
              ['would have seen', 'would برای آینده‌ی واقعی نمی‌آید؛ will لازم است.'],
            ],
            'تا پایان تور تمام شهر را دیده‌ایم.',
          ),
          g(
            'g6',
            'I’m sure she ___ her exams by the time we arrive.',
            'will have finished',
            [
              ['would have finished', 'would برای آینده‌ی واقعی نمی‌آید؛ will لازم است.'],
              ['will have been finishing', 'finish کارِ لحظه‌ای است و برای مدت استفاده نمی‌شود.'],
            ],
            'مطمئنم تا ما برسیم امتحان‌هایش را تمام کرده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-be-to',
      'gapfill',
      meta(
        'be to، be about to، be due to',
        'معنی برنامه، فوریت و اطمینان را تشخیص بده.',
        ['grammar', 'en-b21-be-to-about-to'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The train ___ arrive at 6.15 according to the timetable.',
            'is due to',
            [
              ['is about to', 'is about to یعنی چند لحظه‌ی دیگر؛ با ساعت مشخص نمی‌آید.'],
              ['is bound', 'is bound بدون to ناقص است و معنی «حتماً» دارد، نه «طبق برنامه».'],
            ],
            'قطار طبق جدول ساعت ۶:۱۵ می‌رسد.',
          ),
          g(
            'g2',
            'She has worked so hard, so she ___ pass.',
            'is bound to',
            [
              ['is due to', 'is due to یعنی طبق برنامه؛ اینجا مطمئن بودن لازم است.'],
              ['is about to', 'is about to یعنی همین چند لحظه‌ی دیگر؛ اینجا حدس مطمئن لازم است.'],
            ],
            'خیلی سخت کار کرده، پس حتماً قبول می‌شود.',
          ),
          g(
            'g3',
            'You ___ leave before the manager arrives. That’s an order.',
            'are not to',
            [
              ['aren’t due to', 'is due to برنامه‌ی زمان‌بندی‌شده را می‌گوید، نه دستور.'],
              ['aren’t bound to', 'bound to یعنی «حتماً» و دستور نمی‌دهد.'],
            ],
            'نباید قبل از رسیدن مدیر بروی. این دستور است.',
          ),
          g(
            'g4',
            'The phone rang just as I ___ say yes.',
            'was about to',
            [
              ['am about to', 'ماجرا گذشته است؛ was about to لازم است.'],
              ['will be about to', 'ماجرا گذشته است؛ was about to لازم است.'],
              ['was bound to', 'was bound to یعنی حتماً می‌شد؛ نه «داشتم می‌گفتم».'],
            ],
            'درست وقتی داشتم بله می‌گفتم تلفن زنگ زد.',
          ),
          g(
            'g5',
            'Traffic is heavy, so we are ___ to be late.',
            'likely',
            [
              ['probable', 'بعد از is / are با to صفت likely می‌آید، نه probable.'],
              ['possible', 'برای «به احتمال زیاد» بعد از are + to صفت likely می‌آید.'],
              ['maybe', 'maybe قید است و بعد از are نمی‌آید؛ likely to درست است.'],
            ],
            'ترافیک سنگین است، پس به احتمال زیاد دیر می‌رسیم.',
          ),
          g(
            'g6',
            'She ___ become a famous doctor, but nobody knew it then.',
            'was to',
            [
              ['is to', 'ماجرا گذشته است؛ برای سرنوشتِ آینده در گذشته was to لازم است.'],
              ['will', 'با then و گذشته، will نمی‌آید؛ was to become درست است.'],
            ],
            'قرار بود پزشک مشهوری شود، ولی آن موقع کسی نمی‌دانست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-forecast-verbs',
      'gapfill',
      meta(
        'hope، expect، predict',
        'ساختار درست بعد از فعل پیش‌بینی را انتخاب کن.',
        ['grammar', 'en-b21-forecast-verbs'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I’m hoping ___ a promotion this year.',
            'to get',
            [
              ['getting', 'بعد از hope مصدر با to می‌آید، نه -ing.'],
              ['get', 'بعد از hope مصدر با to می‌آید: hoping to get.'],
            ],
            'امیدوارم امسال ترفیع بگیرم.',
          ),
          g(
            'g2',
            'We expect the new model ___ available in March.',
            'to be',
            [
              ['be', 'بعد از expect + مفعول مصدر با to می‌آید: expect it to be.'],
              ['being', 'بعد از expect + مفعول مصدر با to می‌آید.'],
            ],
            'انتظار داریم مدل جدید در مارس موجود باشد.',
          ),
          g(
            'g3',
            'Experts predict that the economy ___ next year.',
            'will grow',
            [
              ['grows', 'predict درباره‌ی آینده است؛ بعد از that باید will بیاید.'],
              ['growing', 'بعد از predict that جمله‌ی کامل می‌آید: will grow.'],
              ['to grow', 'بعد از predict ساختار با that می‌آید؛ مصدر با to برای expect است.'],
            ],
            'کارشناسان پیش‌بینی می‌کنند اقتصاد سال آینده رشد کند.',
          ),
          g(
            'g4',
            'She’s looking forward ___ her family again.',
            'to seeing',
            [
              ['to see', 'بعد از look forward to اسم یا -ing می‌آید: to seeing.'],
              ['seeing', 'بعد از forward باید to بیاید: look forward to seeing.'],
            ],
            'مشتاقانه منتظر دیدن دوباره‌ی خانواده‌اش است.',
          ),
          g(
            'g5',
            '“Do you think it will rain?” “I hope ___. I want to play tennis.”',
            'not',
            [
              ['no', 'برای جواب کوتاه می‌گوییم I hope not.'],
              ['don’t', 'برای جواب کوتاه می‌گوییم I hope not، نه I hope don’t.'],
              ['so not', 'برای جواب منفی کوتاه فقط I hope not می‌گوییم.'],
            ],
            '«فکر می‌کنی باران بیاید؟» «امیدوارم نیاید. می‌خواهم تنیس بازی کنم.»',
          ),
          g(
            'g6',
            'The company didn’t anticipate ___ so many orders.',
            'receiving',
            [
              ['to receive', 'بعد از anticipate مصدر با to نمی‌آید؛ -ing می‌آید.'],
              ['receive', 'بعد از anticipate فعل ساده نمی‌آید؛ -ing لازم است.'],
            ],
            'شرکت انتظار نداشت این‌قدر سفارش بگیرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های پیش‌بینی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b21-be-to-about-to'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'تا ماه آینده ده سال است که اینجا کار می‌کنم.', [
            'By',
            'next',
            'month,',
            'I',
            'will',
            'have',
            'been',
            'working',
            'here',
            'for',
            'ten',
            'years.',
          ]),
          sent('s2', 'قطار قرار است ساعت شش و ربع برسد.', [
            'The',
            'train',
            'is',
            'due',
            'to',
            'arrive',
            'at',
            'six',
            'fifteen.',
          ]),
          sent('s3', 'فیلم دارد شروع می‌شود.', ['The', 'film', 'is', 'about', 'to', 'start.']),
          sent('s4', 'مطمئنم او قبول می‌شود.', ['She', 'is', 'bound', 'to', 'pass.']),
          sent('s5', 'کارشناسان پیش‌بینی می‌کنند که قیمت‌ها بالا می‌روند.', [
            'Experts',
            'predict',
            'that',
            'prices',
            'will',
            'rise.',
          ]),
          sent('s6', 'مشتاقانه منتظر دیدن تو هستم.', [
            'I’m',
            'looking',
            'forward',
            'to',
            'seeing',
            'you.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز آینده', 'درست یا غلط؟', ['grammar', 'en-b21-forecast-verbs'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «By July I will have been living here for a year.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «I will have been knowing him for ten years.» درست است.',
            false,
            'know فعل حالتی است؛ می‌گوییم: I will have known him for ten years.',
          ),
          tf('b3', 'جمله‌ی «The train is due to arrive at nine.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «The film is about to start at eight o’clock.» درست است.',
            false,
            'be about to یعنی چند لحظه‌ی دیگر و با ساعت مشخص نمی‌آید؛ بگو is due to start.',
          ),
          tf('b5', 'جمله‌ی «I hope to see you soon.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «I hope you to come.» درست است.',
            false,
            'بعد از hope مفعول + to نمی‌آید؛ بگو I hope you can come یا I expect you to come.',
          ),
          tf('b7', 'جمله‌ی «She is bound to win.» یعنی مطمئنم او می‌برد.', true),
          tf(
            'b8',
            'جمله‌ی «We are looking forward to meet you.» درست است.',
            false,
            'در look forward to، کلمه‌ی to حرف اضافه است؛ بعدش -ing می‌آید: to meeting you.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'لانچ محصول',
        'درباره‌ی برنامه و انتظار تیم حرف بزن.',
        ['communication', 'future-technology'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'app-launch',
            title: 'عرضه‌ی اپلیکیشن',
            emoji: '📱',
            setting: 'همکارت درباره‌ی اپلیکیشن جدید می‌پرسد.',
            turns: [
              say('Rina', 'When will the new app be ready?', 'اپلیکیشن جدید کی آماده می‌شود؟'),
              you(
                'It’s due to launch in March. By then we’ll have been testing it for six months.',
                [
                  'It’s about to launch in March. By then we’ll have been testing it for six months.',
                  'about to یعنی چند لحظه‌ی دیگر؛ با ماه مشخص is due to می‌گوییم.',
                ],
                [
                  'It’s due to launch in March. By then we’ll be testing it for six months.',
                  'برای مدتِ شش ماه تا آن زمان will have been testing لازم است.',
                ],
              ),
              say(
                'Rina',
                'Do you think customers will like it?',
                'فکر می‌کنی مشتری‌ها دوستش داشته باشند؟',
              ),
              you(
                'I expect them to love it. It’s bound to be popular.',
                [
                  'I hope them to love it. It’s bound to be popular.',
                  'بعد از hope مفعول + to نمی‌آید؛ برای این ساختار expect بگو.',
                ],
                [
                  'I expect them love it. It’s bound to be popular.',
                  'بعد از expect + مفعول، to لازم است: expect them to love it.',
                ],
              ),
              say(
                'Rina',
                'Our competitors are launching something similar.',
                'رقیب‌هایمان دارند چیز مشابهی عرضه می‌کنند.',
              ),
              you(
                'I didn’t anticipate them reacting so fast.',
                [
                  'I didn’t anticipate them to react so fast.',
                  'بعد از anticipate مصدر با to نمی‌آید؛ -ing می‌آید.',
                ],
                [
                  'I didn’t anticipate they to react so fast.',
                  'بعد از anticipate ساختار «مفعول + to» نیست؛ بگو anticipate them reacting.',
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
        'چالش: آینده',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'future-technology'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'inevitable', 'اجتناب‌ناپذیر', ['منسوخ', 'نوظهور', 'مجازی']),
          qs('c2', 'obsolete', 'منسوخ', ['پیشرفته‌ترین', 'تجدیدپذیر', 'خودران']),
          q(
            'c3',
            'By 2030 scientists ___ the disease for fifty years.',
            'will have been studying',
            ['will study', 'will be studied', 'are studying'],
          ),
          q('c4', 'The plane ___ land at 4.30 according to the schedule.', 'is due to', [
            'is about to',
            'is bound',
            'will due to',
          ]),
          q('c5', 'Which sentence is correct?', 'I’m looking forward to seeing you.', [
            'I’m looking forward to see you.',
            'I’m looking forward seeing you.',
            'I look forward to seen you.',
          ]),
          q('c6', 'Sorry, I can’t talk. I ___ leave for the airport.', 'am about to', [
            'am bound to',
            'will have been leaving',
            'am about',
          ]),
          qs('c7', 'projection', 'پیش‌بینی آماری', ['برآورد کردن', 'نمونه‌ی اولیه', 'الگوریتم']),
          q('c8', 'Which sentence uses expect correctly?', 'We expect her to arrive tomorrow.', [
            'We hope her to arrive tomorrow.',
            'We expect that her to arrive tomorrow.',
            'We hope she to arrive tomorrow.',
          ]),
        ],
      },
    ),
  ],
};
