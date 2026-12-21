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

const U = 'en-c2-2-proverbs';

const proverbList = vocabList(U, 'ضرب‌المثل و حکمت زبانی', [
  ['adage', 'مثل کهن و پذیرفته‌شده', '📜'],
  ['aphorism', 'جمله‌ی قصار پرمغز', '💎'],
  ['maxim', 'اصل اخلاقی کوتاه', '🧭'],
  ['truism', 'حقیقت بدیهی و تکراری', '🔁'],
  ['cliche', 'کلیشه‌ی فرسوده', '🧱'],
  ['parable', 'حکایت آموزنده', '📖'],
  ['folklore', 'فرهنگ عامه', '🏺'],
  ['epigram', 'تک‌گویی کوتاه و نیش‌دار', '🪶'],
  ['proverbial', 'ضرب‌المثل‌شده، زبانزد', '🌟'],
  ['wit', 'ذکاوت و طنز کلامی', '⚡'],
  ['brevity', 'ایجاز و کوتاهی سخن', '✂️'],
  ['moral', 'نتیجه‌ی اخلاقی داستان', '⚖️'],
]);

const allusionList = vocabList(U, 'اشارات فرهنگی و اسطوره‌ای', [
  ['Achilles’ heel', 'پاشنه‌ی آشیل، نقطه‌ضعف مهلک', '🦶'],
  ['Pandora’s box', 'جعبه‌ی پاندورا، سرچشمه‌ی دردسرهای بی‌پایان', '📦'],
  ['Pyrrhic victory', 'پیروزی پیرهووسی، پیروزی پرهزینه', '🏆'],
  ['catch-22', 'بن‌بست دوگانه و متناقض', '🔄'],
  ['ivory tower', 'برج عاج، انزوای دور از واقعیت', '🏰'],
  ['Trojan horse', 'اسب تروا، تهدید پنهان در پوشش دوست', '🐴'],
  ['Hobson’s choice', 'انتخاب صوریِ «همین یا هیچ»', '🚪'],
  ['red herring', 'رد گم کردن، موضوع انحرافی', '🐟'],
  ['Sisyphean', 'تلاش بی‌پایان و بی‌ثمر (سیزیفی)', '🪨'],
  ['quixotic', 'آرمان‌گرایانه‌ی غیرعملی (دون‌کیشوتی)', '🌬️'],
  ['draconian', 'بسیار سخت‌گیرانه و خشن', '⚔️'],
  ['laconic', 'کم‌گو و گزیده‌گو', '🗣️'],
]);

const all = [...proverbList, ...allusionList];

