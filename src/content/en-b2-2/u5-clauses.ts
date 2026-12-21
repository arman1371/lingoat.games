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

const U = 'en-b2-2-clauses';

const societyList = vocabList(U, 'جامعه و شهروندی', [
  ['grassroots', 'مردمی، از پایه', '🌾'],
  ['marginalised', 'به حاشیه رانده‌شده', '↘️'],
  ['underprivileged', 'محروم', '🥺'],
  ['disparity', 'نابرابری، اختلاف فاحش', '⚖️'],
  ['cohesion', 'انسجام', '🧱'],
  ['advocate', 'مدافع، حمایت کردن', '📣'],
  ['activist', 'کنشگر', '✊'],
  ['philanthropy', 'نیکوکاری', '💝'],
  ['stakeholder', 'ذی‌نفع', '🎟️'],
  ['constituency', 'حوزه‌ی انتخابیه', '🗳️'],
  ['consensus', 'اجماع', '🤝'],
  ['inclusive', 'فراگیر', '🫂'],
]);

const peopleList = vocabList(U, 'آدم‌ها و رابطه‌ها', [
  ['acquaintance', 'آشنا', '👋'],
  ['confidant', 'همراز', '🤫'],
  ['mentor', 'مربی، راهنما', '🧭'],
  ['rival', 'رقیب', '🥊'],
  ['ally', 'متحد', '🤜'],
  ['sibling', 'خواهر یا برادر', '👧'],
  ['peer', 'همتا، هم‌سن و سال', '🧑‍🤝‍🧑'],
  ['protégé', 'شاگرد تحت‌حمایت', '🎓'],
  ['whistle-blower', 'افشاگر', '📯'],
  ['onlooker', 'تماشاگر', '👀'],
  ['newcomer', 'تازه‌وارد', '🧳'],
  ['outsider', 'غریبه، فرد خارج از جمع', '🚪'],
]);

const all = [...societyList, ...peopleList];

