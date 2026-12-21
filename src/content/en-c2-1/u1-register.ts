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

const U = 'en-c2-1-register';

const registerList = vocabList(U, 'سطوح زبان و واژگان رسمی', [
  ['interrogate', 'بازجویی کردن، به‌دقت پرسیدن', '🔍'],
  ['terminate', 'فسخ کردن، خاتمه دادن', '🛑'],
  ['ascend', 'صعود کردن، بالا رفتن', '⬆️'],
  ['trepidation', 'هراس و دلشوره', '😰'],
  ['epoch', 'دوران، عصر تاریخی', '⏳'],
  ['regal', 'شاهانه، باشکوه', '👑'],
  ['whereby', 'که به موجب آن، از طریق آن', '📜'],
  ['hitherto', 'تاکنون، پیش از این', '🕰️'],
  ['thereafter', 'پس از آن', '➡️'],
  ['colloquial', 'محاوره‌ای', '💬'],
  ['vernacular', 'زبان بومی و گفتاری', '🗣️'],
  ['register', 'سطح زبان، گونه‌ی موقعیتی', '🎚️'],
]);

const understatementList = vocabList(U, 'کم‌گویی و لحن سنجیده', [
  ['understatement', 'کم‌گویی، فروکاهی', '🫖'],
  ['litotes', 'نفیِ ضد برای تأکید', '➖'],
  ['meiosis', 'کم‌نمایی عمدی', '🔬'],
  ['not unimpressive', 'بسیار چشمگیر (با نفیِ ضد)', '✨'],
  ['hardly ideal', 'اصلاً مناسب نیست', '😬'],
  ['rather unfortunate', 'بسیار ناگوار و بدشانسانه', '🌧️'],
  ['a touch ambitious', 'کمی بیش‌ازحد بلندپروازانه', '🎯'],
  ['no small feat', 'دستاوردی بزرگ و دشوار', '🏔️'],
  ['measured', 'سنجیده و متعادل', '⚖️'],
  ['tactful', 'باظرافت و باتدبیر', '🤝'],
  ['scathing', 'گزنده و بسیار تند', '🔥'],
  ['deadpan', 'جدی و بی‌لبخند (در طنز)', '😐'],
]);

const all = [...registerList, ...understatementList];

