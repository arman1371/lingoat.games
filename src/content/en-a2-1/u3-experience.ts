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
} from './helpers';

const U = 'en-a2-1-experience';

const timeWords = vocabList(U, 'قیدهای تجربه', [
  ['ever', 'تا به حال', '🌐'],
  ['never', 'هرگز', '🚫'],
  ['already', 'قبلاً', '✅'],
  ['yet', 'هنوز', '❔'],
  ['just', 'همین الان', '⚡'],
  ['once', 'یک بار', '1️⃣'],
  ['twice', 'دو بار', '2️⃣'],
  ['many times', 'چندین بار', '🔁'],
  ['before', 'پیش از این', '⏪'],
  ['so far', 'تا اینجا', '📍'],
  ['recently', 'اخیراً', '🆕'],
  ['for years', 'سال‌هاست', '📆'],
]);

const participles = vocabList(U, 'اسم مفعول', [
  ['been', 'بوده / رفته', '📌'],
  ['seen', 'دیده', '👀'],
  ['eaten', 'خورده', '🍽️'],
  ['done', 'انجام داده', '✔️'],
  ['tried', 'امتحان کرده', '🧪'],
  ['met', 'ملاقات کرده', '🤝'],
  ['flown', 'پرواز کرده', '✈️'],
  ['written', 'نوشته', '✍️'],
  ['driven', 'رانندگی کرده', '🚗'],
  ['climbed', 'بالا رفته', '🧗'],
  ['lost', 'گم کرده', '🔑'],
  ['won', 'برده', '🏆'],
]);

const all = [...timeWords, ...participles];

