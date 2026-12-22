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

const U = 'en-c2-2-literature';

const narrativeList = vocabList(U, 'سبک و روایت ادبی', [
  ['prose', 'نثر ادبی', '📖'],
  ['cadence', 'آهنگ و افت‌وخیز کلام', '🎵'],
  ['eloquence', 'فصاحت، شیوایی سخن', '🪶'],
  ['subtext', 'لایه‌ی پنهان معنا', '🔍'],
  ['denouement', 'گره‌گشایی پایان داستان', '🎭'],
  ['soliloquy', 'تک‌گویی درونی روی صحنه', '🗣️'],
  ['motif', 'بن‌مایه‌ی تکرارشونده', '🔁'],
  ['allegory', 'تمثیل رمزی', '🗝️'],
  ['verisimilitude', 'واقع‌نمایی در داستان', '🪞'],
  ['foreshadowing', 'پیش‌آگاهی‌دهی در روایت', '🌒'],
  ['unreliable narrator', 'راوی غیرقابل‌اعتماد', '🕵️'],
  ['epilogue', 'موخره، بخش پایانی کتاب', '📜'],
]);

const figuresList = vocabList(U, 'آرایه‌های ادبی و بلاغت', [
  ['metonymy', 'مجاز مرسل', '👑'],
  ['synecdoche', 'مجاز جزء به کل', '⛵'],
  ['oxymoron', 'متناقض‌نما، پارادوکس واژگانی', '⚖️'],
  ['euphemism', 'حسن‌تعبیر، بیان نرم‌تر', '🕊️'],
  ['hyperbole', 'اغراق آگاهانه', '🌋'],
  ['personification', 'جان‌بخشی به بی‌جان', '🌬️'],
  ['zeugma', 'استخدام، یک فعل با دو مفعول ناهمسان', '🔗'],
  ['ellipsis', 'حذف قرینه‌ای در جمله', '✂️'],
  ['understatement', 'کم‌نمایی عمدی', '🧊'],
  ['juxtaposition', 'هم‌نشینی دو چیز متضاد', '🌗'],
  ['ironic detachment', 'فاصله‌گذاری طعنه‌آمیز', '🧐'],
  ['archaic', 'کهن، مربوط به زبان قدیم', '🏛️'],
]);

const all = [...narrativeList, ...figuresList];

