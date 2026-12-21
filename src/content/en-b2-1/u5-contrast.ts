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

const U = 'en-b2-1-contrast';

const argumentList = vocabList(U, 'بحث و استدلال', [
  ['drawback', 'نقطه‌ضعف، جنبه‌ی منفی', '👎'],
  ['benefit', 'مزیت، سود', '👍'],
  ['controversial', 'بحث‌برانگیز', '🔥'],
  ['justify', 'توجیه کردن', '🧾'],
  ['objection', 'اعتراض', '✋'],
  ['compromise', 'سازش، مصالحه', '🤝'],
  ['reasonable', 'معقول', '🧠'],
  ['biased', 'جانبدار', '⚖️'],
  ['persuasive', 'متقاعدکننده', '🎤'],
  ['outweigh', 'سنگین‌تر بودن از، بیشتر بودن از', '🏋️'],
  ['valid', 'معتبر، موجه', '✔️'],
  ['debatable', 'محل بحث', '💬'],
]);

const causeList = vocabList(U, 'علت و پیامد', [
  ['trigger', 'به راه انداختن', '🔫'],
  ['stem from', 'ناشی شدن از', '🌿'],
  ['result in', 'به … منجر شدن', '➡️'],
  ['lead to', 'منتهی شدن به', '🛤️'],
  ['contribute to', 'سهم داشتن در', '🧱'],
  ['side effect', 'عارضه‌ی جانبی', '💊'],
  ['impact', 'تأثیر', '💥'],
  ['repercussion', 'پیامد (معمولاً منفی)', '🌀'],
  ['underlying', 'زیربنایی', '🧊'],
  ['root cause', 'ریشه‌ی اصلی', '🌱'],
  ['spark', 'جرقه زدن، برانگیختن', '✨'],
  ['bring about', 'به وجود آوردن', '🪄'],
]);

const all = [...argumentList, ...causeList];

