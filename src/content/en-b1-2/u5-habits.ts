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

const U = 'en-b1-2-habits';

const verbList = vocabList(U, 'فعل‌ها و تصمیم‌ها', [
  ['decide', 'تصمیم گرفتن', '🎯'],
  ['manage', 'موفق شدن (به کاری)', '🏅'],
  ['avoid', 'پرهیز کردن', '🚧'],
  ['put off', 'عقب انداختن', '⏳'],
  ['consider', 'در نظر گرفتن', '🧐'],
  ['dare', 'جرئت کردن', '🦁'],
  ['pretend', 'وانمود کردن', '🎭'],
  ['fancy', 'دلش خواستن (بریتانیایی)', '😋'],
  ['can’t stand', 'تحمل نکردن', '🙉'],
  ['look forward to', 'مشتاقانه منتظر بودن', '🤩'],
  ['keep on', 'ادامه دادن', '🔁'],
  ['cut down', 'کم کردن', '✂️'],
]);

const lifestyleList = vocabList(U, 'عادت و سبک زندگی', [
  ['addiction', 'اعتیاد', '📵'],
  ['lifestyle', 'سبک زندگی', '🌿'],
  ['junk food', 'خوراکی ناسالم', '🍟'],
  ['fitness', 'تناسب اندام', '🏋️'],
  ['screen time', 'زمان نگاه کردن به صفحه', '📱'],
  ['willpower', 'اراده', '🧠'],
  ['bad habit', 'عادت بد', '🚬'],
  ['meditate', 'مدیتیشن کردن', '🧘'],
  ['hike', 'کوه‌پیمایی کردن', '🥾'],
  ['stretch', 'کشش دادن', '🤸'],
  ['workout', 'تمرین ورزشی', '💪'],
  ['motivation', 'انگیزه', '🔥'],
]);

const all = [...verbList, ...lifestyleList];

