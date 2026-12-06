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

const U = 'en-a2-2-compare';

const adjectives = vocabList(U, 'صفت‌ها', [
  ['cheap', 'ارزان', '🏷️'],
  ['expensive', 'گران', '💎'],
  ['big', 'بزرگ', '🐘'],
  ['small', 'کوچک', '🐭'],
  ['fast', 'سریع', '🚀'],
  ['slow', 'کند', '🐌'],
  ['heavy', 'سنگین', '🏋️'],
  ['light', 'سبک', '🪶'],
  ['easy', 'آسان', '😌'],
  ['difficult', 'سخت', '🧗'],
  ['comfortable', 'راحت', '🛋️'],
  ['modern', 'مدرن', '🆕'],
]);

const shop = vocabList(U, 'خرید و مقایسه', [
  ['price', 'قیمت', '💰'],
  ['quality', 'کیفیت', '⭐'],
  ['size', 'اندازه', '📐'],
  ['brand', 'مارک', '🏷️'],
  ['sale', 'حراج', '🛍️'],
  ['discount', 'تخفیف', '✂️'],
  ['choice', 'انتخاب', '🤔'],
  ['phone', 'گوشی', '📱'],
  ['bike', 'دوچرخه', '🚲'],
  ['same', 'یکسان', '🟰'],
  ['different', 'متفاوت', '↔️'],
  ['prefer', 'ترجیح دادن', '👍'],
]);

const all = [...adjectives, ...shop];

