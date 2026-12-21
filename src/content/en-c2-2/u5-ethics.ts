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

const U = 'en-c2-2-ethics';

const philosophyList = vocabList(U, 'فلسفه و استدلال اخلاقی', [
  ['premise', 'مقدمه‌ی استدلال', '🧱'],
  ['syllogism', 'قیاس منطقی', '🔺'],
  ['fallacy', 'مغالطه در استدلال', '⚠️'],
  ['axiom', 'اصل بدیهی و پذیرفته‌شده', '📐'],
  ['epistemology', 'معرفت‌شناسی', '🧠'],
  ['utilitarianism', 'سودگرایی اخلاقی', '⚖️'],
  ['deontology', 'وظیفه‌گرایی اخلاقی', '📜'],
  ['altruism', 'نوع‌دوستی و ایثار', '🤝'],
  ['autonomy', 'خودمختاری اخلاقی و فردی', '🧭'],
  ['moral agency', 'عاملیت و مسئولیت اخلاقی', '👤'],
  ['conscience', 'وجدان اخلاقی', '💡'],
  ['dilemma', 'دوراهی دشوار اخلاقی', '🔀'],
]);

const logicList = vocabList(U, 'پیوندهای منطقی و فلسفی', [
  ['ergo', 'بنابراین (نتیجه‌ی منطقی)', '➡️'],
  ['ipso facto', 'به‌خودی‌خود، در نتیجه‌ی همین امر', '🔗'],
  ['a priori', 'پیشینی، پیش از تجربه', '🧩'],
  ['a posteriori', 'پسینی، مبتنی بر تجربه', '🔬'],
  ['vis-à-vis', 'در قبال، نسبت به', '🪞'],
  ['conversely', 'برعکس، در جهت مقابل', '🔄'],
  ['by the same token', 'به همان قیاس و دلیل', '🪙'],
  ['that is to say', 'یعنی، به بیان دقیق‌تر', '💬'],
  ['mutatis mutandis', 'با اعمال تغییرات لازم', '🛠️'],
  ['counterfactual', 'خلاف واقع، شرطی فرضی', '🌌'],
  ['inference', 'استنتاج منطقی', '🔎'],
  ['fallible', 'خطاپذیر', '📉'],
]);

const all = [...philosophyList, ...logicList];

