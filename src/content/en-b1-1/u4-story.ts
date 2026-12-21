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

const U = 'en-b1-1-story';

const plotList = vocabList(U, 'قصه و ماجرا', [
  ['thief', 'دزد', '🦹'],
  ['detective', 'کارآگاه', '🕵️'],
  ['mystery', 'معما', '🧩'],
  ['adventure', 'ماجراجویی', '🗺️'],
  ['treasure', 'گنج', '💎'],
  ['escape', 'فرار کردن', '🏃'],
  ['rescue', 'نجات دادن', '🛟'],
  ['disappear', 'ناپدید شدن', '🫥'],
  ['discover', 'کشف کردن', '🔦'],
  ['realise', 'متوجه شدن', '💡'],
  ['lock', 'قفل کردن', '🔒'],
  ['chase', 'تعقیب کردن', '💨'],
]);

const linkerList = vocabList(U, 'ربط‌های داستان', [
  ['at first', 'در ابتدا', '1️⃣'],
  ['meanwhile', 'در همین حال', '⏳'],
  ['after that', 'بعد از آن', '➡️'],
  ['in the end', 'در پایان', '🏁'],
  ['eventually', 'سرانجام', '🕰️'],
  ['as soon as', 'به‌محض این‌که', '⚡'],
  ['by the time', 'تا وقتی که', '⏰'],
  ['until', 'تا این‌که', '⏱️'],
  ['luckily', 'خوشبختانه', '🍀'],
  ['unfortunately', 'متأسفانه', '😔'],
  ['later', 'بعداً', '📆'],
  ['all of a sudden', 'ناگهان', '😲'],
]);

const all = [...plotList, ...linkerList];

