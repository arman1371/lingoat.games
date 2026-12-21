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

const U = 'en-b1-1-childhood';

const childList = vocabList(U, 'کودکی', [
  ['toy', 'اسباب‌بازی', '🧸'],
  ['playground', 'زمین بازی', '🛝'],
  ['comic', 'کتاب کمیک', '📖'],
  ['cartoon', 'کارتون', '📺'],
  ['pocket money', 'پول توجیبی', '💰'],
  ['nickname', 'لقب', '🏷️'],
  ['bedtime story', 'قصه‌ی شب', '🌙'],
  ['sweets', 'آب‌نبات و شیرینی', '🍬'],
  ['hide-and-seek', 'قایم‌باشک', '🙈'],
  ['lunch box', 'جعبه‌ی ناهار', '🍱'],
  ['kite', 'بادبادک', '🪁'],
  ['marbles', 'تیله', '🔮'],
]);

const memoryList = vocabList(U, 'خاطره و تغییر', [
  ['grow up', 'بزرگ شدن', '🌱'],
  ['remember', 'به یاد آوردن', '🧠'],
  ['forget', 'فراموش کردن', '🫥'],
  ['memory', 'خاطره', '💭'],
  ['childhood', 'دوران کودکی', '👧'],
  ['generation', 'نسل', '👴'],
  ['nowadays', 'این روزها', '📱'],
  ['in those days', 'آن زمان‌ها', '🕰️'],
  ['strict', 'سخت‌گیر', '📏'],
  ['spoil', 'لوس کردن', '🎁'],
  ['village', 'روستا', '🏘️'],
  ['change', 'تغییر کردن', '🔄'],
]);

const all = [...childList, ...memoryList];

