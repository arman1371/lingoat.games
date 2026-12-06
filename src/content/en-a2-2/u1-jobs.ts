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

const U = 'en-a2-2-jobs';

const jobList = vocabList(U, 'شغل‌ها', [
  ['doctor', 'پزشک', '🧑‍⚕️'],
  ['nurse', 'پرستار', '💉'],
  ['teacher', 'معلم', '👩‍🏫'],
  ['engineer', 'مهندس', '👷'],
  ['driver', 'راننده', '🚕'],
  ['waiter', 'گارسون', '🍽️'],
  ['cleaner', 'نظافتچی', '🧹'],
  ['manager', 'مدیر', '👔'],
  ['accountant', 'حسابدار', '🧮'],
  ['mechanic', 'مکانیک', '🔧'],
  ['farmer', 'کشاورز', '🌾'],
  ['police officer', 'افسر پلیس', '👮'],
]);

const workList = vocabList(U, 'کار و محل کار', [
  ['job', 'شغل', '💼'],
  ['office', 'اداره / دفتر', '🏢'],
  ['factory', 'کارخانه', '🏭'],
  ['salary', 'حقوق', '💵'],
  ['boss', 'رئیس', '🧑‍💼'],
  ['colleague', 'همکار', '🤝'],
  ['uniform', 'لباس فرم', '🥼'],
  ['full-time', 'تمام‌وقت', '🕘'],
  ['part-time', 'پاره‌وقت', '🕒'],
  ['overtime', 'اضافه‌کاری', '⏱️'],
  ['holiday', 'مرخصی', '🏖️'],
  ['rule', 'قانون / قاعده', '📏'],
]);

const all = [...jobList, ...workList];