export const proverbs: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 4,
    title: 'Proverbs & Allusions',
    subtitle: 'ساختار حذفی ضرب‌المثل‌ها و اشارات فرهنگی، اسطوره‌ای و ادبی در انگلیسی سطح استادی',
    emoji: '🏺',
    goals: [
      'واژگان حوزه‌ی حکمت زبانی مثل adage، aphorism، maxim و epigram را از هم تمیز بدهم',
      'ساختار حذفی و کهن ضرب‌المثل‌ها (Easy come, easy go؛ Waste not, want not) را دقیق بشناسم',
      'اشارات فرهنگی مثل Achilles’ heel، Pandora’s box، Pyrrhic victory و catch-22 را درست به کار ببرم',
      'صفت‌های برآمده از تاریخ و ادبیات (Sisyphean، quixotic، draconian، laconic) را در گفتار و نوشتار بفهمم',
    ],
    grammar: [
      'elliptical proverb syntax: Out of sight, out of mind; Easy come, easy go; The sooner, the better; Waste not, want not',
      'cultural & literary allusions: Achilles’ heel, Pandora’s box, Pyrrhic victory, catch-22, ivory tower, Trojan horse, Hobson’s choice, red herring',
    ],
    vocabFields: ['ضرب‌المثل و حکمت زبانی', 'اشارات فرهنگی و اسطوره‌ای'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-heritage', {
      a: {
        title: 'ضرب‌المثل و حکمت زبانی',
        description: 'نام انواع گفته‌های کوتاه، حکایت و طنز کلامی.',
        words: proverbList,
      },
      b: {
        title: 'اشارات فرهنگی و اسطوره‌ای',
        description: 'ارجاع‌های تاریخی و ادبی پرکاربرد در مطبوعات و گفتگو.',
        words: allusionList,
      },
      listen: [
        'aphorism',
        'folklore',
        'proverbial',
        'brevity',
        'ivory tower',
        'red herring',
        'draconian',
        'laconic',
      ],
      spell: [
        ['unscramble', 'adage', 'مثل کهن و پذیرفته‌شده', '📜'],
        ['unscramble', 'maxim', 'اصل اخلاقی کوتاه', '🧭'],
        ['type', 'aphorism', 'جمله‌ی قصار پرمغز', '💎'],
        ['type', 'brevity', 'ایجاز و کوتاهی سخن', '✂️'],
        ['type', 'draconian', 'بسیار سخت‌گیرانه و خشن', '⚔️'],
        ['type', 'laconic', 'کم‌گو و گزیده‌گو', '🗣️'],
      ],
    }),

    activity(
      U,
      'sort-proverbs',
      'sortit',
      meta(
        'ساختار ضرب‌المثل‌ها',
        'ببین هر ضرب‌المثل از کدام الگوی نحوی استفاده می‌کند.',
        ['grammar', 'en-c22-proverb-grammar'],
        1,
        3,
      ),
      {
        instruction: 'این ضرب‌المثل چه نوع الگوی ساختاری دارد؟',
        buckets: [
          { id: 'ellipsis', label: 'حذف و تقارن دوپاره', emoji: '✂️' },
          { id: 'comparative', label: 'مقایسه‌ی حذفی (Better / The … the …)', emoji: '⚖️' },
          { id: 'archaic', label: 'امر کهن یا ساخت ثابت قدیمی', emoji: '📜' },
        ],
        items: cards('c', [
          ['Out of sight, out of mind.', 'ellipsis', 'از دل برود هر آنکه از دیده برفت.'],
          ['Easy come, easy go.', 'ellipsis', 'بادآورده را باد می‌برد.'],
          ['Better safe than sorry.', 'comparative', 'احتیاط شرط عقل است.'],
          ['The sooner, the better.', 'comparative', 'هرچه زودتر، بهتر.'],
          ['Waste not, want not.', 'archaic', 'اسراف نکن تا محتاج نشوی.'],
          ['Nothing ventured, nothing gained.', 'ellipsis', 'نابرده رنج گنج میسر نمی‌شود.'],
          ['Better late than never.', 'comparative', 'دیر رسیدن بهتر از هرگز نرسیدن است.'],
          ['The more, the merrier.', 'comparative', 'هرچه بیشتر، خوش‌تر.'],
          ['Judge not, lest ye be judged.', 'archaic', 'قضاوت نکن تا قضاوت نشوی.'],
          ['Once bitten, twice shy.', 'ellipsis', 'مارگزیده از ریسمان سیاه و سفید می‌ترسد.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-proverbs',
      'gapfill',
      meta(
        'تکمیل ضرب‌المثل‌های حذفی',
        'واژه‌ی دقیق را در ساختار ثابت ضرب‌المثل بگذار.',
        ['grammar', 'en-c22-proverb-grammar'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Out of sight, out of ___.',
            'mind',
            [
              ['the mind', 'در این ضرب‌المثل حذفی حرف تعریف the نمی‌آید.'],
              ['heart', 'معادل فارسی از «دل» می‌گوید اما در انگلیسی دقیقاً out of mind است.'],
              ['memory', 'ساختار ثابت ضرب‌المثل out of mind است.'],
            ],
            'از دل برود هر آنکه از دیده برفت.',
          ),
          g(
            'g2',
            'Easy come, easy ___.',
            'go',
            [
              ['goes', 'در تقارن حذفی ضرب‌المثل هر دو فعل ساده می‌آیند: come / go.'],
              ['went', 'گذشته در این مثل ثابت به کار نمی‌رود.'],
              ['gone', 'جفت ثابت easy come، عبارت easy go است.'],
            ],
            'بادآورده را باد می‌برد.',
          ),
          g(
            'g3',
            'Better safe than ___.',
            'sorry',
            [
              ['sad', 'جفت هم‌آوا و ثابت در انگلیسی Better safe than sorry است.'],
              ['regret', 'بعد از than در این تقارن صفت (sorry) می‌آید نه اسم/فعل.'],
              ['sorrier', 'بعد از صفت ساده‌ی safe، صفت ساده‌ی sorry می‌آید.'],
            ],
            'احتیاط شرط عقل است (سالم ماندن بهتر از پشیمانی است).',
          ),
          g(
            'g4',
            'The sooner we settle the dispute, ___ better.',
            'the',
            [
              ['more', 'better خودش تفضیلی است و در الگوی The … the … حرف the لازم است.'],
              ['a', 'در ساختار تفضیلی متقارن همیشه the می‌آید: The sooner, the better.'],
              ['is', 'در این الگوی حذفی the پیش از صفت تفضیلی می‌آید.'],
            ],
            'هرچه زودتر اختلاف را حل کنیم، بهتر است.',
          ),
          g(
            'g5',
            'Waste not, ___ not.',
            'want',
            [
              ['need', 'واژه‌ی کهن want در اینجا به معنای «محتاج شدن» و بخش ثابت مثل است.'],
              ['lack', 'در این مثل ثابت از want not استفاده می‌شود.'],
              ['lose', 'جفت ثابت Waste not، عبارت want not است.'],
            ],
            'اسراف نکن تا محتاج نشوی.',
          ),
          g(
            'g6',
            'Nothing ventured, nothing ___.',
            'gained',
            [
              ['gain', 'برای تقارن با اسم مفعول ventured، اسم مفعول gained لازم است.'],
              ['gaining', 'جفت ventured اسم مفعول gained است.'],
              ['wins', 'مثل ثابت انگلیسی Nothing ventured, nothing gained است.'],
            ],
            'نابرده رنج گنج میسر نمی‌شود.',
          ),
          g(
            'g7',
            'The more haste, the ___ speed.',
            'less',
            [
              ['fewer', 'speed اسم غیرقابل‌شمارش است؛ پس less می‌آید نه fewer.'],
              ['least', 'در الگوی The … the … صفت تفضیلی (less) می‌آید، نه عالی.'],
              ['little', 'اینجا شکل تفضیلی (less) لازم است.'],
            ],
            'عجله سرعت کار را کم می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-allusions',
      'gapfill',
      meta(
        'اشارات فرهنگی در بافت جمله',
        'اشاره‌ی فرهنگی دقیق را برای هر موقعیت انتخاب کن.',
        ['grammar', 'en-c22-cultural-allusions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Unreliable supply chains proved to be the startup’s ___.',
            'Achilles’ heel',
            [
              ['ivory tower', 'ivory tower به معنای انزوای فکری است، نه نقطه‌ضعف مهلک.'],
              ['red herring', 'red herring موضوع انحرافی است، نه نقطه‌ضعف درونی.'],
              ['Hobson’s choice', 'Hobson’s choice یعنی انتخاب صوری «همین یا هیچ».'],
            ],
            'زنجیره‌ی تأمین ناپایدار، پاشنه‌ی آشیل آن استارتاپ از آب درآمد.',
          ),
          g(
            'g2',
            'Reopening border treaties could unlock a ___ of territorial claims.',
            'Pandora’s box',
            [
              [
                'Pyrrhic victory',
                'Pyrrhic victory پیروزی پرهزینه است، نه سرچشمه‌ی بحران‌های زنجیره‌ای.',
              ],
              [
                'Trojan horse',
                'Trojan horse تهدیدی در پوشش هدیه است، نه باز کردن باب دردسرهای بی‌پایان.',
              ],
              ['catch-22', 'catch-22 بن‌بست دو شرط متناقض است.'],
            ],
            'بازگشایی معاهده‌های مرزی می‌تواند جعبه‌ی پاندورای ادعاهای ارضی را بگشاید.',
          ),
          g(
            'g3',
            'They won the patent lawsuit, yet legal fees bankrupted them—a classic ___.',
            'Pyrrhic victory',
            [
              ['Trojan horse', 'اسب تروا فریب پنهان در پوشش دوستی است.'],
              ['red herring', 'موضوع انحرافی ربطی به پیروزی پرهزینه ندارد.'],
              ['ivory tower', 'برج عاج به معنای دوری از واقعیت عملی است.'],
            ],
            'در دعوای ثبت اختراع برنده شدند، اما هزینه‌های دادرسی ورشکستشان کرد — یک پیروزی پیرهووسی تمام‌عیار.',
          ),
          g(
            'g4',
            'You cannot get a local bank account without an address, nor rent a flat without a bank account—a genuine ___.',
            'catch-22',
            [
              [
                'Hobson’s choice',
                'در Hobson’s choice فقط یک گزینه هست؛ اینجا دو شرط یکدیگر را قفل کرده‌اند.',
              ],
              ['Achilles’ heel', 'این وضعیت یک بن‌بست متناقض است، نه نقطه‌ضعف پنهان.'],
              ['Pandora’s box', 'اینجا دور باطل دو شرط است، نه پیامدهای زنجیره‌ای.'],
            ],
            'بدون نشانی نمی‌توانی حساب بانکی باز کنی و بدون حساب بانکی خانه اجاره کنی — یک بن‌بست دوگانه‌ی واقعی.',
          ),
          g(
            'g5',
            'The free browser extension acted as a ___, quietly harvesting user passwords.',
            'Trojan horse',
            [
              ['red herring', 'red herring حواس‌پرتی است، نه ابزار نفوذ پنهان در پوشش مفید.'],
              ['Pyrrhic victory', 'اینجا پیروزی پرهزینه مطرح نیست.'],
              ['ivory tower', 'برج عاج به انزوای نظری اشاره دارد.'],
            ],
            'افزونه‌ی رایگان مرورگر مثل اسب تروا عمل کرد و بی‌صدا گذرواژه‌ی کاربران را جمع‌آوری کرد.',
          ),
          g(
            'g6',
            'The spokesperson’s remark about office decor was a ___ to avoid budget questions.',
            'red herring',
            [
              ['Trojan horse', 'اینجا هدف پرت کردن حواس از موضوع اصلی است، نه نفوذ پنهان.'],
              ['catch-22', 'دو شرط متناقض در کار نیست.'],
              ['Achilles’ heel', 'پاشنه‌ی آشیل یعنی نقطه‌ضعف مهلک.'],
            ],
            'اشاره‌ی سخنگو به دکور دفتر ترفندی انحرافی برای فرار از پرسش‌های بودجه‌ای بود.',
          ),
          g(
            'g7',
            'Accepting the single salary offer or walking away empty-handed was a ___.',
            'Hobson’s choice',
            [
              ['catch-22', 'اینجا دو شرط متناقض نیست؛ یک گزینه‌ی «بگیر یا نگیر» است.'],
              ['Pandora’s box', 'این عبارت به دردسرهای بی‌پایان اشاره دارد.'],
              ['Pyrrhic victory', 'اینجا صحبت از پیروزی پرهزینه نیست.'],
            ],
            'پذیرفتن تنها پیشنهاد حقوق یا دست خالی رفتن، انتخابی صوری (همین یا هیچ) بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با ضرب‌المثل و اشاره',
        'واژه‌ها را به ترتیب درست بچین.',
        ['grammar', 'en-c22-cultural-allusions'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'تأمین مالی ضعیف، پاشنه‌ی آشیل آن پروژه شد.', [
            'Weak',
            'funding',
            'became',
            'the',
            'project’s',
            'Achilles’',
            'heel.',
          ]),
          sent('s2', 'هرچه زودتر شواهد را منتشر کنند، بهتر است.', [
            'The',
            'sooner',
            'they',
            'publish',
            'the',
            'evidence,',
            'the',
            'better.',
          ]),
          sent('s3', 'منتقدان پژوهشگران را به ماندن در برج عاج متهم کردند.', [
            'Critics',
            'accused',
            'the',
            'scholars',
            'of',
            'living',
            'in',
            'an',
            'ivory',
            'tower.',
          ]),
          sent('s4', 'اسراف نکن تا محتاج نشوی؛ این مثل کهن هنوز صادق است.', [
            'Waste',
            'not,',
            'want',
            'not;',
            'the',
            'old',
            'adage',
            'still',
            'holds.',
          ]),
          sent('s5', 'آن بند رایگان مثل اسب تروا عمل کرد.', [
            'That',
            'free',
            'clause',
            'acted',
            'as',
            'a',
            'Trojan',
            'horse.',
          ]),
          sent('s6', 'برنده شدن در آن دعوا با این هزینه پیروزی پیرهووسی بود.', [
            'Winning',
            'that',
            'lawsuit',
            'at',
            'such',
            'cost',
            'was',
            'a',
            'Pyrrhic',
            'victory.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز ضرب‌المثل و اشارات',
        'درست یا غلط؟',
        ['grammar', 'en-c22-cultural-allusions'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'عبارت «Out of sight, out of mind.» از حذف فاعل و فعل be استفاده می‌کند.', true),
          tf(
            'b2',
            '«Pyrrhic victory» یعنی پیروزی سریع و کم‌هزینه.',
            false,
            'Pyrrhic victory پیروزی‌ای است که هزینه‌اش آن‌قدر سنگین است که عملاً شبیه شکست است.',
          ),
          tf('b3', '«catch-22» به بن‌بستی اشاره دارد که دو شرط متناقض راه خروج را می‌بندند.', true),
          tf(
            'b4',
            '«red herring» یعنی یک نقطه‌ضعف پنهان در سامانه‌ای قدرتمند.',
            false,
            'نقطه‌ضعف مهلک Achilles’ heel است؛ red herring یعنی موضوع انحرافی برای پرت کردن حواس.',
          ),
          tf('b5', 'صفت «draconian» به قوانین یا مجازات‌های بسیار سخت‌گیرانه اشاره دارد.', true),
          tf(
            'b6',
            'در انگلیسی امروز، شکل درست ضرب‌المثل «More soon, more better.» است.',
            false,
            'شکل درست «The sooner, the better.» است.',
          ),
          tf('b7', 'صفت «laconic» یعنی کم‌گو و گزیده‌گو.', true),
          tf(
            'b8',
            '«Hobson’s choice» یعنی داشتن ده‌ها گزینه‌ی عالی برای انتخاب.',
            false,
            'Hobson’s choice یعنی انتخاب صوری: یا تنها گزینه‌ی موجود را بردار یا هیچ‌چیز.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بحث در تحریریه‌ی مجله',
        'برای تیتر و سرمقاله از اشارات فرهنگی دقیق استفاده کن.',
        ['communication', 'c22-heritage'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'editorial-desk',
            title: 'نشست تحریریه',
            emoji: '📰',
            setting: 'در تحریریه‌ی هفته‌نامه با سردبیر درباره‌ی تیتر گزارش فناوری بحث می‌کنی.',
            turns: [
              say(
                'Nadia',
                'The firm won its monopoly case, yet lost half its customers and spent a fortune on lawyers. How should we frame it?',
                'شرکت در پرونده‌ی انحصار برنده شد، اما نیمی از مشتریانش را از دست داد و ثروتی خرج وکلا کرد. چطور توصیفش کنیم؟',
              ),
              you(
                'Call it a Pyrrhic victory—the legal win cost far more than it gained.',
                [
                  'Call it an ivory tower—they lived far from practical reality.',
                  'برج عاج به انزوای فکری اشاره دارد، نه پیروزی پرهزینه.',
                ],
                [
                  'Call it a red herring—it distracted readers from their profits.',
                  'اینجا پیروزیِ همراه با زیان سنگین مطرح است که دقیقاً Pyrrhic victory است.',
                ],
              ),
              say(
                'Nadia',
                'Nice. And what about the spokesperson suddenly bringing up a minor logo redesign during the hearings?',
                'عالی. و درباره‌ی اینکه سخنگو وسط جلسه‌ی استماع ناگهان بحث طراحی لوگو را پیش کشید چه بگوییم؟',
              ),
              you(
                'That was an obvious red herring meant to divert attention from privacy breaches.',
                [
                  'That was a classic catch-22 with two contradictory conditions.',
                  'طرح موضوع بی‌ربط برای حواس‌پرتی red herring است، نه بن‌بست دوگانه.',
                ],
                [
                  'That was Hobson’s choice because reporters had only one logo to pick.',
                  'اینجا پرت کردن حواس از اصل مسئله مطرح است، پس red herring دقیق است.',
                ],
              ),
              say(
                'Nadia',
                'One last thing—our columnist wrote “Waste not, want not” in the opening paragraph. Should we modernise it to “Don’t waste”?',
                'یک نکته‌ی آخر — ستون‌نویس در بند اول نوشته «Waste not, want not». آیا به «Don’t waste» عوضش کنیم؟',
              ),
              you(
                'Keep the original adage intact; its archaic brevity gives the line its punch.',
                [
                  'Change it to “Do not waste, do not want” so it sounds more poetic.',
                  'ضرب‌المثل‌های ثابت با تغییر دادن ساختار کهنشان، آهنگ و شناخته‌شدگی خود را از دست می‌دهند.',
                ],
                [
                  'Drop “want” and replace it with “need” to fix the grammar.',
                  'want not بخش ثابت این ضرب‌المثل است و نباید تغییر کند.',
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
        'چالش: ضرب‌المثل و اشارات',
        'همه‌ی آموخته‌های واحد چهارم را بسنج.',
        ['vocabulary', 'c22-heritage'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'aphorism', 'جمله‌ی قصار پرمغز', [
            'کلیشه‌ی فرسوده',
            'فرهنگ عامه',
            'حکایت آموزنده',
          ]),
          qs('c2', 'Sisyphean', 'تلاش بی‌پایان و بی‌ثمر (سیزیفی)', [
            'کم‌گو و گزیده‌گو',
            'بسیار سخت‌گیرانه و خشن',
            'آرمان‌گرایانه‌ی غیرعملی (دون‌کیشوتی)',
          ]),
          q('c3', 'Complete the proverb: “Nothing ventured, ___.”', 'nothing gained', [
            'nothing gain',
            'nothing winning',
            'no gained',
          ]),
          q(
            'c4',
            'Which allusion describes a deceptive gift that hides a threat?',
            'Trojan horse',
            ['ivory tower', 'Pyrrhic victory', 'Hobson’s choice'],
          ),
          q(
            'c5',
            'Which allusion describes a no-win dilemma caused by two conflicting rules?',
            'catch-22',
            ['Achilles’ heel', 'Pandora’s box', 'red herring'],
          ),
          qs('c6', 'quixotic', 'آرمان‌گرایانه‌ی غیرعملی (دون‌کیشوتی)', [
            'ضرب‌المثل‌شده، زبانزد',
            'نتیجه‌ی اخلاقی داستان',
            'ذکاوت و طنز کلامی',
          ]),
          q('c7', 'Complete the proverb: “The sooner, ___.”', 'the better', [
            'more better',
            'a better',
            'better is',
          ]),
          q(
            'c8',
            'A single fatal vulnerability in an otherwise mighty system is its ___.',
            'Achilles’ heel',
            ['Pandora’s box', 'red herring', 'ivory tower'],
          ),
        ],
      },
    ),
  ],
};
