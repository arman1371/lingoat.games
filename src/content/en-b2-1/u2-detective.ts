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

const U = 'en-b2-1-detective';

const clueList = vocabList(U, 'سرنخ و تحقیق', [
  ['forensic', 'جنایی، مربوط به پزشکی قانونی', '🔎'],
  ['accomplice', 'همدست', '🕵️'],
  ['giveaway', 'نشانه‌ی لورفتن', '🧩'],
  ['bystander', 'تماشاچی، ناظر', '👁️'],
  ['alibi', 'اثبات حضور در جای دیگر', '🧾'],
  ['motive', 'انگیزه', '💢'],
  ['culprit', 'مقصر، عامل', '🫵'],
  ['investigate', 'بررسی کردن، تحقیق کردن', '🔬'],
  ['testify', 'شهادت دادن', '🗣️'],
  ['trace', 'ردپا، اثر', '👣'],
  ['vanish', 'ناپدید شدن', '💨'],
  ['puzzling', 'گیج‌کننده', '❓'],
]);

const guessList = vocabList(U, 'حدس و نتیجه‌گیری', [
  ['blatant', 'آشکار و بی‌پروا', '👀'],
  ['evidently', 'به‌وضوح، آشکارا', '🙄'],
  ['presumably', 'احتمالاً، به فرض', '💭'],
  ['conclude', 'نتیجه گرفتن', '🧮'],
  ['rule out', 'منتفی دانستن', '🚫'],
  ['jump to conclusions', 'عجولانه نتیجه گرفتن', '🦘'],
  ['plausible', 'باورپذیر', '👍'],
  ['far-fetched', 'دور از ذهن', '🛸'],
  ['misleading', 'گمراه‌کننده', '🪤'],
  ['baffled', 'گیج و مبهوت', '😵'],
  ['beyond doubt', 'بدون هیچ شک', '💯'],
  ['convincing', 'قانع‌کننده', '✅'],
]);

const all = [...clueList, ...guessList];