export const jobs: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 1,
    title: 'Jobs and work',
    subtitle: 'شغل‌ها، محل کار، must و have to',
    emoji: '💼',
    goals: [
      'شغل و محل کارم را معرفی کنم',
      'درباره‌ی وظایف و قوانین کار حرف بزنم',
      'بین must و have to و don’t have to فرق بگذارم',
    ],
    grammar: ['must', 'have to', 'don’t have to'],
    vocabFields: ['شغل‌ها', 'کار و محل کار'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'work-jobs', {
      a: { title: 'شغل‌ها', description: 'کار آدم‌ها چیست؟', words: jobList },
      b: { title: 'محل کار', description: 'حقوق، همکار و قانون.', words: workList },
      listen: ['doctor', 'teacher', 'manager', 'salary', 'boss', 'colleague', 'holiday', 'rule'],
      spell: [
        ['unscramble', 'doctor', 'پزشک', '🧑‍⚕️'],
        ['unscramble', 'driver', 'راننده', '🚕'],
        ['type', 'nurse', 'پرستار', '💉'],
        ['type', 'office', 'اداره / دفتر', '🏢'],
        ['type', 'salary', 'حقوق', '💵'],
        ['type', 'boss', 'رئیس', '🧑‍💼'],
      ],
    }),

    activity(
      U,
      'sort-must',
      'sortit',
      meta('اجباری یا اختیاری؟', 'جمله را دسته‌بندی کن.', ['grammar', 'en-must-have-to'], 1, 3),
      {
        instruction: 'این جمله یعنی کار اجباری است یا لازم نیست؟',
        buckets: [
          { id: 'must', label: 'اجباری', emoji: '❗' },
          { id: 'free', label: 'لازم نیست', emoji: '😌' },
        ],
        items: cards('c', [
          ['I must wear a uniform.', 'must', 'باید لباس فرم بپوشم.'],
          ['You have to arrive at eight.', 'must', 'باید ساعت هشت برسی.'],
          ['We must follow the rules.', 'must', 'باید از قوانین پیروی کنیم.'],
          ['She has to work on Sunday.', 'must', 'او باید یکشنبه کار کند.'],
          ['I don’t have to work on Friday.', 'free', 'لازم نیست جمعه کار کنم.'],
          ['He doesn’t have to wear a tie.', 'free', 'لازم نیست کراوات بزند.'],
          ['You don’t have to call me.', 'free', 'لازم نیست به من زنگ بزنی.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-have-to',
      'gapfill',
      meta('must یا have to؟', 'جای خالی را پر کن.', ['grammar', 'en-must-have-to'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ get up early for work.',
            'have to',
            [
              ['has to', 'با I باید have to بگویی.'],
              ['must to', 'بعد از must حرف to نمی‌آید.'],
            ],
            'برای کار باید زود بیدار شوم.',
          ),
          g(
            'g2',
            'She ___ wear a uniform.',
            'has to',
            [
              ['have to', 'با she باید has to بگویی.'],
              ['haves to', 'شکل درست have با she، has است.'],
            ],
            'او باید لباس فرم بپوشد.',
          ),
          g(
            'g3',
            'We ___ work on Sunday. It’s our day off.',
            'don’t have to',
            [
              ['doesn’t have to', 'با we باید don’t have to بگویی.'],
              ['mustn’t', 'mustn’t یعنی «ممنوع است»، نه «لازم نیست».'],
            ],
            'یکشنبه لازم نیست کار کنیم. روز تعطیل ماست.',
          ),
          g(
            'g4',
            '___ you have to work late?',
            'Do',
            [
              ['Does', 'با you باید Do بگویی.'],
              ['Must', 'با have to سؤال را با do می‌سازیم.'],
            ],
            'باید تا دیروقت کار کنی؟',
          ),
          g(
            'g5',
            'He ___ come to the office. He works from home.',
            'doesn’t have to',
            [
              ['don’t have to', 'با he باید doesn’t have to بگویی.'],
              ['has not to', 'منفی have to با don’t / doesn’t ساخته می‌شود.'],
            ],
            'او لازم نیست به اداره بیاید. از خانه کار می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های کار', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-must-have-to'], 2, 4),
      {
        items: [
          sent('s1', 'من باید فردا زود بیایم.', ['I', 'have', 'to', 'come', 'early', 'tomorrow.']),
          sent(
            's2',
            'او باید با رئیس صحبت کند.',
            ['She', 'has', 'to', 'talk', 'to', 'the', 'boss.'],
            {
              extra: ['have'],
            },
          ),
          sent('s3', 'ما نباید دیر بیاییم.', ['We', 'mustn’t', 'be', 'late.']),
          sent('s4', 'لازم نیست لباس فرم بپوشی.', [
            'You',
            'don’t',
            'have',
            'to',
            'wear',
            'a',
            'uniform.',
          ]),
          sent('s5', 'او دکتر است و شب‌ها کار می‌کند.', [
            'He',
            'is',
            'a',
            'doctor',
            'and',
            'works',
            'at',
            'night.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز کار', 'درست یا غلط؟', ['grammar', 'en-must-have-to'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «She has to work today.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «She have to work today.» درست است.',
            false,
            'با she باید has to بگویی.',
          ),
          tf('b3', 'جمله‌ی «You don’t have to pay.» یعنی پرداخت لازم نیست.', true),
          tf(
            'b4',
            'جمله‌ی «You mustn’t park here.» یعنی لازم نیست اینجا پارک کنی.',
            false,
            'mustn’t یعنی ممنوع است.',
          ),
          tf(
            'b5',
            'جمله‌ی «I must to go.» درست است.',
            false,
            'بعد از must فعل ساده می‌آید، بدون to.',
          ),
          tf('b6', 'جمله‌ی «Do you have to wear a uniform?» درست است.', true),
          tf('b7', '«Salary» یعنی حقوق.', true),
          tf('b8', '«Colleague» یعنی رئیس.', false, 'colleague یعنی همکار.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('روز اول کار', 'درباره‌ی قوانین کار بپرس.', ['communication', 'work-jobs'], 2, 4),
      {
        scenes: [
          {
            id: 'first-day',
            title: 'اولین روز کار',
            emoji: '💼',
            setting: 'مدیر قوانین کار را به تو می‌گوید.',
            turns: [
              say(
                'Anna',
                'Welcome! You have to wear a uniform here.',
                'خوش آمدی! اینجا باید لباس فرم بپوشی.',
              ),
              you(
                'Okay. Do I have to wear a tie?',
                ['Okay. Must I to wear a tie?', 'با must از to استفاده نمی‌کنیم.'],
                ['Okay. Have I to wear a tie?', 'سؤال با have to را با do می‌سازیم.'],
              ),
              say(
                'Anna',
                'No, you don’t have to. But you must be on time.',
                'نه، لازم نیست. اما باید سر وقت بیایی.',
              ),
              you('Of course. What time do I have to start?', [
                'What time I have to start?',
                'سؤال به do نیاز دارد.',
              ]),
              say('Anna', 'You have to start at eight.', 'باید ساعت هشت شروع کنی.'),
              you('Good. Do I have to work on Saturday?', [
                'Good. Do I must work on Saturday?',
                'پس از do، must نمی‌آید؛ بگو have to.',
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
      meta('چالش: کار و شغل', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'work-jobs'], 3, 3),
      {
        questions: [
          qs('c1', 'colleague', 'همکار', ['رئیس', 'مدیر', 'حقوق']),
          qs('c2', 'accountant', 'حسابدار', ['مکانیک', 'پرستار', 'کشاورز']),
          q('c3', 'He ___ work on Sunday. It is his day off.', 'doesn’t have to', [
            'mustn’t',
            'don’t have to',
            'has not',
          ]),
          q('c4', 'Which is correct?', 'You mustn’t smoke here.', [
            'You must to smoke here.',
            'You doesn’t must smoke here.',
            'You mustn’t to smoke here.',
          ]),
          q('c5', 'Which question is correct?', 'Does she have to wear a uniform?', [
            'Has she to wear a uniform?',
            'Does she has to wear a uniform?',
            'Do she have to wear a uniform?',
          ]),
          q('c6', 'A person who drives a taxi is a …', 'driver', [
            'mechanic',
            'waiter',
            'engineer',
          ]),
        ],
      },
    ),
  ],
};
