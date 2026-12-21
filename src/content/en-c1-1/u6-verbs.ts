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

const U = 'en-c1-1-verbs';

const psychList = vocabList(U, 'روان‌شناسی شناختی و پژوهش', [
  ['cognitive', 'شناختی، مربوط به ذهن', '🧠'],
  ['bias', 'سوگیری ذهنی', '⚖️'],
  ['perception', 'ادراک، برداشت حسی', '👁️'],
  ['resilience', 'تاب‌آوری روانی', '🌱'],
  ['burnout', 'فرسودگی شغلی یا روانی', '🪫'],
  ['impulse', 'تکانه، میل آنی', '⚡'],
  ['stimulus', 'محرک', '🔔'],
  ['conditioned', 'شرطی‌شده', '🔁'],
  ['subconscious', 'ناخودآگاه', '🌊'],
  ['coping', 'مقابله و سازگاری روانی', '🛟'],
  ['empathy', 'همدلی', '🤝'],
  ['trigger', 'عامل برانگیزاننده', '🎯'],
]);

const clinicList = vocabList(U, 'درمان، اخلاق پژوهش و رفتار', [
  ['clinician', 'متخصص بالینی، درمانگر', '🩺'],
  ['assessment', 'ارزیابی تخصصی', '📋'],
  ['consent', 'رضایت آگاهانه', '✍️'],
  ['diagnosis', 'تشخیص بالینی', '🔬'],
  ['novice', 'تازه‌کار، مبتدی', '🐣'],
  ['fatigue', 'خستگی مفرط', '😮‍💨'],
  ['overlook', 'نادیده گرفتن، از قلم انداختن', '🙈'],
  ['insight', 'بینش عمیق', '💡'],
  ['ethical', 'اخلاقی، مطابق اصول اخلاق', '🧭'],
  ['volunteer', 'داوطلب پژوهش', '🙋'],
  ['anxiety', 'اضطراب', '😟'],
  ['relieved', 'آسوده‌خاطر', '😌'],
]);

const all = [...psychList, ...clinicList];

