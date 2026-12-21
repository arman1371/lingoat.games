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

const U = 'en-b2-2-inversion';

const rareList = vocabList(U, 'نادر و خارق‌العاده', [
  ['unprecedented', 'بی‌سابقه', '🆕'],
  ['exceptional', 'استثنایی', '🌟'],
  ['astonishing', 'حیرت‌انگیز', '😲'],
  ['groundbreaking', 'تحول‌آفرین، نوآورانه', '⛏️'],
  ['unparalleled', 'بی‌همتا', '🏆'],
  ['once in a lifetime', 'یک‌بار در زندگی', '⏱️'],
  ['unheard of', 'بی‌سابقه، ناشنیده', '🔇'],
  ['rarity', 'چیز کمیاب', '💎'],
  ['scarcely', 'به‌ندرت، به‌زحمت', '🤏'],
  ['feat', 'شاهکار، کار بزرگ', '🏔️'],
  ['trailblazer', 'پیشگام', '🔥'],
  ['by no means', 'به‌هیچ‌وجه', '🚫'],
]);

const surpriseList = vocabList(U, 'غافلگیری و تغییر ناگهانی', [
  ['taken aback', 'جاخورده', '😳'],
  ['dumbfounded', 'مات و مبهوت', '🤯'],
  ['out of the blue', 'ناگهان، بی‌مقدمه', '⚡'],
  ['narrow escape', 'نجات به‌سختی', '😮‍💨'],
  ['stroke of luck', 'شانس ناگهانی', '🍀'],
  ['come to light', 'آشکار شدن', '💡'],
  ['sink in', 'جا افتادن در ذهن', '📥'],
  ['unfold', 'رخ دادن، آشکار شدن', '🎞️'],
  ['sheer', 'محض، خالص', '💯'],
  ['fluke', 'اتفاق شانسی', '🎯'],
  ['mind-blowing', 'حیرت‌آور', '🎆'],
  ['bombshell', 'خبر شوکه‌کننده', '💣'],
]);

const all = [...rareList, ...surpriseList];

