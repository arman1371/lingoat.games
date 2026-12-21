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

const U = 'en-b2-1-reports';

const newsList = vocabList(U, 'خبر و شایعه', [
  ['hearsay', 'حرف شنیده‌شده', '🗯️'],
  ['allegedly', 'به ادعای دیگران، ظاهراً', '🤨'],
  ['assert', 'قاطعانه ادعا کردن', '📢'],
  ['unveil', 'رونمایی کردن', '🔓'],
  ['disclose', 'فاش کردن (اطلاعات)', '💧'],
  ['outrage', 'خشم عمومی', '😱'],
  ['bulletin', 'خبرنامه، اطلاعیه', '📰'],
  ['tabloid', 'روزنامه‌ی زرد', '🗞️'],
  ['informant', 'خبرچین، منبع خبر', '📎'],
  ['reliable', 'قابل اعتماد', '🛡️'],
  ['denial', 'تکذیب', '🙅'],
  ['retract', 'پس گرفتن (حرف)', '↩️'],
]);

const pressureList = vocabList(U, 'اجازه و اجبار', [
  ['oblige', 'ملزم کردن، مجبور کردن', '📜'],
  ['permit', 'اجازه دادن', '🟢'],
  ['coax', 'با ملایمت راضی کردن', '🗨️'],
  ['pressure', 'تحت فشار گذاشتن', '😤'],
  ['urge', 'تشویق کردن، پافشاری کردن', '👆'],
  ['stipulate', 'شرط گذاشتن', '☝️'],
  ['restrict', 'محدود کردن', '⛔'],
  ['prohibit', 'قدغن کردن', '🚫'],
  ['consent', 'رضایت دادن', '🖊️'],
  ['compel', 'وادار کردن', '🧲'],
  ['discourage', 'منصرف کردن', '🛑'],
  ['entitle', 'محق ساختن', '🎫'],
]);

const all = [...newsList, ...pressureList];