export const verbs: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 6,
    title: 'Complex Verb Patterns',
    subtitle:
      'مصدر کامل (seem to have done / claim to have been) و فعل + حرف اضافه + -ing (object to / insist on / prevent from)',
    emoji: '🧠',
    goals: [
      'با to have + اسم مفعول (معلوم و مجهول) عملی پیش از زمان فعل اصلی را بیان کنم',
      'از مصدر کامل بعد از seem، appear، claim، صفت‌های احساسی و would like استفاده کنم',
      'حرف اضافه‌ی to را از نشانه‌ی مصدر تشخیص بدهم (object to / accustomed to + -ing)',
      'در ساختارهای insist on، resent و prevent from فاعلِ عملِ -ing را درست بیاورم',
    ],
    grammar: ['perfect infinitive', 'verb + preposition + -ing'],
    vocabFields: ['روان‌شناسی شناختی و پژوهش', 'درمان، اخلاق پژوهش و رفتار'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'psychology', {
      a: {
        title: 'روان‌شناسی شناختی و پژوهش',
        description: 'واژه‌های کلیدی برای توصیف ادراک، سوگیری و تاب‌آوری.',
        words: psychList,
      },
      b: {
        title: 'درمان، اخلاق پژوهش و رفتار',
        description: 'واژه‌هایی برای ارزیابی بالینی، رضایت‌نامه و فرسودگی.',
        words: clinicList,
      },
      listen: [
        'cognitive',
        'perception',
        'resilience',
        'stimulus',
        'subconscious',
        'clinician',
        'diagnosis',
        'fatigue',
      ],
      spell: [
        ['unscramble', 'empathy', 'همدلی', '🤝'],
        ['unscramble', 'consent', 'رضایت آگاهانه', '✍️'],
        ['type', 'resilience', 'تاب‌آوری روانی', '🌱'],
        ['type', 'cognitive', 'شناختی، مربوط به ذهن', '🧠'],
        ['type', 'diagnosis', 'تشخیص بالینی', '🔬'],
        ['type', 'clinician', 'متخصص بالینی، درمانگر', '🩺'],
      ],
    }),

    activity(
      U,
      'sort-to-type',
      'sortit',
      meta(
        'to مصدر است یا حرف اضافه؟',
        'ببین بعد از to در هر عبارت فعل ساده می‌آید یا فعل-ing.',
        ['grammar', 'en-c11-verb-preposition-ing'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت بعد از to فعل-ing می‌گیرد یا مصدر ساده (to + verb)؟',
        buckets: [
          { id: 'gerund', label: 'to حرف اضافه + -ing', emoji: '🧲' },
          { id: 'infinitive', label: 'to مصدر + فعل ساده', emoji: '➡️' },
        ],
        items: cards('c', [
          ['object to being interrupted', 'gerund', 'مخالفت کردن با قطع شدن حرف'],
          ['claim to have forgotten', 'infinitive', 'ادعا کردن که فراموش کرده است'],
          ['be accustomed to handling stress', 'gerund', 'عادت داشتن به مدیریت استرس'],
          ['seem to have eased anxiety', 'infinitive', 'به نظر می‌رسد اضطراب را کم کرده'],
          ['look forward to analysing the data', 'gerund', 'مشتاقانه منتظر تحلیل داده‌ها بودن'],
          ['pretend to understand the test', 'infinitive', 'وانمود کردن به فهمیدن آزمون'],
          ['be committed to protecting privacy', 'gerund', 'متعهد بودن به حفظ حریم خصوصی'],
          ['happen to know the clinician', 'infinitive', 'اتفاقاً درمانگر را شناختن'],
          ['admit to feeling burnt out', 'gerund', 'اعتراف کردن به احساس فرسودگی'],
          ['appear to have been overlooked', 'infinitive', 'به نظر می‌رسد نادیده گرفته شده است'],
        ]),
      },
    ),

    activity(
      U,
      'gap-perfect-infinitive',
      'gapfill',
      meta(
        'مصدر کامل: to have done / to have been done',
        'شکل درست مصدر کامل (معلوم، استمراری یا مجهول) را انتخاب کن.',
        ['grammar', 'en-c11-perfect-infinitive'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The new coping strategy seems ___ her test anxiety considerably.',
            'to have eased',
            [
              [
                'to ease',
                'چون تأثیر آن تا الان رخ داده و نتیجه‌اش دیده می‌شود، مصدر کامل to have eased دقیق‌تر است.',
              ],
              ['to eased', 'بعد از to هرگز فعل گذشته نمی‌آید؛ مصدر کامل to have + اسم مفعول است.'],
              [
                'to have been eased',
                'فاعل جمله (strategy) عامل عمل است و جمله معلوم است، نه مجهول.',
              ],
            ],
            'به نظر می‌رسد راهبرد مقابله‌ی جدید اضطراب آزمون او را به‌طور چشمگیری کاهش داده است.',
          ),
          g(
            'g2',
            'A subtle cognitive bias appears ___ during the initial assessment.',
            'to have been overlooked',
            [
              [
                'to have overlooked',
                'سوگیری خودش چیزی را نادیده نگرفته، بلکه نادیده گرفته شده (مجهول).',
              ],
              ['to overlook', 'هم زمان پیشین است و هم ساختار باید مجهول باشد.'],
              [
                'to be overlooked',
                'اینجا به ارزیابی اولیه‌ی گذشته (initial assessment) اشاره داریم؛ پس مصدر کامل مجهول.',
              ],
            ],
            'به نظر می‌رسد یک سوگیری شناختی ظریف در ارزیابی اولیه نادیده گرفته شده است.',
          ),
          g(
            'g3',
            'Several volunteers claimed ___ the exact same stimulus ten minutes earlier.',
            'to have seen',
            [
              ['to saw', 'بعد از to هیچ‌وقت شکل گذشته‌ی ساده (saw) نمی‌آید.'],
              [
                'to see',
                'قید ten minutes earlier نشان می‌دهد دیدن پیش از ادعا بوده؛ پس to have seen.',
              ],
              ['to have been seen', 'داوطلبان محرک را دیده‌اند (معلوم)، نه اینکه دیده شده باشند.'],
            ],
            'چند داوطلب ادعا کردند ده دقیقه قبل دقیقاً همان محرک را دیده‌اند.',
          ),
          g(
            'g4',
            'I am deeply relieved ___ ethical approval before the autumn term began.',
            'to have secured',
            [
              [
                'to secure',
                'گرفتن تأییدیه پیش از احساس کنونی (am relieved) بوده است؛ پس to have secured.',
              ],
              ['to securing', 'بعد از صفت relieved مصدر با to می‌آید، نه -ing.'],
              ['to have been secured', 'فاعل (I) خودش تأییدیه را گرفته و جمله معلوم است.'],
            ],
            'بسیار آسوده‌خاطرم که پیش از شروع ترم پاییز تأییدیه‌ی اخلاقی را گرفته‌ام.',
          ),
          g(
            'g5',
            'She would love ___ neuroscience before specialising in clinical therapy.',
            'to have studied',
            [
              ['to have been studied', 'او خودش عصب‌شناسی می‌خواند (معلوم)، نه مجهول.'],
              [
                'to study',
                'برای آرزوی برآورده‌نشده در گذشته (before specialising)، مصدر کامل to have studied می‌آید.',
              ],
              ['studying', 'بعد از would love مصدر با to می‌آید.'],
            ],
            'او خیلی دوست داشت پیش از تخصص در درمان بالینی، عصب‌شناسی خوانده بود.',
          ),
          g(
            'g6',
            'Under intense time pressure, participants appeared ___ at random.',
            'to have been guessing',
            [
              [
                'to have been guessed',
                'شرکت‌کنندگان خودشان حدس می‌زدند (معلوم استمراری)، نه مجهول.',
              ],
              ['to guessing', 'بعد از appear مصدر با to می‌آید، نه -ing.'],
              ['to guessed', 'بعد از to فعل گذشته نمی‌آید.'],
            ],
            'زیر فشار شدید زمان، به نظر می‌رسید شرکت‌کنندگان به‌طور تصادفی حدس می‌زده‌اند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-verb-prep-ing',
      'gapfill',
      meta(
        'insist on، object to، resent، prevent from',
        'حرف اضافه و شکل درست فعل-ing را در جای خالی بگذار.',
        ['grammar', 'en-c11-verb-preposition-ing'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Many patients understandably object to ___ by a panel of strangers.',
            'being questioned',
            [
              [
                'be questioned',
                'در object to، واژه‌ی to حرف اضافه است؛ پس فعل بعدش باید -ing بگیرد (being questioned).',
              ],
              [
                'questioning',
                'اینجا بیماران مورد پرسش قرار می‌گیرند (مجهول)، نه اینکه خودشان بپرسند.',
              ],
              ['to be questioned', 'تکرار to بعد از object to غلط است.'],
            ],
            'بسیاری از بیماران به‌طور قابل‌درکی با مورد پرسش قرار گرفتن از سوی گروهی غریبه مخالف‌اند.',
          ),
          g(
            'g2',
            'Experienced clinicians are accustomed to ___ calm during acute crises.',
            'remaining',
            [
              ['remain', 'در be accustomed to، واژه‌ی to حرف اضافه است؛ پس remaining لازم است.'],
              ['remained', 'بعد از حرف اضافه فعل گذشته نمی‌آید.'],
              ['have remained', 'بعد از حرف اضافه‌ی to شکل -ing می‌آید.'],
            ],
            'درمانگران باتجربه به آرام ماندن در بحران‌های حاد عادت دارند.',
          ),
          g(
            'g3',
            'Chronic fatigue can prevent even skilled analysts ___ sound judgements.',
            'from making',
            [
              ['to make', 'فعل prevent با الگوی prevent + sb + from + -ing می‌آید، نه to.'],
              ['for making', 'حرف اضافه‌ی درست بعد از prevent همیشه from است.'],
              ['from make', 'بعد از حرف اضافه‌ی from باید فعل-ing بیاید.'],
            ],
            'خستگی مزمن می‌تواند حتی تحلیلگران ماهر را از قضاوت درست بازدارد.',
          ),
          g(
            'g4',
            'The ethics board insisted on every volunteer ___ a written consent form.',
            'signing',
            [
              ['to sign', 'بعد از insist on (+ فاعل)، فعل-ing می‌آید، نه مصدر با to.'],
              ['sign', 'در الگوی insist on + sb + -ing، شکل -ing لازم است.'],
              ['signed', 'اینجا داوطلب خودش فرم را امضا می‌کند (معلوم)؛ پس signing.'],
            ],
            'کمیته‌ی اخلاق اصرار داشت که هر داوطلب فرم رضایت‌نامه‌ی کتبی امضا کند.',
          ),
          g(
            'g5',
            'He deeply resented ___ like a novice after ten years of research.',
            'being treated',
            [
              ['to be treated', 'فعل resent همیشه با -ing می‌آید، نه مصدر با to.'],
              ['treating', 'معنی مجهول است («با او رفتار می‌شد»)؛ پس being treated.'],
              [
                'from being treated',
                'فعل resent مستقیم مفعول -ing می‌گیرد و حرف اضافه‌ی from ندارد.',
              ],
            ],
            'او پس از ده سال پژوهش، به‌شدت از اینکه مثل تازه‌کارها با او رفتار می‌شد دلخور بود.',
          ),
          g(
            'g6',
            'We look forward to ___ the follow-up insights with your department.',
            'discussing',
            [
              ['discuss', 'در look forward to، واژه‌ی to حرف اضافه است و بعدش فعل-ing می‌آید.'],
              ['have discussed', 'بعد از look forward to فعل-ing می‌آید، نه مصدر ساده.'],
              ['be discussed', 'فاعل (We) خودش بحث را انجام می‌دهد (معلوم) و به -ing نیاز داریم.'],
            ],
            'مشتاقانه منتظر بحث درباره‌ی بینش‌های پیگیری با بخش شما هستیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های مصدر کامل و فعل + حرف اضافه',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-perfect-infinitive'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'به نظر می‌رسد درمان اضطراب او را کاهش داده است.',
            ['The', 'therapy', 'seems', 'to', 'have', 'eased', 'her', 'anxiety.'],
            { extra: ['eased'] },
          ),
          sent(
            's2',
            'به نظر می‌رسد سوگیری سال‌ها نادیده گرفته شده است.',
            ['The', 'bias', 'appears', 'to', 'have', 'been', 'overlooked', 'for', 'years.'],
            { extra: ['overlooking'] },
          ),
          sent(
            's3',
            'بسیاری از افراد با به اشتراک گذاشتن داده‌های شخصی مخالف‌اند.',
            ['Many', 'people', 'object', 'to', 'sharing', 'personal', 'data.'],
            { extra: ['share'] },
          ),
          sent(
            's4',
            'خستگی ذهنی مانع تصمیم‌گیری درست افراد می‌شود.',
            ['Cognitive', 'fatigue', 'prevents', 'people', 'from', 'making', 'sound', 'choices.'],
            { extra: ['to'] },
          ),
          sent('s5', 'او از اینکه مثل تازه‌کارها با او رفتار می‌شد دلخور بود.', [
            'He',
            'resented',
            'being',
            'treated',
            'like',
            'a',
            'novice.',
          ]),
          sent('s6', 'خوش‌شانس بودیم که پیش از پاییز تأییدیه‌ی اخلاقی گرفته بودیم.', [
            'We',
            'were',
            'fortunate',
            'to',
            'have',
            'secured',
            'ethical',
            'approval',
            'before',
            'autumn.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز الگوهای فعلی پیشرفته',
        'درست یا غلط؟',
        ['grammar', 'en-c11-verb-preposition-ing'],
        2,
        2,
      ),
      {
        seconds: 55,
        statements: [
          tf('b1', 'جمله‌ی «She claims to have noticed the bias immediately.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «She claims to noticed the bias immediately.» درست است.',
            false,
            'بعد از to فعل گذشته نمی‌آید؛ مصدر کامل to have noticed درست است.',
          ),
          tf('b3', 'در «object to waiting»، واژه‌ی to حرف اضافه است و بعدش فعل-ing می‌آید.', true),
          tf(
            'b4',
            'جمله‌ی «Stress prevented him to finish the assessment.» درست است.',
            false,
            'الگوی درست prevent + مفعول + from + -ing است: prevented him from finishing.',
          ),
          tf(
            'b5',
            'جمله‌ی «The diagnosis seems to have been rushed.» نمونه‌ی مصدر کامل مجهول است.',
            true,
          ),
          tf(
            'b6',
            'جمله‌ی «Clinicians are accustomed to work under pressure.» درست است.',
            false,
            'بعد از be accustomed to باید فعل-ing بیاید: accustomed to working.',
          ),
          tf(
            'b7',
            'جمله‌ی «I would have liked to have attended the lecture.» بدون تکرار اضافی و بهترین شکل است.',
            false,
            'دو have پشت سر هم تکرار اضافی دارد؛ بهتر است بگوییم I would like to have attended یا I would have liked to attend.',
          ),
          tf(
            'b8',
            'در «She resented his taking credit»، آوردن ضمیر ملکی پیش از -ing در انگلیسی رسمی درست است.',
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
        'بررسی پژوهش روان‌شناسی',
        'در آزمایشگاه با سرپرست پژوهش درباره‌ی سوگیری داده‌ها و اصول اخلاقی گفت‌وگو کن.',
        ['communication', 'psychology'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'lab',
            title: 'جلسه‌ی بازبینی آزمایش',
            emoji: '🧠',
            setting: 'در دفتر پژوهش با دکتر کیم درباره‌ی نتایج یک آزمون شناختی صحبت می‌کنی.',
            turns: [
              say(
                'Dr Kim',
                'The latest cohort scored much higher on resilience than last spring’s group.',
                'گروه جدید در تاب‌آوری امتیاز خیلی بالاتری نسبت به گروه بهار پارسال گرفته است.',
              ),
              you(
                'The new briefing seems to have reduced their initial anxiety.',
                [
                  'The new briefing seems to reduced their initial anxiety.',
                  'بعد از to فعل گذشته نمی‌آید؛ مصدر کامل to have reduced درست است.',
                ],
                [
                  'The new briefing seems to have been reduced their initial anxiety.',
                  'جمله معلوم است (توجیه اضطراب را کاهش داده)؛ مجهول been اینجا غلط است.',
                ],
              ),
              say(
                'Dr Kim',
                'Good point. Were any volunteers uneasy about the recorded interviews?',
                'نکته‌ی خوبی است. آیا هیچ داوطلبی نسبت به مصاحبه‌های ضبط‌شده احساس ناراحتی داشت؟',
              ),
              you(
                'A few objected to being filmed without seeing the questions first.',
                [
                  'A few objected to be filmed without seeing the questions first.',
                  'در object to، واژه‌ی to حرف اضافه است و بعدش فعل-ing می‌آید: being filmed.',
                ],
                [
                  'A few objected to film without seeing the questions first.',
                  'هم حرف اضافه‌ی to به -ing نیاز دارد و هم داوطلبان فیلم‌برداری می‌شدند (مجهول).',
                ],
              ),
              say(
                'Dr Kim',
                'Fair enough. How did you handle consent for the follow-up session?',
                'منطقی است. برای جلسه‌ی پیگیری رضایت‌نامه را چطور مدیریت کردی؟',
              ),
              you(
                'I insisted on every participant reviewing and signing an updated form.',
                [
                  'I insisted on every participant to review and sign an updated form.',
                  'بعد از insist on (+ فاعل) شکل -ing می‌آید، نه مصدر با to.',
                ],
                [
                  'I insisted every participant from reviewing an updated form.',
                  'فعل insist با حرف اضافه‌ی on می‌آید، نه from.',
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
        'چالش: الگوهای فعلی پیشرفته',
        'واژه‌های روان‌شناسی و ساختارهای مصدری این درس را بسنج.',
        ['vocabulary', 'psychology'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'resilience', 'تاب‌آوری روانی', ['فرسودگی شغلی', 'اضطراب', 'سوگیری ذهنی']),
          qs('c2', 'clinician', 'متخصص بالینی، درمانگر', ['داوطلب پژوهش', 'تازه‌کار', 'محرک']),
          q('c3', 'The error appears ___ during the final scoring stage.', 'to have been made', [
            'to have made',
            'to made',
            'to making',
          ]),
          q(
            'c4',
            'Most volunteers are not accustomed to ___ under bright studio lights.',
            'working',
            ['work', 'worked', 'be work'],
          ),
          q('c5', 'Sleep deprivation prevented the subjects ___ accurately.', 'from responding', [
            'to respond',
            'for responding',
            'from respond',
          ]),
          qs('c6', 'overlook', 'نادیده گرفتن، از قلم انداختن', ['همدلی', 'بینش عمیق', 'ادراک']),
          q('c7', 'He deeply resented ___ out of the diagnostic review.', 'being left', [
            'to be left',
            'leaving',
            'to leave',
          ]),
          q('c8', 'We are relieved ___ the clinical trial ahead of schedule.', 'to have finished', [
            'to finished',
            'to finishing',
            'to have been finished',
          ]),
        ],
      },
    ),
  ],
};
