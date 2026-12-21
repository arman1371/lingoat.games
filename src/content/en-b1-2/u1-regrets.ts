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

const U = 'en-b1-2-regrets';

const mistakeList = vocabList(U, 'اشتباه و پشیمانی', [
  ['blame', 'سرزنش کردن، مقصر دانستن', '👉'],
  ['forgive', 'بخشیدن', '🕊️'],
  ['ashamed', 'شرمنده', '😳'],
  ['guilty', 'گناه‌کار، دچار عذاب وجدان', '😔'],
  ['oversleep', 'خواب ماندن', '😴'],
  ['misunderstand', 'اشتباه فهمیدن', '🙈'],
  ['take a risk', 'ریسک کردن', '🎲'],
  ['waste', 'هدر دادن', '🗑️'],
  ['lucky escape', 'نجات با شانس', '🍀'],
  ['too late', 'خیلی دیر', '⏰'],
  ['mess up', 'خراب کردن', '💥'],
  ['accuse', 'متهم کردن', '☝️'],
]);

const chanceList = vocabList(U, 'فرصت و نتیجه', [
  ['opportunity', 'فرصت', '🚪'],
  ['consequence', 'پیامد', '⛓️'],
  ['outcome', 'نتیجه‌ی نهایی', '🏁'],
  ['chance', 'شانس، امکان', '🎰'],
  ['lesson', 'درس', '📘'],
  ['turn out', 'از آب درآمدن، معلوم شدن', '🔄'],
  ['give up', 'تسلیم شدن، رها کردن', '🏳️'],
  ['second chance', 'فرصت دوباره', '🔁'],
  ['miss out', 'فرصتی را از دست دادن', '🚫'],
  ['take advantage of', 'استفاده کردن از', '🧲'],
  ['in hindsight', 'وقتی به گذشته نگاه می‌کنم', '🔍'],
  ['learn the hard way', 'با تجربه‌ی تلخ یاد گرفتن', '🧱'],
]);

const all = [...mistakeList, ...chanceList];