export const experience: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 3,
    title: 'Have you ever …?',
    subtitle: 'تجربه‌ها و حال کامل',
    emoji: '🧗',
    goals: [
      'درباره‌ی تجربه‌هایم حرف بزنم',
      'با Have you ever سؤال کنم',
      'حال کامل را از گذشته‌ی ساده جدا کنم',
    ],
    grammar: ['have / has + اسم مفعول', 'ever, never, already, yet'],
    vocabFields: ['قیدهای تجربه', 'اسم مفعول'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'memories', {
      a: {
        title: 'قیدهای تجربه',
        description: 'قیدهایی که با حال کامل می‌آیند.',
        words: timeWords,
      },
      b: { title: 'اسم مفعول', description: 'شکل سوم چند فعل مهم.', words: participles },
      listen: ['already', 'never', 'recently', 'seen', 'eaten', 'flown', 'climbed', 'written'],
      spell: [
        ['unscramble', 'never', 'هرگز', '🚫'],
        ['unscramble', 'twice', 'دو بار', '2️⃣'],
        ['type', 'already', 'قبلاً', '✅'],
        ['type', 'recently', 'اخیراً', '🆕'],
        ['type', 'written', 'نوشته', '✍️'],
        ['type', 'climbed', 'بالا رفته', '🧗'],
      ],
    }),

    activity(
      U,
      'gap-present-perfect',
      'gapfill',
      meta('حال کامل', 'شکل درست را انتخاب کن.', ['grammar', 'en-a21-present-perfect'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I have ___ to Turkey.',
            'been',
            [
              ['went', 'بعد از have اسم مفعول می‌آید: been.'],
              ['be', 'بعد از have اسم مفعول می‌آید: been.'],
            ],
            'من به ترکیه رفته‌ام.',
          ),
          g(
            'g2',
            '___ you ever eaten sushi?',
            'Have',
            [
              ['Did', 'برای تجربه‌ی تا حالا Have you ever …؟ می‌گوییم.'],
              ['Are', 'اینجا فعل کمکی have لازم است.'],
            ],
            'تا حالا سوشی خورده‌ای؟',
          ),
          g(
            'g3',
            'She has never ___ by plane.',
            'flown',
            [
              ['flew', 'بعد از has اسم مفعول می‌آید: flown.'],
              ['fly', 'بعد از has اسم مفعول می‌آید: flown.'],
            ],
            'او هرگز با هواپیما پرواز نکرده است.',
          ),
          g(
            'g4',
            'We have ___ seen that film.',
            'already',
            [
              ['yesterday', 'با yesterday حال کامل نمی‌آید.'],
              ['last year', 'با زمان مشخص حال کامل نمی‌آید.'],
            ],
            'ما قبلاً آن فیلم را دیده‌ایم.',
          ),
          g(
            'g5',
            'He ___ finished his homework yet.',
            'hasn’t',
            [
              ['haven’t', 'با he باید has بگذاری.'],
              ['didn’t', 'با yet معمولاً hasn’t می‌آید.'],
            ],
            'او هنوز تکلیفش را تمام نکرده است.',
          ),
          g(
            'g6',
            'I saw that film ___.',
            'yesterday',
            [
              ['ever', 'ever با حال کامل می‌آید، اما saw گذشته‌ی ساده است.'],
              ['never', 'never با حال کامل می‌آید، اما saw گذشته‌ی ساده است.'],
            ],
            'دیروز آن فیلم را دیدم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-perfect-past',
      'sortit',
      meta(
        'حال کامل یا گذشته‌ی ساده؟',
        'نوع هر جمله را تشخیص بده.',
        ['grammar', 'en-a21-present-perfect'],
        2,
        3,
      ),
      {
        instruction: 'جمله حال کامل است یا گذشته‌ی ساده؟',
        buckets: [
          { id: 'perfect', label: 'حال کامل', emoji: '🧳' },
          { id: 'past', label: 'گذشته‌ی ساده', emoji: '⏪' },
        ],
        items: cards('c', [
          ['I have been to Rome.', 'perfect', 'من به رم رفته‌ام.'],
          ['I went to Rome in 2020.', 'past', 'در ۲۰۲۰ به رم رفتم.'],
          ['Have you ever seen snow?', 'perfect', 'تا حالا برف دیده‌ای؟'],
          ['We saw a film yesterday.', 'past', 'دیروز فیلمی دیدیم.'],
          ['She has never flown.', 'perfect', 'او هرگز پرواز نکرده است.'],
          ['He ate pizza last night.', 'past', 'دیشب پیتزا خورد.'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های تجربه',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-a21-present-perfect'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'تا حالا سوشی خورده‌ای؟', ['Have', 'you', 'ever', 'eaten', 'sushi?'], {
            extra: ['ate'],
          }),
          sent('s2', 'من هرگز به ایتالیا نرفته‌ام.', [
            'I',
            'have',
            'never',
            'been',
            'to',
            'Italy.',
          ]),
          sent('s3', 'او قبلاً نامه را نوشته است.', [
            'She',
            'has',
            'already',
            'written',
            'the',
            'letter.',
          ]),
          sent('s4', 'آن‌ها هنوز نرسیده‌اند.', ['They', 'haven’t', 'arrived', 'yet.']),
          sent('s5', 'من دو بار از آن کوه بالا رفته‌ام.', [
            'I',
            'have',
            'climbed',
            'that',
            'mountain',
            'twice.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز حال کامل', 'درست یا غلط؟', ['grammar', 'en-a21-present-perfect'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I have seen it.» درست است.', true),
          tf('b2', 'جمله‌ی «I have saw it.» درست است.', false, 'اسم مفعول see، seen است.'),
          tf('b3', 'جمله‌ی «Have you ever been to Paris?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Did you ever been to Paris?» درست است.',
            false,
            'برای تجربه: Have you ever been …؟',
          ),
          tf(
            'b5',
            'جمله‌ی «I have seen him yesterday.» درست است.',
            false,
            'با yesterday گذشته‌ی ساده می‌آید: I saw him yesterday.',
          ),
          tf('b6', '«Never» یعنی هرگز.', true),
          tf('b7', 'جمله‌ی «He have eaten.» درست است.', false, 'با he باید has بگذاری.'),
          tf('b8', '«Already» یعنی قبلاً.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'تا حالا رفته‌ای؟',
        'درباره‌ی تجربه‌های سفرت حرف بزن.',
        ['communication', 'memories'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'travel-talk',
            title: 'تجربه‌ی سفر',
            emoji: '🌍',
            setting: 'با دوستت درباره‌ی سفرهایی که رفته‌اید حرف می‌زنید.',
            turns: [
              say('Leo', 'Have you ever been to Turkey?', 'تا حالا به ترکیه رفته‌ای؟'),
              you('Yes, I have. I went there in 2022.', [
                'Yes, I did.',
                'سؤال با have بود، پس جواب: Yes, I have.',
              ]),
              say('Leo', 'Have you tried the local food?', 'غذای محلی را امتحان کرده‌ای؟'),
              you('No, not yet. I haven’t tried it.', [
                'No, not yet. I haven’t try it.',
                'بعد از have اسم مفعول می‌آید: tried.',
              ]),
              say('Leo', 'What have you seen so far?', 'تا الان چه چیزهایی دیده‌ای؟'),
              you('I’ve seen the old bazaar and a museum.', [
                'I’ve saw the old bazaar.',
                'اسم مفعول see، seen است.',
              ]),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: تجربه‌ها', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'memories'], 3, 3),
      {
        questions: [
          qs('c1', 'twice', 'دو بار', ['یک بار', 'هرگز', 'قبلاً']),
          q('c2', 'I have never ___ snow.', 'seen', ['saw', 'see', 'sees']),
          q('c3', 'Which is correct?', 'Have you ever flown?', [
            'Did you ever flown?',
            'Have you ever flew?',
            'Are you ever flown?',
          ]),
          q('c4', 'She has ___ her keys. She can’t get in.', 'lost', ['lose', 'loses', 'loosed']),
          q('c5', 'We ___ been there for a long time.', 'haven’t', ['hasn’t', 'didn’t', 'aren’t']),
          qs('c6', 'recently', 'اخیراً', ['قبلاً', 'هنوز', 'همیشه']),
        ],
      },
    ),
  ],
};
