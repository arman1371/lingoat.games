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

const U = 'en-a1-1-time';

const days = vocabList(U, 'روزهای هفته', [
  ['Monday', 'دوشنبه', '1️⃣'],
  ['Tuesday', 'سه‌شنبه', '2️⃣'],
  ['Wednesday', 'چهارشنبه', '3️⃣'],
  ['Thursday', 'پنجشنبه', '4️⃣'],
  ['Friday', 'جمعه', '5️⃣'],
  ['Saturday', 'شنبه', '6️⃣'],
  ['Sunday', 'یکشنبه', '7️⃣'],
  ['today', 'امروز', '📍'],
  ['tomorrow', 'فردا', '⏭️'],
  ['yesterday', 'دیروز', '⏮️'],
  ['week', 'هفته', '🗓️'],
  ['weekend', 'آخر هفته', '🛌'],
]);

const clock = vocabList(U, 'ساعت و بخش‌های روز', [
  ['What time is it?', 'ساعت چند است؟', '🕒'],
  ['o’clock', 'ساعت … تمام', '🕰️'],
  ['half past', 'و نیم', '🌗'],
  ['quarter past', 'و ربع', '🕐'],
  ['quarter to', 'به ربع (ربع به …)', '🕜'],
  ['noon', 'ظهر', '🌞'],
  ['midnight', 'نیمه‌شب', '🌌'],
  ['morning', 'صبح', '🌅'],
  ['afternoon', 'بعدازظهر', '🌤️'],
  ['evening', 'عصر', '🌆'],
  ['early', 'زود', '⏰'],
  ['late', 'دیر', '🐢'],
]);

const all = [...days, ...clock];

