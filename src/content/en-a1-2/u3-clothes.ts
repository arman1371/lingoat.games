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

const U = 'en-a1-2-clothes';

const clothesWords = vocabList(U, 'لباس', [
  ['shirt', 'پیراهن', '👔'],
  ['T-shirt', 'تی‌شرت', '👕'],
  ['jacket', 'ژاکت / کت', '🧥'],
  ['coat', 'پالتو', '🧥'],
  ['trousers', 'شلوار', '👖'],
  ['dress', 'پیراهن زنانه', '👗'],
  ['skirt', 'دامن', '🩱'],
  ['shoes', 'کفش', '👟'],
  ['socks', 'جوراب', '🧦'],
  ['hat', 'کلاه', '🧢'],
  ['scarf', 'شال‌گردن', '🧣'],
  ['bag', 'کیف', '👜'],
]);

const shop = vocabList(U, 'خرید', [
  ['size', 'سایز', '📏'],
  ['colour', 'رنگ', '🎨'],
  ['small', 'کوچک', '🐭'],
  ['medium', 'متوسط', '➖'],
  ['large', 'بزرگ', '🐘'],
  ['cheap', 'ارزان', '🏷️'],
  ['expensive', 'گران', '💎'],
  ['try on', 'پرو کردن', '🪞'],
  ['buy', 'خریدن', '🛍️'],
  ['pay', 'پرداخت کردن', '💳'],
  ['wear', 'پوشیدن', '🧍'],
  ['fit', 'اندازه بودن', '✅'],
]);

const all = [...clothesWords, ...shop];

