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

const U = 'en-c2-2-climate';

const policyList = vocabList(U, 'اقلیم و سیاست‌گذاری آینده', [
  ['decarbonisation', 'کربن‌زدایی از اقتصاد و انرژی', '🌿'],
  ['mitigation', 'کاهش و مهار پیامدهای اقلیمی', '🛡️'],
  ['adaptation', 'سازگاری با تغییر اقلیم', '🌊'],
  ['resilience', 'تاب‌آوری زیرساخت و جامعه', '🏗️'],
  ['tipping point', 'نقطه‌ی عطف برگشت‌ناپذیر', '📉'],
  ['subsidy', 'یارانه‌ی دولتی', '💶'],
  ['grid', 'شبکه‌ی توزیع برق', '⚡'],
  ['sequester', 'جذب و ذخیره‌سازی کربن', '🌲'],
  ['biodiversity', 'تنوع زیستی', '🦋'],
  ['net-zero', 'انتشار خالص صفر', '🎯'],
  ['foresight', 'آینده‌نگری راهبردی', '🔭'],
  ['stewardship', 'سرپرستی مسئولانه‌ی منابع', '🌍'],
]);

const quantifiersList = vocabList(U, 'مقدارنماها و دقت آماری', [
  ['a fraction of', 'کسری اندک از', '🍰'],
  ['overwhelming majority', 'اکثریت قاطع', '📊'],
  ['upwards of', 'بیش از (تخمین بالا)', '📈'],
  ['scarcely any', 'به‌زحمت، تقریباً هیچ', '💧'],
  ['virtually none', 'عملاً هیچ‌یک', '⭕'],
  ['all but', 'تقریباً به‌طور کامل', '✅'],
  ['anything but', 'به‌هیچ‌وجه، کاملاً برعکس', '🚫'],
  ['negligible', 'ناچیز و قابل‌چشم‌پوشی', '🔬'],
  ['disproportionate', 'نامتناسب و نابرابر', '⚖️'],
  ['exponential', 'نمایی و شتابان', '🚀'],
  ['threshold', 'آستانه‌ی بحرانی', '🚧'],
  ['trajectory', 'مسیر و روند پیش‌رو', '🧭'],
]);

const all = [...policyList, ...quantifiersList];