export const register: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 1,
    title: 'Register & Tone',
    subtitle: 'سطوح زبان، سه‌گانه‌های ریشه‌ای، قیدهای رسمی و هنر کم‌گویی در انگلیسی',
    emoji: '🎚️',
    goals: [
      'میان لایه‌های آنگلوساکسون، فرانسوی و لاتینی واژگان تمایز بگذارم',
      'قیدهای رسمی whereby، hitherto و thereafter را درست در متن به کار ببرم',
      'نفیِ ضد (litotes) و کم‌گویی (meiosis) را در گفتار و نوشتار تشخیص دهم',
      'لحن یک متن را متناسب با مخاطب رسمی یا دوستانه تنظیم کنم',
    ],
    grammar: [
      'Anglo-Saxon / French / Latinate triples',
      'whereby / hitherto / thereafter',
      'litotes & meiosis',
    ],
    vocabFields: ['سطوح زبان و واژگان رسمی', 'کم‌گویی و لحن سنجیده'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-language-style', {
      a: {
        title: 'سطوح زبان و واژگان رسمی',
        description: 'واژگان لاتینی و قیدهای رسمی برای متن‌های دقیق.',
        words: registerList,
      },
      b: {
        title: 'کم‌گویی و لحن سنجیده',
        description: 'تعبیرهای ظریف برای نقد محترمانه و طنز خشک.',
        words: understatementList,
      },
      listen: [
        'interrogate',
        'terminate',
        'whereby',
        'hitherto',
        'thereafter',
        'understatement',
        'litotes',
        'trepidation',
      ],
      spell: [
        ['unscramble', 'whereby', 'که به موجب آن، از طریق آن', '📜'],
        ['unscramble', 'litotes', 'نفیِ ضد برای تأکید', '➖'],
        ['type', 'hitherto', 'تاکنون، پیش از این', '🕰️'],
        ['type', 'thereafter', 'پس از آن', '➡️'],
        ['type', 'trepidation', 'هراس و دلشوره', '😰'],
        ['type', 'scathing', 'گزنده و بسیار تند', '🔥'],
      ],
    }),

    activity(
      U,
      'sort-register',
      'sortit',
      meta(
        'روزمره، خنثی یا رسمی؟',
        'هر واژه را بر اساس سطح زبانش دسته‌بندی کن.',
        ['grammar', 'en-c21-register-shift'],
        1,
        3,
      ),
      {
        instruction: 'این واژه یا عبارت به کدام سطح زبان تعلق دارد؟',
        buckets: [
          { id: 'everyday', label: 'آنگلوساکسون (روزمره)', emoji: '💬' },
          { id: 'formal', label: 'لاتینی / رسمی', emoji: '📜' },
        ],
        items: cards('c', [
          ['ask a question', 'everyday', 'سؤال پرسیدن'],
          ['interrogate a witness', 'formal', 'از شاهد بازجویی کردن'],
          ['end an agreement', 'everyday', 'پایان دادن به توافق'],
          ['terminate a contract', 'formal', 'فسخ کردن قرارداد'],
          ['rise to the top', 'everyday', 'به اوج رسیدن'],
          ['ascend the throne', 'formal', 'بر تخت نشستن'],
          ['up to now', 'everyday', 'تا الان'],
          ['hitherto unknown', 'formal', 'تاکنون ناشناخته'],
          ['after that', 'everyday', 'بعد از آن'],
          ['thereafter suspended', 'formal', 'پس از آن تعلیق شد'],
        ]),
      },
    ),

    activity(
      U,
      'gap-register',
      'gapfill',
      meta(
        'تنظیم سطح زبان و قیدهای رسمی',
        'واژه یا قید مناسب بافت رسمی را انتخاب کن.',
        ['grammar', 'en-c21-register-shift'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The municipality launched a scheme ___ residents can lease rooftop solar panels.',
            'whereby',
            [
              [
                'thereafter',
                'thereafter به معنی «پس از آن» است و دو بند را با رابطه‌ی «از طریق آن» وصل نمی‌کند.',
              ],
              ['hitherto', 'hitherto قید زمان است (تاکنون) و حرف ربط نیست.'],
              ['wherever', 'wherever به مکان اشاره دارد، نه به سازوکار و روش.'],
            ],
            'شهرداری طرحی راه‌اندازی کرد که به موجب آن ساکنان می‌توانند پنل خورشیدی پشت‌بامی اجاره کنند.',
          ),
          g(
            'g2',
            '___ unseen correspondence between the two composers was donated to the library.',
            'Hitherto',
            [
              [
                'Thereafter',
                'Thereafter یعنی «پس از آن»، اما اینجا معنای «تا پیش از این» لازم است.',
              ],
              ['Whereby', 'Whereby حرف ربط پیونددهنده است و صفت unseen را توصیف نمی‌کند.'],
              ['Hereby', 'Hereby یعنی «بدین‌وسیله» در اعلام رسمی، نه «تاکنون».'],
            ],
            'نامه‌نگاری‌هایی میان آن دو آهنگساز که تاکنون دیده نشده بود به کتابخانه اهدا شد.',
          ),
          g(
            'g3',
            'The board voted to ___ the licensing agreement with immediate effect.',
            'terminate',
            [
              ['wrap up', 'wrap up بیش از حد محاوره‌ای است و با لحن حقوقی جمله نمی‌خواند.'],
              ['call off', 'call off برای لغو رویداد است، نه فسخ قرارداد رسمی.'],
              ['quit', 'quit برای استعفا یا ترک عادت به کار می‌رود، نه فسخ قرارداد.'],
            ],
            'هیئت‌مدیره رأی به فسخ فوری قرارداد مجوز داد.',
          ),
          g(
            'g4',
            'His licence was suspended in March, and ___ he worked solely as a consultant.',
            'thereafter',
            [
              [
                'hitherto',
                'hitherto به دوره‌ی قبل اشاره دارد، در حالی که اینجا دوره‌ی پس از مارس مطرح است.',
              ],
              ['whereby', 'whereby برای بیان سازوکار است، نه توالی زمانی.'],
              ['heretofore', 'heretofore هم‌معنی hitherto است و به گذشته تا اکنون برمی‌گردد.'],
            ],
            'مجوز او در مارس تعلیق شد و پس از آن صرفاً به‌عنوان مشاور کار کرد.',
          ),
          g(
            'g5',
            'Detectives spent four hours ___ the suspect about the forged invoices.',
            'interrogating',
            [
              ['chatting', 'chatting کاملاً دوستانه و نامناسب بافت پلیسی است.'],
              ['asking', 'asking بیش از حد خنثی و روزمره است و شدت بازجویی را نمی‌رساند.'],
              ['wondering', 'wondering متعدی نیست و به معنای پرس‌وجوی رسمی نیست.'],
            ],
            'کارآگاهان چهار ساعت از مظنون درباره‌ی فاکتورهای جعلی بازجویی کردند.',
          ),
          g(
            'g6',
            'She approached the podium with quiet ___ despite months of rehearsal.',
            'trepidation',
            [
              ['scare', 'scare غیررسمی است و با سبک ادبی جمله هماهنگ نیست.'],
              ['panic attack', 'عبارت پزشکی و روزمره‌تر است و با quiet هم‌نشین نمی‌شود.'],
              ['frighten', 'frighten فعل است، در حالی که بعد از صفت quiet اسم لازم است.'],
            ],
            'او با وجود ماه‌ها تمرین، با دلشوره‌ای آرام به سوی تریبون رفت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-understatement',
      'gapfill',
      meta(
        'هنر کم‌گویی و نفیِ ضد',
        'عبارت سنجیده و دقیق را در جای خالی بگذار.',
        ['grammar', 'en-c21-understatement'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Coordinating twelve orchestras on a single weekend was ___ feat.',
            'no small',
            [
              ['not small', 'پیش از اسم مفرد قابل‌شمارش بدون a باید no بیاید: no small feat.'],
              ['hardly small', 'ساختار ثابت این اصطلاح no small feat است، نه hardly small.'],
              ['no tiny', 'در این تعبیر ثابت صفت همیشه small است، نه tiny.'],
            ],
            'هماهنگ کردن دوازده ارکستر در یک آخر هفته اصلاً کار کوچکی نبود.',
          ),
          g(
            'g2',
            'Losing our main backup drive two hours before the audit is ___ ideal.',
            'hardly',
            [
              ['hardly not', 'hardly خودش معنای منفی دارد و با not جمع نمی‌شود.'],
              ['scarcely not', 'دو نفی کنار هم جمله را غلط می‌کنند.'],
              ['barely no', 'پیش از صفت ideal قید hardly می‌آید، نه barely no.'],
            ],
            'از دست دادن درایو پشتیبان اصلی دو ساعت پیش از ممیزی اصلاً ایدئال نیست.',
          ),
          g(
            'g3',
            'Her debut symphony is ___, even by the strict standards of Vienna.',
            'not unimpressive',
            [
              [
                'not impressive',
                'not impressive یعنی ضعیف است، اما جمله با even by strict standards تحسین‌آمیز است.',
              ],
              ['hardly unimpressive', 'hardly با پیشوند منفی ترکیب نفیِ ضد طبیعی نمی‌سازد.'],
              ['no unimpressive', 'پیش از صفت تنها not می‌آید، نه no.'],
            ],
            'سمفونی نخست او حتی با معیارهای سخت‌گیرانه‌ی وین هم کم از چشمگیر نیست.',
          ),
          g(
            'g4',
            'Promising zero emissions by next spring strikes me as ___ ambitious.',
            'a touch',
            [
              ['a touch too much', 'a touch خودش قید درجه است و قبل از صفت به‌تنهایی می‌آید.'],
              ['touch', 'در این اصطلاح حرف تعریف a اجباری است: a touch ambitious.'],
              ['touched', 'touched به معنی «تحت‌تأثیر قرارگرفته» است، نه «کمی».'],
            ],
            'قول انتشار صفر تا بهار آینده به نظرم کمی زیادی بلندپروازانه است.',
          ),
          g(
            'g5',
            'It was ___ that the keynote speaker caught the wrong train.',
            'rather unfortunate',
            [
              ['rather unfortunately', 'بعد از فعل be صفت لازم است، نه قید.'],
              ['unfortunate rather', 'قید درجه rather همیشه پیش از صفت می‌آید.'],
              ['no unfortunate', 'پیش از صفت تنها no نمی‌آید.'],
            ],
            'بسیار بدشانسی بود که سخنران اصلی سوار قطار اشتباه شد.',
          ),
          g(
            'g6',
            'The proposal is ___, though its core thesis remains persuasive.',
            'not without its flaws',
            [
              [
                'not with its flaws',
                'نفیِ ضد با without ساخته می‌شود: not without its flaws (بی‌نقص نیست).',
              ],
              ['hardly without flaws', 'تعبیر معیار و اصطلاحی not without its flaws است.'],
              ['no without its flaws', 'پیش از حرف اضافه without از not استفاده می‌شود، نه no.'],
            ],
            'پیشنهاد بی‌ایراد نیست، هرچند تز اصلی‌اش همچنان قانع‌کننده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت جمله‌های رسمی و سنجیده',
        'واژه‌ها را به ترتیب درست بچین.',
        ['grammar', 'en-c21-register-shift'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'این سازوکاری است که از طریق آن اختلاف‌ها در سکوت حل می‌شوند.',
            ['This', 'is', 'a', 'mechanism', 'whereby', 'disputes', 'are', 'settled', 'quietly.'],
            { extra: ['thereafter'] },
          ),
          sent('s2', 'خاطراتی که تاکنون منتشر نشده‌اند این ماجرا را روشن می‌کنند.', [
            'Hitherto',
            'unpublished',
            'diaries',
            'illuminate',
            'this',
            'episode.',
          ]),
          sent('s3', 'توافق لغو شد و پس از آن دو طرف جداگانه عمل کردند.', [
            'The',
            'pact',
            'expired,',
            'and',
            'thereafter',
            'both',
            'sides',
            'acted',
            'alone.',
          ]),
          sent(
            's4',
            'تحویل پل پیش از موعد اصلاً کار کوچکی نبود.',
            [
              'Delivering',
              'the',
              'bridge',
              'ahead',
              'of',
              'schedule',
              'was',
              'no',
              'small',
              'feat.',
            ],
            { extra: ['not'] },
          ),
          sent('s5', 'این زمان‌بندی به نظرم کمی زیادی بلندپروازانه است.', [
            'This',
            'timetable',
            'strikes',
            'me',
            'as',
            'a',
            'touch',
            'ambitious.',
          ]),
          sent('s6', 'از دست دادن گذرنامه در فرودگاه اصلاً ایدئال نیست.', [
            'Losing',
            'your',
            'passport',
            'at',
            'the',
            'airport',
            'is',
            'hardly',
            'ideal.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز لحن و کم‌گویی', 'درست یا غلط؟', ['grammar', 'en-c21-understatement'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'عبارت «not unimpressive» در نثر سنجیده یعنی «بسیار چشمگیر».', true),
          tf(
            'b2',
            'عبارت «hardly ideal» یعنی «تقریباً ایدئال و خیلی خوب».',
            false,
            'hardly ideal یک کم‌گویی است و در عمل یعنی «اصلاً مناسب نیست / بسیار بد است».',
          ),
          tf(
            'b3',
            'در سه‌گانه‌ی ask / question / interrogate، واژه‌ی interrogate رسمی‌ترین است.',
            true,
          ),
          tf(
            'b4',
            'قید «hitherto» برای اشاره به زمان آینده به کار می‌رود.',
            false,
            'hitherto یعنی «تاکنون / تا پیش از این» و به گذشته تا لحظه‌ی حال اشاره دارد.',
          ),
          tf('b5', 'بعد از «whereby» یک جمله‌واره‌ی کامل با فاعل و فعل می‌آید.', true),
          tf(
            'b6',
            'جمله‌ی «Finishing on time was not small feat.» از نظر دستوری درست است.',
            false,
            'شکل درست با no است: was no small feat.',
          ),
          tf(
            'b7',
            'عبارت «a touch ambitious» نقدی مودبانه از یک برنامه‌ی بیش‌ازحد بلندپروازانه است.',
            true,
          ),
          tf(
            'b8',
            'در یک ایمیل خودمانی به دوست، «terminate our chat» طبیعی‌تر از «end our chat» است.',
            false,
            'terminate رسمی و حقوقی است؛ در گفت‌وگوی دوستانه غیرطبیعی به نظر می‌رسد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست هیئت تحریریه',
        'با لحن سنجیده و کم‌گوییِ حرفه‌ای درباره‌ی پیش‌نویس یک قرارداد گفت‌وگو کن.',
        ['communication', 'c21-language-style'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'editorial-review',
            title: 'بازبینی پیش‌نویس رسمی',
            emoji: '🖋️',
            setting:
              'در جلسه‌ی هیئت تحریریه با سردبیر ارشد درباره‌ی متن توافق‌نامه و جدول زمانی حرف می‌زنی.',
            turns: [
              say(
                'Claire',
                'The legal team replaced "end the partnership" with "terminate the agreement". Too stiff?',
                'تیم حقوقی «end the partnership» را به «terminate the agreement» عوض کرده. زیادی خشک نیست؟',
              ),
              you(
                'Not at all. For a binding contract, we need a clause whereby obligations cease cleanly.',
                [
                  'Not at all. For a binding contract, we need a clause whereby ceasing obligations.',
                  'بعد از whereby یک بند کامل با فاعل و فعل لازم است، نه اسم مصدر.',
                ],
                [
                  'Not at all. For a binding contract, we need a clause hitherto obligations cease.',
                  'hitherto به معنی «تاکنون» است، نه «که از طریق آن».',
                ],
              ),
              say(
                'Claire',
                'And what do you make of their proposal to translate all twelve volumes in six weeks?',
                'و نظرت درباره‌ی پیشنهادشان برای ترجمه‌ی هر دوازده جلد در شش هفته چیست؟',
              ),
              you(
                'Well, that schedule strikes me as a touch ambitious, to put it mildly.',
                [
                  'Well, that schedule strikes me as touch ambitious, to put it mildly.',
                  'در اصطلاح a touch ambitious حرف تعریف a حذف نمی‌شود.',
                ],
                [
                  'Well, that schedule strikes me as hardly not ambitious.',
                  'hardly خودش منفی است و با not کنار هم نمی‌آید.',
                ],
              ),
              say(
                'Claire',
                'Still, the sample chapter they delivered overnight was surprisingly polished.',
                'با این حال، فصل نمونه‌ای که یک‌شبه تحویل دادند به‌طرز غافلگیرکننده‌ای تمیز بود.',
              ),
              you(
                'Agreed — maintaining that standard under such pressure is no small feat.',
                [
                  'Agreed — maintaining that standard under such pressure is not small feat.',
                  'در این عبارت ثابت باید no small feat گفت، نه not small feat.',
                ],
                [
                  'Agreed — maintaining that standard under such pressure is hardly ideal.',
                  'hardly ideal لحن منفی و انتقادی دارد و با تحسین جمله نمی‌خواند.',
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
        'چالش: سطوح زبان و لحن',
        'همه‌ی واژگان و نکته‌های این درس را بسنج.',
        ['vocabulary', 'c21-language-style'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'hitherto', 'تاکنون، پیش از این', [
            'پس از آن',
            'که به موجب آن',
            'به‌طور محاوره‌ای',
          ]),
          qs('c2', 'trepidation', 'هراس و دلشوره', ['دستاورد بزرگ', 'زبان بومی', 'دوران تاریخی']),
          q('c3', 'They introduced a policy ___ employees may swap shifts online.', 'whereby', [
            'hitherto',
            'thereafter',
            'whereas',
          ]),
          q('c4', 'Winning three consecutive fellowships is ___ feat.', 'no small', [
            'not small',
            'no tiny',
            'hardly small',
          ]),
          qs('c5', 'scathing', 'گزنده و بسیار تند', ['سنجیده و متعادل', 'باظرافت', 'بی‌لبخند']),
          q('c6', 'A server outage during peak sales is ___ ideal.', 'hardly', [
            'hardly not',
            'no',
            'whereby',
          ]),
          qs('c7', 'vernacular', 'زبان بومی و گفتاری', ['نفیِ ضد', 'کم‌گویی', 'عصر تاریخی']),
          q('c8', 'The licence expired in June, and ___ all imports halted.', 'thereafter', [
            'hitherto',
            'whereby',
            'beforehand',
          ]),
        ],
      },
    ),
  ],
};
