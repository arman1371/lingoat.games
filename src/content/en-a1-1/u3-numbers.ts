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

const U = 'en-a1-1-numbers';

const small = vocabList(U, 'عددها ۰ تا ۱۲', [
  ['zero', 'صفر', '0️⃣'],
  ['one', 'یک', '1️⃣'],
  ['two', 'دو', '2️⃣'],
  ['three', 'سه', '3️⃣'],
  ['four', 'چهار', '4️⃣'],
  ['five', 'پنج', '5️⃣'],
  ['six', 'شش', '6️⃣'],
  ['seven', 'هفت', '7️⃣'],
  ['eight', 'هشت', '8️⃣'],
  ['nine', 'نه', '9️⃣'],
  ['ten', 'ده', '🔟'],
  ['eleven', 'یازده', '➕'],
  ['twelve', 'دوازده', '🕛'],
]);

const big = vocabList(U, 'ده‌ها و سن', [
  ['twenty', 'بیست', '🎂'],
  ['thirty', 'سی', '🎈'],
  ['forty', 'چهل', '📈'],
  ['fifty', 'پنجاه', '💯'],
  ['sixty', 'شصت', '⌛'],
  ['seventy', 'هفتاد', '🔢'],
  ['eighty', 'هشتاد', '🧓'],
  ['ninety', 'نود', '🎖️'],
  ['hundred', 'صد', '💵'],
  ['How old are you?', 'چند سال داری؟', '🎂'],
  ['I’m twenty.', 'من بیست ساله‌ام.', '🙋'],
  ['phone number', 'شماره‌ی تلفن', '📞'],
  ['What’s your phone number?', 'شماره‌ی تلفنت چند است؟', '📱'],
]);

const all = [...small, ...big];

