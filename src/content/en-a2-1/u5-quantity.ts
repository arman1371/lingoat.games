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

const U = 'en-a2-1-quantity';

const food = vocabList(U, 'خوراکی‌ها', [
  ['apple', 'سیب', '🍎'],
  ['egg', 'تخم‌مرغ', '🥚'],
  ['tomato', 'گوجه‌فرنگی', '🍅'],
  ['banana', 'موز', '🍌'],
  ['water', 'آب', '💧'],
  ['milk', 'شیر', '🥛'],
  ['rice', 'برنج', '🍚'],
  ['bread', 'نان', '🍞'],
  ['cheese', 'پنیر', '🧀'],
  ['sugar', 'شکر', '🍬'],
  ['oil', 'روغن', '🫒'],
  ['juice', 'آب‌میوه', '🧃'],
]);

const amounts = vocabList(U, 'مقدار', [
  ['some', 'مقداری', '🤏'],
  ['any', 'هیچ / مقداری (سؤال و منفی)', '❓'],
  ['much', 'زیاد (ناشمارش)', '🌊'],
  ['many', 'زیاد (قابل‌شمارش)', '🔢'],
  ['a lot of', 'خیلی زیاد', '🏔️'],
  ['a few', 'چند تا', '✌️'],
  ['a little', 'اندکی', '🔸'],
  ['too much', 'بیش از اندازه', '🚨'],
  ['bottle', 'بطری', '🍼'],
  ['packet', 'بسته', '📦'],
  ['kilo', 'کیلو', '⚖️'],
  ['slice', 'برش', '🍰'],
]);

const all = [...food, ...amounts];

