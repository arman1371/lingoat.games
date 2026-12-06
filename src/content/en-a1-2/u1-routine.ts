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

const U = 'en-a1-2-routine';

const doings = vocabList(U, 'کارهای روزانه', [
  ['get up', 'از خواب بلند شدن', '⏰'],
  ['take a shower', 'دوش گرفتن', '🚿'],
  ['brush my teeth', 'مسواک زدن', '🪥'],
  ['have breakfast', 'صبحانه خوردن', '🥣'],
  ['go to work', 'سر کار رفتن', '🚌'],
  ['start work', 'کار را شروع کردن', '💼'],
  ['have lunch', 'ناهار خوردن', '🍽️'],
  ['finish work', 'کار را تمام کردن', '🏁'],
  ['go home', 'به خانه رفتن', '🏠'],
  ['cook dinner', 'شام پختن', '🍳'],
  ['watch TV', 'تلویزیون تماشا کردن', '📺'],
  ['go to bed', 'به رختخواب رفتن', '🛏️'],
]);

const times = vocabList(U, 'بخش‌های روز و وضعیت', [
  ['morning', 'صبح', '🌅'],
  ['afternoon', 'بعدازظهر', '☀️'],
  ['evening', 'عصر / شب', '🌇'],
  ['night', 'شب', '🌙'],
  ['breakfast', 'صبحانه', '🥐'],
  ['lunch', 'ناهار', '🥪'],
  ['dinner', 'شام', '🍝'],
  ['early', 'زود', '🐓'],
  ['late', 'دیر', '🐢'],
  ['busy', 'گرفتار', '📞'],
  ['tired', 'خسته', '😴'],
  ['hardly ever', 'تقریباً هرگز', '🔻'],
]);

const all = [...doings, ...times];

