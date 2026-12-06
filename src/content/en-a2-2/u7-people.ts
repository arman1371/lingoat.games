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

const U = 'en-a2-2-people';

const looks = vocabList(U, 'ظاهر و شخصیت', [
  ['tall', 'قدبلند', '🧍'],
  ['short', 'کوتاه‌قد', '🧒'],
  ['slim', 'لاغر / خوش‌اندام', '🕴️'],
  ['young', 'جوان', '🧑'],
  ['elderly', 'سالمند', '🧓'],
  ['friendly', 'خوش‌برخورد', '😊'],
  ['shy', 'خجالتی', '🙈'],
  ['funny', 'بامزه', '😄'],
  ['kind', 'مهربان', '💗'],
  ['serious', 'جدی', '😐'],
  ['clever', 'باهوش', '🧠'],
  ['honest', 'صادق', '🤞'],
]);

const manner = vocabList(U, 'قید حالت و رفتار', [
  ['quickly', 'سریع', '⚡'],
  ['slowly', 'آهسته', '🐢'],
  ['carefully', 'با دقت', '🔍'],
  ['quietly', 'آرام و بی‌صدا', '🤫'],
  ['loudly', 'بلند', '📢'],
  ['well', 'خوب', '👍'],
  ['badly', 'بد', '👎'],
  ['hard', 'سخت / زیاد', '💪'],
  ['politely', 'مؤدبانه', '🙏'],
  ['happily', 'با خوشحالی', '😃'],
  ['person', 'آدم', '🧑'],
  ['character', 'شخصیت', '🎭'],
]);

const all = [...looks, ...manner];

