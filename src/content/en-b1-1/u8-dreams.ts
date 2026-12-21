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

const U = 'en-b1-1-dreams';

const moneyList = vocabList(U, 'پول و رؤیا', [
  ['lottery', 'لاتاری', '🎰'],
  ['billionaire', 'میلیاردر', '🤑'],
  ['mansion', 'عمارت', '🏡'],
  ['yacht', 'قایق تفریحی', '🛥️'],
  ['fortune', 'ثروت', '💰'],
  ['charity', 'مؤسسه‌ی خیریه', '🎗️'],
  ['donate', 'اهدا کردن', '🎁'],
  ['luxury', 'تجمل', '💎'],
  ['invest', 'سرمایه‌گذاری کردن', '📈'],
  ['afford', 'از نظر مالی توانستن', '🪙'],
  ['generous', 'بخشنده', '🤲'],
  ['selfish', 'خودخواه', '😒'],
]);

const opinionList = vocabList(U, 'نظر و توصیه', [
  ['opinion', 'نظر', '💭'],
  ['agree', 'موافق بودن', '👍'],
  ['disagree', 'مخالف بودن', '👎'],
  ['suggest', 'پیشنهاد کردن', '💡'],
  ['advise', 'توصیه کردن', '🧭'],
  ['convince', 'متقاعد کردن', '🗣️'],
  ['in my opinion', 'به نظر من', '🙋'],
  ['if I were you', 'اگر جای تو بودم', '🪞'],
  ['to be honest', 'راستش را بخواهی', '🫶'],
  ['on the other hand', 'از طرف دیگر', '↔️'],
  ['decision', 'تصمیم', '🧠'],
  ['regret', 'پشیمانی', '😞'],
]);

const all = [...moneyList, ...opinionList];

