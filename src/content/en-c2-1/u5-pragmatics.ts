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

const U = 'en-c2-1-pragmatics';

const ironyList = vocabList(U, 'کنایه و معنای ضمنی در محیط کار', [
  ['implicature', 'معنای ضمنی و استنباطی', '💭'],
  ['subtext', 'لایه‌ی پنهان پیام', '🔍'],
  ['sardonic', 'تلخ و طعنه‌آمیز', '😏'],
  ['wry', 'طنزآلود و کنایه‌دار', '🤨'],
  ['facetious', 'شوخ‌طبعانه‌ی نابجا', '🃏'],
  ['tell me about it', 'دقیقاً، خودم هم کشیده‌ام!', '😩'],
  ['as if', 'اصلاً محال است، عمراً!', '🙄'],
  ['not that I’m complaining', 'نه اینکه گله کنم (کنایه‌ای)', '🙃'],
  ['you don’t say', 'جدی؟ (با طعنه به چیز بدیهی)', '😮'],
  ['read between the lines', 'معنای پنهان را فهمیدن', '📖'],
  ['backhanded', 'طعنه‌دار در قالب تعریف', '🎭'],
  ['passive-aggressive', 'پرخاشگریِ پنهان و غیرمستقیم', '🧊'],
]);

const distancingList = vocabList(U, 'فاصله‌گذاری و بیان تقریبی', [
  ['so to speak', 'به‌اصطلاح، اگر بشود گفت', '🗣️'],
  ['as it were', 'به‌عبارتی، به‌اصطلاح', '🌫️'],
  ['in a manner of speaking', 'از یک جهت، به‌نوعی', '↔️'],
  ['loosely speaking', 'به‌طور کلی و غیردقیق', '📏'],
  ['or words to that effect', 'یا عبارتی به همین مضمون', '📝'],
  ['supposedly', 'به‌ظاهر، به ادعای دیگران', '❓'],
  ['ostensibly', 'در ظاهر، به‌ظاهر', '🪟'],
  ['purportedly', 'بنابر ادعا', '📣'],
  ['nominal', 'اسمی و صوری', '🏷️'],
  ['euphemism', 'حسن‌تعبیر، ملایم‌گویی', '🪶'],
  ['ambiguous', 'دوصهلو و مبهم', '🔀'],
  ['evasive', 'طفره‌آمیز و گریزپا', '🏃'],
]);

const all = [...ironyList, ...distancingList];