export const people: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 7,
    title: 'People and character',
    subtitle: 'توصیف آدم‌ها، who / which / that و قید حالت',
    emoji: '🧑‍🤝‍🧑',
    goals: [
      'ظاهر و شخصیت آدم‌ها را توصیف کنم',
      'با who و which جمله را کامل‌تر کنم',
      'بگویم کسی کاری را چطور انجام می‌دهد',
    ],
    grammar: ['who / which / that', 'قید حالت (-ly)', 'good / well'],
    vocabFields: ['ظاهر و شخصیت', 'قید حالت و رفتار'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'describing-people', {
      a: { title: 'ظاهر و شخصیت', description: 'قد، اخلاق و رفتار.', words: looks },
      b: { title: 'قید حالت', description: 'کاری را چطور انجام می‌دهیم.', words: manner },
      listen: [
        'tall',
        'friendly',
        'shy',
        'honest',
        'quickly',
        'carefully',
        'politely',
        'character',
      ],
      spell: [
        ['unscramble', 'friendly', 'خوش‌برخورد', '😊'],
        ['unscramble', 'honest', 'صادق', '🤞'],
        ['type', 'kind', 'مهربان', '💗'],
        ['type', 'shy', 'خجالتی', '🙈'],
        ['type', 'slowly', 'آهسته', '🐢'],
        ['type', 'loudly', 'بلند', '📢'],
      ],
    }),

    activity(
      U,
      'sort-who-which',
      'sortit',
      meta('who یا which؟', 'جمله‌ها را دسته‌بندی کن.', ['grammar', 'en-relative-clauses'], 1, 3),
      {
        instruction: 'این جمله درباره‌ی آدم است یا چیز؟',
        buckets: [
          { id: 'who', label: 'who (آدم)', emoji: '🧑' },
          { id: 'which', label: 'which (چیز)', emoji: '📦' },
        ],
        items: cards('c', [
          ['a teacher who helps students', 'who', 'معلمی که به دانش‌آموزان کمک می‌کند'],
          ['a friend who lives next door', 'who', 'دوستی که همسایه است'],
          ['a man who works hard', 'who', 'مردی که سخت کار می‌کند'],
          ['a bag which is very heavy', 'which', 'کیفی که خیلی سنگین است'],
          ['a phone which costs a lot', 'which', 'گوشی‌ای که گران است'],
          ['a city which has many parks', 'which', 'شهری که پارک‌های زیادی دارد'],
        ]),
      },
    ),

    activity(
      U,
      'gap-relative',
      'gapfill',
      meta('who، which، that', 'جمله را کامل کن.', ['grammar', 'en-relative-clauses'], 2, 4),
      {
        items: [
          g(
            'g1',
            'She is a woman ___ works in a hospital.',
            'who',
            [
              ['which', 'برای آدم، who می‌گوییم.'],
              ['what', 'what ضمیر موصولی نیست؛ who می‌گوییم.'],
            ],
            'او زنی است که در بیمارستان کار می‌کند.',
          ),
          g(
            'g2',
            'This is the book ___ I love.',
            'which',
            [
              ['who', 'who برای آدم است؛ book چیز است.'],
              ['whose', 'whose مالکیت را نشان می‌دهد؛ اینجا which یا that می‌خواهیم.'],
            ],
            'این کتابی است که دوستش دارم.',
          ),
          g(
            'g3',
            'He is a person ___ always tells the truth.',
            'that',
            [
              ['what', 'what ضمیر موصولی نیست؛ that یا who بگذار.'],
              ['where', 'where برای مکان است.'],
            ],
            'او کسی است که همیشه راست می‌گوید.',
          ),
          g(
            'g4',
            'He speaks ___.',
            'quietly',
            [
              ['quiet', 'برای فعل قید لازم است: quietly.'],
              ['quietness', 'اسم نیست؛ قید می‌خواهیم: quietly.'],
            ],
            'او آهسته و بی‌صدا حرف می‌زند.',
          ),
          g(
            'g5',
            'She plays tennis very ___.',
            'well',
            [
              ['good', 'قید good، well است.'],
              ['goodly', 'قید good، well است.'],
            ],
            'او تنیس را خیلی خوب بازی می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('توصیف آدم‌ها', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-adverbs-manner'], 2, 4),
      {
        items: [
          sent('s1', 'او پسری است که خیلی بامزه است.', [
            'He',
            'is',
            'a',
            'boy',
            'who',
            'is',
            'very',
            'funny.',
          ]),
          sent('s2', 'او رانندگی را با دقت انجام می‌دهد.', ['She', 'drives', 'carefully.']),
          sent('s3', 'من دوستی دارم که خجالتی است.', [
            'I',
            'have',
            'a',
            'friend',
            'who',
            'is',
            'shy.',
          ]),
          sent('s4', 'لطفاً بلند صحبت نکن.', ['Please', 'don’t', 'speak', 'loudly.']),
          sent('s5', 'او آدم صادقی است.', ['He', 'is', 'an', 'honest', 'person.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز شخصیت', 'درست یا غلط؟', ['grammar', 'en-adverbs-manner'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «She speaks slowly.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «She speaks slow.» در انگلیسی استاندارد درست است.',
            false,
            'قید حالت معمولاً -ly می‌گیرد: slowly.',
          ),
          tf('b3', 'جمله‌ی «He plays well.» درست است.', true),
          tf('b4', 'جمله‌ی «He plays good.» درست است.', false, 'قید good، well است.'),
          tf('b5', 'جمله‌ی «A man who helps people.» درست است.', true),
          tf('b6', 'جمله‌ی «A man which helps people.» درست است.', false, 'برای آدم who می‌گوییم.'),
          tf('b7', '«Shy» یعنی خجالتی.', true),
          tf('b8', '«Honest» یعنی مهربان.', false, 'honest یعنی صادق.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('کسی را توصیف کن', 'شخصیت همکارت را بگو.', ['communication', 'describing-people'], 2, 4),
      {
        scenes: [
          {
            id: 'describe',
            title: 'همکار تازه',
            emoji: '🧑‍💼',
            setting: 'از همکار جدید حرف می‌زنید.',
            turns: [
              say('Mina', 'Do you know the new colleague?', 'همکار جدید را می‌شناسی؟'),
              you(
                'Yes, he is the man who sits next to the window.',
                ['Yes, he is the man which sits next to the window.', 'برای آدم who می‌گوییم.'],
                ['Yes, he is the man who sit next to the window.', 'با he فعل s می‌گیرد: sits.'],
              ),
              say('Mina', 'What is he like?', 'چه شخصیتی دارد؟'),
              you('He is very friendly and he works carefully.', [
                'He is very friendly and he works careful.',
                'برای فعل قید لازم است: carefully.',
              ]),
              say('Mina', 'Is he shy?', 'خجالتی است؟'),
              you('A little. He speaks quietly, but he is kind.', [
                'A little. He speaks quiet.',
                'قید می‌خواهیم: quietly.',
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
        'چالش: توصیف',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'describing-people'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'friendly', 'خوش‌برخورد', ['خجالتی', 'جدی', 'قدبلند']),
          qs('c2', 'carefully', 'با دقت', ['سریع', 'بلند', 'مؤدبانه']),
          q('c3', 'This is the girl ___ won the race.', 'who', ['which', 'what', 'whose to']),
          q('c4', 'He drives ___.', 'badly', ['bad', 'badness', 'worse']),
          q('c5', 'Which is correct?', 'She sings beautifully.', [
            'She sings beautiful.',
            'She beautifully sing.',
            'She sings beauty.',
          ]),
          q('c6', 'A person who never lies is …', 'honest', ['shy', 'lazy', 'slim']),
        ],
      },
    ),
  ],
};
