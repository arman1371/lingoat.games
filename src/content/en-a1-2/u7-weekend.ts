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
} from '../en-a1-1/helpers';

const U = 'en-a1-2-weekend';

const verbs = vocabList(U, 'کارهای آخر هفته', [
  ['visit', 'دیدن کردن', '🧑‍🤝‍🧑'],
  ['play', 'بازی کردن', '🎮'],
  ['watch', 'تماشا کردن', '📺'],
  ['cook', 'آشپزی کردن', '🍳'],
  ['clean', 'تمیز کردن', '🧹'],
  ['walk', 'پیاده‌روی کردن', '🚶'],
  ['go', 'رفتن', '➡️'],
  ['see', 'دیدن', '👀'],
  ['eat', 'خوردن', '🍽️'],
  ['buy', 'خریدن', '🛍️'],
  ['meet', 'ملاقات کردن', '🤝'],
  ['sleep', 'خوابیدن', '😴'],
]);

const times = vocabList(U, 'زمان گذشته', [
  ['yesterday', 'دیروز', '⏮️'],
  ['last night', 'دیشب', '🌙'],
  ['last week', 'هفته‌ی پیش', '🗓️'],
  ['last weekend', 'آخر هفته‌ی پیش', '🛌'],
  ['two days ago', 'دو روز پیش', '2️⃣'],
  ['in 2020', 'در سال ۲۰۲۰', '📆'],
  ['before', 'پیش از', '◀️'],
  ['after', 'بعد از', '▶️'],
  ['then', 'بعد', '⏭️'],
  ['first', 'اول', '🥇'],
  ['finally', 'سرانجام', '🏁'],
  ['fun', 'سرگرم‌کننده', '🎉'],
]);

const all = [...verbs, ...times];