export const quantity: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 5,
    title: 'How much, how many?',
    subtitle: 'خرید خوراکی و مقدارها',
    emoji: '🥣',
    goals: [
      'قابل‌شمارش و ناشمارش را تشخیص بدهم',
      'با How much و How many بپرسم',
      'با some و any درخواست و سؤال بسازم',
    ],
    grammar: ['some / any', 'much / many', 'a few / a little'],
    vocabFields: ['خوراکی‌ها', 'مقدار'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'food-drinks', {
      a: { title: 'خوراکی‌ها', description: 'غذاها و نوشیدنی‌های روزمره.', words: food },
      b: { title: 'مقدار', description: 'واژه‌های مقدار و بسته‌بندی.', words: amounts },
      listen: ['tomato', 'banana', 'cheese', 'sugar', 'juice', 'bottle', 'packet', 'slice'],
      spell: [
        ['unscramble', 'bread', 'نان', '🍞'],
        ['unscramble', 'sugar', 'شکر', '🍬'],
        ['type', 'tomato', 'گوجه‌فرنگی', '🍅'],
        ['type', 'banana', 'موز', '🍌'],
        ['type', 'cheese', 'پنیر', '🧀'],
        ['type', 'juice', 'آب‌میوه', '🧃'],
      ],
    }),

    activity(
      U,
      'gap-quantifiers',
      'gapfill',
      meta(
        'some، any، much، many',
        'واژه‌ی مقدار را انتخاب کن.',
        ['grammar', 'en-a21-quantifiers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I’d like ___ water, please.',
            'some',
            [
              ['any', 'در درخواست مؤدبانه some می‌آید.'],
              ['many', 'water ناشمارش است؛ many نمی‌گیرد.'],
            ],
            'کمی آب می‌خواهم، لطفاً.',
          ),
          g(
            'g2',
            'Is there ___ milk in the fridge?',
            'any',
            [
              ['some', 'در سؤال معمولاً any می‌آید.'],
              ['many', 'milk ناشمارش است؛ many نمی‌گیرد.'],
            ],
            'در یخچال شیر هست؟',
          ),
          g(
            'g3',
            'How ___ eggs do we need?',
            'many',
            [
              ['much', 'egg قابل‌شمارش است: How many.'],
              ['any', 'برای پرسیدن تعداد How many می‌گوییم.'],
            ],
            'چند تا تخم‌مرغ لازم داریم؟',
          ),
          g(
            'g4',
            'How ___ rice do you eat?',
            'much',
            [
              ['many', 'rice ناشمارش است: How much.'],
              ['some', 'برای پرسیدن مقدار How much می‌گوییم.'],
            ],
            'چقدر برنج می‌خوری؟',
          ),
          g(
            'g5',
            'We don’t have ___ bread.',
            'any',
            [
              ['some', 'در جمله‌ی منفی any می‌آید.'],
              ['a few', 'bread ناشمارش است؛ a few نمی‌گیرد.'],
            ],
            'نان نداریم.',
          ),
          g(
            'g6',
            'There are only ___ tomatoes left.',
            'a few',
            [
              ['a little', 'tomato قابل‌شمارش است: a few.'],
              ['much', 'much با اسم قابل‌شمارش نمی‌آید.'],
            ],
            'فقط چند تا گوجه مانده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-count',
      'sortit',
      meta(
        'شمارش‌پذیر یا ناشمارش؟',
        'اسم‌ها را دسته‌بندی کن.',
        ['grammar', 'en-a21-quantifiers'],
        2,
        3,
      ),
      {
        instruction: 'با این اسم How many می‌گوییم یا How much؟',
        buckets: [
          { id: 'many', label: 'How many', emoji: '🔢' },
          { id: 'much', label: 'How much', emoji: '🌊' },
        ],
        items: cards('c', [
          ['apple', 'many', 'سیب'],
          ['egg', 'many', 'تخم‌مرغ'],
          ['banana', 'many', 'موز'],
          ['water', 'much', 'آب'],
          ['rice', 'much', 'برنج'],
          ['sugar', 'much', 'شکر'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های مقدار', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-a21-quantifiers'], 2, 4),
      {
        items: [
          sent('s1', 'چند تا تخم‌مرغ لازم داریم؟', ['How', 'many', 'eggs', 'do', 'we', 'need?'], {
            extra: ['much'],
          }),
          sent('s2', 'چقدر آب می‌خواهی؟', ['How', 'much', 'water', 'do', 'you', 'want?']),
          sent('s3', 'کمی شیر می‌خواهم.', ['I', 'would', 'like', 'some', 'milk.']),
          sent('s4', 'در یخچال هیچ نانی نیست.', [
            'There',
            'isn’t',
            'any',
            'bread',
            'in',
            'the',
            'fridge.',
          ]),
          sent('s5', 'سیب زیادی نداریم.', ['We', 'don’t', 'have', 'many', 'apples.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مقدار', 'درست یا غلط؟', ['grammar', 'en-a21-quantifiers'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'اسم egg قابل‌شمارش است.', true),
          tf('b2', 'اسم water قابل‌شمارش است.', false, 'water ناشمارش است.'),
          tf('b3', 'جمله‌ی «How many eggs?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «How much eggs?» درست است.',
            false,
            'egg قابل‌شمارش است: How many eggs?',
          ),
          tf('b5', '«Some» معمولاً در جمله‌ی مثبت می‌آید.', true),
          tf(
            'b6',
            'جمله‌ی «I don’t have some milk.» درست است.',
            false,
            'در جمله‌ی منفی any می‌آید.',
          ),
          tf('b7', '«A few» با اسم قابل‌شمارش می‌آید.', true),
          tf('b8', 'جمله‌ی «I’d like a little water.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در بازار', 'خریدت را با مقدار درست بگو.', ['communication', 'shopping'], 2, 4),
      {
        scenes: [
          {
            id: 'market',
            title: 'در بازار میوه',
            emoji: '🛒',
            setting: 'از بازار گوجه و پنیر می‌خری.',
            turns: [
              say('Seller', 'Hello! Can I help you?', 'سلام! کمکی از من برمی‌آید؟'),
              you('Yes, I’d like some tomatoes, please.', [
                'Yes, I’d like any tomatoes, please.',
                'در درخواست مؤدبانه some می‌آید.',
              ]),
              say('Seller', 'How many do you want?', 'چند تا می‌خواهید؟'),
              you('Six, please. And is there any cheese?', [
                'Six, please. And is there some cheese?',
                'در سؤال معمولاً any می‌آید.',
              ]),
              say(
                'Seller',
                'Yes, we have a lot of cheese. How much do you want?',
                'بله، پنیر زیاد داریم. چقدر می‌خواهید؟',
              ),
              you('Two hundred grams, please.', [
                'Two hundred many, please.',
                'برای پنیر (ناشمارش) many نمی‌آید.',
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
      meta('چالش: مقدار', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'food-drinks'], 3, 3),
      {
        questions: [
          qs('c1', 'bottle', 'بطری', ['بسته', 'برش', 'کیلو']),
          q('c2', 'There isn’t ___ sugar.', 'any', ['some', 'many', 'a few']),
          q('c3', 'How ___ bananas do you want?', 'many', ['much', 'any', 'little']),
          q('c4', 'I drink ___ water every day.', 'a lot of', ['a few', 'many', 'much of']),
          q('c5', 'Which is correct?', 'We need a few eggs.', [
            'We need a few milk.',
            'We need a little eggs.',
            'We need much eggs.',
          ]),
          qs('c6', 'rice', 'برنج', ['نان', 'شکر', 'شیر']),
        ],
      },
    ),
  ],
};
