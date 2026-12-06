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

const U = 'en-a2-1-manner';

const adverbs = vocabList(U, 'قید حالت', [
  ['slowly', 'به آرامی', '🐢'],
  ['quickly', 'با شتاب', '🏃'],
  ['carefully', 'با دقت', '🧐'],
  ['quietly', 'بی‌صدا', '🤫'],
  ['loudly', 'با صدای بلند', '📢'],
  ['happily', 'با خوشحالی', '😊'],
  ['badly', 'بد', '👎'],
  ['well', 'خوب', '👍'],
  ['easily', 'به‌آسانی', '🪶'],
  ['hard', 'سخت (با تلاش)', '💪'],
  ['fast', 'تند', '⚡'],
  ['politely', 'مؤدبانه', '🙏'],
]);

const degree = vocabList(U, 'اندازه و درجه', [
  ['too', 'بیش از حد', '🔺'],
  ['enough', 'به اندازه‌ی کافی', '✅'],
  ['very', 'خیلی', '❗'],
  ['quite', 'نسبتاً', '〰️'],
  ['really', 'واقعاً', '💯'],
  ['almost', 'تقریباً', '🔜'],
  ['tired', 'خسته', '😪'],
  ['ready', 'آماده', '🏁'],
  ['safe', 'امن', '🛡️'],
  ['heavy', 'سنگین', '🏋️'],
  ['light', 'سبک', '🪶'],
  ['noisy', 'پرسروصدا', '🔊'],
]);

const all = [...adverbs, ...degree];

