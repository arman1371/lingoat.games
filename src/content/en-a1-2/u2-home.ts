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

const U = 'en-a1-2-home';

const rooms = vocabList(U, 'اتاق‌ها و وسایل', [
  ['house', 'خانه', '🏡'],
  ['flat', 'آپارتمان', '🏢'],
  ['kitchen', 'آشپزخانه', '🍳'],
  ['bedroom', 'اتاق خواب', '🛏️'],
  ['bathroom', 'حمام', '🛁'],
  ['living room', 'اتاق نشیمن', '🛋️'],
  ['garden', 'باغچه', '🌳'],
  ['table', 'میز', '🪑'],
  ['chair', 'صندلی', '💺'],
  ['sofa', 'مبل', '🛋️'],
  ['lamp', 'چراغ', '💡'],
  ['fridge', 'یخچال', '🧊'],
]);

const places = vocabList(U, 'جا و مکان', [
  ['in', 'داخل', '📥'],
  ['on', 'روی', '⬆️'],
  ['under', 'زیر', '⬇️'],
  ['next to', 'کنار', '↔️'],
  ['between', 'بین', '🔀'],
  ['behind', 'پشت', '🔙'],
  ['in front of', 'جلوی', '🔜'],
  ['near', 'نزدیک', '📍'],
  ['bed', 'تخت', '🛏️'],
  ['window', 'پنجره', '🪟'],
  ['door', 'در', '🚪'],
  ['floor', 'کف / طبقه', '🪵'],
]);

const all = [...rooms, ...places];

