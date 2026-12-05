import { vocabList } from '../builders';
import {
  activity,
  cards,
  enForms,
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

const U = 'en-a1-1-freetime';

const hobbies = vocabList(U, 'سرگرمی‌ها', [
  ['play football', 'فوتبال بازی کردن', '⚽'],
  ['play tennis', 'تنیس بازی کردن', '🎾'],
  ['play the guitar', 'گیتار زدن', '🎸'],
  ['watch TV', 'تلویزیون تماشا کردن', '📺'],
  ['read books', 'کتاب خواندن', '📚'],
  ['listen to music', 'به موسیقی گوش دادن', '🎧'],
  ['swim', 'شنا کردن', '🏊'],
  ['cook', 'آشپزی کردن', '🍳'],
  ['dance', 'رقصیدن', '💃'],
  ['draw', 'نقاشی کردن', '🎨'],
  ['run', 'دویدن', '🏃'],
  ['travel', 'سفر کردن', '✈️'],
]);

const habits = vocabList(U, 'عادت‌ها و دفعات', [
  ['like', 'دوست داشتن', '👍'],
  ['love', 'عاشق بودن', '😍'],
  ['hate', 'متنفر بودن', '😖'],
  ['always', 'همیشه', '♾️'],
  ['usually', 'معمولاً', '🔁'],
  ['often', 'اغلب', '📈'],
  ['sometimes', 'گاهی', '🌦️'],
  ['never', 'هرگز', '🚫'],
  ['every day', 'هر روز', '📅'],
  ['at the weekend', 'آخر هفته', '🛌'],
  ['with friends', 'با دوستان', '👯'],
  ['alone', 'تنها', '🧍'],
]);

const all = [...hobbies, ...habits];

export const freetime: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 5,
    title: 'Free time',
    subtitle: 'سرگرمی‌ها، عادت‌ها، حال ساده و can',
    emoji: '🎸',
    goals: [
      'بگویم چه کارهایی دوست دارم',
      'با حال ساده درباره‌ی عادت‌ها حرف بزنم',
      'با can بگویم چه کاری بلدم',
    ],
    grammar: ['حال ساده با -s', 'do / does', 'can / can’t'],
    vocabFields: ['سرگرمی‌ها', 'عادت‌ها و دفعات'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'hobbies', {
      a: { title: 'سرگرمی‌ها', description: 'کارهایی که در اوقات فراغت می‌کنیم.', words: hobbies },
      b: { title: 'عادت‌ها و دفعات', description: 'دوست داشتن و قیدهای تکرار.', words: habits },
      listen: ['swim', 'cook', 'dance', 'always', 'often', 'never', 'love', 'sometimes'],
      spell: [
        ['unscramble', 'swim', 'شنا کردن', '🏊'],
        ['unscramble', 'dance', 'رقصیدن', '💃'],
        ['type', 'cook', 'آشپزی کردن', '🍳'],
        ['type', 'never', 'هرگز', '🚫'],
        ['type', 'always', 'همیشه', '♾️'],
        ['type', 'travel', 'سفر کردن', '✈️'],
      ],
    }),

    activity(
      U,
      'gap-present-simple',
      'gapfill',
      meta(
        'حال ساده: s بگیرد یا نه؟',
        'شکل درست فعل را انتخاب کن.',
        ['grammar', 'en-present-simple'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I ___ football every day.',
            'play',
            [
              ['plays', 'با I فعل s نمی‌گیرد.'],
              ['playing', 'در حال ساده -ing نمی‌آید.'],
            ],
            'من هر روز فوتبال بازی می‌کنم.',
          ),
          g(
            'g2',
            'She ___ music.',
            'likes',
            [
              ['like', 'با she فعل s می‌گیرد.'],
              ['liking', 'در حال ساده -ing نمی‌آید.'],
            ],
            'او موسیقی را دوست دارد.',
          ),
          g(
            'g3',
            'He ___ books at night.',
            'reads',
            [
              ['read', 'با he فعل s می‌گیرد.'],
              ['reading', 'در حال ساده -ing نمی‌آید.'],
            ],
            'او شب‌ها کتاب می‌خواند.',
          ),
          g(
            'g4',
            'We ___ TV at the weekend.',
            'watch',
            [
              ['watches', 'با we فعل s نمی‌گیرد.'],
              ['watching', 'در حال ساده -ing نمی‌آید.'],
            ],
            'ما آخر هفته تلویزیون تماشا می‌کنیم.',
          ),
          g(
            'g5',
            'Does she ___ tennis?',
            'play',
            [
              ['plays', 'بعد از does فعل دوباره ساده است.'],
              ['playing', 'بعد از does فعل ساده می‌آید.'],
            ],
            'او تنیس بازی می‌کند؟',
          ),
          g(
            'g6',
            'He doesn’t ___ coffee.',
            'like',
            [
              ['likes', 'بعد از doesn’t فعل s نمی‌گیرد.'],
              ['liking', 'بعد از doesn’t فعل ساده می‌آید.'],
            ],
            'او قهوه دوست ندارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-play',
      'conjugation',
      meta(
        'فعل‌های حال ساده',
        'شکل درست فعل را برای هر ضمیر بنویس.',
        ['grammar', 'en-present-simple'],
        2,
        4,
      ),
      {
        tables: [
          enForms(
            'like',
            'like',
            'دوست داشتن',
            ['like', 'like', 'likes', 'like', 'like', 'like'],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'play',
            'play',
            'بازی کردن',
            ['play', 'play', 'plays', 'play', 'play', 'play'],
            ['you', 'he/she/it', 'we'],
          ),
          enForms(
            'watch',
            'watch',
            'تماشا کردن',
            ['watch', 'watch', 'watches', 'watch', 'watch', 'watch'],
            ['I', 'he/she/it', 'they'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-can',
      'sortit',
      meta('can یا can’t؟', 'چه کاری از من برمی‌آید؟', ['grammar', 'en-can'], 2, 3),
      {
        instruction: 'این جمله درباره‌ی چیزی است که می‌توانی (can) یا نمی‌توانی (can’t)؟',
        buckets: [
          { id: 'can', label: 'can', emoji: '✅' },
          { id: 'cant', label: 'can’t', emoji: '🚫' },
        ],
        items: cards('c', [
          ['A fish can swim.', 'can', 'ماهی می‌تواند شنا کند.'],
          ['A bird can fly.', 'can', 'پرنده می‌تواند پرواز کند.'],
          ['A dog can bark.', 'can', 'سگ می‌تواند پارس کند.'],
          ['A cat can’t read.', 'cant', 'گربه نمی‌تواند بخواند.'],
          ['A baby can’t drive.', 'cant', 'نوزاد نمی‌تواند رانندگی کند.'],
          ['A fish can’t walk.', 'cant', 'ماهی نمی‌تواند راه برود.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-can',
      'gapfill',
      meta('جمله با can', 'جمله‌ها را با can یا can’t کامل کن.', ['grammar', 'en-can'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ swim.',
            'can',
            [
              ['cans', 'can هیچ‌وقت s نمی‌گیرد.'],
              ['can to', 'بعد از can، to نمی‌آید.'],
            ],
            'من می‌توانم شنا کنم.',
          ),
          g(
            'g2',
            'She ___ cook very well.',
            'can',
            [
              ['cans', 'can هیچ‌وقت s نمی‌گیرد.'],
              ['does can', 'can خودش کمکی است؛ do نمی‌خواهد.'],
            ],
            'او خیلی خوب آشپزی می‌کند.',
          ),
          g(
            'g3',
            '___ you play the guitar?',
            'Can',
            [
              ['Do', 'با can سؤال را جابه‌جایی می‌سازیم: Can you …?'],
              ['Are', 'با are سؤال معنی نمی‌دهد.'],
            ],
            'می‌توانی گیتار بزنی؟',
          ),
          g(
            'g4',
            'He ___ drive. He is only ten.',
            'can’t',
            [
              ['can', 'ده ساله است، پس نمی‌تواند.'],
              ['don’t', 'منفی can، can’t است.'],
            ],
            'او رانندگی بلد نیست. فقط ده ساله است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های حال ساده',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-present-simple'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'من هر روز می‌دوم.', ['I', 'run', 'every', 'day.']),
          sent('s2', 'او گیتار می‌زند.', ['She', 'plays', 'the', 'guitar.'], { extra: ['play'] }),
          sent('s3', 'آیا او شنا دوست دارد؟', ['Does', 'he', 'like', 'swimming?'], {
            extra: ['likes'],
          }),
          sent('s4', 'ما هرگز تلویزیون تماشا نمی‌کنیم.', ['We', 'never', 'watch', 'TV.']),
          sent('s5', 'می‌توانی آشپزی کنی؟', ['Can', 'you', 'cook?']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز اوقات فراغت', 'درست یا غلط؟', ['grammar', 'en-present-simple'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «She plays tennis.» درست است.', true),
          tf('b2', 'جمله‌ی «She play tennis.» درست است.', false, 'با she فعل s می‌گیرد: plays.'),
          tf('b3', 'جمله‌ی «Does he like tea?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Does he likes tea?» درست است.',
            false,
            'بعد از does فعل ساده است: Does he like tea?',
          ),
          tf('b5', 'جمله‌ی «I can swim.» درست است.', true),
          tf('b6', 'جمله‌ی «I can to swim.» درست است.', false, 'بعد از can، to نمی‌آید.'),
          tf('b7', '«Never» یعنی هرگز.', true),
          tf('b8', 'جمله‌ی «He don’t like fish.» درست است.', false, 'با he باید doesn’t بگذاری.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'درباره‌ی سرگرمی‌ها',
        'درباره‌ی چیزهایی که دوست داری حرف بزن.',
        ['communication', 'hobbies'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'hobbies',
            title: 'سرگرمی تو چیست؟',
            emoji: '🎨',
            setting: 'در کلاس با یک همکلاسی درباره‌ی اوقات فراغتت حرف می‌زنی.',
            turns: [
              say('Anna', 'What do you do in your free time?', 'در اوقات فراغتت چه کار می‌کنی؟'),
              you(
                'I play football and I read books.',
                ['I plays football.', 'با I فعل s نمی‌گیرد.'],
                ['I am football.', 'این جمله معنی ندارد.'],
              ),
              say('Anna', 'Can you swim?', 'شنا بلدی؟'),
              you('Yes, I can. I swim every day.', ['Yes, I cans.', 'can هیچ‌وقت s نمی‌گیرد.']),
              say('Anna', 'Great! Does your brother swim too?', 'عالی! برادرت هم شنا می‌کند؟'),
              you('No, he doesn’t. He plays tennis.', [
                'No, he don’t.',
                'با he باید doesn’t بگذاری.',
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
      meta('چالش: اوقات فراغت', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'hobbies'], 3, 3),
      {
        questions: [
          qs('c1', 'sometimes', 'گاهی', ['همیشه', 'هرگز', 'اغلب']),
          q('c2', 'He ___ to music every day.', 'listens', ['listen', 'listening', 'listened']),
          q('c3', '___ she cook? – Yes, she does.', 'Does', ['Do', 'Is', 'Can to']),
          q('c4', 'I ___ swim. I love the sea.', 'can', ['cans', 'am', 'does']),
          q('c5', 'Which is correct?', 'They don’t play tennis.', [
            'They doesn’t play tennis.',
            'They not play tennis.',
            'They don’t plays tennis.',
          ]),
          q('c6', 'Choose the correct sentence about a sister.', 'My sister watches TV.', [
            'My sister watch TV.',
            'My sister watchs TV.',
            'My sister is watch TV.',
          ]),
        ],
      },
    ),
  ],
};
