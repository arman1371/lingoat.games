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

const U = 'en-a1-2-weather';

const weatherWords = vocabList(U, 'هوا', [
  ['sunny', 'آفتابی', '☀️'],
  ['cloudy', 'ابری', '☁️'],
  ['rainy', 'بارانی', '🌧️'],
  ['windy', 'بادی', '💨'],
  ['snowy', 'برفی', '🌨️'],
  ['foggy', 'مه‌آلود', '🌫️'],
  ['hot', 'گرم (داغ)', '🥵'],
  ['warm', 'گرم (ملایم)', '🌤️'],
  ['cool', 'خنک', '🌬️'],
  ['cold', 'سرد', '🥶'],
  ['storm', 'طوفان', '⛈️'],
  ['weather', 'آب‌وهوا', '🌍'],
]);

const seasons = vocabList(U, 'فصل‌ها و وسایل', [
  ['spring', 'بهار', '🌸'],
  ['summer', 'تابستان', '🏖️'],
  ['autumn', 'پاییز', '🍂'],
  ['winter', 'زمستان', '⛄'],
  ['rain', 'باران', '🌦️'],
  ['snow', 'برف', '❄️'],
  ['umbrella', 'چتر', '☂️'],
  ['sunglasses', 'عینک آفتابی', '🕶️'],
  ['degrees', 'درجه', '🌡️'],
  ['holiday', 'تعطیلات', '🧳'],
  ['beach', 'ساحل', '🏝️'],
  ['mountain', 'کوه', '⛰️'],
]);

const all = [...weatherWords, ...seasons];

