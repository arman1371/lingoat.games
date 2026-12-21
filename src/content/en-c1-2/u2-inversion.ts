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

const U = 'en-c1-2-inversion';

const literaryList = vocabList(U, 'ادبیات و روایت', [
  ['manuscript', 'نسخه‌ی خطی', '📜'],
  ['prologue', 'پیش‌درآمد داستان', '📖'],
  ['epilogue', 'پایان‌بندی، مؤخره', '🔚'],
  ['archivist', 'بایگان، مسئول آرشیو', '🗂️'],
  ['anthology', 'گلچین آثار ادبی', '📚'],
  ['allegory', 'تمثیل ادبی', '🎭'],
  ['narrator', 'راوی', '🎙️'],
  ['prose', 'نثر', '✒️'],
  ['sequel', 'دنباله‌ی کتاب یا فیلم', '🔁'],
  ['predecessor', 'سلف، پیشینی', '⏮️'],
  ['trilogy', 'سه‌گانه', '3️⃣'],
  ['catalogue', 'فهرست منظم کتاب‌ها', '📋'],
]);

const sceneList = vocabList(U, 'مکان، حرکت و فضاسازی', [
  ['courtyard', 'حیاط مرکزی', '🏛️'],
  ['archway', 'طاق‌نما', '⛩️'],
  ['spire', 'مناره، برج مخروطی', '🗼'],
  ['cliffside', 'دامنه‌ی صخره', '⛰️'],
  ['velvet', 'مخمل', '🧵'],
  ['cottage', 'کلبه‌ی روستایی', '🏡'],
  ['enclosed', 'پیوست‌شده در پاکت یا نامه', '✉️'],
  ['flinch', 'جا خوردن، تکان عصبی خوردن', '😬'],
  ['captivate', 'مجذوب کردن', '✨'],
  ['unravel', 'باز شدن گره یا از هم پاشیدن', '🧶'],
  ['dusk', 'گرگ‌ومیش غروب', '🌆'],
  ['threshold', 'آستانه‌ی در', '🚪'],
]);

const all = [...literaryList, ...sceneList];

