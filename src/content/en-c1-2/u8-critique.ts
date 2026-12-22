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

const U = 'en-c1-2-critique';

const cinemaList = vocabList(U, 'سینما، روایت و نقد هنری', [
  ['screenplay', 'فیلم‌نامه', '📝'],
  ['cinematography', 'فیلم‌برداری هنری', '🎥'],
  ['montage', 'تدوین و مونتاژ', '🎞️'],
  ['pacing', 'ریتم و ضرب‌آهنگ اثر', '⏱️'],
  ['subplot', 'خط داستانی فرعی', '🌿'],
  ['satire', 'هجو و طنز انتقادی', '🎭'],
  ['score', 'موسیقی متن فیلم', '🎼'],
  ['finale', 'پرده‌ی پایانی', '🎇'],
  ['falter', 'افت کردن، لنگیدن اثر', '📉'],
  ['elevate', 'ارتقا بخشیدن به کیفیت اثر', '⬆️'],
  ['derivative', 'تقلیدی و فاقد اصالت', '📋'],
  ['nuanced', 'ظریف و چندلایه', '🎨'],
]);

const evalList = vocabList(U, 'قیدهای نقد و نرم‌سازی دیپلماتیک', [
  ['tellingly', 'به‌طرزی گویا و معنادار', '🔎'],
  ['ironically', 'از قضا، به‌طرزی طنزآمیز', '😏'],
  ['ostensibly', 'در ظاهر، ظاهراً', '🎭'],
  ['purportedly', 'بنابر ادعا', '💬'],
  ['remarkably', 'به‌طرزی چشمگیر', '🌟'],
  ['refreshingly', 'به‌طرزی تازه و خوشایند', '🍃'],
  ['stiff', 'خشک و غیرطبیعی (در بازی یا دیالوگ)', '🪵'],
  ['contrived', 'ساختگی و تصنعی', '🧩'],
  ['overwrought', 'اغراق‌شده و پرطمطراق', '🌋'],
  ['beg to differ', 'مؤدبانه مخالف بودن', '🤝'],
  ['somewhat', 'تا حدی، اندکی', '🪶'],
  ['compelling', 'گیرا و قانع‌کننده', '🧲'],
]);

const all = [...cinemaList, ...evalList];