export const pragmatics: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 5,
    title: 'Between the Lines',
    subtitle: 'کنایه‌ی خشک، معنای ضمنی (Implicature) و نشانه‌های فاصله‌گذاری در محیط کار',
    emoji: '😏',
    goals: [
      'معنای واقعی تعبیرهای کنایه‌ای مثل As if… و Tell me about it را در بافت تشخیص دهم',
      'از Don’t tell me… و Not that I’m complaining با لحن طبیعی استفاده کنم',
      'با so to speak، as it were و or words to that effect از دقت لفظی فاصله بگیرم',
      'میان supposedly و ostensibly برای فاصله‌گذاری از ادعاها تمایز بگذارم',
    ],
    grammar: ['pragmatic implicature & dry irony', 'vague & distancing markers'],
    vocabFields: ['کنایه و معنای ضمنی در محیط کار', 'فاصله‌گذاری و بیان تقریبی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-working-world', {
      a: {
        title: 'کنایه و معنای ضمنی در محیط کار',
        description: 'واژگان و عبارت‌های خوانش میان سطرها.',
        words: ironyList,
      },
      b: {
        title: 'فاصله‌گذاری و بیان تقریبی',
        description: 'ابزارهای ملایم‌گویی، نقل به مضمون و فاصله گرفتن از ادعا.',
        words: distancingList,
      },
      listen: [
        'implicature',
        'subtext',
        'sardonic',
        'wry',
        'ostensibly',
        'supposedly',
        'as it were',
        'so to speak',
      ],
      spell: [
        ['unscramble', 'subtext', 'لایه‌ی پنهان پیام', '🔍'],
        ['unscramble', 'evasive', 'طفره‌آمیز و گریزپا', '🏃'],
        ['type', 'sardonic', 'تلخ و طعنه‌آمیز', '😏'],
        ['type', 'ostensibly', 'در ظاهر، به‌ظاهر', '🪟'],
        ['type', 'euphemism', 'حسن‌تعبیر، ملایم‌گویی', '🪶'],
        ['type', 'supposedly', 'به‌ظاهر، به ادعای دیگران', '❓'],
      ],
    }),

    activity(
      U,
      'sort-pragmatics',
      'sortit',
      meta(
        'کنایه یا فاصله‌گذاری؟',
        'تشخیص بده هر عبارت کنایه می‌سازد یا از دقت لفظی فاصله می‌گیرد.',
        ['grammar', 'en-c21-irony-implicature'],
        1,
        3,
      ),
      {
        instruction: 'نقش کاربردیِ این جمله چیست؟',
        buckets: [
          { id: 'irony', label: 'کنایه و طعنه', emoji: '😏' },
          { id: 'distancing', label: 'فاصله‌گذاری و بیان تقریبی', emoji: '🌫️' },
        ],
        items: cards('c', [
          [
            'As if management will shorten the weekly status call!',
            'irony',
            'انگار مدیران قرار است جلسه‌ی هفتگی را کوتاه کنند!',
          ],
          [
            'He was asked to step aside, or words to that effect.',
            'distancing',
            'از او خواسته شد کنار برود، یا چیزی به این مضمون.',
          ],
          [
            'Don’t tell me the shared spreadsheet crashed again.',
            'irony',
            'نگو که صفحه‌گسترده‌ی مشترک دوباره از کار افتاد.',
          ],
          [
            'She is, as it were, the compass of our product team.',
            'distancing',
            'او به‌اصطلاح قطب‌نمای تیم محصول ماست.',
          ],
          [
            'Four back-to-back calls before lunch — tell me about it!',
            'irony',
            'چهار جلسه‌ی پشت‌سرهم پیش از ناهار — نگو که خودم می‌دانم!',
          ],
          [
            'The software was supposedly audited before rollout.',
            'distancing',
            'نرم‌افزار به‌ظاهر پیش از انتشار ممیزی شده بود.',
          ],
          [
            'Not that I’m complaining, but the office thermostat is freezing.',
            'irony',
            'نه اینکه گله کنم، ولی دمای دفتر یخ است.',
          ],
          [
            'Loosely speaking, the archive functions as our institutional memory.',
            'distancing',
            'به‌طور کلی، آرشیو نقش حافظه‌ی سازمانی ما را دارد.',
          ],
          [
            'Another urgent email at 11 p.m.? You don’t say!',
            'irony',
            'یک ایمیل فوری دیگر ساعت ۱۱ شب؟ واقعاً که!',
          ],
          [
            'After the restructuring, the old role vanished, so to speak.',
            'distancing',
            'پس از بازساختار، نقش قدیمی به‌اصطلاح محو شد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-irony',
      'gapfill',
      meta(
        'کنایه و معنای ضمنی در مکالمه',
        'عبارت کنایه‌ای دقیق را برای بافت انتخاب کن.',
        ['grammar', 'en-c21-irony-implicature'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ anyone on the board actually reads a ninety-page appendix!',
            'As if',
            [
              [
                'As though only',
                'برای بیان ناباوریِ کنایه‌آمیز در اول جمله عبارت کوتاه As if می‌آید.',
              ],
              ['If only', 'If only آرزو و حسرت را بیان می‌کند، نه کنایه‌ی تمسخرآمیز.'],
              ['Even if', 'Even if شرط امتیازی می‌سازد و جمله‌ی مستقلِ کنایی نمی‌سازد.'],
            ],
            'انگار کسی در هیئت‌مدیره اصلاً پیوست نودصفحه‌ای را می‌خواند!',
          ),
          g(
            'g2',
            '___ the client moved the deadline forward to tomorrow morning.',
            'Don’t tell me',
            [
              [
                'Don’t say me',
                'فعل say مفعول غیرمستقیم بدون to نمی‌گیرد؛ ساختار ثابت Don’t tell me است.',
              ],
              ['Never tell to me', 'بعد از tell حرف اضافه‌ی to نمی‌آید.'],
              ['Don’t speak me', 'speak برای این عبارت کاربرد ندارد.'],
            ],
            'نگو که مشتری ضرب‌الاجل را به فردا صبح جلو کشیده است.',
          ),
          g(
            'g3',
            '___, but sharing one conference room among forty people is getting old.',
            'Not that I’m complaining',
            [
              [
                'Not that I complain',
                'این عبارت ثابت همیشه با زمان حال استمراری می‌آید: Not that I’m complaining.',
              ],
              ['No that I’m complaining', 'شروع عبارت با Not است، نه No.'],
              ['Not as I’m complaining', 'حرف ربط ثابت این ساختار that است، نه as.'],
            ],
            'نه اینکه گله کنم، ولی شریک شدن یک اتاق جلسه میان چهل نفر دیگر خسته‌کننده شده است.',
          ),
          g(
            'g4',
            '“The expense portal takes forever to load.” — “___! I spent an hour on one receipt.”',
            'Tell me about it',
            [
              [
                'Explain it to me',
                'گوینده خودش دردسر را کشیده؛ پس واکنش همدلانه‌ی کنایه‌ای Tell me about it لازم است.',
              ],
              ['Tell to me about it', 'فعل tell بدون to می‌آید.'],
              ['Say me about it', 'فعل say در این اصطلاح به کار نمی‌رود.'],
            ],
            '«سامانه‌ی هزینه‌ها خیلی دیر باز می‌شود.» — «به من نگو که خودم می‌دانم! یک ساعت پای یک رسید بودم.»',
          ),
          g(
            'g5',
            'Her remark about my “unusual” approach felt like a ___ compliment.',
            'backhanded',
            [
              [
                'deadpan',
                'deadpan به حالت چهره و لحن جدی اشاره دارد، نه تعریفی که در دلش طعنه دارد.',
              ],
              ['evasive', 'evasive یعنی طفره‌آمیز و با compliment هم‌نشینی ثابت ندارد.'],
              ['nominal', 'nominal یعنی صوری و اسمی.'],
            ],
            'اشاره‌ی او به روش «غیرمعمول» من شبیه تعریفی طعنه‌آمیز بود.',
          ),
          g(
            'g6',
            'He offered a ___ smile when the merger was billed as a “fresh start”.',
            'wry',
            [
              ['purportedly', 'پیش از اسم smile صفت لازم است، نه قید.'],
              ['ostensibly', 'ostensibly قید است و صفت لبخند نمی‌شود.'],
              ['euphemism', 'euphemism اسم است، نه صفت.'],
            ],
            'وقتی ادغام را «آغازی تازه» نامیدند، لبخندی کنایه‌آمیز زد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-distancing',
      'gapfill',
      meta(
        'نشانه‌های فاصله‌گذاری و احتیاط',
        'تعبیر درست فاصله‌گذاری را در جای خالی بگذار.',
        ['grammar', 'en-c21-vague-distancing'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The consultant is, ___, the bridge between engineering and finance.',
            'as it were',
            [
              ['as it was', 'این عبارت ثابت همیشه با were می‌آید، نه was.'],
              ['as it is', 'as it is یعنی «همین‌طور که هست» و نشانه‌ی استعاره‌سازی نیست.'],
              ['as were it', 'ترتیب ثابت واژه‌ها as it were است.'],
            ],
            'مشاور به‌اصطلاح پل میان مهندسی و بخش مالی است.',
          ),
          g(
            'g2',
            'The memo warned that budgets would be “streamlined”, ___.',
            'or words to that effect',
            [
              ['or words to that affect', 'اسم «مضمون و اثر» با e نوشته می‌شود: effect.'],
              [
                'or word for that effect',
                'عبارت ثابت به شکل جمع و با to می‌آید: or words to that effect.',
              ],
              [
                'and words to this effect',
                'شکل معیار برای نقل غیرلفظی or words to that effect است.',
              ],
            ],
            'در یادداشت هشدار داده شد که بودجه‌ها «بهینه‌سازی» خواهند شد، یا عبارتی به همین مضمون.',
          ),
          g(
            'g3',
            'After ten years in sales, he was moved upstairs, ___.',
            'so to speak',
            [
              ['so to talk', 'اصطلاح ثابت so to speak است، نه talk.'],
              ['such to speak', 'قید ثابت اول این عبارت so است.'],
              ['so as speaking', 'ساختار معیار این نشانه so to speak است.'],
            ],
            'پس از ده سال کار در فروش، به‌اصطلاح به طبقه‌ی بالا منتقل شد.',
          ),
          g(
            'g4',
            'The new policy was ___ drafted to cut red tape, yet it added three forms.',
            'ostensibly',
            [
              ['ostensible', 'برای توصیف فعل drafted قید لازم است، نه صفت.'],
              [
                'loosely speaking',
                'loosely speaking برای تقریب مفهومی است، نه تقابل ظاهر و واقعیت.',
              ],
              ['tell me about it', 'این عبارت محاوره‌ای و واکنشی است، نه قید پیش از فعل.'],
            ],
            'سیاست جدید در ظاهر برای کاهش کاغذبازی تدوین شده بود، اما سه فرم تازه اضافه کرد.',
          ),
          g(
            'g5',
            '___, every team member owns a slice of the onboarding handbook.',
            'Loosely speaking',
            [
              ['Loosely spoken', 'در عبارت‌های قیدیِ گوینده همیشه صفت فاعلی speaking می‌آید.'],
              ['Loose speaking', 'پیش از speaking قید loosely لازم است.'],
              ['Speaking loosely to', 'حرف اضافه‌ی to اینجا اضافه و نادرست است.'],
            ],
            'به‌طور کلی، هر عضو تیم مسئول بخشی از دفترچه‌ی آشنایی تازه‌واردان است.',
          ),
          g(
            'g6',
            'We are still colleagues, ___, even though our divisions rarely overlap.',
            'in a manner of speaking',
            [
              ['in a manner to speak', 'عبارت ثابت همیشه با of speaking پایان می‌یابد.'],
              ['on a manner of speaking', 'حرف اضافه‌ی ثابت این تعبیر in است، نه on.'],
              ['in manner of speaking', 'حرف تعریف a در این عبارت ثابت حذف نمی‌شود.'],
            ],
            'به‌نوعی هنوز همکاریم، هرچند بخش‌هایمان به‌ندرت هم‌پوشانی دارند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت جمله‌های کنایه‌ای و فاصله‌گذار',
        'واژه‌ها را به ترتیب طبیعی مرتب کن.',
        ['grammar', 'en-c21-vague-distancing'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'او به‌اصطلاح معمارِ بازگشت شرکت است.',
            ['She', 'is,', 'as', 'it', 'were,', 'the', 'architect', 'of', 'the', 'turnaround.'],
            { extra: ['was'] },
          ),
          sent(
            's2',
            'به او گفتند کناره‌گیری کند، یا چیزی به این مضمون.',
            ['He', 'was', 'told', 'to', 'resign,', 'or', 'words', 'to', 'that', 'effect.'],
            { extra: ['affect'] },
          ),
          sent('s3', 'نه اینکه گله کنم، اما جدول زمانی خیلی فشرده است.', [
            'Not',
            'that',
            'I’m',
            'complaining,',
            'but',
            'the',
            'schedule',
            'is',
            'tight.',
          ]),
          sent('s4', 'به‌روزرسانی به‌ظاهر پیش از انتشار آزمایش شده بود.', [
            'The',
            'update',
            'was',
            'supposedly',
            'tested',
            'before',
            'release.',
          ]),
          sent('s5', 'نگو که چاپگر باز هم پیش از ارائه گیر کرد.', [
            'Don’t',
            'tell',
            'me',
            'the',
            'printer',
            'jammed',
            'before',
            'the',
            'pitch',
            'again.',
          ]),
          sent('s6', 'به‌طور کلی، این بخش نقش حائل را دارد.', [
            'Loosely',
            'speaking,',
            'this',
            'unit',
            'acts',
            'as',
            'a',
            'buffer.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز کنایه و فاصله‌گذاری',
        'درست یا غلط؟',
        ['grammar', 'en-c21-irony-implicature'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'عبارت «Tell me about it!» یعنی «من هم دقیقاً همان تجربه و دردسر را داشته‌ام».',
            true,
          ),
          tf(
            'b2',
            'می‌توان به جای «as it were» گفت «as it was».',
            false,
            'عبارت ثابت همیشه با were است: as it were.',
          ),
          tf('b3', 'قید «supposedly» نشان می‌دهد گوینده کاملاً مطمئن نیست ادعا درست باشد.', true),
          tf(
            'b4',
            'املای درست «or words to that affect» با حرف a است.',
            false,
            'effect با e درست است: or words to that effect.',
          ),
          tf(
            'b5',
            '«Not that I’m complaining, but…» اغلب مقدمه‌ای کنایه‌آمیز برای یک گله است.',
            true,
          ),
          tf(
            'b6',
            '«a backhanded compliment» یعنی تعریفی صادقانه و بی‌نقص.',
            false,
            'backhanded compliment تعریفی است که در لفافه طعنه یا انتقاد دارد.',
          ),
          tf('b7', '«ostensibly» تفاوت میان هدف ظاهری و واقعیت پشت‌پرده را نشان می‌دهد.', true),
          tf(
            'b8',
            '«euphemism» یعنی گفتن حقیقت به تندترین و رک‌ترین شکل ممکن.',
            false,
            'euphemism یعنی حسن‌تعبیر؛ نرم و ملایم گفتن یک موضوع ناخوشایند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'قهوه‌ی پس از جلسه‌ی اداری',
        'با همکارت درباره‌ی یادداشت جدید شرکت و لایه‌های پنهان آن گپ بزن.',
        ['communication', 'c21-working-world'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'coffee-debrief',
            title: 'خوانش میان سطرهای یک ایمیل اداری',
            emoji: '☕',
            setting:
              'پس از جلسه‌ی عمومی شرکت، کنار دستگاه قهوه با همکارت درباره‌ی بازساختار جدید حرف می‌زنی.',
            turns: [
              say(
                'Toby',
                'Did you catch how the memo called the layoffs "workforce optimisation"?',
                'دیدی یادداشت چطور تعدیل نیرو را «بهینه‌سازی نیروی کار» نامید؟',
              ),
              you(
                'Tell me about it! Management has turned euphemism into an art form.',
                [
                  'Explain it to me! Management has turned euphemism into an art form.',
                  'اینجا واکنش همدلانه و کنایه‌ای لازم است (Tell me about it)، نه درخواست توضیح.',
                ],
                [
                  'Say me about it! Management has turned euphemism into an art form.',
                  'در این اصطلاح فعل Tell به کار می‌رود، نه Say.',
                ],
              ),
              say(
                'Toby',
                'And apparently our floor is being "reimagined" as a hot-desking hub.',
                'و ظاهراً طبقه‌ی ما قرار است به‌شکل فضای میزهای اشتراکی «بازآفرینی» شود.',
              ),
              you(
                'Don’t tell me they are removing the quiet booths too.',
                [
                  'Don’t say me they are removing the quiet booths too.',
                  'ساختار درست Don’t tell me است، نه Don’t say me.',
                ],
                [
                  'Not that I complain they are removing the quiet booths too.',
                  'Not that I’m complaining با but و بند مستقل ادامه می‌یابد.',
                ],
              ),
              say(
                'Toby',
                'The director said the new layout will "foster spontaneous synergy".',
                'مدیر گفت چیدمان جدید «هم‌افزایی خودجوش» ایجاد می‌کند.',
              ),
              you(
                'He meant we are running out of desks, or words to that effect.',
                [
                  'He meant we are running out of desks, or words to that affect.',
                  'املای درست effect است، نه affect.',
                ],
                [
                  'He meant we are running out of desks, as it was.',
                  'عبارت درست as it were است و در اینجا نقل به مضمون (or words to that effect) دقیق‌تر است.',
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
        'چالش: کنایه و معناشناسی ضمنی',
        'همه‌ی واژگان و ظرافت‌های این درس را بسنج.',
        ['vocabulary', 'c21-working-world'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'sardonic', 'تلخ و طعنه‌آمیز', ['صوری و اسمی', 'دوصهلو و مبهم', 'طفره‌آمیز']),
          qs('c2', 'euphemism', 'حسن‌تعبیر، ملایم‌گویی', [
            'لایه‌ی پنهان پیام',
            'معنای ضمنی',
            'شوخ‌طبعی نابجا',
          ]),
          q('c3', 'He became, ___, the unofficial mentor of the entire studio.', 'as it were', [
            'as it was',
            'as were it',
            'as it is',
          ]),
          q('c4', 'She asked us to “rethink our priorities”, ___.', 'or words to that effect', [
            'or words to that affect',
            'or word for that effect',
            'and words of that effect',
          ]),
          qs('c5', 'evasive', 'طفره‌آمیز و گریزپا', ['به‌ظاهر', 'بنابر ادعا', 'طنزآلود']),
          q(
            'c6',
            '___, but scheduling a review on Friday at six is hardly considerate.',
            'Not that I’m complaining',
            ['Not that I complain', 'No that I’m complaining', 'Not as I’m complaining'],
          ),
          qs('c7', 'ostensibly', 'در ظاهر، به‌ظاهر', ['به‌طور کلی', 'از یک جهت', 'دقیقاً']),
          q('c8', '___ the committee will waive the fee after all those warnings!', 'As if', [
            'If only',
            'Even if',
            'As though only',
          ]),
        ],
      },
    ),
  ],
};
