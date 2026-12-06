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

const U = 'en-a2-1-compare';

const adjectives = vocabList(U, 'صفت‌ها', [
  ['big', 'بزرگ', '🐘'],
  ['small', 'کوچک', '🐭'],
  ['cheap', 'ارزان', '🏷️'],
  ['expensive', 'گران', '💎'],
  ['fast', 'سریع', '🚄'],
  ['slow', 'آهسته', '🐌'],
  ['old', 'قدیمی', '🏺'],
  ['new', 'نو', '🆕'],
  ['tall', 'قدبلند', '🦒'],
  ['short', 'کوتاه', '📏'],
  ['cold', 'سرد', '🥶'],
  ['hot', 'داغ', '🔥'],
]);

const comparing = vocabList(U, 'مقایسه', [
  ['better', 'بهتر', '👍'],
  ['worse', 'بدتر', '👎'],
  ['than', 'از (در مقایسه)', '⚖️'],
  ['the best', 'بهترین', '🥇'],
  ['the worst', 'بدترین', '🥉'],
  ['more', 'بیشتر', '➕'],
  ['less', 'کمتر', '➖'],
  ['same', 'یکسان', '🟰'],
  ['popular', 'محبوب', '⭐'],
  ['beautiful', 'زیبا', '🌸'],
  ['interesting', 'جالب', '🧐'],
  ['dangerous', 'خطرناک', '⚠️'],
]);

const all = [...adjectives, ...comparing];