export const childhood: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 3,
    title: 'When I was a child',
    subtitle: 'کودکی و خاطره‌ها: used to و would',
    emoji: '🧸',
    goals: [
      'از کودکی و عادت‌های گذشته‌ام تعریف کنم',
      'used to و would را درست به کار ببرم',
      'گذشته و حال را با هم مقایسه کنم',
    ],
    grammar: ['used to', 'didn’t use to', 'would for habits', 'be used to'],
    vocabFields: ['کودکی', 'خاطره و تغییر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'life-stages', {
      a: { title: 'کودکی', description: 'اسباب‌بازی، بازی و شیرینی.', words: childList },
      b: { title: 'خاطره و تغییر', description: 'بزرگ شدن و به یاد آوردن.', words: memoryList },
      listen: [
        'toy',
        'playground',
        'nickname',
        'bedtime story',
        'grow up',
        'remember',
        'generation',
        'strict',
      ],
      spell: [
        ['unscramble', 'cartoon', 'کارتون', '📺'],
        ['unscramble', 'village', 'روستا', '🏘️'],
        ['type', 'toy', 'اسباب‌بازی', '🧸'],
        ['type', 'kite', 'بادبادک', '🪁'],
        ['type', 'memory', 'خاطره', '💭'],
        ['type', 'forget', 'فراموش کردن', '🫥'],
      ],
    }),

    activity(
      U,
      'sort-then-now',
      'sortit',
      meta(
        'قبلاً یا حالا؟',
        'جمله درباره‌ی گذشته است یا حال؟',
        ['grammar', 'en-b11-used-to'],
        1,
        3,
      ),
      {
        instruction: 'این عادت یا وضعیت مربوط به گذشته است یا به حالا؟',
        buckets: [
          { id: 'past', label: 'قبلاً', emoji: '🕰️' },
          { id: 'now', label: 'حالا', emoji: '📱' },
        ],
        items: cards('c', [
          ['I used to play hide-and-seek.', 'past', 'قبلاً قایم‌باشک بازی می‌کردم.'],
          ['I play football now.', 'now', 'حالا فوتبال بازی می‌کنم.'],
          ['We used to live in a village.', 'past', 'قبلاً در یک روستا زندگی می‌کردیم.'],
          ['She lives in a flat.', 'now', 'او در یک آپارتمان زندگی می‌کند.'],
          ['He used to have a nickname.', 'past', 'او قبلاً یک لقب داشت.'],
          ['They watch cartoons every day.', 'now', 'آن‌ها هر روز کارتون تماشا می‌کنند.'],
          ['My mum would read me a bedtime story.', 'past', 'مادرم برایم قصه‌ی شب می‌خواند.'],
          ['I eat sweets only at weekends.', 'now', 'فقط آخر هفته‌ها شیرینی می‌خورم.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-used-to',
      'gapfill',
      meta('used to', 'شکل درست را انتخاب کن.', ['grammar', 'en-b11-used-to'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ play with marbles when I was a child.',
            'used to',
            [
              ['use to', 'در جمله‌ی مثبت شکل گذشته لازم است: used to.'],
              ['was used to', 'be used to یعنی «عادت داشتن»؛ برای عادت گذشته used to می‌گوییم.'],
            ],
            'وقتی بچه بودم، با تیله بازی می‌کردم.',
          ),
          g(
            'g2',
            'Did you ___ have a nickname?',
            'use to',
            [
              ['used to', 'بعد از did، فعل شکل ساده دارد: use to.'],
              ['using to', 'بعد از did فعل ساده می‌آید، نه -ing.'],
            ],
            'قبلاً لقب داشتی؟',
          ),
          g(
            'g3',
            'She ___ like vegetables, but now she loves them.',
            'didn’t use to',
            [
              ['doesn’t used to', 'برای گذشته didn’t لازم است و بعدش use to بدون d.'],
              ['wasn’t use to', 'منفی used to با didn’t ساخته می‌شود.'],
            ],
            'او قبلاً سبزی دوست نداشت، ولی حالا عاشقشان است.',
          ),
          g(
            'g4',
            'Every summer we ___ visit my grandparents in the village.',
            'would',
            [
              ['will', 'will برای آینده است؛ برای عادت گذشته would می‌گوییم.'],
              ['used', 'used به‌تنهایی کافی نیست؛ باید used to باشد.'],
            ],
            'هر تابستان به دیدن پدربزرگ و مادربزرگ در روستا می‌رفتیم.',
          ),
          g(
            'g5',
            'He ___ be shy, but now he is very confident.',
            'used to',
            [
              [
                'would',
                'would برای وضعیت (مثل be) نمی‌آید، فقط برای عادت تکراری. اینجا used to بگو.',
              ],
              ['use to', 'در جمله‌ی مثبت شکل گذشته لازم است: used to.'],
            ],
            'او قبلاً خجالتی بود، ولی حالا خیلی با اعتمادبه‌نفس است.',
          ),
          g(
            'g6',
            'I’m not ___ getting up early. I’m a night owl.',
            'used to',
            [
              ['use to', 'برای «عادت داشتن» با be باید used to بگویی.'],
              ['would', 'would معنی «عادت داشتن» نمی‌دهد.'],
            ],
            'به زود بیدار شدن عادت ندارم. من شب‌زنده‌دارم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های کودکی', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b11-used-to'], 2, 4),
      {
        items: [
          sent('s1', 'وقتی بچه بودم، با تیله بازی می‌کردم.', [
            'When',
            'I',
            'was',
            'a',
            'child,',
            'I',
            'used',
            'to',
            'play',
            'with',
            'marbles.',
          ]),
          sent('s2', 'ما قبلاً در یک روستا زندگی می‌کردیم.', [
            'We',
            'used',
            'to',
            'live',
            'in',
            'a',
            'village.',
          ]),
          sent(
            's3',
            'او قبلاً شیرینی دوست نداشت.',
            ['She', 'didn’t', 'use', 'to', 'like', 'sweets.'],
            { extra: ['used'] },
          ),
          sent('s4', 'قبلاً لقب داشتی؟', ['Did', 'you', 'use', 'to', 'have', 'a', 'nickname?']),
          sent('s5', 'مادربزرگم هر شب برایم قصه می‌خواند.', [
            'My',
            'grandmother',
            'would',
            'read',
            'me',
            'a',
            'bedtime',
            'story',
            'every',
            'night.',
          ]),
          sent('s6', 'این روزها بچه‌ها وقت بیشتری را با موبایل می‌گذرانند.', [
            'Nowadays',
            'children',
            'spend',
            'more',
            'time',
            'on',
            'phones.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز used to', 'درست یا غلط؟', ['grammar', 'en-b11-used-to'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «I used to going to school by bus.» درست است.',
            false,
            'بعد از used to فعل ساده می‌آید: I used to go.',
          ),
          tf(
            'b2',
            'جمله‌ی «We would live in a small village.» (برای وضعیت قدیمی) درست است.',
            false,
            'would برای وضعیت نمی‌آید؛ We used to live in a small village.',
          ),
          tf('b3', 'جمله‌ی «Did you use to play outside?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «She didn’t used to eat meat.» درست است.',
            false,
            'بعد از didn’t باید use to بیاید، بدون d.',
          ),
          tf(
            'b5',
            'جمله‌ی «I use to read comics.» برای گذشته درست است.',
            false,
            'برای گذشته used to می‌گوییم.',
          ),
          tf('b6', 'جمله‌ی «My dad would tell us stories every night.» درست است.', true),
          tf('b7', '«Generation» یعنی نسل.', true),
          tf('b8', '«Strict» یعنی مهربان.', false, 'strict یعنی سخت‌گیر.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'از کودکی‌ات بگو',
        'درباره‌ی دوران کودکی‌ات حرف بزن.',
        ['communication', 'life-stages'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'childhood',
            title: 'کودکی من',
            emoji: '🧸',
            setting: 'با دوستت درباره‌ی کودکی حرف می‌زنی.',
            turns: [
              say(
                'Anna',
                'What did you use to do after school?',
                'بعد از مدرسه معمولاً چه کار می‌کردی؟',
              ),
              you(
                'I used to play in the playground with my friends.',
                [
                  'I use to play in the playground with my friends.',
                  'برای گذشته used to می‌گوییم، نه use to.',
                ],
                [
                  'I was used to play in the playground with my friends.',
                  'was used to یعنی عادت داشتم؛ برای عادت گذشته used to + فعل ساده.',
                ],
              ),
              say('Anna', 'Did you have a nickname?', 'لقب داشتی؟'),
              you(
                'Yes! Everyone used to call me Tiny.',
                ['Yes! Everyone use to call me Tiny.', 'در جمله‌ی مثبت used to می‌گوییم.'],
                [
                  'Yes! Everyone was used to call me Tiny.',
                  'was used to معنی دیگری دارد؛ اینجا used to call لازم است.',
                ],
              ),
              say('Anna', 'And did you like school?', 'مدرسه را دوست داشتی؟'),
              you(
                'Not at first. I didn’t use to like getting up early.',
                [
                  'Not at first. I didn’t used to like getting up early.',
                  'بعد از didn’t باید use to بیاید، بدون d.',
                ],
                [
                  'Not at first. I don’t used to like getting up early.',
                  'برای گذشته didn’t لازم است و use to.',
                ],
              ),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: کودکی', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'life-stages'], 3, 4),
      {
        questions: [
          qs('c1', 'nickname', 'لقب', ['خاطره', 'نسل', 'قصه‌ی شب']),
          qs('c2', 'grow up', 'بزرگ شدن', ['فراموش کردن', 'لوس کردن', 'تغییر کردن']),
          q('c3', 'When I was young, I ___ in a village.', 'used to live', [
            'use to live',
            'would live',
            'am used to live',
          ]),
          q('c4', 'Which sentence is correct?', 'Did you use to have a bike?', [
            'Did you used to have a bike?',
            'Do you used to have a bike?',
            'Were you use to have a bike?',
          ]),
          q('c5', 'He ___ eat vegetables, but now he likes them.', 'didn’t use to', [
            'doesn’t use to',
            'didn’t used to',
            'wouldn’t used to',
          ]),
          q('c6', 'Every Sunday my uncle ___ take us to the park.', 'would', [
            'will',
            'is',
            'uses',
          ]),
          q('c7', 'I’m used to ___ up early.', 'getting', ['get', 'got', 'to get']),
          q(
            'c8',
            'Which sentence is about a state, so “would” is wrong?',
            'I used to be a shy boy.',
            [
              'We would play in the park.',
              'She would call me every night.',
              'He would read to us before bed.',
            ],
          ),
        ],
      },
    ),
  ],
};