export const dreams: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 8,
    title: 'If I were rich …',
    subtitle: 'رؤیا، نظر و توصیه: شرطی نوع دوم و wish',
    emoji: '🌠',
    goals: [
      'بگویم اگر در موقعیتی خیالی بودم چه می‌کردم',
      'آرزوهایم را با I wish بگویم',
      'نظر بدهم و با If I were you توصیه کنم',
    ],
    grammar: ['second conditional', 'If I were you', 'I wish + past simple'],
    vocabFields: ['پول و رؤیا', 'نظر و توصیه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'plans-wishes', {
      a: { title: 'پول و رؤیا', description: 'لاتاری، عمارت و خیریه.', words: moneyList },
      b: { title: 'نظر و توصیه', description: 'نظر دادن و پیشنهاد کردن.', words: opinionList },
      listen: [
        'lottery',
        'billionaire',
        'donate',
        'afford',
        'generous',
        'opinion',
        'suggest',
        'convince',
      ],
      spell: [
        ['unscramble', 'lottery', 'لاتاری', '🎰'],
        ['unscramble', 'mansion', 'عمارت', '🏡'],
        ['type', 'yacht', 'قایق تفریحی', '🛥️'],
        ['type', 'charity', 'مؤسسه‌ی خیریه', '🎗️'],
        ['type', 'selfish', 'خودخواه', '😒'],
        ['type', 'regret', 'پشیمانی', '😞'],
      ],
    }),

    activity(
      U,
      'sort-real',
      'sortit',
      meta(
        'واقعی یا خیالی؟',
        'جمله شرطی را دسته‌بندی کن.',
        ['grammar', 'en-b11-second-conditional'],
        1,
        3,
      ),
      {
        instruction: 'این شرط ممکن است اتفاق بیفتد یا خیالی است؟',
        buckets: [
          { id: 'real', label: 'ممکن (if + حال، will)', emoji: '☀️' },
          { id: 'unreal', label: 'خیالی (if + گذشته، would)', emoji: '🌠' },
        ],
        items: cards('c', [
          ['If it rains, I will stay at home.', 'real', 'اگر باران ببارد، در خانه می‌مانم.'],
          [
            'If I won the lottery, I would buy a yacht.',
            'unreal',
            'اگر برنده‌ی لاتاری می‌شدم، یک قایق می‌خریدم.',
          ],
          ['If I have time, I’ll help you.', 'real', 'اگر وقت داشته باشم، کمکت می‌کنم.'],
          [
            'If I were a billionaire, I would donate a lot.',
            'unreal',
            'اگر میلیاردر بودم، خیلی اهدا می‌کردم.',
          ],
          ['If she studies, she will pass.', 'real', 'اگر درس بخواند، قبول می‌شود.'],
          [
            'If we had a mansion, we would invite everyone.',
            'unreal',
            'اگر عمارت داشتیم، همه را دعوت می‌کردیم.',
          ],
          ['If you come, I will cook.', 'real', 'اگر بیایی، آشپزی می‌کنم.'],
          [
            'If I were you, I would invest the money.',
            'unreal',
            'اگر جای تو بودم، پول را سرمایه‌گذاری می‌کردم.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-second',
      'gapfill',
      meta(
        'If + گذشته، would',
        'شرطی خیالی را کامل کن.',
        ['grammar', 'en-b11-second-conditional'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'If I won the lottery, I ___ travel the world.',
            'would',
            [
              ['will', 'در شرطی خیالی would می‌گوییم، نه will.'],
              ['did', 'نتیجه‌ی شرط با would + فعل ساده می‌آید.'],
            ],
            'اگر برنده‌ی لاتاری می‌شدم، دور دنیا را می‌گشتم.',
          ),
          g(
            'g2',
            'If she ___ more money, she would buy a bigger flat.',
            'had',
            [
              ['has', 'در شرطی خیالی بعد از if گذشته‌ی ساده می‌آید.'],
              ['would have', 'بعد از if معمولاً would نمی‌آید.'],
            ],
            'اگر پول بیشتری داشت، آپارتمان بزرگ‌تری می‌خرید.',
          ),
          g(
            'g3',
            'If I ___ you, I would talk to him.',
            'were',
            [
              ['am', 'موقعیت خیالی است؛ بعد از if گذشته (were) می‌آید.'],
              ['would be', 'بعد از if معمولاً would نمی‌آید.'],
            ],
            'اگر جای تو بودم، با او صحبت می‌کردم.',
          ),
          g(
            'g4',
            'What ___ you do if you found a wallet in the street?',
            'would',
            [
              ['will', 'found گذشته است و موقعیت خیالی؛ would می‌گوییم.'],
              ['did', 'برای نتیجه‌ی شرطی خیالی would لازم است.'],
            ],
            'اگر توی خیابان کیف پول پیدا می‌کردی چه کار می‌کردی؟',
          ),
          g(
            'g5',
            'We would donate more if we ___ afford it.',
            'could',
            [
              ['can', 'در شرطی خیالی بعد از if گذشته می‌آید: could.'],
              ['will', 'بعد از if هیچ‌وقت will نمی‌آید.'],
            ],
            'اگر می‌توانستیم، بیشتر اهدا می‌کردیم.',
          ),
          g(
            'g6',
            'If he ___ so selfish, he would have more friends.',
            'weren’t',
            [
              ['isn’t', 'موقعیت خیالی است؛ بعد از if گذشته (weren’t) می‌آید.'],
              ['wouldn’t be', 'بعد از if معمولاً would نمی‌آید.'],
            ],
            'اگر این‌قدر خودخواه نبود، دوستان بیشتری داشت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-wish',
      'gapfill',
      meta('I wish …', 'آرزو را درست کامل کن.', ['grammar', 'en-b11-wish'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I wish I ___ a bigger flat.',
            'had',
            [
              ['have', 'برای آرزوی چیزی که الان واقعی نیست، بعد از wish گذشته می‌آید.'],
              ['would have', 'بعد از wish برای چیزِ موجود would نمی‌آید.'],
            ],
            'کاش آپارتمان بزرگ‌تری داشتم.',
          ),
          g(
            'g2',
            'I wish it ___ summer now.',
            'were',
            [
              ['is', 'بعد از wish گذشته می‌آید.'],
              ['will be', 'بعد از wish برای حال will نمی‌آید.'],
            ],
            'کاش الان تابستان بود.',
          ),
          g(
            'g3',
            'She wishes she ___ closer to the sea.',
            'lived',
            [
              ['lives', 'بعد از wishes گذشته‌ی ساده می‌آید.'],
              ['would live', 'بعد از wish برای وضعیت would نمی‌آید.'],
            ],
            'او آرزو می‌کند نزدیک‌تر به دریا زندگی کند.',
          ),
          g(
            'g4',
            'I wish I ___ speak better English.',
            'could',
            [
              ['can', 'بعد از wish شکل گذشته لازم است: could.'],
              ['will', 'بعد از wish برای توانایی could می‌گوییم.'],
            ],
            'کاش بهتر انگلیسی حرف می‌زدم.',
          ),
          g(
            'g5',
            'He wishes he ___ rich.',
            'were',
            [
              ['is', 'بعد از wishes گذشته (were) می‌آید.'],
              ['will be', 'بعد از wish برای حال will نمی‌آید.'],
            ],
            'او آرزو می‌کند ثروتمند بود.',
          ),
          g(
            'g6',
            'I wish I ___ so tired every morning.',
            'weren’t',
            [
              ['am not', 'بعد از wish گذشته می‌آید: weren’t.'],
              ['won’t be', 'بعد از wish برای حال will نمی‌آید.'],
            ],
            'کاش هر صبح این‌قدر خسته نبودم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های رؤیایی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b11-second-conditional'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'اگر برنده‌ی لاتاری می‌شدم، یک عمارت می‌خریدم.', [
            'If',
            'I',
            'won',
            'the',
            'lottery,',
            'I',
            'would',
            'buy',
            'a',
            'mansion.',
          ]),
          sent('s2', 'اگر جای تو بودم، با او صحبت می‌کردم.', [
            'If',
            'I',
            'were',
            'you,',
            'I',
            'would',
            'talk',
            'to',
            'him.',
          ]),
          sent('s3', 'اگر پول بیشتری داشتیم، به خیریه کمک می‌کردیم.', [
            'If',
            'we',
            'had',
            'more',
            'money,',
            'we',
            'would',
            'donate',
            'to',
            'charity.',
          ]),
          sent('s4', 'کاش وقت بیشتری داشتم.', ['I', 'wish', 'I', 'had', 'more', 'time.']),
          sent('s5', 'او آرزو می‌کند کنار دریا زندگی کند.', [
            'She',
            'wishes',
            'she',
            'lived',
            'by',
            'the',
            'sea.',
          ]),
          sent('s6', 'به نظر من، او خیلی بخشنده است.', [
            'In',
            'my',
            'opinion,',
            'she',
            'is',
            'very',
            'generous.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز شرط و آرزو', 'درست یا غلط؟', ['grammar', 'en-b11-second-conditional'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «If I would have money, I would travel.» درست است.',
            false,
            'بعد از if would نمی‌آید: If I had money, I would travel.',
          ),
          tf('b2', 'جمله‌ی «If I were rich, I would buy a yacht.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «I wish I have a car.» درست است.',
            false,
            'برای آرزو بعد از wish گذشته می‌آید: I wish I had a car.',
          ),
          tf('b4', 'جمله‌ی «I wish I could fly.» درست است.', true),
          tf('b5', 'جمله‌ی «If she knew the answer, she would tell us.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «What would you do if you will win?» درست است.',
            false,
            'بعد از if معمولاً گذشته می‌آید: if you won.',
          ),
          tf('b7', '«Generous» یعنی خودخواه.', false, 'generous یعنی بخشنده؛ خودخواه selfish است.'),
          tf('b8', '«Afford» یعنی از نظر مالی توانستن.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'اگر برنده می‌شدی …',
        'درباره‌ی رؤیاهایت حرف بزن.',
        ['communication', 'plans-wishes'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'lottery',
            title: 'رؤیای لاتاری',
            emoji: '🎰',
            setting: 'با دوستت درباره‌ی رؤیاهایتان حرف می‌زنید.',
            turns: [
              say(
                'Mia',
                'What would you do if you won the lottery?',
                'اگر برنده‌ی لاتاری می‌شدی چه کار می‌کردی؟',
              ),
              you(
                'If I won the lottery, I would buy a house by the sea.',
                [
                  'If I win the lottery, I would buy a house by the sea.',
                  'در شرطی خیالی بعد از if گذشته‌ی ساده می‌آید.',
                ],
                [
                  'If I would win the lottery, I would buy a house by the sea.',
                  'بعد از if would نمی‌آید.',
                ],
              ),
              say(
                'Mia',
                'Nice! I would donate half of it to charity.',
                'عالی! من نصفش را به خیریه می‌دادم.',
              ),
              you(
                'That’s very generous. I wish I were as generous as you.',
                [
                  'That’s very generous. I wish I am as generous as you.',
                  'بعد از wish گذشته (were) می‌آید.',
                ],
                [
                  'That’s very generous. I wish I would be as generous as you.',
                  'برای وضعیت خودت بعد از wish گذشته می‌آید: were.',
                ],
              ),
              say(
                'Mia',
                'Oh, come on. What would you do in my place?',
                'بیخیال. جای من بودی چه کار می‌کردی؟',
              ),
              you(
                'If I were you, I would invest some of the money, too.',
                [
                  'If I am you, I would invest some of the money, too.',
                  'موقعیت خیالی است؛ If I were you.',
                ],
                [
                  'If I would be you, I would invest some of the money, too.',
                  'بعد از if would نمی‌آید.',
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
        'چالش: رؤیا و نظر',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'plans-wishes'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'generous', 'بخشنده', ['خودخواه', 'مطمئن', 'ناراضی']),
          qs('c2', 'donate', 'اهدا کردن', ['سرمایه‌گذاری کردن', 'متقاعد کردن', 'پیشنهاد کردن']),
          q('c3', 'If I ___ more time, I would learn Spanish.', 'had', [
            'have',
            'would have',
            'will have',
          ]),
          q('c4', 'If she ___ the answer, she would tell us.', 'knew', [
            'knows',
            'would know',
            'will know',
          ]),
          q('c5', 'Which sentence is correct?', 'If I were you, I would apologise.', [
            'If I am you, I would apologise.',
            'If I would be you, I apologise.',
            'If I were you, I will apologise.',
          ]),
          q('c6', 'I wish I ___ a car, but I can’t afford one.', 'had', [
            'have',
            'will have',
            'would have',
          ]),
          q(
            'c7',
            'Which sentence is a real possibility, not a dream?',
            'If I have time, I’ll call you.',
            [
              'If I had time, I would call you.',
              'If I were free, I would call you.',
              'I wish I had time to call you.',
            ],
          ),
          q('c8', 'What does “If I were you” do?', 'It gives advice.', [
            'It describes the past.',
            'It makes a promise.',
            'It asks a question about time.',
          ]),
        ],
      },
    ),
  ],
};