export const routine: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 1,
    title: 'Daily routine',
    subtitle: 'برنامه‌ی روز، do / does و قیدهای تکرار',
    emoji: '⏰',
    goals: [
      'برنامه‌ی روزانه‌ام را تعریف کنم',
      'با do / does سؤال و منفی بسازم',
      'بگویم چند وقت یک بار کاری را انجام می‌دهم',
    ],
    grammar: ['do / does', 'قیدهای تکرار', 'ساعت'],
    vocabFields: ['کارهای روزانه', 'بخش‌های روز و وضعیت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'daily-routine', {
      a: { title: 'کارهای روزانه', description: 'از بیدار شدن تا خواب.', words: doings },
      b: { title: 'بخش‌های روز', description: 'صبح، عصر، وعده‌ها و حال.', words: times },
      listen: [
        'get up',
        'take a shower',
        'go to bed',
        'morning',
        'night',
        'early',
        'busy',
        'tired',
      ],
      spell: [
        ['unscramble', 'morning', 'صبح', '🌅'],
        ['unscramble', 'dinner', 'شام', '🍝'],
        ['type', 'early', 'زود', '🐓'],
        ['type', 'late', 'دیر', '🐢'],
        ['type', 'lunch', 'ناهار', '🥪'],
        ['type', 'tired', 'خسته', '😴'],
      ],
    }),

    activity(
      U,
      'sort-frequency',
      'sortit',
      meta('زیاد یا کم؟', 'قید تکرار را دسته‌بندی کن.', ['grammar', 'en-frequency-adverbs'], 1, 3),
      {
        instruction: 'این قید یعنی کاری را زیاد انجام می‌دهی یا کم؟',
        buckets: [
          { id: 'high', label: 'زیاد', emoji: '📈' },
          { id: 'low', label: 'کم', emoji: '📉' },
        ],
        items: cards('c', [
          ['always', 'high', 'همیشه'],
          ['usually', 'high', 'معمولاً'],
          ['often', 'high', 'اغلب'],
          ['every day', 'high', 'هر روز'],
          ['sometimes', 'low', 'گاهی'],
          ['hardly ever', 'low', 'تقریباً هرگز'],
          ['never', 'low', 'هرگز'],
        ]),
      },
    ),

    activity(
      U,
      'gap-do-does',
      'gapfill',
      meta('do یا does؟', 'منفی و سؤال حال ساده را کامل کن.', ['grammar', 'en-do-does'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ you get up early?',
            'Do',
            [
              ['Does', 'با you از do استفاده می‌کنیم.'],
              ['Are', 'get up فعل اصلی است؛ با do سؤال می‌شود.'],
            ],
            'زود بیدار می‌شوی؟',
          ),
          g(
            'g2',
            'She ___ work at eight.',
            'doesn’t start',
            [
              ['don’t start', 'با she باید doesn’t بگذاری.'],
              ['doesn’t starts', 'بعد از doesn’t فعل s نمی‌گیرد.'],
            ],
            'او ساعت هشت کار را شروع نمی‌کند.',
          ),
          g(
            'g3',
            '___ he cook dinner?',
            'Does',
            [
              ['Do', 'با he از does استفاده می‌کنیم.'],
              ['Is', 'cook فعل اصلی است؛ با does سؤال می‌شود.'],
            ],
            'او شام می‌پزد؟',
          ),
          g(
            'g4',
            'We ___ watch TV in the morning.',
            'don’t',
            [
              ['doesn’t', 'با we باید don’t بگذاری.'],
              ['aren’t', 'watch فعل اصلی است؛ منفی‌اش با don’t ساخته می‌شود.'],
            ],
            'ما صبح‌ها تلویزیون نمی‌بینیم.',
          ),
          g(
            'g5',
            'What time ___ the lesson start?',
            'does',
            [
              ['do', 'lesson مفرد است، پس does.'],
              ['is', 'start فعل اصلی است؛ سؤال با does ساخته می‌شود.'],
            ],
            'درس ساعت چند شروع می‌شود؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'clock-routine',
      'clock',
      meta('ساعت برنامه‌ی روز', 'ساعت را بخوان و تنظیم کن.', ['vocabulary', 'time-clock'], 2, 4),
      {
        rounds: [
          { id: 'r1', time: '7:00', mode: 'read', style: 'informal' },
          { id: 'r2', time: '8:30', mode: 'read', style: 'informal' },
          { id: 'r3', time: '12:15', mode: 'read', style: 'informal' },
          { id: 'r4', time: '5:45', mode: 'read', style: 'informal' },
          { id: 's1', time: '6:30', mode: 'set', style: 'informal' },
          { id: 's2', time: '9:00', mode: 'set', style: 'informal' },
          { id: 'r5', time: '10:20', mode: 'read', style: 'formal' },
          { id: 's3', time: '11:40', mode: 'set', style: 'formal' },
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های روزمره',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-frequency-adverbs'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'من همیشه صبحانه می‌خورم.', ['I', 'always', 'have', 'breakfast.']),
          sent('s2', 'او هرگز دیر نمی‌کند.', ['She', 'is', 'never', 'late.']),
          sent('s3', 'تو ساعت چند بیدار می‌شوی؟', ['What', 'time', 'do', 'you', 'get', 'up?']),
          sent(
            's4',
            'او شب‌ها تلویزیون تماشا نمی‌کند.',
            ['He', 'doesn’t', 'watch', 'TV', 'at', 'night.'],
            {
              extra: ['don’t'],
            },
          ),
          sent('s5', 'ما گاهی ناهار را بیرون می‌خوریم.', [
            'We',
            'sometimes',
            'eat',
            'lunch',
            'out.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز برنامه‌ی روز', 'درست یا غلط؟', ['grammar', 'en-do-does'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «Does she work here?» درست است.', true),
          tf('b2', 'جمله‌ی «Do she work here?» درست است.', false, 'با she باید does بگذاری.'),
          tf('b3', 'جمله‌ی «I always drink tea.» درست است.', true),
          tf('b4', 'جمله‌ی «I drink always tea.» درست است.', false, 'قید تکرار پیش از فعل می‌آید.'),
          tf('b5', 'جمله‌ی «He is never late.» درست است.', true),
          tf('b6', 'جمله‌ی «He never is late.» درست است.', false, 'بعد از be می‌آید: is never.'),
          tf(
            'b7',
            'جمله‌ی «She doesn’t likes coffee.» درست است.',
            false,
            'بعد از doesn’t فعل ساده است.',
          ),
          tf('b8', '«Dinner» یعنی شام.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'یک روز معمولی',
        'درباره‌ی برنامه‌ی روزت حرف بزن.',
        ['communication', 'daily-routine'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'day',
            title: 'روز تو چطور است؟',
            emoji: '⏰',
            setting: 'همکارت می‌پرسد روزهایت چطور می‌گذرد.',
            turns: [
              say('Tom', 'What time do you get up?', 'ساعت چند بیدار می‌شوی؟'),
              you(
                'I usually get up at seven.',
                ['I get usually up at seven.', 'قید پیش از فعل اصلی می‌آید: usually get up.'],
                ['I gets up at seven.', 'با I فعل s نمی‌گیرد.'],
              ),
              say('Tom', 'Do you have breakfast at home?', 'صبحانه را در خانه می‌خوری؟'),
              you('Yes, I do. I always have breakfast at home.', [
                'Yes, I have.',
                'پاسخ کوتاه با do ساخته می‌شود: Yes, I do.',
              ]),
              say('Tom', 'Does your wife work too?', 'همسرت هم کار می‌کند؟'),
              you('No, she doesn’t. She is at home.', [
                'No, she don’t.',
                'با she باید doesn’t بگذاری.',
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
        'چالش: برنامه‌ی روز',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'daily-routine'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'brush my teeth', 'مسواک زدن', [
            'دوش گرفتن',
            'صبحانه خوردن',
            'از خواب بلند شدن',
          ]),
          q('c2', '___ they work on Sunday?', 'Do', ['Does', 'Are', 'Is']),
          q('c3', 'He ___ play tennis on Monday.', 'doesn’t', ['don’t', 'isn’t', 'not']),
          q('c4', 'Which sentence is correct? (be)', 'She is always happy.', [
            'She always is happy.',
            'She is happy always.',
            'She always are happy.',
          ]),
          q('c5', 'Which sentence is correct? (never)', 'We never eat late.', [
            'We don’t never eat late.',
            'We eat never late.',
            'We never eats late.',
          ]),
          q('c6', 'It is 6:45. What is the time?', 'quarter to seven', [
            'quarter past six',
            'half past six',
            'quarter to six',
          ]),
        ],
      },
    ),
  ],
};
