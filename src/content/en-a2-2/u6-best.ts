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

const U = 'en-a2-2-best';

const places = vocabList(U, 'جهان و شهرها', [
  ['country', 'کشور', '🌍'],
  ['capital', 'پایتخت', '🏛️'],
  ['island', 'جزیره', '🏝️'],
  ['mountain', 'کوه', '⛰️'],
  ['river', 'رودخانه', '🏞️'],
  ['desert', 'بیابان', '🏜️'],
  ['sea', 'دریا', '🌊'],
  ['lake', 'دریاچه', '🛶'],
  ['forest', 'جنگل', '🌲'],
  ['population', 'جمعیت', '👨‍👩‍👧‍👦'],
  ['tourist', 'گردشگر', '🧳'],
  ['famous', 'مشهور', '🌟'],
]);

const records = vocabList(U, 'رکوردها و نظرها', [
  ['best', 'بهترین', '🥇'],
  ['worst', 'بدترین', '👎'],
  ['biggest', 'بزرگ‌ترین', '🐘'],
  ['smallest', 'کوچک‌ترین', '🐭'],
  ['oldest', 'قدیمی‌ترین', '🏺'],
  ['newest', 'جدیدترین', '🆕'],
  ['highest', 'بلندترین', '🏔️'],
  ['longest', 'طولانی‌ترین', '📏'],
  ['popular', 'محبوب', '❤️'],
  ['beautiful', 'زیبا', '🌸'],
  ['dangerous', 'خطرناک', '⚠️'],
  ['record', 'رکورد', '🏆'],
]);

const all = [...places, ...records];