export const compare: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 5,
    title: 'Comparing things',
    subtitle: 'خرید و مقایسه با -er، more … than و as … as',
    emoji: '⚖️',
    goals: [
      'دو چیز را با هم مقایسه کنم',
      'هنگام خرید نظرم را بگویم',
      'بگویم دو چیز مثل هم یا متفاوت‌اند',
    ],
    grammar: ['-er than', 'more … than', 'as … as'],
    vocabFields: ['صفت‌ها', 'خرید و مقایسه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'shopping', {
      a: { title: 'صفت‌ها', description: 'ارزان، گران و سریع.', words: adjectives },
      b: { title: 'خرید و مقایسه', description: 'قیمت، کیفیت و انتخاب.', words: shop },
      listen: [
        'cheap',
        'expensive',
        'heavy',
        'comfortable',
        'price',
        'quality',
        'discount',
        'prefer',
      ],
      spell: [
        ['unscramble', 'cheap', 'ارزان', '🏷️'],
        ['unscramble', 'price', 'قیمت', '💰'],
        ['type', 'heavy', 'سنگین', '🏋️'],
        ['type', 'easy', 'آسان', '😌'],
        ['type', 'brand', 'مارک', '🏷️'],
        ['type', 'sale', 'حراج', '🛍️'],
      ],
    }),

    activity(
      U,
      'sort-form',
      'sortit',
      meta('-er یا more؟', 'شکل مقایسه‌ای را دسته‌بندی کن.', ['grammar', 'en-comparatives'], 1, 3),
      {
        instruction: 'این صفت در مقایسه -er می‌گیرد یا more؟',
        buckets: [
          { id: 'er', label: '-er', emoji: '🔤' },
          { id: 'more', label: 'more …', emoji: '➕' },
        ],
        items: cards('c', [
          ['cheap → cheaper', 'er', 'ارزان‌تر'],
          ['fast → faster', 'er', 'سریع‌تر'],
          ['big → bigger', 'er', 'بزرگ‌تر'],
          ['easy → easier', 'er', 'آسان‌تر'],
          ['expensive → more expensive', 'more', 'گران‌تر'],
          ['comfortable → more comfortable', 'more', 'راحت‌تر'],
          ['modern → more modern', 'more', 'مدرن‌تر'],
        ]),
      },
    ),

    activity(
      U,
      'gap-comparative',
      'gapfill',
      meta('مقایسه‌ی دو چیز', 'جمله را کامل کن.', ['grammar', 'en-comparatives'], 2, 4),
      {
        items: [
          g(
            'g1',
            'This phone is ___ than that one.',
            'cheaper',
            [
              ['more cheap', 'صفت کوتاه -er می‌گیرد: cheaper.'],
              ['cheapest', 'cheapest برای «ارزان‌ترین» است؛ اینجا دو چیز را مقایسه می‌کنیم.'],
            ],
            'این گوشی از آن یکی ارزان‌تر است.',
          ),
          g(
            'g2',
            'A car is ___ than a bike.',
            'more expensive',
            [
              ['expensiver', 'صفت بلند با more می‌آید.'],
              ['most expensive', 'most برای «گران‌ترین» است.'],
            ],
            'ماشین از دوچرخه گران‌تر است.',
          ),
          g(
            'g3',
            'My bag is ___ than yours.',
            'heavier',
            [
              ['more heavy', 'heavy به y ختم می‌شود: heavier.'],
              ['heavyer', 'y به i تبدیل می‌شود: heavier.'],
            ],
            'کیف من از کیف تو سنگین‌تر است.',
          ),
          g(
            'g4',
            'This shirt is as ___ as that one.',
            'cheap',
            [
              ['cheaper', 'در as … as صفت ساده می‌آید.'],
              ['more cheap', 'در as … as صفت ساده می‌آید.'],
            ],
            'این پیراهن مثل آن یکی ارزان است.',
          ),
          g(
            'g5',
            'English is easier ___ I thought.',
            'than',
            [
              ['that', 'بعد از صفت مقایسه‌ای، than می‌آید.'],
              ['as', 'as با as می‌آید؛ بعد از easier باید than بگذاری.'],
            ],
            'انگلیسی از آنچه فکر می‌کردم آسان‌تر است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های مقایسه', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-comparatives'], 2, 4),
      {
        items: [
          sent('s1', 'این مغازه از آن مغازه ارزان‌تر است.', [
            'This',
            'shop',
            'is',
            'cheaper',
            'than',
            'that',
            'one.',
          ]),
          sent('s2', 'قطار از اتوبوس راحت‌تر است.', [
            'The',
            'train',
            'is',
            'more',
            'comfortable',
            'than',
            'the',
            'bus.',
          ]),
          sent('s3', 'گوشی من به خوبی گوشی تو نیست.', [
            'My',
            'phone',
            'isn’t',
            'as',
            'good',
            'as',
            'yours.',
          ]),
          sent('s4', 'من دوچرخه را به ماشین ترجیح می‌دهم.', [
            'I',
            'prefer',
            'bikes',
            'to',
            'cars.',
          ]),
          sent('s5', 'امروز تخفیف هست.', ['There', 'is', 'a', 'discount', 'today.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مقایسه', 'درست یا غلط؟', ['grammar', 'en-comparatives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «He is taller than me.» درست است.', true),
          tf('b2', 'جمله‌ی «He is more tall than me.» درست است.', false, 'tall کوتاه است: taller.'),
          tf('b3', 'جمله‌ی «She is more intelligent than him.» درست است.', true),
          tf('b4', 'جمله‌ی «It is as big as a house.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «It is as bigger as a house.» درست است.',
            false,
            'در as … as صفت ساده می‌آید.',
          ),
          tf('b6', 'شکل مقایسه‌ای good، better است.', true),
          tf('b7', 'شکل مقایسه‌ای bad، badder است.', false, 'شکل درست worse است.'),
          tf('b8', '«Discount» یعنی تخفیف.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در مغازه‌ی موبایل', 'دو گوشی را مقایسه کن.', ['communication', 'shopping'], 2, 4),
      {
        scenes: [
          {
            id: 'shop',
            title: 'خرید گوشی',
            emoji: '📱',
            setting: 'می‌خواهی بین دو گوشی انتخاب کنی.',
            turns: [
              say(
                'Seller',
                'This phone is newer, but that one is cheaper.',
                'این گوشی جدیدتر است، ولی آن یکی ارزان‌تر است.',
              ),
              you(
                'Is it better than the new one?',
                ['Is it more good than the new one?', 'شکل مقایسه‌ای good، better است.'],
                ['Is it better that the new one?', 'بعد از better، than می‌آید.'],
              ),
              say(
                'Seller',
                'Not really. The camera is not as good as the new one.',
                'نه واقعاً. دوربینش به خوبی دوربین جدید نیست.',
              ),
              you('I see. Which one do you prefer?', [
                'I see. Which one prefer you?',
                'سؤال با do ساخته می‌شود.',
              ]),
              say(
                'Seller',
                'I prefer the new one. It is faster and lighter.',
                'من جدیدش را ترجیح می‌دهم. سریع‌تر و سبک‌تر است.',
              ),
              you('Is there a discount today?', ['Is there discount today?', 'بگو: a discount.']),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: مقایسه', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'shopping'], 3, 3),
      {
        questions: [
          qs('c1', 'comfortable', 'راحت', ['سنگین', 'گران', 'کند']),
          qs('c2', 'quality', 'کیفیت', ['قیمت', 'اندازه', 'حراج']),
          q('c3', 'Tehran is ___ than my town.', 'bigger', ['more big', 'biggest', 'more bigger']),
          q('c4', 'The bus is ___ than the taxi.', 'cheaper', [
            'more cheap',
            'cheapest',
            'as cheap',
          ]),
          q('c5', 'Which is correct?', 'This book is as good as that one.', [
            'This book is as better as that one.',
            'This book is more good as that one.',
            'This book is as good than that one.',
          ]),
          q('c6', 'The opposite of «heavy» is …', 'light', ['modern', 'slow', 'same']),
        ],
      },
    ),
  ],
};
