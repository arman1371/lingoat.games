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

const U = 'en-b2-1-workplace';

const phrasalList = vocabList(U, 'افعال عبارتی کار و فناوری', [
  ['set up', 'راه‌اندازی کردن، برپا کردن', '🔧'],
  ['roll out', 'به‌تدریج عرضه کردن', '🚚'],
  ['back up', 'پشتیبان‌گیری کردن', '💾'],
  ['log in', 'وارد سیستم شدن', '🔑'],
  ['shut down', 'خاموش کردن، تعطیل شدن', '⏻'],
  ['follow up', 'پیگیری کردن', '🛠️'],
  ['look into', 'بررسی کردن', '🔍'],
  ['sort out', 'حل و فصل کردن', '🧹'],
  ['figure out', 'سر درآوردن، پی بردن', '🧠'],
  ['bring up', 'مطرح کردن', '🗣️'],
  ['call off', 'لغو کردن', '📅'],
  ['take over', 'عهده‌دار شدن، تصاحب کردن', '🏢'],
]);

const collocationList = vocabList(U, 'هم‌نشینی‌های کاری', [
  ['meet a deadline', 'به‌موقع تحویل دادن', '⏰'],
  ['take responsibility', 'مسئولیت پذیرفتن', '🧗'],
  ['do research', 'پژوهش کردن', '🔬'],
  ['reach an agreement', 'به توافق رسیدن', '🤝'],
  ['raise concerns', 'نگرانی را مطرح کردن', '🙋'],
  ['run a risk', 'ریسک کردن', '🎢'],
  ['draw a conclusion', 'نتیجه‌گیری کردن', '🧮'],
  ['keep a record', 'سابقه ثبت کردن', '🗂️'],
  ['lose track of', 'ردگیری را از دست دادن', '🌀'],
  ['get the hang of', 'مسلط شدن بر (کاری)', '🪝'],
  ['make an effort', 'تلاش کردن', '💪'],
  ['take the initiative', 'ابتکار عمل به دست گرفتن', '🚀'],
]);

const all = [...phrasalList, ...collocationList];