export const compare: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 2,
    title: 'Comparing things',
    subtitle: 'مقایسه‌ی شهرها، قیمت‌ها و هتل‌ها',
    emoji: '⚖️',
    goals: [
      'دو چیز را با هم مقایسه کنم',
      'بهترین و بدترین را انتخاب کنم',
      'بدانم کدام صفت -er و کدام more می‌گیرد',
    ],
    grammar: ['-er / more', '-est / the most', 'than', 'better / worse'],
    vocabFields: ['صفت‌ها', 'مقایسه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'cities', {
      a: { title: 'صفت‌ها', description: 'صفت‌های ساده برای توصیف.', words: adjectives },
      b: { title: 'مقایسه', description: 'واژه‌هایی که برای مقایسه لازم داریم.', words: comparing },
      listen: ['cheap', 'expensive', 'beautiful', 'dangerous', 'popular', 'better', 'slow', 'tall'],
      spell: [
        ['unscramble', 'cheap', 'ارزان', '🏷️'],
        ['unscramble', 'small', 'کوچک', '🐭'],
        ['type', 'expensive', 'گران', '💎'],
        ['type', 'beautiful', 'زیبا', '🌸'],
        ['type', 'better', 'بهتر', '👍'],
        ['type', 'worse', 'بدتر', '👎'],
      ],
    }),

    activity(
      U,
      'gap-comparatives',
      'gapfill',
      meta('تفضیلی و عالی', 'شکل درست صفت را انتخاب کن.', ['grammar', 'en-a21-comparatives'], 2, 4),
      {
        items: [
          g(
            'g1',
            'This hotel is ___ than that one.',
            'cheaper',
            [
              ['more cheap', 'cheap کوتاه است: cheaper.'],
              ['cheapest', 'با than تفضیلی می‌آید، نه عالی.'],
            ],
            'این هتل از آن یکی ارزان‌تر است.',
          ),
          g(
            'g2',
            'Tehran is ___ than Shiraz.',
            'bigger',
            [
              ['more big', 'big کوتاه است: bigger.'],
              ['biggest', 'با than تفضیلی می‌آید، نه عالی.'],
            ],
            'تهران از شیراز بزرگ‌تر است.',
          ),
          g(
            'g3',
            'This is the ___ museum in the city.',
            'most interesting',
            [
              ['more interesting', 'عالی با the most ساخته می‌شود.'],
              ['interestingest', 'صفت بلند -est نمی‌گیرد.'],
            ],
            'این جالب‌ترین موزه‌ی شهر است.',
          ),
          g(
            'g4',
            'Today is ___ than yesterday. It is raining!',
            'worse',
            [
              ['more bad', 'bad بی‌قاعده است: worse.'],
              ['badder', 'bad بی‌قاعده است: worse.'],
            ],
            'امروز از دیروز بدتر است. باران می‌بارد!',
          ),
          g(
            'g5',
            'She is the ___ student in the class.',
            'best',
            [
              ['goodest', 'good بی‌قاعده است: best.'],
              ['most good', 'good بی‌قاعده است: best.'],
            ],
            'او بهترین دانش‌آموز کلاس است.',
          ),
          g(
            'g6',
            'The train is ___ than the bus.',
            'faster',
            [
              ['more fast', 'fast کوتاه است: faster.'],
              ['fastest', 'با than تفضیلی می‌آید، نه عالی.'],
            ],
            'قطار از اتوبوس سریع‌تر است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-er-more',
      'sortit',
      meta(
        '-er یا more؟',
        'کدام صفت تفضیلی‌اش را با -er می‌سازد؟',
        ['grammar', 'en-a21-comparatives'],
        2,
        3,
      ),
      {
        instruction: 'صفت‌های کوتاه -er می‌گیرند و صفت‌های بلند more.',
        buckets: [
          { id: 'er', label: '-er', emoji: '✂️' },
          { id: 'more', label: 'more', emoji: '➕' },
        ],
        items: cards('c', [
          ['cheap', 'er', 'ارزان'],
          ['small', 'er', 'کوچک'],
          ['tall', 'er', 'قدبلند'],
          ['expensive', 'more', 'گران'],
          ['beautiful', 'more', 'زیبا'],
          ['dangerous', 'more', 'خطرناک'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های مقایسه',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-a21-comparatives'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'تهران از شیراز بزرگ‌تر است.', ['Tehran', 'is', 'bigger', 'than', 'Shiraz.'], {
            extra: ['biggest'],
          }),
          sent(
            's2',
            'این گران‌ترین هتل است.',
            ['This', 'is', 'the', 'most', 'expensive', 'hotel.'],
            {
              extra: ['more'],
            },
          ),
          sent('s3', 'قطار از اتوبوس سریع‌تر است.', [
            'The',
            'train',
            'is',
            'faster',
            'than',
            'the',
            'bus.',
          ]),
          sent('s4', 'امروز هوا از دیروز بهتر است.', [
            'Today',
            'is',
            'better',
            'than',
            'yesterday.',
          ]),
          sent('s5', 'او بلندقدترین پسر کلاس است.', [
            'He',
            'is',
            'the',
            'tallest',
            'boy',
            'in',
            'the',
            'class.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مقایسه', 'درست یا غلط؟', ['grammar', 'en-a21-comparatives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'تفضیلی cheap می‌شود cheaper.', true),
          tf(
            'b2',
            'جمله‌ی «It is more cheaper.» درست است.',
            false,
            'cheaper خودش تفضیلی است؛ more نمی‌خواهد.',
          ),
          tf('b3', 'تفضیلی big می‌شود bigger.', true),
          tf('b4', 'جمله‌ی «He is more big than me.» درست است.', false, 'big کوتاه است: bigger.'),
          tf('b5', 'جمله‌ی «She is the most beautiful girl.» درست است.', true),
          tf('b6', 'عالی beautiful می‌شود the beautifulest.', false, 'صفت بلند the most می‌گیرد.'),
          tf('b7', 'جمله‌ی «He is taller that me.» درست است.', false, 'بعد از تفضیلی than می‌آید.'),
          tf('b8', 'زنجیره‌ی good، better، the best درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('کدام هتل؟', 'دو هتل را با هم مقایسه کن.', ['communication', 'shopping'], 2, 4),
      {
        scenes: [
          {
            id: 'hotels',
            title: 'انتخاب هتل',
            emoji: '🏨',
            setting: 'با دوستت دو هتل را در اینترنت می‌بینید.',
            turns: [
              say('Mina', 'Look! Two hotels. Which one is better?', 'ببین! دو هتل. کدام بهتر است؟'),
              you(
                'The blue one is cheaper than the red one.',
                ['The blue one is more cheap than the red one.', 'cheap کوتاه است: cheaper.'],
                ['The blue one is cheapest than the red one.', 'با than تفضیلی می‌آید.'],
              ),
              say(
                'Mina',
                'But the red one is nearer the beach.',
                'اما هتل قرمز به ساحل نزدیک‌تر است.',
              ),
              you('OK, but it is more expensive.', [
                'OK, but it is expensiver.',
                'expensive بلند است: more expensive.',
              ]),
              say('Mina', 'So which one do we take?', 'پس کدام را برداریم؟'),
              you('Let’s take the cheaper one.', [
                'Let’s take the more cheap one.',
                'cheap کوتاه است: the cheaper one.',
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
      meta('چالش: مقایسه', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'cities'], 3, 3),
      {
        questions: [
          qs('c1', 'cheap', 'ارزان', ['گران', 'قدیمی', 'آهسته']),
          q('c2', 'This is the ___ film of the year.', 'best', ['better', 'goodest', 'most good']),
          q('c3', 'My car is ___ than yours.', 'older', ['more old', 'oldest', 'the older']),
          q('c4', 'Which is correct?', 'It is more expensive than that.', [
            'It is expensiver than that.',
            'It is more expensive that that.',
            'It is the more expensive than that.',
          ]),
          q('c5', 'bad → ___ → the worst', 'worse', ['badder', 'more bad', 'worst']),
          q('c6', 'Tom is ___ boy in the group.', 'the tallest', [
            'taller',
            'more tall',
            'tallest',
          ]),
        ],
      },
    ),
  ],
};