export const best: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 6,
    title: 'The best in the world',
    subtitle: 'شهر، طبیعت، رکورد و صفت عالی با the -est',
    emoji: '🏆',
    goals: [
      'درباره‌ی کشورها و جاهای دیدنی حرف بزنم',
      'بهترین و بزرگ‌ترین‌ها را معرفی کنم',
      'صفت عالی را درست بسازم',
    ],
    grammar: ['the -est', 'the most …', 'good → best, bad → worst'],
    vocabFields: ['جهان و شهرها', 'رکوردها و نظرها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'cities', {
      a: { title: 'جهان و شهرها', description: 'کشور، کوه و دریا.', words: places },
      b: { title: 'رکوردها', description: 'بهترین، بزرگ‌ترین و قدیمی‌ترین.', words: records },
      listen: ['country', 'capital', 'island', 'river', 'tourist', 'best', 'highest', 'dangerous'],
      spell: [
        ['unscramble', 'island', 'جزیره', '🏝️'],
        ['unscramble', 'forest', 'جنگل', '🌲'],
        ['type', 'river', 'رودخانه', '🏞️'],
        ['type', 'desert', 'بیابان', '🏜️'],
        ['type', 'best', 'بهترین', '🥇'],
        ['type', 'record', 'رکورد', '🏆'],
      ],
    }),

    activity(
      U,
      'sort-superlative',
      'sortit',
      meta('-est یا most؟', 'صفت عالی را دسته‌بندی کن.', ['grammar', 'en-superlatives'], 1, 3),
      {
        instruction: 'این صفت در حالت عالی -est می‌گیرد یا the most؟',
        buckets: [
          { id: 'est', label: 'the -est', emoji: '🔤' },
          { id: 'most', label: 'the most …', emoji: '➕' },
        ],
        items: cards('c', [
          ['tall → the tallest', 'est', 'بلندترین'],
          ['old → the oldest', 'est', 'قدیمی‌ترین'],
          ['big → the biggest', 'est', 'بزرگ‌ترین'],
          ['easy → the easiest', 'est', 'آسان‌ترین'],
          ['famous → the most famous', 'most', 'مشهورترین'],
          ['dangerous → the most dangerous', 'most', 'خطرناک‌ترین'],
          ['beautiful → the most beautiful', 'most', 'زیباترین'],
        ]),
      },
    ),

    activity(
      U,
      'gap-superlative',
      'gapfill',
      meta('صفت عالی', 'جمله را کامل کن.', ['grammar', 'en-superlatives'], 2, 4),
      {
        items: [
          g(
            'g1',
            'Mount Everest is the ___ mountain in the world.',
            'highest',
            [
              ['higher', 'higher مقایسه‌ی دو چیز است؛ اینجا «بلندترین» می‌خواهیم.'],
              ['most high', 'high کوتاه است: the highest.'],
            ],
            'اورست بلندترین کوه دنیاست.',
          ),
          g(
            'g2',
            'Tokyo is the ___ city in Japan.',
            'biggest',
            [
              ['bigest', 'حرف آخر دوبار می‌آید: biggest.'],
              ['most big', 'big کوتاه است: the biggest.'],
            ],
            'توکیو بزرگ‌ترین شهر ژاپن است.',
          ),
          g(
            'g3',
            'This is the ___ beautiful place I know.',
            'most',
            [
              ['more', 'more برای مقایسه‌ی دو چیز است.'],
              ['much', 'برای صفت بلند the most می‌گوییم.'],
            ],
            'این زیباترین جایی است که می‌شناسم.',
          ),
          g(
            'g4',
            'She is the ___ student in our class.',
            'best',
            [
              ['goodest', 'good بی‌قاعده است: best.'],
              ['most good', 'good بی‌قاعده است: best.'],
            ],
            'او بهترین دانش‌آموز کلاس ماست.',
          ),
          g(
            'g5',
            'It was the ___ day of my life.',
            'worst',
            [
              ['baddest', 'bad بی‌قاعده است: worst.'],
              ['most bad', 'bad بی‌قاعده است: worst.'],
            ],
            'بدترین روز زندگی‌ام بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('رکوردها', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-superlatives'], 2, 4),
      {
        items: [
          sent('s1', 'نیل طولانی‌ترین رودخانه‌ی آفریقاست.', [
            'The',
            'Nile',
            'is',
            'the',
            'longest',
            'river',
            'in',
            'Africa.',
          ]),
          sent('s2', 'این قدیمی‌ترین شهر کشور است.', [
            'This',
            'is',
            'the',
            'oldest',
            'city',
            'in',
            'the',
            'country.',
          ]),
          sent('s3', 'ایتالیا مشهورترین کشور برای غذاست.', [
            'Italy',
            'is',
            'the',
            'most',
            'famous',
            'country',
            'for',
            'food.',
          ]),
          sent('s4', 'پایتخت ایران تهران است.', ['The', 'capital', 'of', 'Iran', 'is', 'Tehran.']),
          sent('s5', 'هر سال گردشگران زیادی می‌آیند.', [
            'Many',
            'tourists',
            'come',
            'every',
            'year.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز رکورد', 'درست یا غلط؟', ['grammar', 'en-superlatives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «the tallest building» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «the most tall building» درست است.',
            false,
            'tall کوتاه است: the tallest.',
          ),
          tf('b3', 'جمله‌ی «the most expensive car» درست است.', true),
          tf('b4', 'جمله‌ی «the expensivest car» درست است.', false, 'صفت بلند با the most می‌آید.'),
          tf('b5', 'صفت عالی good، the best است.', true),
          tf('b6', 'صفت عالی bad، the baddest است.', false, 'شکل درست the worst است.'),
          tf('b7', '«Island» یعنی جزیره.', true),
          tf('b8', '«Desert» یعنی جنگل.', false, 'desert یعنی بیابان.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('درباره‌ی سفر', 'جاهای دیدنی را معرفی کن.', ['communication', 'cities'], 2, 4),
      {
        scenes: [
          {
            id: 'travel',
            title: 'کدام شهر؟',
            emoji: '🧳',
            setting: 'دوستت می‌خواهد به کشورت سفر کند.',
            turns: [
              say(
                'Ben',
                'What is the most beautiful city in your country?',
                'زیباترین شهر کشور شما کدام است؟',
              ),
              you(
                'I think Isfahan is the most beautiful city.',
                ['I think Isfahan is the beautifulest city.', 'صفت بلند the most می‌گیرد.'],
                ['I think Isfahan is more beautiful city.', 'برای عالی the most می‌گوییم.'],
              ),
              say('Ben', 'And what is the biggest city?', 'و بزرگ‌ترین شهر کدام است؟'),
              you('The biggest city is Tehran. It is the capital.', [
                'The most big city is Tehran.',
                'big کوتاه است: the biggest.',
              ]),
              say('Ben', 'When is the best time to visit?', 'بهترین زمان برای سفر کی است؟'),
              you('Spring is the best time. It isn’t too hot.', [
                'Spring is the goodest time.',
                'good بی‌قاعده است: the best.',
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
      meta('چالش: بهترین‌ها', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'cities'], 3, 3),
      {
        questions: [
          qs('c1', 'population', 'جمعیت', ['گردشگر', 'پایتخت', 'رکورد']),
          qs('c2', 'dangerous', 'خطرناک', ['مشهور', 'زیبا', 'محبوب']),
          q('c3', 'Russia is the ___ country in the world.', 'biggest', [
            'bigger',
            'most big',
            'biggest than',
          ]),
          q('c4', 'It is the ___ interesting film this year.', 'most', ['more', 'much', 'best']),
          q('c5', 'Which is correct?', 'He is the best player in the team.', [
            'He is the most good player in the team.',
            'He is the goodest player in the team.',
            'He is best the player in the team.',
          ]),
          q('c6', 'A big area with very little water is a …', 'desert', [
            'river',
            'island',
            'lake',
          ]),
        ],
      },
    ),
  ],
};