export const literature: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 1,
    title: 'Literary Style',
    subtitle: 'نثر ادبی، گفتار غیرمستقیم آزاد، وارونگی شاعرانه، ایجاز و آرایه‌های بلاغی',
    emoji: '🪶',
    goals: [
      'عناصر روایت و اصطلاح‌های نقد ادبی را دقیق به کار ببرم',
      'گفتار غیرمستقیم آزاد و وارونگی شاعرانه را تشخیص بدهم و بسازم',
      'زنجیره‌ی وجه وصفی، zeugma و حذف ادبی را در نثر تحلیل کنم',
      'مجاز مرسل، مجاز جزء به کل، پارادوکس واژگانی و حسن‌تعبیر را از هم جدا کنم',
    ],
    grammar: [
      'free indirect discourse, poetic inversion, participle chaining & zeugma',
      'metonymy, synecdoche, oxymoron, euphemism, hyperbole & personification',
    ],
    vocabFields: ['سبک و روایت ادبی', 'آرایه‌های ادبی و بلاغت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-literature', {
      a: {
        title: 'سبک و روایت ادبی',
        description: 'واژگان کلیدی برای تحلیل رمان، شعر و نثر.',
        words: narrativeList,
      },
      b: {
        title: 'آرایه‌های ادبی و بلاغت',
        description: 'نام دقیق آرایه‌ها و شگردهای زبانی.',
        words: figuresList,
      },
      listen: [
        'cadence',
        'eloquence',
        'denouement',
        'soliloquy',
        'allegory',
        'metonymy',
        'oxymoron',
        'euphemism',
      ],
      spell: [
        ['unscramble', 'cadence', 'آهنگ و افت‌وخیز کلام', '🎵'],
        ['unscramble', 'allegory', 'تمثیل رمزی', '🗝️'],
        ['type', 'metonymy', 'مجاز مرسل', '👑'],
        ['type', 'oxymoron', 'متناقض‌نما، پارادوکس واژگانی', '⚖️'],
        ['type', 'euphemism', 'حسن‌تعبیر، بیان نرم‌تر', '🕊️'],
        ['type', 'hyperbole', 'اغراق آگاهانه', '🌋'],
      ],
    }),

    activity(
      U,
      'sort-figures',
      'sortit',
      meta(
        'کدام آرایه‌ی ادبی؟',
        'هر جمله را در دسته‌ی آرایه‌ی درست بگذار.',
        ['grammar', 'en-c22-figurative-devices'],
        1,
        3,
      ),
      {
        instruction: 'این جمله نمونه‌ای از کدام آرایه‌ی ادبی است؟',
        buckets: [
          { id: 'metonymy', label: 'مجاز (Metonymy / Synecdoche)', emoji: '👑' },
          { id: 'oxymoron', label: 'متناقض‌نما (Oxymoron)', emoji: '⚖️' },
          { id: 'personification', label: 'جان‌بخشی (Personification)', emoji: '🌬️' },
        ],
        items: cards('c', [
          [
            'The Crown declined to intervene in the dispute.',
            'metonymy',
            'نهاد سلطنت از مداخله در اختلاف خودداری کرد.',
          ],
          [
            'All hands on deck before the gale strikes!',
            'metonymy',
            'همه‌ی ملوانان روی عرشه پیش از طوفان!',
          ],
          [
            'A deafening silence settled over the hall.',
            'oxymoron',
            'سکوتی کرکننده بر تالار حاکم شد.',
          ],
          [
            'The ancient bridge groaned under the winter flood.',
            'personification',
            'پل کهن زیر سیلاب زمستانی ناله سر داد.',
          ],
          [
            'The press waited outside the ministry until midnight.',
            'metonymy',
            'رسانه‌ها تا نیمه‌شب بیرون وزارتخانه منتظر ماندند.',
          ],
          [
            'Their divorce remained an open secret for months.',
            'oxymoron',
            'جدایی آن‌ها ماه‌ها رازی آشکار باقی ماند.',
          ],
          [
            'Autumn crept silently into the abandoned orchard.',
            'personification',
            'پاییز خاموش به باغ متروک خزید.',
          ],
          [
            'She proudly showed off her brand-new set of wheels.',
            'metonymy',
            'با غرور ماشین تازه‌اش را نشان داد.',
          ],
          [
            'He offered a bitter-sweet farewell to his hometown.',
            'oxymoron',
            'وداعی تلخ‌وشیرین با زادگاهش داشت.',
          ],
          [
            'The evening mist swallowed the harbour lanterns.',
            'personification',
            'مه شامگاهی فانوس‌های بندر را بلعید.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-syntax',
      'gapfill',
      meta(
        'نحو ادبی و وارونگی',
        'ساختار ادبی درست را برای تکمیل جمله انتخاب کن.',
        ['grammar', 'en-c22-literary-syntax'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Across the snow-covered valley ___ the sound of a distant bell.',
            'echoed',
            [
              [
                'did echo',
                'در وارونگی مکانی شاعرانه با فعل لازم، خود فعل پیش از فاعل اسمی می‌آید، نه did.',
              ],
              ['echoing', 'جمله به فعل اصلی صرف‌شده نیاز دارد، نه وجه وصفی.'],
              ['was echoed', 'echo اینجا فعل لازم است و مجهول نمی‌شود.'],
            ],
            'در سراسر دره‌ی برف‌پوش، صدای زنگ دوردستی طنین انداخت.',
          ),
          g(
            'g2',
            'Down ___ onto the flagstones, shattering into a dozen shards.',
            'it fell',
            [
              ['fell it', 'وقتی فاعل ضمیر باشد (it)، در وارونگی مکانی فعل پیش از ضمیر نمی‌آید.'],
              ['did it fall', 'بعد از قید جهت Down بدون قید منفی از did استفاده نمی‌کنیم.'],
              ['falling it', 'اینجا فعل کامل گذشته لازم است، نه وجه وصفی.'],
            ],
            'روی سنگ‌فرش فرو افتاد و به ده‌ها تکه خرد شد.',
          ),
          g(
            'g3',
            'Could she really leave before sunrise? Surely nobody ___ miss her.',
            'would',
            [
              ['will', 'در گفتار غیرمستقیم آزادِ روایت گذشته، زمان آینده به would عقب می‌رود.'],
              ['shall', 'در گفتار غیرمستقیم آزادِ سوم‌شخص گذشته، would به کار می‌رود.'],
              ['has', 'بعد از has فعل ساده (miss) نمی‌آید.'],
            ],
            'واقعاً می‌توانست پیش از طلوع برود؟ لابد کسی دلش برایش تنگ نمی‌شد.',
          ),
          g(
            'g4',
            '___ the letter, folding it neatly, and slipping it into her coat, she walked out.',
            'Reading',
            [
              [
                'Read',
                'برای هم‌ترازی با folding و slipping در زنجیره‌ی وجه وصفی، Reading لازم است.',
              ],
              ['Having been read', 'مجهول به فاعل she نمی‌خورد؛ او خود نامه را خوانده است.'],
              ['To read', 'مصدر با زنجیره‌ی وجه وصفی هم‌تراز نمی‌شود.'],
            ],
            'در حالی که نامه را می‌خواند، مرتب تا می‌کرد و در کتش می‌گذاشت، بیرون رفت.',
          ),
          g(
            'g5',
            'In a single afternoon, he lost both his passport and ___.',
            'his composure',
            [
              ['he panicked', 'در آرایه‌ی zeugma هر دو مفعول باید گروه اسمی هم‌نقش باشند.'],
              ['composurely', 'چنین قیدی وجود ندارد و lost به مفعول اسمی نیاز دارد.'],
              ['to stay calm', 'در zeugma دو مفعول اسمی (عینی و انتزاعی) کنار هم می‌آیند.'],
            ],
            'در یک بعدازظهر هم گذرنامه‌اش را از دست داد و هم خونسردی‌اش را.',
          ),
          g(
            'g6',
            'Some readers sought escapism; others, ___ truth.',
            'unflinching',
            [
              ['they sought', 'در حذف ادبی (ellipsis) فعل و فاعل تکراری حذف می‌شوند.'],
              [
                'seeking',
                'اینجا گروه اسمی مفعولی جایگزین می‌شود و seeking ساختار حذف را بر هم می‌زند.',
              ],
              ['to seek', 'بعد از ویرگول حذفی، مستقیم مفعول اسمی می‌آید.'],
            ],
            'برخی خوانندگان در پی گریز بودند؛ دیگران در پی حقیقتی بی‌پرده.',
          ),
          g(
            'g7',
            'High above the cliffs ___ a solitary falcon.',
            'circled',
            [
              ['did circle', 'در وارونگی مکانی، فعل کامل بدون did جلوی فاعل اسمی می‌آید.'],
              ['circling', 'جمله به فعل صرف‌شده نیاز دارد.'],
              ['was circling it', 'فاعل a solitary falcon در ادامه آمده و ضمیر اضافه نادرست است.'],
            ],
            'بلند بر فراز صخره‌ها شاهینی تنها چرخ می‌زد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-figures',
      'gapfill',
      meta(
        'آرایه‌ها در بافت جمله',
        'واژه یا آرایه‌ی درست را در متن ادبی انتخاب کن.',
        ['grammar', 'en-c22-figurative-devices'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Calling the monarch “the Crown” is a textbook example of ___.',
            'metonymy',
            [
              [
                'synecdoche',
                'تاج بخشی از بدن پادشاه نیست بلکه نماد مرتبط با سلطنت است؛ پس metonymy است.',
              ],
              ['oxymoron', 'oxymoron کنار هم گذاشتن دو مفهوم متضاد است.'],
              ['hyperbole', 'hyperbole اغراق عمدی است، نه جایگزینی نمادین.'],
            ],
            'نامیدن پادشاه با عنوان «تاج» نمونه‌ای کلاسیک از مجاز مرسل است.',
          ),
          g(
            'g2',
            'Saying “we hired three new minds” to mean three researchers uses ___.',
            'synecdoche',
            [
              ['euphemism', 'euphemism بیان نرم‌تر برای موضوعی ناخوشایند است.'],
              ['oxymoron', 'اینجا دو مفهوم متضاد کنار هم نیامده‌اند.'],
              ['hyperbole', 'این عبارت اغراق نیست، بلکه ذکر جزء (ذهن) به‌جای کل (پژوهشگر) است.'],
            ],
            'گفتن «سه ذهن تازه استخدام کردیم» به‌جای سه پژوهشگر، مجاز جزء به کل است.',
          ),
          g(
            'g3',
            'The phrase “cruel kindness” pairs opposing ideas to create an ___.',
            'oxymoron',
            [
              ['understatement', 'کم‌نمایی شدت چیزی را کمتر نشان می‌دهد، نه تضاد دو واژه را.'],
              ['allegory', 'allegory داستان تمثیلی بلند است.'],
              ['euphemism', 'این ترکیب برای نرم کردن واقعیت تلخ نیست، بلکه تضاد بلاغی است.'],
            ],
            'عبارت «مهربانی بی‌رحمانه» دو مفهوم متضاد را برای ساخت متناقض‌نما کنار هم می‌گذارد.',
          ),
          g(
            'g4',
            'Describing mass layoffs as “workforce right-sizing” is a corporate ___.',
            'euphemism',
            [
              ['hyperbole', 'این عبارت واقعیت را کوچک و نرم جلوه می‌دهد، نه بزرگ‌نمایی.'],
              ['personification', 'هیچ ویژگی انسانی به شیء بی‌جان نسبت داده نشده است.'],
              ['synecdoche', 'اینجا جزء به‌جای کل به کار نرفته است.'],
            ],
            'نامیدن اخراج گسترده به «متناسب‌سازی نیرو» نوعی حسن‌تعبیر شرکتی است.',
          ),
          g(
            'g5',
            'Saying “this suitcase weighs a ton” relies on ___.',
            'hyperbole',
            [
              ['understatement', 'برعکس کم‌نمایی، اینجا وزن به عمد بسیار بزرگ‌نمایی شده است.'],
              ['metonymy', 'هیچ جایگزینی نمادینی در کار نیست.'],
              ['zeugma', 'فعل weighs دو مفعول ناهمسان ندارد.'],
            ],
            'گفتن «این چمدان یک تن وزن دارد» متکی بر اغراق است.',
          ),
          g(
            'g6',
            'Writing “the city slept beneath a silver fog” is an instance of ___.',
            'personification',
            [
              ['oxymoron', 'در این جمله دو مفهوم متضاد کنار هم نیامده‌اند.'],
              ['euphemism', 'خوابیدن شهر تعبیر نرم برای واقعیتی تلخ نیست.'],
              ['metonymy', 'نسبت دادن «خوابیدن» به شهر جان‌بخشی است، نه مجاز مرسل.'],
            ],
            'نوشتن «شهر زیر مه نقره‌ای به خواب رفت» نمونه‌ای از جان‌بخشی است.',
          ),
          g(
            'g7',
            'Calling a catastrophic flood “a bit of damp weather” is dry British ___.',
            'understatement',
            [
              ['hyperbole', 'hyperbole شدت را بزرگ می‌کند؛ اینجا عمداً کوچک‌نمایی شده است.'],
              ['personification', 'ویژگی انسانی به سیل نسبت داده نشده است.'],
              ['synecdoche', 'رابطه‌ی جزء و کل در کار نیست.'],
            ],
            'نامیدن سیلی ویرانگر به «کمی هوای نمناک» کم‌نمایی طعنه‌آمیز بریتانیایی است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت جمله‌های ادبی',
        'واژه‌ها را با ریتم و نحو ادبی درست بچین.',
        ['grammar', 'en-c22-literary-syntax'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'در سراسر میدان خاموش، صدای قدم‌های شب‌گرد طنین انداخت.',
            ['Across', 'the', 'silent', 'square', 'echoed', 'the', 'watchman’s', 'footsteps.'],
            { extra: ['did'] },
          ),
          sent('s2', 'با خاموش کردن چراغ و بستن کرکره‌ها، از آن اتاق دل کند.', [
            'Extinguishing',
            'the',
            'lamp',
            'and',
            'latching',
            'the',
            'shutters,',
            'she',
            'left',
            'the',
            'room.',
          ]),
          sent('s3', 'او در همان بعدازظهر هم کلیدهایش را گم کرد و هم صبرش را.', [
            'He',
            'lost',
            'his',
            'keys',
            'and',
            'his',
            'patience',
            'that',
            'very',
            'afternoon.',
          ]),
          sent('s4', 'برخی در پی شهرت بودند؛ برخی دیگر تنها در پی آرامش.', [
            'Some',
            'pursued',
            'renown;',
            'others,',
            'merely',
            'solitude.',
          ]),
          sent(
            's5',
            'آیا واقعاً می‌توانست پیش از سپیده‌دم حقیقت را فاش کند؟',
            ['Could', 'she', 'really', 'reveal', 'the', 'truth', 'before', 'daybreak?'],
            { extra: ['can'] },
          ),
          sent('s6', 'برف آرام بر بام‌های خاموش شهر فرو ریخت.', [
            'Softly',
            'fell',
            'the',
            'snow',
            'upon',
            'the',
            'sleeping',
            'rooftops.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سبک ادبی', 'درست یا غلط؟', ['grammar', 'en-c22-literary-syntax'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'در گفتار غیرمستقیم آزاد، افکار شخصیت بدون «he thought» و با حفظ زمان روایت نقل می‌شود.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «Down fell it onto the floor.» از نظر نحو ادبی درست است.',
            false,
            'وقتی فاعل ضمیر باشد وارونگی انجام نمی‌شود: Down it fell.',
          ),
          tf('b3', 'عبارت «She broke his vase and his trust.» نمونه‌ای از zeugma است.', true),
          tf(
            'b4',
            'عبارت «The White House issued a statement.» نمونه‌ای از synecdoche است.',
            false,
            'این مجاز مرسل (metonymy) است، نه جزء به کل (synecdoche).',
          ),
          tf('b5', 'عبارت «deafening silence» یک oxymoron است.', true),
          tf('b6', 'در زنجیره‌ی وجه وصفی، همه‌ی وجه وصفی‌ها باید به فاعل بند اصلی برگردند.', true),
          tf(
            'b7',
            'euphemism یعنی بزرگ‌نمایی عمدی برای ایجاد تأثیر طنزآمیز.',
            false,
            'بزرگ‌نمایی hyperbole است؛ euphemism بیان نرم‌تر برای موضوع ناخوشایند است.',
          ),
          tf(
            'b8',
            'جمله‌ی «Some chose fame; others, peace.» از حذف ادبی (ellipsis) استفاده می‌کند.',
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
        'در نشست نقد رمان',
        'درباره‌ی سبک و آرایه‌های یک رمان معاصر گفت‌وگو کن.',
        ['communication', 'c22-literature'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'book-club',
            title: 'نشست نقد ادبی',
            emoji: '📚',
            setting: 'در کارگاه داستان‌نویسی درباره‌ی فصل اول یک رمان تازه با استاد بحث می‌کنی.',
            turns: [
              say(
                'Dr Evans',
                'Notice how the narrator slips into Clara’s thoughts without a single “she wondered”. What effect does that create?',
                'دقت کن چطور راوی بدون حتی یک «او با خود اندیشید» وارد ذهن کلارا می‌شود. این چه اثری می‌گذارد؟',
              ),
              you(
                'That free indirect discourse pulls us inside her anxiety while keeping ironic detachment.',
                [
                  'That euphemism hides her anxiety by using polite words.',
                  'این شگرد حسن‌تعبیر نیست؛ بازتاب مستقیم ذهن در سوم‌شخص گفتار غیرمستقیم آزاد است.',
                ],
                [
                  'That hyperbole exaggerates every detail of her house.',
                  'اینجا اغراق در کار نیست؛ بحث بر سر زاویه‌دید و گفتار غیرمستقیم آزاد است.',
                ],
              ),
              say(
                'Dr Evans',
                'Precisely. And look at the opening line: “Beyond the iron gates waited the winter orchard.” Why invert the syntax?',
                'دقیقاً. و به سطر آغازین نگاه کن: «آن‌سوی دروازه‌های آهنی باغ زمستانی در انتظار بود.» چرا نحو را وارونه کرده؟',
              ),
              you(
                'Fronting the setting slows the cadence and makes the orchard feel almost alive.',
                [
                  'Fronting the setting turns the sentence into a legal contract.',
                  'وارونگی مکانی در داستان ریتم و فضاسازی می‌سازد، نه لحن حقوقی.',
                ],
                [
                  'Because English forbids placing the subject before the verb in novels.',
                  'ترتیب عادی کاملاً مجاز است؛ وارونگی انتخابی سبکی برای آهنگ و تأکید است.',
                ],
              ),
              say(
                'Dr Evans',
                'And what did you make of the line “He pocketed the coins and his pride”?',
                'و نظرت درباره‌ی سطر «سکه‌ها و غرورش را در جیب گذاشت» چیست؟',
              ),
              you(
                'It is a crisp zeugma—pairing a physical object with an abstract loss in one verb.',
                [
                  'It is a clumsy oxymoron because coins and pride are direct opposites.',
                  'سکه و غرور متضاد نیستند؛ پیوند یک فعل با دو مفعول عینی و انتزاعی zeugma است.',
                ],
                [
                  'It is pure verisimilitude because people literally put pride in their pockets.',
                  'غرور شیء فیزیکی نیست؛ زیبایی سطر دقیقاً در آرایه‌ی zeugma است.',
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
        'چالش: سبک ادبی',
        'همه‌ی آموخته‌های واحد اول را بسنج.',
        ['vocabulary', 'c22-literature'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'verisimilitude', 'واقع‌نمایی در داستان', [
            'گره‌گشایی پایان داستان',
            'تک‌گویی درونی روی صحنه',
            'پیش‌آگاهی‌دهی در روایت',
          ]),
          qs('c2', 'denouement', 'گره‌گشایی پایان داستان', [
            'بن‌مایه‌ی تکرارشونده',
            'تمثیل رمزی',
            'موخره، بخش پایانی کتاب',
          ]),
          q(
            'c3',
            'Which sentence correctly uses poetic locative inversion?',
            'Into the clearing stepped a silver stag.',
            [
              'Into the clearing stepped it.',
              'Into the clearing did step a silver stag.',
              'Into the clearing stepping a silver stag.',
            ],
          ),
          q('c4', '“The Crown has announced new honours.” Which device is used?', 'metonymy', [
            'oxymoron',
            'hyperbole',
            'personification',
          ]),
          q('c5', '“She stole his watch and his peace of mind.” Which device is this?', 'zeugma', [
            'euphemism',
            'understatement',
            'allegory',
          ]),
          qs('c6', 'subtext', 'لایه‌ی پنهان معنا', [
            'نثر ادبی',
            'آهنگ و افت‌وخیز کلام',
            'فصاحت، شیوایی سخن',
          ]),
          q('c7', '“All hands on deck!” illustrates which figure of speech?', 'synecdoche', [
            'oxymoron',
            'hyperbole',
            'euphemism',
          ]),
          q('c8', 'Which phrase is an oxymoron?', 'a living death', [
            'the White House',
            'a million apologies',
            'the howling gale',
          ]),
        ],
      },
    ),
  ],
};