export const ethics: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 5,
    title: 'Philosophy & Ethics',
    subtitle: 'استدلال فلسفی و اخلاقی: پیوندهای منطقی دقیق و زنجیره‌های شرطی خلاف واقع',
    emoji: '🧠',
    goals: [
      'واژگان بنیادین فلسفه و اخلاق مثل premise، fallacy، deontology و utilitarianism را دقیق به کار ببرم',
      'پیوندهای منطقی مانند ergo، ipso facto، a priori، vis-à-vis و mutatis mutandis را درست بنویسم و نشانه‌گذاری کنم',
      'زنجیره‌های شرطی خلاف واقع (Even had …، Were it to have …، Had it not been for …) را بدون if بسازم',
      'اعتبار استنتاج‌های اخلاقی و آزمون‌های فکری را در گفت‌وگو و نوشتار تحلیل کنم',
    ],
    grammar: [
      'logical & philosophical connectors: ergo, ipso facto, a priori, vis-à-vis, conversely, by the same token, mutatis mutandis',
      'counterfactual chains: Even had …, Were … to have …, What if … were to …, Had it not been for …',
    ],
    vocabFields: ['فلسفه و استدلال اخلاقی', 'پیوندهای منطقی و فلسفی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-civic', {
      a: {
        title: 'فلسفه و استدلال اخلاقی',
        description: 'مفاهیم کلیدی اخلاق هنجاری، منطق و معرفت‌شناسی.',
        words: philosophyList,
      },
      b: {
        title: 'پیوندهای منطقی و فلسفی',
        description: 'اصطلاحات لاتین و قیدهای پیوندی برای استدلال دقیق.',
        words: logicList,
      },
      listen: [
        'syllogism',
        'fallacy',
        'epistemology',
        'deontology',
        'altruism',
        'autonomy',
        'conversely',
        'inference',
      ],
      spell: [
        ['unscramble', 'fallacy', 'مغالطه در استدلال', '⚠️'],
        ['unscramble', 'altruism', 'نوع‌دوستی و ایثار', '🤝'],
        ['type', 'premise', 'مقدمه‌ی استدلال', '🧱'],
        ['type', 'autonomy', 'خودمختاری اخلاقی و فردی', '🧭'],
        ['type', 'inference', 'استنتاج منطقی', '🔎'],
        ['type', 'fallible', 'خطاپذیر', '📉'],
      ],
    }),

    activity(
      U,
      'sort-connectors',
      'sortit',
      meta(
        'کارکرد پیوندهای منطقی',
        'هر جمله را بر اساس نقش پیوند منطقی در دسته‌ی درست بگذار.',
        ['grammar', 'en-c22-logical-connectors'],
        1,
        3,
      ),
      {
        instruction: 'پیوند برجسته در هر جمله چه رابطه‌ی منطقی می‌سازد؟',
        buckets: [
          {
            id: 'result',
            label: 'نتیجه و قیاس (ergo / ipso facto / by the same token)',
            emoji: '➡️',
          },
          { id: 'contrast', label: 'تقابل و نسبت (conversely / vis-à-vis)', emoji: '🔄' },
          {
            id: 'define',
            label: 'توضیح و فرض (that is to say / a priori / mutatis mutandis)',
            emoji: '🧩',
          },
        ],
        items: cards('c', [
          [
            'All models are fallible; ergo, human oversight remains essential.',
            'result',
            'همه‌ی مدل‌ها خطاپذیرند؛ بنابراین نظارت انسانی ضروری می‌ماند.',
          ],
          [
            'Falsifying data renders a study, ipso facto, unpublishable.',
            'result',
            'جعل داده پژوهش را به‌خودی‌خود غیرقابل‌انتشار می‌کند.',
          ],
          [
            'Rights empower citizens; by the same token, they bind the state.',
            'result',
            'حقوق شهروندان را توانمند می‌کنند؛ به همان قیاس دولت را نیز مقید می‌سازند.',
          ],
          [
            'High trust lowers friction; conversely, cynicism paralyses reform.',
            'contrast',
            'اعتماد بالا اصطکاک را کم می‌کند؛ برعکس، بدبینی اصلاحات را فلج می‌کند.',
          ],
          [
            'What is the court’s duty vis-à-vis minority protections?',
            'contrast',
            'وظیفه‌ی دادگاه در قبال حمایت از اقلیت‌ها چیست؟',
          ],
          [
            'The norm is universal—that is to say, it admits no exceptions.',
            'define',
            'این هنجار همگانی است — یعنی هیچ استثنایی نمی‌پذیرد.',
          ],
          [
            'We cannot know a priori how voters will react to the tax.',
            'define',
            'پیش از تجربه نمی‌توانیم بدانیم رأی‌دهندگان چه واکنشی به مالیات نشان می‌دهند.',
          ],
          [
            'The same principle holds, mutatis mutandis, for autonomous vehicles.',
            'define',
            'همان اصل با اعمال تغییرات لازم برای خودروهای خودران نیز برقرار است.',
          ],
          [
            'Strict secrecy shields sources; conversely, it can mask abuse.',
            'contrast',
            'محرمانگی سخت از منابع محافظت می‌کند؛ برعکس، می‌تواند سوءاستفاده را پنهان کند.',
          ],
          [
            'No premise supports the claim; ergo, the inference collapses.',
            'result',
            'هیچ مقدمه‌ای از این ادعا پشتیبانی نمی‌کند؛ بنابراین استنتاج فرو می‌ریزد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-connectors',
      'gapfill',
      meta(
        'پیوندهای منطقی در استدلال',
        'پیوند یا اصطلاح منطقی دقیق را برای تکمیل استدلال انتخاب کن.',
        ['grammar', 'en-c22-logical-connectors'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Every witness gave a conflicting timeline; ___, the testimony cannot prove guilt.',
            'ergo',
            [
              [
                'vis-à-vis',
                'vis-à-vis حرف اضافه است و پیش از گروه اسمی می‌آید، نه به‌عنوان نتیجه‌گیری بین دو بند.',
              ],
              [
                'conversely',
                'conversely تقابل می‌آورد، در حالی که اینجا نتیجه‌ی مستقیم منطقی بیان شده است.',
              ],
              ['a priori', 'a priori به معنای «پیشینی/پیش از تجربه» است و نقش نتیجه‌گیری ندارد.'],
            ],
            'هر شاهد زمان‌بندی متناقضی داد؛ بنابراین، شهادت نمی‌تواند گناهکاری را ثابت کند.',
          ),
          g(
            'g2',
            'Violating the conflict-of-interest rule disqualifies a juror ___.',
            'ipso facto',
            [
              ['conversely', 'conversely برای بیان جهت مخالف است، نه نتیجه‌ی خودکار یک واقعیت.'],
              ['vis-à-vis', 'vis-à-vis به گروه اسمی پس از خود نیاز دارد.'],
              ['a posteriori', 'a posteriori یعنی «مبتنی بر تجربه»، نه «به‌خودی‌خود».'],
            ],
            'نقض قاعده‌ی تعارض منافع، عضو هیئت منصفه را به‌خودی‌خود رد صلاحیت می‌کند.',
          ),
          g(
            'g3',
            'We must clarify the regulator’s obligations ___ private health platforms.',
            'vis-à-vis',
            [
              [
                'ergo',
                'ergo قید نتیجه‌گیری است و نمی‌تواند پیش از گروه اسمی به‌جای حرف اضافه بیاید.',
              ],
              ['conversely', 'conversely قید پیوندی است و نقش حرف اضافه ندارد.'],
              ['that is to say', 'that is to say برای توضیح معادل است، نه بیان نسبت میان دو طرف.'],
            ],
            'باید تکالیف نهاد ناظر را در قبال سکوهای خصوصی سلامت روشن کنیم.',
          ),
          g(
            'g4',
            'We cannot assume ___ that an automated screening tool is free of bias.',
            'a priori',
            [
              ['ergo', 'ergo در میان فعل assume و بند that به کار نمی‌رود.'],
              ['vis-à-vis', 'vis-à-vis حرف اضافه است و به گروه اسمی نیاز دارد.'],
              ['conversely', 'اینجا فرض پیش از تجربه مطرح است، نه بیان حالت مقابل.'],
            ],
            'نمی‌توانیم پیشاپیش و بدون تجربه فرض کنیم که ابزار غربالگری خودکار بی‌طرف است.',
          ),
          g(
            'g5',
            'Greater transparency builds trust; ___, secrecy breeds suspicion.',
            'conversely',
            [
              ['ergo', 'محرمانگی نتیجه‌ی شفافیت نیست، بلکه نقطه‌ی مقابل آن است.'],
              ['by the same token', 'by the same token برای قیاس هم‌سو به کار می‌رود، نه تقابل.'],
              ['ipso facto', 'ipso facto یعنی «به‌خودی‌خود» و رابطه‌ی تقابلی نمی‌سازد.'],
            ],
            'شفافیت بیشتر اعتماد می‌سازد؛ برعکس، پنهان‌کاری سوءظن می‌آفریند.',
          ),
          g(
            'g6',
            'Academic freedom protects bold inquiry; ___, it demands rigorous honesty.',
            'by the same token',
            [
              ['conversely', 'اینجا دو روی هم‌سو از یک اصل بیان شده، نه دو جهت متضاد.'],
              ['vis-à-vis', 'vis-à-vis حرف اضافه است و قبل از بند کامل نمی‌آید.'],
              ['a priori', 'a priori معنای «پیشینی» دارد و پیوند قیاسی نمی‌سازد.'],
            ],
            'آزادی دانشگاهی از پژوهش جسورانه حمایت می‌کند؛ به همان قیاس، صداقت سخت‌گیرانه هم می‌طلبد.',
          ),
          g(
            'g7',
            'The ethical framework for clinical trials applies, ___, to algorithmic testing.',
            'mutatis mutandis',
            [
              [
                'ergo',
                'ergo نتیجه‌گیری بین دو بند است و داخل یک بند برای «با تغییرات لازم» نمی‌آید.',
              ],
              ['conversely', 'اینجا شباهت با تعدیل‌های متناسب مطرح است، نه تقابل.'],
              ['a priori', 'منظور تطبیق یک چارچوب با تغییرات لازم است، نه استدلال پیشینی.'],
            ],
            'چارچوب اخلاقی کارآزمایی‌های بالینی با اعمال تغییرات لازم بر آزمون الگوریتم‌ها نیز صدق می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-counterfactual',
      'gapfill',
      meta(
        'زنجیره‌های شرطی خلاف واقع',
        'ساختار وارونه‌ی درست را در جمله‌های خلاف واقع انتخاب کن.',
        ['grammar', 'en-c22-counterfactual-chains'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Even ___ the committee disclosed the audit, the verdict would have stood.',
            'had',
            [
              ['if had', 'در شرطی وارونه با had دیگر if نمی‌آوریم.'],
              ['did', 'با اسم مفعول disclosed فعل کمکی گذشته کامل had لازم است، نه did.'],
              ['were', 'بعد از were اسم مفعول معلوم disclosed نمی‌آید.'],
            ],
            'حتی اگر کمیته گزارش حسابرسی را منتشر کرده بود، حکم همچنان پابرجا می‌ماند.',
          ),
          g(
            'g2',
            '___ the board to have rejected the merger, investors would have panicked.',
            'Were',
            [
              ['Was', 'در ساختار رسمی شرطی خلاف واقع برای همه‌ی فاعل‌ها از Were استفاده می‌شود.'],
              ['Had', 'بعد از Had مستقیم اسم مفعول می‌آید، نه to have + اسم مفعول.'],
              ['Should', 'Should با to have + pp برای فرض خلاف واقع گذشته به کار نمی‌رود.'],
            ],
            'اگر هیئت‌مدیره ادغام را رد کرده بود، سرمایه‌گذاران دچار وحشت می‌شدند.',
          ),
          g(
            'g3',
            'Had they ___ intervened early, the crisis would still be escalating today.',
            'not',
            [
              ['didn’t', 'در وارونگی با Had، نفی با not پس از فاعل می‌آید، نه didn’t.'],
              ['no', 'قبل از فعل intervened قید نفی not لازم است، نه no.'],
              [
                'never been',
                'فعل intervene اینجا معلوم است و been ساختار را مجهول و نادرست می‌کند.',
              ],
            ],
            'اگر زود مداخله نکرده بودند، بحران امروز هنوز در حال تشدید بود.',
          ),
          g(
            'g4',
            'What if an algorithm ___ to determine sentencing without human review?',
            'were',
            [
              ['will', 'بعد از What if در آزمون فکری فرضی با to + فعل ساده، were می‌آید.'],
              ['had', 'had با to determine ترکیب نمی‌شود.'],
              ['is being', 'ساختار فرضی رسمی What if + فاعل + were to + فعل ساده است.'],
            ],
            'چه می‌شد اگر الگوریتمی بدون بازبینی انسانی حکم دادگاه را تعیین می‌کرد؟',
          ),
          g(
            'g5',
            'Had it not ___ for the whistleblower’s notes, the fraud would have remained buried.',
            'been',
            [
              ['be', 'بعد از Had it not، اسم مفعول been لازم است.'],
              ['was', 'در ساختار گذشته کامل وارونه از was استفاده نمی‌شود.'],
              ['being', 'بعد از Had، وجه وصفی being نادرست است.'],
            ],
            'اگر یادداشت‌های افشاگر نبود، تقلب همچنان مدفون می‌ماند.',
          ),
          g(
            'g6',
            'Even had the premise been sound, the conclusion ___ still be flawed today.',
            'would',
            [
              ['will', 'در نتیجه‌ی شرطی خلاف واقع ترکیبی (گذشته → حال) از would استفاده می‌کنیم.'],
              ['has', 'بعد از has فعل ساده‌ی be نمی‌آید.'],
              ['was', 'was با فعل ساده‌ی be ترکیب نمی‌شود.'],
            ],
            'حتی اگر مقدمه استوار بود، نتیجه امروز باز هم دارای ایراد می‌بود.',
          ),
          g(
            'g7',
            'Were regulators to ___ enforced the rule in 2015, public trust would be stronger now.',
            'have',
            [
              ['had', 'بعد از to باید مصدر ساده (have) بیاید، نه had.'],
              ['has', 'پس از حرف اضافه/مصدرساز to فقط شکل ساده‌ی have درست است.'],
              ['having', 'در ساختار Were … to have + pp از مصدر ساده استفاده می‌شود.'],
            ],
            'اگر ناظران قانون را در ۲۰۱۵ اجرا کرده بودند، اعتماد عمومی اکنون قوی‌تر بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت جمله‌های خلاف واقع',
        'واژه‌ها را با ساختار دقیق شرطی خلاف واقع و پیوند منطقی بچین.',
        ['grammar', 'en-c22-counterfactual-chains'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'حتی اگر به ما هشدار داده بودند، شاید تردید می‌کردیم.',
            ['Even', 'had', 'they', 'warned', 'us,', 'we', 'might', 'have', 'hesitated.'],
            { extra: ['if'] },
          ),
          sent(
            's2',
            'اگر به خاطر شجاعت او نبود، حقیقت پنهان می‌ماند.',
            [
              'Had',
              'it',
              'not',
              'been',
              'for',
              'her',
              'courage,',
              'the',
              'truth',
              'would',
              'have',
              'remained',
              'hidden.',
            ],
            { extra: ['was'] },
          ),
          sent('s3', 'چه می‌شد اگر دادگاه آن قانون را لغو می‌کرد؟', [
            'What',
            'if',
            'the',
            'court',
            'were',
            'to',
            'repeal',
            'that',
            'statute?',
          ]),
          sent('s4', 'مقدمه بی‌بنیاد است؛ بنابراین، استنتاج نامعتبر است.', [
            'The',
            'premise',
            'is',
            'unfounded;',
            'ergo,',
            'the',
            'inference',
            'is',
            'invalid.',
          ]),
          sent(
            's5',
            'اگر هیئت‌مدیره زودتر اقدام کرده بود، بحران امروز فروکش کرده بود.',
            [
              'Were',
              'the',
              'board',
              'to',
              'have',
              'acted',
              'sooner,',
              'the',
              'crisis',
              'would',
              'be',
              'over.',
            ],
            { extra: ['had'] },
          ),
          sent('s6', 'آزادی حق می‌آورد؛ به همان قیاس، مسئولیت هم می‌آورد.', [
            'Freedom',
            'brings',
            'rights;',
            'by',
            'the',
            'same',
            'token,',
            'it',
            'brings',
            'duties.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز منطق و خلاف واقع',
        'درست یا غلط؟',
        ['grammar', 'en-c22-logical-connectors'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'پیش از پیوندهایی مثل ergo و conversely بین دو جمله‌ی کامل باید نقطه‌ویرگول یا نقطه گذاشت، نه فقط ویرگول.',
            true,
          ),
          tf(
            'b2',
            'اصطلاح a priori در فلسفه به معنای «مهم‌تر و در اولویت اول» است.',
            false,
            'a priori یعنی «پیشینی و پیش از تجربه» (در برابر a posteriori)، نه «در اولویت».',
          ),
          tf('b3', 'عبارت vis-à-vis نقش حرف اضافه دارد و پیش از گروه اسمی می‌آید.', true),
          tf(
            'b4',
            'جمله‌ی «Even if had they agreed, it would have failed.» از نظر دستوری درست است.',
            false,
            'در شرطی وارونه، if حذف می‌شود: Even had they agreed.',
          ),
          tf(
            'b5',
            'در ساختار منفی وارونه می‌گوییم «Had she not intervened» و نه «Hadn’t she intervened».',
            true,
          ),
          tf('b6', 'اصطلاح ipso facto یعنی «به‌خودی‌خود و در نتیجه‌ی همین واقعیت».', true),
          tf(
            'b7',
            'در جمله‌ی «Were it to happened, we would leave.» شکل فعل درست است.',
            false,
            'شکل درست «Were it to have happened» (برای گذشته) یا «Were it to happen» (برای آینده) است.',
          ),
          tf('b8', 'عبارت mutatis mutandis یعنی «با اعمال تغییرات متناسب لازم».', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'سمینار اخلاق هوش مصنوعی',
        'در یک نشست فلسفی درباره‌ی مسئولیت الگوریتم‌ها استدلال کن.',
        ['communication', 'c22-civic'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'ethics-seminar',
            title: 'سمینار اخلاق و فلسفه',
            emoji: '🎓',
            setting: 'در سمینار اخلاق فناوری درباره‌ی تصمیم‌گیری خودکار در پزشکی گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Prof. Malik',
                'Some argue that if an AI diagnostic tool outperforms doctors on average, we should adopt it everywhere. What is the ethical catch?',
                'برخی می‌گویند اگر ابزار تشخیصی هوش مصنوعی به‌طور میانگین بهتر از پزشکان باشد، باید همه‌جا به کارش ببریم. گره اخلاقی کجاست؟',
              ),
              you(
                'Average accuracy matters; by the same token, we must examine how errors affect vulnerable groups.',
                [
                  'Average accuracy matters, vis-à-vis we should ignore all human doctors.',
                  'vis-à-vis حرف اضافه است و پیش از جمله‌ی کامل نمی‌آید؛ همچنین استدلال باید متوازن باشد.',
                ],
                [
                  'Average accuracy proves a priori that the software has moral agency.',
                  'دقت آماری به‌صورت پیشینی به نرم‌افزار عاملیت اخلاقی نمی‌دهد.',
                ],
              ),
              say(
                'Prof. Malik',
                'Good point. And what if a hospital were to deploy the system without an appeal process?',
                'نکته‌ی خوبی است. و چه می‌شد اگر بیمارستانی این سامانه را بدون روند اعتراض به کار می‌بست؟',
              ),
              you(
                'Even had the software been ninety-nine percent accurate, removing human recourse would erode autonomy.',
                [
                  'Even if had the software been accurate, nobody would mind.',
                  'در شرطی وارونه با Even had دیگر if نمی‌آوریم.',
                ],
                [
                  'Hadn’t the hospital tested it, patients will never notice.',
                  'در شرطی وارونه‌ی منفی از Had … not استفاده می‌کنیم و نتیجه‌ی خلاف واقع would می‌گیرد.',
                ],
              ),
              say(
                'Prof. Malik',
                'So where does ultimate responsibility lie when an automated decision harms a patient?',
                'پس وقتی تصمیم خودکار به بیمار آسیب می‌زند، مسئولیت نهایی بر عهده‌ی کیست؟',
              ),
              you(
                'Algorithms lack conscience; ergo, moral agency remains firmly with the institutions that deploy them.',
                [
                  'Algorithms lack conscience; conversely, they should stand trial in court.',
                  'برعکس، نداشتن وجدان نتیجه می‌دهد که مسئولیت با نهادهاست، نه محاکمه‌ی الگوریتم.',
                ],
                [
                  'Algorithms lack conscience, ipso facto the hospital is exempt from duty.',
                  'به‌عکس، نداشتن عاملیت اخلاقی در الگوریتم مسئولیت نهادها را پررنگ‌تر می‌کند.',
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
        'چالش: فلسفه و اخلاق',
        'تسلطت بر پیوندهای منطقی و زنجیره‌های خلاف واقع را بسنج.',
        ['vocabulary', 'c22-civic'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'epistemology', 'معرفت‌شناسی', [
            'وظیفه‌گرایی اخلاقی',
            'سودگرایی اخلاقی',
            'قیاس منطقی',
          ]),
          qs('c2', 'deontology', 'وظیفه‌گرایی اخلاقی', [
            'نوع‌دوستی و ایثار',
            'مغالطه در استدلال',
            'خودمختاری اخلاقی و فردی',
          ]),
          q(
            'c3',
            'Which sentence is punctuated and structured correctly?',
            'The premise fails; ergo, the claim fails.',
            [
              'The premise fails, ergo, the claim fails.',
              'The premise fails; vis-à-vis, the claim fails.',
              'The premise fails; a priori the claim fails.',
            ],
          ),
          q('c4', 'What does “ipso facto” mean?', 'by that very fact itself', [
            'on the contrary',
            'with the necessary changes',
            'prior to experience',
          ]),
          q(
            'c5',
            'Which counterfactual sentence is grammatically accurate?',
            'Even had they apologised, the resignation would have proceeded.',
            [
              'Even if had they apologised, the resignation would have proceeded.',
              'Hadn’t they apologised, the resignation would have proceeded.',
              'Were they to apologised, the resignation would have proceeded.',
            ],
          ),
          qs('c6', 'fallacy', 'مغالطه در استدلال', [
            'مقدمه‌ی استدلال',
            'اصل بدیهی و پذیرفته‌شده',
            'استنتاج منطقی',
          ]),
          q(
            'c7',
            'Complete: “We cannot judge ___ whether the policy works without empirical data.”',
            'a priori',
            ['vis-à-vis', 'conversely', 'ergo'],
          ),
          q(
            'c8',
            'Complete: “___ it not been for independent audits, the flaw would still be concealed.”',
            'Had',
            ['Were', 'Should', 'Did'],
          ),
        ],
      },
    ),
  ],
};
