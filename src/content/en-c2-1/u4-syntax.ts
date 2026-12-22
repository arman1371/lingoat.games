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

const U = 'en-c2-1-syntax';

const researchList = vocabList(U, 'پژوهش و هوش مصنوعی', [
  ['telemetry', 'داده‌سنجی از راه دور', '📡'],
  ['inference', 'استنتاج مدل', '🧠'],
  ['generalise', 'تعمیم دادن به داده‌ی تازه', '🌐'],
  ['replicate', 'بازتولید کردن آزمایش', '🔁'],
  ['extrapolate', 'برون‌یابی کردن', '📈'],
  ['overfitting', 'بیش‌برازش مدل', '🎯'],
  ['validation', 'اعتبارسنجی', '✅'],
  ['corpus', 'پیکره‌ی متنی', '📚'],
  ['latency', 'تأخیر پاسخ‌گویی', '⏱️'],
  ['auditable', 'قابل ممیزی و بررسی', '🔎'],
  ['reproducible', 'تکرارپذیر در آزمایش', '🧪'],
  ['robustness', 'استحکام در برابر خطا', '🛡️'],
]);

const syntaxList = vocabList(U, 'ساختار و معماری نثر', [
  ['unwieldy', 'دست‌وپاگیر و سنگین', '🏋️'],
  ['concise', 'موجز و فشرده', '✂️'],
  ['lucid', 'روشن و شفاف', '💡'],
  ['front-heavy', 'سنگین در آغاز جمله', '⚖️'],
  ['extraposition', 'برون‌نهادن بند سنگین', '➡️'],
  ['subordinate', 'وابسته و پیرو', '🔗'],
  ['all things considered', 'با در نظر گرفتن همه‌چیز', '🧭'],
  ['weather permitting', 'در صورت مساعد بودن هوا', '🌤️'],
  ['other things being equal', 'در صورت یکسان بودن سایر شرایط', '🟰'],
  ['that said', 'با این حال، با گفتن این نکته', '💬'],
  ['evident', 'آشکار و مبرهن', '👁️'],
  ['imperative', 'ضروری و حیاتی', '❗'],
]);

const all = [...researchList, ...syntaxList];