export const detective: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 2,
    title: 'Who did it?',
    subtitle: 'حدس درباره‌ی گذشته: must have، can’t have، might have، could have و needn’t have',
    emoji: '🕵️',
    goals: [
      'درباره‌ی ماجرای مرموز و سرنخ‌ها حرف بزنم',
      'با must have، can’t have و might have درباره‌ی گذشته حدس بزنم',
      'با could have، ought to have و needn’t have انتقاد و کار غیرضروری را بگویم',
    ],
    grammar: [
      'must / can’t / might + have + past participle',
      'could have, ought to have, needn’t have',
    ],
    vocabFields: ['سرنخ و تحقیق', 'حدس و نتیجه‌گیری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'law-crime', {
      a: { title: 'سرنخ و تحقیق', description: 'مدرک، مظنون و شاهد.', words: clueList },
      b: {
        title: 'حدس و نتیجه‌گیری',
        description: 'آشکار، باورپذیر و گیج‌کننده.',
        words: guessList,
      },
      listen: [
        'forensic',
        'accomplice',
        'bystander',
        'testify',
        'blatant',
        'presumably',
        'plausible',
        'baffled',
      ],
      spell: [
        ['unscramble', 'forensic', 'جنایی، مربوط به پزشکی قانونی', '🔎'],
        ['unscramble', 'accomplice', 'همدست', '🕵️'],
        ['type', 'bystander', 'تماشاچی، ناظر', '👁️'],
        ['type', 'testify', 'شهادت دادن', '🗣️'],
        ['type', 'vanish', 'ناپدید شدن', '💨'],
        ['type', 'blatant', 'آشکار و بی‌پروا', '👀'],
      ],
    }),

    activity(
      U,
      'sort-deduction',
      'sortit',
      meta(
        'مطمئن یا نامطمئن؟',
        'جمله حدس قوی است یا حدس ضعیف؟',
        ['grammar', 'en-b21-past-deduction'],
        1,
        3,
      ),
      {
        instruction: 'گوینده چقدر درباره‌ی گذشته مطمئن است؟',
        buckets: [
          { id: 'sure', label: 'تقریباً مطمئن', emoji: '💯' },
          { id: 'unsure', label: 'ممکن است', emoji: '🤷' },
        ],
        items: cards('c', [
          ['She must have forgotten her keys.', 'sure', 'حتماً کلیدهایش را فراموش کرده است.'],
          ['He might have taken the wrong train.', 'unsure', 'ممکن است سوار قطار اشتباه شده باشد.'],
          [
            'They can’t have left yet; their car is still here.',
            'sure',
            'هنوز نمی‌توانند رفته باشند؛ ماشینشان هنوز اینجاست.',
          ],
          ['It may have been a prank.', 'unsure', 'شاید شوخی بوده است.'],
          [
            'You couldn’t have seen him; he was abroad.',
            'sure',
            'نمی‌توانستی او را دیده باشی؛ خارج از کشور بود.',
          ],
          [
            'The thief could have entered through the window.',
            'unsure',
            'دزد ممکن است از پنجره وارد شده باشد.',
          ],
          ['Someone must have told her the secret.', 'sure', 'حتماً کسی راز را به او گفته است.'],
          ['She may not have received my message.', 'unsure', 'شاید پیام مرا نگرفته باشد.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-deduction',
      'gapfill',
      meta(
        'حدس درباره‌ی گذشته',
        'میزان اطمینانِ جمله را با فعل کمکی درست نشان بده.',
        ['grammar', 'en-b21-past-deduction'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The ground is wet, so I’m sure it ___ rained.',
            'must have',
            [
              ['can’t have', 'can’t have یعنی مطمئنم که نبارید؛ ولی زمین خیس است.'],
              ['should have', 'should have انتقاد یا توصیه است، نه حدس.'],
            ],
            'زمین خیس است، پس مطمئنم باران آمده.',
          ),
          g(
            'g2',
            'He was with me all evening. He ___ stolen the car. I’m certain.',
            'can’t have',
            [
              ['must have', 'must have یعنی مطمئنم که این کار را کرده؛ ولی او تمام شب با من بود.'],
              ['should have', 'should have انتقاد است، نه حدس.'],
            ],
            'تمام شب با من بود. نمی‌تواند ماشین را دزدیده باشد. مطمئنم.',
          ),
          g(
            'g3',
            'I can’t find my wallet. I’m not sure, but I ___ left it in the café.',
            'might have',
            [
              ['must have', 'گوینده مطمئن نیست؛ must have حدس خیلی قوی است.'],
              ['can’t have', 'can’t have یعنی مطمئنم نگذاشته‌ام؛ ولی گوینده مطمئن نیست.'],
            ],
            'کیف پولم را پیدا نمی‌کنم. مطمئن نیستم، ولی شاید آن را در کافه جا گذاشته باشم.',
          ),
          g(
            'g4',
            'She looks exhausted. She ___ working all night.',
            'must have been',
            [
              [
                'must have',
                'برای کاری که ادامه داشته باید been + -ing بیاید: must have been working.',
              ],
              ['must be', 'must be برای حال است؛ کار در شب گذشته انجام می‌شده است.'],
            ],
            'خیلی خسته به نظر می‌رسد. حتماً تمام شب کار می‌کرده است.',
          ),
          g(
            'g5',
            'We rang the bell, but nobody answered. They ___ at home, perhaps.',
            'might not have been',
            [
              [
                'can’t have been',
                'can’t have been یعنی مطمئنم نبودند؛ ولی با perhaps فقط احتمال می‌دهیم.',
              ],
              ['must not have been', 'برای احتمال ضعیف might not have been مناسب‌تر است.'],
            ],
            'زنگ زدیم ولی کسی جواب نداد. شاید خانه نبودند.',
          ),
          g(
            'g6',
            'The suspect has an alibi: he was in Paris. He ___ committed the crime in London.',
            'can’t have',
            [
              [
                'must have',
                'must have یعنی مطمئنم کرده؛ ولی alibi نشان می‌دهد نمی‌تواند در لندن بوده باشد.',
              ],
              ['might have', 'alibi امکان را کاملاً از بین می‌برد؛ might have حدس ضعیف است.'],
            ],
            'مظنون alibi دارد: در پاریس بود. نمی‌تواند در لندن مرتکب جرم شده باشد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-criticism',
      'gapfill',
      meta(
        'could have، ought to have، needn’t have',
        'شکل و معنی را با هم درست انتخاب کن.',
        ['grammar', 'en-b21-could-needn-have'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The test was cancelled, so all my studying was unnecessary. I ___ studied so hard.',
            'needn’t have',
            [
              ['couldn’t have', 'couldn’t have یعنی ممکن نبود؛ ولی تو درس خواندی.'],
              ['might not have', 'might not have حدس درباره‌ی گذشته است، نه «لازم نبود».'],
            ],
            'امتحان لغو شد، پس درس خواندنم بی‌فایده بود. لازم نبود این‌قدر درس بخوانم.',
          ),
          g(
            'g2',
            'Luckily you’re alive, but you ___ been killed driving that fast!',
            'could have',
            [
              ['must have', 'must have یعنی مطمئنم که این اتفاق افتاد؛ ولی تو زنده‌ای.'],
              ['needn’t have', 'needn’t have یعنی «لازم نبود»؛ اینجا خطر ممکنِ گذشته را می‌گوییم.'],
            ],
            'خوشبختانه زنده‌ای، ولی با آن سرعت می‌توانستی کشته شوی!',
          ),
          g(
            'g3',
            'You ___ apologised. It was your fault.',
            'ought to have',
            [
              ['ought to', 'برای گذشته باید ought to have + اسم مفعول بگویی.'],
              ['ought have', 'بعد از ought همیشه to می‌آید: ought to have.'],
              ['ought to had', 'بعد از ought to have اسم مفعول می‌آید، نه had.'],
            ],
            'باید معذرت‌خواهی می‌کردی. تقصیر تو بود.',
          ),
          g(
            'g4',
            'I went straight in, because I ___ in the waiting room.',
            'didn’t need to wait',
            [
              [
                'needn’t have waited',
                'needn’t have waited یعنی منتظر شدم و لازم نبود؛ ولی او مستقیم رفت داخل.',
              ],
              ['couldn’t have waited', 'couldn’t have waited معنی «لازم نبود» نمی‌دهد.'],
            ],
            'مستقیم رفتم داخل، چون لازم نبود در اتاق انتظار صبر کنم.',
          ),
          g(
            'g5',
            'I ___ gone to university, but I chose to start working.',
            'could have',
            [
              ['must have', 'must have یعنی مطمئنم رفتم؛ ولی گوینده نرفت.'],
              [
                'needn’t have',
                'needn’t have یعنی «لازم نبود»، ولی اینجا فرصتِ ازدست‌رفته را می‌گوییم.',
              ],
              ['can’t have', 'can’t have یعنی مطمئنم که امکان نداشت؛ ولی او امکانش را داشت.'],
            ],
            'می‌توانستم دانشگاه بروم، ولی کار را انتخاب کردم.',
          ),
          g(
            'g6',
            'I ___ eaten so much cake. Now I feel sick.',
            'shouldn’t have',
            [
              ['can’t have', 'can’t have حدس است؛ گوینده از کار خودش پشیمان است.'],
              ['might not have', 'might not have یعنی شاید نخورده باشم؛ ولی او خورده است.'],
              [
                'wouldn’t have',
                'wouldn’t have جواب شرط است؛ برای پشیمانی shouldn’t have می‌گوییم.',
              ],
            ],
            'نباید این‌قدر کیک می‌خوردم. حالا حالم بد است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('حدس و انتقاد', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b21-past-deduction'], 2, 4),
      {
        items: [
          sent('s1', 'او حتماً کلیدهایش را فراموش کرده است.', [
            'She',
            'must',
            'have',
            'forgotten',
            'her',
            'keys.',
          ]),
          sent('s2', 'او نمی‌تواند آن را دزدیده باشد؛ آن شب در پاریس بود.', [
            'He',
            'can’t',
            'have',
            'stolen',
            'it;',
            'he',
            'was',
            'in',
            'Paris',
            'that',
            'night.',
          ]),
          sent('s3', 'ممکن است قطار را از دست داده باشند.', [
            'They',
            'might',
            'have',
            'missed',
            'the',
            'train.',
          ]),
          sent('s4', 'حتماً تمام شب کار می‌کرده است.', [
            'She',
            'must',
            'have',
            'been',
            'working',
            'all',
            'night.',
          ]),
          sent('s5', 'لازم نبود این‌قدر نگران باشی.', [
            'You',
            'needn’t',
            'have',
            'worried',
            'so',
            'much.',
          ]),
          sent('s6', 'می‌توانستی به من زنگ بزنی!', ['You', 'could', 'have', 'called', 'me!']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز حدس درباره‌ی گذشته', 'درست یا غلط؟', ['grammar', 'en-b21-past-deduction'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «He must have missed the bus.» یعنی تقریباً مطمئنم اتوبوس را از دست داده.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «She can’t have known the answer.» یعنی شاید جواب را نمی‌دانسته.',
            false,
            'can’t have یعنی مطمئنم که نمی‌دانسته؛ برای «شاید» might not have می‌گوییم.',
          ),
          tf('b3', 'جمله‌ی «They might have got lost.» یعنی ممکن است گم شده باشند.', true),
          tf('b4', 'جمله‌ی «You needn’t have come.» یعنی آمدی و لازم نبود.', true),
          tf('b5', 'جمله‌ی «He must have been sleeping.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «You should of seen her face.» درست است.',
            false,
            'شکل درست should have است، نه should of.',
          ),
          tf(
            'b7',
            'جمله‌ی «I could have passed, but I didn’t study.» یعنی می‌توانستم قبول شوم، ولی نشدم.',
            true,
          ),
          tf(
            'b8',
            'جمله‌ی «They can’t have arrived yet; their flight lands at six.» درست است.',
            true,
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'کیک کجا رفت؟',
        'مثل کارآگاه درباره‌ی گذشته حدس بزن.',
        ['communication', 'law-crime'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'missing-cake',
            title: 'کیک گم‌شده',
            emoji: '🍰',
            setting: 'هم‌خانه‌ات می‌پرسد تکه‌ی آخر کیک کجا رفته.',
            turns: [
              say(
                'Lena',
                'Who ate the last slice of cake? It was here an hour ago.',
                'کی آخرین تکه‌ی کیک را خورد؟ یک ساعت پیش اینجا بود.',
              ),
              you(
                'It must have been Tom. He was in the kitchen earlier.',
                [
                  'It must been Tom. He was in the kitchen earlier.',
                  'بعد از must برای گذشته have + اسم مفعول می‌آید: must have been.',
                ],
                [
                  'It can’t have been Tom. He was in the kitchen earlier.',
                  'وقتی تام در آشپزخانه بوده، حدس قوی must have است نه can’t have.',
                ],
              ),
              say(
                'Lena',
                'Tom says he was out all afternoon.',
                'تام می‌گوید تمام بعدازظهر بیرون بود.',
              ),
              you(
                'Then it can’t have been him. Maybe it was Sara.',
                [
                  'Then it must have been him. Maybe it was Sara.',
                  'اگر بیرون بوده، نمی‌تواند او باشد: can’t have been.',
                ],
                [
                  'Then it can’t been him. Maybe it was Sara.',
                  'بعد از can’t برای گذشته have + اسم مفعول می‌آید: can’t have been.',
                ],
              ),
              say(
                'Lena',
                'She might have taken it for her kids.',
                'شاید آن را برای بچه‌هایش برده باشد.',
              ),
              you(
                'Possibly. She should have asked us first, though.',
                [
                  'Possibly. She should of asked us first, though.',
                  'شکل درست should have است، نه should of.',
                ],
                [
                  'Possibly. She should ask us first, though.',
                  'کار گذشته بوده؛ باید should have asked بگویی.',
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
      meta('چالش: کارآگاه', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'law-crime'], 3, 4),
      {
        questions: [
          qs('c1', 'forensic', 'جنایی، مربوط به پزشکی قانونی', ['انگیزه', 'سرنخ', 'مظنون']),
          qs('c2', 'alibi', 'اثبات حضور در جای دیگر', ['اعتراف', 'ردپا', 'شاهد']),
          q('c3', 'The window is open and the TV is gone. Someone ___ broken in.', 'must have', [
            'can’t have',
            'needn’t have',
            'should have',
          ]),
          q('c4', 'He ___ have stolen it. He was in hospital that night.', 'can’t', [
            'must',
            'needn’t',
            'should',
          ]),
          q('c5', 'I bought a ticket, but entry was free. I ___ one.', 'needn’t have bought', [
            'can’t have bought',
            'must have bought',
            'mightn’t buy',
          ]),
          q('c6', 'Which sentence is correct?', 'She must have been waiting for hours.', [
            'She must have waiting for hours.',
            'She must be waited for hours.',
            'She must has been waiting for hours.',
          ]),
          qs('c7', 'rule out', 'منتفی دانستن', ['گیج شدن', 'اعتراف کردن', 'ناپدید شدن']),
          q('c8', 'You ___ been hurt on those stairs! Be careful next time.', 'could have', [
            'must have',
            'needn’t have',
            'should have',
          ]),
        ],
      },
    ),
  ],
};