export const numbers: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 3,
    title: 'Numbers',
    subtitle: 'عددها، سن، شماره‌ی تلفن و جمع بستن اسم‌ها',
    emoji: '🔢',
    goals: ['از صفر تا صد بشمارم', 'سنم را بگویم', 'اسم‌ها را جمع ببندم'],
    grammar: ['جمع با -s و -es', 'سن با be'],
    vocabFields: ['عددها ۰ تا ۱۲', 'ده‌ها و سن'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'numbers', {
      a: { title: 'عددهای کوچک', description: 'از صفر تا دوازده.', words: small },
      b: { title: 'ده‌ها و سن', description: 'بیست تا صد، و پرسیدن سن.', words: big },
      listen: ['three', 'seven', 'eleven', 'twelve', 'fifty', 'ninety', 'twenty', 'hundred'],
      spell: [
        ['unscramble', 'four', 'عدد ۴', '4️⃣'],
        ['unscramble', 'seven', 'عدد ۷', '7️⃣'],
        ['type', 'nine', 'عدد ۹', '9️⃣'],
        ['type', 'twelve', 'عدد ۱۲', '🕛'],
        ['type', 'thirty', 'عدد ۳۰', '🎈'],
        ['type', 'hundred', 'عدد ۱۰۰', '💵'],
      ],
    }),

    activity(
      U,
      'sort-plurals',
      'sortit',
      meta(
        'جمع چطور ساخته می‌شود؟',
        'اسم‌ها را بر اساس شکل جمعشان دسته‌بندی کن.',
        ['grammar', 'en-plurals'],
        2,
        4,
      ),
      {
        instruction: 'جمع این اسم چگونه ساخته می‌شود؟',
        buckets: [
          { id: 's', label: '+ s', emoji: '➕' },
          { id: 'es', label: '+ es', emoji: '✳️' },
          { id: 'ies', label: 'y → ies', emoji: '🔄' },
          { id: 'irr', label: 'بی‌قاعده', emoji: '⚠️' },
        ],
        items: cards('c', [
          ['book', 's', 'کتاب (books)'],
          ['car', 's', 'ماشین (cars)'],
          ['bus', 'es', 'اتوبوس (buses)'],
          ['box', 'es', 'جعبه (boxes)'],
          ['watch', 'es', 'ساعت مچی (watches)'],
          ['city', 'ies', 'شهر (cities)'],
          ['baby', 'ies', 'نوزاد (babies)'],
          ['child', 'irr', 'کودک (children)'],
          ['man', 'irr', 'مرد (men)'],
          ['person', 'irr', 'شخص (people)'],
        ]),
      },
    ),

    activity(
      U,
      'gap-plurals',
      'gapfill',
      meta('یک یا چند؟', 'شکل درست اسم را انتخاب کن.', ['grammar', 'en-plurals'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I have two ___.',
            'books',
            [
              ['book', 'بعد از two باید جمع بیاید.'],
              ['bookes', 'برای book فقط s می‌گیریم.'],
            ],
            'من دو کتاب دارم.',
          ),
          g(
            'g2',
            'There are three ___ here.',
            'buses',
            [
              ['bus', 'بعد از three باید جمع بیاید.'],
              ['buss', 'بعد از s حرف es می‌گذاریم: buses.'],
            ],
            'سه اتوبوس اینجا هست.',
          ),
          g(
            'g3',
            'She has four ___.',
            'children',
            [
              ['childs', 'child بی‌قاعده است: children.'],
              ['child', 'بعد از four باید جمع بیاید.'],
            ],
            'او چهار فرزند دارد.',
          ),
          g(
            'g4',
            'I know five ___.',
            'cities',
            [
              ['citys', 'y بعد از صامت می‌شود ies: cities.'],
              ['city', 'بعد از five باید جمع بیاید.'],
            ],
            'من پنج شهر را می‌شناسم.',
          ),
          g(
            'g5',
            'Two ___ are in the room.',
            'men',
            [
              ['mans', 'man بی‌قاعده است: men.'],
              ['man', 'بعد از two باید جمع بیاید.'],
            ],
            'دو مرد در اتاق هستند.',
          ),
          g(
            'g6',
            'One ___ is on the table.',
            'box',
            [
              ['boxes', 'بعد از one اسم مفرد می‌آید.'],
              ['boxs', 'بعد از x حرف es می‌گذاریم، و این‌جا مفرد لازم است.'],
            ],
            'یک جعبه روی میز است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('سن و شماره', 'جمله‌های مربوط به سن و تلفن را بساز.', ['grammar', 'en-be'], 2, 4),
      {
        items: [
          sent('s1', 'چند سال داری؟', ['How', 'old', 'are', 'you?']),
          sent('s2', 'من بیست ساله‌ام.', ['I', 'am', 'twenty.'], { extra: ['have'] }),
          sent('s3', 'او سی ساله است.', ['She', 'is', 'thirty.'], { extra: ['has'] }),
          sent('s4', 'شماره‌ی تلفنت چند است؟', ['What’s', 'your', 'phone', 'number?']),
          sent('s5', 'من دو برادر دارم.', ['I', 'have', 'two', 'brothers.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز عدد', 'حساب کن: درست یا غلط؟', ['vocabulary', 'numbers'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'Two plus two is four.', true),
          tf('b2', 'Three plus five is nine.', false, 'سه به‌علاوه‌ی پنج می‌شود هشت (eight).'),
          tf('b3', 'Ten minus three is seven.', true),
          tf('b4', 'Twenty plus thirty is fifty.', true),
          tf('b5', 'Six plus six is eleven.', false, 'شش به‌علاوه‌ی شش می‌شود دوازده (twelve).'),
          tf('b6', 'One hundred minus ten is ninety.', true),
          tf('b7', 'Four plus four is six.', false, 'چهار به‌علاوه‌ی چهار می‌شود هشت (eight).'),
          tf('b8', 'Nine plus one is ten.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'سن و تلفن',
        'سن و شماره‌ی تلفن را بپرس و جواب بده.',
        ['communication', 'phone-address'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'age',
            title: 'چند سال داری؟',
            emoji: '🎂',
            setting: 'در یک مهمانی با یک دوست جدید صحبت می‌کنی.',
            turns: [
              say('Mina', 'How old are you?', 'چند سال داری؟'),
              you(
                'I’m twenty-five.',
                ['I have twenty-five.', 'برای سن از be استفاده می‌کنیم، نه have.'],
                ['I’m fine.', 'سؤال درباره‌ی سن بود.'],
              ),
              say(
                'Mina',
                'I’m twenty-three. What’s your phone number?',
                'من بیست‌وسه ساله‌ام. شماره‌ی تلفنت چند است؟',
              ),
              you('It’s zero-one-seven-one, four-five-six.', [
                'I’m from Iran.',
                'سؤال درباره‌ی شماره‌ی تلفن بود.',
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
      meta('چالش: عدد و جمع', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'numbers'], 3, 3),
      {
        questions: [
          qs('c1', 'seventy', 'هفتاد', ['شصت', 'هشتاد', 'نود']),
          q(
            'c2',
            'How old are you? – ___',
            'I’m thirty.',
            ['I have thirty.', 'My name is thirty.', 'I’m from thirty.'],
            'سن با be: I’m thirty.',
          ),
          q('c3', 'One child, two ___', 'children', ['childs', 'childes', 'child']),
          q('c4', 'One bus, three ___', 'buses', ['buss', 'bus', 'busses']),
          q('c5', 'Which number is “nine”?', '9', ['6', '5', '19']),
          q('c6', 'twelve + eight = ?', 'twenty', ['eighteen', 'thirty', 'ten']),
        ],
      },
    ),
  ],
};