export const time: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 8,
    title: 'Days and time',
    subtitle: 'روزهای هفته، ساعت گفتن و حرف‌های اضافه‌ی زمان',
    emoji: '🕒',
    goals: [
      'روزهای هفته را بگویم',
      'ساعت را بخوانم و بگویم',
      'از at / on / in برای زمان استفاده کنم',
    ],
    grammar: ['at, on, in'],
    vocabFields: ['روزهای هفته', 'ساعت و بخش‌های روز'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'weekdays', {
      a: {
        title: 'روزهای هفته',
        description: 'دوشنبه تا یکشنبه و امروز، فردا، دیروز.',
        words: days,
      },
      b: { title: 'ساعت و بخش‌های روز', description: 'ساعت گفتن و صبح، عصر، شب.', words: clock },
      listen: ['Monday', 'Friday', 'Sunday', 'tomorrow', 'noon', 'morning', 'evening', 'late'],
      spell: [
        ['unscramble', 'Monday', 'دوشنبه', '1️⃣'],
        ['unscramble', 'Friday', 'جمعه', '5️⃣'],
        ['type', 'Sunday', 'یکشنبه', '7️⃣'],
        ['type', 'today', 'امروز', '📍'],
        ['type', 'morning', 'صبح', '🌅'],
        ['type', 'weekend', 'آخر هفته', '🛌'],
      ],
    }),

    activity(
      U,
      'sort-at-on-in',
      'sortit',
      meta(
        'at، on یا in؟',
        'پیش از هر زمان کدام حرف اضافه می‌آید؟',
        ['grammar', 'en-time-prepositions'],
        2,
        4,
      ),
      {
        instruction: 'کدام حرف اضافه؟',
        buckets: [
          { id: 'at', label: 'at', emoji: '🕒' },
          { id: 'on', label: 'on', emoji: '📅' },
          { id: 'in', label: 'in', emoji: '🗓️' },
        ],
        items: cards('c', [
          ['7:30', 'at', 'ساعت هفت و نیم'],
          ['noon', 'at', 'ظهر'],
          ['night', 'at', 'شب'],
          ['Monday', 'on', 'دوشنبه'],
          ['Friday', 'on', 'جمعه'],
          ['5 May', 'on', 'پنجم ماه مه'],
          ['July', 'in', 'ژوئیه'],
          ['winter', 'in', 'زمستان'],
          ['2025', 'in', 'سال ۲۰۲۵'],
          ['the morning', 'in', 'صبح'],
        ]),
      },
    ),

    activity(
      U,
      'gap-prepositions',
      'gapfill',
      meta(
        'حرف اضافه‌ی زمان',
        'at، on یا in را انتخاب کن.',
        ['grammar', 'en-time-prepositions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The lesson is ___ 9 o’clock.',
            'at',
            [
              ['on', 'برای ساعت at می‌گذاریم.'],
              ['in', 'برای ساعت at می‌گذاریم.'],
            ],
            'درس ساعت ۹ است.',
          ),
          g(
            'g2',
            'We have English ___ Monday.',
            'on',
            [
              ['at', 'برای روز on می‌گذاریم.'],
              ['in', 'برای روز on می‌گذاریم.'],
            ],
            'ما دوشنبه انگلیسی داریم.',
          ),
          g(
            'g3',
            'My birthday is ___ July.',
            'in',
            [
              ['on', 'برای ماه in می‌گذاریم.'],
              ['at', 'برای ماه in می‌گذاریم.'],
            ],
            'تولد من در ژوئیه است.',
          ),
          g(
            'g4',
            'I read ___ the evening.',
            'in',
            [
              ['at', 'برای بخش‌های روز in می‌گذاریم.'],
              ['on', 'برای بخش‌های روز in می‌گذاریم.'],
            ],
            'من عصر کتاب می‌خوانم.',
          ),
          g(
            'g5',
            'I sleep ___ night.',
            'at',
            [
              ['in', 'at night یک عبارت ثابت است.'],
              ['on', 'at night یک عبارت ثابت است.'],
            ],
            'من شب می‌خوابم.',
          ),
          g(
            'g6',
            'The shop is closed ___ Sunday.',
            'on',
            [
              ['at', 'برای روز on می‌گذاریم.'],
              ['in', 'برای روز on می‌گذاریم.'],
            ],
            'مغازه یکشنبه تعطیل است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'clock-read',
      'clock',
      meta('ساعت را بخوان', 'ساعت را ببین و بگو چند است.', ['vocabulary', 'time-clock'], 2, 4),
      {
        rounds: [
          { id: 'r1', time: '9:00', mode: 'read', style: 'informal' },
          { id: 'r2', time: '2:30', mode: 'read', style: 'informal' },
          { id: 'r3', time: '4:15', mode: 'read', style: 'informal' },
          { id: 'r4', time: '6:45', mode: 'read', style: 'informal' },
          { id: 's1', time: '3:00', mode: 'set', style: 'informal' },
          { id: 's2', time: '8:30', mode: 'set', style: 'informal' },
          { id: 'r5', time: '10:10', mode: 'read', style: 'formal' },
          { id: 's3', time: '5:20', mode: 'set', style: 'formal' },
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('روز و ساعت', 'جمله‌های زمان را بساز.', ['grammar', 'en-time-prepositions'], 2, 4),
      {
        items: [
          sent('s1', 'ساعت چند است؟', ['What', 'time', 'is', 'it?']),
          sent('s2', 'ساعت هفت و نیم است.', ['It', 'is', 'half', 'past', 'seven.']),
          sent('s3', 'درس دوشنبه است.', ['The', 'lesson', 'is', 'on', 'Monday.'], {
            extra: ['at'],
          }),
          sent('s4', 'من ساعت هشت بیدار می‌شوم.', ['I', 'get', 'up', 'at', 'eight.']),
          sent('s5', 'فردا می‌بینمت.', ['See', 'you', 'tomorrow.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زمان', 'درست یا غلط؟', ['grammar', 'en-time-prepositions'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «The lesson is on Monday.» درست است.', true),
          tf('b2', 'جمله‌ی «The lesson is in Monday.» درست است.', false, 'برای روز on می‌گذاریم.'),
          tf('b3', 'جمله‌ی «I get up at seven.» درست است.', true),
          tf('b4', 'جمله‌ی «I get up in seven.» درست است.', false, 'برای ساعت at می‌گذاریم.'),
          tf('b5', '«Tomorrow» یعنی فردا.', true),
          tf('b6', '«Yesterday» یعنی فردا.', false, 'yesterday یعنی دیروز.'),
          tf('b7', 'جمله‌ی «My birthday is in June.» درست است.', true),
          tf('b8', 'جمله‌ی «It is half past two» یعنی ساعت دو و نیم.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('قرار ملاقات', 'درباره‌ی روز و ساعت قرار بگذار.', ['communication', 'weekdays'], 2, 4),
      {
        scenes: [
          {
            id: 'plan',
            title: 'قرار با دوست',
            emoji: '📅',
            setting: 'می‌خواهی با یک دوست قرار بگذاری.',
            turns: [
              say('Tom', 'Are you free on Saturday?', 'شنبه آزادی؟'),
              you(
                'Yes, I am. What time?',
                ['Yes, I’m in Saturday.', 'جمله‌ی «Yes, I am» کافی است.'],
                ['No, thanks.', 'اگر آزاد نباشی می‌گویی No، ولی سؤال بعدی پرسیده نمی‌شد.'],
              ),
              say('Tom', 'At half past ten in the morning.', 'ساعت ده و نیم صبح.'),
              you('Great! See you on Saturday.', [
                'Great! See you in Saturday.',
                'برای روز on می‌گذاریم.',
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
      meta('چالش: روز و ساعت', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'weekdays'], 3, 3),
      {
        questions: [
          qs('c1', 'Wednesday', 'چهارشنبه', ['دوشنبه', 'پنجشنبه', 'جمعه']),
          q('c2', 'I have a class ___ Tuesday.', 'on', ['at', 'in', 'to']),
          q('c3', 'We have lunch ___ noon.', 'at', ['on', 'in', 'to']),
          q('c4', 'It is cold ___ winter.', 'in', ['on', 'at', 'to']),
          q('c5', 'The day after today is …', 'tomorrow', ['yesterday', 'morning', 'weekend']),
          q('c6', '4:15 is …', 'quarter past four', [
            'quarter to four',
            'half past four',
            'four o’clock',
          ]),
        ],
      },
    ),
  ],
};