export const reports: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 3,
    title: 'They say …',
    subtitle: 'مجهولِ گزارشی (It is said that، He is believed to) و ساختارهای سببی',
    emoji: '🗞️',
    goals: [
      'خبر و شایعه را با ساختار مجهول گزارشی بیان کنم',
      'از It is said that و He is said to … درست استفاده کنم',
      'با make، let، have، get و allow بگویم چه کسی کاری را انجام می‌دهد یا مجبور می‌شود',
    ],
    grammar: [
      'It is said that … / He is said to …',
      'said to be / to have been',
      'make, let, have, get, allow + object',
    ],
    vocabFields: ['خبر و شایعه', 'اجازه و اجبار'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'media-news', {
      a: { title: 'خبر و شایعه', description: 'شایعه، منبع و رسوایی.', words: newsList },
      b: { title: 'اجازه و اجبار', description: 'اجازه دادن، اجبار و منع.', words: pressureList },
      listen: [
        'hearsay',
        'allegedly',
        'unveil',
        'outrage',
        'reliable',
        'oblige',
        'coax',
        'restrict',
      ],
      spell: [
        ['unscramble', 'hearsay', 'حرف شنیده‌شده', '🗯️'],
        ['unscramble', 'outrage', 'خشم عمومی', '😱'],
        ['type', 'bulletin', 'خبرنامه، اطلاعیه', '📰'],
        ['type', 'unveil', 'رونمایی کردن', '🔓'],
        ['type', 'permit', 'اجازه دادن', '🟢'],
        ['type', 'stipulate', 'شرط گذاشتن', '☝️'],
      ],
    }),

    activity(
      U,
      'sort-structures',
      'sortit',
      meta(
        'کدام ساختار؟',
        'ساختار با It یا ساختار با فاعل اصلی؟',
        ['grammar', 'en-b21-passive-reporting'],
        1,
        3,
      ),
      {
        instruction: 'جمله با It is … that شروع شده یا فاعلش «آدم یا چیزِ خبر» است؟',
        buckets: [
          { id: 'it', label: 'It is … that …', emoji: '📄' },
          { id: 'subject', label: 'فاعل + is … to …', emoji: '👤' },
        ],
        items: cards('c', [
          [
            'It is believed that the painting is a fake.',
            'it',
            'اعتقاد بر این است که این نقاشی تقلبی است.',
          ],
          ['The painting is believed to be a fake.', 'subject', 'این نقاشی تقلبی دانسته می‌شود.'],
          [
            'It was reported that the minister had resigned.',
            'it',
            'گزارش شد که وزیر استعفا داده بود.',
          ],
          [
            'The minister was reported to have resigned.',
            'subject',
            'گزارش شد که وزیر استعفا داده است.',
          ],
          ['It is said that she speaks five languages.', 'it', 'گفته می‌شود پنج زبان صحبت می‌کند.'],
          ['She is said to speak five languages.', 'subject', 'گفته می‌شود او پنج زبان بلد است.'],
          ['It is expected that prices will rise.', 'it', 'انتظار می‌رود قیمت‌ها بالا بروند.'],
          ['Prices are expected to rise.', 'subject', 'قیمت‌ها قرار است بالا بروند.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-reporting',
      'gapfill',
      meta(
        'مجهول گزارشی',
        'ساختار درست را برای حال یا گذشته‌ی خبر انتخاب کن.',
        ['grammar', 'en-b21-passive-reporting'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It is believed ___ the bridge is unsafe.',
            'that',
            [
              ['to', 'بعد از It is believed جمله‌ی کامل با that می‌آید: It is believed that …'],
              ['what', 'what اینجا نمی‌آید؛ برای جمله‌ی کامل that می‌گوییم.'],
            ],
            'اعتقاد بر این است که پل ناامن است.',
          ),
          g(
            'g2',
            'The thief is thought ___ left the country last week.',
            'to have',
            [
              ['to', 'کار در هفته‌ی گذشته تمام شده؛ باید to have + اسم مفعول بیاید.'],
              ['having', 'بعد از is thought باید to بیاید، نه having.'],
              [
                'that',
                'با that فاعل دوباره می‌آید؛ اینجا فاعل اول جمله است: is thought to have left.',
              ],
            ],
            'گمان می‌رود دزد هفته‌ی پیش از کشور خارج شده باشد.',
          ),
          g(
            'g3',
            'He lives in a mansion and is said ___ very rich.',
            'to be',
            [
              ['to have been', 'to have been برای زمان قبلی است؛ اینجا درباره‌ی حال حرف می‌زنیم.'],
              ['being', 'بعد از is said باید to بیاید: is said to be.'],
            ],
            'او در عمارت زندگی می‌کند و گفته می‌شود خیلی پولدار است.',
          ),
          g(
            'g4',
            'The company is reported ___ losing money at the moment.',
            'to be',
            [
              [
                'to have been',
                'at the moment یعنی همین حالا؛ برای کار در جریان to be + -ing می‌آید.',
              ],
              [
                'that',
                'با that جمله‌ی کامل لازم است؛ اینجا فاعل (The company) اول آمده: is reported to be.',
              ],
            ],
            'گزارش شده شرکت همین حالا ضرر می‌دهد.',
          ),
          g(
            'g5',
            'It was widely ___ that the president would resign.',
            'expected',
            [
              ['expecting', 'بعد از was در مجهول باید اسم مفعول بیاید: expected.'],
              ['expect', 'بعد از was در مجهول باید اسم مفعول بیاید: expected.'],
              ['expects', 'در مجهول بعد از was اسم مفعول می‌آید: expected.'],
            ],
            'به‌طور گسترده انتظار می‌رفت رئیس‌جمهور استعفا بدهد.',
          ),
          g(
            'g6',
            'The castle is believed ___ built in the twelfth century.',
            'to have been',
            [
              ['to be', 'قرن دوازدهم گذشته است؛ باید to have been + اسم مفعول بیاید.'],
              ['to have', 'مجهول است؛ بعد از to have باید been بیاید.'],
              ['having been', 'بعد از is believed باید to بیاید.'],
            ],
            'اعتقاد بر این است که قلعه در قرن دوازدهم ساخته شده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-causatives',
      'gapfill',
      meta(
        'make، let، get، have و allow',
        'شکل درست فعل بعد از مفعول را انتخاب کن.',
        ['grammar', 'en-b21-causatives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The teacher made us ___ the essay again.',
            'rewrite',
            [
              ['to rewrite', 'بعد از make + مفعول فعل ساده می‌آید، بدون to.'],
              ['rewriting', 'بعد از make + مفعول فعل ساده می‌آید، نه -ing.'],
            ],
            'معلم ما را مجبور کرد مقاله را دوباره بنویسیم.',
          ),
          g(
            'g2',
            'My parents never let me ___ out after ten.',
            'stay',
            [
              ['to stay', 'بعد از let + مفعول فعل ساده می‌آید، بدون to.'],
              ['staying', 'بعد از let + مفعول فعل ساده می‌آید، نه -ing.'],
            ],
            'پدر و مادرم هیچ‌وقت اجازه نمی‌دهند بعد از ده بیرون بمانم.',
          ),
          g(
            'g3',
            'I managed to get my brother ___ me his car.',
            'to lend',
            [
              ['lend', 'بعد از get + مفعول to + فعل ساده می‌آید.'],
              ['lending', 'بعد از get + مفعول to + فعل ساده می‌آید.'],
            ],
            'توانستم برادرم را راضی کنم ماشینش را به من قرض بدهد.',
          ),
          g(
            'g4',
            'She had the mechanic ___ the brakes before the trip.',
            'check',
            [
              ['to check', 'بعد از have + مفعول (شخص) فعل ساده می‌آید، بدون to.'],
              [
                'checked',
                'checked بعد از مفعول شیء می‌آید (had the brakes checked)؛ اینجا مفعول شخص است.',
              ],
            ],
            'قبل از سفر از مکانیک خواست ترمزها را چک کند.',
          ),
          g(
            'g5',
            'Children under twelve aren’t ___ to enter without an adult.',
            'allowed',
            [
              ['let', 'let مجهول ندارد؛ در مجهول was / were allowed to می‌گوییم.'],
              ['made', 'made به معنی «مجبور شدن» است؛ اینجا معنی «اجازه ندارند» لازم است.'],
              ['had', 'have در مجهول با to نمی‌آید؛ اینجا aren’t allowed to لازم است.'],
            ],
            'کودکان زیر دوازده سال بدون بزرگ‌تر اجازه‌ی ورود ندارند.',
          ),
          g(
            'g6',
            'He forced his sister ___ the secret.',
            'to tell',
            [
              ['tell', 'بعد از force + مفعول to + فعل ساده می‌آید.'],
              ['telling', 'بعد از force + مفعول to + فعل ساده می‌آید.'],
            ],
            'او خواهرش را مجبور کرد راز را بگوید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'خبر و اجبار',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b21-passive-reporting'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'گفته می‌شود که او پنج زبان صحبت می‌کند.', [
            'It',
            'is',
            'said',
            'that',
            'she',
            'speaks',
            'five',
            'languages.',
          ]),
          sent('s2', 'اعتقاد بر این است که این نقاشی تقلبی است.', [
            'The',
            'painting',
            'is',
            'believed',
            'to',
            'be',
            'a',
            'fake.',
          ]),
          sent('s3', 'گزارش شده که وزیر استعفا داده است.', [
            'The',
            'minister',
            'is',
            'reported',
            'to',
            'have',
            'resigned.',
          ]),
          sent('s4', 'معلم ما را مجبور کرد مقاله را دوباره بنویسیم.', [
            'The',
            'teacher',
            'made',
            'us',
            'rewrite',
            'the',
            'essay.',
          ]),
          sent('s5', 'پدر و مادرم اجازه نمی‌دهند دیر وقت بیرون بمانم.', [
            'My',
            'parents',
            'don’t',
            'let',
            'me',
            'stay',
            'out',
            'late.',
          ]),
          sent('s6', 'او برادرش را راضی کرد ماشینش را به او قرض بدهد.', [
            'She',
            'got',
            'her',
            'brother',
            'to',
            'lend',
            'her',
            'his',
            'car.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مجهول گزارشی', 'درست یا غلط؟', ['grammar', 'en-b21-causatives'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «He is said to be a millionaire.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «She is believed that she is innocent.» درست است.',
            false,
            'یا می‌گوییم It is believed that she is innocent یا She is believed to be innocent.',
          ),
          tf('b3', 'جمله‌ی «The mayor was reported to have resigned.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «My boss made me to work late.» درست است.',
            false,
            'بعد از make + مفعول فعل ساده می‌آید: made me work late.',
          ),
          tf(
            'b5',
            'جمله‌ی «She let me to use her phone.» درست است.',
            false,
            'بعد از let + مفعول فعل ساده می‌آید: let me use.',
          ),
          tf('b6', 'جمله‌ی «I got the plumber to fix the sink.» درست است.', true),
          tf(
            'b7',
            'جمله‌ی «We were let to leave early.» درست است.',
            false,
            'let مجهول ندارد؛ می‌گوییم: We were allowed to leave early.',
          ),
          tf('b8', 'جمله‌ی «They had the workers repaint the room.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'آخرین خبرها',
        'درباره‌ی شایعه‌های محل کار حرف بزن.',
        ['communication', 'media-news'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'office-news',
            title: 'شایعه در دفتر',
            emoji: '🗞️',
            setting: 'همکارت درباره‌ی مدیرعامل چیزی شنیده است.',
            turns: [
              say(
                'Jo',
                'Have you heard? The CEO is rumoured to be leaving the company.',
                'شنیده‌ای؟ شایعه شده مدیرعامل می‌خواهد از شرکت برود.',
              ),
              you(
                'Yes! He is also said to have lost the board’s trust.',
                [
                  'Yes! He is also said that he lost the board’s trust.',
                  'یا بگو It is said that he lost …، یا He is said to have lost …',
                ],
                [
                  'Yes! He is also said to had lost the board’s trust.',
                  'بعد از to باید have بیاید: to have lost.',
                ],
              ),
              say(
                'Jo',
                'The board made everyone sign a confidentiality agreement.',
                'هیئت‌مدیره همه را مجبور کرد قرارداد محرمانگی امضا کنند.',
              ),
              you(
                'I know. We weren’t allowed to talk to journalists.',
                [
                  'I know. We weren’t let talk to journalists.',
                  'let مجهول ندارد؛ در مجهول allowed to می‌گوییم.',
                ],
                [
                  'I know. They didn’t let us to talk to journalists.',
                  'بعد از let + مفعول فعل ساده می‌آید، بدون to.',
                ],
              ),
              say('Jo', 'Will anyone explain what is going on?', 'کسی توضیح می‌دهد چه خبر است؟'),
              you(
                'I’ll try to get my manager to speak to us tomorrow.',
                [
                  'I’ll try to get my manager speak to us tomorrow.',
                  'بعد از get + مفعول to + فعل ساده می‌آید.',
                ],
                [
                  'I’ll try to make my manager to speak to us tomorrow.',
                  'بعد از make + مفعول فعل ساده می‌آید، بدون to.',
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
        'چالش: خبر و اجبار',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'media-news'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'hearsay', 'حرف شنیده‌شده', ['تیتر خبر', 'رسوایی', 'منبع']),
          qs('c2', 'coax', 'با ملایمت راضی کردن', ['ممنوع کردن', 'اصرار کردن', 'وادار کردن']),
          q('c3', 'The old bridge ___ to have been built by the Romans.', 'is thought', [
            'thinks',
            'is thinking',
            'thought that',
          ]),
          q('c4', 'My teacher made me ___ the exercise again.', 'do', ['to do', 'doing', 'did']),
          q('c5', 'Which sentence is correct?', 'We were allowed to leave early.', [
            'We were let leave early.',
            'We were let to leave early.',
            'We were allowed leave early.',
          ]),
          q('c6', 'She finally got him ___ the truth.', 'to admit', [
            'admit',
            'admitting',
            'admitted',
          ]),
          qs('c7', 'allegedly', 'به ادعای دیگران، ظاهراً', ['قابل اعتماد', 'فاش کردن', 'تکذیب']),
          q('c8', 'Which news sentence is correct?', 'The factory is reported to have closed.', [
            'The factory is reported that it has closed.',
            'It is reported the factory to have closed.',
            'The factory reported to have closed.',
          ]),
        ],
      },
    ),
  ],
};
