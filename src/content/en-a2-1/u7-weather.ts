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

const U = 'en-a2-1-weather';

const weather = vocabList(U, 'هوا', [
  ['sunny', 'آفتابی', '☀️'],
  ['cloudy', 'ابری', '☁️'],
  ['rainy', 'بارانی', '🌧️'],
  ['windy', 'بادی', '💨'],
  ['snowy', 'برفی', '❄️'],
  ['foggy', 'مه‌آلود', '🌫️'],
  ['storm', 'طوفان', '⛈️'],
  ['temperature', 'دما', '🌡️'],
  ['degrees', 'درجه', '🔢'],
  ['forecast', 'پیش‌بینی هوا', '📰'],
  ['umbrella', 'چتر', '☂️'],
  ['sunglasses', 'عینک آفتابی', '🕶️'],
]);

const future = vocabList(U, 'آینده و پیش‌بینی', [
  ['will', 'خواهد (آینده)', '🔮'],
  ['won’t', 'نخواهد', '🚫'],
  ['if', 'اگر', '🔀'],
  ['tomorrow', 'فردا', '⏭️'],
  ['next week', 'هفته‌ی بعد', '📆'],
  ['maybe', 'شاید', '🤷'],
  ['probably', 'احتمالاً', '📈'],
  ['definitely', 'قطعاً', '💯'],
  ['hope', 'امیدوار بودن', '🤞'],
  ['think', 'فکر کردن', '💭'],
  ['stay at home', 'در خانه ماندن', '🏠'],
  ['promise', 'قول دادن', '🤝'],
]);

const all = [...weather, ...future];