export const climate: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 7,
    title: 'Policy & Futures',
    subtitle: 'سیاست‌گذاری اقلیمی و آینده‌پژوهی: بندهای تعمیمی-تقابلی و مقدارنماهای دقیق آماری',
    emoji: '🌍',
    goals: [
      'واژگان راهبردی سیاست‌گذاری و اقلیم مثل decarbonisation، mitigation، resilience و tipping point را دقیق به کار ببرم',
      'بندهای تعمیمی و تقابلی (however + صفت، whatever، no matter how، be it … or …) را بدون خطای ترتیب واژه بسازم',
      'مقدارنماهای دقیق (a fraction of، upwards of، scarcely any، virtually none) را در گزارش و تحلیل به کار ببرم',
      'تفاوت حیاتی all but (تقریباً کامل) و anything but (اصلاً نه) را در هر بافتی تشخیص بدهم',
    ],
    grammar: [
      'complex concessive & universal clauses: however + adj/adv, whatever, no matter how/what, whoever, be it … or …',
      'precision quantifiers: a fraction of, the overwhelming majority of, upwards of, scarcely any, virtually none, all but vs anything but',
    ],
    vocabFields: ['اقلیم و سیاست‌گذاری آینده', 'مقدارنماها و دقت آماری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-climate', {
      a: {
        title: 'اقلیم و سیاست‌گذاری آینده',
        description: 'واژگان گذار انرژی، تاب‌آوری و آینده‌پژوهی.',
        words: policyList,
      },
      b: {
        title: 'مقدارنماها و دقت آماری',
        description: 'عبارت‌های دقیق برای گزارش نسبت‌ها، آستانه‌ها و روندها.',
        words: quantifiersList,
      },
      listen: [
        'decarbonisation',
        'mitigation',
        'resilience',
        'biodiversity',
        'stewardship',
        'negligible',
        'disproportionate',
        'trajectory',
      ],
      spell: [
        ['unscramble', 'subsidy', 'یارانه‌ی دولتی', '💶'],
        ['unscramble', 'foresight', 'آینده‌نگری راهبردی', '🔭'],
        ['type', 'mitigation', 'کاهش و مهار پیامدهای اقلیمی', '🛡️'],
        ['type', 'resilience', 'تاب‌آوری زیرساخت و جامعه', '🏗️'],
        ['type', 'threshold', 'آستانه‌ی بحرانی', '🚧'],
        ['type', 'trajectory', 'مسیر و روند پیش‌رو', '🧭'],
      ],
    }),

    activity(
      U,
      'sort-quantifiers',
      'sortit',
      meta(
        'مقیاس مقدارنماهای دقیق',
        'هر جمله را بر اساس بار معنایی مقدارنما در دسته‌ی درست بگذار.',
        ['grammar', 'en-c22-precision-quantifiers'],
        1,
        3,
      ),
      {
        instruction: 'مقدارنمای برجسته چه میزانی را نشان می‌دهد؟',
        buckets: [
          {
            id: 'tiny',
            label: 'بسیار اندک یا هیچ (a fraction / scarcely any / virtually none)',
            emoji: '💧',
          },
          {
            id: 'huge',
            label: 'بسیار زیاد یا اکثریت (upwards of / overwhelming majority)',
            emoji: '📈',
          },
          {
            id: 'extreme',
            label: 'تقریباً کامل یا کاملاً برعکس (all but / anything but)',
            emoji: '⚖️',
          },
        ],
        items: cards('c', [
          [
            'Only a fraction of municipal waste is currently composted.',
            'tiny',
            'تنها کسری اندک از پسماند شهری در حال حاضر کمپوست می‌شود.',
          ],
          [
            'Scarcely any rainfall fell across the basin this winter.',
            'tiny',
            'در این زمستان تقریباً هیچ بارشی در حوضه ثبت نشد.',
          ],
          [
            'Virtually none of the voluntary targets carry legal penalties.',
            'tiny',
            'عملاً هیچ‌یک از اهداف داوطلبانه جریمه‌ی قانونی ندارند.',
          ],
          [
            'Upwards of thirty coastal towns joined the flood-defence pact.',
            'huge',
            'بیش از سی شهر ساحلی به پیمان دفاع در برابر سیل پیوستند.',
          ],
          [
            'The overwhelming majority of climatologists endorse rapid cuts.',
            'huge',
            'اکثریت قاطع اقلیم‌شناسان از کاهش سریع انتشار حمایت می‌کنند.',
          ],
          [
            'Coal-fired power has all but vanished from the national grid.',
            'extreme',
            'برق زغال‌سنگ تقریباً به‌طور کامل از شبکه‌ی ملی ناپدید شده است.',
          ],
          [
            'Retrofitting historic housing will be anything but cheap.',
            'extreme',
            'بهینه‌سازی خانه‌های تاریخی اصلاً ارزان نخواهد بود.',
          ],
          [
            'Upwards of two billion euros went into battery storage.',
            'huge',
            'بیش از دو میلیارد یورو صرف ذخیره‌سازی باتری شد.',
          ],
          [
            'Scarcely any transit lines operated during the heatwave.',
            'tiny',
            'تقریباً هیچ خط حمل‌ونقلی در موج گرما فعال نبود.',
          ],
          [
            'Without storage, seasonal balancing is all but impossible.',
            'extreme',
            'بدون ذخیره‌سازی، توازن فصلی تقریباً غیرممکن است.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-clauses',
      'gapfill',
      meta(
        'جمله‌واره‌های تعمیمی و تقابلی',
        'ساختار درست however، whatever، no matter و be it را انتخاب کن.',
        ['grammar', 'en-c22-complex-clauses-c2'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ daunting the grid upgrade may seem, delaying it will cost far more.',
            'However',
            [
              ['Whatever', 'پیش از صفت تنها (daunting) از However استفاده می‌کنیم، نه Whatever.'],
              ['Whoever', 'Whoever برای شخص است، نه صفت.'],
              ['No matter', 'No matter به تنهایی کافی نیست و پیش از صفت به how نیاز دارد.'],
            ],
            'هرقدر هم ارتقای شبکه‌ی برق دشوار به نظر برسد، تأخیر در آن هزینه‌ی بسیار بیشتری خواهد داشت.',
          ),
          g(
            'g2',
            'No matter ___ ambitious the net-zero pledge is, enforcement decides the outcome.',
            'how',
            [
              ['what', 'پیش از صفت (ambitious) از how استفاده می‌کنیم، نه what.'],
              ['however', 'پس از No matter کلمه‌ی پرسشی ساده (how) می‌آید، نه however.'],
              ['which', 'which پیش از اسم می‌آید، نه صفت.'],
            ],
            'هرقدر هم تعهد انتشار خالص صفر بلندپروازانه باشد، اجرا نتیجه‌ی نهایی را رقم می‌زند.',
          ),
          g(
            'g3',
            '___ wins the regional ballot will inherit an urgent water deficit.',
            'Whoever',
            [
              ['Whomever', 'اینجا نقش فاعل فعل wins مطرح است، پس Whoever درست است.'],
              ['However', 'However نقش فاعلی برای شخص نمی‌گیرد.'],
              ['Whatever', 'برنده‌ی انتخابات شخص است، پس Whoever لازم است.'],
            ],
            'هر کسی در رأی‌گیری منطقه‌ای پیروز شود، کمبود فوری آب را به ارث خواهد برد.',
          ),
          g(
            'g4',
            'Every industry, ___ it aviation or cement, faces strict carbon benchmarks.',
            'be',
            [
              ['is', 'در ساختار تقابلی رسمی «be it … or …» همیشه وجه التزامی be می‌آید.'],
              ['was', 'این ساختار ثابت است و به زمان گذشته صرف نمی‌شود.'],
              ['being', 'به‌جای being در این الگوی ثابت، be it به کار می‌رود.'],
            ],
            'هر صنعتی، چه هوانوردی باشد و چه سیمان، با معیارهای سخت کربنی روبه‌روست.',
          ),
          g(
            'g5',
            'However urgently scientists ___ about tipping points, budgets shift slowly.',
            'warn',
            [
              [
                'will warn',
                'در بندهای تعمیمی-شرطی با however از حال ساده (یا may + فعل) استفاده می‌کنیم، نه will.',
              ],
              ['warning', 'بند به فعل صرف‌شده نیاز دارد.'],
              ['are warn', 'ترکیب are با فعل ساده نادرست است.'],
            ],
            'هرقدر هم دانشمندان با فوریت درباره‌ی نقاط عطف هشدار دهند، بودجه‌ها کند جابه‌جا می‌شوند.',
          ),
          g(
            'g6',
            '___ short-term subsidies are offered, rural grids still need storage.',
            'Whatever',
            [
              [
                'However',
                'پیش از گروه اسمی (short-term subsidies) از Whatever استفاده می‌کنیم، نه However.',
              ],
              ['Whoever', 'یارانه‌ها شیء/مفهوم‌اند، نه شخص.'],
              ['No matter how', 'پس از No matter how صفت یا قید می‌آید، نه گروه اسمی.'],
            ],
            'هر یارانه‌ی کوتاه‌مدتی هم که ارائه شود، شبکه‌های روستایی هنوز به ذخیره‌سازی نیاز دارند.',
          ),
          g(
            'g7',
            'No matter how complex the treaty ___, citizens expect clear milestones.',
            'is',
            [
              [
                'is it',
                'در بند No matter how، فاعل (the treaty) پیش از فعل می‌آید و ضمیر تکراری نادرست است.',
              ],
              ['be', 'در این ساختار خبری استاندارد فعل صرف‌شده‌ی is یا may be می‌آید.'],
              ['will be it', 'هم will غیرطبیعی است و هم ضمیر it تکراری است.'],
            ],
            'هرقدر هم معاهده پیچیده باشد، شهروندان انتظار نقاط عطف روشن دارند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-quantifiers',
      'gapfill',
      meta(
        'مقدارنماهای دقیق در گزارش',
        'مقدارنما یا قید دقیق را برای کامل کردن داده‌های گزارش انتخاب کن.',
        ['grammar', 'en-c22-precision-quantifiers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Upwards ___ forty coastal cities have drafted managed-retreat plans.',
            'of',
            [
              ['to', 'عبارت ثابت به معنای «بیش از» upwards of است، نه upwards to.'],
              ['than', 'upwards با حرف اضافه‌ی of می‌آید، نه than.'],
              ['from', 'ترکیب استاندارد پیش از عدد upwards of است.'],
            ],
            'بیش از چهل شهر ساحلی برنامه‌های عقب‌نشینی مدیریت‌شده تدوین کرده‌اند.',
          ),
          g(
            'g2',
            'Decarbonising heavy shipping will be ___ but effortless.',
            'anything',
            [
              [
                'all',
                'all but effortless یعنی «تقریباً بی‌دردسر»، در حالی که منظور «اصلاً آسان نیست» است.',
              ],
              ['nothing', 'عبارت استاندارد برای نفی شدید صفت anything but است.'],
              ['everything', 'everything but در این ترکیب صفتی به کار نمی‌رود.'],
            ],
            'کربن‌زدایی از کشتیرانی سنگین اصلاً بی‌دردسر نخواهد بود.',
          ),
          g(
            'g3',
            'By 2035, coal generation in the region will have ___ but disappeared.',
            'all',
            [
              [
                'anything',
                'anything but disappeared یعنی «اصلاً ناپدید نشده»، که با معنای تقریباً کامل نمی‌خواند.',
              ],
              ['none', 'ترکیب none but به معنای «هیچ‌کس جز» است، نه «تقریباً کاملاً».'],
              ['few', 'few but ساختار درستی نیست.'],
            ],
            'تا سال ۲۰۳۵، تولید برق با زغال‌سنگ در منطقه تقریباً به‌طور کامل ناپدید شده خواهد بود.',
          ),
          g(
            'g4',
            '___ any snowpack remained on the southern ridge by late May.',
            'Scarcely',
            [
              ['Hardly no', 'ترکیب hardly با no نفی مضاعف نادرست است.'],
              ['Scarcely no', 'بعد از scarcely به‌جای no از any استفاده می‌کنیم.'],
              ['Virtually', 'virtually با none می‌آید (virtually none)، نه با any در ابتدای جمله.'],
            ],
            'تا اواخر مه تقریباً هیچ پوشش برفی روی یال جنوبی باقی نمانده بود.',
          ),
          g(
            'g5',
            'Only a mere ___ of the pledged adaptation fund has been disbursed.',
            'fraction',
            [
              ['majority', 'mere («ناچیز») با fraction هم‌نشین است، نه با majority.'],
              ['upwards', 'upwards اسم نیست و پس از a mere نمی‌آید.'],
              ['threshold', 'threshold به معنای آستانه است، نه کسر کوچکی از بودجه.'],
            ],
            'تنها کسری ناچیز از صندوق سازگاری وعده‌داده‌شده پرداخت شده است.',
          ),
          g(
            'g6',
            'The overwhelming ___ of coastal wetlands face saline intrusion.',
            'majority',
            [
              ['fraction', 'overwhelming با majority هم‌نشین ثابت است.'],
              ['none', 'after The overwhelming باید اسم majority بیاید.'],
              ['scarcity', 'overwhelming majority اصطلاح استاندارد برای «اکثریت قاطع» است.'],
            ],
            'اکثریت قاطع تالاب‌های ساحلی با نفوذ آب شور روبه‌رو هستند.',
          ),
          g(
            'g7',
            '___ none of the pilot reactors met their original budget.',
            'Virtually',
            [
              ['Scarcely', 'scarcely با any می‌آید، نه با none (برای پرهیز از نفی مضاعف).'],
              ['Upwards', 'upwards of پیش از عدد می‌آید، نه پیش از none.'],
              ['Anything', 'anything با none ترکیب نمی‌شود.'],
            ],
            'عملاً هیچ‌یک از راکتورهای آزمایشی در سقف بودجه‌ی اولیه باقی نماندند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت جمله‌های سیاست‌گذاری',
        'واژه‌ها را با ساختار دقیق بندهای تعمیمی و مقدارنماها بچین.',
        ['grammar', 'en-c22-complex-clauses-c2'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'هرقدر هم گذار انرژی پرهزینه به نظر برسد، بی‌عملی پرهزینه‌تر است.',
            [
              'However',
              'costly',
              'the',
              'transition',
              'may',
              'seem,',
              'inaction',
              'costs',
              'more.',
            ],
            { extra: ['how'] },
          ),
          sent(
            's2',
            'بیش از ده میلیون نفر در آن دلتای ساحلی زندگی می‌کنند.',
            [
              'Upwards',
              'of',
              'ten',
              'million',
              'people',
              'live',
              'on',
              'that',
              'coastal',
              'delta.',
            ],
            { extra: ['than'] },
          ),
          sent('s3', 'هر کسی برنده شود، باید شبکه‌ی برق را نوسازی کند.', [
            'Whoever',
            'wins',
            'the',
            'election',
            'must',
            'modernise',
            'the',
            'grid.',
          ]),
          sent('s4', 'یخچال طبیعی در یک دهه تقریباً به‌طور کامل ناپدید شده است.', [
            'The',
            'glacier',
            'has',
            'all',
            'but',
            'vanished',
            'within',
            'a',
            'decade.',
          ]),
          sent('s5', 'هر سیاستی هم که تصویب شود، تاب‌آوری محلی حیاتی است.', [
            'Whatever',
            'policy',
            'is',
            'adopted,',
            'local',
            'resilience',
            'remains',
            'vital.',
          ]),
          sent('s6', 'هر بخشی، چه فولاد باشد و چه کشاورزی، باید سازگار شود.', [
            'Every',
            'sector,',
            'be',
            'it',
            'steel',
            'or',
            'farming,',
            'must',
            'adapt.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز سیاست و مقدارنماها',
        'درست یا غلط؟',
        ['grammar', 'en-c22-precision-quantifiers'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'عبارت «anything but simple» یعنی «به‌هیچ‌وجه ساده نیست» (خیلی پیچیده است).',
            true,
          ),
          tf(
            'b2',
            'عبارت «all but solved» یعنی «اصلاً حل نشده است».',
            false,
            'all but یعنی «تقریباً به‌طور کامل»؛ پس all but solved یعنی تقریباً کاملاً حل شده است.',
          ),
          tf(
            'b3',
            'بعد از however در بند تعمیمی باید بلافاصله صفت یا قید بیاید: However urgent it is.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «Scarcely no rainfall was recorded.» از نظر دستوری درست است.',
            false,
            'scarcely خودش بار منفی دارد؛ باید گفت «Scarcely any rainfall was recorded».',
          ),
          tf(
            'b5',
            'پیش از عدد در تخمین بالا می‌گوییم «upwards of fifty cities» و نه «upwards fifty cities».',
            true,
          ),
          tf(
            'b6',
            'جمله‌ی «No matter how is the target strict, we will meet it.» درست است.',
            false,
            'ترتیب درست: «No matter how strict the target is».',
          ),
          tf(
            'b7',
            'در ساختار رسمی «be it energy or transport» فعل همیشه به صورت be می‌ماند.',
            true,
          ),
          tf(
            'b8',
            'در بند «Whoever wins the vote» به جای will win از حال ساده استفاده می‌کنیم.',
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
        'نشست سیاست‌گذاری اقلیمی',
        'درباره‌ی بودجه‌ی سازگاری اقلیمی و گذار انرژی در پنل تخصصی گفت‌وگو کن.',
        ['communication', 'c22-climate'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'climate-panel',
            title: 'پنل آینده‌پژوهی و اقلیم',
            emoji: '🌿',
            setting: 'در همایش سیاست‌گذاری انرژی درباره‌ی گزارش جدید کربن‌زدایی پاسخ می‌دهی.',
            turns: [
              say(
                'Moderator',
                'Your report warns that municipal grids are falling behind. How widespread is the funding gap?',
                'گزارش شما هشدار می‌دهد شبکه‌های شهری عقب مانده‌اند. شکاف بودجه چقدر گسترده است؟',
              ),
              you(
                'The overwhelming majority of coastal towns lack storage; only a fraction of pledged grants have arrived.',
                [
                  'Upwards ten towns lack storage and scarcely no grants arrived.',
                  'شکل درست upwards of و scarcely any است (نه scarcely no).',
                ],
                [
                  'Virtually any towns have storage, so the gap is all but negligible.',
                  'virtually با none می‌آید و گفتن «شکاف ناچیز است» با هشدار گزارش در تضاد است.',
                ],
              ),
              say(
                'Moderator',
                'Some ministers argue that rapid decarbonisation is too costly before the next election cycle.',
                'برخی وزیران می‌گویند کربن‌زدایی سریع پیش از انتخابات بعدی بیش از حد پرهزینه است.',
              ),
              you(
                'However daunting the upfront cost may seem, crossing a tipping point will be anything but affordable.',
                [
                  'However it may seem daunting, the transition is all but affordable.',
                  'پس از However بلافاصله صفت می‌آید و all but affordable یعنی تقریباً مقرون‌به‌صرفه (برعکس منظور).',
                ],
                [
                  'No matter how is the cost high, whoever will win can ignore it.',
                  'ترتیب درست No matter how high the cost is و زمان درست Whoever wins است.',
                ],
              ),
              say(
                'Moderator',
                'Which industries should be prioritised first if parliament approves the new resilience fund?',
                'اگر پارلمان صندوق جدید تاب‌آوری را تصویب کند، کدام صنایع باید در اولویت باشند؟',
              ),
              you(
                'Every heavy sector—be it steel, cement, or shipping—needs clear thresholds and steady stewardship.',
                [
                  'Every heavy sector, is it steel or cement, can wait until 2050.',
                  'در این ساختار رسمی همیشه از be it … or … استفاده می‌کنیم.',
                ],
                [
                  'Whatever the subsidy, virtually none industries can ever decarbonise.',
                  'پیش از اسم جمع از virtually no (یا virtually none of the) استفاده می‌کنیم.',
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
        'چالش: سیاست‌گذاری و آینده',
        'همه‌ی ساختارها و مقدارنماهای واحد هفتم را بسنج.',
        ['vocabulary', 'c22-climate'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'mitigation', 'کاهش و مهار پیامدهای اقلیمی', [
            'سازگاری با تغییر اقلیم',
            'تنوع زیستی',
            'آینده‌نگری راهبردی',
          ]),
          qs('c2', 'tipping point', 'نقطه‌ی عطف برگشت‌ناپذیر', [
            'شبکه‌ی توزیع برق',
            'یارانه‌ی دولتی',
            'انتشار خالص صفر',
          ]),
          q(
            'c3',
            'Which sentence has the correct word order?',
            'However urgent the crisis is, consensus takes time.',
            [
              'However the crisis is urgent, consensus takes time.',
              'No matter how is the crisis urgent, consensus takes time.',
              'Whatever urgent the crisis is, consensus takes time.',
            ],
          ),
          q(
            'c4',
            'What does “The reform was anything but smooth” mean?',
            'The reform was very difficult, not smooth at all.',
            [
              'The reform was almost completely smooth.',
              'The reform was slightly smoother than expected.',
              'Only a fraction of the reform was difficult.',
            ],
          ),
          q(
            'c5',
            'Complete: “___ of twenty countries signed the biodiversity treaty.”',
            'Upwards',
            ['Scarcely', 'Virtually', 'Anything'],
          ),
          qs('c6', 'negligible', 'ناچیز و قابل‌چشم‌پوشی', [
            'نامتناسب و نابرابر',
            'نمایی و شتابان',
            'آستانه‌ی بحرانی',
          ]),
          q('c7', 'Complete: “The wetland has ___ but dried out after five arid years.”', 'all', [
            'anything',
            'scarcely',
            'virtually',
          ]),
          q('c8', 'Complete: “Every region, ___ it arid or alpine, requires a water plan.”', 'be', [
            'is',
            'was',
            'being',
          ]),
        ],
      },
    ),
  ],
};
