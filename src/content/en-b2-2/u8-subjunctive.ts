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

const U = 'en-b2-2-subjunctive';

const meetingList = vocabList(U, 'قانون، جلسه و پیشنهاد', [
  ['mandate', 'مأموریت، حکم', '📜'],
  ['directive', 'دستورالعمل رسمی', '📋'],
  ['provision', 'بند قانونی، ترتیبات', '📑'],
  ['amendment', 'اصلاحیه', '✏️'],
  ['resolution', 'قطع‌نامه، تصمیم رسمی', '🗳️'],
  ['motion', 'طرح پیشنهادی در جلسه', '🙋'],
  ['adjourn', 'جلسه را به تعویق انداختن', '⏸️'],
  ['unanimous', 'به‌اتفاق آرا', '🤝'],
  ['ratify', 'تصویب و تأیید کردن', '✅'],
  ['abide by', 'پایبند ماندن به', '🧾'],
  ['impose', 'تحمیل کردن', '⚖️'],
  ['waive', 'چشم‌پوشی کردن از', '🚫'],
]);

const lookBackList = vocabList(U, 'نگاه به پیشرفت', [
  ['proficiency', 'تسلط، مهارت', '🎯'],
  ['accomplishment', 'دستاورد', '🏅'],
  ['testament', 'گواه، نشانه', '🪧'],
  ['wholeheartedly', 'با تمام وجود', '❤️'],
  ['commend', 'ستودن', '👏'],
  ['embark on', 'آغاز کردن (راه یا کار بزرگ)', '🚀'],
  ['lifelong', 'مادام‌العمر', '♾️'],
  ['hindsight', 'نگاه در گذشته، آگاهی بعد از واقعه', '🔭'],
  ['look back on', 'به گذشته نگاه کردن', '🪞'],
  ['take pride in', 'به چیزی افتخار کردن', '🦚'],
  ['rise to the challenge', 'از پس چالش برآمدن', '🧗'],
  ['stepping stone', 'پله‌ی ترقی', '🪨'],
]);

const all = [...meetingList, ...lookBackList];

