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

const U = 'en-b2-1-clauses';

const lifeList = vocabList(U, 'مسیر زندگی و موفقیت', [
  ['pioneer', 'پیشگام', '🚩'],
  ['achievement', 'دستاورد', '🏆'],
  ['struggle', 'تقلا کردن، دست‌وپنجه نرم کردن', '🧗'],
  ['overcome', 'غلبه کردن بر', '💪'],
  ['determined', 'مصمم', '🎯'],
  ['talented', 'بااستعداد', '🌟'],
  ['step down', 'کناره‌گیری کردن', '🛋️'],
  ['inherit', 'ارث بردن', '📜'],
  ['ambition', 'جاه‌طلبی، آرزوی بزرگ', '🚀'],
  ['setback', 'ناکامی، عقب‌افتادگی', '⛔'],
  ['upbringing', 'تربیت، محیط رشد', '🍼'],
  ['milestone', 'مرحله‌ی مهم', '🪧'],
]);

const sceneryList = vocabList(U, 'توصیف مکان‌ها', [
  ['overlook', 'مشرف بودن به', '🏞️'],
  ['bustling', 'پرجنب‌وجوش', '🏙️'],
  ['deserted', 'متروک، خلوت', '🏜️'],
  ['spectacular', 'خیره‌کننده', '🎆'],
  ['crumbling', 'در حال فروریختن', '🧱'],
  ['sprawling', 'گسترده و پراکنده', '🌆'],
  ['secluded', 'دنج، دور از جمع', '🏡'],
  ['breathtaking', 'نفس‌گیر', '😮'],
  ['skyline', 'افق شهر', '🗼'],
  ['relics', 'آثار باستانی، یادگارها', '🏛️'],
  ['scenic', 'پرمنظره', '🖼️'],
  ['dwelling', 'محل سکونت', '🛖'],
]);

const all = [...lifeList, ...sceneryList];

