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

const U = 'en-b2-2-wordbuilding';

const builtList = vocabList(U, 'واژه‌های ساخته‌شده', [
  ['irreversible', 'برگشت‌ناپذیر', '🚫'],
  ['inadequate', 'ناکافی', '📉'],
  ['illegible', 'ناخوانا', '✍️'],
  ['misinterpret', 'اشتباه تفسیر کردن', '🔀'],
  ['outnumber', 'از نظر تعداد بیشتر بودن', '🔢'],
  ['undermine', 'تضعیف کردن', '⛏️'],
  ['reinforce', 'تقویت کردن', '🧱'],
  ['overestimate', 'بیش‌ازحد برآورد کردن', '⬆️'],
  ['worsen', 'بدتر شدن یا کردن', '📉'],
  ['broaden', 'گسترده کردن', '↔️'],
  ['standardise', 'استاندارد کردن', '📐'],
  ['maximise', 'به حداکثر رساندن', '🔝'],
]);

const confusedList = vocabList(U, 'واژه‌های گیج‌کننده', [
  ['affect', 'تأثیر گذاشتن (فعل)', '➡️'],
  ['effect', 'اثر، نتیجه (اسم)', '✨'],
  ['economical', 'صرفه‌جو، مقرون‌به‌صرفه', '💰'],
  ['historic', 'تاریخ‌ساز', '🏛️'],
  ['historical', 'تاریخی، مربوط به گذشته', '📜'],
  ['principal', 'مدیر مدرسه؛ اصلی', '🏫'],
  ['principle', 'اصل، قاعده', '📏'],
  ['complement', 'مکمل', '🧩'],
  ['sensible', 'معقول، عاقلانه', '🧠'],
  ['sensitive', 'حساس', '🩹'],
  ['continual', 'پی‌درپی (با وقفه)', '🔁'],
  ['continuous', 'بی‌وقفه', '♾️'],
]);

const all = [...builtList, ...confusedList];

