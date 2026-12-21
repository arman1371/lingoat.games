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

const U = 'en-c2-2-art';

const aestheticsList = vocabList(U, 'زیبایی‌شناسی و نقد هنری', [
  ['aesthetics', 'زیبایی‌شناسی', '🎨'],
  ['curator', 'نمایشگاه‌گردان، موزه‌دار', '🏛️'],
  ['retrospective', 'نمایشگاه مروری آثار یک هنرمند', '🖼️'],
  ['avant-garde', 'پیشرو و آوانگارد', '✨'],
  ['minimalism', 'کمینه‌گرایی، مینیمالیسم', '⬜'],
  ['patina', 'زنگار و جلوه‌ی کهنگی اصیل', '🏺'],
  ['chiaroscuro', 'تضاد تند نور و سایه در نقاشی', '🌓'],
  ['iconography', 'شمایل‌نگاری و نمادشناسی بصری', '🗿'],
  ['patronage', 'حمایت مالی از هنر و هنرمندان', '👑'],
  ['provenance', 'پیشینه و اصالت تاریخی اثر هنری', '📜'],
  ['sublime', 'والا و شکوهمند در زیبایی‌شناسی', '🏔️'],
  ['catharsis', 'تزکیه و پالایش عاطفی در هنر', '🎭'],
]);

const modifiersList = vocabList(U, 'توصیف‌گرها و صفت‌های هنری', [
  ['evocative', 'برانگیزاننده‌ی حس و خاطره', '🎻'],
  ['resonant', 'طنین‌انداز و عمیقاً اثرگذار', '🔔'],
  ['painstakingly', 'با وسواس و دقت فراوان', '🖌️'],
  ['starkly', 'به‌طور تند، عریان و آشکار', '⬛'],
  ['exquisitely', 'با ظرافت و زیبایی کم‌نظیر', '💎'],
  ['awe-inspiring', 'شگفتی‌برانگیز و باشکوه', '🌌'],
  ['thought-provoking', 'تأمل‌برانگیز', '💭'],
  ['much-vaunted', 'بسیار ستوده‌شده و پرآوازه', '📣'],
  ['little-known', 'کمترشناخته‌شده', '🔍'],
  ['hard-won', 'به‌دشواری به دست آمده', '🏅'],
  ['ill-fated', 'بدفرجام، ناکام', '🥀'],
  ['long-standing', 'دیرینه و پایدار', '⏳'],
]);

const all = [...aestheticsList, ...modifiersList];