export const workplace: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 8,
    title: 'Sort it out',
    subtitle:
      'افعال عبارتی (جداشدنی و جدانشدنی) و هم‌نشینی‌های make / do / take / get در کار و فناوری',
    emoji: '💻',
    goals: [
      'افعال عبارتی کار و فناوری را بشناسم',
      'جداشدنی و جدانشدنی بودن فعل عبارتی را و جای ضمیر را درست رعایت کنم',
      'هم‌نشینی‌های make، do، take و get را درست انتخاب کنم',
    ],
    grammar: [
      'separable and inseparable phrasal verbs',
      'three-part phrasal verbs',
      'collocations with make, do, take, get',
    ],
    vocabFields: ['افعال عبارتی کار و فناوری', 'هم‌نشینی‌های کاری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'workplace', {
      a: {
        title: 'افعال عبارتی کار و فناوری',
        description: 'راه‌اندازی، پشتیبان‌گیری و بررسی.',
        words: phrasalList,
      },
      b: {
        title: 'هم‌نشینی‌های کاری',
        description: 'مسئولیت، ددلاین و ریسک.',
        words: collocationList,
      },
      listen: [
        'set up',
        'back up',
        'follow up',
        'figure out',
        'meet a deadline',
        'take responsibility',
        'do research',
        'make an effort',
      ],
      spell: [
        ['type', 'set up', 'راه‌اندازی کردن، برپا کردن', '🔧'],
        ['type', 'back up', 'پشتیبان‌گیری کردن', '💾'],
        ['type', 'sort out', 'حل و فصل کردن', '🧹'],
        ['type', 'call off', 'لغو کردن', '📅'],
        ['type', 'take over', 'عهده‌دار شدن، تصاحب کردن', '🏢'],
        ['type', 'run a risk', 'ریسک کردن', '🎢'],
      ],
    }),

    activity(
      U,
      'sort-separable',
      'sortit',
      meta(
        'جداشدنی یا جدانشدنی؟',
        'آیا ذره را می‌شود بعد از مفعول گذاشت؟',
        ['grammar', 'en-b21-phrasal-verbs'],
        1,
        3,
      ),
      {
        instruction: 'می‌شود گفت turn the offer down (ذره بعد از مفعول)؟',
        buckets: [
          { id: 'separable', label: 'جداشدنی (can split)', emoji: '✂️' },
          { id: 'inseparable', label: 'جدانشدنی', emoji: '🔗' },
        ],
        items: cards('c', [
          ['turn down an offer', 'separable', 'پیشنهادی را رد کردن (turn an offer down).'],
          ['back up a file', 'separable', 'از فایلی پشتیبان گرفتن (back a file up).'],
          ['set up a meeting', 'separable', 'جلسه‌ای را ترتیب دادن (set a meeting up).'],
          ['fill in a form', 'separable', 'فرمی را پر کردن (fill a form in).'],
          [
            'look after a client',
            'inseparable',
            'از مشتری مراقبت کردن (نمی‌گوییم look a client after).',
          ],
          [
            'come across a problem',
            'inseparable',
            'به مشکلی برخوردن (نمی‌گوییم come a problem across).',
          ],
          [
            'get over a failure',
            'inseparable',
            'شکستی را پشت سر گذاشتن (نمی‌گوییم get a failure over).',
          ],
          [
            'run into a colleague',
            'inseparable',
            'اتفاقی همکاری را دیدن (نمی‌گوییم run a colleague into).',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-phrasal',
      'gapfill',
      meta(
        'افعال عبارتی',
        'شکل و جای درست فعل عبارتی را انتخاب کن.',
        ['grammar', 'en-b21-phrasal-verbs'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'These files are important. Please ___ before you shut the laptop down.',
            'back them up',
            [
              ['back up them', 'وقتی مفعول ضمیر است، باید بین فعل و ذره بیاید: back them up.'],
              ['up back them', 'ترتیب درست فعل + ضمیر + ذره است: back them up.'],
              [
                'back up it',
                'it برای یک چیز است و فایل‌ها جمع‌اند؛ ضمیر هم باید بین فعل و ذره بیاید: back them up.',
              ],
            ],
            'این فایل‌ها مهم‌اند. لطفاً قبل از خاموش کردن لپ‌تاپ از آن‌ها پشتیبان بگیر.',
          ),
          g(
            'g2',
            'We’ve run ___ paper. Can you order more?',
            'out of',
            [
              ['out', 'فعل عبارتی سه‌قسمتی است: run out of + اسم.'],
              ['off of', 'عبارت درست run out of است.'],
              ['out from', 'عبارت درست run out of است.'],
            ],
            'کاغذمان تمام شده. می‌توانی بیشتر سفارش بدهی؟',
          ),
          g(
            'g3',
            'I can’t ___ the noise any longer. It’s driving me crazy.',
            'put up with',
            [
              ['put up', 'برای «تحمل کردن» عبارت سه‌قسمتی put up with لازم است.'],
              ['put with up', 'ترتیب درست put up with است.'],
              ['put up on', 'ذره‌ی آخر with است: put up with.'],
            ],
            'دیگر نمی‌توانم این سروصدا را تحمل کنم. دیوانه‌ام می‌کند.',
          ),
          g(
            'g4',
            'She ___ the job offer because the salary was too low.',
            'turned down',
            [
              ['turned off', 'turn off یعنی خاموش کردن؛ برای رد کردن turn down می‌گوییم.'],
              ['turned up', 'turn up یعنی پیدا شدن یا بلند کردن صدا؛ برای رد کردن turn down.'],
              ['turned out', 'turn out یعنی از آب درآمدن؛ برای رد کردن turn down.'],
            ],
            'او پیشنهاد کار را رد کرد، چون حقوق خیلی کم بود.',
          ),
          g(
            'g5',
            'He’s a hard worker. I’m sure he’ll ___ his father’s company one day.',
            'take over',
            [
              ['take after', 'take after یعنی شبیه کسی بودن؛ برای تصاحب شرکت take over.'],
              [
                'take off',
                'take off یعنی بلند شدن (هواپیما) یا درآوردن؛ برای عهده‌دار شدن take over.',
              ],
              ['take in', 'take in یعنی فریب دادن یا جذب کردن؛ برای عهده‌دار شدن take over.'],
            ],
            'او کارمند سخت‌کوشی است. مطمئنم روزی شرکت پدرش را به دست می‌گیرد.',
          ),
          g(
            'g6',
            'I’ve been ___ this holiday for months.',
            'looking forward to',
            [
              ['looking forward', 'بعد از forward باید to بیاید: looking forward to.'],
              ['looking up to', 'look up to یعنی کسی را تحسین کردن؛ برای انتظار look forward to.'],
              [
                'looking out for',
                'look out for یعنی مراقب بودن؛ برای مشتاق انتظار look forward to.',
              ],
            ],
            'ماه‌هاست مشتاق این تعطیلاتم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-collocation',
      'gapfill',
      meta(
        'make، do، take، get',
        'فعل درست را برای هم‌نشینی انتخاب کن.',
        ['grammar', 'en-b21-collocations'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It’s a big decision. Take your time and ___ the right choice.',
            'make',
            [
              ['do', 'با choice فعل make می‌آید: make a choice / make a decision.'],
              ['take', 'برای انتخاب make می‌گوییم، نه take.'],
              ['get', 'برای انتخاب make می‌گوییم، نه get.'],
            ],
            'تصمیم مهمی است. وقت بگذار و انتخاب درست را بکن.',
          ),
          g(
            'g2',
            'She’s ___ research on climate change for her PhD.',
            'doing',
            [
              ['making', 'با research فعل do می‌آید: do research.'],
              ['taking', 'با research فعل do می‌آید: do research.'],
              ['having', 'با research فعل do می‌آید: do research.'],
            ],
            'او برای دکترایش درباره‌ی تغییر اقلیم پژوهش می‌کند.',
          ),
          g(
            'g3',
            'You should ___ a break. You’ve been working for hours.',
            'take',
            [
              ['make', 'برای استراحت take a break می‌گوییم، نه make.'],
              ['do', 'برای استراحت take a break می‌گوییم، نه do.'],
              ['keep', 'برای استراحت take a break می‌گوییم، نه keep.'],
            ],
            'باید استراحت کنی. ساعت‌هاست کار می‌کنی.',
          ),
          g(
            'g4',
            'I finally ___ the hang of the new software.',
            'got',
            [
              ['made', 'عبارت ثابت get the hang of است.'],
              ['took', 'عبارت ثابت get the hang of است.'],
              ['did', 'عبارت ثابت get the hang of است.'],
            ],
            'بالاخره کار با نرم‌افزار جدید دستم آمد.',
          ),
          g(
            'g5',
            'We need to ___ responsibility for our mistakes.',
            'take',
            [
              ['make', 'عبارت ثابت take responsibility است.'],
              ['do', 'عبارت ثابت take responsibility است.'],
              ['give', 'عبارت ثابت take responsibility است.'],
            ],
            'باید مسئولیت اشتباهاتمان را بپذیریم.',
          ),
          g(
            'g6',
            'The company ___ a huge profit last year.',
            'made',
            [
              ['did', 'با profit فعل make می‌آید: make a profit.'],
              ['took', 'با profit فعل make می‌آید: make a profit.'],
              ['held', 'با profit فعل make می‌آید: make a profit.'],
            ],
            'شرکت سال گذشته سود زیادی کرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های کاری', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b21-phrasal-verbs'], 2, 4),
      {
        items: [
          sent('s1', 'لطفاً از آن‌ها پشتیبان بگیر.', ['Please', 'back', 'them', 'up.']),
          sent('s2', 'کاغذمان تمام شده است.', ['We', 'have', 'run', 'out', 'of', 'paper.']),
          sent('s3', 'او پیشنهاد کار را رد کرد.', [
            'She',
            'turned',
            'down',
            'the',
            'job',
            'offer.',
          ]),
          sent('s4', 'دیگر نمی‌توانم این سروصدا را تحمل کنم.', [
            'I',
            'can’t',
            'put',
            'up',
            'with',
            'the',
            'noise',
            'any',
            'longer.',
          ]),
          sent('s5', 'باید مسئولیت اشتباهاتمان را بپذیریم.', [
            'We',
            'need',
            'to',
            'take',
            'responsibility',
            'for',
            'our',
            'mistakes.',
          ]),
          sent('s6', 'بالاخره کار با نرم‌افزار جدید دستم آمد.', [
            'I',
            'finally',
            'got',
            'the',
            'hang',
            'of',
            'the',
            'new',
            'software.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز افعال عبارتی', 'درست یا غلط؟', ['grammar', 'en-b21-collocations'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Please turn it off.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Please turn off it.» درست است.',
            false,
            'وقتی مفعول ضمیر است، باید بین فعل و ذره بیاید: turn it off.',
          ),
          tf('b3', 'جمله‌ی «She looks after her grandmother.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «She looks her grandmother after.» درست است.',
            false,
            'look after جدانشدنی است؛ ذره بعد از فعل می‌ماند.',
          ),
          tf(
            'b5',
            'جمله‌ی «We ran out the milk.» درست است.',
            false,
            'فعل سه‌قسمتی است: run out of the milk.',
          ),
          tf(
            'b6',
            'جمله‌ی «He did a mistake.» درست است.',
            false,
            'با mistake فعل make می‌آید: make a mistake.',
          ),
          tf(
            'b7',
            'جمله‌ی «I need to make some research.» درست است.',
            false,
            'با research فعل do می‌آید: do research.',
          ),
          tf('b8', 'جمله‌ی «She takes part in the project.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'سرور از کار افتاد',
        'درباره‌ی مشکل فنی در محل کار حرف بزن.',
        ['communication', 'workplace'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'server-down',
            title: 'سرور از کار افتاده',
            emoji: '🖥️',
            setting: 'در دفتر مشکل فنی پیش آمده است.',
            turns: [
              say(
                'Kim',
                'The server is down again. Did you back up the data?',
                'سرور دوباره از کار افتاده. از داده‌ها پشتیبان گرفتی؟',
              ),
              you(
                'Yes, I backed it up last night.',
                [
                  'Yes, I backed up it last night.',
                  'وقتی مفعول ضمیر است، باید بین فعل و ذره بیاید: backed it up.',
                ],
                [
                  'Yes, I back it up last night.',
                  'دیشب گذشته است؛ باید گذشته بگویی: backed it up.',
                ],
              ),
              say(
                'Kim',
                'Good. Who is going to look into the problem?',
                'خوب. چه کسی مشکل را بررسی می‌کند؟',
              ),
              you(
                'I’ll look into it first thing tomorrow.',
                [
                  'I’ll look it into first thing tomorrow.',
                  'look into جدانشدنی است؛ ضمیر بعد از into می‌آید: look into it.',
                ],
                ['I’ll look in it first thing tomorrow.', 'فعل عبارتی look into است، نه look in.'],
              ),
              say(
                'Kim',
                'We’ve run out of time. Shall we put the meeting off?',
                'وقتمان تمام شده. جلسه را عقب بیندازیم؟',
              ),
              you(
                'Yes, let’s put it off until Monday.',
                [
                  'Yes, let’s put off it until Monday.',
                  'وقتی مفعول ضمیر است، باید بین فعل و ذره بیاید: put it off.',
                ],
                [
                  'Yes, let’s put until Monday it off.',
                  'ضمیر و ذره باید بلافاصله بعد از فعل بیایند: put it off until Monday.',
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
        'چالش: کار و فناوری',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'workplace'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'meet a deadline', 'به‌موقع تحویل دادن', [
            'ریسک کردن',
            'به توافق رسیدن',
            'نتیجه‌گیری کردن',
          ]),
          qs('c2', 'lose track of', 'ردگیری را از دست دادن', [
            'مسلط شدن بر',
            'سابقه ثبت کردن',
            'تلاش کردن',
          ]),
          q('c3', 'Which sentence is correct?', 'Please switch it off.', [
            'Please switch off it.',
            'Please off switch it.',
            'Please switch it of.',
          ]),
          q('c4', 'She ___ a lot of progress this year.', 'has made', [
            'has done',
            'has taken',
            'has had',
          ]),
          q('c5', 'We have run ___ coffee.', 'out of', ['out', 'off', 'away from']),
          q('c6', 'Which sentence uses a phrasal verb correctly?', 'He takes after his father.', [
            'He takes his father after.',
            'He after takes his father.',
            'He takes after to his father.',
          ]),
          qs('c7', 'figure out', 'سر درآوردن، پی بردن', ['عقب انداختن', 'مطرح کردن', 'خاموش کردن']),
          q('c8', 'The meeting was ___ because of the storm.', 'called off', [
            'called up',
            'called out',
            'called on',
          ]),
        ],
      },
    ),
  ],
};
