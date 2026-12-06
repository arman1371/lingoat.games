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
} from './helpers';

const U = 'en-a2-1-rules';

const rules = vocabList(U, 'قانون و توصیه', [
  ['rule', 'قانون', '📜'],
  ['advice', 'توصیه', '💡'],
  ['sign', 'تابلو', '🪧'],
  ['speed limit', 'سرعت مجاز', '🚦'],
  ['seat belt', 'کمربند ایمنی', '🚗'],
  ['fine', 'جریمه', '💶'],
  ['doctor', 'دکتر', '🩺'],
  ['noise', 'سر و صدا', '🔊'],
  ['smoking', 'سیگار کشیدن', '🚬'],
  ['uniform', 'لباس فرم', '👔'],
  ['queue', 'صف', '🧍'],
  ['licence', 'گواهینامه', '🪪'],
]);

const actions = vocabList(U, 'مجاز و ممنوع', [
  ['allowed', 'مجاز', '✅'],
  ['forbidden', 'ممنوع', '⛔'],
  ['necessary', 'ضروری', '❗'],
  ['park', 'پارک کردن', '🅿️'],
  ['rest', 'استراحت کردن', '🛌'],
  ['obey', 'اطاعت کردن', '🫡'],
  ['wear', 'پوشیدن', '🧥'],
  ['pay', 'پرداخت کردن', '💳'],
  ['carry', 'همراه داشتن', '🎒'],
  ['follow', 'دنبال کردن', '👣'],
  ['exercise', 'ورزش کردن', '🏋️'],
  ['sleep', 'خوابیدن', '😴'],
]);

const all = [...rules, ...actions];