export const weatherUnit: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 7,
    title: 'Weather and predictions',
    subtitle: 'پیش‌بینی هوا با will و if',
    emoji: '🌦️',
    goals: ['هوای فردا را پیش‌بینی کنم', 'با will قول بدهم', 'با if شرط ساده بسازم'],
    grammar: ['will / won’t', 'if + حال ساده'],
    vocabFields: ['هوا', 'آینده و پیش‌بینی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'weather', {
      a: { title: 'هوا', description: 'حالت‌های هوا و وسایل مربوط.', words: weather },
      b: { title: 'آینده و پیش‌بینی', description: 'قیدها و فعل‌های پیش‌بینی.', words: future },
      listen: [
        'sunny',
        'cloudy',
        'forecast',
        'umbrella',
        'storm',
        'maybe',
        'probably',
        'definitely',
      ],
      spell: [
        ['unscramble', 'sunny', 'آفتابی', '☀️'],
        ['unscramble', 'storm', 'طوفان', '⛈️'],
        ['type', 'cloudy', 'ابری', '☁️'],
        ['type', 'umbrella', 'چتر', '☂️'],
        ['type', 'forecast', 'پیش‌بینی هوا', '📰'],
        ['type', 'probably', 'احتمالاً', '📈'],
      ],
    }),

    activity(
      U,
      'gap-will-if',
      'gapfill',
      meta('will و if', 'جمله را کامل کن.', ['grammar', 'en-a21-will-if'], 2, 4),
      {
        items: [
          g(
            'g1',
            'It ___ be sunny tomorrow.',
            'will',
            [
              ['is', 'برای پیش‌بینی will + فعل ساده می‌گوییم.'],
              ['wills', 'will هیچ‌وقت s نمی‌گیرد.'],
            ],
            'فردا آفتابی خواهد بود.',
          ),
          g(
            'g2',
            'If it rains, we ___ stay at home.',
            'will',
            [
              ['are', 'در نتیجه‌ی شرط will + فعل ساده می‌آید.'],
              ['will to', 'بعد از will، to نمی‌آید.'],
            ],
            'اگر باران ببارد، در خانه می‌مانیم.',
          ),
          g(
            'g3',
            'If it ___, we won’t go out.',
            'rains',
            [
              ['will rain', 'بعد از if زمان حال می‌آید، نه will.'],
              ['rained', 'بعد از if زمان حال ساده می‌آید.'],
            ],
            'اگر باران ببارد، بیرون نمی‌رویم.',
          ),
          g(
            'g4',
            'I ___ be late. I promise.',
            'won’t',
            [
              ['don’t', 'برای وعده won’t می‌آید.'],
              ['not will', 'منفی will، won’t است.'],
            ],
            'دیر نمی‌کنم. قول می‌دهم.',
          ),
          g(
            'g5',
            'If you hurry, you ___ catch the train.',
            'will',
            [
              ['did', 'برای نتیجه‌ی شرط will می‌آید.'],
              ['to', 'اینجا فعل کمکی will لازم است.'],
            ],
            'اگر عجله کنی، به قطار می‌رسی.',
          ),
          g(
            'g6',
            'I think it ___ rain tonight.',
            'will',
            [
              ['is', 'بعد از think برای پیش‌بینی will می‌آید.'],
              ['wills', 'will هیچ‌وقت s نمی‌گیرد.'],
            ],
            'فکر می‌کنم امشب باران ببارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-sure-maybe',
      'sortit',
      meta('قطعی یا احتمالی؟', 'پیش‌بینی‌ها را دسته‌بندی کن.', ['grammar', 'en-a21-will-if'], 2, 3),
      {
        instruction: 'گوینده مطمئن است یا نه؟',
        buckets: [
          { id: 'sure', label: 'مطمئن', emoji: '💯' },
          { id: 'maybe', label: 'احتمالی', emoji: '🤷' },
        ],
        items: cards('c', [
          ['It will definitely rain.', 'sure', 'قطعاً باران می‌آید.'],
          ['It will be sunny, I’m sure.', 'sure', 'مطمئنم آفتابی می‌شود.'],
          ['We will definitely win.', 'sure', 'قطعاً می‌بریم.'],
          ['It will probably snow.', 'maybe', 'احتمالاً برف می‌بارد.'],
          ['Maybe it will be windy.', 'maybe', 'شاید بادی باشد.'],
          ['I think it will be cold.', 'maybe', 'فکر می‌کنم هوا سرد باشد.'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های پیش‌بینی', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-a21-will-if'], 2, 4),
      {
        items: [
          sent('s1', 'فردا آفتابی می‌شود.', ['It', 'will', 'be', 'sunny', 'tomorrow.'], {
            extra: ['is'],
          }),
          sent('s2', 'اگر باران ببارد، در خانه می‌مانیم.', [
            'If',
            'it',
            'rains,',
            'we',
            'will',
            'stay',
            'at',
            'home.',
          ]),
          sent('s3', 'دیر نمی‌کنم.', ['I', 'won’t', 'be', 'late.']),
          sent('s4', 'اگر عجله کنی، به قطار می‌رسی.', [
            'If',
            'you',
            'hurry,',
            'you',
            'will',
            'catch',
            'the',
            'train.',
          ]),
          sent('s5', 'احتمالاً هفته‌ی بعد برف می‌بارد.', [
            'It',
            'will',
            'probably',
            'snow',
            'next',
            'week.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز will و if', 'درست یا غلط؟', ['grammar', 'en-a21-will-if'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'برای پیش‌بینی هوا از will استفاده می‌کنیم.', true),
          tf(
            'b2',
            'جمله‌ی «If it will rain, I’ll stay.» درست است.',
            false,
            'بعد از if زمان حال می‌آید: If it rains.',
          ),
          tf('b3', 'جمله‌ی «If it rains, I’ll take an umbrella.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «I won’t late.» درست است.',
            false,
            'فعل be جا افتاده است: I won’t be late.',
          ),
          tf('b5', 'شکل کامل won’t، will not است.', true),
          tf('b6', 'جمله‌ی «It will to rain.» درست است.', false, 'بعد از will، to نمی‌آید.'),
          tf('b7', '«Probably» یعنی احتمالاً.', true),
          tf('b8', '«If» یعنی اگر.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('برنامه‌ی پیک‌نیک', 'درباره‌ی هوای فردا حرف بزن.', ['communication', 'weather'], 2, 4),
      {
        scenes: [
          {
            id: 'picnic',
            title: 'پیک‌نیک',
            emoji: '🧺',
            setting: 'با دوستت برای فردا پیک‌نیک برنامه می‌ریزی.',
            turns: [
              say('Nina', 'What’s the forecast for tomorrow?', 'پیش‌بینی هوای فردا چیست؟'),
              you('It will be sunny and warm.', [
                'It is be sunny and warm.',
                'برای پیش‌بینی: will be.',
              ]),
              say('Nina', 'Great! And if it rains?', 'عالی! و اگر باران ببارد؟'),
              you('If it rains, we’ll stay at home.', [
                'If it will rain, we’ll stay at home.',
                'بعد از if زمان حال می‌آید.',
              ]),
              say('Nina', 'OK. I’ll bring some sandwiches.', 'باشد. من ساندویچ می‌آورم.'),
              you('Thanks! I’ll bring the drinks.', [
                'Thanks! I’ll to bring the drinks.',
                'بعد از ’ll، to نمی‌آید.',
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
      meta('چالش: هوا', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'weather'], 3, 3),
      {
        questions: [
          qs('c1', 'umbrella', 'چتر', ['طوفان', 'دما', 'مه']),
          q('c2', 'If it ___ tomorrow, we’ll stay in.', 'rains', [
            'will rain',
            'rained',
            'is rain',
          ]),
          q('c3', 'I ___ be there at eight. I promise.', 'will', ['am', 'do', 'to']),
          q('c4', 'Which is correct?', 'She won’t come.', [
            'She won’t to come.',
            'She doesn’t will come.',
            'She wills not come.',
          ]),
          qs('c5', 'forecast', 'پیش‌بینی هوا', ['دما', 'طوفان', 'چتر']),
          qs('c6', 'probably', 'احتمالاً', ['قطعاً', 'هرگز', 'فردا']),
        ],
      },
    ),
  ],
};