export const wordbuilding: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 7,
    title: 'Word by word',
    subtitle: 'ساخت واژه: پیشوند و پسوند، خانواده‌ی واژه، واژه‌های گیج‌کننده',
    emoji: '🧱',
    goals: [
      'با پیشوندهای un-، in-، dis-، mis-، over- معنی را عوض کنم',
      'با پسوندها اسم، صفت، فعل و قید بسازم',
      'خانواده‌ی واژه‌ها را بشناسم (decide، decision، decisive)',
      'واژه‌های گیج‌کننده مثل affect و effect را درست به کار ببرم',
    ],
    grammar: ['prefixes and suffixes', 'word families', 'easily confused words'],
    vocabFields: ['واژه‌های ساخته‌شده', 'واژه‌های گیج‌کننده'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'language-communication', {
      a: {
        title: 'واژه‌های ساخته‌شده',
        description: 'واژه‌هایی با پیشوند و پسوند.',
        words: builtList,
      },
      b: {
        title: 'واژه‌های گیج‌کننده',
        description: 'جفت‌واژه‌هایی که شبیه هم‌اند.',
        words: confusedList,
      },
      listen: [
        'irreversible',
        'inadequate',
        'undermine',
        'reinforce',
        'standardise',
        'affect',
        'economical',
        'sensible',
      ],
      spell: [
        ['unscramble', 'irreversible', 'برگشت‌ناپذیر', '🚫'],
        ['unscramble', 'outnumber', 'از نظر تعداد بیشتر بودن', '🔢'],
        ['type', 'illegible', 'ناخوانا', '✍️'],
        ['type', 'principle', 'اصل، قاعده', '📏'],
        ['type', 'complement', 'مکمل', '🧩'],
        ['type', 'maximise', 'به حداکثر رساندن', '🔝'],
      ],
    }),

    activity(
      U,
      'sort-prefix',
      'sortit',
      meta(
        'کدام پیشوند؟',
        'پیشوند منفی هر واژه را تشخیص بده.',
        ['grammar', 'en-b22-prefixes-suffixes'],
        1,
        3,
      ),
      {
        instruction: 'این واژه با کدام پیشوند منفی ساخته شده است؟',
        buckets: [
          { id: 'un', label: 'un-', emoji: '🅤' },
          { id: 'in', label: 'in- / im- / il- / ir-', emoji: '🅘' },
          { id: 'dis', label: 'dis- / mis-', emoji: '🅓' },
        ],
        items: cards('c', [
          ['unreliable', 'un', 'غیرقابل‌اعتماد'],
          ['unwilling', 'un', 'بی‌میل'],
          ['unaware', 'un', 'بی‌خبر'],
          ['impossible', 'in', 'غیرممکن'],
          ['illegal', 'in', 'غیرقانونی'],
          ['irrelevant', 'in', 'بی‌ربط'],
          ['inaccurate', 'in', 'نادقیق'],
          ['disagree', 'dis', 'مخالف بودن'],
          ['dishonest', 'dis', 'نادرست، دروغگو'],
          ['misunderstand', 'dis', 'اشتباه فهمیدن'],
          ['misleading', 'dis', 'گمراه‌کننده'],
          ['immature', 'in', 'نابالغ'],
        ]),
      },
    ),

    activity(
      U,
      'gap-affix',
      'gapfill',
      meta(
        'پیشوند و پسوند',
        'شکل درست واژه‌ی ساخته‌شده را انتخاب کن.',
        ['grammar', 'en-b22-prefixes-suffixes'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It is ___ to park here; you’ll get a fine.',
            'illegal',
            [
              ['unlegal', 'قبل از l پیشوند il- می‌آید: illegal.'],
              ['inlegal', 'قبل از l پیشوند in- به il- تبدیل می‌شود: illegal.'],
              ['dislegal', 'dis- با legal ترکیب نمی‌شود؛ illegal.'],
            ],
            'پارک کردن اینجا غیرقانونی است؛ جریمه می‌شوی.',
          ),
          g(
            'g2',
            'Leaving a child alone in the car is ___.',
            'irresponsible',
            [
              ['unresponsible', 'قبل از r پیشوند ir- می‌آید: irresponsible.'],
              ['inresponsible', 'قبل از r پیشوند in- به ir- تبدیل می‌شود.'],
              ['disresponsible', 'dis- با responsible ترکیب نمی‌شود.'],
            ],
            'تنها گذاشتن بچه در ماشین غیرمسئولانه است.',
          ),
          g(
            'g3',
            'He ___ my message and thought I was angry.',
            'misinterpreted',
            [
              ['disinterpreted', 'برای «اشتباه تفسیر کردن» پیشوند mis- می‌آید.'],
              ['uninterpreted', 'uninterpreted یعنی «تفسیرنشده» و فعل نیست.'],
              ['antiinterpreted', 'پیشوند anti- برای این معنی درست نیست.'],
            ],
            'او پیام مرا اشتباه تفسیر کرد و فکر کرد عصبانی‌ام.',
          ),
          g(
            'g4',
            'We must ___ the road to make space for bikes.',
            'widen',
            [
              ['widely', 'widely قید است؛ برای فعل از پسوند -en استفاده می‌کنیم: widen.'],
              ['wideness', 'wideness اسم است و فعل لازم است.'],
              ['widish', 'widish ساختار رایج نیست.'],
            ],
            'باید جاده را عریض‌تر کنیم تا جا برای دوچرخه باشد.',
          ),
          g(
            'g5',
            'Her ___ to learn impressed her teachers.',
            'willingness',
            [
              ['willing', 'willing صفت است؛ بعد از Her اسم لازم است.'],
              ['willingly', 'willingly قید است؛ بعد از Her اسم لازم است.'],
              ['willingful', 'willingful واژه‌ی انگلیسی نیست.'],
            ],
            'میل او به یادگیری معلم‌هایش را تحت تأثیر قرار داد.',
          ),
          g(
            'g6',
            'The company hopes to ___ its profits next year.',
            'maximise',
            [
              ['maximum', 'maximum اسم یا صفت است؛ بعد از to فعل لازم است.'],
              ['maximal', 'maximal صفت است؛ بعد از to فعل لازم است.'],
              ['maximumise', 'maximumise واژه‌ی انگلیسی نیست.'],
            ],
            'شرکت امیدوار است سود خود را سال آینده به حداکثر برساند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-family',
      'gapfill',
      meta(
        'خانواده‌ی واژه',
        'نقش جمله را بررسی کن و شکل درست را بنویس.',
        ['grammar', 'en-b22-word-families'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She is a very ___ person; she always makes quick, firm choices.',
            'decisive',
            [
              ['decision', 'قبل از person صفت لازم است، نه اسم.'],
              ['decisively', 'decisively قید است؛ قبل از person صفت لازم است.'],
              ['decide', 'decide فعل است؛ قبل از person صفت لازم است.'],
            ],
            'او آدم بسیار قاطعی است؛ همیشه سریع و محکم انتخاب می‌کند.',
          ),
          g(
            'g2',
            'He answered the question ___.',
            'honestly',
            [
              ['honest', 'برای توصیف فعل answered قید لازم است.'],
              ['honesty', 'honesty اسم است؛ برای توصیف فعل قید لازم است.'],
              ['honestness', 'honestness رایج نیست؛ قید honestly می‌آید.'],
            ],
            'او صادقانه به سؤال جواب داد.',
          ),
          g(
            'g3',
            'The ___ of the project depends on funding.',
            'success',
            [
              ['succeed', 'بعد از The اسم لازم است، نه فعل.'],
              ['successful', 'successful صفت است؛ بعد از The اسم لازم است.'],
              ['successfully', 'successfully قید است؛ بعد از The اسم لازم است.'],
            ],
            'موفقیت پروژه به بودجه بستگی دارد.',
          ),
          g(
            'g4',
            'We need to ___ the importance of regular exercise.',
            'emphasise',
            [
              ['emphasis', 'emphasis اسم است؛ بعد از to فعل لازم است.'],
              ['emphatic', 'emphatic صفت است؛ بعد از to فعل لازم است.'],
              ['emphatically', 'emphatically قید است؛ بعد از to فعل لازم است.'],
            ],
            'باید روی اهمیت ورزش منظم تأکید کنیم.',
          ),
          g(
            'g5',
            'The ___ of the new bridge took three years.',
            'construction',
            [
              ['construct', 'بعد از The اسم لازم است، نه فعل.'],
              ['constructive', 'constructive صفت است؛ بعد از The اسم لازم است.'],
              ['constructively', 'constructively قید است؛ بعد از The اسم لازم است.'],
            ],
            'ساخت پل جدید سه سال طول کشید.',
          ),
          g(
            'g6',
            'Scientists made an important ___ last year.',
            'discovery',
            [
              ['discover', 'بعد از an important اسم لازم است.'],
              ['discovering', 'بعد از an important برای اسم قابل‌شمارش discovery می‌آید.'],
              ['discovered', 'discovered فعل یا صفت است؛ اسم لازم است.'],
            ],
            'دانشمندان سال گذشته کشف مهمی انجام دادند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-confused',
      'gapfill',
      meta(
        'affect یا effect؟',
        'از بین واژه‌های شبیه هم، درست‌ترین را انتخاب کن.',
        ['grammar', 'en-b22-confusable-words'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The new law will ___ thousands of small businesses.',
            'affect',
            [
              ['effect', 'اینجا فعل لازم است؛ affect فعل و effect اسم است.'],
              ['affection', 'affection یعنی محبت و اسم است.'],
              ['effort', 'effort یعنی تلاش و اسم است.'],
            ],
            'قانون جدید هزاران کسب‌وکار کوچک را تحت تأثیر قرار می‌دهد.',
          ),
          g(
            'g2',
            'The ___ of the medicine were soon obvious.',
            'effects',
            [
              ['affects', 'بعد از The اسم جمع لازم است: effects.'],
              ['affected', 'affected فعل یا صفت است؛ اسم لازم است.'],
              ['effective', 'effective صفت است؛ اسم لازم است.'],
            ],
            'اثرات دارو خیلی زود آشکار شد.',
          ),
          g(
            'g3',
            'This small car is very ___; it uses very little fuel.',
            'economical',
            [
              ['economic', 'economic یعنی اقتصادی (مربوط به اقتصاد)؛ برای صرفه‌جو economical.'],
              ['economy', 'economy اسم است؛ صفت لازم است.'],
              ['economics', 'economics اسم و علم اقتصاد است.'],
            ],
            'این ماشین کوچک بسیار مقرون‌به‌صرفه است؛ بنزین کمی مصرف می‌کند.',
          ),
          g(
            'g4',
            'She is writing a ___ novel set in the 1800s.',
            'historical',
            [
              ['historic', 'historic یعنی «تاریخ‌ساز»؛ برای «مربوط به گذشته» historical.'],
              ['history', 'history اسم است؛ صفت لازم است.'],
              ['histories', 'histories جمع اسم است؛ صفت لازم است.'],
            ],
            'او دارد رمانی تاریخی می‌نویسد که در قرن نوزدهم می‌گذرد.',
          ),
          g(
            'g5',
            'The ___ of the school gave a speech to the students.',
            'principal',
            [
              ['principle', 'principle یعنی «اصل»؛ مدیر مدرسه principal است.'],
              ['principally', 'principally قید است؛ اسم لازم است.'],
              ['principled', 'principled صفت است؛ اسم لازم است.'],
            ],
            'مدیر مدرسه برای دانش‌آموزان سخنرانی کرد.',
          ),
          g(
            'g6',
            'Don’t ___ your keys again!',
            'lose',
            [
              ['loose', 'loose صفت است و یعنی «شل»؛ فعل «گم کردن» lose است.'],
              ['loss', 'loss اسم است؛ فعل لازم است.'],
              ['lost', 'lost گذشته‌ی lose است؛ بعد از Don’t فعل ساده می‌آید.'],
            ],
            'دوباره کلیدهایت را گم نکن!',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های واژه‌سازی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b22-confusable-words'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'پارک کردن اینجا غیرقانونی است.', [
            'It',
            'is',
            'illegal',
            'to',
            'park',
            'here.',
          ]),
          sent('s2', 'او پیام مرا اشتباه تفسیر کرد.', ['He', 'misinterpreted', 'my', 'message.']),
          sent('s3', 'رشد اقتصادی سال‌هاست که کند شده است.', [
            'Economic',
            'growth',
            'has',
            'slowed',
            'for',
            'years.',
          ]),
          sent('s4', 'مدیر مدرسه با دانش‌آموزان صحبت کرد.', [
            'The',
            'principal',
            'spoke',
            'to',
            'the',
            'students.',
          ]),
          sent(
            's5',
            'قانون جدید هزاران کسب‌وکار را تحت تأثیر قرار می‌دهد.',
            ['The', 'new', 'law', 'will', 'affect', 'thousands', 'of', 'businesses.'],
            { extra: ['effect'] },
          ),
          sent('s6', 'باید جاده را عریض‌تر کنیم تا جا برای دوچرخه باشد.', [
            'We',
            'must',
            'widen',
            'the',
            'road',
            'to',
            'make',
            'space',
            'for',
            'bikes.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز واژه‌سازی', 'درست یا غلط؟', ['grammar', 'en-b22-confusable-words'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'affect معمولاً فعل است و effect معمولاً اسم است.', true),
          tf(
            'b2',
            'واژه‌ی principle یعنی «مدیر مدرسه».',
            false,
            'principle یعنی «اصل»؛ مدیر مدرسه principal است.',
          ),
          tf('b3', 'قبل از حرف l پیشوند منفی il- می‌آید: illegal.', true),
          tf(
            'b4',
            'متضاد responsible واژه‌ی unresponsible است.',
            false,
            'متضاد responsible واژه‌ی irresponsible است.',
          ),
          tf('b5', 'واژه‌ی economical یعنی «صرفه‌جو و مقرون‌به‌صرفه».', true),
          tf('b6', 'اسم فعل succeed می‌شود success.', true),
          tf(
            'b7',
            'lose و loose یک معنی دارند.',
            false,
            'lose یعنی «گم کردن» و loose یعنی «شل، گشاد».',
          ),
          tf('b8', 'historic یعنی «تاریخ‌ساز» و historical یعنی «مربوط به گذشته».', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بازبینی مقاله',
        'با معلم درباره‌ی انتخاب واژه حرف بزن.',
        ['communication', 'language-communication'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'proofreading',
            title: 'اصلاح یک مقاله',
            emoji: '📝',
            setting: 'معلم مقاله‌ات را بازبینی می‌کند.',
            turns: [
              say(
                'Ms Reed',
                'Your essay is good, but look at this sentence: “The new policy will effect everyone.”',
                'مقاله‌ات خوب است، ولی به این جمله نگاه کن: «سیاست جدید همه را تحت تأثیر قرار می‌دهد.»',
              ),
              you(
                'Of course! The verb is “affect”, not “effect”.',
                [
                  'Of course! The verb is “effect”, and the noun is “affect”.',
                  'برعکس: فعل affect و اسم effect است.',
                ],
                [
                  'Of course! Both words are exactly the same.',
                  'این دو واژه یک معنی ندارند؛ affect فعل و effect اسم است.',
                ],
              ),
              say(
                'Ms Reed',
                'Right. And what is the noun from “decide”?',
                'درست. اسم decide چیست؟',
              ),
              you(
                'It’s “decision”, and “decisive” is the adjective.',
                [
                  'It’s “decisive”, and “decision” is the adjective.',
                  'decision اسم و decisive صفت است.',
                ],
                ['It’s “decide”, the same for noun and verb.', 'اسم decide می‌شود decision.'],
              ),
              say(
                'Ms Reed',
                'One more: who is the head of a school?',
                'یکی دیگر: رئیس یک مدرسه چه نام دارد؟',
              ),
              you(
                'The principal, not the principle.',
                [
                  'The principle, not the principal.',
                  'principle یعنی «اصل»؛ مدیر مدرسه principal است.',
                ],
                [
                  'The principal and the principle mean the same.',
                  'این دو واژه معنی متفاوتی دارند.',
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
        'چالش: ساخت واژه',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'language-communication'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'undermine', 'تضعیف کردن', ['تقویت کردن', 'استاندارد کردن', 'گسترده کردن']),
          qs('c2', 'sensible', 'معقول', ['حساس', 'ناخوانا', 'پیوسته']),
          q('c3', 'It is ___ to drive without a licence.', 'illegal', [
            'unlegal',
            'inlegal',
            'dislegal',
          ]),
          q('c4', 'The ___ of the pills made me sleepy.', 'effect', [
            'affect',
            'affects',
            'effective',
          ]),
          q('c5', 'The noise was a ___ annoyance; it never stopped.', 'continuous', [
            'continually',
            'continue',
            'continuity',
          ]),
          qs('c6', 'complement', 'مکمل', ['تعریف', 'اصل', 'اثر']),
          q('c7', 'We hope to ___ our range of products by next year.', 'broaden', [
            'broad',
            'broadly',
            'broadness',
          ]),
          q('c8', 'Which word means “cheap to run”?', 'economical', [
            'economic',
            'economy',
            'economics',
          ]),
        ],
      },
    ),
  ],
};
