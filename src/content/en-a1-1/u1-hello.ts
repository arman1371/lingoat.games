import { vocabList } from '../builders';
import {
  activity,
  byDe,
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

const U = 'en-a1-1-hello';

const greet = vocabList(U, 'سلام و خداحافظی', [
  ['Hello', 'سلام', '👋'],
  ['Hi', 'سلام (دوستانه)', '🙋'],
  ['Good morning', 'صبح بخیر', '🌅'],
  ['Good afternoon', 'ظهر / بعدازظهر بخیر', '☀️'],
  ['Good evening', 'عصر بخیر', '🌆'],
  ['Good night', 'شب بخیر', '🌙'],
  ['Goodbye', 'خداحافظ', '🤝'],
  ['Bye', 'خداحافظ (دوستانه)', '🚪'],
  ['See you later', 'بعداً می‌بینمت', '🕓'],
  ['See you tomorrow', 'فردا می‌بینمت', '📆'],
  ['How are you?', 'حالت چطور است؟', '💬'],
  ['I’m fine, thanks.', 'خوبم، ممنون.', '😊'],
]);

const polite = vocabList(U, 'کلمه‌های مؤدبانه', [
  ['Please', 'لطفاً', '🙏'],
  ['Thank you', 'متشکرم', '🎁'],
  ['Thanks', 'مرسی', '👍'],
  ['You’re welcome', 'خواهش می‌کنم', '😌'],
  ['Sorry', 'متأسفم', '😬'],
  ['Excuse me', 'ببخشید (برای جلب توجه)', '🙇'],
  ['Yes', 'بله', '✅'],
  ['No', 'نه', '❌'],
  ['Great', 'عالی', '🤩'],
  ['Not bad', 'بد نیست', '🙂'],
  ['So-so', 'معمولی', '😐'],
  ['And you?', 'تو چطور؟', '👉'],
  ['Nice to meet you', 'از آشنایی خوشحالم', '🤝'],
]);

const all = [...greet, ...polite];
const hellos = byDe(all, 'Hello', 'Hi', 'Good morning', 'Good afternoon', 'Good evening');
const byes = byDe(all, 'Goodbye', 'Bye', 'See you later', 'See you tomorrow', 'Good night');

export const hello: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 1,
    title: 'Hello!',
    subtitle: 'سلام و خداحافظی، احوال‌پرسی و کلمه‌های مؤدبانه',
    emoji: '👋',
    goals: [
      'سلام و خداحافظی کنم',
      'احوال‌پرسی کنم و جواب بدهم',
      'با am / is / are جمله‌ی ساده بسازم',
    ],
    grammar: ['am, is, are', 'سؤال با How'],
    vocabFields: ['سلام و خداحافظی', 'کلمه‌های مؤدبانه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'greetings', {
      a: {
        title: 'کارت‌های سلام',
        description: 'سلام و خداحافظی‌های مهم را یاد بگیر.',
        words: greet,
      },
      b: {
        title: 'کلمه‌های مؤدبانه',
        description: 'تشکر، عذرخواهی و پاسخ‌های کوتاه.',
        words: polite,
      },
      listen: ['Hello', 'Good morning', 'Goodbye', 'Thanks', 'Sorry', 'Great', 'Please', 'Bye'],
      spell: [
        ['unscramble', 'Hello', 'سلام', '👋'],
        ['unscramble', 'Thanks', 'مرسی', '👍'],
        ['type', 'Goodbye', 'خداحافظ (رسمی)', '🤝'],
        ['type', 'Please', 'لطفاً', '🙏'],
        ['type', 'Sorry', 'متأسفم', '😬'],
        ['type', 'Great', 'عالی', '🤩'],
      ],
    }),

    activity(
      U,
      'sort-hello-bye',
      'sortit',
      meta(
        'سلام یا خداحافظی؟',
        'عبارت‌ها را بر اساس موقعیت دسته‌بندی کن.',
        ['vocabulary', 'greetings'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت را موقع رسیدن می‌گویی یا موقع رفتن؟',
        buckets: [
          { id: 'hello', label: 'سلام', emoji: '👋' },
          { id: 'bye', label: 'خداحافظی', emoji: '🚪' },
        ],
        items: cards('c', [
          ...hellos.filter((v) => v.de !== 'Hi').map((v) => [v.de, 'hello', v.en] as const),
          ...byes.map((v) => [v.de, 'bye', v.en] as const),
        ]),
      },
    ),

    activity(
      U,
      'gap-be',
      'gapfill',
      meta('am، is یا are؟', 'جای خالی را با شکل درست فعل be پر کن.', ['grammar', 'en-be'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ fine, thanks.',
            'am',
            [
              ['is', 'با I باید am بگذاری.'],
              ['are', 'با I باید am بگذاری.'],
            ],
            'من خوبم، ممنون.',
          ),
          g(
            'g2',
            'How ___ you?',
            'are',
            [
              ['is', 'با you همیشه are می‌آید.'],
              ['am', 'am فقط با I است.'],
            ],
            'حالت چطور است؟',
          ),
          g(
            'g3',
            'She ___ my friend.',
            'is',
            [
              ['are', 'با she و he و it فعل is می‌آید.'],
              ['am', 'am فقط با I است.'],
            ],
            'او دوست من است.',
          ),
          g(
            'g4',
            'We ___ happy.',
            'are',
            [
              ['is', 'با we فعل are می‌آید.'],
              ['am', 'am فقط با I است.'],
            ],
            'ما خوشحالیم.',
          ),
          g(
            'g5',
            'Mr Khan ___ a teacher.',
            'is',
            [
              ['are', 'Mr Khan یک نفر است، پس is.'],
              ['am', 'am فقط با I است.'],
            ],
            'آقای خان معلم است.',
          ),
          g(
            'g6',
            'They ___ students.',
            'are',
            [
              ['is', 'they یعنی چند نفر، پس are.'],
              ['am', 'am فقط با I است.'],
            ],
            'آن‌ها دانشجو هستند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله بساز', 'کلمه‌ها را به ترتیب درست بچین.', ['grammar', 'en-questions'], 2, 4),
      {
        items: [
          sent('s1', 'حالت چطور است؟', ['How', 'are', 'you?']),
          sent('s2', 'خوبم، ممنون.', ['I’m', 'fine,', 'thanks.'], { extra: ['bad'] }),
          sent('s3', 'صبح بخیر!', ['Good', 'morning!']),
          sent('s4', 'تو چطور؟', ['And', 'you?']),
          sent('s5', 'از آشنایی خوشحالم.', ['Nice', 'to', 'meet', 'you.']),
          sent('s6', 'فردا می‌بینمت.', ['See', 'you', 'tomorrow.'], { extra: ['later'] }),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سلام', 'درست یا غلط؟ با ساعت مسابقه بده.', ['vocabulary', 'greetings'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', '«Hello» یعنی سلام.', true),
          tf(
            'b2',
            '«Good night» را موقع ملاقات صبح می‌گویند.',
            false,
            'Good night موقع رفتن به رختخواب است.',
          ),
          tf('b3', '«Goodbye» یعنی خداحافظ.', true),
          tf('b4', 'جمله‌ی «I are fine.» درست است.', false, 'با I باید am بگذاری: I am fine.'),
          tf('b5', '«Thanks» یعنی مرسی.', true),
          tf('b6', 'جمله‌ی «She is my friend.» درست است.', true),
          tf('b7', '«Please» یعنی خداحافظ.', false, 'please یعنی لطفاً.'),
          tf('b8', 'جمله‌ی «How is you?» درست است.', false, 'با you باید are بگذاری: How are you?'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'سلام کن!',
        'دو گفت‌وگوی کوتاه: با دوست و با معلم.',
        ['communication', 'greetings'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'friend',
            title: 'ملاقات با یک دوست',
            emoji: '🧑‍🤝‍🧑',
            setting: 'در خیابان دوستت لیلی را می‌بینی.',
            turns: [
              say('Leila', 'Hi!', 'سلام!'),
              you(
                'Hi, Leila!',
                ['Goodbye!', 'تازه رسیده‌ای؛ خداحافظی لازم نیست.'],
                ['Good night!', 'الان روز است.'],
              ),
              say('Leila', 'How are you?', 'حالت چطور است؟'),
              you(
                'I’m fine, thanks. And you?',
                ['You’re welcome.', 'این جواب «thank you» است، نه «How are you?».'],
                ['I am agree.', 'agree خودش فعل است؛ be نمی‌خواهد.'],
              ),
              say('Leila', 'Great! See you later.', 'عالی! بعداً می‌بینمت.'),
              you('Bye!', ['Hello!', 'الان وقت خداحافظی است.']),
            ],
          },
          {
            id: 'teacher',
            title: 'سلام به معلم',
            emoji: '🧑‍🏫',
            setting: 'صبح وارد کلاس می‌شوی.',
            turns: [
              say('Mr Brown', 'Good morning!', 'صبح بخیر!'),
              you('Good morning, Mr Brown.', [
                'Good night, Mr Brown.',
                'صبح است؛ Good night برای شب است.',
              ]),
              say('Mr Brown', 'How are you today?', 'امروز حالت چطور است؟'),
              you('Not bad, thank you.', [
                'Yes, please.',
                'این جواب یک پیشنهاد است، نه احوال‌پرسی.',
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
        'چالش: سلام و احوال‌پرسی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'greetings'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'Good morning!', 'صبح بخیر!', ['شب بخیر!', 'خداحافظ!', 'لطفاً.']),
          q('c2', 'You see a friend in the evening.', 'Good evening!', [
            'Good morning!',
            'Goodbye!',
            'Sorry!',
          ]),
          q('c3', 'Someone says “Thank you”.', 'You’re welcome.', [
            'Please.',
            'Hello.',
            'Good night.',
          ]),
          q(
            'c4',
            'How are you? – ___',
            'I’m fine, thanks.',
            ['I am agree.', 'Goodbye.', 'Please.'],
            'جواب «How are you?» یک جمله‌ی کوتاه با be است.',
          ),
          q('c5', 'You go to bed.', 'Good night!', [
            'Good morning!',
            'Hello!',
            'Nice to meet you.',
          ]),
          q(
            'c6',
            'Which is correct?',
            'I am fine.',
            ['I are fine.', 'I is fine.', 'I fine.'],
            'با I همیشه am.',
          ),
        ],
      },
    ),
  ],
};