export const manner: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 8,
    title: 'How? Too? Enough?',
    subtitle: 'قید حالت، too و enough',
    emoji: '🐢',
    goals: ['بگویم کاری چطور انجام می‌شود', 'از صفت قید بسازم', 'با too و enough اندازه را بگویم'],
    grammar: ['صفت + ly', 'well / fast / hard', 'too و enough'],
    vocabFields: ['قید حالت', 'اندازه و درجه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'daily-routine', {
      a: {
        title: 'قید حالت',
        description: 'قیدهایی که می‌گویند کاری چطور انجام می‌شود.',
        words: adverbs,
      },
      b: { title: 'اندازه و درجه', description: 'too، enough و صفت‌های ساده.', words: degree },
      listen: ['carefully', 'quietly', 'politely', 'easily', 'enough', 'almost', 'heavy', 'noisy'],
      spell: [
        ['unscramble', 'slowly', 'به آرامی', '🐢'],
        ['unscramble', 'quickly', 'با شتاب', '🏃'],
        ['type', 'carefully', 'با دقت', '🧐'],
        ['type', 'quietly', 'بی‌صدا', '🤫'],
        ['type', 'enough', 'به اندازه‌ی کافی', '✅'],
        ['type', 'heavy', 'سنگین', '🏋️'],
      ],
    }),

    activity(
      U,
      'gap-adverbs',
      'gapfill',
      meta(
        'قید حالت، too و enough',
        'گزینه‌ی درست را انتخاب کن.',
        ['grammar', 'en-a21-adverbs'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She drives very ___.',
            'carefully',
            [
              ['careful', 'برای توصیف فعل قید لازم است: carefully.'],
              ['care', 'care اسم یا فعل است، نه قید.'],
            ],
            'او خیلی با احتیاط رانندگی می‌کند.',
          ),
          g(
            'g2',
            'He speaks English ___.',
            'well',
            [
              ['good', 'good صفت است؛ قیدش well است.'],
              ['goodly', 'goodly اشتباه است؛ well درست است.'],
            ],
            'او خوب انگلیسی حرف می‌زند.',
          ),
          g(
            'g3',
            'It is ___ cold to swim today.',
            'too',
            [
              ['enough', 'enough بعد از صفت می‌آید و معنی دیگری دارد.'],
              ['very', 'بعد از very نمی‌توان to + فعل آورد؛ too مناسب است.'],
            ],
            'امروز برای شنا کردن زیادی سرد است.',
          ),
          g(
            'g4',
            'The room is big ___ for four people.',
            'enough',
            [
              ['too', 'too قبل از صفت می‌آید و یعنی «زیادی».'],
              ['enoughly', 'enough قید نمی‌گیرد.'],
            ],
            'اتاق برای چهار نفر به اندازه‌ی کافی بزرگ است.',
          ),
          g(
            'g5',
            'The children played ___ in the garden.',
            'happily',
            [
              ['happy', 'برای توصیف فعل قید لازم است: happily.'],
              ['happyly', 'y بعد از صامت به ily تبدیل می‌شود.'],
            ],
            'بچه‌ها در باغ با خوشحالی بازی کردند.',
          ),
          g(
            'g6',
            'He ran ___ and won the race.',
            'fast',
            [
              ['fastly', 'fast خودش قید هم هست و ly نمی‌گیرد.'],
              ['hardly', 'hardly یعنی «به‌سختی»، نه «تند».'],
            ],
            'او تند دوید و مسابقه را برد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-ly-special',
      'sortit',
      meta('ly یا بی‌قاعده؟', 'قیدها را دسته‌بندی کن.', ['grammar', 'en-a21-adverbs'], 2, 3),
      {
        instruction: 'این قید با ly ساخته می‌شود یا شکل ویژه دارد؟',
        buckets: [
          { id: 'ly', label: '-ly', emoji: '✂️' },
          { id: 'special', label: 'ویژه', emoji: '⭐' },
        ],
        items: cards('c', [
          ['slowly', 'ly', 'به آرامی'],
          ['quietly', 'ly', 'بی‌صدا'],
          ['carefully', 'ly', 'با دقت'],
          ['well', 'special', 'خوب'],
          ['fast', 'special', 'تند'],
          ['hard', 'special', 'سخت (با تلاش)'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های قید', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-a21-adverbs'], 2, 4),
      {
        items: [
          sent('s1', 'او با احتیاط رانندگی می‌کند.', ['She', 'drives', 'carefully.'], {
            extra: ['careful'],
          }),
          sent('s2', 'او خوب انگلیسی حرف می‌زند.', ['He', 'speaks', 'English', 'well.']),
          sent('s3', 'برای راه رفتن زیادی گرم است.', ['It', 'is', 'too', 'hot', 'to', 'walk.']),
          sent('s4', 'اتاق به اندازه‌ی کافی بزرگ است.', ['The', 'room', 'is', 'big', 'enough.']),
          sent('s5', 'بچه‌ها بی‌صدا بازی کردند.', ['The', 'children', 'played', 'quietly.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز قید حالت', 'درست یا غلط؟', ['grammar', 'en-a21-adverbs'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'قید slow، slowly است.', true),
          tf('b2', 'قید good، goodly است.', false, 'قید good، well است.'),
          tf('b3', 'عبارت «too cold» یعنی زیادی سرد.', true),
          tf(
            'b4',
            'جمله‌ی «The room is enough big.» درست است.',
            false,
            'enough بعد از صفت می‌آید: big enough.',
          ),
          tf('b5', 'جمله‌ی «She sings beautifully.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «He runs quick.» درست است.',
            false,
            'برای توصیف فعل قید لازم است: quickly.',
          ),
          tf('b7', 'fast هم صفت است هم قید.', true),
          tf('b8', 'قید carefully از صفت careful ساخته می‌شود.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('بعد از امتحان', 'بگو کارها چطور پیش رفت.', ['communication', 'school-education'], 2, 4),
      {
        scenes: [
          {
            id: 'exam',
            title: 'بعد از امتحان',
            emoji: '📝',
            setting: 'معلمت می‌پرسد امتحان چطور بود.',
            turns: [
              say('Teacher', 'How was the exam?', 'امتحان چطور بود؟'),
              you('It was easy. I answered quickly.', [
                'It was easy. I answered quick.',
                'برای فعل قید لازم است: quickly.',
              ]),
              say('Teacher', 'Did you write carefully?', 'با دقت نوشتی؟'),
              you('Yes, I think I wrote well.', [
                'Yes, I think I wrote good.',
                'قید good، well است.',
              ]),
              say(
                'Teacher',
                'Good. Was the room quiet enough?',
                'خوب. اتاق به اندازه‌ی کافی ساکت بود؟',
              ),
              you('Yes, it was quiet enough.', [
                'Yes, it was enough quiet.',
                'enough بعد از صفت می‌آید.',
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
      meta(
        'چالش: قید حالت',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'daily-routine'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'quietly', 'بی‌صدا', ['با صدای بلند', 'به آرامی', 'با دقت']),
          q('c2', 'He works ___.', 'hard', ['hardly', 'hardy', 'harding']),
          q('c3', 'She speaks English ___.', 'well', ['good', 'goodly', 'best']),
          q('c4', 'It is ___ hot to go out.', 'too', ['enough', 'very to', 'so']),
          q('c5', 'Which is correct?', 'The soup is hot enough.', [
            'The soup is enough hot.',
            'The soup is hot too.',
            'The soup is hotly enough.',
          ]),
          qs('c6', 'enough', 'به اندازه‌ی کافی', ['بیش از حد', 'تقریباً', 'خیلی']),
        ],
      },
    ),
  ],
};
