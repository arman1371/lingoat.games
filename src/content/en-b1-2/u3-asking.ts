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

const U = 'en-b1-2-asking';

const requestList = vocabList(U, 'درخواست و دستور', [
  ['request', 'درخواست کردن', '🙏'],
  ['demand', 'مطالبه کردن، قاطعانه خواستن', '📢'],
  ['order', 'دستور دادن', '👮'],
  ['remind', 'یادآوری کردن', '📌'],
  ['persuade', 'متقاعد کردن', '🤝'],
  ['refuse', 'رد کردن، نپذیرفتن', '🚫'],
  ['offer', 'پیشنهاد دادن (کمک، چیزی)', '🎁'],
  ['beg', 'التماس کردن', '🥺'],
  ['forbid', 'ممنوع کردن', '⛔'],
  ['encourage', 'تشویق کردن', '💪'],
  ['ask for', 'چیزی خواستن', '✋'],
  ['threaten', 'تهدید کردن', '😠'],
]);

const officeList = vocabList(U, 'اطلاعات و دفتر', [
  ['enquiry', 'پرس‌وجو، استعلام', '❓'],
  ['information desk', 'میز اطلاعات', '💁'],
  ['form', 'فرم', '📋'],
  ['opening hours', 'ساعت کاری', '🕘'],
  ['fee', 'هزینه، حق‌الزحمه', '💶'],
  ['reference', 'معرفی‌نامه، شماره‌ی پیگیری', '🔢'],
  ['brochure', 'بروشور', '📑'],
  ['helpline', 'خط راهنما', '☎️'],
  ['leaflet', 'برگه‌ی اطلاعات', '📄'],
  ['deposit', 'پیش‌پرداخت، ودیعه', '🏦'],
  ['counter', 'باجه، پیشخوان', '🪟'],
  ['instructions', 'دستورالعمل', '📝'],
]);

const all = [...requestList, ...officeList];