export const story: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 4,
    title: 'Telling a story',
    subtitle: 'قصه‌گویی: گذشته‌ی کامل و کلمه‌های ربط',
    emoji: '🕵️',
    goals: [
      'یک ماجرا را به ترتیب تعریف کنم',
      'کاری را که پیش از کار دیگر تمام شده بود با had بگویم',
      'از کلمه‌های ربط داستان استفاده کنم',
    ],
    grammar: ['past perfect', 'hadn’t', 'as soon as / by the time / until'],
    vocabFields: ['قصه و ماجرا', 'ربط‌های داستان'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'literature-reading', {
      a: { title: 'قصه و ماجرا', description: 'دزد، کارآگاه و گنج.', words: plotList },
      b: { title: 'ربط‌های داستان', description: 'در ابتدا، سرانجام و ناگهان.', words: linkerList },
      listen: [
        'thief',
        'detective',
        'mystery',
        'treasure',
        'rescue',
        'meanwhile',
        'eventually',
        'unfortunately',
      ],
      spell: [
        ['unscramble', 'treasure', 'گنج', '💎'],
        ['unscramble', 'detective', 'کارآگاه', '🕵️'],
        ['type', 'thief', 'دزد', '🦹'],
        ['type', 'rescue', 'نجات دادن', '🛟'],
        ['type', 'mystery', 'معما', '🧩'],
        ['type', 'escape', 'فرار کردن', '🏃'],
      ],
    }),

    activity(
      U,
      'sort-order',
      'sortit',
      meta(
        'کدام اول بود؟',
        'کار قبلی را از کار بعدی جدا کن.',
        ['grammar', 'en-b11-past-perfect'],
        1,
        3,
      ),
      {
        instruction: 'این کار پیش از کار دیگر انجام شده بود یا بعد از آن؟',
        buckets: [
          { id: 'before', label: 'کار قبلی (had …)', emoji: '⏮️' },
          { id: 'after', label: 'کار بعدی', emoji: '⏭️' },
        ],
        items: cards('c', [
          ['she had locked the door', 'before', 'او در را قفل کرده بود.'],
          ['she went to bed', 'after', 'او به رختخواب رفت.'],
          ['the thief had escaped', 'before', 'دزد فرار کرده بود.'],
          ['the detective arrived', 'after', 'کارآگاه رسید.'],
          ['we had eaten', 'before', 'ما غذا خورده بودیم.'],
          ['they called the police', 'after', 'آن‌ها به پلیس زنگ زدند.'],
          ['I had never seen it before', 'before', 'قبلاً هرگز آن را ندیده بودم.'],
          ['I opened the box', 'after', 'جعبه را باز کردم.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-past-perfect',
      'gapfill',
      meta('had + اسم مفعول', 'گذشته‌ی کامل را کامل کن.', ['grammar', 'en-b11-past-perfect'], 2, 4),
      {
        items: [
          g(
            'g1',
            'When I got home, my brother ___ already eaten dinner.',
            'had',
            [
              ['has', 'کار پیش از رسیدن من در گذشته تمام شده بود؛ had لازم است.'],
              ['was', 'با eaten گذشته‌ی کامل با had ساخته می‌شود.'],
            ],
            'وقتی به خانه رسیدم، برادرم شام را خورده بود.',
          ),
          g(
            'g2',
            'The thief ___ escaped before the police arrived.',
            'had',
            [
              ['has', 'اتفاق در گذشته بود؛ had لازم است.'],
              ['have', 'برای همه‌ی ضمیرها در گذشته‌ی کامل had می‌گوییم.'],
            ],
            'دزد قبل از رسیدن پلیس فرار کرده بود.',
          ),
          g(
            'g3',
            'We ___ eaten, so we were very hungry.',
            'hadn’t',
            [
              ['haven’t', 'حرف از گذشته است؛ باید hadn’t بگویی.'],
              ['didn’t', 'didn’t eaten غلط است؛ بعد از didn’t فعل ساده می‌آید.'],
            ],
            'غذا نخورده بودیم، پس خیلی گرسنه بودیم.',
          ),
          g(
            'g4',
            '___ you met him before the party?',
            'Had',
            [
              ['Have', 'درباره‌ی پیش از مهمانی (گذشته) می‌پرسیم؛ Had.'],
              ['Did', 'بعد از Did فعل ساده می‌آید: Did you meet …?'],
            ],
            'قبل از مهمانی با او آشنا شده بودی؟',
          ),
          g(
            'g5',
            'By the time the police arrived, the thief ___.',
            'had disappeared',
            [
              ['has disappeared', 'حال کامل با داستان گذشته نمی‌خواند؛ had disappeared.'],
              ['had disappear', 'بعد از had اسم مفعول می‌آید: disappeared.'],
            ],
            'تا پلیس برسد، دزد ناپدید شده بود.',
          ),
          g(
            'g6',
            'She ___ never been abroad before that trip.',
            'had',
            [
              ['has', 'گذشته‌ی کامل با had ساخته می‌شود.'],
              ['was', 'با been و «before that trip» گذشته‌ی کامل لازم است.'],
            ],
            'پیش از آن سفر هرگز به خارج از کشور نرفته بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-past-perfect',
      'conjugation',
      meta(
        'گذشته‌ی کامل با had',
        'شکل درست را برای هر ضمیر بنویس.',
        ['grammar', 'en-b11-past-perfect'],
        2,
        3,
      ),
      {
        tables: [
          enForms(
            'escape',
            'escape',
            'فرار کردن',
            [
              'had escaped',
              'had escaped',
              'had escaped',
              'had escaped',
              'had escaped',
              'had escaped',
            ],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'lose',
            'lose',
            'گم کردن',
            ['had lost', 'had lost', 'had lost', 'had lost', 'had lost', 'had lost'],
            ['you', 'we', 'he/she/it'],
          ),
          enForms(
            'see',
            'see',
            'دیدن',
            ['had seen', 'had seen', 'had seen', 'had seen', 'had seen', 'had seen'],
            ['I', 'you (pl.)', 'they'],
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-linkers',
      'gapfill',
      meta(
        'کلمه‌های ربط',
        'ربط درست داستان را انتخاب کن.',
        ['grammar', 'en-b11-story-linkers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ I was nervous, but then I started to enjoy the trip.',
            'At first',
            [
              ['In the end', 'In the end یعنی در پایان؛ اینجا شروع داستان است.'],
              ['Until', 'Until یک جمله‌ی دیگر می‌خواهد و اینجا معنی نمی‌دهد.'],
            ],
            'در ابتدا مضطرب بودم، ولی بعد از سفر لذت بردم.',
          ),
          g(
            'g2',
            'We waited ___ the doors opened.',
            'until',
            [
              ['as soon as', 'as soon as یعنی همین‌که؛ ولی ما مدتی منتظر ماندیم، پس until.'],
              ['meanwhile', 'meanwhile دو جمله‌ی جدا را وصل می‌کند و اینجا جا نمی‌افتد.'],
            ],
            'منتظر ماندیم تا درها باز شدند.',
          ),
          g(
            'g3',
            '___ the police arrived, the thief had disappeared.',
            'By the time',
            [
              ['Meanwhile', 'meanwhile یعنی «در همین حال» و این‌جا نمی‌نشیند.'],
              [
                'Unfortunately',
                'unfortunately یک قید است و با «the police arrived» جمله‌ی شرطی زمانی نمی‌سازد.',
              ],
            ],
            'تا پلیس برسد، دزد ناپدید شده بود.',
          ),
          g(
            'g4',
            'He ran to the station. ___, his friend was buying the tickets.',
            'Meanwhile',
            [
              ['Eventually', 'eventually یعنی سرانجام، نه همزمان.'],
              ['By the time', 'by the time دو رویداد را در یک جمله وصل می‌کند.'],
            ],
            'او به ایستگاه دوید. در همین حال، دوستش بلیت می‌خرید.',
          ),
          g(
            'g5',
            'We searched for hours. ___, we found the treasure.',
            'In the end',
            [
              ['At first', 'At first یعنی در ابتدا؛ اینجا پایان ماجراست.'],
              ['Meanwhile', 'meanwhile یعنی همزمان؛ اینجا نتیجه‌ی نهایی را می‌گوییم.'],
            ],
            'ساعت‌ها گشتیم. در پایان گنج را پیدا کردیم.',
          ),
          g(
            'g6',
            '___ I opened the box, I realised it was empty.',
            'As soon as',
            [
              ['Until', 'until یعنی «تا این‌که» و با realised این‌جا جور نیست.'],
              ['Meanwhile', 'meanwhile دو جمله را به هم وصل نمی‌کند.'],
            ],
            'به‌محض این‌که جعبه را باز کردم، فهمیدم خالی است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های داستان',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b11-past-perfect'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'وقتی رسیدم، فیلم شروع شده بود.', [
            'When',
            'I',
            'arrived,',
            'the',
            'film',
            'had',
            'started.',
          ]),
          sent('s2', 'دزد قبل از رسیدن پلیس فرار کرده بود.', [
            'The',
            'thief',
            'had',
            'escaped',
            'before',
            'the',
            'police',
            'arrived.',
          ]),
          sent('s3', 'او غمگین بود چون کلیدهایش را گم کرده بود.', [
            'She',
            'was',
            'sad',
            'because',
            'she',
            'had',
            'lost',
            'her',
            'keys.',
          ]),
          sent('s4', 'ما غذا نخورده بودیم، پس خیلی گرسنه بودیم.', [
            'We',
            'hadn’t',
            'eaten,',
            'so',
            'we',
            'were',
            'very',
            'hungry.',
          ]),
          sent('s5', 'در ابتدا نگران بودم، ولی در پایان همه‌چیز خوب شد.', [
            'At',
            'first',
            'I',
            'was',
            'worried,',
            'but',
            'in',
            'the',
            'end',
            'everything',
            'was',
            'fine.',
          ]),
          sent('s6', 'به‌محض این‌که در را باز کردم، گربه فرار کرد.', [
            'As',
            'soon',
            'as',
            'I',
            'opened',
            'the',
            'door,',
            'the',
            'cat',
            'ran',
            'away.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز گذشته‌ی کامل', 'درست یا غلط؟', ['grammar', 'en-b11-past-perfect'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «She had went home.» درست است.',
            false,
            'اسم مفعول go می‌شود gone: She had gone home.',
          ),
          tf('b2', 'جمله‌ی «He had never seen snow before.» درست است.', true),
          tf('b3', 'جمله‌ی «Had they finished?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «We didn’t had breakfast.» درست است.',
            false,
            'بعد از didn’t فعل ساده می‌آید: We didn’t have breakfast یا We hadn’t had breakfast.',
          ),
          tf(
            'b5',
            'در جمله‌ی «When I arrived, the film had started.» اول من رسیدم و بعد فیلم شروع شد.',
            false,
            'فیلم پیش از رسیدن من شروع شده بود.',
          ),
          tf('b6', '«Eventually» یعنی سرانجام.', true),
          tf('b7', '«Meanwhile» یعنی در همین حال.', true),
          tf('b8', '«Thief» یعنی کارآگاه.', false, 'thief یعنی دزد؛ کارآگاه detective است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'چرا دیر کردی؟',
        'یک ماجرا را به ترتیب تعریف کن.',
        ['communication', 'literature-reading'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'late',
            title: 'دیر رسیدن',
            emoji: '🚆',
            setting: 'برای دوستت تعریف می‌کنی چرا دیر رسیدی.',
            turns: [
              say('Leo', 'Why were you so late yesterday?', 'دیروز چرا این‌قدر دیر کردی؟'),
              you(
                'When I got to the station, the train had already left.',
                [
                  'When I got to the station, the train has already left.',
                  'ماجرا در گذشته است؛ had لازم است، نه has.',
                ],
                [
                  'When I got to the station, the train was already leave.',
                  'گذشته‌ی کامل با had + اسم مفعول ساخته می‌شود: had left.',
                ],
              ),
              say('Leo', 'Oh no! What did you do?', 'وای نه! چه کار کردی؟'),
              you(
                'I waited an hour. In the end, I took a taxi.',
                [
                  'I waited an hour. At first, I took a taxi.',
                  'At first یعنی در ابتدا؛ اینجا پایان ماجراست.',
                ],
                [
                  'I waited an hour. Until, I took a taxi.',
                  'until به‌تنهایی کلمه‌ی ربط جمله‌ی مستقل نیست.',
                ],
              ),
              say('Leo', 'Did you arrive on time?', 'سر وقت رسیدی؟'),
              you(
                'No. By the time I arrived, the meeting had finished.',
                [
                  'No. By the time I arrived, the meeting has finished.',
                  'پایان جلسه پیش از رسیدن من در گذشته بود؛ had finished.',
                ],
                [
                  'No. By the time I arrived, the meeting finish.',
                  'بعد از by the time کار قبلی با had + اسم مفعول می‌آید.',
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
        'چالش: قصه‌گویی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'literature-reading'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'detective', 'کارآگاه', ['دزد', 'معما', 'گنج']),
          qs('c2', 'unfortunately', 'متأسفانه', ['خوشبختانه', 'ناگهان', 'سرانجام']),
          q('c3', 'When we arrived, the concert ___.', 'had started', [
            'has started',
            'had start',
            'was starting',
          ]),
          q('c4', 'Which sentence is correct?', 'She had never flown before.', [
            'She has never flown before that day.',
            'She had never fly before.',
            'She never flown before.',
          ]),
          q('c5', '___ he opened the door, the dog ran outside.', 'As soon as', [
            'Until',
            'Meanwhile',
            'Eventually',
          ]),
          q('c6', 'We were hungry because we ___ lunch.', 'hadn’t had', [
            'haven’t had',
            'didn’t had',
            'hadn’t have',
          ]),
          q('c7', 'He ran to the station. ___, she bought the tickets.', 'Meanwhile', [
            'Until',
            'By the time',
            'Eventually',
          ]),
          q(
            'c8',
            'Which action happened first? “The thief had left when the police arrived.”',
            'The thief left.',
            ['The police arrived.', 'They happened together.', 'We can’t know.'],
          ),
        ],
      },
    ),
  ],
};