export const weather: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 4,
    title: 'Weather & seasons',
    subtitle: 'هوا، فصل‌ها و حال استمراری',
    emoji: '⛅',
    goals: ['هوا را توصیف کنم', 'بگویم الان چه کاری انجام می‌شود', 'درباره‌ی فصل‌ها حرف بزنم'],
    grammar: ['am / is / are + -ing'],
    vocabFields: ['هوا', 'فصل‌ها و وسایل'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'weather', {
      a: { title: 'هوا', description: 'آسمان و دما.', words: weatherWords },
      b: { title: 'فصل‌ها', description: 'فصل‌ها و وسایل هوا.', words: seasons },
      listen: ['sunny', 'rainy', 'windy', 'cold', 'summer', 'winter', 'umbrella', 'beach'],
      spell: [
        ['unscramble', 'summer', 'تابستان', '🏖️'],
        ['unscramble', 'winter', 'زمستان', '⛄'],
        ['type', 'rain', 'باران', '🌦️'],
        ['type', 'snow', 'برف', '❄️'],
        ['type', 'sunny', 'آفتابی', '☀️'],
        ['type', 'storm', 'طوفان', '⛈️'],
      ],
    }),

    activity(
      U,
      'sort-season',
      'sortit',
      meta('کدام فصل؟', 'هوا را به فصلش ببر.', ['vocabulary', 'weather'], 1, 3),
      {
        instruction: 'این هوا بیشتر مال کدام فصل است؟',
        buckets: [
          { id: 'summer', label: 'تابستان', emoji: '🏖️' },
          { id: 'winter', label: 'زمستان', emoji: '⛄' },
        ],
        items: cards('c', [
          ['It’s hot.', 'summer', 'هوا گرم است.'],
          ['It’s sunny.', 'summer', 'هوا آفتابی است.'],
          ['We’re at the beach.', 'summer', 'ما در ساحل هستیم.'],
          ['It’s snowing.', 'winter', 'برف می‌بارد.'],
          ['It’s very cold.', 'winter', 'هوا خیلی سرد است.'],
          ['I’m wearing a scarf.', 'winter', 'شال‌گردن پوشیده‌ام.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-continuous',
      'gapfill',
      meta(
        'حال استمراری',
        'am، is یا are + -ing را کامل کن.',
        ['grammar', 'en-present-continuous'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It ___ today.',
            'is raining',
            [
              ['rains', 'برای همین الان از be + -ing استفاده کن.'],
              ['is rain', 'بعد از is باید -ing بیاید.'],
            ],
            'امروز باران می‌بارد.',
          ),
          g(
            'g2',
            'I ___ a book now.',
            'am reading',
            [
              ['read', 'برای همین الان be + -ing لازم است.'],
              ['is reading', 'با I باید am بگذاری.'],
            ],
            'الان دارم کتاب می‌خوانم.',
          ),
          g(
            'g3',
            'They ___ football in the park.',
            'are playing',
            [
              ['is playing', 'با they باید are بگذاری.'],
              ['are play', 'بعد از are باید -ing بیاید.'],
            ],
            'آن‌ها در پارک فوتبال بازی می‌کنند.',
          ),
          g(
            'g4',
            '___ she cooking dinner?',
            'Is',
            [
              ['Does', 'با -ing باید be بیاید.'],
              ['Are', 'با she باید is بگذاری.'],
            ],
            'او دارد شام می‌پزد؟',
          ),
          g(
            'g5',
            'We ___ at home today.',
            'aren’t working',
            [
              ['don’t working', 'با -ing باید aren’t بگذاری.'],
              ['isn’t working', 'با we باید aren’t بگذاری.'],
            ],
            'امروز در خانه کار نمی‌کنیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-simple-continuous',
      'sortit',
      meta('عادت یا همین الان؟', 'ساده یا استمراری؟', ['grammar', 'en-present-continuous'], 2, 3),
      {
        instruction: 'این جمله عادت را می‌گوید یا کاری را که همین الان انجام می‌شود؟',
        buckets: [
          { id: 'habit', label: 'عادت', emoji: '🔁' },
          { id: 'now', label: 'همین الان', emoji: '⏱️' },
        ],
        items: cards('d', [
          ['I walk to work every day.', 'habit', 'هر روز پیاده سر کار می‌روم.'],
          ['She usually drinks tea.', 'habit', 'او معمولاً چای می‌خورد.'],
          ['It never snows here.', 'habit', 'اینجا هرگز برف نمی‌بارد.'],
          ['I am walking in the rain.', 'now', 'دارم زیر باران راه می‌روم.'],
          ['She is drinking tea now.', 'now', 'او الان چای می‌خورد.'],
          ['Look! It is snowing.', 'now', 'ببین! برف می‌بارد.'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های هوا', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-present-continuous'], 2, 4),
      {
        items: [
          sent('s1', 'امروز هوا چطور است؟', ['What', 'is', 'the', 'weather', 'like', 'today?']),
          sent('s2', 'باران می‌بارد.', ['It', 'is', 'raining.'], { extra: ['rains'] }),
          sent('s3', 'من چتر دارم.', ['I', 'have', 'an', 'umbrella.']),
          sent('s4', 'بچه‌ها در برف بازی می‌کنند.', [
            'The',
            'children',
            'are',
            'playing',
            'in',
            'the',
            'snow.',
          ]),
          sent('s5', 'تو چه کار می‌کنی؟', ['What', 'are', 'you', 'doing?']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز هوا', 'درست یا غلط؟', ['grammar', 'en-present-continuous'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «It is raining.» درست است.', true),
          tf('b2', 'جمله‌ی «It raining.» درست است.', false, 'فعل be لازم است: It is raining.'),
          tf('b3', 'جمله‌ی «I am playing now.» درست است.', true),
          tf('b4', 'جمله‌ی «I playing now.» درست است.', false, 'با I باید am بگذاری.'),
          tf('b5', '«Winter» یعنی زمستان.', true),
          tf('b6', 'جمله‌ی «They is working.» درست است.', false, 'با they باید are بگذاری.'),
          tf('b7', 'جمله‌ی «Are you sleeping?» درست است.', true),
          tf('b8', 'جمله‌ی «She makeing tea.» درست است.', false, 'e حذف می‌شود: making.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'تلفن از تعطیلات',
        'با دوستت درباره‌ی هوا حرف می‌زنی.',
        ['communication', 'weather'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'phone',
            title: 'تعطیلات',
            emoji: '🏝️',
            setting: 'دوستت از ساحل زنگ می‌زند.',
            turns: [
              say(
                'Sam',
                'Hi! I’m at the beach. It’s sunny and warm.',
                'سلام! من در ساحل هستم. هوا آفتابی و گرم است.',
              ),
              you(
                'Great! What are you doing?',
                ['Great! What do you doing?', 'برای همین الان: What are you doing?'],
                ['Great! What you are doing?', 'در سؤال، are پیش از you می‌آید.'],
              ),
              say(
                'Sam',
                'I’m swimming and my sister is reading a book.',
                'شنا می‌کنم و خواهرم کتاب می‌خواند.',
              ),
              you('Lucky you! It is raining here.', [
                'Lucky you! It rains here now.',
                'برای همین الان: It is raining.',
              ]),
              say('Sam', 'Oh no! Take an umbrella!', 'وای نه! چتر ببر!'),
              you('Yes, I’m taking one now.', [
                'Yes, I take one now.',
                'برای همین الان: I’m taking.',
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
      meta('چالش: هوا و فصل‌ها', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'weather'], 3, 3),
      {
        questions: [
          qs('c1', 'cloudy', 'ابری', ['آفتابی', 'بادی', 'برفی']),
          q('c2', 'Look! It ___.', 'is snowing', ['snows', 'snowing', 'are snowing']),
          q('c3', 'We ___ TV at the moment.', 'are watching', ['watching', 'watch', 'is watching']),
          q('c4', 'Which question is correct?', 'Is he running?', [
            'Does he running?',
            'He is run?',
            'Is he runs?',
          ]),
          q('c5', 'Which negative sentence is correct?', 'I’m not working today.', [
            'I not working today.',
            'I don’t working today.',
            'I’m not work today.',
          ]),
          q('c6', 'فصل بعد از تابستان؟', 'autumn', ['spring', 'winter', 'beach']),
        ],
      },
    ),
  ],
};