export const clauses: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 5,
    title: 'The one who …',
    subtitle: 'جمله‌واره‌ی وصفی و اسمی، حذف و جایگزینی: whom، whose، one/ones، so/not، do so',
    emoji: '🧵',
    goals: [
      'درباره‌ی جامعه و رابطه‌ی آدم‌ها حرف بزنم',
      'جمله‌واره‌ی وصفی پیشرفته بسازم (to whom، some of which، whose)',
      'جمله‌واره‌ی اسمی بسازم (what، whether، that، whatever)',
      'با one/ones، so/not و حذف از تکرار پرهیز کنم',
    ],
    grammar: ['advanced relative clauses', 'noun clauses', 'ellipsis and substitution'],
    vocabFields: ['جامعه و شهروندی', 'آدم‌ها و رابطه‌ها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'society-change', {
      a: {
        title: 'جامعه و شهروندی',
        description: 'واژه‌هایی برای حرف زدن درباره‌ی جامعه.',
        words: societyList,
      },
      b: {
        title: 'آدم‌ها و رابطه‌ها',
        description: 'از آشنا تا رقیب.',
        words: peopleList,
      },
      listen: [
        'grassroots',
        'marginalised',
        'disparity',
        'cohesion',
        'stakeholder',
        'confidant',
        'whistle-blower',
        'newcomer',
      ],
      spell: [
        ['unscramble', 'philanthropy', 'نیکوکاری', '💝'],
        ['unscramble', 'acquaintance', 'آشنا', '👋'],
        ['type', 'stakeholder', 'ذی‌نفع', '🎟️'],
        ['type', 'protégé', 'شاگرد تحت‌حمایت', '🎓'],
        ['type', 'consensus', 'اجماع', '🤝'],
        ['type', 'onlooker', 'تماشاگر', '👀'],
      ],
    }),

    activity(
      U,
      'sort-clause',
      'sortit',
      meta(
        'وصفی یا اسمی؟',
        'جمله‌واره اسمی را توضیح می‌دهد یا خودش نقش اسم دارد؟',
        ['grammar', 'en-b22-noun-clauses'],
        1,
        3,
      ),
      {
        instruction: 'جمله‌ی مشخص‌شده چه نقشی دارد؟',
        buckets: [
          { id: 'relative', label: 'وصفی (توضیح دهنده‌ی اسم)', emoji: '🏷️' },
          { id: 'noun', label: 'اسمی (خودش اسم است)', emoji: '🧱' },
        ],
        items: cards('c', [
          [
            'The woman who lives next door is a doctor.',
            'relative',
            'زنی که همسایه‌ی ماست پزشک است.',
          ],
          ['What she said surprised everyone.', 'noun', 'آنچه گفت همه را شگفت‌زده کرد.'],
          ['I don’t know whether he will come.', 'noun', 'نمی‌دانم می‌آید یا نه.'],
          ['The book that I borrowed was fascinating.', 'relative', 'کتابی که قرض گرفتم جذاب بود.'],
          ['That she was late didn’t bother us.', 'noun', 'اینکه دیر آمد ما را اذیت نکرد.'],
          [
            'The students, most of whom were foreign, applauded.',
            'relative',
            'دانشجوها، که بیشترشان خارجی بودند، تشویق کردند.',
          ],
          ['Whoever finishes first wins a prize.', 'noun', 'هرکس اول تمام کند جایزه می‌برد.'],
          [
            'The house in which we grew up was sold.',
            'relative',
            'خانه‌ای که در آن بزرگ شدیم فروخته شد.',
          ],
          [
            'The question is how we can afford it.',
            'noun',
            'مسئله این است که چطور از پس هزینه‌اش برآییم.',
          ],
          ['The reason why he left is unclear.', 'relative', 'دلیل رفتنش روشن نیست.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-relative',
      'gapfill',
      meta(
        'whom، whose، which',
        'ضمیر موصولی درست را برای جمله‌واره‌ی وصفی انتخاب کن.',
        ['grammar', 'en-b22-relative-advanced'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The colleague to ___ I sent the report has not replied.',
            'whom',
            [
              ['who', 'بعد از حرف اضافه (to) در نوشتار رسمی whom می‌آید، نه who.'],
              ['which', 'which برای چیزهاست؛ colleague آدم است.'],
              ['that', 'بعد از حرف اضافه that نمی‌آید.'],
            ],
            'همکاری که گزارش را برایش فرستادم هنوز جواب نداده است.',
          ),
          g(
            'g2',
            'She has two brothers, both of ___ are doctors.',
            'whom',
            [
              ['who', 'بعد از both of برای آدم whom می‌آید.'],
              ['which', 'which برای چیزهاست؛ brothers آدم‌اند.'],
              ['them', 'them ضمیر شخصی است و بند را به جمله‌ی قبلی وصل نمی‌کند.'],
            ],
            'او دو برادر دارد که هر دو پزشک‌اند.',
          ),
          g(
            'g3',
            'The author ___ novel won the prize is only twenty.',
            'whose',
            [
              ['who', 'who مالکیت را نشان نمی‌دهد؛ برای «رمانِ او» whose می‌گوییم.'],
              ['whom', 'whom مفعول است؛ اینجا مالکیت لازم است.'],
              ['which', 'which برای چیزهاست و مالکیت آدم را نشان نمی‌دهد.'],
            ],
            'نویسنده‌ای که رمانش جایزه گرفت فقط بیست‌ساله است.',
          ),
          g(
            'g4',
            'He passed the exam, ___ surprised everyone.',
            'which',
            [
              ['what', 'what بعد از ویرگول برای اشاره به کل جمله‌ی قبل نمی‌آید.'],
              ['that', 'بعد از ویرگول that نمی‌آید؛ which لازم است.'],
              ['who', 'who برای آدم است؛ اینجا به کل جمله اشاره می‌شود.'],
            ],
            'او امتحان را قبول شد، که همه را شگفت‌زده کرد.',
          ),
          g(
            'g5',
            'The village in ___ I grew up has changed completely.',
            'which',
            [
              ['that', 'بعد از حرف اضافه (in) that نمی‌آید؛ which لازم است.'],
              ['where', 'بعد از in دیگر where نمی‌آید.'],
              ['whom', 'whom برای آدم است؛ village مکان است.'],
            ],
            'روستایی که در آن بزرگ شدم کاملاً تغییر کرده است.',
          ),
          g(
            'g6',
            'Many of the guests, ___ had travelled from abroad, were exhausted.',
            'who',
            [
              ['whom', 'اینجا ضمیر فاعل جمله‌واره است (had travelled)؛ پس who.'],
              ['which', 'which برای چیزهاست؛ guests آدم‌اند.'],
              ['whose', 'whose مالکیت می‌رساند و اینجا لازم نیست.'],
            ],
            'بسیاری از مهمانان، که از خارج سفر کرده بودند، خسته بودند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-noun-clause',
      'gapfill',
      meta(
        'what، whether، that',
        'جمله‌واره‌ی اسمی را با حرف درست شروع کن.',
        ['grammar', 'en-b22-noun-clauses'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I can’t remember ___ I left my keys.',
            'where',
            [
              ['what', 'بعد از remember برای مکان where می‌آید.'],
              ['which', 'which برای انتخاب بین چند چیز است؛ مکان با where.'],
              ['who', 'who درباره‌ی آدم است، نه مکان.'],
            ],
            'یادم نمی‌آید کلیدهایم را کجا گذاشتم.',
          ),
          g(
            'g2',
            'The decision depends on ___ we can raise enough money.',
            'whether',
            [
              ['if', 'بعد از حرف اضافه (on) whether می‌آید، نه if.'],
              ['that', 'that بعد از حرف اضافه جمله‌واره‌ی اسمی نمی‌سازد.'],
              ['what', 'what مفعول یا فاعل می‌خواهد؛ اینجا «آیا» لازم است.'],
            ],
            'تصمیم بستگی به این دارد که بتوانیم پول کافی جمع کنیم یا نه.',
          ),
          g(
            'g3',
            '___ she was late didn’t bother anyone.',
            'That',
            [
              ['What', 'what به معنی «آنچه» است؛ اینجا «اینکه» لازم است.'],
              ['Which', 'which فاعل جمله‌واره را نمی‌سازد.'],
              ['If', 'if اول جمله‌ی اسمی فاعل نمی‌آید.'],
            ],
            'اینکه دیر آمد کسی را اذیت نکرد.',
          ),
          g(
            'g4',
            '___ you decide is entirely up to you.',
            'Whatever',
            [
              ['Whenever', 'Whenever یعنی «هر وقت» و مفعول decide نیست.'],
              ['Wherever', 'Wherever یعنی «هرجا»؛ اینجا «هرچه» لازم است.'],
              ['Whereas', 'Whereas حرف ربط تضاد است.'],
            ],
            'هرچه تصمیم بگیری کاملاً به خودت مربوط است.',
          ),
          g(
            'g5',
            'The fact ___ he had lied upset her deeply.',
            'that',
            [
              ['what', 'بعد از the fact برای توضیح محتوا that می‌آید.'],
              ['which', 'which اینجا توضیح محتوا نیست؛ that می‌خواهد.'],
              ['whether', 'whether یعنی «آیا» و با the fact معمولاً نمی‌آید.'],
            ],
            'اینکه دروغ گفته بود او را عمیقاً ناراحت کرد.',
          ),
          g(
            'g6',
            'I’m not sure ___ to do next.',
            'what',
            [
              ['that', 'that + مصدر درست نیست؛ what to do.'],
              ['whom', 'whom برای آدم است؛ اینجا «چه کاری» منظور است.'],
              ['whose', 'whose مالکیت است و اینجا معنی ندارد.'],
            ],
            'مطمئن نیستم بعدش چه کار کنم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-ellipsis',
      'gapfill',
      meta(
        'one، so، not، حذف',
        'از تکرار خودداری کن؛ جانشین مناسب را انتخاب کن.',
        ['grammar', 'en-b22-ellipsis-substitution'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I need a new phone. This ___ is too slow.',
            'one',
            [
              ['it', 'بعد از This برای جانشینی اسم one می‌آید.'],
              ['ones', 'phone مفرد است؛ پس one.'],
              ['that', 'بعد از This نمی‌آید.'],
            ],
            'یک گوشی جدید لازم دارم. این یکی خیلی کند است.',
          ),
          g(
            'g2',
            'Which shoes do you prefer, the red ___ or the black ones?',
            'ones',
            [
              ['one', 'shoes جمع است؛ پس ones.'],
              ['it', 'it جانشین اسم بعد از صفت نیست؛ ones لازم است.'],
              ['them', 'them بعد از the red نمی‌آید.'],
            ],
            'کدام کفش‌ها را ترجیح می‌دهی، قرمزها یا مشکی‌ها؟',
          ),
          g(
            'g3',
            'Will it rain during the picnic? — I hope ___; I don’t want to get wet.',
            'not',
            [
              ['so', 'I hope so یعنی «امیدوارم باشد»، ولی او نمی‌خواهد خیس شود.'],
              ['no', 'I hope no نادرست است؛ می‌گوییم I hope not.'],
              ['it', 'I hope it نمی‌تواند جمله‌ی کوتاه شده باشد.'],
            ],
            'آیا در پیک‌نیک باران می‌آید؟ امیدوارم نه؛ نمی‌خواهم خیس شوم.',
          ),
          g(
            'g4',
            'You can come with us if you want ___.',
            'to',
            [
              ['it', 'بعد از want برای حذف فعل باید to بماند.'],
              ['so', 'so بعد از want به این شکل نمی‌آید.'],
              ['that', 'that جانشین مصدر نیست.'],
            ],
            'اگر بخواهی می‌توانی با ما بیایی.',
          ),
          g(
            'g5',
            'Tom said he would help us, and he ___.',
            'did',
            [
              ['does', 'ماجرا گذشته است؛ پس did.'],
              ['has', 'has به اسم مفعول احتیاج دارد و اینجا حذف شده است.'],
              ['was', 'was برای فعل help درست نیست؛ did می‌آید.'],
            ],
            'تام گفت به ما کمک می‌کند، و کرد.',
          ),
          g(
            'g6',
            'Is the exam difficult? — If ___, I’ll need to study harder.',
            'so',
            [
              ['it', 'عبارت ثابت If so است.'],
              ['yes', 'عبارت ثابت If so است.'],
              ['that', 'عبارت ثابت If so است.'],
            ],
            'امتحان سخت است؟ اگر این‌طور است، باید بیشتر بخوانم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌واره‌ها',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b22-relative-advanced'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'مردی که دخترش اینجا کار می‌کند همسایه‌ی ماست.', [
            'The',
            'man',
            'whose',
            'daughter',
            'works',
            'here',
            'is',
            'our',
            'neighbour.',
          ]),
          sent(
            's2',
            'چند دانشجو، که بیشترشان خارجی بودند، غایب بودند.',
            ['Several', 'students,', 'most', 'of', 'whom', 'were', 'foreign,', 'were', 'absent.'],
            { extra: ['who'] },
          ),
          sent('s3', 'هر تصمیمی بگیری برای من خوب است.', [
            'Whatever',
            'you',
            'decide',
            'is',
            'fine',
            'with',
            'me.',
          ]),
          sent('s4', 'مسئله این است که می‌توانیم هزینه‌اش را بدهیم یا نه.', [
            'The',
            'question',
            'is',
            'whether',
            'we',
            'can',
            'afford',
            'it.',
          ]),
          sent('s5', 'اگر بخواهی می‌توانی با ما بیایی.', [
            'You',
            'can',
            'come',
            'with',
            'us',
            'if',
            'you',
            'want',
            'to.',
          ]),
          sent('s6', 'امتحان را قبول نشدم، که همه را شگفت‌زده کرد.', [
            'I',
            'didn’t',
            'pass',
            'the',
            'test,',
            'which',
            'surprised',
            'everyone.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز جمله‌واره', 'درست یا غلط؟', ['grammar', 'en-b22-relative-advanced'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «The woman to whom I spoke was friendly.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «The woman to who I spoke was friendly.» درست است.',
            false,
            'بعد از حرف اضافه (to) در نوشتار رسمی whom می‌آید.',
          ),
          tf(
            'b3',
            'جمله‌ی «He passed, that surprised us.» درست است.',
            false,
            'برای اشاره به کل جمله بعد از ویرگول which می‌گوییم: He passed, which surprised us.',
          ),
          tf('b4', 'جمله‌ی «I hope not.» یعنی «امیدوارم این‌طور نباشد».', true),
          tf('b5', 'در «the old one» کلمه‌ی one می‌تواند جای یک اسم مفرد مثل car بنشیند.', true),
          tf(
            'b6',
            'جمله‌ی «The author whom book won the prize is young.» درست است.',
            false,
            'برای مالکیت whose می‌گوییم: The author whose book …',
          ),
          tf('b7', 'عبارت if so یعنی «اگر این‌طور است».', true),
          tf(
            'b8',
            'جمله‌ی «What she said it surprised everyone.» درست است.',
            false,
            'What she said خودش فاعل است و ضمیر it اضافه است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'در مراسم محله',
        'درباره‌ی یکی از همسایه‌ها حرف بزن.',
        ['communication', 'society-change'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'neighbourhood',
            title: 'جشن محله',
            emoji: '🏘️',
            setting: 'در جشن محله با Nora درباره‌ی یک همسایه حرف می‌زنی.',
            turns: [
              say(
                'Nora',
                'Is that the man you complained about?',
                'این همان مردی است که ازش شکایت کردی؟',
              ),
              you(
                'Yes, he’s the neighbour whose dog barks all night.',
                [
                  'Yes, he’s the neighbour who dog barks all night.',
                  'برای مالکیت (سگِ او) whose می‌گوییم، نه who.',
                ],
                [
                  'Yes, he’s the neighbour which dog barks all night.',
                  'which برای چیزهاست؛ برای آدم whose می‌گوییم.',
                ],
              ),
              say('Nora', 'Did he say sorry?', 'عذرخواهی کرد؟'),
              you(
                'No, he didn’t, which annoyed me.',
                [
                  'No, he didn’t, that annoyed me.',
                  'بعد از ویرگول برای اشاره به کل جمله which می‌آید.',
                ],
                [
                  'No, he didn’t, what annoyed me.',
                  'what به این شکل بعد از ویرگول نمی‌آید؛ which لازم است.',
                ],
              ),
              say('Nora', 'Do you want me to talk to him?', 'می‌خواهی من با او صحبت کنم؟'),
              you(
                'Thanks, but I’ll do it myself if I have to.',
                [
                  'Thanks, but I’ll do it myself if I have it.',
                  'برای حذف فعل بعد از have to خودِ to می‌ماند، نه it.',
                ],
                [
                  'Thanks, but I’ll do it myself if I have so.',
                  'so بعد از have جانشین مصدر نیست؛ to می‌ماند.',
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
        'چالش: جمله‌واره و حذف',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'society-change'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'disparity', 'نابرابری', ['انسجام', 'اجماع', 'نیکوکاری']),
          qs('c2', 'whistle-blower', 'افشاگر', ['تماشاگر', 'رقیب', 'مربی']),
          q('c3', 'The manager, ___ I respect enormously, is retiring.', 'whom', [
            'whose',
            'which',
            'what',
          ]),
          q('c4', 'I don’t know ___ he is telling the truth or not.', 'whether', [
            'that',
            'what',
            'which',
          ]),
          q('c5', 'These apples are sour. Have you got any sweeter ___?', 'ones', [
            'one',
            'it',
            'them',
          ]),
          qs('c6', 'confidant', 'همراز', ['همتا', 'آشنا', 'غریبه']),
          q('c7', 'My laptop is old. I need a new ___.', 'one', ['ones', 'it', 'them']),
          q('c8', '___ you say will be kept confidential.', 'Whatever', [
            'Whenever',
            'Wherever',
            'Whereas',
          ]),
        ],
      },
    ),
  ],
};