export const rulesUnit: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 4,
    title: 'Rules and advice',
    subtitle: 'توصیه، اجبار و ممنوعیت',
    emoji: '🚦',
    goals: [
      'به کسی توصیه کنم',
      'بگویم چه کاری لازم یا ممنوع است',
      'mustn’t و don’t have to را از هم جدا کنم',
    ],
    grammar: ['should', 'must / have to', 'mustn’t و don’t have to'],
    vocabFields: ['قانون و توصیه', 'مجاز و ممنوع'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'rules-manners', {
      a: { title: 'قانون و توصیه', description: 'واژه‌های قانون‌ها و علامت‌ها.', words: rules },
      b: { title: 'مجاز و ممنوع', description: 'صفت‌ها و فعل‌های مربوط به قانون.', words: actions },
      listen: [
        'advice',
        'forbidden',
        'allowed',
        'necessary',
        'queue',
        'uniform',
        'obey',
        'smoking',
      ],
      spell: [
        ['unscramble', 'rule', 'قانون', '📜'],
        ['unscramble', 'fine', 'جریمه', '💶'],
        ['type', 'advice', 'توصیه', '💡'],
        ['type', 'allowed', 'مجاز', '✅'],
        ['type', 'forbidden', 'ممنوع', '⛔'],
        ['type', 'necessary', 'ضروری', '❗'],
      ],
    }),

    activity(
      U,
      'gap-modals',
      'gapfill',
      meta(
        'should، must و have to',
        'فعل مناسب را انتخاب کن.',
        ['grammar', 'en-a21-should-must'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'You ___ see a doctor. You look ill.',
            'should',
            [
              ['should to', 'بعد از should، to نمی‌آید.'],
              ['musts', 'must هیچ‌وقت s نمی‌گیرد.'],
            ],
            'بهتر است پیش دکتر بروی. مریض به نظر می‌رسی.',
          ),
          g(
            'g2',
            'You ___ park here. It is forbidden.',
            'mustn’t',
            [
              ['don’t have to', 'don’t have to یعنی لازم نیست؛ اینجا ممنوع است.'],
              ['mustn’t to', 'بعد از mustn’t، to نمی‌آید.'],
            ],
            'نباید اینجا پارک کنی. ممنوع است.',
          ),
          g(
            'g3',
            'You ___ wear a uniform at this school. It is the rule.',
            'have to',
            [
              ['has to', 'با you باید have to بگذاری.'],
              ['must to', 'بعد از must، to نمی‌آید.'],
            ],
            'در این مدرسه باید لباس فرم بپوشی. قانون است.',
          ),
          g(
            'g4',
            'It is Sunday. I ___ work today.',
            'don’t have to',
            [
              ['mustn’t', 'mustn’t یعنی ممنوع؛ اینجا یعنی لازم نیست.'],
              ['shouldn’t to', 'بعد از shouldn’t، to نمی‌آید.'],
            ],
            'یکشنبه است. امروز لازم نیست کار کنم.',
          ),
          g(
            'g5',
            'She ___ sleep more.',
            'should',
            [
              ['shoulds', 'should هیچ‌وقت s نمی‌گیرد.'],
              ['has should', 'should خودش فعل کمکی است.'],
            ],
            'بهتر است او بیشتر بخوابد.',
          ),
          g(
            'g6',
            'He ___ to pay a fine.',
            'has',
            [
              ['have', 'با he باید has to بگذاری.'],
              ['musts', 'must هیچ‌وقت s نمی‌گیرد.'],
            ],
            'او باید جریمه بپردازد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-advice-rule-ban',
      'sortit',
      meta(
        'توصیه، قانون یا ممنوع؟',
        'هر جمله کدام معنی را دارد؟',
        ['grammar', 'en-a21-should-must'],
        2,
        3,
      ),
      {
        instruction: 'جمله توصیه است، اجبار یا ممنوعیت؟',
        buckets: [
          { id: 'advice', label: 'توصیه', emoji: '💡' },
          { id: 'rule', label: 'اجبار', emoji: '📜' },
          { id: 'ban', label: 'ممنوع', emoji: '⛔' },
        ],
        items: cards('c', [
          ['You should drink more water.', 'advice', 'بهتر است آب بیشتری بخوری.'],
          ['You should call your mother.', 'advice', 'بهتر است به مادرت زنگ بزنی.'],
          ['You must wear a seat belt.', 'rule', 'باید کمربند ایمنی ببندی.'],
          ['Students have to wear a uniform.', 'rule', 'دانش‌آموزان باید لباس فرم بپوشند.'],
          ['You mustn’t smoke here.', 'ban', 'نباید اینجا سیگار بکشی.'],
          ['You mustn’t use your phone.', 'ban', 'نباید از گوشی‌ات استفاده کنی.'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های توصیه و قانون',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-a21-should-must'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'بهتر است استراحت کنی.', ['You', 'should', 'rest.'], { extra: ['to'] }),
          sent('s2', 'نباید اینجا پارک کنی.', ['You', 'mustn’t', 'park', 'here.']),
          sent('s3', 'من باید زود بروم.', ['I', 'have', 'to', 'leave', 'early.']),
          sent('s4', 'امروز لازم نیست کار کنم.', ['I', 'don’t', 'have', 'to', 'work', 'today.']),
          sent('s5', 'او باید جریمه بپردازد.', ['He', 'has', 'to', 'pay', 'a', 'fine.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز قانون و توصیه', 'درست یا غلط؟', ['grammar', 'en-a21-should-must'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', '«Should» یعنی بهتر است.', true),
          tf(
            'b2',
            '«Mustn’t» یعنی لازم نیست.',
            false,
            'mustn’t یعنی ممنوع است؛ لازم نیست: don’t have to.',
          ),
          tf('b3', 'جمله‌ی «I don’t have to go.» یعنی لازم نیست بروم.', true),
          tf('b4', 'جمله‌ی «You should to go.» درست است.', false, 'بعد از should، to نمی‌آید.'),
          tf(
            'b5',
            'جمله‌ی «He musts work.» درست است.',
            false,
            'must هیچ‌وقت s نمی‌گیرد؛ بگو He has to work.',
          ),
          tf('b6', 'جمله‌ی «She has to work.» درست است.', true),
          tf('b7', 'بعد از must فعل ساده می‌آید.', true),
          tf('b8', 'جمله‌ی «You shouldn’t smoke.» یک توصیه است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('پیش دکتر', 'از دکتر توصیه بگیر.', ['communication', 'health-body'], 2, 4),
      {
        scenes: [
          {
            id: 'doctor',
            title: 'مطب دکتر',
            emoji: '🩺',
            setting: 'سرماخورده‌ای و از دکتر راهنمایی می‌خواهی.',
            turns: [
              say('Doctor', 'You look tired. What’s wrong?', 'خسته به نظر می‌رسی. چه شده؟'),
              you('I have a cold. Should I go to work?', [
                'I have a cold. I should go to work?',
                'در سؤال should قبل از فاعل می‌آید: Should I go?',
              ]),
              say(
                'Doctor',
                'No, you should rest. And you mustn’t drink cold water.',
                'نه، باید استراحت کنی. و نباید آب سرد بخوری.',
              ),
              you('OK. Do I have to take medicine?', [
                'OK. Do I must take medicine?',
                'با must سؤال را با do نمی‌سازیم؛ می‌گوییم have to.',
              ]),
              say(
                'Doctor',
                'Yes, you have to take it twice a day.',
                'بله، باید روزی دو بار بخوری.',
              ),
              you('Thank you, doctor. I’ll rest at home.', [
                'Thank you, doctor. I’ll to rest at home.',
                'بعد از ’ll، to نمی‌آید.',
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
        'چالش: قانون و توصیه',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'rules-manners'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'forbidden', 'ممنوع', ['مجاز', 'ضروری', 'جریمه']),
          q('c2', 'You ___ drive without a licence. It is illegal.', 'mustn’t', [
            'don’t have to',
            'shouldn’t to',
            'have not',
          ]),
          q('c3', 'Tomorrow is a holiday. We ___ go to school.', 'don’t have to', [
            'mustn’t',
            'shouldn’t',
            'must',
          ]),
          q('c4', 'She ___ study more. Her exam is soon.', 'should', [
            'shoulds',
            'should to',
            'is should',
          ]),
          q('c5', 'Which is correct?', 'He has to wear a uniform.', [
            'He have to wear a uniform.',
            'He musts wear a uniform.',
            'He has to wearing a uniform.',
          ]),
          qs('c6', 'advice', 'توصیه', ['قانون', 'جریمه', 'صف']),
        ],
      },
    ),
  ],
};