export const critique: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 8,
    title: 'Critique & Evaluation',
    subtitle:
      'زبان نقد و نرم‌سازی دیپلماتیک: tellingly، ironically، ostensibly، I was wondering if…، It might be worth -ing و With respect…',
    emoji: '🎬',
    goals: [
      'با قیدهای نظر (tellingly، ironically، ostensibly، purportedly، remarkably) داوری ظریف بیان کنم',
      'نقاط قوت و ضعف یک اثر هنری را با قاب‌بندی ارزیابانه (Where X falters is… / What elevates X is…) تحلیل کنم',
      'با I was wondering if…، It might be worth -ing و not entirely convinced نقد سازنده و محترمانه بنویسم',
      'در بحث و ویرایش با With respect, I’d beg to differ و قیدهای تعدیل‌کننده مؤدبانه مخالفت کنم',
    ],
    grammar: [
      'evaluative language: comment adverbs (tellingly, ironically, ostensibly, purportedly, remarkably) and evaluative framing',
      'diplomatic softening (I was wondering if…, It might be worth -ing, Not entirely convinced, With respect, I’d beg to differ)',
    ],
    vocabFields: ['سینما، روایت و نقد هنری', 'قیدهای نقد و نرم‌سازی دیپلماتیک'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'cinema-creativity', {
      a: {
        title: 'سینما، روایت و نقد هنری',
        description: 'واژگان تخصصی نقد فیلم، فیلم‌نامه و اجرا.',
        words: cinemaList,
      },
      b: {
        title: 'قیدهای نقد و نرم‌سازی دیپلماتیک',
        description: 'قیدهای ارزیابی و ابزارهای نقد حرفه‌ای.',
        words: evalList,
      },
      listen: [
        'screenplay',
        'cinematography',
        'montage',
        'derivative',
        'tellingly',
        'ostensibly',
        'purportedly',
        'contrived',
      ],
      spell: [
        ['unscramble', 'tellingly', 'به‌طرزی گویا و معنادار', '🔎'],
        ['unscramble', 'contrived', 'ساختگی و تصنعی', '🧩'],
        ['type', 'ostensibly', 'در ظاهر، ظاهراً', '🎭'],
        ['type', 'purportedly', 'بنابر ادعا', '💬'],
        ['type', 'screenplay', 'فیلم‌نامه', '📝'],
        ['type', 'derivative', 'تقلیدی و فاقد اصالت', '📋'],
      ],
    }),

    activity(
      U,
      'sort-critique',
      'sortit',
      meta(
        'تند و مستقیم یا دیپلماتیک و ظریف؟',
        'تشخیص بده هر جمله نقد را با لحن مستقیم بیان کرده یا با نرم‌سازی دیپلماتیک.',
        ['grammar', 'en-c12-diplomatic-softening'],
        1,
        3,
      ),
      {
        instruction: 'لحن این جمله‌ی نقد چگونه است؟',
        buckets: [
          { id: 'blunt', label: 'تند و مستقیم', emoji: '🔨' },
          { id: 'diplomatic', label: 'دیپلماتیک و نرم', emoji: '🪶' },
        ],
        items: cards('c', [
          [
            'Cut the opening montage—it’s boring.',
            'blunt',
            'مونتاژ آغازین را حذف کن—خسته‌کننده است.',
          ],
          [
            'I was wondering if we might trim the opening montage slightly.',
            'diplomatic',
            'داشتم فکر می‌کردم آیا ممکن است مونتاژ آغازین را کمی کوتاه کنیم.',
          ],
          [
            'You’re completely wrong about the score.',
            'blunt',
            'درباره‌ی موسیقی متن کاملاً اشتباه می‌کنی.',
          ],
          [
            'With respect, I’d beg to differ on the score.',
            'diplomatic',
            'با احترام، درباره‌ی موسیقی متن نظر متفاوتی دارم.',
          ],
          ['Rewrite the finale immediately.', 'blunt', 'پرده‌ی پایانی را فوراً بازنویسی کن.'],
          [
            'It might be worth revisiting the finale before the festival cut.',
            'diplomatic',
            'شاید بد نباشد پیش از نسخه‌ی جشنواره نگاهی دوباره به پرده‌ی پایانی بیندازیم.',
          ],
          ['That subplot fails completely.', 'blunt', 'آن خط داستانی فرعی کاملاً شکست می‌خورد.'],
          [
            'I’m not entirely convinced that the subplot earns its screen time.',
            'diplomatic',
            'کاملاً قانع نشده‌ام که آن خط داستانی فرعی زمان نمایشش را توجیه کند.',
          ],
          ['The dialogue is stiff and contrived.', 'blunt', 'دیالوگ‌ها خشک و ساختگی‌اند.'],
          [
            'The dialogue feels somewhat stiff in places.',
            'diplomatic',
            'دیالوگ‌ها در جاهایی تا حدی خشک به نظر می‌رسند.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-evaluative',
      'gapfill',
      meta(
        'قیدهای نظر و قاب‌بندی نقد',
        'قید ارزیابی یا ساختار قاب‌بندی دقیق را انتخاب کن.',
        ['grammar', 'en-c12-evaluative-language'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___, the studio chose not to hold press screenings before opening night.',
            'Tellingly',
            [
              ['Telling', 'در آغاز جمله برای ارزیابی کل جمله، قید Tellingly لازم است نه صفت.'],
              [
                'Ostensibly',
                'ostensibly یعنی «در ظاهر» که پیش از تضاد می‌آید؛ اینجا نکته رازی را لو می‌دهد (Tellingly).',
              ],
              [
                'Refreshingly',
                'امتناع از نمایش مطبوعاتی نشانه‌ی مثبت و تازه نیست؛ Tellingly دقیق است.',
              ],
            ],
            'به‌طرزی گویا، استودیو ترجیح داد پیش از شب افتتاحیه اکران مطبوعاتی برگزار نکند.',
          ),
          g(
            'g2',
            '___ a heist thriller, the screenplay actually unfolds as a satire of corporate greed.',
            'Ostensibly',
            [
              ['Ostensible', 'در نقش قید ارزیابی، شکل قیدی Ostensibly لازم است.'],
              [
                'Purportedly',
                'purportedly به ادعای نقلی/مستند اشاره دارد؛ برای تضاد «در ظاهر X اما در واقع Y» Ostensibly دقیق است.',
              ],
              ['Remarkably', 'remarkably تضاد ظاهر و باطن را منتقل نمی‌کند.'],
            ],
            'این فیلم‌نامه که در ظاهر تریلر سرقت است، در واقع به‌صورت هجویه‌ای از طمع شرکتی پیش می‌رود.',
          ),
          g(
            'g3',
            'The documentary is ___ drawn from smuggled diaries, though historians doubt their authenticity.',
            'purportedly',
            [
              [
                'remarkably',
                'تردید مورخان نشان می‌دهد منتقد فاصله می‌گیرد؛ purportedly (بنابر ادعا) دقیق است.',
              ],
              ['refreshingly', 'refreshingly معنای تحسین دارد و با تردید در اصالت نمی‌خواند.'],
              ['purported', 'پیش از اسم مفعول drawn قید لازم است، نه صفت.'],
            ],
            'مستند بنابر ادعا برگرفته از خاطرات قاچاق‌شده است، هرچند مورخان در اصالتشان تردید دارند.',
          ),
          g(
            'g4',
            '___, the quiet low-budget indie ended up outgrossing every summer franchise.',
            'Ironically',
            [
              ['Ironic', 'در آغاز جمله قید Ironically لازم است، نه صفت.'],
              [
                'Purportedly',
                'فروش گیشه واقعیت آماری است، نه ادعای نامطمئن؛ تضاد طنزآمیز با Ironically بیان می‌شود.',
              ],
              ['Ostensibly', 'ostensibly یعنی «در ظاهر» که اینجا معنا ندارد.'],
            ],
            'از قضا، فیلم مستقل و کم‌هزینه‌ی آرام در نهایت از همه‌ی مجموعه‌های تابستانی پرفروش‌تر شد.',
          ),
          g(
            'g5',
            '___ the film above derivative courtroom dramas is its restrained cinematography.',
            'What elevates',
            [
              ['What elevating', 'بند What به فعل صرف‌شده نیاز دارد: What elevates.'],
              ['Which elevates', 'در آغاز جمله‌ی شکافته‌ی ارزیابانه What می‌آید، نه Which.'],
              ['That elevates', 'برای «آنچه فیلم را ارتقا می‌دهد» What elevates درست است.'],
            ],
            'آنچه فیلم را فراتر از درام‌های دادگاهی تقلیدی می‌برد، فیلم‌برداری خویشتن‌دارانه‌ی آن است.',
          ),
          g(
            'g6',
            '___ the otherwise compelling thriller falters is its rushed, overwrought finale.',
            'Where',
            [
              ['Which', 'الگوی قاب‌بندی نقطه‌ی ضعف در نقد Where X falters is… است.'],
              ['That', 'That در آغاز جمله معنای «جایی که اثر می‌لنگد» را نمی‌سازد.'],
              ['Why', 'چراییِ افت مطرح نیست، بلکه مکان/بخش افت (پرده‌ی پایانی) مطرح است: Where.'],
            ],
            'جایی که این تریلرِ در کل گیرا می‌لنگد، پرده‌ی پایانی شتاب‌زده و اغراق‌شده‌ی آن است.',
          ),
          g(
            'g7',
            '___, the director resists sentimental speeches and trusts the actors’ silences.',
            'Refreshingly',
            [
              ['Refreshing', 'در ابتدای جمله به‌عنوان قید نظر، Refreshingly لازم است.'],
              ['Purportedly', 'اینجا داوری تحسین‌آمیز منتقد است، نه فاصله‌گذاری از یک ادعا.'],
              ['Ostensibly', 'تضاد ظاهر و باطن وجود ندارد؛ Refreshingly دقیق است.'],
            ],
            'به‌طرزی خوشایند و تازه، کارگردان در برابر سخنرانی‌های احساساتی مقاومت می‌کند و به سکوت بازیگران اعتماد دارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-softening',
      'gapfill',
      meta(
        'نرم‌سازی دیپلماتیک در نقد',
        'ساختار مؤدبانه و حرفه‌ای را برای پیشنهاد و مخالفت انتخاب کن.',
        ['grammar', 'en-c12-diplomatic-softening'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It might be worth ___ the second-act pacing before we lock the edit.',
            'reconsidering',
            [
              ['to reconsider', 'بعد از worth همیشه فعل با -ing می‌آید: worth reconsidering.'],
              ['reconsider', 'فعل ساده پس از worth نادرست است.'],
              ['reconsidered', 'اسم مفعول اینجا درست نیست؛ شکل -ing لازم است.'],
            ],
            'شاید بد نباشد پیش از قفل کردن تدوین، در ریتم پرده‌ی دوم بازنگری کنیم.',
          ),
          g(
            'g2',
            'I was ___ if we could soften the background score during the confession scene.',
            'wondering',
            [
              ['wonder', 'پس از I was برای درخواست دیپلماتیک شکل استمراری wondering می‌آید.'],
              ['wondered', 'I was wondered مجهول و نادرست است.'],
              ['to wonder', 'الگوی ثابت درخواست مؤدبانه I was wondering if… است.'],
            ],
            'داشتم فکر می‌کردم آیا می‌توانیم موسیقی پس‌زمینه را در صحنه‌ی اعتراف ملایم‌تر کنیم.',
          ),
          g(
            'g3',
            'With respect, I’d ___ to differ on whether the twist feels contrived.',
            'beg',
            [
              ['begging', 'بعد از I’d (= I would) فعل ساده می‌آید: beg.'],
              ['ask', 'اصطلاح ثابت دیپلماتیک I’d beg to differ است، نه ask to differ.'],
              ['begged', 'بعد از would شکل گذشته نمی‌آید.'],
            ],
            'با احترام، در این باره که آیا چرخش داستانی ساختگی است نظر متفاوتی دارم.',
          ),
          g(
            'g4',
            'I’m not ___ convinced that the subplot adds nuance to the main character.',
            'entirely',
            [
              ['entire', 'پیش از صفت/اسم مفعول convinced قید لازم است: entirely.'],
              [
                'slightly',
                'not slightly convinced ترکیب طبیعی نیست؛ عبارت رایج not entirely convinced است.',
              ],
              ['hardly', 'not و hardly دو نفی کنار هم می‌سازند که نادرست است.'],
            ],
            'کاملاً قانع نشده‌ام که خط داستانی فرعی ظرافتی به شخصیت اصلی بیفزاید.',
          ),
          g(
            'g5',
            'While the cinematography is remarkable, the exposition feels ___ heavy-handed.',
            'somewhat',
            [
              ['somehow', 'somehow یعنی «به‌نحوی»، نه «تا حدی» (somewhat).'],
              ['somewhere', 'somewhere مربوط به مکان است.'],
              ['somewhatly', 'چنین واژه‌ای وجود ندارد؛ خود somewhat قید است.'],
            ],
            'در حالی که فیلم‌برداری چشمگیر است، مقدمه‌چینی تا حدی سنگین و گل‌درشت حس می‌شود.',
          ),
          g(
            'g6',
            'Would you ___ my suggesting an alternative cut for the opening montage?',
            'mind',
            [
              ['bother', 'برای اجازه‌ی مؤدبانه در نقد، Would you mind + -ing ساختار ثابت است.'],
              [
                'care',
                'Would you care معمولاً با to می‌آید و برای پیشنهاد است، نه اجازه‌گرفتن با -ing.',
              ],
              ['minding', 'بعد از Would you فعل ساده می‌آید: mind.'],
            ],
            'اشکالی ندارد برش جایگزینی برای مونتاژ آغازین پیشنهاد بدهم؟',
          ),
          g(
            'g7',
            'The finale strikes me as a ___ overwrought compared with the quiet first hour.',
            'touch',
            [
              ['touching', 'عبارت تعدیل‌کننده a touch + صفت است («کمی / اندکی»).'],
              ['touched', 'a touched overwrought نادرست است؛ اسم مفرد touch می‌آید.'],
              ['few', 'a few پیش از صفت نمی‌آید، بلکه پیش از اسم جمع قابل‌شمارش می‌آید.'],
            ],
            'پرده‌ی پایانی در مقایسه با ساعت اولِ آرام، به نظرم کمی اغراق‌شده می‌آید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با زبان نقد',
        'واژه‌ها را مرتب کن تا نقدی دقیق و محترمانه بسازی.',
        ['grammar', 'en-c12-evaluative-language'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'به‌طرزی گویا، کارگردان فصل پایانی را از فیلم‌نامه حذف کرد.',
            [
              'Tellingly,',
              'the',
              'director',
              'omitted',
              'the',
              'final',
              'chapter',
              'from',
              'the',
              'script.',
            ],
            { extra: ['Telling,'] },
          ),
          sent('s2', 'در ظاهر کمدی است، اما نمایش به سوگ می‌پردازد.', [
            'Ostensibly',
            'a',
            'comedy,',
            'the',
            'play',
            'examines',
            'grief.',
          ]),
          sent(
            's3',
            'شاید بد نباشد در ریتم پرده‌ی دوم بازنگری کنیم.',
            ['It', 'might', 'be', 'worth', 'reconsidering', 'the', 'pacing', 'in', 'act', 'two.'],
            { extra: ['to'] },
          ),
          sent('s4', 'با احترام، درباره‌ی موسیقی متن نظر متفاوتی دارم.', [
            'With',
            'respect,',
            'I’d',
            'beg',
            'to',
            'differ',
            'on',
            'the',
            'score.',
          ]),
          sent(
            's5',
            'کاملاً قانع نشده‌ام که این چرخش داستانی جواب بدهد.',
            ['I’m', 'not', 'entirely', 'convinced', 'that', 'this', 'twist', 'works.'],
            { extra: ['entire'] },
          ),
          sent('s6', 'جایی که فیلم‌نامه می‌لنگد، پرده‌ی پایانی شتاب‌زده‌ی آن است.', [
            'Where',
            'the',
            'screenplay',
            'falters',
            'is',
            'its',
            'rushed',
            'finale.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز نقد و دیپلماسی',
        'درست یا غلط؟',
        ['grammar', 'en-c12-diplomatic-softening'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «It might be worth trimming the opening scene.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «It might be worth to trim the opening scene.» درست است.',
            false,
            'بعد از worth همیشه شکل -ing می‌آید: worth trimming.',
          ),
          tf(
            'b3',
            'قید «Ostensibly» یعنی «در ظاهر» و معمولاً مقدمه‌ی یک تضاد با واقعیت اثر است.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «Telling, no critic praised the finale.» درست است.',
            false,
            'در آغاز جمله به‌عنوان قید نظر باید Tellingly به کار برود، نه صفت Telling.',
          ),
          tf(
            'b5',
            'عبارت «With respect, I’d beg to differ.» روشی مؤدبانه و رسمی برای مخالفت است.',
            true,
          ),
          tf(
            'b6',
            'قید «Purportedly» یعنی منتقد صددرصد مطمئن است که ادعای فیلم حقیقت دارد.',
            false,
            'purportedly یعنی «بنابر ادعا» و نشان‌دهنده‌ی فاصله‌گذاری و تردید منتقد است.',
          ),
          tf(
            'b7',
            'در «I was wondering if we might cut a line…» زمان گذشته برای ایجاد فاصله‌ی مؤدبانه است.',
            true,
          ),
          tf(
            'b8',
            'جمله‌ی «I’m not entire convinced by the subplot.» درست است.',
            false,
            'پیش از convinced قید entirely لازم است: I’m not entirely convinced.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'اتاق تدوین فیلم',
        'با کارگردان درباره‌ی برش نهایی فیلم با لحنی حرفه‌ای و سازنده گفت‌وگو کن.',
        ['communication', 'cinema-creativity'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'editing-suite',
            title: 'بازبینی نسخه‌ی اولیه در اتاق تدوین',
            emoji: '🎬',
            setting:
              'پس از تماشای نسخه‌ی تدوین‌شده با کارگردان درباره‌ی تغییرات احتمالی گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Nadia',
                'Be honest—what did you make of the ten-minute prologue?',
                'راستش را بگو—نظرت درباره‌ی پیش‌درآمد ده‌دقیقه‌ای چه بود؟',
              ),
              you(
                'The cinematography is striking, though it might be worth trimming two minutes.',
                [
                  'The cinematography is striking, though it might be worth to trim two minutes.',
                  'بعد از worth شکل -ing می‌آید: worth trimming.',
                ],
                [
                  'The cinematography is striking, though you must cut it immediately.',
                  'این پاسخ خیلی تند و غیرحرفه‌ای است؛ نرم‌سازی دیپلماتیک بهتر است.',
                ],
              ),
              say(
                'Nadia',
                'What about the courtroom twist in act three? I felt it gave the finale real punch.',
                'درباره‌ی چرخش داستانی دادگاه در پرده‌ی سوم چطور؟ حس کردم به پایان ضربه‌ی خوبی داد.',
              ),
              you(
                'With respect, I’d beg to differ—it feels somewhat contrived right now.',
                [
                  'With respect, I’d begging to differ—it feels somewhat contrived.',
                  'بعد از I’d (= I would) شکل ساده‌ی فعل می‌آید: beg.',
                ],
                [
                  'With respect, I’d ask to differ—it feels somehow contrived.',
                  'اصطلاح ثابت I’d beg to differ است و برای «تا حدی» somewhat می‌آید.',
                ],
              ),
              say(
                'Nadia',
                'Fair enough. How would you sum up the film’s real genre for the festival notes?',
                'منصفانه است. برای یادداشت جشنواره ژانر واقعی فیلم را چطور خلاصه می‌کنی؟',
              ),
              you(
                'Ostensibly a crime thriller, it works best as a nuanced family satire.',
                [
                  'Ostensible a crime thriller, it works best as a nuanced family satire.',
                  'در آغاز جمله قید Ostensibly لازم است، نه صفت Ostensible.',
                ],
                [
                  'Purportedly a crime thriller, it works best as a nuanced family satire.',
                  'برای تضاد «در ظاهر X اما در عمل Y» قید Ostensibly دقیق‌تر از Purportedly است.',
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
        'چالش: زبان نقد و ارزیابی',
        'همه‌ی واژگان سینما و ساختارهای نقد این درس را بسنج.',
        ['vocabulary', 'cinema-creativity'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'derivative', 'تقلیدی و فاقد اصالت', [
            'گیرا و قانع‌کننده',
            'ظریف و چندلایه',
            'تأمل‌برانگیز',
          ]),
          qs('c2', 'overwrought', 'اغراق‌شده و پرطمطراق', [
            'خشک و غیرطبیعی',
            'آرام و خویشتن‌دار',
            'تازه و خوشایند',
          ]),
          q(
            'c3',
            '___, the director refused to answer any questions about the reshoots.',
            'Tellingly',
            ['Telling', 'Ostensible', 'Refreshingly'],
          ),
          q('c4', 'It might be worth ___ the subplot before shooting begins.', 'tightening', [
            'to tighten',
            'tighten',
            'tightened',
          ]),
          q(
            'c5',
            '___ a romantic comedy, the script is actually a sharp critique of fame.',
            'Ostensibly',
            ['Ostensible', 'Purported', 'Remarkable'],
          ),
          qs('c6', 'pacing', 'ریتم و ضرب‌آهنگ اثر', [
            'فیلم‌برداری هنری',
            'موسیقی متن',
            'خط داستانی فرعی',
          ]),
          q('c7', 'I’m not ___ convinced that the voiceover elevates the finale.', 'entirely', [
            'entire',
            'hardly',
            'slightly',
          ]),
          q(
            'c8',
            'I was ___ if we might test a quieter score for the closing credits.',
            'wondering',
            ['wonder', 'wondered', 'to wonder'],
          ),
        ],
      },
    ),
  ],
};