export const subjunctive: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 8,
    title: 'It is essential that …',
    subtitle: 'ساختارهای رسمی: suggest that he be، Were I to، Should you، as if، provided that',
    emoji: '🎩',
    goals: [
      'بعد از suggest، insist و It is essential شکل ساده‌ی فعل را بیاورم',
      'شرط رسمی بسازم (Were I to، Should you، Had I known)',
      'با as if و as though حالت واقعی و خیالی را تشخیص بدهم',
      'مسیر یادگیری‌ام را با واژه‌های پایانی مرور کنم',
    ],
    grammar: ['mandative subjunctive', 'formal conditionals', 'as if / as though'],
    vocabFields: ['قانون، جلسه و پیشنهاد', 'نگاه به پیشرفت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'politics-society', {
      a: {
        title: 'قانون، جلسه و پیشنهاد',
        description: 'واژه‌های رسمی برای جلسه و مقررات.',
        words: meetingList,
      },
      b: {
        title: 'نگاه به پیشرفت',
        description: 'واژه‌هایی برای مرور مسیر یادگیری.',
        words: lookBackList,
      },
      listen: [
        'mandate',
        'directive',
        'amendment',
        'unanimous',
        'ratify',
        'proficiency',
        'testament',
        'hindsight',
      ],
      spell: [
        ['unscramble', 'amendment', 'اصلاحیه', '✏️'],
        ['unscramble', 'unanimous', 'به‌اتفاق آرا', '🤝'],
        ['type', 'proficiency', 'تسلط، مهارت', '🎯'],
        ['type', 'accomplishment', 'دستاورد', '🏅'],
        ['type', 'hindsight', 'آگاهی بعد از واقعه', '🔭'],
        ['type', 'wholeheartedly', 'با تمام وجود', '❤️'],
      ],
    }),

    activity(
      U,
      'sort-mandative',
      'sortit',
      meta(
        'ساختار رسمی یا فعل عادی؟',
        'بعد از suggest، demand و It is essential فعل ساده می‌آید.',
        ['grammar', 'en-b22-mandative-subjunctive'],
        1,
        3,
      ),
      {
        instruction: 'فعل بند that در این جمله چه شکلی دارد؟',
        buckets: [
          { id: 'subj', label: 'شکل ساده (be، see، apologise …)', emoji: '🎩' },
          { id: 'normal', label: 'فعل عادی (است، می‌رود، رفت)', emoji: '🗣️' },
        ],
        items: cards('c', [
          ['She insisted that he apologise.', 'subj', 'او اصرار کرد که او عذرخواهی کند.'],
          [
            'She said that he apologises too often.',
            'normal',
            'او گفت که او زیاد عذرخواهی می‌کند.',
          ],
          [
            'It is essential that every student be present.',
            'subj',
            'ضروری است که همه‌ی دانش‌آموزان حاضر باشند.',
          ],
          [
            'It is certain that every student is present.',
            'normal',
            'مسلم است که همه‌ی دانش‌آموزان حاضرند.',
          ],
          ['I suggest that she take a break.', 'subj', 'پیشنهاد می‌کنم او استراحت کند.'],
          [
            'I noticed that she takes a break every hour.',
            'normal',
            'متوجه شدم او هر ساعت استراحت می‌کند.',
          ],
          [
            'The board demanded that the report be revised.',
            'subj',
            'هیئت‌مدیره خواست که گزارش اصلاح شود.',
          ],
          [
            'The board said that the report was revised.',
            'normal',
            'هیئت‌مدیره گفت که گزارش اصلاح شده است.',
          ],
          [
            'We recommend that he see a specialist.',
            'subj',
            'توصیه می‌کنیم او به متخصص مراجعه کند.',
          ],
          [
            'They knew that he sees a specialist.',
            'normal',
            'آن‌ها می‌دانستند او پیش متخصص می‌رود.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-mandative',
      'gapfill',
      meta(
        'suggest that he be …',
        'شکل ساده‌ی فعل بعد از that را بنویس.',
        ['grammar', 'en-b22-mandative-subjunctive'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The committee insisted that the report ___ submitted by Friday.',
            'be',
            [
              ['is', 'بعد از insist (اصرار) شکل ساده‌ی be می‌آید، نه is.'],
              ['was', 'در این ساختار رسمی شکل ساده‌ی be لازم است.'],
              ['will be', 'بعد از insist that شکل ساده‌ی فعل می‌آید، نه will.'],
            ],
            'کمیته اصرار کرد که گزارش تا جمعه تحویل داده شود.',
          ),
          g(
            'g2',
            'I suggest that he ___ a doctor about his back pain.',
            'see',
            [
              ['sees', 'بعد از suggest that فاعل سوم‌شخص هم s نمی‌گیرد.'],
              ['saw', 'بعد از suggest that گذشته نمی‌آید؛ شکل ساده لازم است.'],
              ['will see', 'بعد از suggest that شکل ساده‌ی فعل می‌آید، نه will.'],
            ],
            'پیشنهاد می‌کنم برای کمردردش به پزشک مراجعه کند.',
          ),
          g(
            'g3',
            'It is essential that nobody ___ the building before noon.',
            'leave',
            [
              ['leaves', 'بعد از It is essential that فعل بدون s می‌آید.'],
              ['left', 'بعد از It is essential that گذشته نمی‌آید.'],
              ['is leaving', 'شکل استمراری در این ساختار رسمی نمی‌آید.'],
            ],
            'ضروری است که تا ظهر هیچ‌کس ساختمان را ترک نکند.',
          ),
          g(
            'g4',
            'The manager demanded that every employee ___ the new rules.',
            'follow',
            [
              ['follows', 'بعد از demand that فعل بدون s می‌آید.'],
              ['followed', 'بعد از demand that شکل ساده لازم است.'],
              ['following', 'اینجا فعل ساده لازم است، نه -ing.'],
            ],
            'مدیر خواست که همه‌ی کارکنان از قوانین جدید پیروی کنند.',
          ),
          g(
            'g5',
            'We recommend that she ___ travel alone at night.',
            'not',
            [
              ['didn’t', 'منفی در این ساختار با not قبل از فعل ساده ساخته می‌شود.'],
              ['won’t', 'منفی در این ساختار با not قبل از فعل ساده ساخته می‌شود.'],
              ['isn’t', 'منفی در این ساختار با not قبل از فعل ساده ساخته می‌شود.'],
            ],
            'توصیه می‌کنیم او شب‌ها تنها سفر نکند.',
          ),
          g(
            'g6',
            'It was vital that the patient ___ immediately.',
            'be treated',
            [
              ['being treated', 'بعد از It was vital that شکل ساده‌ی be لازم است.'],
              ['treating', 'برای مجهول به be treated نیاز داریم.'],
              ['treat', 'بیمار درمان می‌شود، پس مجهول لازم است: be treated.'],
            ],
            'ضروری بود که بیمار فوراً درمان شود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-formal-conditional',
      'gapfill',
      meta(
        'Should you … و Had I …',
        'شرط رسمی را با وارونگی بساز.',
        ['grammar', 'en-b22-formal-conditionals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ you need any further information, please contact me.',
            'Should',
            [
              ['Would', 'برای شرط رسمی درباره‌ی آینده Should می‌آید، نه Would.'],
              ['Were', 'Were با to یا فاعل be می‌آید؛ اینجا Should لازم است.'],
              ['Had', 'Had اسم مفعول می‌خواهد؛ اینجا شرط درباره‌ی آینده است.'],
            ],
            'اگر به اطلاعات بیشتری نیاز داشتید، لطفاً با من تماس بگیرید.',
          ),
          g(
            'g2',
            '___ I known about the delay, I would have left earlier.',
            'Had',
            [
              ['Should', 'درباره‌ی گذشته Had + اسم مفعول می‌آید.'],
              ['Were', 'Were برای حال یا آینده‌ی خیالی است.'],
              ['Did', 'Did با فعل ساده می‌آید؛ اینجا known داریم.'],
            ],
            'اگر از تأخیر خبر داشتم، زودتر راه می‌افتادم.',
          ),
          g(
            'g3',
            '___ it not for her help, we would still be struggling.',
            'Were',
            [
              ['Had', 'Had it not been for درباره‌ی گذشته است؛ اینجا would still be (حال) داریم.'],
              ['Should', 'Should شرط آینده را می‌سازد.'],
              ['Did', 'Did با فعل ساده می‌آید؛ اینجا It not for داریم.'],
            ],
            'اگر کمک او نبود، ما هنوز در حال دست‌وپا زدن بودیم.',
          ),
          g(
            'g4',
            'If the company ___ to go bankrupt, thousands would lose their jobs.',
            'were',
            [
              ['would', 'بعد از If هرگز would نمی‌آید.'],
              ['is', 'برای If … were to شکل خیالی لازم است، نه is.'],
              ['be', 'در If … were to فعل be صرف‌شده (were) می‌آید.'],
            ],
            'اگر شرکت ورشکسته شود، هزاران نفر شغلشان را از دست می‌دهند.',
          ),
          g(
            'g5',
            'You may use the car ___ that you drive carefully.',
            'provided',
            [
              ['provide', 'عبارت ثابت provided that است.'],
              ['provision', 'provision اسم است؛ عبارت درست provided that است.'],
              ['provider', 'provider یعنی «تأمین‌کننده».'],
            ],
            'می‌توانی از ماشین استفاده کنی، به شرط اینکه با احتیاط برانی.',
          ),
          g(
            'g6',
            '___ for the rain, the match would have gone ahead.',
            'But',
            [
              ['Unless', 'But for به معنی «اگر … نبود» است؛ Unless جمله‌واره‌ی کامل می‌خواهد.'],
              ['Although', 'Although جمله‌واره‌ی کامل می‌خواهد و معنی شرط نمی‌دهد.'],
              ['Because', 'Because علت می‌گوید و جمله‌واره‌ی کامل می‌خواهد.'],
            ],
            'اگر باران نبود، مسابقه برگزار می‌شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-as-if',
      'gapfill',
      meta(
        'as if و as though',
        'شکل فعل را برای حالت واقعی یا خیالی انتخاب کن.',
        ['grammar', 'en-b22-as-if'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'He talks as if he ___ the boss, but he’s only an intern.',
            'were',
            [
              ['is', 'اینجا حالت خیالی است (او مدیر نیست)؛ بعد از as if شکل were می‌آید.'],
              ['be', 'بعد از as if فعل be صرف‌شده می‌آید: were.'],
              ['would be', 'would بعد از as if برای حالت خیالی معمول نیست؛ were می‌آید.'],
            ],
            'طوری حرف می‌زند که انگار رئیس است، ولی فقط کارآموز است.',
          ),
          g(
            'g2',
            'She looked at me as though she ___ seen a ghost.',
            'had',
            [
              ['has', 'نگاه کردنِ گذشته با as though + had + اسم مفعول می‌آید.'],
              ['was', 'was بعد از seen نمی‌آید؛ had seen لازم است.'],
              ['would', 'would بعد از seen نمی‌آید؛ had seen لازم است.'],
            ],
            'طوری نگاهم کرد که انگار روحی دیده بود.',
          ),
          g(
            'g3',
            'It looks ___ it is going to rain this afternoon.',
            'as if',
            [
              ['as like', 'عبارت درست as if است.'],
              ['like as', 'عبارت درست as if است.'],
              ['as for', 'as for معنی دیگری دارد و جمله‌واره نمی‌آورد.'],
            ],
            'به نظر می‌رسد امروز بعدازظهر باران بیاید.',
          ),
          g(
            'g4',
            'Suppose you ___ the lottery last week; what would you have done with the money?',
            'had won',
            [
              [
                'won',
                'با would have done درباره‌ی گذشته، بعد از Suppose باید had + اسم مفعول بیاید.',
              ],
              ['would win', 'بعد از Suppose would نمی‌آید.'],
              ['win', 'last week گذشته است؛ پس had won.'],
            ],
            'فرض کن هفته‌ی پیش برنده‌ی قرعه‌کشی شده بودی؛ با پول چه می‌کردی؟',
          ),
          g(
            'g5',
            'He opened his mouth as if ___ speak, then stopped.',
            'to',
            [
              ['for', 'بعد از as if در این ساختار مصدر با to می‌آید.'],
              ['will', 'در as if to + مصدر، will نمی‌آید.'],
              ['would', 'در as if to + مصدر، would نمی‌آید.'],
            ],
            'دهانش را باز کرد که انگار می‌خواهد حرف بزند، ولی ایستاد.',
          ),
          g(
            'g6',
            'It was ___ though she had never met him before.',
            'as',
            [
              ['like', 'با though عبارت as though می‌آید، نه like though.'],
              ['so', 'عبارت درست as though است.'],
              ['just', 'just به‌تنهایی جای as را نمی‌گیرد؛ as though.'],
            ],
            'طوری بود که انگار هرگز او را ندیده بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های رسمی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b22-formal-conditionals'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'پیشنهاد می‌کنم او به پزشک مراجعه کند.',
            ['I', 'suggest', 'that', 'he', 'see', 'a', 'doctor.'],
            { extra: ['sees'] },
          ),
          sent('s2', 'ضروری است که همه ساعت ده حاضر باشند.', [
            'It',
            'is',
            'essential',
            'that',
            'everyone',
            'be',
            'present',
            'at',
            'ten.',
          ]),
          sent('s3', 'اگر به اطلاعات بیشتری نیاز داشتید، لطفاً با من تماس بگیرید.', [
            'Should',
            'you',
            'need',
            'more',
            'information,',
            'please',
            'contact',
            'me.',
          ]),
          sent('s4', 'اگر می‌دانستم، زودتر می‌رفتم.', [
            'Had',
            'I',
            'known,',
            'I',
            'would',
            'have',
            'left',
            'earlier.',
          ]),
          sent(
            's5',
            'طوری رفتار می‌کند که انگار رئیس است.',
            ['He', 'behaves', 'as', 'if', 'he', 'were', 'the', 'boss.'],
            { extra: ['is'] },
          ),
          sent('s6', 'اگر شرکت ورشکسته می‌شد، هزاران نفر بیکار می‌شدند.', [
            'If',
            'the',
            'company',
            'were',
            'to',
            'go',
            'bankrupt,',
            'thousands',
            'would',
            'lose',
            'their',
            'jobs.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز ساختار رسمی', 'درست یا غلط؟', ['grammar', 'en-b22-mandative-subjunctive'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «I suggest that she take a break.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Should you needing help, call me.» درست است.',
            false,
            'بعد از Should + فاعل فعل ساده می‌آید: Should you need help.',
          ),
          tf('b3', 'جمله‌ی «Should you need help, call me.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Had I know about it, I would have helped.» درست است.',
            false,
            'بعد از Had + فاعل اسم مفعول می‌آید: Had I known.',
          ),
          tf('b5', 'جمله‌ی «He talks as if he were the boss.» یعنی او در واقع رئیس نیست.', true),
          tf(
            'b6',
            'جمله‌ی «She looked at me as though she has seen a ghost.» درست است.',
            false,
            'ماجرا گذشته است: as though she had seen a ghost.',
          ),
          tf('b7', 'عبارت provided that یعنی «به شرط اینکه».', true),
          tf(
            'b8',
            'عبارت But for the rain یعنی «به‌خاطر باران».',
            false,
            'But for the rain یعنی «اگر باران نبود».',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'جلسه‌ی رسمی',
        'در یک جلسه با زبان رسمی پیشنهاد بده.',
        ['communication', 'politics-society'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'council',
            title: 'جلسه‌ی شورا',
            emoji: '🏛️',
            setting: 'در جلسه‌ی شورا پیشنهاد رسمی می‌دهی.',
            turns: [
              say(
                'Chair',
                'We need to decide how to proceed. What do you propose?',
                'باید تصمیم بگیریم چطور ادامه دهیم. چه پیشنهادی داری؟',
              ),
              you(
                'I propose that the budget be reviewed before the vote.',
                [
                  'I propose that the budget being reviewed before the vote.',
                  'بعد از propose that شکل ساده‌ی be + اسم مفعول می‌آید.',
                ],
                [
                  'I propose that the budget reviewed before the vote.',
                  'برای مجهول بعد از propose that به be reviewed نیاز داریم.',
                ],
              ),
              say(
                'Chair',
                'And if the council refuses to cooperate?',
                'و اگر شورا از همکاری امتناع کند؟',
              ),
              you(
                'Were the council to refuse, we would need a new plan.',
                [
                  'If the council would refuse, we would need a new plan.',
                  'بعد از If would نمی‌آید؛ شکل رسمی Were the council to refuse است.',
                ],
                [
                  'Was the council to refuse, we would need a new plan.',
                  'در شکل وارونه‌ی رسمی Were می‌گوییم، نه Was.',
                ],
              ),
              say('Chair', 'Thank you. Any final remarks?', 'ممنون. نکته‌ی پایانی هست؟'),
              you(
                'Should you have any questions, I’ll gladly answer them.',
                [
                  'Should you having any questions, I’ll gladly answer them.',
                  'بعد از Should + فاعل فعل ساده می‌آید: Should you have.',
                ],
                [
                  'If should you have any questions, I’ll gladly answer them.',
                  'If و Should را با هم نمی‌آوریم؛ یکی از آن‌ها کافی است.',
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
        'چالش پایانی: B2.2',
        'مرور همه‌ی واحدهای این سطح.',
        ['vocabulary', 'politics-society'],
        3,
        6,
      ),
      {
        questions: [
          qs('c1', 'proficiency', 'تسلط', ['اصلاحیه', 'مأموریت', 'دستاورد']),
          qs('c2', 'unanimous', 'به‌اتفاق آرا', ['تحمیلی', 'ناخوانا', 'تقریبی']),
          q('c3', 'Not only ___ the exam, but she also got the top mark.', 'did she pass', [
            'she passed',
            'she did pass',
            'passed she',
          ]),
          q('c4', '___ I need most is a quiet place to study.', 'What', ['That', 'It', 'Which']),
          q('c5', 'Which sentence is the most cautious?', 'The results seem to point to a link.', [
            'The results prove a link.',
            'The results are definitely a link.',
            'The results are a link.',
          ]),
          q('c6', 'The ___ of the new system took a year.', 'implementation', [
            'implement',
            'implemented',
            'implementer',
          ]),
          q('c7', 'The colleague to ___ I wrote has not replied.', 'whom', [
            'who',
            'which',
            'that',
          ]),
          q('c8', 'It is ___ to drive without insurance.', 'illegal', [
            'unlegal',
            'inlegal',
            'dislegal',
          ]),
          q('c9', 'I suggest that he ___ the meeting early.', 'leave', [
            'leaves',
            'left',
            'will leave',
          ]),
          q('c10', '___ I known, I would have called you.', 'Had', ['Were', 'Should', 'Did']),
        ],
      },
    ),
  ],
};
