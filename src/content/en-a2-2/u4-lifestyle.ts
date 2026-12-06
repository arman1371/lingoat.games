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

const U = 'en-a2-2-lifestyle';

const food = vocabList(U, 'غذا و تغذیه', [
  ['vegetables', 'سبزیجات', '🥦'],
  ['fruit', 'میوه', '🍎'],
  ['sugar', 'شکر', '🍬'],
  ['salt', 'نمک', '🧂'],
  ['fast food', 'فست‌فود', '🍔'],
  ['snack', 'تنقلات', '🍿'],
  ['diet', 'رژیم', '🥗'],
  ['water', 'آب', '💧'],
  ['fat', 'چربی', '🧈'],
  ['protein', 'پروتئین', '🍗'],
  ['calorie', 'کالری', '🔥'],
  ['breakfast', 'صبحانه', '🥣'],
]);

const sport = vocabList(U, 'ورزش و سبک زندگی', [
  ['exercise', 'ورزش کردن', '🏋️'],
  ['gym', 'باشگاه', '🏟️'],
  ['run', 'دویدن', '🏃'],
  ['swim', 'شنا کردن', '🏊'],
  ['cycle', 'دوچرخه‌سواری', '🚴'],
  ['walk', 'پیاده‌روی', '🚶'],
  ['sleep', 'خوابیدن', '😴'],
  ['stress', 'استرس', '😰'],
  ['energy', 'انرژی', '⚡'],
  ['lazy', 'تنبل', '🦥'],
  ['active', 'فعال', '🤸'],
  ['habit', 'عادت', '🔄'],
]);

const all = [...food, ...sport];