export const inversion: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 1,
    title: 'Never have I …',
    subtitle: 'وارونگی بعد از قیدهای منفی: Never have I، Hardly … when، Only after، So … that',
    emoji: '🔄',
    goals: [
      'درباره‌ی اتفاق‌های نادر و غافلگیرکننده حرف بزنم',
      'بعد از Never، Rarely، Little و Hardly ترتیب سؤالی بسازم',
      'با Only after، Not until و Not only تأکید رسمی بسازم',
      'با So … that و Such … that جمله‌ی تأکیدی بنویسم',
    ],
    grammar: [
      'inversion after negative adverbs',
      'Only after / Not until / Not only',
      'So / Such + inversion',
    ],
    vocabFields: ['نادر و خارق‌العاده', 'غافلگیری و تغییر ناگهانی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'science-research', {
      a: {
        title: 'نادر و خارق‌العاده',
        description: 'کلمه‌هایی برای چیزهای کم‌نظیر.',
        words: rareList,
      },
      b: {
        title: 'غافلگیری و تغییر ناگهانی',
        description: 'وقتی اتفاق ناگهانی می‌افتد.',
        words: surpriseList,
      },
      listen: [
        'unprecedented',
        'exceptional',
        'astonishing',
        'groundbreaking',
        'scarcely',
        'dumbfounded',
        'out of the blue',
        'bombshell',
      ],
      spell: [
        ['unscramble', 'unparalleled', 'بی‌همتا', '🏆'],
        ['unscramble', 'astonishing', 'حیرت‌انگیز', '😲'],
        ['type', 'scarcely', 'به‌ندرت، به‌زحمت', '🤏'],
        ['type', 'bombshell', 'خبر شوکه‌کننده', '💣'],
        ['type', 'trailblazer', 'پیشگام', '🔥'],
        ['type', 'fluke', 'اتفاق شانسی', '🎯'],
      ],
    }),

    activity(
      U,
      'sort-order',
      'sortit',
      meta(
        'وارونگی یا ترتیب عادی؟',
        'قید منفی اول جمله باشد، ترتیب سؤالی می‌شود.',
        ['grammar', 'en-b22-negative-inversion'],
        1,
        3,
      ),
      {
        instruction: 'در این جمله فاعل و فعل کمکی جابه‌جا شده‌اند یا ترتیب عادی است؟',
        buckets: [
          { id: 'inverted', label: 'وارونه (قید منفی اول جمله)', emoji: '🔄' },
          { id: 'normal', label: 'ترتیب عادی', emoji: '➡️' },
        ],
        items: cards('c', [
          [
            'Rarely does he complain about the weather.',
            'inverted',
            'او به‌ندرت از هوا شکایت می‌کند.',
          ],
          ['He rarely complains about the weather.', 'normal', 'او به‌ندرت از هوا شکایت می‌کند.'],
          ['Never have I felt so nervous.', 'inverted', 'هرگز این‌قدر عصبی نشده بودم.'],
          ['I have never felt so nervous.', 'normal', 'هرگز این‌قدر عصبی نشده‌ام.'],
          ['Hardly had she left when the phone rang.', 'inverted', 'تازه رفته بود که تلفن زنگ زد.'],
          ['She had hardly left when the phone rang.', 'normal', 'تازه رفته بود که تلفن زنگ زد.'],
          ['Only then did he understand the problem.', 'inverted', 'فقط آن موقع مشکل را فهمید.'],
          ['He only understood the problem then.', 'normal', 'او فقط آن موقع مشکل را فهمید.'],
          ['Little did they know about the danger.', 'inverted', 'اصلاً از خطر خبر نداشتند.'],
          ['They knew little about the danger.', 'normal', 'درباره‌ی خطر کم می‌دانستند.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-negative',
      'gapfill',
      meta(
        'Never، Hardly، Rarely …',
        'بعد از قید منفی، فعل کمکی جلوی فاعل می‌آید.',
        ['grammar', 'en-b22-negative-inversion'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Never in my life ___ such a beautiful sunset.',
            'have I seen',
            [
              [
                'I have seen',
                'بعد از Never که اول جمله آمده، فعل کمکی باید جلوی فاعل بیاید: have I seen.',
              ],
              ['I saw', 'بعد از قید منفیِ اول جمله ترتیب سؤالی لازم است، نه ترتیب عادی.'],
              ['I seen', 'اسم مفعول بدون have نمی‌آید و ترتیب هم باید سؤالی باشد.'],
            ],
            'هرگز در عمرم غروب به این قشنگی ندیده‌ام.',
          ),
          g(
            'g2',
            'Hardly ___ the house when it started to rain.',
            'had we entered',
            [
              [
                'we had entered',
                'بعد از Hardly در ابتدای جمله باید had را جلوی فاعل بیاوری: had we entered.',
              ],
              ['we entered', 'با Hardly … when گذشته‌ی کامل و ترتیب سؤالی می‌آید.'],
              ['did we enter', 'در ساختار Hardly … when معمولاً had + اسم مفعول می‌آید.'],
            ],
            'تازه وارد خانه شده بودیم که باران شروع شد.',
          ),
          g(
            'g3',
            'No sooner had she sat down ___ the phone rang.',
            'than',
            [
              ['when', 'No sooner با than می‌آید؛ when همراه Hardly و Scarcely است.'],
              [
                'then',
                'then به معنی «بعد» است؛ برای مقایسه و پیوند با No sooner از than استفاده کن.',
              ],
              ['that', 'No sooner … than ساختار ثابت است، نه that.'],
            ],
            'تازه نشسته بود که تلفن زنگ زد.',
          ),
          g(
            'g4',
            'Rarely ___ a politician admit to a mistake.',
            'does',
            [
              ['do', 'فاعل مفرد است (a politician)؛ پس does.'],
              ['is', 'برای فعل اصلی admit فعل کمکی does لازم است، نه is.'],
              ['has', 'بعد از has اسم مفعول لازم است؛ اینجا admit ساده است و does می‌خواهد.'],
            ],
            'سیاستمدار به‌ندرت اشتباهش را می‌پذیرد.',
          ),
          g(
            'g5',
            'Little ___ she know that the surprise had already been planned.',
            'did',
            [
              ['does', 'ماجرا در گذشته است (had already been planned)؛ پس did.'],
              ['was', 'بعد از was فعل ساده نمی‌آید؛ برای know از did استفاده کن.'],
              ['has', 'بعد از has اسم مفعول می‌آید و اینجا know ساده است.'],
            ],
            'اصلاً نمی‌دانست که سورپرایز از قبل برنامه‌ریزی شده است.',
          ),
          g(
            'g6',
            'She has never been late, nor ___ she ever left early.',
            'has',
            [
              ['did', 'بعد از did فعل ساده می‌آید؛ اینجا left (اسم مفعول) داریم، پس has.'],
              ['she has', 'بعد از nor هم ترتیب سؤالی لازم است: nor has she.'],
              ['does', 'بعد از does فعل ساده می‌آید، نه اسم مفعول.'],
            ],
            'او هرگز دیر نیامده و هرگز هم زود نرفته است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-only',
      'gapfill',
      meta(
        'Only after، Not until، Not only',
        'بعد از Only … و Not until هم ترتیب سؤالی لازم است.',
        ['grammar', 'en-b22-only-not-until'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Only after the results were published ___ the mistake.',
            'did they notice',
            [
              [
                'they noticed',
                'بعد از Only after در اول جمله، بخش اصلی وارونه می‌شود: did they notice.',
              ],
              ['they did notice', 'ترتیب باید سؤالی باشد: did + فاعل + فعل ساده.'],
              ['noticed they', 'در انگلیسی امروز با فعل کمکی وارونه می‌کنیم، نه خودِ فعل اصلی.'],
            ],
            'فقط بعد از انتشار نتایج بود که متوجه اشتباه شدند.',
          ),
          g(
            'g2',
            'Not until I got home ___ that I had lost my keys.',
            'did I realise',
            [
              ['I realised', 'بعد از Not until + بند، بخش اصلی وارونه می‌شود: did I realise.'],
              ['I did realise', 'did باید جلوی فاعل بیاید: did I realise.'],
              ['realised I', 'برای وارونگی از فعل کمکی did استفاده می‌کنیم.'],
            ],
            'تا به خانه نرسیدم نفهمیدم کلیدهایم را گم کرده‌ام.',
          ),
          g(
            'g3',
            'Under no circumstances ___ the laboratory.',
            'may visitors enter',
            [
              [
                'visitors may enter',
                'بعد از Under no circumstances ترتیب سؤالی می‌آید: may visitors enter.',
              ],
              ['visitors enter', 'بعد از این عبارت منفی فعل کمکی را جلوی فاعل بیاور.'],
              ['enter visitors', 'فعل اصلی جلوی فاعل نمی‌آید؛ فعل کمکی (may) می‌آید.'],
            ],
            'تحت هیچ شرایطی بازدیدکنندگان نباید وارد آزمایشگاه شوند.',
          ),
          g(
            'g4',
            'Not only ___ late, but he also forgot the documents.',
            'did he arrive',
            [
              ['he arrived', 'بعد از Not only در اول جمله ترتیب سؤالی لازم است: did he arrive.'],
              ['he did arrive', 'did باید جلوی فاعل بیاید.'],
              ['arrived he', 'در انگلیسی امروز با فعل کمکی وارونه می‌کنیم.'],
            ],
            'نه‌تنها دیر رسید، بلکه مدارک را هم فراموش کرد.',
          ),
          g(
            'g5',
            'Only when the manager apologised ___ to work.',
            'did the staff return',
            [
              [
                'the staff returned',
                'بخش اصلی بعد از Only when وارونه می‌شود: did the staff return.',
              ],
              ['returned the staff', 'برای وارونگی از did استفاده کن و فعل اصلی ساده بماند.'],
              ['the staff did return', 'did باید جلوی فاعل (the staff) بیاید.'],
            ],
            'فقط وقتی مدیر عذرخواهی کرد کارکنان سر کار برگشتند.',
          ),
          g(
            'g6',
            'On no account ___ the door unlocked.',
            'should you leave',
            [
              ['you should leave', 'بعد از On no account ترتیب سؤالی می‌آید: should you leave.'],
              ['you leave', 'فعل کمکی (should) هم لازم است و هم باید جلوی فاعل بیاید.'],
              ['leave you', 'فعل اصلی جابه‌جا نمی‌شود؛ فعل کمکی should جلوی فاعل می‌آید.'],
            ],
            'به‌هیچ‌وجه در را قفل‌نشده نگذار.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-so-such',
      'gapfill',
      meta(
        'So … that و Such … that',
        'صفت یا Such اول جمله می‌آید و بعد فعل پیش از فاعل.',
        ['grammar', 'en-b22-so-such-inversion'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'So ___ the noise that nobody could sleep.',
            'loud was',
            [
              ['was loud', 'بعد از So + صفت، فعل be می‌آید: So loud was the noise.'],
              ['loud were', 'noise مفرد است و ماجرا گذشته است؛ was لازم است.'],
              ['loudly was', 'بعد از So برای be صفت می‌آید، نه قید.'],
            ],
            'صدا آن‌قدر بلند بود که هیچ‌کس نتوانست بخوابد.',
          ),
          g(
            'g2',
            '___ was the demand for tickets that the website crashed.',
            'Such',
            [
              ['So', 'اگر بعد از آن be و اسم بیاید، Such می‌گوییم؛ So با صفت می‌آید.'],
              ['Very', 'Very نتیجه (that …) نمی‌سازد.'],
              ['Too', 'Too به معنی «بیش از حد» است و با that نتیجه نمی‌سازد.'],
            ],
            'تقاضا برای بلیت آن‌قدر زیاد بود که وب‌سایت از کار افتاد.',
          ),
          g(
            'g3',
            'Such ___ his talent that he was offered a contract at sixteen.',
            'was',
            [
              ['were', 'talent مفرد است؛ پس was.'],
              ['did', 'بعد از Such فعل be می‌آید، نه did.'],
              ['had', 'Such + be + اسم؛ فعل کمکی had اینجا جا ندارد.'],
            ],
            'استعدادش آن‌قدر بود که در شانزده‌سالگی به او قرارداد پیشنهاد شد.',
          ),
          g(
            'g4',
            'So rapidly ___ the company grow that it needed a new office within a year.',
            'did',
            [
              ['does', 'ماجرا گذشته است؛ پس did.'],
              ['has', 'بعد از has اسم مفعول می‌آید، ولی اینجا grow ساده است.'],
              ['was', 'بعد از was فعل ساده نمی‌آید؛ برای grow از did استفاده کن.'],
            ],
            'شرکت آن‌قدر سریع رشد کرد که ظرف یک سال به دفتر جدید نیاز پیدا کرد.',
          ),
          g(
            'g5',
            'She was ___ a gifted pianist that she won every competition.',
            'such',
            [
              ['so', 'قبل از a + صفت + اسم Such می‌آید؛ So فقط با صفت تنها می‌آید.'],
              ['too', 'too معنی «بیش از حد» دارد و با that نتیجه نمی‌سازد.'],
              ['very', 'very نتیجه (that …) نمی‌سازد.'],
            ],
            'او پیانیست آن‌قدر ماهری بود که در همه‌ی مسابقه‌ها برنده شد.',
          ),
          g(
            'g6',
            'So ___ was the snowfall that all flights were cancelled.',
            'heavy',
            [
              ['heavily', 'بعد از So برای فعل be صفت می‌آید: So heavy was the snowfall.'],
              ['much', 'much با اسم قابل‌شمارش‌نشدنی بدون صفت درست نیست؛ اینجا صفت لازم است.'],
              ['such heavy', 'So و Such را با هم نمی‌آوریم.'],
            ],
            'برف آن‌قدر سنگین بود که همه‌ی پروازها لغو شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های تأکیدی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b22-negative-inversion'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'هرگز غذایی به این خوشمزگی نخورده‌ام.',
            ['Never', 'have', 'I', 'tasted', 'such', 'delicious', 'food.'],
            { extra: ['had'] },
          ),
          sent(
            's2',
            'تازه وارد خانه شده بودیم که باران شروع شد.',
            [
              'No',
              'sooner',
              'had',
              'we',
              'entered',
              'the',
              'house',
              'than',
              'it',
              'started',
              'to',
              'rain.',
            ],
            { extra: ['when'] },
          ),
          sent('s3', 'فقط وقتی به عقب نگاه کردم فهمیدم چه اتفاقی افتاده بود.', [
            'Only',
            'when',
            'I',
            'looked',
            'back',
            'did',
            'I',
            'understand',
            'what',
            'had',
            'happened.',
          ]),
          sent('s4', 'تحت هیچ شرایطی نباید این در را باز کنی.', [
            'Under',
            'no',
            'circumstances',
            'should',
            'you',
            'open',
            'this',
            'door.',
          ]),
          sent('s5', 'نه‌تنها دیر رسید، بلکه از عذرخواهی هم امتناع کرد.', [
            'Not',
            'only',
            'did',
            'he',
            'arrive',
            'late,',
            'but',
            'he',
            'also',
            'refused',
            'to',
            'apologise.',
          ]),
          sent(
            's6',
            'آن‌قدر خسته بود که روی صندلی خوابش برد.',
            ['So', 'tired', 'was', 'she', 'that', 'she', 'fell', 'asleep', 'in', 'the', 'chair.'],
            { extra: ['such'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز وارونگی', 'درست یا غلط؟', ['grammar', 'en-b22-negative-inversion'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Never have I seen such a crowd.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Never I have seen such a crowd.» درست است.',
            false,
            'بعد از Never در ابتدای جمله باید have جلوی فاعل بیاید: Never have I seen.',
          ),
          tf('b3', 'جمله‌ی «Hardly had he arrived when the meeting began.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «No sooner had he arrived when the meeting began.» درست است.',
            false,
            'No sooner با than می‌آید: No sooner had he arrived than …',
          ),
          tf('b5', 'جمله‌ی «Only after dinner did she mention the problem.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «Not until midnight did he realised the truth.» درست است.',
            false,
            'بعد از did فعل ساده می‌آید: did he realise.',
          ),
          tf('b7', 'جمله‌ی «So tired was he that he fell asleep.» درست است.', true),
          tf(
            'b8',
            'جمله‌ی «Little did she know the truth.» یعنی او کمی از حقیقت را می‌دانست.',
            false,
            'Little did she know یعنی اصلاً نمی‌دانست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بعد از سخنرانی',
        'با زبان رسمی و تأکیدی درباره‌ی یک رویداد حرف بزن.',
        ['communication', 'science-research'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'conference',
            title: 'بعد از سخنرانی اصلی',
            emoji: '🎤',
            setting: 'در کنفرانس با همکارت درباره‌ی سخنرانی حرف می‌زنی.',
            turns: [
              say(
                'Alex',
                'That keynote was astonishing. Never have I heard a speaker so inspiring.',
                'آن سخنرانی حیرت‌انگیز بود. هرگز سخنرانی به این الهام‌بخشی نشنیده بودم.',
              ),
              you(
                'Agreed. Rarely do you see such honesty at a conference.',
                [
                  'Agreed. Rarely you see such honesty at a conference.',
                  'بعد از Rarely در اول جمله باید do جلوی فاعل بیاید: Rarely do you see.',
                ],
                [
                  'Agreed. Rarely you do see such honesty at a conference.',
                  'ترتیب سؤالی لازم است: Rarely do you see.',
                ],
              ),
              say(
                'Alex',
                'Did you know she built the company from her garage?',
                'می‌دانستی شرکت را از گاراژ خانه‌اش ساخته؟',
              ),
              you(
                'No! Little did I know she was that successful.',
                [
                  'No! Little I knew she was that successful.',
                  'بعد از Little در اول جمله did جلوی فاعل می‌آید: Little did I know.',
                ],
                [
                  'No! Little did I knew she was that successful.',
                  'بعد از did فعل ساده می‌آید: did I know.',
                ],
              ),
              say('Alex', 'And she is so humble about it.', 'و در این باره خیلی فروتن است.'),
              you(
                'Exactly. Not only is she brilliant, but she is also very kind.',
                [
                  'Exactly. Not only she is brilliant, but she is also very kind.',
                  'بعد از Not only فعل be جلوی فاعل می‌آید: Not only is she.',
                ],
                [
                  'Exactly. Not only does she be brilliant, but she is also very kind.',
                  'با فعل be خودش وارونه می‌کنیم و did/does لازم نیست: Not only is she.',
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
        'چالش: وارونگی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'science-research'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'unprecedented', 'بی‌سابقه', ['استثنایی', 'شانسی', 'محض']),
          qs('c2', 'dumbfounded', 'مات و مبهوت', ['جاخورده', 'سرخوش', 'پیشگام']),
          q('c3', 'Hardly had I closed my eyes ___ the alarm went off.', 'when', [
            'than',
            'then',
            'that',
          ]),
          q('c4', 'Seldom ___ such a polite customer.', 'do we meet', [
            'we meet',
            'we do meet',
            'meet we',
          ]),
          q('c5', 'Not until the lights went out ___ the danger.', 'did they realise', [
            'they realised',
            'they did realise',
            'realised they',
          ]),
          qs('c6', 'out of the blue', 'ناگهان', ['به‌هیچ‌وجه', 'به‌ندرت', 'با شانس']),
          q('c7', 'So ___ was the view that we stayed for an hour.', 'breathtaking', [
            'breathtakingly',
            'breathtaken',
            'such breathtaking',
          ]),
          q('c8', 'No sooner had the film ended ___ everyone started clapping.', 'than', [
            'when',
            'then',
            'that',
          ]),
        ],
      },
    ),
  ],
};