export const inversion: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 2,
    title: 'Place, Movement & Style',
    subtitle:
      'وارونگی مکانی و سبکی: On the hill stood…، Out rushed…، Here he comes، as did… و than were…',
    emoji: '📖',
    goals: [
      'با وارونگی مکانی و حرکتی فضاسازی ادبی و زنده بسازم',
      'استثنای ضمیر را در Here he comes و Away they ran رعایت کنم',
      'با Attached is… و Enclosed are… مکاتبه‌ی رسمی بنویسم',
      'وارونگی مقایسه‌ای را پس از as، than، so و neither در نثر رسمی به کار ببرم',
    ],
    grammar: [
      'locative & directional inversion (Here comes…, Out rushed…, On the hill stood…, pronoun exception)',
      'comparative & stylistic inversion (as did…, than were…, so does…, neither did…, Little did…)',
    ],
    vocabFields: ['ادبیات و روایت', 'مکان، حرکت و فضاسازی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'literature-reading', {
      a: {
        title: 'ادبیات و روایت',
        description: 'واژگان کتاب، نسخه و ساختار روایت.',
        words: literaryList,
      },
      b: {
        title: 'مکان، حرکت و فضاسازی',
        description: 'کلمه‌هایی برای توصیف صحنه‌های داستانی و حرکت.',
        words: sceneList,
      },
      listen: [
        'manuscript',
        'prologue',
        'epilogue',
        'archivist',
        'anthology',
        'allegory',
        'courtyard',
        'threshold',
      ],
      spell: [
        ['unscramble', 'manuscript', 'نسخه‌ی خطی', '📜'],
        ['unscramble', 'allegory', 'تمثیل ادبی', '🎭'],
        ['type', 'epilogue', 'پایان‌بندی، مؤخره', '🔚'],
        ['type', 'archivist', 'بایگان، مسئول آرشیو', '🗂️'],
        ['type', 'courtyard', 'حیاط مرکزی', '🏛️'],
        ['type', 'threshold', 'آستانه‌ی در', '🚪'],
      ],
    }),

    activity(
      U,
      'sort-inversion',
      'sortit',
      meta(
        'وارونگی درست یا نادرست؟',
        'ببین در هر جمله وارونگی مکانی یا ضمیری درست رعایت شده یا نه.',
        ['grammar', 'en-c12-locative-inversion'],
        1,
        3,
      ),
      {
        instruction: 'آیا ترتیب کلمه‌ها در این جمله درست است؟',
        buckets: [
          { id: 'natural', label: 'درست و طبیعی', emoji: '✅' },
          { id: 'wrong', label: 'نادرست (خطای وارونگی)', emoji: '❌' },
        ],
        items: cards('c', [
          [
            'At the top of the cliffside stood a stone cottage.',
            'natural',
            'بر فراز دامنه‌ی صخره کلبه‌ای سنگی قرار داشت.',
          ],
          [
            'Here comes he with the lost manuscript.',
            'wrong',
            'با فاعل ضمیر (he) وارونه نمی‌شود: Here he comes.',
          ],
          [
            'Out rushed the readers into the sunlit courtyard.',
            'natural',
            'خوانندگان به سمت حیاط آفتابی بیرون هجوم بردند.',
          ],
          [
            'On the hill did stand an ancient spire.',
            'wrong',
            'در وارونگی مکانی did اضافه نمی‌کنیم: On the hill stood…',
          ],
          ['There she goes past the archway.', 'natural', 'او از کنار طاق‌نما می‌گذرد.'],
          [
            'Away ran they before dusk fell.',
            'wrong',
            'وقتی فاعل ضمیر (they) است، ترتیب عادی می‌آید: Away they ran.',
          ],
          [
            'Attached is the revised prologue for your review.',
            'natural',
            'پیش‌درآمد بازنویسی‌شده برای بررسی شما پیوست است.',
          ],
          [
            'Enclosed are the signed anthology contract.',
            'wrong',
            'contract مفرد است و فعل باید مفرد باشد: Enclosed is…',
          ],
          [
            'Standing by the threshold was the elderly archivist.',
            'natural',
            'کنار آستانه‌ی در بایگان سالخورده ایستاده بود.',
          ],
          [
            'Down did fall the heavy velvet curtain.',
            'wrong',
            'در وارونگی حرکتی did نمی‌آید: Down fell the heavy velvet curtain.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-locative',
      'gapfill',
      meta(
        'وارونگی مکانی و حرکتی',
        'فعل و ترتیب درست را بعد از مکان، جهت یا Here/There انتخاب کن.',
        ['grammar', 'en-c12-locative-inversion'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Beyond the stone archway ___ a quiet courtyard shaded by cypress trees.',
            'lay',
            [
              ['did lie', 'در وارونگی مکانی خود فعل اصلی می‌آید و did لازم نیست.'],
              ['lain', 'lain اسم مفعول است و بدون had/has فعل جمله نمی‌شود.'],
              ['lied', 'گذشته‌ی lie به معنی «قرار داشتن» lay است؛ lied یعنی دروغ گفت.'],
            ],
            'آنسوی طاق‌نمای سنگی حیاطی آرام در سایه‌ی سروها قرار داشت.',
          ),
          g(
            'g2',
            'Here ___ with the rare anthology we searched for all week.',
            'she comes',
            [
              ['comes she', 'وقتی فاعل ضمیر است (she)، وارونگی انجام نمی‌شود: Here she comes.'],
              ['does she come', 'بعد از Here از فعل کمکی does استفاده نمی‌کنیم.'],
              ['is coming she', 'با ضمیر فاعل پیش از فعل می‌آید و اینجا حال ساده طبیعی‌تر است.'],
            ],
            'او با همان گلچین نایابی که تمام هفته دنبالش بودیم آمد.',
          ),
          g(
            'g3',
            'Out ___ the children as soon as the bell echoed through the lane.',
            'rushed',
            [
              ['did rush', 'در وارونگی جهت با اسم (the children) خود فعل حرکتی می‌آید بدون did.'],
              ['rushing', 'وجه وصفی بدون فعل اصلی جمله را کامل نمی‌کند.'],
              ['were rushed', 'بچه‌ها خودشان بیرون دویدند؛ شکل مجهول معنا را عوض می‌کند.'],
            ],
            'به محض اینکه صدای زنگ در کوچه پیچید، بچه‌ها بیرون دویدند.',
          ),
          g(
            'g4',
            '___ two signed copies of the sequel for the museum archive.',
            'Enclosed are',
            [
              ['Enclosed is', 'فاعل two signed copies جمع است؛ پس فعل are لازم است.'],
              ['Enclosing are', 'نسخه‌ها پیوست شده‌اند (مفعولی)، پس Enclosed درست است.'],
              ['Are enclosed', 'ابتدا وجه وصفی Enclosed می‌آید و سپس فعل be: Enclosed are.'],
            ],
            'دو نسخه‌ی امضاشده از دنباله‌ی کتاب برای آرشیو موزه پیوست شده است.',
          ),
          g(
            'g5',
            'At the threshold of the library ___ a tall bronze lantern.',
            'hung',
            [
              ['did hang', 'در وارونگی مکانی did اضافه نمی‌کنیم؛ خود فعل hung می‌آید.'],
              ['hanged', 'برای آویزان بودن اشیا گذشته‌ی hang می‌شود hung (نه hanged).'],
              ['hanging', 'جمله به فعل صرف‌شده نیاز دارد.'],
            ],
            'در آستانه‌ی کتابخانه فانوس برنزی بلندی آویزان بود.',
          ),
          g(
            'g6',
            'Up into the dusk ___ a flock of swifts above the spire.',
            'soared',
            [
              ['did soar', 'در وارونگی حرکتی فعل اصلی مستقیماً می‌آید بدون did.'],
              ['soaring', 'فعل صرف‌شده لازم است، نه -ing.'],
              ['was soared', 'soar فعل لازم است و مجهول نمی‌شود.'],
            ],
            'گله‌ای از پرستوها در گرگ‌ومیش غروب بر فراز مناره اوج گرفتند.',
          ),
          g(
            'g7',
            'There ___ the last train out of the valley—we’ll have to stay the night.',
            'goes',
            [
              ['go', 'فاعل the last train مفرد است؛ پس goes.'],
              ['it goes', 'وقتی فاعل اسمی (the last train) هست، دیگر it نمی‌آوریم.'],
              ['does go', 'بعد از There فعل کمکی does نمی‌آید.'],
            ],
            'آخرین قطار هم از دره رفت؛ مجبوریم شب را بمانیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-comparative',
      'gapfill',
      meta(
        'as did…، than were…، so و Little',
        'وارونگی مقایسه‌ای و سبکی را در نثر رسمی کامل کن.',
        ['grammar', 'en-c12-comparative-inversion'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Her debut novel captivated critics across Europe, ___ its quiet epilogue.',
            'as did',
            [
              ['as was', 'فعل جمله‌ی اول captivated (گذشته‌ی ساده) است؛ پس فعل کمکی did لازم است.'],
              ['like did', 'برای وارونگی مقایسه‌ای از as استفاده می‌کنیم، نه like.'],
              ['so did', 'بدون and، برای پیوند بند مقایسه‌ای پس از ویرگول as did درست است.'],
            ],
            'نخستین رمان او منتقدان سراسر اروپا را مجذوب کرد، همان‌طور که مؤخره‌ی آرام آن.',
          ),
          g(
            'g2',
            'Fewer letters survived the fire ___ in the original catalogue.',
            'than were listed',
            [
              ['than listed', 'نامه‌ها فهرست شده بودند (مجهول)، پس were listed لازم است.'],
              ['as were listed', 'بعد از صفت تفضیلی Fewer حرف ربط than می‌آید، نه as.'],
              ['than was listed', 'مرجع letters جمع است؛ پس فعل جمع were لازم است.'],
            ],
            'نامه‌های کمتری از آنچه در فهرست اصلی ثبت شده بود از آتش‌سوزی جان سالم به در بردند.',
          ),
          g(
            'g3',
            'The prologue establishes an eerie mood, and ___ the opening chapter.',
            'so does',
            [
              ['so is', 'فعل اول establishes (حال ساده) است؛ پس فعل کمکی does لازم است.'],
              ['neither does', 'جمله‌ی اول مثبت است؛ پس so می‌آید نه neither.'],
              ['as does', 'بعد از and از so does استفاده می‌کنیم.'],
            ],
            'پیش‌درآمد فضایی وهم‌آلود می‌سازد و فصل آغازین نیز همین‌طور.',
          ),
          g(
            'g4',
            'The narrator never revealed his motive, ___ his silent companion.',
            'nor did',
            [
              ['so did', 'جمله‌ی اول منفی است (never)؛ پس nor / neither لازم است.'],
              ['nor was', 'فعل اول revealed (گذشته‌ی ساده) است؛ پس did می‌آید.'],
              ['or did', 'برای تداوم نفی با وارونگی، nor did درست است.'],
            ],
            'راوی هرگز انگیزه‌اش را فاش نکرد و همراه خاموشش نیز چنین نکرد.',
          ),
          g(
            'g5',
            'Little ___ the archivist suspect that the margins held a coded diary.',
            'did',
            [
              ['was', 'با فعل ساده‌ی suspect فعل کمکی did لازم است، نه was.'],
              ['had', 'بعد از had اسم مفعول (suspected) می‌آید، اما اینجا suspect ساده است.'],
              ['does', 'ادامه‌ی جمله در گذشته است (held)؛ پس did هماهنگ است.'],
            ],
            'بایگان اصلاً گمان نمی‌برد که حاشیه‌ها حاوی یک دفترچه‌ی رمزنگاری‌شده باشد.',
          ),
          g(
            'g6',
            'The second edition sold far more copies ___ by the publisher.',
            'than had been anticipated',
            [
              [
                'than had anticipated',
                'نسخه‌ها پیش‌بینی شده بودند (مجهول)، نه اینکه خودشان پیش‌بینی کرده باشند.',
              ],
              ['that had been anticipated', 'بعد از more copies حرف ربط than می‌آید.'],
              ['than were anticipating', 'ساختار معلوم استمراری با by the publisher هم‌خوان نیست.'],
            ],
            'چاپ دوم نسخه‌های بسیار بیشتری از آنچه ناشر پیش‌بینی کرده بود فروخت.',
          ),
          g(
            'g7',
            'Her prose is spare and musical, ___ her late translations.',
            'as are',
            [
              ['as is', 'فاعل بعدی her late translations جمع است؛ پس are لازم است.'],
              ['as do', 'فعل جمله‌ی اول is (فعل be) است؛ پس are می‌آید نه do.'],
              ['so are', 'بدون and، پس از ویرگول as are ساختار استاندارد است.'],
            ],
            'نثر او موجز و آهنگین است، همان‌طور که ترجمه‌های متأخرش.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با وارونگی سبکی',
        'واژه‌ها را مرتب کن تا جمله‌ای ادبی و دقیق بسازی.',
        ['grammar', 'en-c12-locative-inversion'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'بر فراز تپه کلبه‌ای سنگی قرار داشت.',
            ['On', 'the', 'hill', 'stood', 'a', 'stone', 'cottage.'],
            { extra: ['did'] },
          ),
          sent('s2', 'او با نسخه‌ی خطی در دست آمد.', [
            'Here',
            'he',
            'comes',
            'with',
            'the',
            'manuscript.',
          ]),
          sent(
            's3',
            'فهرست بازبینی‌شده به این ایمیل پیوست است.',
            ['Attached', 'is', 'the', 'revised', 'catalogue.'],
            { extra: ['are'] },
          ),
          sent(
            's4',
            'رمان تحسین شد، همان‌طور که دنباله‌اش.',
            ['The', 'novel', 'won', 'praise,', 'as', 'did', 'its', 'sequel.'],
            { extra: ['was'] },
          ),
          sent(
            's5',
            'راوی اصلاً از خطر پیش رو خبر نداشت.',
            ['Little', 'did', 'the', 'narrator', 'know', 'about', 'the', 'danger.'],
            { extra: ['knew'] },
          ),
          sent('s6', 'نسخه‌های کمتری از آنچه انتظار می‌رفت باقی ماند.', [
            'Fewer',
            'copies',
            'survived',
            'than',
            'were',
            'expected.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز وارونگی مکانی و سبکی',
        'درست یا غلط؟',
        ['grammar', 'en-c12-comparative-inversion'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «On the hill stood a watchtower.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Here comes she at last.» درست است.',
            false,
            'با فاعل ضمیر (she) وارونگی انجام نمی‌شود: Here she comes at last.',
          ),
          tf('b3', 'جمله‌ی «The first book succeeded, as did its sequel.» درست است.', true),
          tf(
            'b4',
            'در وارونگی مکانی مثل «Out rushed the crowd» باید فعل کمکی did اضافه کنیم.',
            false,
            'در وارونگی مکانی و حرکتی خود فعل اصلی می‌آید بدون do/does/did.',
          ),
          tf('b5', 'جمله‌ی «More manuscripts survived than were listed.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «She never flinched, and so did her brother.» درست است.',
            false,
            'never منفی است؛ پس باید بگوییم and neither did her brother.',
          ),
          tf('b7', 'جمله‌ی «Attached is the signed agreement.» درست است.', true),
          tf(
            'b8',
            'جمله‌ی «Little did they suspected what lay ahead.» درست است.',
            false,
            'بعد از did شکل ساده‌ی فعل می‌آید: Little did they suspect.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'در کتابخانه‌ی نسخ خطی',
        'با مسئول آرشیو درباره‌ی نمایشگاه کتاب و نثر یک رمان گفت‌وگو کن.',
        ['communication', 'literature-reading'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'archive',
            title: 'بازدید از آرشیو ادبی',
            emoji: '📚',
            setting: 'در تالار نسخ خطی با بایگان درباره‌ی نمایشگاه جدید حرف می‌زنی.',
            turns: [
              say(
                'Clara',
                'Wait—is that the chief curator walking through the archway now?',
                'صبر کن—آیا آن سرپرست ارشد است که الان دارد از طاق‌نما رد می‌شود؟',
              ),
              you(
                'Yes, here he comes with the nineteenth-century anthology.',
                [
                  'Yes, here comes he with the nineteenth-century anthology.',
                  'وقتی فاعل ضمیر (he) است، وارونگی نداریم: here he comes.',
                ],
                [
                  'Yes, here does he come with the nineteenth-century anthology.',
                  'بعد از here فعل کمکی does به کار نمی‌رود.',
                ],
              ),
              say(
                'Clara',
                'Her opening lecture drew a huge crowd last autumn.',
                'سخنرانی افتتاحیه‌ی او پاییز گذشته جمعیت زیادی کشاند.',
              ),
              you(
                'Indeed, as did her seminar on literary allegory.',
                [
                  'Indeed, as was her seminar on literary allegory.',
                  'فعل جمله‌ی قبل drew (گذشته‌ی ساده) است؛ پس as did درست است.',
                ],
                [
                  'Indeed, like did her seminar on literary allegory.',
                  'در وارونگی مقایسه‌ای از as استفاده می‌کنیم، نه like.',
                ],
              ),
              say(
                'Clara',
                'Did you send the catalogue notes to the printers?',
                'یادداشت‌های فهرست را برای چاپخانه فرستادی؟',
              ),
              you(
                'Yes—I wrote “Attached is the final prologue” and sent it before dusk.',
                [
                  'Yes—I wrote “Attached are the final prologue” and sent it.',
                  'the final prologue مفرد است؛ پس Attached is درست است.',
                ],
                [
                  'Yes—I wrote “Attaching is the final prologue” and sent it.',
                  'برای پیوست کردن در نامه از وجه وصفی مفعولی Attached is استفاده می‌کنیم.',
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
        'چالش: وارونگی مکانی و سبکی',
        'همه‌ی واژگان و الگوهای این درس را بسنج.',
        ['vocabulary', 'literature-reading'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'predecessor', 'سلف، پیشینی', ['راوی', 'بایگان', 'تمثیل ادبی']),
          qs('c2', 'unravel', 'باز شدن گره یا از هم پاشیدن', [
            'مجذوب کردن',
            'جا خوردن',
            'پیوست شدن',
          ]),
          q('c3', 'In the corner of the courtyard ___ an ancient olive tree.', 'stood', [
            'did stand',
            'standing',
            'was stood',
          ]),
          q('c4', 'Look—there ___ at the end of the platform!', 'she goes', [
            'goes she',
            'does she go',
            'go she',
          ]),
          q('c5', 'The trilogy impressed reviewers, ___ the stage adaptation.', 'as did', [
            'as was',
            'like did',
            'neither did',
          ]),
          qs('c6', 'dusk', 'گرگ‌ومیش غروب', ['آستانه‌ی در', 'مناره', 'طاق‌نما']),
          q(
            'c7',
            'More notebooks were recovered ___ in the old inventory.',
            'than had been recorded',
            ['as had been recorded', 'than had recorded', 'than was recorded'],
          ),
          q('c8', 'Little ___ the editor realise how famous the prologue would become.', 'did', [
            'was',
            'had',
            'does',
          ]),
        ],
      },
    ),
  ],
};