export const regrets: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 1,
    title: 'If only I had known',
    subtitle: 'اشتباه و پشیمانی: شرطی سوم، should have و I wish + had',
    emoji: '🤦',
    goals: [
      'درباره‌ی اشتباه‌ها و فرصت‌های از دست رفته حرف بزنم',
      'جمله‌ی شرطی سوم (If I had known, I would have …) بسازم',
      'با should have و shouldn’t have پشیمانی یا انتقاد را بیان کنم',
    ],
    grammar: ['third conditional', 'should have + past participle', 'I wish / if only + had'],
    vocabFields: ['اشتباه و پشیمانی', 'فرصت و نتیجه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'mishaps-regrets', {
      a: { title: 'اشتباه و پشیمانی', description: 'سرزنش، بخشش و شرمندگی.', words: mistakeList },
      b: { title: 'فرصت و نتیجه', description: 'فرصت، پیامد و درس گرفتن.', words: chanceList },
      listen: [
        'blame',
        'forgive',
        'ashamed',
        'oversleep',
        'opportunity',
        'consequence',
        'lesson',
        'second chance',
      ],
      spell: [
        ['unscramble', 'forgive', 'بخشیدن', '🕊️'],
        ['unscramble', 'opportunity', 'فرصت', '🚪'],
        ['type', 'blame', 'سرزنش کردن', '👉'],
        ['type', 'guilty', 'گناه‌کار', '😔'],
        ['type', 'waste', 'هدر دادن', '🗑️'],
        ['type', 'lesson', 'درس', '📘'],
      ],
    }),

    activity(
      U,
      'sort-conditional',
      'sortit',
      meta(
        'شرطی دوم یا سوم؟',
        'جمله درباره‌ی حالِ خیالی است یا گذشته‌ی خیالی؟',
        ['grammar', 'en-b12-third-conditional'],
        1,
        3,
      ),
      {
        instruction: 'این جمله‌ی شرطی دوم (حال خیالی) است یا سوم (گذشته‌ی خیالی)؟',
        buckets: [
          { id: 'second', label: 'دوم (حال)', emoji: '🌠' },
          { id: 'third', label: 'سوم (گذشته)', emoji: '⏮️' },
        ],
        items: cards('c', [
          [
            'If I had studied, I would have passed.',
            'third',
            'اگر درس خوانده بودم، قبول می‌شدم (ولی نخواندم).',
          ],
          [
            'If I studied more, I would pass.',
            'second',
            'اگر بیشتر درس بخوانم / می‌خواندم، قبول می‌شوم / می‌شدم.',
          ],
          [
            'If she had left earlier, she wouldn’t have missed the train.',
            'third',
            'اگر زودتر رفته بود، قطار را از دست نمی‌داد.',
          ],
          [
            'If he knew the answer, he would tell us.',
            'second',
            'اگر جواب را می‌دانست، به ما می‌گفت.',
          ],
          [
            'We would have won if we had played better.',
            'third',
            'اگر بهتر بازی کرده بودیم، برده بودیم.',
          ],
          [
            'If I had a car, I would drive to work.',
            'second',
            'اگر ماشین داشتم، با آن به سر کار می‌رفتم.',
          ],
          [
            'If they hadn’t argued, they would have stayed friends.',
            'third',
            'اگر دعوا نکرده بودند، دوست مانده بودند.',
          ],
          [
            'What would you do if you won the lottery?',
            'second',
            'اگر برنده‌ی لاتاری می‌شدی چه می‌کردی؟',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-third',
      'gapfill',
      meta('شرطی سوم', 'شکل درست فعل را انتخاب کن.', ['grammar', 'en-b12-third-conditional'], 2, 4),
      {
        items: [
          g(
            'g1',
            'If I ___ the alarm, I wouldn’t have been late.',
            'had heard',
            [
              ['heard', 'برای گذشته‌ی خیالی بعد از if باید had + اسم مفعول بیاید: had heard.'],
              ['would have heard', 'would have فقط در جواب شرط می‌آید، نه بعد از if.'],
            ],
            'اگر صدای زنگ را شنیده بودم، دیر نمی‌کردم.',
          ),
          g(
            'g2',
            'She would have called you if she ___ your number.',
            'had had',
            [
              ['had', 'اسم مفعول have می‌شود had؛ پس گذشته‌ی کامل had had است.'],
              ['would have had', 'would have فقط در جواب شرط می‌آید، نه بعد از if.'],
            ],
            'اگر شماره‌ات را داشت، به تو زنگ می‌زد.',
          ),
          g(
            'g3',
            'If we ___ the map, we wouldn’t have got lost.',
            'had taken',
            [
              ['took', 'برای گذشته‌ی خیالی had + اسم مفعول لازم است: had taken.'],
              ['would take', 'بعد از if نه would، بلکه had + اسم مفعول می‌آید.'],
            ],
            'اگر نقشه را برداشته بودیم، گم نمی‌شدیم.',
          ),
          g(
            'g4',
            'He ___ the job if he had been on time.',
            'would have got',
            [
              [
                'would get',
                'would get برای حال یا آینده‌ی خیالی است؛ اینجا گذشته است: would have got.',
              ],
              ['had got', 'در جواب شرط would have + اسم مفعول می‌آید.'],
            ],
            'اگر سروقت رسیده بود، آن شغل را می‌گرفت.',
          ),
          g(
            'g5',
            'If it hadn’t rained, we ___ to the beach.',
            'would have gone',
            [
              ['would go', 'شرط درباره‌ی گذشته است، پس جواب would have + اسم مفعول می‌شود.'],
              ['had gone', 'had + اسم مفعول در بخش if می‌آید، نه در جواب شرط.'],
            ],
            'اگر باران نیامده بود، به ساحل می‌رفتیم.',
          ),
          g(
            'g6',
            'I wish I ___ harder at school.',
            'had studied',
            [
              [
                'studied',
                'I wish + گذشته درباره‌ی حال است؛ برای پشیمانی از گذشته had + اسم مفعول لازم است.',
              ],
              ['would study', 'بعد از wish برای پشیمانی گذشته had + اسم مفعول می‌آید.'],
            ],
            'کاش در مدرسه بیشتر درس خوانده بودم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-should-have',
      'gapfill',
      meta(
        'should have',
        'سرزنش یا پشیمانی از گذشته را کامل کن.',
        ['grammar', 'en-b12-should-have'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'You ___ told me the truth. Now I’m angry.',
            'should have',
            [
              ['should', 'برای گذشته باید should have + اسم مفعول بگویی.'],
              ['should of', 'should of غلط است؛ شکل درست should have است (در گفتار should’ve).'],
            ],
            'باید حقیقت را به من می‌گفتی. حالا عصبانی‌ام.',
          ),
          g(
            'g2',
            'I ___ stayed up so late. I’m exhausted.',
            'shouldn’t have',
            [
              ['should have', 'معنی برعکس می‌شود: انجام‌شده بد بوده، پس shouldn’t have.'],
              ['shouldn’t', 'برای گذشته shouldn’t have + اسم مفعول لازم است.'],
            ],
            'نباید این‌قدر دیر می‌خوابیدم. خسته‌ام.',
          ),
          g(
            'g3',
            'We missed the bus. We ___ left earlier.',
            'should have',
            [
              ['must have', 'must have برای حدس درباره‌ی گذشته است، نه توصیه.'],
              ['would have', 'would have جواب شرط است؛ برای «باید می‌کردیم» should have بگو.'],
            ],
            'اتوبوس را از دست دادیم. باید زودتر راه می‌افتادیم.',
          ),
          g(
            'g4',
            'He ___ driven so fast. It was dangerous.',
            'shouldn’t have',
            [
              ['shouldn’t', 'برای گذشته شکل کامل shouldn’t have + اسم مفعول را بگو.'],
              ['wouldn’t have', 'wouldn’t have جواب شرط است؛ برای انتقاد shouldn’t have می‌گوییم.'],
            ],
            'نباید این‌قدر تند رانندگی می‌کرد. خطرناک بود.',
          ),
          g(
            'g5',
            'It’s too late now. I ___ listened to her advice.',
            'should have',
            [
              ['should', 'برای کاری که در گذشته نکردی should have لازم است.'],
              ['must have', 'must have یعنی «حتماً … بوده»، نه «باید می‌کردم».'],
            ],
            'حالا دیر شده. باید به نصیحتش گوش می‌دادم.',
          ),
          g(
            'g6',
            'If only I ___ the offer!',
            'had accepted',
            [
              ['accepted', 'If only برای پشیمانی گذشته had + اسم مفعول می‌خواهد.'],
              ['would accept', 'بعد از If only برای گذشته had + اسم مفعول می‌آید.'],
            ],
            'ای کاش پیشنهاد را قبول کرده بودم!',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های پشیمانی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-third-conditional'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'اگر بیشتر درس خوانده بودم، قبول می‌شدم.', [
            'If',
            'I',
            'had',
            'studied',
            'harder,',
            'I',
            'would',
            'have',
            'passed.',
          ]),
          sent('s2', 'اگر زودتر راه افتاده بودیم، قطار را از دست نمی‌دادیم.', [
            'If',
            'we',
            'had',
            'left',
            'earlier,',
            'we',
            'wouldn’t',
            'have',
            'missed',
            'the',
            'train.',
          ]),
          sent('s3', 'کاش آن حرف را نزده بودم.', ['I', 'wish', 'I', 'hadn’t', 'said', 'that.']),
          sent('s4', 'باید به او می‌گفتی.', ['You', 'should', 'have', 'told', 'her.'], {
            extra: ['must'],
          }),
          sent('s5', 'اگر بیدار شده بود، دیر نمی‌کرد.', [
            'If',
            'he',
            'had',
            'woken',
            'up,',
            'he',
            'wouldn’t',
            'have',
            'been',
            'late.',
          ]),
          sent('s6', 'نباید وقتم را هدر می‌دادم.', [
            'I',
            'shouldn’t',
            'have',
            'wasted',
            'my',
            'time.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز شرطی سوم', 'درست یا غلط؟', ['grammar', 'en-b12-third-conditional'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «If I would have known, I would have helped.» درست است.',
            false,
            'بعد از if would نمی‌آید: If I had known, I would have helped.',
          ),
          tf('b2', 'جمله‌ی «If she had called, I would have answered.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «If he had studied, he will have passed.» درست است.',
            false,
            'جواب شرط سوم would have + اسم مفعول است: he would have passed.',
          ),
          tf(
            'b4',
            'جمله‌ی «You should of called me.» درست است.',
            false,
            'شکل درست should have است، نه should of.',
          ),
          tf('b5', 'جمله‌ی «I shouldn’t have shouted at him.» یعنی از فریاد زدن پشیمانم.', true),
          tf('b6', 'جمله‌ی «If only I had listened!» پشیمانی از گذشته را نشان می‌دهد.', true),
          tf('b7', '«Forgive» یعنی هدر دادن.', false, 'forgive یعنی بخشیدن؛ هدر دادن waste است.'),
          tf('b8', '«Opportunity» یعنی فرصت.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'اشتباهی که کردم',
        'درباره‌ی یک اشتباه با دوستت حرف بزن.',
        ['communication', 'mishaps-regrets'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'missed-flight',
            title: 'پرواز از دست رفته',
            emoji: '✈️',
            setting: 'دوستت می‌پرسد چرا ناراحتی.',
            turns: [
              say('Ali', 'You look upset. What happened?', 'ناراحت به نظر می‌رسی. چه شده؟'),
              you(
                'I missed my flight. If I had set an alarm, I would have caught it.',
                [
                  'I missed my flight. If I set an alarm, I would have caught it.',
                  'برای گذشته‌ی خیالی بعد از if باید had + اسم مفعول بیاید.',
                ],
                [
                  'I missed my flight. If I would have set an alarm, I would have caught it.',
                  'بعد از if would نمی‌آید: If I had set.',
                ],
              ),
              say(
                'Ali',
                'Oh no! You should have asked me for a lift.',
                'وای نه! باید از من می‌خواستی برسانمت.',
              ),
              you(
                'You’re right. I should have called you.',
                [
                  'You’re right. I should call you.',
                  'برای گذشته باید should have + اسم مفعول بگویی.',
                ],
                [
                  'You’re right. I should of called you.',
                  'should of غلط است؛ should have درست است.',
                ],
              ),
              say(
                'Ali',
                'Don’t blame yourself. It’s not your fault.',
                'خودت را سرزنش نکن. تقصیر تو نیست.',
              ),
              you(
                'Thanks. Next time I won’t oversleep.',
                [
                  'Thanks. Next time I didn’t oversleep.',
                  'درباره‌ی آینده نمی‌توان گذشته‌ی ساده گفت: I won’t oversleep.',
                ],
                [
                  'Thanks. Next time I hadn’t overslept.',
                  'درباره‌ی آینده had + اسم مفعول نمی‌آید: I won’t oversleep.',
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
        'چالش: اشتباه و پشیمانی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'mishaps-regrets'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'consequence', 'پیامد', ['فرصت', 'تقصیر', 'درس']),
          qs('c2', 'oversleep', 'خواب ماندن', ['هدر دادن', 'اشتباه فهمیدن', 'بخشیدن']),
          q('c3', 'If I ___ about the party, I would have come.', 'had known', [
            'knew',
            'would know',
            'have known',
          ]),
          q(
            'c4',
            'Which sentence is correct?',
            'If we had hurried, we would have caught the bus.',
            [
              'If we would have hurried, we would have caught the bus.',
              'If we had hurried, we will have caught the bus.',
              'If we hurried, we would have caught the bus.',
            ],
          ),
          q('c5', 'I’m tired. I ___ so late.', 'shouldn’t have stayed up', [
            'shouldn’t stay up',
            'shouldn’t of stayed up',
            'wouldn’t have stay up',
          ]),
          q('c6', 'Which sentence shows regret about the past?', 'I wish I had studied medicine.', [
            'I wish I studied medicine.',
            'I wish I will study medicine.',
            'I wish I would study medicine.',
          ]),
          qs('c7', 'in hindsight', 'وقتی به گذشته نگاه می‌کنم', [
            'خیلی دیر',
            'فرصت دوباره',
            'نجات با شانس',
          ]),
          q('c8', 'She ___ the exam if she had revised more.', 'would have passed', [
            'will pass',
            'had passed',
            'passed',
          ]),
        ],
      },
    ),
  ],
};