export const habits: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 5,
    title: 'Stop, try, remember',
    subtitle: 'عادت و تصمیم: gerund یا infinitive، stop / remember / try',
    emoji: '🏃',
    goals: [
      'بدانم کدام فعل‌ها -ing و کدام‌ها to + فعل می‌گیرند',
      'معنی stop، remember و try را با -ing و to فرق بگذارم',
      'از want / tell / let / make + مفعول درست استفاده کنم',
    ],
    grammar: [
      'verb + -ing',
      'verb + to',
      'stop / remember / try',
      'verb + object + (to) infinitive',
    ],
    vocabFields: ['فعل‌ها و تصمیم‌ها', 'عادت و سبک زندگی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'health-fitness', {
      a: { title: 'فعل‌ها و تصمیم‌ها', description: 'تصمیم، پرهیز و تحمل.', words: verbList },
      b: { title: 'عادت و سبک زندگی', description: 'ورزش، اراده و عادت بد.', words: lifestyleList },
      listen: [
        'decide',
        'avoid',
        'consider',
        'pretend',
        'addiction',
        'lifestyle',
        'willpower',
        'motivation',
      ],
      spell: [
        ['unscramble', 'decide', 'تصمیم گرفتن', '🎯'],
        ['unscramble', 'lifestyle', 'سبک زندگی', '🌿'],
        ['type', 'avoid', 'پرهیز کردن', '🚧'],
        ['type', 'hike', 'کوه‌پیمایی کردن', '🥾'],
        ['type', 'fitness', 'تناسب اندام', '🏋️'],
        ['type', 'stretch', 'کشش دادن', '🤸'],
      ],
    }),

    activity(
      U,
      'sort-pattern',
      'sortit',
      meta(
        '-ing یا to؟',
        'بعد از فعل کدام شکل می‌آید؟',
        ['grammar', 'en-b12-gerund-infinitive'],
        1,
        3,
      ),
      {
        instruction: 'بعد از فعل اصلی این جمله، -ing می‌آید یا to + فعل ساده؟',
        buckets: [
          { id: 'ing', label: 'فعل + -ing', emoji: '🔤' },
          { id: 'to', label: 'فعل + to + ساده', emoji: '➡️' },
        ],
        items: cards('c', [
          ['I enjoy swimming.', 'ing', 'از شنا کردن لذت می‌برم.'],
          ['I decided to leave.', 'to', 'تصمیم گرفتم بروم.'],
          ['She avoids eating sugar.', 'ing', 'او از شکر خوردن پرهیز می‌کند.'],
          ['He wants to travel.', 'to', 'او می‌خواهد سفر کند.'],
          ['We finished working at six.', 'ing', 'ساعت شش کارمان را تمام کردیم.'],
          ['They hope to win.', 'to', 'آن‌ها امیدوارند ببرند.'],
          ['I don’t mind waiting.', 'ing', 'از منتظر ماندن ناراحت نمی‌شوم.'],
          ['She promised to help.', 'to', 'او قول داد کمک کند.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-pattern',
      'gapfill',
      meta(
        'فعل + -ing یا to',
        'شکل درست فعل دوم را انتخاب کن.',
        ['grammar', 'en-b12-gerund-infinitive'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I enjoy ___ in the sea.',
            'swimming',
            [
              ['to swim', 'بعد از enjoy فعل با -ing می‌آید: enjoy swimming.'],
              ['swim', 'بعد از enjoy فعل ساده نمی‌آید؛ -ing لازم است.'],
            ],
            'از شنا کردن در دریا لذت می‌برم.',
          ),
          g(
            'g2',
            'She decided ___ a new job.',
            'to look for',
            [
              ['looking for', 'بعد از decide، to + فعل ساده می‌آید.'],
              ['look for', 'بعد از decide باید to بیاید: decided to look for.'],
            ],
            'او تصمیم گرفت دنبال شغل جدیدی بگردد.',
          ),
          g(
            'g3',
            'We can’t afford ___ a new car.',
            'to buy',
            [
              ['buying', 'بعد از afford، to + فعل ساده می‌آید.'],
              ['buy', 'بعد از afford باید to بیاید: afford to buy.'],
            ],
            'ما نمی‌توانیم هزینه‌ی خرید ماشین جدید را بدهیم.',
          ),
          g(
            'g4',
            'He avoids ___ junk food.',
            'eating',
            [
              ['to eat', 'بعد از avoid فعل با -ing می‌آید: avoid eating.'],
              ['eat', 'بعد از avoid فعل ساده نمی‌آید؛ -ing لازم است.'],
            ],
            'او از خوردن خوراکی ناسالم پرهیز می‌کند.',
          ),
          g(
            'g5',
            'I’m looking forward to ___ you.',
            'seeing',
            [
              ['see', 'در look forward to، کلمه‌ی to حرف اضافه است و بعدش -ing می‌آید.'],
              ['to see', 'to در look forward to حرف اضافه است؛ بعدش seeing بگو.'],
            ],
            'مشتاقانه منتظر دیدنت هستم.',
          ),
          g(
            'g6',
            'They managed ___ the exam.',
            'to pass',
            [
              ['passing', 'بعد از manage، to + فعل ساده می‌آید.'],
              ['pass', 'بعد از manage باید to بیاید: managed to pass.'],
            ],
            'آن‌ها موفق شدند در آزمون قبول شوند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-stop-remember',
      'gapfill',
      meta(
        'stop، remember و try',
        'معنی جمله تعیین می‌کند کدام شکل درست است.',
        ['grammar', 'en-b12-stop-remember'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I stopped ___ coffee last year, so now I drink tea.',
            'drinking',
            [
              [
                'to drink',
                'stop to drink یعنی «ایستادم تا بنوشم»؛ برای ترک عادت stop + -ing می‌گوییم.',
              ],
              ['drink', 'بعد از stop فعل ساده نمی‌آید؛ stop drinking.'],
            ],
            'پارسال نوشیدن قهوه را ترک کردم، پس حالا چای می‌خورم.',
          ),
          g(
            'g2',
            'We were walking, and we stopped ___ a coffee.',
            'to have',
            [
              ['having', 'stop + -ing یعنی ترک کردن؛ برای «ایستادیم تا …» stop + to + فعل.'],
              ['have', 'برای هدف باید to بیاید: stopped to have.'],
            ],
            'داشتیم قدم می‌زدیم و ایستادیم تا قهوه‌ای بخوریم.',
          ),
          g(
            'g3',
            'Remember ___ the door when you leave!',
            'to lock',
            [
              [
                'locking',
                'remember + -ing به کاری اشاره دارد که قبلاً انجام شده؛ برای کاری که باید بکنی remember to.',
              ],
              ['lock', 'بعد از remember باید to بیاید: remember to lock.'],
            ],
            'یادت باشد وقتی می‌روی در را قفل کنی!',
          ),
          g(
            'g4',
            'I remember ___ him at the party last year.',
            'meeting',
            [
              [
                'to meet',
                'remember + to یعنی «یادم می‌ماند انجام بدهم»؛ برای خاطره‌ی گذشته remember + -ing.',
              ],
              ['meet', 'بعد از remember فعل ساده نمی‌آید؛ remember meeting.'],
            ],
            'یادم است پارسال او را در مهمانی دیدم.',
          ),
          g(
            'g5',
            'Sorry, I can’t talk now. I’m trying ___ a report.',
            'to finish',
            [
              ['finishing', 'try + -ing یعنی امتحان کردن؛ برای تلاش کردن try + to + فعل.'],
              ['finish', 'بعد از try باید to یا -ing بیاید؛ اینجا «تلاش می‌کنم»: to finish.'],
            ],
            'ببخشید، الان نمی‌توانم صحبت کنم. دارم تلاش می‌کنم گزارشی را تمام کنم.',
          ),
          g(
            'g6',
            'My back hurts. Why don’t you try ___ yoga?',
            'doing',
            [
              ['to do', 'try to do یعنی تلاش کردن؛ برای امتحان کردن چیزی (آزمایش) try + -ing.'],
              ['do', 'بعد از try فعل ساده نمی‌آید؛ try doing.'],
            ],
            'کمرم درد می‌کند. چرا یوگا را امتحان نمی‌کنی؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-object',
      'gapfill',
      meta('مفعول + فعل', 'to را بگذار یا بردار.', ['grammar', 'en-b12-gerund-infinitive'], 2, 4),
      {
        items: [
          g(
            'g1',
            'My parents want me ___ a doctor.',
            'to become',
            [
              ['become', 'بعد از want + مفعول، to + فعل ساده می‌آید.'],
              ['becoming', 'بعد از want + مفعول، -ing نمی‌آید؛ to become.'],
            ],
            'پدر و مادرم می‌خواهند من دکتر شوم.',
          ),
          g(
            'g2',
            'The teacher made us ___ the text again.',
            'read',
            [
              ['to read', 'بعد از make + مفعول فعل ساده بدون to می‌آید.'],
              ['reading', 'بعد از make + مفعول فعل ساده بدون to می‌آید.'],
            ],
            'معلم ما را مجبور کرد متن را دوباره بخوانیم.',
          ),
          g(
            'g3',
            'She let me ___ her car.',
            'borrow',
            [
              ['to borrow', 'بعد از let + مفعول فعل ساده بدون to می‌آید.'],
              ['borrowing', 'بعد از let + مفعول فعل ساده بدون to می‌آید.'],
            ],
            'او اجازه داد ماشینش را قرض بگیرم.',
          ),
          g(
            'g4',
            'The doctor advised him ___ more exercise.',
            'to do',
            [
              ['do', 'بعد از advise + مفعول، to + فعل ساده می‌آید.'],
              ['doing', 'وقتی بعد از advise مفعول (him) هست، to + فعل ساده می‌آید.'],
            ],
            'دکتر به او توصیه کرد ورزش بیشتری بکند.',
          ),
          g(
            'g5',
            'They don’t allow people ___ here.',
            'to park',
            [
              ['park', 'بعد از allow + مفعول، to + فعل ساده می‌آید.'],
              ['parking', 'وقتی بعد از allow مفعول (people) هست، to + فعل ساده می‌آید.'],
            ],
            'آن‌ها اجازه نمی‌دهند مردم اینجا پارک کنند.',
          ),
          g(
            'g6',
            'It’s too cold ___ outside.',
            'to sit',
            [
              ['sitting', 'بعد از صفت + too، to + فعل ساده می‌آید.'],
              ['sit', 'بعد از too cold باید to بیاید: too cold to sit.'],
            ],
            'هوا برای نشستن بیرون خیلی سرد است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های عادت',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-gerund-infinitive'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'از شنا کردن لذت می‌برم.', ['I', 'enjoy', 'swimming.'], { extra: ['to'] }),
          sent('s2', 'او تصمیم گرفت شغل جدیدی پیدا کند.', [
            'She',
            'decided',
            'to',
            'find',
            'a',
            'new',
            'job.',
          ]),
          sent('s3', 'من سیگار کشیدن را ترک کردم.', ['I', 'stopped', 'smoking.'], {
            extra: ['to'],
          }),
          sent('s4', 'ما ایستادیم تا قهوه بخوریم.', [
            'We',
            'stopped',
            'to',
            'have',
            'a',
            'coffee.',
          ]),
          sent('s5', 'مادرم می‌خواهد من دکتر شوم.', [
            'My',
            'mum',
            'wants',
            'me',
            'to',
            'be',
            'a',
            'doctor.',
          ]),
          sent(
            's6',
            'معلم ما را مجبور کرد متن را دوباره بخوانیم.',
            ['The', 'teacher', 'made', 'us', 'read', 'the', 'text', 'again.'],
            { extra: ['to'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز الگوی فعل', 'درست یا غلط؟', ['grammar', 'en-b12-gerund-infinitive'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «I enjoy to read.» درست است.',
            false,
            'بعد از enjoy فعل با -ing می‌آید: I enjoy reading.',
          ),
          tf('b2', 'جمله‌ی «She wants to go home.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «He made me to laugh.» درست است.',
            false,
            'بعد از make + مفعول، فعل ساده می‌آید: He made me laugh.',
          ),
          tf(
            'b4',
            'جمله‌ی «I look forward to meet you.» درست است.',
            false,
            'در look forward to، کلمه‌ی to حرف اضافه است: look forward to meeting you.',
          ),
          tf('b5', 'جمله‌ی «I stopped smoking.» یعنی سیگار را ترک کردم.', true),
          tf('b6', 'جمله‌ی «I forgot to call her.» یعنی زنگ نزدم.', true),
          tf('b7', '«Willpower» یعنی اراده.', true),
          tf('b8', '«Put off» یعنی جلو انداختن.', false, 'put off یعنی عقب انداختن.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'عادت‌های سالم',
        'درباره‌ی عادت‌های سالم با دوستت حرف بزن.',
        ['communication', 'health-fitness'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'healthy-habits',
            title: 'عادت‌های سالم',
            emoji: '🏃',
            setting: 'دوستت می‌پرسد چطور خوش‌اندام مانده‌ای.',
            turns: [
              say('Lena', 'You look fit! What’s your secret?', 'خوش‌اندام شده‌ای! رازش چیست؟'),
              you(
                'I stopped eating junk food and started jogging.',
                [
                  'I stopped to eat junk food and started jogging.',
                  'stop to eat یعنی «ایستادم تا بخورم»؛ برای ترک کردن stop eating.',
                ],
                [
                  'I stopped eat junk food and started jogging.',
                  'بعد از stop برای ترک عادت -ing می‌آید: stop eating.',
                ],
              ),
              say(
                'Lena',
                'I want to start too, but I can’t stand getting up early.',
                'من هم می‌خواهم شروع کنم، ولی از زود بیدار شدن بدم می‌آید.',
              ),
              you(
                'Try going in the evening. I enjoy running after work.',
                [
                  'Try going in the evening. I enjoy to run after work.',
                  'بعد از enjoy فعل با -ing می‌آید: enjoy running.',
                ],
                [
                  'Try go in the evening. I enjoy running after work.',
                  'بعد از try باید -ing یا to + فعل بیاید، نه فعل ساده.',
                ],
              ),
              say(
                'Lena',
                'Good idea. Do you remember to stretch before you run?',
                'ایده‌ی خوبی است. یادت می‌ماند قبل از دویدن کشش بدهی؟',
              ),
              you(
                'Yes, I always remember to stretch. Once I forgot, and my leg hurt.',
                [
                  'Yes, I always remember to stretching. Once I forgot, and my leg hurt.',
                  'بعد از remember to فعل ساده می‌آید، نه -ing: remember to stretch.',
                ],
                [
                  'Yes, I always remember stretch. Once I forgot, and my leg hurt.',
                  'بعد از remember باید to یا -ing بیاید، نه فعل ساده.',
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
      meta(
        'چالش: عادت و سبک زندگی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'health-fitness'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'pretend', 'وانمود کردن', ['تصمیم گرفتن', 'عقب انداختن', 'ادامه دادن']),
          qs('c2', 'bad habit', 'عادت بد', ['سبک زندگی', 'اعتیاد', 'انگیزه']),
          q('c3', 'She avoids ___ late at night.', 'eating', ['to eat', 'eat', 'ate']),
          q('c4', 'We decided ___ a taxi.', 'to take', ['taking', 'take', 'took']),
          q('c5', 'I’m looking forward to ___ you.', 'seeing', ['see', 'to see', 'saw']),
          q('c6', 'He used to smoke, but he stopped ___ last year.', 'smoking', [
            'to smoke',
            'smoke',
            'to smoking',
          ]),
          q('c7', 'Don’t forget ___ the lights when you leave.', 'to turn off', [
            'turning off',
            'turn off',
            'turned off',
          ]),
          q('c8', 'The manager made them ___ overtime.', 'work', ['to work', 'working', 'worked']),
        ],
      },
    ),
  ],
};