export const clauses: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 6,
    title: 'Walking home, I saw …',
    subtitle: 'جمله‌ی وصفی: Walking …، Having done …، Built in … و موصولی کوتاه‌شده',
    emoji: '🚶',
    goals: [
      'زندگی‌نامه و توصیف مکان را با جمله‌ی وصفی بیان کنم',
      'با -ing، having done و اسم مفعول جمله را کوتاه و روان کنم',
      'جمله‌ی موصولی را کوتاه کنم (the man standing there)',
    ],
    grammar: [
      'participle clauses (-ing, having done, -ed)',
      'reduced relative clauses',
      'noun + to-infinitive',
    ],
    vocabFields: ['مسیر زندگی و موفقیت', 'توصیف مکان‌ها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'life-paths', {
      a: { title: 'مسیر زندگی و موفقیت', description: 'دستاورد، استعداد و تلاش.', words: lifeList },
      b: {
        title: 'توصیف مکان‌ها',
        description: 'مکان‌های شلوغ، دنج و پرمنظره.',
        words: sceneryList,
      },
      listen: [
        'pioneer',
        'achievement',
        'overcome',
        'determined',
        'bustling',
        'deserted',
        'spectacular',
        'skyline',
      ],
      spell: [
        ['unscramble', 'pioneer', 'پیشگام', '🚩'],
        ['unscramble', 'skyline', 'افق شهر', '🗼'],
        ['type', 'overcome', 'غلبه کردن بر', '💪'],
        ['type', 'talented', 'بااستعداد', '🌟'],
        ['type', 'step down', 'کناره‌گیری کردن', '🛋️'],
        ['type', 'relics', 'آثار باستانی، یادگارها', '🏛️'],
      ],
    }),

    activity(
      U,
      'sort-participle',
      'sortit',
      meta(
        'کدام شکل؟',
        'جمله‌ی وصفی با -ing، با Having + اسم مفعول یا فقط با اسم مفعول؟',
        ['grammar', 'en-b21-participle-clauses'],
        1,
        3,
      ),
      {
        instruction: 'جمله‌ی وصفی اول جمله با کدام شکل شروع شده است؟',
        buckets: [
          { id: 'ing', label: '-ing', emoji: '🚶' },
          { id: 'having', label: 'Having + اسم مفعول', emoji: '⏮️' },
          { id: 'pp', label: 'اسم مفعول (مجهول)', emoji: '📦' },
        ],
        items: cards('c', [
          [
            'Walking along the beach, I found a shell.',
            'ing',
            'در حال قدم زدن در ساحل، صدفی پیدا کردم.',
          ],
          [
            'Having finished the exam, she left the room.',
            'having',
            'بعد از تمام کردن امتحان، اتاق را ترک کرد.',
          ],
          [
            'Built in 1880, the hotel is now a museum.',
            'pp',
            'این هتل که در ۱۸۸۰ ساخته شده، حالا موزه است.',
          ],
          [
            'Feeling nervous, he checked his notes again.',
            'ing',
            'چون عصبی بود، یادداشت‌هایش را دوباره دید.',
          ],
          [
            'Having lost his keys, he had to wait outside.',
            'having',
            'چون کلیدهایش را گم کرده بود، مجبور شد بیرون منتظر بماند.',
          ],
          [
            'Written in simple English, the book is easy to follow.',
            'pp',
            'این کتاب که به انگلیسی ساده نوشته شده، دنبال کردنش آسان است.',
          ],
          ['Not knowing the answer, I kept silent.', 'ing', 'چون جواب را نمی‌دانستم، ساکت ماندم.'],
          [
            'Having been warned twice, they ignored the sign.',
            'having',
            'با اینکه دو بار به آن‌ها هشدار داده شده بود، تابلو را نادیده گرفتند.',
          ],
          [
            'Surrounded by mountains, the village is very quiet.',
            'pp',
            'دهکده که کوه‌ها احاطه‌اش کرده‌اند، بسیار آرام است.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-participle',
      'gapfill',
      meta(
        'جمله‌ی وصفی',
        'شکل درست فعل را در ابتدای جمله انتخاب کن.',
        ['grammar', 'en-b21-participle-clauses'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ along the beach, I found an old coin.',
            'Walking',
            [
              ['Walked', 'فاعل خودش راه می‌رفته است (معلوم)؛ شکل -ing لازم است، نه اسم مفعول.'],
              ['To walk', 'برای دو کاری که همزمان انجام می‌شود -ing می‌آید، نه to.'],
              ['Walks', 'در جمله‌ی وصفی فعل صرف‌شده نمی‌آید؛ -ing لازم است.'],
            ],
            'در حال قدم زدن در ساحل، سکه‌ی قدیمی‌ای پیدا کردم.',
          ),
          g(
            'g2',
            '___ already seen the film, I didn’t want to go again.',
            'Having',
            [
              ['Had', 'در جمله‌ی وصفی قبلیِ کار با Having + اسم مفعول ساخته می‌شود.'],
              ['Have', 'در جمله‌ی وصفی Having لازم است، نه Have.'],
              ['Being', 'Being + اسم مفعول مجهول است؛ برای کار قبلیِ معلوم Having seen می‌گوییم.'],
            ],
            'چون فیلم را قبلاً دیده بودم، نمی‌خواستم دوباره بروم.',
          ),
          g(
            'g3',
            '___ in 1850, the bridge is still in use today.',
            'Built',
            [
              ['Building', 'پل را می‌سازند (مجهول)؛ اسم مفعول Built لازم است.'],
              ['Having built', 'پل خودش نساخته است؛ معنی مجهول است: Built.'],
              ['Being build', 'اسم مفعول build است: built (و Being لازم نیست).'],
            ],
            'این پل که در ۱۸۵۰ ساخته شده، هنوز هم استفاده می‌شود.',
          ),
          g(
            'g4',
            '___ what to say, he stayed silent.',
            'Not knowing',
            [
              ['Knowing not', 'در جمله‌ی وصفی منفی not قبل از -ing می‌آید: Not knowing.'],
              ['Not known', 'اسم مفعول مجهول است؛ فاعل خودش نمی‌دانسته است: Not knowing.'],
              [
                'Don’t knowing',
                'بعد از Don’t فعل ساده می‌آید و -ing نه؛ شکل درست Not knowing است.',
              ],
            ],
            'چون نمی‌دانست چه بگوید، ساکت ماند.',
          ),
          g(
            'g5',
            'After ___ the instructions, he started the machine.',
            'reading',
            [
              ['read', 'بعد از After در جمله‌ی وصفی -ing می‌آید: After reading.'],
              ['to read', 'بعد از حرف اضافه (After) -ing می‌آید، نه to.'],
              ['having reading', 'بعد از having اسم مفعول می‌آید (read)، نه -ing.'],
            ],
            'بعد از خواندن دستورالعمل، دستگاه را روشن کرد.',
          ),
          g(
            'g6',
            'While ___ for the bus, I met an old friend.',
            'waiting',
            [
              ['wait', 'بعد از While در جمله‌ی وصفی -ing می‌آید.'],
              ['waited', 'کار انتظار هم‌زمان و معلوم است؛ -ing لازم است.'],
              ['to wait', 'بعد از While در جمله‌ی وصفی -ing می‌آید، نه to.'],
            ],
            'در حالی که منتظر اتوبوس بودم، یک دوست قدیمی را دیدم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-reduced',
      'gapfill',
      meta(
        'موصولی کوتاه‌شده',
        'جمله‌ی موصولی را به -ing، اسم مفعول یا to کوتاه کن.',
        ['grammar', 'en-b21-reduced-relative'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The man ___ next to the window is my uncle.',
            'sitting',
            [
              ['sits', 'در جمله‌ی کوتاه‌شده فعل صرف‌شده نمی‌آید؛ -ing لازم است: sitting.'],
              ['sat', 'sat برای گذشته است؛ در جمله‌ی کوتاه‌شده‌ی معلوم -ing می‌آید.'],
              ['who sitting', 'یا who sits می‌گوییم، یا فقط sitting؛ who sitting غلط است.'],
            ],
            'مردی که کنار پنجره نشسته عموی من است.',
          ),
          g(
            'g2',
            'Most of the cars ___ in Germany are exported.',
            'made',
            [
              ['making', 'ماشین‌ها ساخته می‌شوند (مجهول)؛ اسم مفعول made لازم است.'],
              ['who made', 'who برای آدم‌هاست و ماشین‌ها خودشان نمی‌سازند.'],
              ['which making', 'مجهول لازم است؛ which were made یا فقط made.'],
            ],
            'بیشتر ماشین‌هایی که در آلمان ساخته می‌شوند صادر می‌شوند.',
          ),
          g(
            'g3',
            'She was the first woman ___ the prize.',
            'to win',
            [
              ['winning', 'بعد از the first (و the last، the only) مصدر با to می‌آید.'],
              ['won', 'won فعل گذشته است؛ بعد از the first woman مصدر با to می‌آید.'],
              ['who winning', 'یا who won می‌گوییم، یا to win؛ who winning غلط است.'],
            ],
            'او اولین زنی بود که این جایزه را برد.',
          ),
          g(
            'g4',
            'I’ve got nothing ___ tonight.',
            'to do',
            [
              ['do', 'بعد از nothing (و something، anything) مصدر با to می‌آید.'],
              ['did', 'بعد از nothing مصدر با to می‌آید، نه گذشته.'],
              ['for do', 'بعد از for فعل ساده نمی‌آید؛ بعد از nothing مصدر با to می‌آید.'],
            ],
            'امشب کاری ندارم که انجام بدهم.',
          ),
          g(
            'g5',
            'The students ___ law at this university must pass an exam.',
            'studying',
            [
              ['studied', 'دانشجویان خودشان درس می‌خوانند (معلوم)؛ -ing لازم است.'],
              ['who studying', 'یا who study می‌گوییم، یا فقط studying.'],
              [
                'to study',
                'to study برای هدف یا the first / the last به کار می‌رود؛ اینجا -ing لازم است.',
              ],
            ],
            'دانشجویانی که در این دانشگاه حقوق می‌خوانند باید امتحان بدهند.',
          ),
          g(
            'g6',
            'The book ___ on the table belongs to me.',
            'lying',
            [
              [
                'lain',
                'lain اسم مفعول است و مجهول معنی می‌دهد؛ کتاب خودش افتاده است (معلوم): lying.',
              ],
              ['lied', 'lied از lie به معنی دروغ گفتن است؛ برای «افتاده» lying می‌گوییم.'],
              ['that lying', 'یا that lies می‌گوییم، یا فقط lying.'],
            ],
            'کتابی که روی میز است مال من است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های وصفی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b21-participle-clauses'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'در حال قدم زدن در ساحل، صدفی پیدا کردم.', [
            'Walking',
            'along',
            'the',
            'beach,',
            'I',
            'found',
            'a',
            'shell.',
          ]),
          sent('s2', 'چون امتحان را تمام کرده بود، اتاق را ترک کرد.', [
            'Having',
            'finished',
            'the',
            'exam,',
            'she',
            'left',
            'the',
            'room.',
          ]),
          sent('s3', 'این هتل که در ۱۸۸۰ ساخته شده، حالا موزه است.', [
            'Built',
            'in',
            '1880,',
            'the',
            'hotel',
            'is',
            'now',
            'a',
            'museum.',
          ]),
          sent('s4', 'چون جواب را نمی‌دانستم، ساکت ماندم.', [
            'Not',
            'knowing',
            'the',
            'answer,',
            'I',
            'kept',
            'silent.',
          ]),
          sent('s5', 'مردی که کنار پنجره نشسته عموی من است.', [
            'The',
            'man',
            'sitting',
            'next',
            'to',
            'the',
            'window',
            'is',
            'my',
            'uncle.',
          ]),
          sent('s6', 'او اولین زنی بود که این جایزه را برد.', [
            'She',
            'was',
            'the',
            'first',
            'woman',
            'to',
            'win',
            'the',
            'prize.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز جمله‌ی وصفی', 'درست یا غلط؟', ['grammar', 'en-b21-reduced-relative'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Walking home, I met my teacher.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Walking home, my teacher called me.» یعنی من پیاده می‌رفتم.',
            false,
            'فاعل جمله‌ی وصفی همان فاعل جمله‌ی اصلی است؛ اینجا معلم پیاده می‌رفته است.',
          ),
          tf('b3', 'جمله‌ی «Having eaten, we left.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Having ate, we left.» درست است.',
            false,
            'بعد از Having اسم مفعول می‌آید: Having eaten.',
          ),
          tf('b5', 'جمله‌ی «The girl standing there is my cousin.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «The girl stands there is my cousin.» درست است.',
            false,
            'یا who stands there، یا standing there؛ دو فعل صرف‌شده پشت هم نمی‌آید.',
          ),
          tf(
            'b7',
            'جمله‌ی «The letter writing by Tom arrived.» درست است.',
            false,
            'نامه نوشته شده است (مجهول)؛ اسم مفعول می‌آید: written by Tom.',
          ),
          tf('b8', 'جمله‌ی «Not wanting to be late, she took a taxi.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'عکس‌های سفر',
        'مکان‌ها و آدم‌ها را با جمله‌ی وصفی توصیف کن.',
        ['communication', 'life-paths'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'travel-photos',
            title: 'عکس‌های سفر',
            emoji: '📸',
            setting: 'دوستت عکس‌های سفرت را می‌بیند.',
            turns: [
              say(
                'Dan',
                'These photos are great. Where did you take them?',
                'این عکس‌ها عالی‌اند. کجا گرفتی‌شان؟',
              ),
              you(
                'Most were taken in a village surrounded by mountains.',
                [
                  'Most were taken in a village surround by mountains.',
                  'اینجا مجهول است؛ اسم مفعول surrounded لازم است.',
                ],
                [
                  'Most were taken in a village surrounding by mountains.',
                  'با by مجهول می‌سازیم؛ surrounded by درست است، نه surrounding by.',
                ],
              ),
              say('Dan', 'What was the trip like?', 'سفر چطور بود؟'),
              you(
                'Having arrived late, we missed the sunset.',
                [
                  'Having arrive late, we missed the sunset.',
                  'بعد از Having اسم مفعول می‌آید: Having arrived.',
                ],
                [
                  'To arrive late, we missed the sunset.',
                  'بعد از کار انجام‌شده Having arrived می‌گوییم، نه To arrive.',
                ],
              ),
              say('Dan', 'Did you meet anyone interesting?', 'کسی جالبی هم دیدی؟'),
              you(
                'Yes, the woman running our hotel was a famous chef.',
                [
                  'Yes, the woman runs our hotel was a famous chef.',
                  'دو فعل صرف‌شده پشت هم نمی‌آید؛ یا who runs یا running.',
                ],
                [
                  'Yes, the woman run our hotel was a famous chef.',
                  'برای جمله‌ی موصولی کوتاه‌شده‌ی معلوم -ing لازم است: running.',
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
        'چالش: جمله‌ی وصفی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'life-paths'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'bustling', 'پرجنب‌وجوش', ['متروک، خلوت', 'دنج', 'نفس‌گیر']),
          qs('c2', 'setback', 'ناکامی، عقب‌افتادگی', ['دستاورد', 'پیشگام', 'جاه‌طلبی']),
          q('c3', '___ the instructions carefully, she opened the box.', 'Having read', [
            'Have read',
            'Read',
            'Being read',
          ]),
          q('c4', 'The man ___ the phone is my boss.', 'answering', [
            'answered',
            'answers',
            'to answer',
          ]),
          q('c5', 'Which sentence is correct?', 'Walking down the road, I saw a fox.', [
            'Walked down the road, I saw a fox.',
            'Having walking down the road, I saw a fox.',
            'Walking down the road, saw I a fox.',
          ]),
          q('c6', 'Most of the cars ___ here are electric.', 'sold', [
            'selling',
            'sell',
            'who sold',
          ]),
          qs('c7', 'deserted', 'متروک، خلوت', ['پرمنظره', 'گسترده', 'در حال فروریختن']),
          q('c8', 'He was the last person ___ the building.', 'to leave', [
            'leaving',
            'left',
            'who leaving',
          ]),
        ],
      },
    ),
  ],
};