export const contrast: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 5,
    title: 'On the other hand',
    subtitle: 'پیوندها: although، despite، whereas، however و علت، نتیجه و هدف',
    emoji: '⚖️',
    goals: [
      'استدلال و نظر را با پیوندهای تضاد بیان کنم',
      'although، despite، in spite of، whereas و nevertheless را درست به کار ببرم',
      'علت و نتیجه را با because of، so … that و as a result بگویم',
      'هدف را با in order to، so that و so as not to بیان کنم',
    ],
    grammar: [
      'although / despite / whereas / however',
      'because of, so … that, such … that, as a result',
      'in order to, so that, so as not to',
    ],
    vocabFields: ['بحث و استدلال', 'علت و پیامد'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'cause-effect', {
      a: { title: 'بحث و استدلال', description: 'مزیت، ضعف و اعتراض.', words: argumentList },
      b: { title: 'علت و پیامد', description: 'علت، تأثیر و پیامد.', words: causeList },
      listen: [
        'drawback',
        'benefit',
        'controversial',
        'justify',
        'trigger',
        'impact',
        'side effect',
        'root cause',
      ],
      spell: [
        ['unscramble', 'benefit', 'مزیت', '👍'],
        ['unscramble', 'compromise', 'سازش', '🤝'],
        ['type', 'drawback', 'نقطه‌ضعف', '👎'],
        ['type', 'justify', 'توجیه کردن', '🧾'],
        ['type', 'impact', 'تأثیر', '💥'],
        ['type', 'trigger', 'به راه انداختن', '🔫'],
      ],
    }),

    activity(
      U,
      'sort-link',
      'sortit',
      meta(
        'تضاد یا علت و نتیجه؟',
        'جمله تضاد را نشان می‌دهد یا علت و نتیجه را؟',
        ['grammar', 'en-b21-concession'],
        1,
        3,
      ),
      {
        instruction: 'پیوند جمله چه رابطه‌ای را نشان می‌دهد؟',
        buckets: [
          { id: 'contrast', label: 'تضاد', emoji: '↔️' },
          { id: 'cause', label: 'علت یا نتیجه', emoji: '➡️' },
        ],
        items: cards('c', [
          [
            'Although she was tired, she kept working.',
            'contrast',
            'با اینکه خسته بود، به کار ادامه داد.',
          ],
          [
            'He missed the bus because of the strike.',
            'cause',
            'به خاطر اعتصاب اتوبوس را از دست داد.',
          ],
          [
            'Despite the rain, the match went ahead.',
            'contrast',
            'با وجود باران، مسابقه برگزار شد.',
          ],
          [
            'The road was icy; as a result, many flights were cancelled.',
            'cause',
            'جاده یخ‌زده بود؛ در نتیجه پروازهای زیادی لغو شد.',
          ],
          [
            'Prices rose; nevertheless, people kept buying.',
            'contrast',
            'قیمت‌ها بالا رفت؛ با این حال مردم خرید را ادامه دادند.',
          ],
          ['It was so cold that the lake froze.', 'cause', 'هوا آن‌قدر سرد بود که دریاچه یخ زد.'],
          [
            'Tom likes jazz, whereas his sister prefers rock.',
            'contrast',
            'تام جاز دوست دارد، در حالی که خواهرش راک را ترجیح می‌دهد.',
          ],
          [
            'Due to a technical fault, the show was cancelled.',
            'cause',
            'به دلیل نقص فنی، نمایش لغو شد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-concession',
      'gapfill',
      meta(
        'although، despite، however',
        'پیوند درست را با ساختار بعد از آن انتخاب کن.',
        ['grammar', 'en-b21-concession'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ it was raining, we went for a walk.',
            'Although',
            [
              ['Despite', 'بعد از despite اسم یا -ing می‌آید، نه جمله‌ی کامل.'],
              ['However', 'However جمله‌ی جدید را شروع می‌کند و بعدش ویرگول می‌آید.'],
              ['Because', 'Because علت می‌گوید؛ اینجا تضاد لازم است.'],
            ],
            'با اینکه باران می‌آمد، به پیاده‌روی رفتیم.',
          ),
          g(
            'g2',
            'He passed the exam ___ the fact that he hadn’t studied much.',
            'despite',
            [
              ['although', 'بعد از although جمله‌ی کامل می‌آید، نه the fact that.'],
              ['however', 'however جمله‌ی جدید را شروع می‌کند و در وسط جمله نمی‌آید.'],
              ['whereas', 'whereas دو چیز را مقایسه می‌کند؛ اینجا تضاد با یک واقعیت است.'],
            ],
            'با وجود اینکه زیاد درس نخوانده بود، امتحان را قبول شد.',
          ),
          g(
            'g3',
            'My brother is very tidy, ___ I am quite messy.',
            'whereas',
            [
              ['despite', 'بعد از despite اسم یا -ing می‌آید، نه جمله‌ی کامل.'],
              ['however', 'بین دو جمله با ویرگول، however جمله را درست وصل نمی‌کند.'],
              ['because of', 'because of علت می‌گوید؛ اینجا مقایسه‌ی تضادی لازم است.'],
            ],
            'برادرم خیلی مرتب است، در حالی که من نسبتاً نامرتبم.',
          ),
          g(
            'g4',
            'The tickets were expensive. ___, we decided to go.',
            'Nevertheless',
            [
              [
                'Although',
                'Although جمله‌ی خودش را به جمله‌ی اصلی وصل می‌کند و بعدش ویرگول نمی‌آید.',
              ],
              ['Despite', 'بعد از Despite اسم یا -ing می‌آید و ویرگول بعد از آن نمی‌آید.'],
              ['Whereas', 'Whereas دو چیز را مقایسه می‌کند؛ اینجا نتیجه‌ی غیرمنتظره داریم.'],
            ],
            'بلیت‌ها گران بودند. با این حال تصمیم گرفتیم برویم.',
          ),
          g(
            'g5',
            'In ___ of the traffic, we arrived on time.',
            'spite',
            [
              ['despite', 'In despite of غلط است؛ یا Despite تنها یا In spite of.'],
              ['fact', 'عبارت درست In spite of است.'],
              ['case', 'In case معنی دیگری دارد (محض احتیاط)؛ عبارت درست In spite of است.'],
            ],
            'با وجود ترافیک، به‌موقع رسیدیم.',
          ),
          g(
            'g6',
            '___ hard she tried, she couldn’t open the door.',
            'However',
            [
              ['Although', 'Although بعد از خودش صفت تنها نمی‌گیرد؛ However hard درست است.'],
              ['Nevertheless', 'Nevertheless جمله‌ی جدید را شروع می‌کند، نه قید شدت.'],
              ['Despite', 'Despite بعد از خودش اسم یا -ing می‌گیرد، نه hard she tried.'],
            ],
            'هر قدر هم تلاش کرد، نتوانست در را باز کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-cause',
      'gapfill',
      meta(
        'علت و نتیجه',
        'because، because of، so، such و as a result را درست انتخاب کن.',
        ['grammar', 'en-b21-cause-result'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The match was cancelled ___ the heavy snow.',
            'because of',
            [
              ['because', 'بعد از because جمله‌ی کامل می‌آید؛ برای اسم because of می‌گوییم.'],
              ['so', 'so نتیجه می‌گوید و قبل از اسم نمی‌آید.'],
              ['although', 'although تضاد می‌گوید؛ اینجا علت لازم است.'],
            ],
            'مسابقه به خاطر برف سنگین لغو شد.',
          ),
          g(
            'g2',
            'He didn’t come ___ he was ill.',
            'because',
            [
              ['because of', 'بعد از because of اسم می‌آید؛ اینجا جمله‌ی کامل (he was ill) داریم.'],
              ['owing to', 'owing to هم بعدش اسم می‌خواهد، نه جمله‌ی کامل.'],
              ['despite', 'despite تضاد می‌گوید؛ اینجا علت لازم است.'],
            ],
            'نیامد چون مریض بود.',
          ),
          g(
            'g3',
            'It was ___ a good film that we watched it twice.',
            'such',
            [
              ['so', 'قبل از a + صفت + اسم باید such بیاید: such a good film.'],
              ['too', 'too یعنی «بیش از حد» و جمله‌ی that نمی‌گیرد.'],
              ['very', 'very با that نتیجه نمی‌سازد؛ such … that لازم است.'],
            ],
            'فیلم آن‌قدر خوب بود که دو بار تماشایش کردیم.',
          ),
          g(
            'g4',
            'The soup was ___ hot that I couldn’t eat it.',
            'so',
            [
              ['such', 'قبل از صفت تنها (بدون اسم) so می‌آید.'],
              ['too', 'too hot بعد از خودش that نمی‌گیرد؛ so hot that درست است.'],
              ['very', 'very با that نتیجه نمی‌سازد؛ so … that لازم است.'],
            ],
            'سوپ آن‌قدر داغ بود که نتوانستم بخورمش.',
          ),
          g(
            'g5',
            'Our flight was cancelled. ___, we spent the night at the airport.',
            'As a result',
            [
              ['Because', 'Because بین دو جمله با نقطه نمی‌آید؛ نتیجه را با As a result می‌گوییم.'],
              ['Due to', 'Due to بعد از خودش اسم می‌خواهد و نتیجه نمی‌گوید.'],
              ['In spite of', 'In spite of تضاد می‌گوید؛ اینجا نتیجه لازم است.'],
            ],
            'پروازمان لغو شد. در نتیجه شب را در فرودگاه ماندیم.',
          ),
          g(
            'g6',
            'She forgot her password; ___, she couldn’t log in.',
            'consequently',
            [
              ['because of', 'because of بعد از خودش اسم می‌خواهد و نتیجه را نشان نمی‌دهد.'],
              ['although', 'although تضاد می‌گوید؛ اینجا نتیجه لازم است.'],
              ['so that', 'so that برای هدف است، نه نتیجه‌ی قطعی.'],
            ],
            'رمزش را فراموش کرد؛ در نتیجه نتوانست وارد شود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-purpose',
      'gapfill',
      meta(
        'هدف',
        'in order to، so that، for و in case را درست انتخاب کن.',
        ['grammar', 'en-b21-purpose'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I’m learning English ___ get a better job.',
            'in order to',
            [
              ['so that', 'بعد از so that جمله‌ی کامل با فاعل می‌آید، نه فعل ساده.'],
              ['for', 'بعد از for اسم یا -ing می‌آید، نه فعل ساده.'],
              ['in order', 'بعد از in order باید to بیاید: in order to.'],
            ],
            'انگلیسی یاد می‌گیرم تا شغل بهتری پیدا کنم.',
          ),
          g(
            'g2',
            'Speak slowly ___ everyone can understand.',
            'so that',
            [
              ['in order to', 'بعد از in order to فعل ساده می‌آید، نه فاعل جدید.'],
              ['for', 'بعد از for فاعل و فعل نمی‌آید.'],
              ['to', 'بعد از to فعل ساده می‌آید؛ اینجا فاعل جدید (everyone) داریم.'],
            ],
            'آهسته حرف بزن تا همه بفهمند.',
          ),
          g(
            'g3',
            'I wrote it down ___ forget.',
            'so as not to',
            [
              ['in order not', 'بعد از in order not باید to بیاید.'],
              ['for not to', 'برای هدف منفی so as not to یا in order not to می‌گوییم.'],
              ['so not to', 'شکل درست so as not to است؛ as جا افتاده.'],
            ],
            'آن را یادداشت کردم تا فراموش نکنم.',
          ),
          g(
            'g4',
            'A knife is a tool ___ cutting things.',
            'for',
            [
              ['to', 'برای کاربرد یک شیء + -ing از for استفاده می‌کنیم: a tool for cutting.'],
              ['in order', 'in order بعد از خودش to و فعل ساده می‌خواهد، نه -ing.'],
              ['so that', 'so that بعد از خودش جمله‌ی کامل می‌خواهد، نه -ing.'],
            ],
            'چاقو ابزاری برای بریدن است.',
          ),
          g(
            'g5',
            'She left early ___ she wouldn’t miss the train.',
            'so that',
            [
              ['in order to', 'بعد از in order to فعل ساده می‌آید، نه فاعل جدید.'],
              ['for', 'بعد از for فاعل و فعل نمی‌آید.'],
              ['to', 'بعد از to فعل ساده می‌آید، نه جمله‌ی کامل.'],
            ],
            'زود رفت تا قطار را از دست ندهد.',
          ),
          g(
            'g6',
            'Take an umbrella ___ it rains.',
            'in case',
            [
              ['so that', 'so that هدف می‌گوید؛ برای احتیاط in case می‌گوییم.'],
              ['if only', 'if only آرزو می‌گوید؛ برای احتیاط in case لازم است.'],
              ['for', 'بعد از for جمله‌ی کامل نمی‌آید.'],
            ],
            'چتر ببر، محض احتیاط که باران بیاید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های پیوندی', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b21-concession'], 2, 4),
      {
        items: [
          sent('s1', 'با اینکه باران می‌آمد، به پیاده‌روی رفتیم.', [
            'Although',
            'it',
            'was',
            'raining,',
            'we',
            'went',
            'for',
            'a',
            'walk.',
          ]),
          sent('s2', 'با وجود ترافیک، به‌موقع رسیدیم.', [
            'Despite',
            'the',
            'traffic,',
            'we',
            'arrived',
            'on',
            'time.',
          ]),
          sent('s3', 'برادرم مرتب است، در حالی که من خیلی نامرتبم.', [
            'My',
            'brother',
            'is',
            'tidy,',
            'whereas',
            'I',
            'am',
            'quite',
            'messy.',
          ]),
          sent('s4', 'سوپ آن‌قدر داغ بود که نتوانستم بخورمش.', [
            'The',
            'soup',
            'was',
            'so',
            'hot',
            'that',
            'I',
            'couldn’t',
            'eat',
            'it.',
          ]),
          sent('s5', 'او زود رفت تا قطار را از دست ندهد.', [
            'She',
            'left',
            'early',
            'so',
            'that',
            'she',
            'wouldn’t',
            'miss',
            'the',
            'train.',
          ]),
          sent('s6', 'بلیت‌ها گران بودند. با این حال تصمیم گرفتیم برویم.', [
            'The',
            'tickets',
            'were',
            'expensive.',
            'Nevertheless,',
            'we',
            'decided',
            'to',
            'go.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز پیوندها', 'درست یا غلط؟', ['grammar', 'en-b21-concession'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «Despite it was raining, we went out.» درست است.',
            false,
            'بعد از despite جمله‌ی کامل نمی‌آید؛ بگو Despite the rain یا Although it was raining.',
          ),
          tf('b2', 'جمله‌ی «Despite the rain, we went out.» درست است.', true),
          tf('b3', 'جمله‌ی «Although she was ill, she went to work.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Although she was ill, but she went to work.» درست است.',
            false,
            'با although نمی‌شود but گفت؛ فقط یکی از آن دو.',
          ),
          tf('b5', 'جمله‌ی «Because of the heavy traffic, we were late.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «Because the heavy traffic, we were late.» درست است.',
            false,
            'قبل از اسم باید because of بگویی؛ because جمله‌ی کامل می‌خواهد.',
          ),
          tf('b7', 'جمله‌ی «It was such a cold day that we stayed home.» درست است.', true),
          tf(
            'b8',
            'جمله‌ی «It was so a cold day that we stayed home.» درست است.',
            false,
            'قبل از a + صفت + اسم باید such بیاید: such a cold day.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'کار از خانه',
        'برای مزیت‌ها و ضعف‌ها از پیوندهای درست استفاده کن.',
        ['communication', 'cause-effect'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'remote-work',
            title: 'کار از خانه',
            emoji: '🏠',
            setting: 'با همکارت درباره‌ی دورکاری بحث می‌کنی.',
            turns: [
              say(
                'Sam',
                'So, is working from home really better?',
                'پس کار از خانه واقعاً بهتر است؟',
              ),
              you(
                'Although it saves time, it can feel lonely.',
                [
                  'Despite it saves time, it can feel lonely.',
                  'بعد از Despite جمله‌ی کامل نمی‌آید؛ Although it saves time درست است.',
                ],
                ['Although it saves time, but it can feel lonely.', 'با Although نمی‌شود but گفت.'],
              ),
              say(
                'Sam',
                'I save two hours a day, so I can spend more time with my kids.',
                'روزی دو ساعت صرفه‌جویی می‌کنم و بیشتر با بچه‌هایم وقت می‌گذرانم.',
              ),
              you(
                'That’s true. However, some people work less efficiently without colleagues.',
                [
                  'That’s true. Despite, some people work less efficiently without colleagues.',
                  'Despite به اسم یا -ing نیاز دارد؛ برای شروع جمله‌ی جدید However می‌گوییم.',
                ],
                [
                  'That’s true. Although, some people work less efficiently without colleagues.',
                  'Although با ویرگول جمله‌ی جدید را شروع نمی‌کند؛ However می‌گوییم.',
                ],
              ),
              say(
                'Sam',
                'My company lets us choose. Employees seem happier.',
                'شرکت من اجازه می‌دهد انتخاب کنیم. کارمندان خوش‌حال‌تر به نظر می‌رسند.',
              ),
              you(
                'Good idea. They are happier because they can choose.',
                [
                  'Good idea. They are happier because of they can choose.',
                  'بعد از because of اسم می‌آید؛ برای جمله‌ی کامل because می‌گوییم.',
                ],
                [
                  'Good idea. They are happier so that they can choose.',
                  'so that هدف می‌گوید؛ اینجا علت لازم است: because they can choose.',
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
      meta('چالش: پیوندها', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'cause-effect'], 3, 4),
      {
        questions: [
          qs('c1', 'drawback', 'نقطه‌ضعف، جنبه‌ی منفی', ['مزیت، سود', 'اعتراض', 'تأثیر']),
          qs('c2', 'outweigh', 'سنگین‌تر بودن از، بیشتر بودن از', [
            'توجیه کردن',
            'به وجود آوردن',
            'سازش',
          ]),
          q('c3', '___ the fact that he was tired, he finished the race.', 'Despite', [
            'Although',
            'However',
            'Whereas',
          ]),
          q('c4', 'Which sentence is correct?', 'She stayed at home because of her illness.', [
            'She stayed at home because her illness.',
            'She stayed at home because of she was ill.',
            'She stayed at home despite of her illness.',
          ]),
          q('c5', 'We left early ___ avoid the traffic.', 'in order to', [
            'so that',
            'for',
            'because',
          ]),
          q('c6', 'It was ___ an interesting book that I read it twice.', 'such', [
            'so',
            'too',
            'very',
          ]),
          qs('c7', 'compromise', 'سازش، مصالحه', ['عارضه‌ی جانبی', 'جانبدار', 'معقول']),
          q('c8', 'Sales fell. ___, the company had to close stores.', 'As a result', [
            'Although',
            'Despite',
            'Whereas',
          ]),
        ],
      },
    ),
  ],
};