export const art: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 6,
    title: 'Aesthetics & Culture',
    subtitle: 'نقد هنری و زیبایی‌شناسی: هم‌نشینی‌های حسی قید و صفت و صفت‌های مرکب وصفی',
    emoji: '🎨',
    goals: [
      'واژگان تخصصی نقد هنر مثل curator، provenance، chiaroscuro، sublime و catharsis را به کار ببرم',
      'هم‌نشینی‌های حسی قید + صفت (painstakingly crafted، hauntingly evocative، starkly minimalist) را دقیق بسازم',
      'صفت‌های مرکب وصفی با -ing و اسم مفعول (awe-inspiring، much-vaunted، hard-won، ill-fated) را درست تفکیک کنم',
      'قاعده‌ی خط تیره در قیدهای -ly و صفت‌های مرکب پیش و پس از اسم را بی‌خطا رعایت کنم',
    ],
    grammar: [
      'sensory adverb + adjective collocations: painstakingly crafted, hauntingly evocative, starkly minimalist, deeply resonant',
      'compound participle adjectives: awe-inspiring, thought-provoking, much-vaunted, little-known, hard-won, ill-fated',
    ],
    vocabFields: ['زیبایی‌شناسی و نقد هنری', 'توصیف‌گرها و صفت‌های هنری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-art', {
      a: {
        title: 'زیبایی‌شناسی و نقد هنری',
        description: 'اصطلاحات موزه، نقد تجسمی و نظریه‌ی هنر.',
        words: aestheticsList,
      },
      b: {
        title: 'توصیف‌گرها و صفت‌های هنری',
        description: 'قیدها و صفت‌های مرکب برای توصیف دقیق اثر هنری.',
        words: modifiersList,
      },
      listen: [
        'aesthetics',
        'curator',
        'retrospective',
        'provenance',
        'catharsis',
        'evocative',
        'painstakingly',
        'exquisitely',
      ],
      spell: [
        ['unscramble', 'curator', 'نمایشگاه‌گردان، موزه‌دار', '🏛️'],
        ['unscramble', 'sublime', 'والا و شکوهمند در زیبایی‌شناسی', '🏔️'],
        ['type', 'patina', 'زنگار و جلوه‌ی کهنگی اصیل', '🏺'],
        ['type', 'provenance', 'پیشینه و اصالت تاریخی اثر هنری', '📜'],
        ['type', 'catharsis', 'تزکیه و پالایش عاطفی در هنر', '🎭'],
        ['type', 'evocative', 'برانگیزاننده‌ی حس و خاطره', '🎻'],
      ],
    }),

    activity(
      U,
      'sort-modifiers',
      'sortit',
      meta(
        'انواع توصیف‌گرهای هنری',
        'هر ترکیب را بر اساس ساختار دستوری در دسته‌ی درست بگذار.',
        ['grammar', 'en-c22-participle-adjectives-c2'],
        1,
        3,
      ),
      {
        instruction: 'این توصیف‌گر به کدام الگو تعلق دارد؟',
        buckets: [
          { id: 'adv', label: 'قید (-ly) + صفت (بدون خط تیره)', emoji: '🖌️' },
          { id: 'ing', label: 'صفت مرکب با -ing (اثر فعال)', emoji: '✨' },
          { id: 'pp', label: 'صفت مرکب با اسم مفعول (وضعیت حاصل)', emoji: '🏛️' },
        ],
        items: cards('c', [
          ['painstakingly crafted', 'adv', 'با وسواس فراوان ساخته شده'],
          ['hauntingly evocative', 'adv', 'برانگیزاننده و دیرپا در ذهن'],
          ['starkly minimalist', 'adv', 'به‌شدت ساده و مینیمال'],
          ['exquisitely rendered', 'adv', 'با ظرافت کم‌نظیر اجرا شده'],
          ['awe-inspiring', 'ing', 'شگفتی‌برانگیز و باشکوه'],
          ['thought-provoking', 'ing', 'تأمل‌برانگیز'],
          ['long-standing', 'ing', 'دیرینه و پایدار'],
          ['much-vaunted', 'pp', 'بسیار ستوده‌شده و پرآوازه'],
          ['hard-won', 'pp', 'به‌دشواری به دست آمده'],
          ['sun-drenched', 'pp', 'غرق در آفتاب'],
        ]),
      },
    ),

    activity(
      U,
      'gap-sensory',
      'gapfill',
      meta(
        'هم‌نشینی‌های حسی و نقد هنری',
        'قید یا هم‌نشین دقیق را برای توصیف اثر انتخاب کن.',
        ['grammar', 'en-c22-sensory-modifiers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Each miniature inlay was ___ crafted over several months.',
            'painstakingly',
            [
              [
                'painstakingly-',
                'قیدهایی که به -ly ختم می‌شوند هرگز با خط تیره به صفت وصل نمی‌شوند.',
              ],
              ['starkly', 'starkly با minimalist یا contrasted هم‌نشین است، نه crafted.'],
              [
                'very',
                'در نثر نقد هنری C2 به‌جای very، قید دقیق هم‌نشین می‌آید و very با crafted طبیعی نیست.',
              ],
            ],
            'هر منبت‌کاری مینیاتوری طی چند ماه با وسواس فراوان ساخته شده بود.',
          ),
          g(
            'g2',
            'The cello solo provides a ___ evocative backdrop to the final act.',
            'hauntingly',
            [
              [
                'painstakingly',
                'painstakingly برای ساخت و کار دستی است، نه حال‌وهوای برانگیزاننده‌ی موسیقی.',
              ],
              ['hauntingly-', 'پس از قید -ly خط تیره نمی‌گذاریم.'],
              ['much', 'much با evocative هم‌نشینی طبیعی ندارد.'],
            ],
            'تک‌نوازی ویولنسل پس‌زمینه‌ای برانگیزاننده و ماندگار برای پرده‌ی پایانی می‌سازد.',
          ),
          g(
            'g3',
            'Visitors stepped into the museum’s ___ minimalist stone atrium.',
            'starkly',
            [
              ['very', 'minimalist صفتی خاص و غیرمعمول با very است؛ هم‌نشین طبیعی آن starkly است.'],
              ['deeply', 'deeply با resonant یا moving می‌آید، نه با minimalist.'],
              ['starkly-', 'بعد از قید -ly خط تیره نادرست است.'],
            ],
            'بازدیدکنندگان وارد حیاط سنگی به‌شدت مینیمال موزه شدند.',
          ),
          g(
            'g4',
            'Her memoir is a ___ resonant reflection on exile and memory.',
            'deeply',
            [
              ['starkly', 'starkly حس برهنگی و سادگی تند می‌دهد، نه عمق طنین عاطفی.'],
              ['painstakingly', 'painstakingly برای کار دست و جزئیات فنی است.'],
              ['deeply-', 'قیدهای -ly خط تیره نمی‌گیرند.'],
            ],
            'خاطره‌نگاری او تأملی عمیقاً طنین‌انداز درباره‌ی تبعید و حافظه است.',
          ),
          g(
            'g5',
            'The oil canvas is ___ textured, layered with ochre and ultramarine.',
            'richly',
            [
              ['starkly', 'تابلوی چندلایه و پررنگ با richly textured وصف می‌شود، نه starkly.'],
              ['richly-', 'بعد از قید -ly خط تیره نمی‌گذاریم.'],
              ['very', 'برای توصیف بافت نقاشی در سطح C2 هم‌نشین دقیق richly textured است.'],
            ],
            'بوم رنگ‌روغن پربافت و غنی است و با لایه‌های اخرایی و لاجوردی پوشیده شده.',
          ),
          g(
            'g6',
            'Critics praised the ___ rendered botanical illustrations.',
            'exquisitely',
            [
              ['exquisitely-', 'پس از قید -ly خط تیره نادرست است.'],
              ['deeply', 'deeply با rendered هم‌نشین نمی‌شود.'],
              ['hardly', 'hardly معنای منفی («به‌ندرت») دارد و با تحسین منتقدان نمی‌خواند.'],
            ],
            'منتقدان تصویرسازی‌های گیاه‌شناسیِ باظرافت اجراشده را ستودند.',
          ),
          g(
            'g7',
            'The lighting creates a ___ nuanced contrast between shadow and warm stone.',
            'subtly',
            [
              ['subtly-', 'قید -ly هرگز با خط تیره به صفت متصل نمی‌شود.'],
              ['very', 'nuanced به قید هم‌نشین subtly یا richly نیاز دارد.'],
              ['starkly', 'starkly به معنای «تند و عریان» با معنای ظریفِ nuanced در تضاد است.'],
            ],
            'نورپردازی تضادی ظریف و چندلایه میان سایه و سنگ گرم می‌آفریند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-compounds',
      'gapfill',
      meta(
        'صفت‌های مرکب وصفی',
        'شکل دقیق صفت مرکب (-ing یا اسم مفعول) را انتخاب کن.',
        ['grammar', 'en-c22-participle-adjectives-c2'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The cathedral’s ___ dome left the architects speechless.',
            'awe-inspiring',
            [
              [
                'awe-inspired',
                'گنبد شگفتی می‌آفریند (فاعل اثر)، پس وجه وصفی -ing لازم است، نه inspired.',
              ],
              ['awe-inspire', 'صفت مرکب با فعل ساده ساخته نمی‌شود.'],
              ['awes-inspiring', 'در صفت مرکب اسم نخست مفرد می‌ماند: awe-inspiring.'],
            ],
            'گنبد شکوهمند کلیسای جامع معماران را مبهوت گذاشت.',
          ),
          g(
            'g2',
            'Despite its hype, the ___ retrospective drew mixed reviews.',
            'much-vaunted',
            [
              [
                'much-vaunting',
                'نمایشگاه مورد ستایش قرار گرفته (مفعولی)، پس اسم مفعول vaunted لازم است.',
              ],
              ['many-vaunted', 'در این ترکیب ثابت همیشه قید much به کار می‌رود.'],
              ['much-vaunt', 'بخش دوم صفت مرکب باید اسم مفعول باشد.'],
            ],
            'با وجود هیاهو، نمایشگاه مروری بسیار ستوده‌شده نقدهای متفاوتی گرفت.',
          ),
          g(
            'g3',
            'The curator uncovered a ___ fresco hidden beneath Victorian plaster.',
            'little-known',
            [
              ['little-knowing', 'نقاشی دیواری «شناخته‌شده» است (مفعولی)، نه «شناسا».'],
              ['few-known', 'در این صفت مرکب ثابت از little استفاده می‌شود، نه few.'],
              ['little-knew', 'اسم مفعول know می‌شود known، نه knew.'],
            ],
            'نمایشگاه‌گردان نقاشی دیواری کمترشناخته‌شده‌ای زیر گچ دوره‌ی ویکتوریا کشف کرد.',
          ),
          g(
            'g4',
            'That ___ opera closed after only two performances.',
            'ill-fated',
            [
              ['ill-fating', 'صفت مرکب ثابت به معنای «بدفرجام» ill-fated است.'],
              ['bad-fated', 'هم‌نشین استاندارد در انگلیسی ill-fated است.'],
              ['ill-fate', 'پیش از اسم شکل وصفی با -ed لازم است.'],
            ],
            'آن اپرای بدفرجام پس از تنها دو اجرا تعطیل شد.',
          ),
          g(
            'g5',
            'The exhibition honours a ___ tradition of Persian tilework.',
            'long-standing',
            [
              ['long-stood', 'صفت مرکب درست به معنای «دیرینه» long-standing است، نه long-stood.'],
              ['longly-standing', 'قید در این ترکیب long است، نه longly.'],
              ['long-stand', 'برای نقش صفت پیش از اسم، شکل -ing لازم است.'],
            ],
            'این نمایشگاه سنت دیرینه‌ی کاشی‌کاری ایرانی را گرامی می‌دارد.',
          ),
          g(
            'g6',
            'The studio celebrates its ___ creative independence.',
            'hard-won',
            [
              ['hard-winning', 'استقلال «به دست آمده» است (مفعولی)، پس اسم مفعول won درست است.'],
              ['hardly-won', 'hardly یعنی «به‌ندرت/تقریباً هیچ» و معنا را برعکس می‌کند!'],
              ['hard-win', 'صفت مرکب باید با اسم مفعول won ساخته شود.'],
            ],
            'این استودیو استقلال خلاقانه‌ی به‌دشواری به دست آمده‌اش را جشن می‌گیرد.',
          ),
          g(
            'g7',
            'Her ___ documentary sparked debate across three continents.',
            'thought-provoking',
            [
              ['thought-provoked', 'مستند اندیشه را برمی‌انگیزد (اثر فعال)، پس -ing لازم است.'],
              ['thoughts-provoking', 'اسم نخست در صفت مرکب مفرد می‌ماند: thought-provoking.'],
              ['think-provoking', 'ترکیب استاندارد thought-provoking است.'],
            ],
            'مستند تأمل‌برانگیز او در سه قاره بحث برانگیخت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی نقد هنری',
        'واژه‌ها را با ترتیب طبیعی و صفت‌های مرکب درست بچین.',
        ['grammar', 'en-c22-participle-adjectives-c2'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'این گالری مجموعه‌ای از گلدان‌های با وسواس ساخته‌شده به نمایش می‌گذارد.',
            [
              'The',
              'gallery',
              'displays',
              'a',
              'collection',
              'of',
              'painstakingly',
              'crafted',
              'vessels.',
            ],
            { extra: ['very'] },
          ),
          sent('s2', 'نمایشگاه مروری بسیار ستوده‌شده سرانجام در پاییز گشایش یافت.', [
            'The',
            'much-vaunted',
            'retrospective',
            'finally',
            'opened',
            'in',
            'autumn.',
          ]),
          sent(
            's3',
            'او پرتره‌ای برانگیزاننده و ماندگار از یک شهر ساحلی خلق کرد.',
            [
              'She',
              'created',
              'a',
              'hauntingly',
              'evocative',
              'portrait',
              'of',
              'a',
              'coastal',
              'town.',
            ],
            { extra: ['haunting'] },
          ),
          sent('s4', 'این مستند تأمل‌برانگیز فرضیات دیرینه را به چالش می‌کشد.', [
            'This',
            'thought-provoking',
            'documentary',
            'challenges',
            'long-standing',
            'assumptions.',
          ]),
          sent('s5', 'آن حیاط غرق در آفتاب حس والایی و آرامش می‌بخشد.', [
            'That',
            'sun-drenched',
            'courtyard',
            'offers',
            'a',
            'sense',
            'of',
            'the',
            'sublime.',
          ]),
          sent('s6', 'نقاشی دیواری کمترشناخته‌شده پشت لایه‌ای از گچ پنهان بود.', [
            'The',
            'little-known',
            'fresco',
            'lay',
            'hidden',
            'beneath',
            'a',
            'layer',
            'of',
            'plaster.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز نقد هنری', 'درست یا غلط؟', ['grammar', 'en-c22-sensory-modifiers'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'در ترکیب «a painstakingly-crafted violin» گذاشتن خط تیره پس از قید -ly اشتباه است.',
            true,
          ),
          tf(
            'b2',
            'برای توصیف گنبدی شکوهمند می‌گوییم «an awe-inspired dome».',
            false,
            'گنبد شگفتی می‌آفریند، پس باید گفت «an awe-inspiring dome».',
          ),
          tf(
            'b3',
            'عبارت «much-vaunted» برای چیزی به کار می‌رود که بسیار از آن تعریف و تبلیغ شده است.',
            true,
          ),
          tf(
            'b4',
            'واژه‌ی provenance در دنیای هنر به پیشینه و زنجیره‌ی مالکیت و اصالت اثر اشاره دارد.',
            true,
          ),
          tf(
            'b5',
            'ترکیب «a long-stood rivalry» شکل استاندارد انگلیسی برای رقابت دیرینه است.',
            false,
            'شکل درست «a long-standing rivalry» است.',
          ),
          tf('b6', 'chiaroscuro به تضاد چشمگیر نور و سایه در نقاشی یا سینما اشاره می‌کند.', true),
          tf(
            'b7',
            'ترکیب «hardly-won» هم‌معنای «hard-won» (به‌دشواری به دست آمده) است.',
            false,
            'hardly یعنی «به‌ندرت/تقریباً هیچ»؛ شکل درست «hard-won» است.',
          ),
          tf(
            'b8',
            'هم‌نشینی «starkly minimalist» برای توصیف معماری بسیار ساده و کمینه‌گرا کاملاً طبیعی است.',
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
        'در گشایش نمایشگاه موزه',
        'با نمایشگاه‌گردان درباره‌ی آثار و سبک نمایشگاه گفت‌وگو کن.',
        ['communication', 'c22-art'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'gallery-opening',
            title: 'گشایش نمایشگاه هنری',
            emoji: '🖼️',
            setting:
              'در شب افتتاحیه‌ی یک نمایشگاه مروری با نمایشگاه‌گردان درباره‌ی آثار گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Nadia (Curator)',
                'Welcome to the retrospective! We redesigned the main hall to let the sculptures breathe. How does the space strike you?',
                'به نمایشگاه مروری خوش آمدی! تالار اصلی را بازطراحی کردیم تا مجسمه‌ها نفس بکشند. فضا چه حسی به تو می‌دهد؟',
              ),
              you(
                'The starkly minimalist atrium makes the richly textured bronze pieces stand out immediately.',
                [
                  'The very-minimalist atrium makes the deeply crafted bronze pieces look loud.',
                  'به‌جای very-minimalist و deeply crafted باید از starkly minimalist و richly textured یا painstakingly crafted استفاده کرد.',
                ],
                [
                  'The painstakingly-crafted atrium is full of awe-inspired ceilings.',
                  'بعد از قید -ly خط تیره نمی‌آید و برای سقف شکوهمند awe-inspiring درست است.',
                ],
              ),
              say(
                'Nadia (Curator)',
                'Wait until you see the north wing—we finally verified the provenance of a portrait nobody had exhibited since 1924.',
                'صبر کن تا بخش شمالی را ببینی — بالاخره اصالت پرتره‌ای را تأیید کردیم که از ۱۹۲۴ کسی نمایشش نداده بود.',
              ),
              you(
                'Uncovering such a little-known gem must feel like a hard-won triumph for your archive team.',
                [
                  'Uncovering such a little-knowing gem must feel like a hardly-won triumph.',
                  'شکل درست صفت‌های مرکب مفعولی little-known و hard-won است.',
                ],
                [
                  'Uncovering such a long-stood gem must feel like a much-vaunting triumph.',
                  'صفت‌های درست long-standing و much-vaunted هستند.',
                ],
              ),
              say(
                'Nadia (Curator)',
                'Indeed—and the dramatic chiaroscuro in her late canvases still moves visitors to silence.',
                'به‌راستی — و تضاد چشمگیر نور و سایه در بوم‌های پایانی او هنوز بازدیدکنندگان را به سکوت می‌برد.',
              ),
              you(
                'It is deeply resonant—that quiet catharsis is what separates true art from mere spectacle.',
                [
                  'It is starkly catharsis—that patina separates curators from museums.',
                  'starkly با اسم catharsis ترکیب نمی‌شود و معنا با بافت جمله نمی‌خواند.',
                ],
                [
                  'It is an ill-fated patronage that nobody wants to revisit.',
                  'این جمله با تحسین اثر و حال‌وهوای گفت‌وگو در تضاد است.',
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
        'چالش: زیبایی‌شناسی و فرهنگ',
        'واژگان نقد هنری و صفت‌های مرکب واحد ششم را بسنج.',
        ['vocabulary', 'c22-art'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'provenance', 'پیشینه و اصالت تاریخی اثر هنری', [
            'حمایت مالی از هنر و هنرمندان',
            'تضاد تند نور و سایه در نقاشی',
            'تزکیه و پالایش عاطفی در هنر',
          ]),
          qs('c2', 'chiaroscuro', 'تضاد تند نور و سایه در نقاشی', [
            'زنگار و جلوه‌ی کهنگی اصیل',
            'شمایل‌نگاری و نمادشناسی بصری',
            'کمینه‌گرایی، مینیمالیسم',
          ]),
          q(
            'c3',
            'Which collocation is punctuated and phrased correctly?',
            'a painstakingly crafted cello',
            ['a painstakingly-crafted cello', 'a deeply crafted cello', 'a starkly crafted cello'],
          ),
          q(
            'c4',
            'Which compound adjective describes an exhibition praised heavily in advance?',
            'much-vaunted',
            ['much-vaunting', 'ill-fated', 'hard-won'],
          ),
          q(
            'c5',
            'Which phrase correctly describes a cathedral that fills viewers with wonder?',
            'an awe-inspiring cathedral',
            [
              'an awe-inspired cathedral',
              'an awes-inspiring cathedral',
              'an awe-inspire cathedral',
            ],
          ),
          qs('c6', 'catharsis', 'تزکیه و پالایش عاطفی در هنر', [
            'نمایشگاه مروری آثار یک هنرمند',
            'نمایشگاه‌گردان، موزه‌دار',
            'والا و شکوهمند در زیبایی‌شناسی',
          ]),
          q('c7', 'Complete: “The gallery favours a ___ minimalist aesthetic.”', 'starkly', [
            'starkly-',
            'deeply',
            'painstakingly',
          ]),
          q('c8', 'Which compound adjective means “doomed to fail”?', 'ill-fated', [
            'long-standing',
            'thought-provoking',
            'hard-won',
          ]),
        ],
      },
    ),
  ],
};