export const lifestyle: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 4,
    title: 'Healthy life',
    subtitle: 'غذا، ورزش، خواب و too / enough',
    emoji: '🥗',
    goals: [
      'درباره‌ی تغذیه و ورزش حرف بزنم',
      'بگویم چیزی زیاد از حد یا کافی است',
      'درباره‌ی عادت‌های سالم نظر بدهم',
    ],
    grammar: ['too', 'enough', 'too much / too many'],
    vocabFields: ['غذا و تغذیه', 'ورزش و سبک زندگی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'nutrition', {
      a: { title: 'غذا و تغذیه', description: 'سبزی، شکر و رژیم.', words: food },
      b: { title: 'ورزش و عادت', description: 'باشگاه، خواب و انرژی.', words: sport },
      listen: ['vegetables', 'sugar', 'diet', 'exercise', 'gym', 'swim', 'stress', 'habit'],
      spell: [
        ['unscramble', 'fruit', 'میوه', '🍎'],
        ['unscramble', 'sugar', 'شکر', '🍬'],
        ['type', 'diet', 'رژیم', '🥗'],
        ['type', 'swim', 'شنا کردن', '🏊'],
        ['type', 'sleep', 'خوابیدن', '😴'],
        ['type', 'habit', 'عادت', '🔄'],
      ],
    }),

    activity(
      U,
      'sort-healthy',
      'sortit',
      meta('سالم یا ناسالم؟', 'عادت‌ها را دسته‌بندی کن.', ['vocabulary', 'nutrition'], 1, 3),
      {
        instruction: 'این عادت برای سلامتی خوب است یا بد؟',
        buckets: [
          { id: 'good', label: 'سالم', emoji: '💚' },
          { id: 'bad', label: 'ناسالم', emoji: '⚠️' },
        ],
        items: cards('c', [
          ['eat vegetables', 'good', 'سبزی خوردن'],
          ['drink water', 'good', 'آب نوشیدن'],
          ['go swimming', 'good', 'شنا رفتن'],
          ['sleep eight hours', 'good', 'هشت ساعت خوابیدن'],
          ['eat fast food every day', 'bad', 'هر روز فست‌فود خوردن'],
          ['eat too much sugar', 'bad', 'زیاد شکر خوردن'],
          ['sit all day', 'bad', 'تمام روز نشستن'],
        ]),
      },
    ),

    activity(
      U,
      'gap-too-enough',
      'gapfill',
      meta('too و enough', 'جمله را کامل کن.', ['grammar', 'en-too-enough'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I eat ___ sugar. It’s bad for me.',
            'too much',
            [
              ['too many', 'sugar نشمردنی است؛ too much می‌گوییم.'],
              ['enough', 'enough یعنی کافی؛ اینجا زیاد از حد منظور است.'],
            ],
            'خیلی زیاد شکر می‌خورم. برایم بد است.',
          ),
          g(
            'g2',
            'There are ___ cars in the city.',
            'too many',
            [
              ['too much', 'cars شمردنی است؛ too many می‌گوییم.'],
              ['much too', 'ترتیب درست too many است.'],
            ],
            'در شهر ماشین‌های زیادی هست.',
          ),
          g(
            'g3',
            'I’m not fit ___. I need to exercise.',
            'enough',
            [
              ['too', 'too یعنی بیش از حد؛ اینجا کمبود منظور است.'],
              ['much', 'برای صفت، enough بعد از صفت می‌آید.'],
            ],
            'به اندازه‌ی کافی ورزشکار نیستم. باید ورزش کنم.',
          ),
          g(
            'g4',
            'This coffee is ___ hot to drink.',
            'too',
            [
              ['enough', 'enough بعد از صفت می‌آید و معنی کافی دارد.'],
              ['very much', 'برای «خیلی داغ که نشود خورد» too می‌گوییم.'],
            ],
            'این قهوه آن‌قدر داغ است که نمی‌شود نوشید.',
          ),
          g(
            'g5',
            'Do you sleep ___?',
            'enough',
            [
              ['too', 'در سؤال درباره‌ی کافی بودن، enough می‌آید.'],
              ['enough of', 'بعد از فعل فقط enough می‌گوییم.'],
            ],
            'به اندازه‌ی کافی می‌خوابی؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('زندگی سالم', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-too-enough'], 2, 4),
      {
        items: [
          sent('s1', 'من به اندازه‌ی کافی آب نمی‌نوشم.', [
            'I',
            'don’t',
            'drink',
            'enough',
            'water.',
          ]),
          sent('s2', 'او خیلی استرس دارد.', ['She', 'has', 'too', 'much', 'stress.'], {
            extra: ['many'],
          }),
          sent('s3', 'غذا آن‌قدر شور است که نمی‌شود خورد.', [
            'The',
            'food',
            'is',
            'too',
            'salty',
            'to',
            'eat.',
          ]),
          sent('s4', 'من هر روز یک ساعت پیاده‌روی می‌کنم.', [
            'I',
            'walk',
            'for',
            'an',
            'hour',
            'every',
            'day.',
          ]),
          sent('s5', 'ما در باشگاه ورزش می‌کنیم.', ['We', 'exercise', 'at', 'the', 'gym.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سبک زندگی', 'درست یا غلط؟', ['grammar', 'en-too-enough'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «too much sugar» درست است.', true),
          tf('b2', 'جمله‌ی «too much cars» درست است.', false, 'cars شمردنی است: too many cars.'),
          tf('b3', 'جمله‌ی «She is old enough to drive.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «She is enough old to drive.» درست است.',
            false,
            'enough بعد از صفت می‌آید.',
          ),
          tf('b5', 'جمله‌ی «I have enough time.» یعنی وقت کافی دارم.', true),
          tf('b6', '«too» یعنی بیش از حد.', true),
          tf('b7', '«Energy» یعنی تنبل.', false, 'energy یعنی انرژی.'),
          tf('b8', '«Habit» یعنی عادت.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'گفت‌وگو درباره‌ی ورزش',
        'درباره‌ی عادت‌هایت حرف بزن.',
        ['communication', 'sport'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'gym',
            title: 'پیش مربی باشگاه',
            emoji: '🏟️',
            setting: 'مربی باشگاه درباره‌ی سبک زندگی‌ات می‌پرسد.',
            turns: [
              say('Coach', 'Do you exercise a lot?', 'زیاد ورزش می‌کنی؟'),
              you(
                'No, I don’t exercise enough.',
                ['No, I don’t enough exercise.', 'enough بعد از فعل می‌آید.'],
                ['No, I exercise too.', 'too اینجا معنی «هم» می‌دهد، نه «کم».'],
              ),
              say(
                'Coach',
                'What about your diet? Do you eat a lot of fast food?',
                'رژیمت چطور است؟ زیاد فست‌فود می‌خوری؟',
              ),
              you('Yes, I eat too much fast food.', [
                'Yes, I eat too many fast food.',
                'fast food نشمردنی است: too much.',
              ]),
              say(
                'Coach',
                'Then you should drink more water and eat more vegetables.',
                'پس باید آب بیشتر بنوشی و سبزی بیشتر بخوری.',
              ),
              you('Okay. I want to be more active.', [
                'Okay. I want be more active.',
                'بعد از want، to می‌آید.',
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
      meta('چالش: زندگی سالم', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'nutrition'], 3, 3),
      {
        questions: [
          qs('c1', 'vegetables', 'سبزیجات', ['میوه', 'شکر', 'نمک']),
          qs('c2', 'lazy', 'تنبل', ['فعال', 'سالم', 'خسته']),
          q('c3', 'I drink ___ coffee. I can’t sleep.', 'too much', [
            'too many',
            'enough',
            'many too',
          ]),
          q('c4', 'There are ___ people on the bus.', 'too many', [
            'too much',
            'enough of',
            'much',
          ]),
          q('c5', 'Which is correct?', 'He isn’t tall enough.', [
            'He isn’t enough tall.',
            'He isn’t too tall enough.',
            'He not enough tall is.',
          ]),
          q('c6', 'A place where you exercise is a …', 'gym', ['pharmacy', 'office', 'hospital']),
        ],
      },
    ),
  ],
};