export const home: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 2,
    title: 'At home',
    subtitle: 'خانه، اتاق‌ها و حرف‌های اضافه‌ی مکان',
    emoji: '🏡',
    goals: ['خانه‌ام را توصیف کنم', 'بگویم چیزی کجاست', 'با there is / there are اتاق را شرح بدهم'],
    grammar: ['in, on, under, next to', 'there is / there are'],
    vocabFields: ['اتاق‌ها و وسایل', 'جا و مکان'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'housing', {
      a: { title: 'اتاق‌ها و وسایل', description: 'خانه و وسایل آن.', words: rooms },
      b: { title: 'جا و مکان', description: 'حرف‌های اضافه‌ی مکان.', words: places },
      listen: ['kitchen', 'bedroom', 'garden', 'sofa', 'under', 'between', 'behind', 'window'],
      spell: [
        ['unscramble', 'garden', 'باغچه', '🌳'],
        ['unscramble', 'kitchen', 'آشپزخانه', '🍳'],
        ['type', 'table', 'میز', '🪑'],
        ['type', 'lamp', 'چراغ', '💡'],
        ['type', 'under', 'زیر', '⬇️'],
        ['type', 'door', 'در', '🚪'],
      ],
    }),

    activity(
      U,
      'sort-rooms',
      'sortit',
      meta('کدام اتاق؟', 'هر کار یا وسیله را به اتاقش ببر.', ['vocabulary', 'housing'], 1, 3),
      {
        instruction: 'این را معمولاً در کدام اتاق پیدا می‌کنی؟',
        buckets: [
          { id: 'kitchen', label: 'آشپزخانه', emoji: '🍳' },
          { id: 'bedroom', label: 'اتاق خواب', emoji: '🛏️' },
          { id: 'bathroom', label: 'حمام', emoji: '🛁' },
        ],
        items: cards('c', [
          ['the fridge', 'kitchen', 'یخچال'],
          ['the cooker', 'kitchen', 'اجاق'],
          ['the bed', 'bedroom', 'تخت'],
          ['the wardrobe', 'bedroom', 'کمد لباس'],
          ['the shower', 'bathroom', 'دوش'],
          ['the toothbrush', 'bathroom', 'مسواک'],
        ]),
      },
    ),

    activity(
      U,
      'gap-prepositions',
      'gapfill',
      meta('کجاست؟', 'حرف اضافه‌ی درست را انتخاب کن.', ['grammar', 'en-place-prepositions'], 2, 4),
      {
        items: [
          g(
            'g1',
            'The book is ___ the table.',
            'on',
            [
              ['in', 'کتاب روی سطح است، نه داخل میز.'],
              ['at', 'برای مکان روی سطح on می‌گذاریم.'],
            ],
            'کتاب روی میز است.',
          ),
          g(
            'g2',
            'The milk is ___ the fridge.',
            'in',
            [
              ['on', 'شیر داخل یخچال است.'],
              ['under', 'under یعنی زیر.'],
            ],
            'شیر در یخچال است.',
          ),
          g(
            'g3',
            'The cat is ___ the chair. I can’t see it.',
            'under',
            [
              ['on', 'گربه دیده نمی‌شود، پس زیر صندلی است.'],
              ['next to', 'next to یعنی کنار.'],
            ],
            'گربه زیر صندلی است.',
          ),
          g(
            'g4',
            'The lamp is ___ the bed and the window.',
            'between',
            [
              ['under', 'under یعنی زیر.'],
              ['in', 'between برای «بین دو چیز» است.'],
            ],
            'چراغ بین تخت و پنجره است.',
          ),
          g(
            'g5',
            'There ___ two chairs in the kitchen.',
            'are',
            [
              ['is', 'chairs جمع است، پس are.'],
              ['be', 'after there باید is یا are بیاید.'],
            ],
            'در آشپزخانه دو صندلی هست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های مکان',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-place-prepositions'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'چراغ کنار تخت است.', ['The', 'lamp', 'is', 'next', 'to', 'the', 'bed.']),
          sent('s2', 'در اتاق نشیمن یک مبل هست.', [
            'There',
            'is',
            'a',
            'sofa',
            'in',
            'the',
            'living',
            'room.',
          ]),
          sent('s3', 'کلیدها روی میز نیستند.', ['The', 'keys', 'aren’t', 'on', 'the', 'table.']),
          sent('s4', 'باغچه پشت خانه است.', ['The', 'garden', 'is', 'behind', 'the', 'house.']),
          sent(
            's5',
            'آیا در حمام یک پنجره هست؟',
            ['Is', 'there', 'a', 'window', 'in', 'the', 'bathroom?'],
            { extra: ['are'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز خانه', 'درست یا غلط؟', ['grammar', 'en-place-prepositions'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «The book is on the table.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «The book is in the table.» برای کتابِ روی میز درست است.',
            false,
            'کتاب روی سطح است: on.',
          ),
          tf('b3', '«Under» یعنی زیر.', true),
          tf(
            'b4',
            'جمله‌ی «There is two chairs.» درست است.',
            false,
            'برای جمع: There are two chairs.',
          ),
          tf('b5', 'جمله‌ی «There are three rooms.» درست است.', true),
          tf('b6', '«Behind» یعنی جلوی.', false, 'behind یعنی پشت؛ جلوی = in front of.'),
          tf('b7', 'جمله‌ی «Is there a bank near here?» درست است.', true),
          tf(
            'b8',
            '«Between» برای بیش از ده چیز استفاده می‌شود.',
            false,
            'between معمولاً برای دو چیز است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('دیدن خانه', 'خانه‌ی تازه را بررسی می‌کنی.', ['communication', 'housing'], 2, 4),
      {
        scenes: [
          {
            id: 'flat',
            title: 'آپارتمان تازه',
            emoji: '🏢',
            setting: 'با صاحب‌خانه آپارتمان را می‌بینی.',
            turns: [
              say(
                'Owner',
                'This is the living room. There is a big window.',
                'این اتاق نشیمن است. یک پنجره‌ی بزرگ دارد.',
              ),
              you(
                'Nice! Is there a sofa?',
                ['Nice! There is a sofa?', 'سؤال با Is there ساخته می‌شود.'],
                ['Nice! Are there a sofa?', 'sofa مفرد است: Is there.'],
              ),
              say(
                'Owner',
                'Yes, there is. The sofa is next to the window.',
                'بله، هست. مبل کنار پنجره است.',
              ),
              you('And where is the kitchen?', ['And where is the kitchens?', 'kitchen مفرد است.']),
              say(
                'Owner',
                'The kitchen is behind the living room.',
                'آشپزخانه پشت اتاق نشیمن است.',
              ),
              you('Great. Is there a fridge in it?', [
                'Great. Is there fridge in it?',
                'پیش از اسم مفرد a لازم است.',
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
      meta('چالش: خانه', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'housing'], 3, 3),
      {
        questions: [
          qs('c1', 'bathroom', 'حمام', ['آشپزخانه', 'باغچه', 'اتاق خواب']),
          q('c2', 'The cat is ___ the sofa. (on top)', 'on', ['under', 'between', 'behind']),
          q('c3', 'There ___ a fridge in the kitchen.', 'is', ['are', 'be', 'do']),
          q('c4', 'There ___ three chairs.', 'are', ['is', 'be', 'does']),
          q('c5', 'Which is correct?', 'The lamp is next to the bed.', [
            'The lamp is next the bed.',
            'The lamp next to is the bed.',
            'The lamp are next to the bed.',
          ]),
          q('c6', 'در انگلیسی «جلوی» چه می‌شود؟', 'in front of', ['behind', 'under', 'between']),
        ],
      },
    ),
  ],
};