export const asking: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 3,
    title: 'She asked me if …',
    subtitle: 'سؤال و درخواست: سؤال غیرمستقیم، دستور و درخواست نقل‌شده',
    emoji: '🙋',
    goals: [
      'سؤال‌های دیگران را غیرمستقیم نقل کنم',
      'مؤدبانه سؤال غیرمستقیم بپرسم (Could you tell me where …?)',
      'دستور و درخواست را با tell / ask + to نقل کنم',
    ],
    grammar: [
      'reported questions',
      'if / whether',
      'indirect questions',
      'told / asked + object + (not) to',
    ],
    vocabFields: ['درخواست و دستور', 'اطلاعات و دفتر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'offices-services', {
      a: { title: 'درخواست و دستور', description: 'خواستن، اصرار و التماس.', words: requestList },
      b: { title: 'اطلاعات و دفتر', description: 'فرم، بروشور و ساعت کاری.', words: officeList },
      listen: [
        'request',
        'remind',
        'persuade',
        'refuse',
        'enquiry',
        'brochure',
        'deposit',
        'instructions',
      ],
      spell: [
        ['unscramble', 'persuade', 'متقاعد کردن', '🤝'],
        ['unscramble', 'brochure', 'بروشور', '📑'],
        ['type', 'refuse', 'رد کردن', '🚫'],
        ['type', 'form', 'فرم', '📋'],
        ['type', 'fee', 'هزینه', '💶'],
        ['type', 'forbid', 'ممنوع کردن', '⛔'],
      ],
    }),

    activity(
      U,
      'sort-questions',
      'sortit',
      meta(
        'مستقیم یا غیرمستقیم؟',
        'سؤال را بر اساس ساختارش دسته‌بندی کن.',
        ['grammar', 'en-b12-reported-questions'],
        1,
        3,
      ),
      {
        instruction: 'این جمله سؤال مستقیم است یا غیرمستقیم؟',
        buckets: [
          { id: 'direct', label: 'سؤال مستقیم', emoji: '❓' },
          { id: 'indirect', label: 'غیرمستقیم', emoji: '💬' },
        ],
        items: cards('c', [
          ['Where is the station?', 'direct', 'ایستگاه کجاست؟'],
          [
            'Could you tell me where the station is?',
            'indirect',
            'می‌توانید بگویید ایستگاه کجاست؟',
          ],
          ['What time does it open?', 'direct', 'چه ساعتی باز می‌شود؟'],
          ['I wonder what time it opens.', 'indirect', 'نمی‌دانم چه ساعتی باز می‌شود.'],
          ['Is the fee included?', 'direct', 'هزینه هم شامل است؟'],
          ['Do you know if the fee is included?', 'indirect', 'می‌دانید هزینه هم شامل است یا نه؟'],
          ['Why did she leave?', 'direct', 'چرا او رفت؟'],
          ['He asked why she had left.', 'indirect', 'او پرسید چرا او رفته بود.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-reported-questions',
      'gapfill',
      meta(
        'سؤال نقل‌شده',
        'سؤال را غیرمستقیم کامل کن.',
        ['grammar', 'en-b12-reported-questions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She asked me, “Where do you live?” → She asked me where I ___.',
            'lived',
            [
              ['do I live', 'در سؤال نقل‌شده ترتیب جمله خبری است و do نمی‌آید: where I lived.'],
              ['did I live', 'در سؤال نقل‌شده did نمی‌آید؛ ترتیب خبری: where I lived.'],
            ],
            'او از من پرسید کجا زندگی می‌کنم.',
          ),
          g(
            'g2',
            'He asked, “Are you ready?” → He asked ___ I was ready.',
            'if',
            [
              ['that', 'برای سؤال بله / نه if یا whether می‌گوییم، نه that.'],
              ['what', 'what کلمه‌ی پرسشی برای اطلاعات است؛ سؤال بله / نه if می‌خواهد.'],
            ],
            'او پرسید آیا آماده‌ام.',
          ),
          g(
            'g3',
            '“What time does the shop open?” she asked. → She asked what time the shop ___.',
            'opened',
            [
              ['did open', 'در سؤال نقل‌شده did نمی‌آید؛ فعل به گذشته می‌رود: opened.'],
              ['opening', 'بعد از فاعل فعل با زمان می‌آید، نه -ing: opened.'],
            ],
            'او پرسید مغازه چه ساعتی باز می‌شود.',
          ),
          g(
            'g4',
            'They asked me, “Have you seen this man?” → They asked me whether I ___ that man.',
            'had seen',
            [
              ['was seeing', 'was seeing یعنی «داشتم می‌دیدم»؛ Have you seen → I had seen.'],
              ['would see', 'would see یعنی «خواهم دید»؛ حال کامل در نقل می‌شود had + اسم مفعول.'],
            ],
            'آن‌ها از من پرسیدند که آن مرد را دیده‌ام یا نه.',
          ),
          g(
            'g5',
            'I asked her, “Who is that?” → I asked her who ___.',
            'that was',
            [['was that', 'در سؤال نقل‌شده ترتیب خبری است: who that was، نه who was that.']],
            'از او پرسیدم آن کیست.',
          ),
          g(
            'g6',
            'He asked me, “Why did you leave?” → He asked me why I ___.',
            'had left',
            [
              ['did leave', 'در سؤال نقل‌شده did نمی‌آید؛ گذشته‌ی ساده به had + اسم مفعول می‌رود.'],
              ['would leave', 'would leave یعنی «ترک خواهم کرد»؛ سؤال درباره‌ی کار گذشته است.'],
            ],
            'او پرسید چرا رفته بودم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-indirect',
      'gapfill',
      meta(
        'سؤال مؤدبانه',
        'سؤال غیرمستقیم درست را انتخاب کن.',
        ['grammar', 'en-b12-reported-questions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Excuse me, do you know ___?',
            'what time the bank opens',
            [
              [
                'what time does the bank open',
                'بعد از Do you know ترتیب جمله خبری است: what time the bank opens.',
              ],
              ['what time opens the bank', 'فعل بعد از فاعل می‌آید: the bank opens.'],
            ],
            'ببخشید، می‌دانید بانک چه ساعتی باز می‌شود؟',
          ),
          g(
            'g2',
            'Could you tell me ___?',
            'where I can buy a ticket',
            [
              [
                'where can I buy a ticket',
                'بعد از Could you tell me ترتیب خبری است: where I can buy.',
              ],
              ['where do I can buy a ticket', 'بعد از can فعل کمکی do نمی‌آید.'],
            ],
            'می‌توانید بگویید بلیت را از کجا بخرم؟',
          ),
          g(
            'g3',
            'I wonder ___.',
            'if the museum is open today',
            [
              [
                'is the museum open today',
                'بعد از I wonder برای سؤال بله / نه if یا whether می‌آید و ترتیب خبری است.',
              ],
              [
                'that the museum is open today',
                'that برای سؤال بله / نه نیست؛ if یا whether لازم است.',
              ],
            ],
            'نمی‌دانم موزه امروز باز است یا نه.',
          ),
          g(
            'g4',
            'Do you remember ___?',
            'how much it cost',
            [
              ['how much did it cost', 'در سؤال غیرمستقیم did نمی‌آید: how much it cost.'],
              ['how much cost it', 'ترتیب درست: فاعل + فعل (it cost).'],
            ],
            'یادت هست چقدر قیمت داشت؟',
          ),
          g(
            'g5',
            'Can you tell me ___?',
            'whether this bus goes to the airport',
            [
              [
                'does this bus go to the airport',
                'سؤال بله / نه در شکل غیرمستقیم با if یا whether می‌آید و ترتیب خبری دارد.',
              ],
              [
                'that this bus goes to the airport',
                'that برای سؤال بله / نه نیست؛ whether یا if لازم است.',
              ],
            ],
            'می‌توانید بگویید این اتوبوس به فرودگاه می‌رود یا نه؟',
          ),
          g(
            'g6',
            'Do you know ___?',
            'who she is',
            [['who is she', 'بعد از Do you know ترتیب جمله خبری است: who she is.']],
            'می‌دانی او کیست؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-commands',
      'gapfill',
      meta(
        'دستور و درخواست نقل‌شده',
        'to یا not to را انتخاب کن.',
        ['grammar', 'en-b12-reported-commands'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The doctor told me ___ more water.',
            'to drink',
            [
              ['drink', 'بعد از told + مفعول، to + فعل ساده می‌آید: to drink.'],
              ['drinking', 'بعد از told + مفعول، to + فعل ساده می‌آید، نه -ing.'],
            ],
            'دکتر به من گفت آب بیشتری بنوشم.',
          ),
          g(
            'g2',
            'She asked him ___ the music so loud.',
            'not to play',
            [
              ['don’t play', 'در نقل غیرمستقیم don’t play به not to play تبدیل می‌شود.'],
              ['not play', 'بعد از asked + مفعول باید to بیاید: not to play.'],
            ],
            'او از او خواست موسیقی را این‌قدر بلند نگذارد.',
          ),
          g(
            'g3',
            'The officer ordered the driver ___.',
            'to stop',
            [
              ['stop', 'بعد از ordered + مفعول، to + فعل ساده می‌آید.'],
              ['stopping', 'بعد از ordered + مفعول، to + فعل ساده می‌آید، نه -ing.'],
            ],
            'مأمور به راننده دستور داد بایستد.',
          ),
          g(
            'g4',
            'He begged her ___ him.',
            'to forgive',
            [
              ['forgive', 'بعد از begged + مفعول، to + فعل ساده می‌آید.'],
              ['forgiving', 'بعد از begged + مفعول، to + فعل ساده می‌آید، نه -ing.'],
            ],
            'او التماس کرد که او را ببخشد.',
          ),
          g(
            'g5',
            'My boss reminded me ___ the report.',
            'to send',
            [
              ['send', 'بعد از reminded + مفعول، to + فعل ساده می‌آید.'],
              ['sending', 'بعد از reminded + مفعول، to + فعل ساده می‌آید، نه -ing.'],
            ],
            'رئیسم یادآوری کرد که گزارش را بفرستم.',
          ),
          g(
            'g6',
            'The sign warned people ___ the water.',
            'not to touch',
            [
              ['don’t touch', 'در نقل غیرمستقیم don’t touch به not to touch تبدیل می‌شود.'],
              ['not touching', 'بعد از warned + مفعول، not to + فعل ساده می‌آید.'],
            ],
            'تابلو به مردم هشدار داد که به آب دست نزنند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'سؤال و دستور نقل‌شده',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-reported-questions'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'او از من پرسید کجا زندگی می‌کنم.',
            ['She', 'asked', 'me', 'where', 'I', 'lived.'],
            { extra: ['did'] },
          ),
          sent('s2', 'او پرسید که آیا آماده‌ام.', ['He', 'asked', 'if', 'I', 'was', 'ready.'], {
            extra: ['that'],
          }),
          sent('s3', 'معلم به ما گفت ساکت باشیم.', [
            'The',
            'teacher',
            'told',
            'us',
            'to',
            'be',
            'quiet.',
          ]),
          sent('s4', 'او از من خواست در را نبندم.', [
            'She',
            'asked',
            'me',
            'not',
            'to',
            'close',
            'the',
            'door.',
          ]),
          sent('s5', 'ببخشید، می‌توانید بگویید ایستگاه کجاست؟', [
            'Could',
            'you',
            'tell',
            'me',
            'where',
            'the',
            'station',
            'is?',
          ]),
          sent('s6', 'آن‌ها پرسیدند چرا ما دیر کرده بودیم.', [
            'They',
            'asked',
            'why',
            'we',
            'had',
            'been',
            'late.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سؤال نقل‌شده', 'درست یا غلط؟', ['grammar', 'en-b12-reported-questions'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «She asked me where did I live.» درست است.',
            false,
            'در سؤال نقل‌شده ترتیب خبری است: She asked me where I lived.',
          ),
          tf('b2', 'جمله‌ی «He asked if I was hungry.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «Could you tell me where is the post office?» درست است.',
            false,
            'بعد از Could you tell me ترتیب خبری می‌آید: where the post office is.',
          ),
          tf(
            'b4',
            'جمله‌ی «He told me don’t be late.» درست است.',
            false,
            'در نقل غیرمستقیم don’t be به not to be تبدیل می‌شود: He told me not to be late.',
          ),
          tf('b5', 'جمله‌ی «I wonder whether it is true.» درست است.', true),
          tf('b6', 'جمله‌ی «The teacher told us to open our books.» درست است.', true),
          tf('b7', '«Refuse» یعنی رد کردن.', true),
          tf('b8', '«Fee» یعنی فرم.', false, 'fee یعنی هزینه؛ فرم form است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'میز اطلاعات',
        'مؤدبانه از میز اطلاعات سؤال بپرس.',
        ['communication', 'offices-services'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'info-desk',
            title: 'در میز اطلاعات',
            emoji: '💁',
            setting: 'در یک شهر جدید از میز اطلاعات کمک می‌خواهی.',
            turns: [
              say('Clerk', 'Good morning. How can I help you?', 'صبح بخیر. چه کمکی می‌توانم بکنم؟'),
              you(
                'Could you tell me where the museum is?',
                [
                  'Could you tell me where is the museum?',
                  'بعد از Could you tell me ترتیب جمله خبری است: where the museum is.',
                ],
                [
                  'Could you tell me that where the museum is?',
                  'بین tell me و where کلمه‌ی that نمی‌آید.',
                ],
              ),
              say(
                'Clerk',
                'It’s on the main square. Here is a leaflet with a map.',
                'در میدان اصلی است. این هم یک برگه‌ی اطلاعات با نقشه.',
              ),
              you(
                'Thank you. Do you know what time it opens?',
                [
                  'Thank you. Do you know what time does it open?',
                  'بعد از Do you know ترتیب خبری است: what time it opens.',
                ],
                [
                  'Thank you. Do you know what time opens it?',
                  'فاعل پیش از فعل می‌آید: what time it opens.',
                ],
              ),
              say(
                'Clerk',
                'At ten. The guard asked me to remind everyone not to use a flash.',
                'ساعت ده. نگهبان از من خواست به همه یادآوری کنم که از فلاش استفاده نکنند.',
              ),
              you(
                'I see. Could I ask if there is a guided tour?',
                [
                  'I see. Could I ask is there a guided tour?',
                  'سؤال بله / نه در شکل غیرمستقیم با if یا whether می‌آید.',
                ],
                [
                  'I see. Could I ask that there is a guided tour?',
                  'that برای سؤال بله / نه نیست؛ if یا whether لازم است.',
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
        'چالش: سؤال و درخواست',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'offices-services'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'persuade', 'متقاعد کردن', ['تهدید کردن', 'یادآوری کردن', 'ممنوع کردن']),
          qs('c2', 'opening hours', 'ساعت کاری', ['بروشور', 'میز اطلاعات', 'دستورالعمل']),
          q('c3', '“Where do you work?” → She asked me where I ___.', 'worked', [
            'do I work',
            'did I work',
            'working',
          ]),
          q('c4', '“Is it open?” → He asked ___ it was open.', 'if', ['that', 'what', 'who']),
          q('c5', 'Which sentence is correct?', 'Do you know where the bank is?', [
            'Do you know where is the bank?',
            'Do you know where does the bank?',
            'Do you know the bank where is?',
          ]),
          q('c6', '“Close the window,” she said to me. → She told me ___ the window.', 'to close', [
            'close',
            'closing',
            'that close',
          ]),
          q('c7', '“Don’t be late,” he said. → He told us ___ late.', 'not to be', [
            'don’t be',
            'not being',
            'to don’t be',
          ]),
          q('c8', '“Have you finished?” → She asked whether I ___.', 'had finished', [
            'will finish',
            'would finish',
            'was finishing',
          ]),
        ],
      },
    ),
  ],
};