export const weekend: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 7,
    title: 'Last weekend',
    subtitle: 'گذشته‌ی be، گذشته‌ی ساده و نشانه‌های زمان',
    emoji: '⏮️',
    goals: [
      'بگویم دیروز کجا بودم',
      'درباره‌ی آخر هفته‌ی گذشته تعریف کنم',
      'با did منفی و سؤال بسازم',
    ],
    grammar: ['was / were', 'گذشته‌ی ساده'],
    vocabFields: ['کارهای آخر هفته', 'زمان گذشته'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'weekdays', {
      a: { title: 'کارهای آخر هفته', description: 'فعل‌های پرکاربرد.', words: verbs },
      b: { title: 'زمان گذشته', description: 'نشانه‌های زمان.', words: times },
      listen: ['visit', 'cook', 'clean', 'meet', 'yesterday', 'last night', 'first', 'finally'],
      spell: [
        ['unscramble', 'visit', 'دیدن کردن', '🧑‍🤝‍🧑'],
        ['unscramble', 'sleep', 'خوابیدن', '😴'],
        ['type', 'walk', 'پیاده‌روی کردن', '🚶'],
        ['type', 'meet', 'ملاقات کردن', '🤝'],
        ['type', 'first', 'اول', '🥇'],
        ['type', 'then', 'بعد', '⏭️'],
      ],
    }),

    activity(
      U,
      'gap-was-were',
      'gapfill',
      meta('was یا were؟', 'گذشته‌ی be را انتخاب کن.', ['grammar', 'en-was-were'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ at home yesterday.',
            'was',
            [
              ['were', 'با I باید was بگذاری.'],
              ['am', 'yesterday گذشته است.'],
            ],
            'دیروز خانه بودم.',
          ),
          g(
            'g2',
            'They ___ tired last night.',
            'were',
            [
              ['was', 'با they باید were بگذاری.'],
              ['are', 'last night گذشته است.'],
            ],
            'دیشب آن‌ها خسته بودند.',
          ),
          g(
            'g3',
            '___ you at the party?',
            'Were',
            [
              ['Was', 'با you باید were بگذاری.'],
              ['Did', 'با be سؤال را با جابه‌جایی می‌سازیم.'],
            ],
            'در مهمانی بودی؟',
          ),
          g(
            'g4',
            'The film ___ fun.',
            'was',
            [
              ['were', 'film مفرد است: was.'],
              ['is', 'جمله درباره‌ی گذشته است.'],
            ],
            'فیلم سرگرم‌کننده بود.',
          ),
          g(
            'g5',
            'We ___ at school two days ago.',
            'weren’t',
            [
              ['wasn’t', 'با we باید weren’t بگذاری.'],
              ['didn’t', 'با be منفی را با wasn’t / weren’t می‌سازیم.'],
            ],
            'دو روز پیش در مدرسه نبودیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-past-forms',
      'sortit',
      meta(
        'باقاعده یا بی‌قاعده؟',
        'گذشته‌ی فعل‌ها را دسته‌بندی کن.',
        ['grammar', 'en-past-simple'],
        2,
        3,
      ),
      {
        instruction: 'گذشته‌ی این فعل -ed دارد یا بی‌قاعده است؟',
        buckets: [
          { id: 'regular', label: 'باقاعده (-ed)', emoji: '✅' },
          { id: 'irregular', label: 'بی‌قاعده', emoji: '⚡' },
        ],
        items: cards('c', [
          ['visited', 'regular', 'دیدن کرد'],
          ['played', 'regular', 'بازی کرد'],
          ['cooked', 'regular', 'پخت'],
          ['cleaned', 'regular', 'تمیز کرد'],
          ['went', 'irregular', 'رفت'],
          ['saw', 'irregular', 'دید'],
          ['ate', 'irregular', 'خورد'],
          ['bought', 'irregular', 'خرید'],
        ]),
      },
    ),

    activity(
      U,
      'gap-past-simple',
      'gapfill',
      meta('گذشته‌ی ساده', 'شکل درست فعل را انتخاب کن.', ['grammar', 'en-past-simple'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ my aunt last weekend.',
            'visited',
            [
              ['visit', 'last weekend گذشته است.'],
              ['visiting', 'برای گذشته -ed می‌گذاریم.'],
            ],
            'آخر هفته‌ی پیش به دیدن خاله‌ام رفتم.',
          ),
          g(
            'g2',
            'She ___ to Shiraz yesterday.',
            'went',
            [
              ['goed', 'go بی‌قاعده است: went.'],
              ['goes', 'yesterday گذشته است.'],
            ],
            'دیروز او به شیراز رفت.',
          ),
          g(
            'g3',
            'We ___ a film last night.',
            'saw',
            [
              ['seed', 'see بی‌قاعده است: saw.'],
              ['see', 'last night گذشته است.'],
            ],
            'دیشب فیلمی دیدیم.',
          ),
          g(
            'g4',
            'He didn’t ___ lunch.',
            'cook',
            [
              ['cooked', 'بعد از didn’t فعل ساده است.'],
              ['cooks', 'بعد از didn’t فعل s نمی‌گیرد.'],
            ],
            'او ناهار نپخت.',
          ),
          g(
            'g5',
            '___ you buy bread?',
            'Did',
            [
              ['Do', 'سؤال گذشته با did ساخته می‌شود.'],
              ['Were', 'buy فعل اصلی است؛ سؤال با did.'],
            ],
            'نان خریدی؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-past',
      'conjugation',
      meta('گذشته‌ی فعل‌ها', 'گذشته را برای هر ضمیر بنویس.', ['grammar', 'en-past-simple'], 2, 4),
      {
        tables: [
          enForms(
            'visit',
            'visit',
            'دیدن کردن',
            ['visited', 'visited', 'visited', 'visited', 'visited', 'visited'],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'go',
            'go',
            'رفتن',
            ['went', 'went', 'went', 'went', 'went', 'went'],
            ['you', 'we', 'they'],
          ),
          enForms(
            'be',
            'be',
            'بودن',
            ['was', 'were', 'was', 'were', 'were', 'were'],
            ['I', 'he/she/it', 'we'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های گذشته', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-past-simple'], 2, 4),
      {
        items: [
          sent('s1', 'دیروز در خانه بودم.', ['I', 'was', 'at', 'home', 'yesterday.']),
          sent('s2', 'آخر هفته‌ی پیش به دیدن مادرم رفتم.', [
            'I',
            'visited',
            'my',
            'mother',
            'last',
            'weekend.',
          ]),
          sent('s3', 'او به شهر نرفت.', ['She', 'didn’t', 'go', 'to', 'town.'], {
            extra: ['went'],
          }),
          sent('s4', 'فیلم را دیدی؟', ['Did', 'you', 'see', 'the', 'film?'], { extra: ['saw'] }),
          sent('s5', 'اول آشپزی کردیم، بعد غذا خوردیم.', [
            'First',
            'we',
            'cooked,',
            'then',
            'we',
            'ate.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز گذشته', 'درست یا غلط؟', ['grammar', 'en-past-simple'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I was tired.» درست است.', true),
          tf('b2', 'جمله‌ی «We was tired.» درست است.', false, 'با we باید were بگذاری.'),
          tf('b3', 'جمله‌ی «I played football.» درست است.', true),
          tf('b4', 'جمله‌ی «I goed home.» درست است.', false, 'go بی‌قاعده است: went.'),
          tf('b5', 'جمله‌ی «Did you see her?» درست است.', true),
          tf('b6', 'جمله‌ی «Did you saw her?» درست است.', false, 'بعد از did فعل ساده است: see.'),
          tf('b7', '«Yesterday» یعنی دیروز.', true),
          tf('b8', 'جمله‌ی «I didn’t went.» درست است.', false, 'بعد از didn’t فعل ساده است: go.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('آخر هفته چه کردی؟', 'به همکارت تعریف می‌کنی.', ['communication', 'weekdays'], 2, 4),
      {
        scenes: [
          {
            id: 'weekend',
            title: 'روز دوشنبه',
            emoji: '🗓️',
            setting: 'دوشنبه است و همکارت می‌پرسد آخر هفته چه کردی.',
            turns: [
              say('Anna', 'Hi! How was your weekend?', 'سلام! آخر هفته‌ات چطور بود؟'),
              you(
                'It was great. I visited my sister.',
                ['It were great.', 'با it باید was بگذاری.'],
                ['It was great. I visit my sister.', 'برای گذشته: visited.'],
              ),
              say('Anna', 'Nice! Did you cook dinner?', 'عالی! شام پختی؟'),
              you('Yes, I did. Then we watched a film.', [
                'Yes, I cooked.',
                'پاسخ کوتاه با did: Yes, I did.',
              ]),
              say('Anna', 'Was it good?', 'خوب بود؟'),
              you('Yes, it was. We ate a lot!', ['Yes, it did.', 'پاسخ be: Yes, it was.']),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: آخر هفته', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'weekdays'], 3, 3),
      {
        questions: [
          qs('c1', 'yesterday', 'دیروز', ['فردا', 'امروز', 'هفته‌ی پیش']),
          q('c2', 'They ___ at the cinema last night.', 'were', ['was', 'are', 'did']),
          q('c3', 'She ___ her friends on Sunday.', 'met', ['meeted', 'meets', 'meet']),
          q('c4', 'I didn’t ___ the bus.', 'take', ['took', 'taked', 'takes']),
          q('c5', 'Which question is correct?', 'Did he eat lunch?', [
            'Did he ate lunch?',
            'Does he ate lunch?',
            'Was he eat lunch?',
          ]),
          q('c6', 'Which sentence about a bag is correct?', 'We bought a bag.', [
            'We buyed a bag.',
            'We buy a bag yesterday.',
            'We did bought a bag.',
          ]),
        ],
      },
    ),
  ],
};