export const syntax: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 4,
    title: 'Architectural Syntax',
    subtitle: 'جمله‌واره‌ی مطلق (Nominative Absolute)، اصل وزن پایان جمله و برون‌نهادن',
    emoji: '🏛️',
    goals: [
      'با جمله‌واره‌ی مطلق (Weather permitting، The deal having been signed) نثر فشرده بنویسم',
      'میان جمله‌واره‌ی وصفی ساده و جمله‌واره‌ی مطلقِ با فاعل مستقل تمایز بگذارم',
      'بندهای سنگین را با اصل end-weight و برون‌نهادن (It + فعل + … + that) متعادل کنم',
      'از That + بند به‌عنوان فاعل رسمی با فعل مفرد درست استفاده کنم',
    ],
    grammar: [
      'nominative absolute clauses',
      'end-weight & extraposition',
      'That-clause as formal subject',
    ],
    vocabFields: ['پژوهش و هوش مصنوعی', 'ساختار و معماری نثر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-ai-research', {
      a: {
        title: 'پژوهش و هوش مصنوعی',
        description: 'واژگان ارزیابی مدل، داده و آزمایش علمی.',
        words: researchList,
      },
      b: {
        title: 'ساختار و معماری نثر',
        description: 'صفت‌های سبک نگارش و عبارت‌های مطلق.',
        words: syntaxList,
      },
      listen: [
        'telemetry',
        'inference',
        'generalise',
        'replicate',
        'extrapolate',
        'unwieldy',
        'concise',
        'auditable',
      ],
      spell: [
        ['unscramble', 'concise', 'موجز و فشرده', '✂️'],
        ['unscramble', 'corpus', 'پیکره‌ی متنی', '📚'],
        ['type', 'telemetry', 'داده‌سنجی از راه دور', '📡'],
        ['type', 'inference', 'استنتاج مدل', '🧠'],
        ['type', 'unwieldy', 'دست‌وپاگیر و سنگین', '🏋️'],
        ['type', 'replicate', 'بازتولید کردن آزمایش', '🔁'],
      ],
    }),

    activity(
      U,
      'sort-syntax',
      'sortit',
      meta(
        'جمله‌واره‌ی مطلق یا برون‌نهادن؟',
        'هر جمله را بر اساس ساختار نحوی‌اش دسته‌بندی کن.',
        ['grammar', 'en-c21-absolute-clauses'],
        1,
        3,
      ),
      {
        instruction: 'در این جمله کدام معماری نحوی به کار رفته است؟',
        buckets: [
          { id: 'absolute', label: 'جمله‌واره‌ی مطلق', emoji: '🏛️' },
          { id: 'extraposition', label: 'برون‌نهادن (Extraposition)', emoji: '➡️' },
        ],
        items: cards('c', [
          [
            'Weather permitting, the drone test begins at dawn.',
            'absolute',
            'در صورت مساعد بودن هوا، آزمون پهپاد سپیده‌دم شروع می‌شود.',
          ],
          [
            'It proved harder than expected to replicate the result.',
            'extraposition',
            'بازتولید نتیجه سخت‌تر از انتظار از آب درآمد.',
          ],
          [
            'The dataset having been cleaned, training resumed.',
            'absolute',
            'پس از پاک‌سازی مجموعه داده، آموزش از سر گرفته شد.',
          ],
          [
            'We consider it vital that model logs stay auditable.',
            'extraposition',
            'ضروری می‌دانیم که گزارش‌های مدل قابل ممیزی بمانند.',
          ],
          [
            'All things considered, the latency stayed remarkably low.',
            'absolute',
            'با در نظر گرفتن همه‌چیز، تأخیر به‌طرز چشمگیری کم ماند.',
          ],
          [
            'It remains unclear whether the signal is truly causal.',
            'extraposition',
            'هنوز روشن نیست که آیا سیگنال واقعاً علّی است یا نه.',
          ],
          [
            'Eyes fixed on the telemetry, the lead watched the spike.',
            'absolute',
            'با چشم‌های دوخته به داده‌سنجی، سرپرست جهش را پایید.',
          ],
          [
            'Researchers find it puzzling that overfitting persisted.',
            'extraposition',
            'پژوهشگران عجیب می‌دانند که بیش‌برازش ادامه یافت.',
          ],
          [
            'That said, independent validation is still overdue.',
            'absolute',
            'با این حال، اعتبارسنجی مستقل هنوز به تأخیر افتاده است.',
          ],
          [
            'It took six months for the corpus to pass ethics review.',
            'extraposition',
            'شش ماه طول کشید تا پیکره از بررسی اخلاقی عبور کند.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-absolute',
      'gapfill',
      meta(
        'ساخت جمله‌واره‌ی مطلق',
        'شکل دقیق صفت فاعلی یا مفعولی را در جمله‌واره‌ی مطلق انتخاب کن.',
        ['grammar', 'en-c21-absolute-clauses'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Weather ___, the outdoor sensor array will go live at sunrise.',
            'permitting',
            [
              [
                'permitted',
                'هوا اجازه می‌دهد (فعال است)، بنابراین permitting می‌آید، نه permitted.',
              ],
              ['permits', 'در جمله‌واره‌ی مطلق فعل صرف‌شده نمی‌آید؛ صفت فاعلی لازم است.'],
              ['to permit', 'مصدر با to در ساختار Weather permitting به کار نمی‌رود.'],
            ],
            'در صورت مساعد بودن هوا، آرایه‌ی حسگرهای بیرونی هنگام طلوع فعال می‌شود.',
          ),
          g(
            'g2',
            'All things ___, the smaller architecture outperformed its rival.',
            'considered',
            [
              ['considering', 'چیزها در نظر گرفته می‌شوند (مجهول است)؛ پس All things considered.'],
              ['consider', 'در این ساختار مطلق اسم مفعول لازم است، نه فعل ساده.'],
              [
                'are considered',
                'فعل صرف‌شده دو جمله‌ی مستقل را بدون حرف ربط کنار هم می‌گذارد و غلط است.',
              ],
            ],
            'با در نظر گرفتن همه‌چیز، معماری کوچک‌تر از رقیبش بهتر عمل کرد.',
          ),
          g(
            'g3',
            'The agreement ___ signed, both labs shared their validation suites.',
            'having been',
            [
              ['having', 'توافق امضا شده است (مجهول)، بنابراین having been signed لازم است.'],
              ['has been', 'فعل صرف‌شده‌ی has been بدون حرف ربط جمله‌واره‌ی مطلق نمی‌سازد.'],
              ['being been', 'being been از نظر دستوری نادرست است.'],
            ],
            'پس از امضای توافق‌نامه، هر دو آزمایشگاه بسته‌های اعتبارسنجی خود را به اشتراک گذاشتند.',
          ),
          g(
            'g4',
            'Eyes ___ on the live dashboard, the engineers spotted the drift immediately.',
            'fixed',
            [
              ['fixing', 'چشم‌ها دوخته شده‌اند (حالت مفعولی)؛ پس Eyes fixed on…'],
              ['were fixed', 'فعل صرف‌شده were بدون حرف ربط جمله‌واره‌ی مطلق نمی‌سازد.'],
              ['fix', 'شکل ساده‌ی فعل در جمله‌واره‌ی مطلق درست نیست.'],
            ],
            'در حالی که چشم‌ها به داشبورد زنده دوخته بود، مهندسان بلافاصله انحراف را دیدند.',
          ),
          g(
            'g5',
            'Other things ___ equal, a transparent model is easier to audit.',
            'being',
            [
              ['are', 'با فعل صرف‌شده‌ی are جمله‌واره‌ی مطلق ساخته نمی‌شود.'],
              ['been', 'been به‌تنهایی بدون having پیش از صفت equal نمی‌آید.'],
              ['to be', 'عبارت ثابت مطلق Other things being equal است.'],
            ],
            'در صورت یکسان بودن سایر شرایط، ممیزی یک مدل شفاف آسان‌تر است.',
          ),
          g(
            'g6',
            'The audit passed smoothly. ___, several edge cases still warrant study.',
            'That said',
            [
              ['That saying', 'عبارت ثابت به شکل مفعولی است: That said.'],
              ['Having said', 'Having said بدون that ناقص است (Having said that یا That said).'],
              ['That was said', 'به جای جمله‌ی مستقل، عبارت مطلق کوتاه That said می‌آید.'],
            ],
            'ممیزی به‌نرمی گذشت. با این حال، چند حالت حدی هنوز نیاز به بررسی دارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-extraposition',
      'gapfill',
      meta(
        'برون‌نهادن و فاعل رسمی That',
        'جمله را با وزن درست و مطابقت فعل کامل کن.',
        ['grammar', 'en-c21-extraposition-weight'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Reviewers found ___ remarkable that the model generalised across four languages.',
            'it',
            [
              ['this', 'در برون‌نهادن مفعول بعد از find/consider همیشه ضمیر ساختگی it می‌آید.'],
              ['that', 'that پیش از صفت remarkable نقش برون‌نهادن مفعول را نمی‌سازد.'],
              ['very', 'بدون ضمیر ساختگی it جمله‌ی find + صفت + that ناقص است.'],
            ],
            'داوران شگفت‌انگیز دانستند که مدل توانست در چهار زبان تعمیم یابد.',
          ),
          g(
            'g2',
            'That the training logs were incomplete ___ serious doubts about reproducibility.',
            'raises',
            [
              ['raise', 'وقتی کل بند That… فاعل جمله است، فعل همیشه مفرد می‌آید: raises.'],
              ['raising', 'جمله به فعل اصلی صرف‌شده نیاز دارد، نه اسم مصدر.'],
              ['are raising', 'فاعل جمله‌واره‌ای همیشه مفرد است، نه جمع.'],
            ],
            'اینکه گزارش‌های آموزش ناقص بود تردیدهای جدی درباره‌ی تکرارپذیری برمی‌انگیزد.',
          ),
          g(
            'g3',
            '___ remains uncertain whether synthetic data improves long-term robustness.',
            'It',
            [
              ['There', 'با remain + صفت + whether از It ساختگی استفاده می‌کنیم، نه There.'],
              ['That', 'That با whether در این الگو ترکیب نمی‌شود.'],
              ['What', 'What ساختار جمله را برهم می‌زند و به فاعل ساختگی نیاز داریم.'],
            ],
            'هنوز نامعلوم است که آیا داده‌های مصنوعی استحکام بلندمدت را بهبود می‌دهند یا نه.',
          ),
          g(
            'g4',
            'We owe ___ to patients to explain how clinical algorithms rank risk.',
            'it',
            [
              ['them', 'در ساختار owe it to someone to do something ضمیر ساختگی it ضروری است.'],
              ['that', 'به جای that باید it بیاید تا به مصدرِ پایان جمله اشاره کند.'],
              ['this', 'ساختار ثابت برون‌نهادن مفعول owe it to … to … است.'],
            ],
            'ما به بیماران مدیونیم که توضیح دهیم الگوریتم‌های بالینی چگونه ریسک را رتبه‌بندی می‌کنند.',
          ),
          g(
            'g5',
            'The lab considers it ___ to release both the code and the evaluation corpus.',
            'imperative',
            [
              ['imperatively', 'بعد از consider it صفت می‌آید، نه قید.'],
              [
                'an imperative thing to',
                'یک صفت موجز (imperative) جمله را خوش‌ساخت‌تر نگه می‌دارد و to تکراری می‌شد.',
              ],
              ['requiring', 'در الگوی consider it + صفت + to از صفت استفاده می‌شود.'],
            ],
            'آزمایشگاه ضروری می‌داند که هم کد و هم پیکره‌ی ارزیابی منتشر شوند.',
          ),
          g(
            'g6',
            'That none of the benchmarks detected the flaw ___ clear only months later.',
            'became',
            [
              ['were becoming', 'فاعل That-clause همیشه مفرد است و فعل جمع were غلط است.'],
              ['become', 'چون زمان جمله گذشته است (months later) و فاعل مفرد، became درست است.'],
              ['having become', 'جمله‌ی اصلی به فعل صرف‌شده نیاز دارد.'],
            ],
            'اینکه هیچ‌یک از محک‌ها نقص را تشخیص ندادند، تازه ماه‌ها بعد آشکار شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'معماری جمله‌های پیشرفته',
        'قطعه‌ها را برای ساخت جمله‌ای خوش‌وزن مرتب کن.',
        ['grammar', 'en-c21-extraposition-weight'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'در صورت مساعد بودن هوا، آزمایش میدانی فردا شروع می‌شود.',
            ['Weather', 'permitting,', 'the', 'field', 'trial', 'begins', 'tomorrow.'],
            { extra: ['permitted'] },
          ),
          sent('s2', 'پژوهشگران عجیب می‌دانند که خطا باقی ماند.', [
            'Researchers',
            'find',
            'it',
            'puzzling',
            'that',
            'the',
            'error',
            'persisted.',
          ]),
          sent('s3', 'اینکه داده‌ها ناقص بودند خیلی زود آشکار شد.', [
            'That',
            'the',
            'data',
            'were',
            'incomplete',
            'soon',
            'became',
            'evident.',
          ]),
          sent('s4', 'با در نظر گرفتن همه‌چیز، مدل به‌خوبی تعمیم یافت.', [
            'All',
            'things',
            'considered,',
            'the',
            'model',
            'generalised',
            'well.',
          ]),
          sent('s5', 'هنوز نامشخص است که آیا این روش تکرارپذیر است یا نه.', [
            'It',
            'remains',
            'unclear',
            'whether',
            'this',
            'method',
            'is',
            'reproducible.',
          ]),
          sent('s6', 'پس از امضای قرارداد، آزمایشگاه‌ها داده‌ها را به اشتراک گذاشتند.', [
            'The',
            'contract',
            'having',
            'been',
            'signed,',
            'the',
            'labs',
            'shared',
            'data.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز معماری نحو', 'درست یا غلط؟', ['grammar', 'en-c21-absolute-clauses'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌واره‌ی مطلق می‌تواند فاعلی متفاوت از فاعل جمله‌ی اصلی داشته باشد.', true),
          tf(
            'b2',
            'جمله‌ی «We find remarkable that it passed.» از نظر دستوری کامل است.',
            false,
            'در برون‌نهادن مفعول، it اجباری است: We find it remarkable that it passed.',
          ),
          tf('b3', 'وقتی «That + بند» فاعل جمله است، فعل اصلی باید مفرد باشد.', true),
          tf(
            'b4',
            'جمله‌ی «Weather permitted, we will launch on Friday.» درست است.',
            false,
            'چون هوا اجازه می‌دهد (معلوم است)، باید گفت Weather permitting.',
          ),
          tf('b5', 'اصل end-weight پیشنهاد می‌کند بندهای طولانی و سنگین به آخر جمله بروند.', true),
          tf(
            'b6',
            'جمله‌ی «All things considering, the test succeeded.» درست است.',
            false,
            'در این عبارت ثابت شکل مفعولی لازم است: All things considered.',
          ),
          tf(
            'b7',
            'عبارت «The deal having been signed, …» نشان می‌دهد امضا پیش از فعل اصلی رخ داده است.',
            true,
          ),
          tf(
            'b8',
            'در جمله‌ی «That the sensors failed were surprising.» فعل were درست است.',
            false,
            'فاعل جمله‌واره‌ای مفرد است؛ پس فعل درست was است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'مرور مقاله‌ی هوش مصنوعی',
        'در جلسه‌ی آزمایشگاه درباره‌ی نتایج مدل و بازنویسی مقاله گفت‌وگو کن.',
        ['communication', 'c21-ai-research'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'lab-review',
            title: 'بازبینی پیش از ارسال مقاله',
            emoji: '🧪',
            setting:
              'با همکار پژوهشگرت پیش از ارسال مقاله به کنفرانس درباره‌ی نتایج و نثر آن حرف می‌زنی.',
            turns: [
              say(
                'Sina',
                'Our opening sentence starts with a thirty-word that-clause. It feels front-heavy.',
                'جمله‌ی آغازین ما با یک بند that سی‌کلمه‌ای شروع می‌شود. خیلی سنگین است.',
              ),
              you(
                'Let’s shift it to the end: "It is striking that the model scales across dialects."',
                [
                  'Let’s shift it to the end: "There is striking that the model scales across dialects."',
                  'برای برون‌نهادن فاعل پیش از صفت از It استفاده می‌کنیم، نه There.',
                ],
                [
                  'Let’s shift it to the end: "We find striking that the model scales across dialects."',
                  'بعد از find در برون‌نهادن مفعول ضمیر it واجب است: find it striking.',
                ],
              ),
              say(
                'Sina',
                'Much cleaner. Should we also mention that the independent audit finished yesterday?',
                'خیلی تمیزتر شد. آیا به پایان ممیزی مستقل در دیروز هم اشاره کنیم؟',
              ),
              you(
                'Yes — "The audit having been completed, we released the evaluation corpus."',
                [
                  'Yes — "The audit having completed, we released the evaluation corpus."',
                  'ممیزی انجام شده است (مجهول)، پس having been completed لازم است.',
                ],
                [
                  'Yes — "The audit was completed, we released the evaluation corpus."',
                  'دو جمله‌ی کامل با فعل صرف‌شده فقط با ویرگول به هم وصل نمی‌شوند.',
                ],
              ),
              say(
                'Sina',
                'And what about the field deployment scheduled for Monday morning?',
                'و درباره‌ی استقرار میدانی که برای صبح دوشنبه برنامه‌ریزی شده چه؟',
              ),
              you(
                'Weather permitting, we will start collecting live telemetry at eight.',
                [
                  'Weather permitted, we will start collecting live telemetry at eight.',
                  'در این عبارت مطلق شکل فاعلی درست است: Weather permitting.',
                ],
                [
                  'Weather permits, we will start collecting live telemetry at eight.',
                  'فعل صرف‌شده‌ی permits بدون حرف ربط جمله‌واره‌ی مطلق نمی‌سازد.',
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
        'چالش: معماری نحو',
        'ساختارها و واژگان پژوهشی این درس را بسنج.',
        ['vocabulary', 'c21-ai-research'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'unwieldy', 'دست‌وپاگیر و سنگین', ['موجز و فشرده', 'روشن و شفاف', 'قابل ممیزی']),
          qs('c2', 'extrapolate', 'برون‌یابی کردن', [
            'بازتولید کردن',
            'اعتبارسنجی کردن',
            'تعمیم دادن',
          ]),
          q('c3', 'We consider ___ essential to document every dataset change.', 'it', [
            'that',
            'this',
            'there',
          ]),
          q('c4', 'All things ___, the benchmark proved remarkably reliable.', 'considered', [
            'considering',
            'consider',
            'are considered',
          ]),
          qs('c5', 'lucid', 'روشن و شفاف', ['دست‌وپاگیر', 'تکرارپذیر', 'بیش‌برازش']),
          q('c6', 'That the replication succeeded on the first run ___ everyone.', 'surprised', [
            'were surprising',
            'surprising',
            'have surprised',
          ]),
          qs('c7', 'robustness', 'استحکام در برابر خطا', [
            'تأخیر پاسخ‌گویی',
            'پیکره‌ی متنی',
            'استنتاج مدل',
          ]),
          q('c8', 'Other things ___ equal, shorter sentences improve readability.', 'being', [
            'are',
            'been',
            'to be',
          ]),
        ],
      },
    ),
  ],
};