export const clothes: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 3,
    title: 'Clothes & shopping',
    subtitle: 'لباس، سایز و رنگ، this/that و قیمت',
    emoji: '👕',
    goals: ['لباس بخرم و قیمت را بپرسم', 'با this / that به چیزی اشاره کنم', 'سایز و رنگ را بگویم'],
    grammar: ['this, that, these, those', 'How much / How many'],
    vocabFields: ['لباس', 'خرید'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'clothing', {
      a: { title: 'لباس', description: 'آنچه می‌پوشیم.', words: clothesWords },
      b: { title: 'خرید', description: 'سایز، رنگ و پرداخت.', words: shop },
      listen: ['shirt', 'jacket', 'trousers', 'socks', 'cheap', 'expensive', 'buy', 'wear'],
      spell: [
        ['unscramble', 'shirt', 'پیراهن', '👔'],
        ['unscramble', 'jacket', 'ژاکت / کت', '🧥'],
        ['type', 'socks', 'جوراب', '🧦'],
        ['type', 'scarf', 'شال‌گردن', '🧣'],
        ['type', 'cheap', 'ارزان', '🏷️'],
        ['type', 'size', 'سایز', '📏'],
      ],
    }),

    activity(
      U,
      'sort-this-these',
      'sortit',
      meta('مفرد یا جمع؟', 'this / these یا that / those؟', ['grammar', 'en-demonstratives'], 1, 3),
      {
        instruction: 'این جمله درباره‌ی یک چیز است یا چند چیز؟',
        buckets: [
          { id: 'one', label: 'یک چیز', emoji: '☝️' },
          { id: 'many', label: 'چند چیز', emoji: '✌️' },
        ],
        items: cards('c', [
          ['This is my bag.', 'one', 'این کیف من است.'],
          ['That is a nice coat.', 'one', 'آن پالتوی قشنگی است.'],
          ['This shirt is cheap.', 'one', 'این پیراهن ارزان است.'],
          ['These shoes are old.', 'many', 'این کفش‌ها کهنه‌اند.'],
          ['Those socks are red.', 'many', 'آن جوراب‌ها قرمزند.'],
          ['These trousers are big.', 'many', 'این شلوار بزرگ است.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-demonstratives',
      'gapfill',
      meta(
        'this، that، these، those',
        'واژه‌ی درست را انتخاب کن.',
        ['grammar', 'en-demonstratives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ is my coat. (نزدیک)',
            'This',
            [
              ['That', 'that برای چیز دور است.'],
              ['These', 'these جمع است.'],
            ],
            'این پالتوی من است.',
          ),
          g(
            'g2',
            '___ shoes are very nice. (دور)',
            'Those',
            [
              ['That', 'shoes جمع است؛ that مفرد است.'],
              ['This', 'this مفرد و نزدیک است.'],
            ],
            'آن کفش‌ها خیلی قشنگ‌اند.',
          ),
          g(
            'g3',
            'How ___ is this hat?',
            'much',
            [
              ['many', 'برای قیمت much می‌گوییم.'],
              ['more', 'قیمت را با How much می‌پرسیم.'],
            ],
            'این کلاه چند است؟',
          ),
          g(
            'g4',
            'How ___ bags do you want?',
            'many',
            [
              ['much', 'bags شمردنی است: How many.'],
              ['long', 'برای تعداد How many می‌گوییم.'],
            ],
            'چند کیف می‌خواهی؟',
          ),
          g(
            'g5',
            'How much ___ these socks?',
            'are',
            [
              ['is', 'socks جمع است: are.'],
              ['does', 'در این جمله فعل be می‌آید.'],
            ],
            'این جوراب‌ها چند است؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'market',
      'market',
      meta(
        'در مغازه‌ی لباس',
        'سفارش مشتری‌ها را آماده کن و قیمتش را بگو.',
        ['communication', 'shopping', 'clothing'],
        2,
        5,
      ),
      {
        products: [
          { id: 'tshirt', name: 'T-shirt', emoji: '👕', priceCents: 1200 },
          { id: 'socks', name: 'socks', emoji: '🧦', priceCents: 500 },
          { id: 'hat', name: 'hat', emoji: '🧢', priceCents: 1500 },
          { id: 'scarf', name: 'scarf', emoji: '🧣', priceCents: 1800 },
          { id: 'bag', name: 'bag', emoji: '👜', priceCents: 3500 },
          { id: 'shoes', name: 'shoes', emoji: '👟', priceCents: 4900 },
        ],
        orders: [
          {
            id: 'o1',
            request: 'I’d like a T-shirt and a hat, please.',
            translation: 'یک تی‌شرت و یک کلاه می‌خواهم، لطفاً.',
            items: [
              { product: 'tshirt', qty: 1 },
              { product: 'hat', qty: 1 },
            ],
          },
          {
            id: 'o2',
            request: 'Two scarves and a bag, please.',
            translation: 'دو شال‌گردن و یک کیف، لطفاً.',
            items: [
              { product: 'scarf', qty: 2 },
              { product: 'bag', qty: 1 },
            ],
          },
          {
            id: 'o3',
            request: 'I’d like three pairs of socks.',
            translation: 'سه جفت جوراب می‌خواهم.',
            items: [{ product: 'socks', qty: 3 }],
          },
          {
            id: 'o4',
            request: 'A pair of shoes and two T-shirts, please.',
            translation: 'یک جفت کفش و دو تی‌شرت، لطفاً.',
            items: [
              { product: 'shoes', qty: 1 },
              { product: 'tshirt', qty: 2 },
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های خرید', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-how-much-many'], 2, 4),
      {
        items: [
          sent('s1', 'این پیراهن چند است؟', ['How', 'much', 'is', 'this', 'shirt?']),
          sent('s2', 'این کفش‌ها چند است؟', ['How', 'much', 'are', 'these', 'shoes?'], {
            extra: ['is'],
          }),
          sent('s3', 'می‌توانم این را پرو کنم؟', ['Can', 'I', 'try', 'this', 'on?']),
          sent('s4', 'سایز من متوسط است.', ['My', 'size', 'is', 'medium.']),
          sent('s5', 'آن کت خیلی گران است.', ['That', 'coat', 'is', 'very', 'expensive.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز خرید', 'درست یا غلط؟', ['grammar', 'en-demonstratives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «These shoes are nice.» درست است.', true),
          tf('b2', 'جمله‌ی «This shoes are nice.» درست است.', false, 'shoes جمع است: These shoes.'),
          tf('b3', 'جمله‌ی «How much is it?» برای پرسیدن قیمت است.', true),
          tf(
            'b4',
            'جمله‌ی «How many is it?» برای پرسیدن قیمت است.',
            false,
            'قیمت را با How much می‌پرسیم.',
          ),
          tf('b5', '«Cheap» یعنی ارزان.', true),
          tf(
            'b6',
            'جمله‌ی «Those is my bag.» درست است.',
            false,
            'those جمع است؛ مفرد: That is my bag.',
          ),
          tf('b7', 'جمله‌ی «How many apples?» درست است.', true),
          tf('b8', 'جمله‌ی «How much apples?» درست است.', false, 'apples شمردنی است: How many.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در مغازه', 'یک جفت کفش می‌خری.', ['communication', 'shopping'], 2, 4),
      {
        scenes: [
          {
            id: 'shoes',
            title: 'کفش نو',
            emoji: '👟',
            setting: 'در مغازه‌ی کفش از فروشنده سؤال می‌کنی.',
            turns: [
              say('Assistant', 'Can I help you?', 'می‌توانم کمکتان کنم؟'),
              you(
                'Yes, please. How much are these shoes?',
                ['Yes, please. How much is these shoes?', 'shoes جمع است: How much are.'],
                ['Yes, please. How many are these shoes?', 'قیمت را با How much می‌پرسیم.'],
              ),
              say('Assistant', 'They are forty-nine euros.', 'چهل و نه یورو است.'),
              you('Can I try them on, please?', [
                'Can I try it on, please?',
                'shoes جمع است؛ ضمیر it نمی‌شود: them.',
              ]),
              say('Assistant', 'Of course. What size are you?', 'البته. چه سایزی هستید؟'),
              you('I’m size forty-two.', [
                'I’m size forty-two shoes.',
                'سایز را ساده بگو: size forty-two.',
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
      meta('چالش: لباس و خرید', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'clothing'], 3, 3),
      {
        questions: [
          qs('c1', 'expensive', 'گران', ['ارزان', 'بزرگ', 'کوچک']),
          q('c2', '___ jacket is nice. (دور)', 'That', ['Those', 'These', 'Them']),
          q('c3', 'How ___ are these socks?', 'much', ['many', 'long', 'old']),
          q('c4', 'How ___ T-shirts do you want?', 'many', ['much', 'more', 'long']),
          q('c5', 'Which is correct?', 'Those shoes are cheap.', [
            'Those shoes is cheap.',
            'That shoes are cheap.',
            'Those shoe are cheap.',
          ]),
          q('c6', 'How do you say 35 euros?', 'thirty-five euros', [
            'thirteen euros',
            'fifty-three euros',
            'thirty euros five',
          ]),
        ],
      },
    ),
  ],
};
