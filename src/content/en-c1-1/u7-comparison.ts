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

const U = 'en-c1-1-comparison';

const macroList = vocabList(U, 'اقتصاد کلان و شاخص‌ها', [
  ['inflation', 'تورم', '📈'],
  ['recession', 'رکود اقتصادی', '📉'],
  ['liquidity', 'نقدینگی', '💧'],
  ['tariff', 'تعرفه‌ی گمرکی', '🛃'],
  ['margin', 'حاشیه‌ی سود', '📊'],
  ['volatile', 'پرنوسان، بی‌ثبات', '🎢'],
  ['output', 'تولید، برون‌داد اقتصادی', '🏭'],
  ['deficit', 'کسری بودجه یا تراز', '➖'],
  ['surplus', 'مازاد بودجه یا تولید', '➕'],
  ['yield', 'بازدهی، سود سرمایه‌گذاری', '🌾'],
  ['subsidy', 'یارانه', '🏷️'],
  ['benchmark', 'شاخص معیار، محک', '📏'],
]);

const marketList = vocabList(U, 'بازار، هزینه و ارزیابی', [
  ['settlement', 'تسویه‌ی مالی', '💳'],
  ['forecast', 'پیش‌بینی اقتصادی', '🔭'],
  ['reckless', 'بی‌پروا، غیرمسئولانه', '⚠️'],
  ['swift', 'سریع، شتابان', '⚡'],
  ['modest', 'محدود، معتدل', '📉'],
  ['rival', 'رقیب تجاری', '🏁'],
  ['shortage', 'کمبود عرضه', '📦'],
  ['expansion', 'گسترش، رشد اقتصادی', '🚀'],
  ['borrower', 'وام‌گیرنده', '🏦'],
  ['discipline', 'انضباط مالی', '🧮'],
  ['identical', 'کاملاً یکسان', '👯'],
  ['absurd', 'پوچ، غیرمنطقی', '🌀'],
]);

const all = [...macroList, ...marketList];

export const comparison: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 7,
    title: 'Precision & Degree',
    subtitle:
      'مقایسه‌ی پیشرفته (the more … the more / nowhere near as / all the more) و قیدهای شدت (utterly / virtually / marginally)',
    emoji: '📊',
    goals: [
      'با The + تفضیلی …، the + تفضیلی … رابطه‌ی متقابل متغیرهای اقتصادی را بیان کنم',
      'از nowhere near as، nothing like as، twice/half as … as و all the more دقیق استفاده کنم',
      'صفت‌های درجه‌پذیر، مطلق و تفضیلی را از هم تفکیک کنم',
      'قیدهای شدتِ هم‌نشینِ درست (utterly، virtually، downright، infinitely، marginally) را به کار ببرم',
    ],
    grammar: ['advanced comparison', 'gradable vs. ungradable intensifiers'],
    vocabFields: ['اقتصاد کلان و شاخص‌ها', 'بازار، هزینه و ارزیابی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'economy', {
      a: {
        title: 'اقتصاد کلان و شاخص‌ها',
        description: 'واژه‌های کلیدی برای تحلیل تورم، نقدینگی و تراز مالی.',
        words: macroList,
      },
      b: {
        title: 'بازار، هزینه و ارزیابی',
        description: 'واژه‌هایی برای توصیف رشد، رقابت و انضباط مالی.',
        words: marketList,
      },
      listen: [
        'inflation',
        'recession',
        'liquidity',
        'volatile',
        'deficit',
        'subsidy',
        'settlement',
        'reckless',
      ],
      spell: [
        ['unscramble', 'tariff', 'تعرفه‌ی گمرکی', '🛃'],
        ['unscramble', 'surplus', 'مازاد بودجه یا تولید', '➕'],
        ['type', 'liquidity', 'نقدینگی', '💧'],
        ['type', 'volatile', 'پرنوسان، بی‌ثبات', '🎢'],
        ['type', 'deficit', 'کسری بودجه یا تراز', '➖'],
        ['type', 'benchmark', 'شاخص معیار، محک', '📏'],
      ],
    }),

    activity(
      U,
      'sort-intensifiers',
      'sortit',
      meta(
        'صفت مطلق یا صفت تفضیلی؟',
        'ببین هر قید شدت معمولاً با صفت مطلق (ungradable) می‌آید یا با صفت تفضیلی (comparative).',
        ['grammar', 'en-c11-gradable-ungradable'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت نمونه‌ی قیدِ صفت مطلق است یا قیدِ صفت تفضیلی؟',
        buckets: [
          { id: 'absolute', label: 'با صفت مطلق (utterly / virtually)', emoji: '🎯' },
          { id: 'comparative', label: 'با صفت تفضیلی (vastly / marginally)', emoji: '⚖️' },
        ],
        items: cards('c', [
          ['virtually identical budgets', 'absolute', 'بودجه‌های عملاً یکسان'],
          ['marginally lower tariffs', 'comparative', 'تعرفه‌های اندکی پایین‌تر'],
          ['utterly unrealistic forecast', 'absolute', 'پیش‌بینی به‌کلی غیرواقع‌بینانه'],
          ['infinitely faster settlement', 'comparative', 'تسویه‌ی بی‌نهایت سریع‌تر'],
          ['downright reckless borrowing', 'absolute', 'وام‌گیری کاملاً بی‌پروا'],
          ['vastly more efficient output', 'comparative', 'تولید به‌مراتب کارآمدتر'],
          ['virtually impossible to execute', 'absolute', 'عملاً غیرممکن برای اجرا'],
          ['considerably higher yields', 'comparative', 'بازدهی به‌طور چشمگیری بالاتر'],
          ['utterly absurd assumption', 'absolute', 'فرض به‌کلی پوچ'],
          ['fractionally narrower deficit', 'comparative', 'کسری اندکی کمتر'],
        ]),
      },
    ),

    activity(
      U,
      'gap-comparison',
      'gapfill',
      meta(
        'the more … the more، nowhere near as، twice as، all the more',
        'ساختار مقایسه‌ای دقیق را برای هر جمله‌ی اقتصادی انتخاب کن.',
        ['grammar', 'en-c11-advanced-comparison'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The higher borrowing costs climb, ___ investment becomes.',
            'the slower',
            [
              ['slower', 'در ساختار The + تفضیلی …، the + تفضیلی … هر دو بخش به the نیاز دارند.'],
              ['the slowest', 'اینجا صفت تفضیلی (slower) لازم است، نه عالی (slowest).'],
              ['more slower', 'صفت تک‌هجایی slow با -er تفضیلی می‌شود، نه more slower.'],
            ],
            'هرچه هزینه‌ی وام‌گیری بالاتر برود، سرمایه‌گذاری کندتر می‌شود.',
          ),
          g(
            'g2',
            'Wage growth this year is ___ rapid as inflation.',
            'nowhere near as',
            [
              [
                'nowhere near so … than',
                'در مقایسه با as … as هیچ‌وقت than نمی‌آید؛ الگوی درست nowhere near as … as است.',
              ],
              [
                'nowhere near',
                'چون در ادامه‌ی جمله as inflation داریم، پیش از صفت نیز as لازم است.',
              ],
              ['not as nearly', 'ترتیب درست not nearly as یا nowhere near as است.'],
            ],
            'رشد دستمزدها امسال اصلاً به سرعت تورم نیست.',
          ),
          g(
            'g3',
            'The new factory produces ___ steel as the older plant.',
            'twice as much',
            [
              [
                'twice more',
                'برای بیان نسبت عددی (دو برابر) در انگلیسی twice as much … as می‌آید، نه twice more.',
              ],
              [
                'two times more than',
                'با as در ادامه‌ی جمله، ساختار استاندارد twice as much … as است.',
              ],
              ['twice as many', 'واژه‌ی steel غیرقابل‌شمارش است؛ پس much، نه many.'],
            ],
            'کارخانه‌ی جدید دو برابر کارخانه‌ی قدیمی فولاد تولید می‌کند.',
          ),
          g(
            'g4',
            'Surviving two recessions made the recent expansion ___ impressive.',
            'all the more',
            [
              ['all more', 'عبارت ثابت به معنی «دوچندان / بیش از پیش» all the more است (با the).'],
              [
                'nothing like as',
                'nothing like as معنی منفی می‌دهد و با as کامل می‌شود، نه اینجا.',
              ],
              ['nowhere near', 'جمله معنای تقویت و تحسین دارد، نه نفی.'],
            ],
            'عبور از دو رکود باعث شد رشد اخیر بیش از پیش تحسین‌برانگیز باشد.',
          ),
          g(
            'g5',
            'The recovery was ___ swift as central-bank analysts had predicted.',
            'nothing like as',
            [
              ['nothing like than', 'ادامه‌ی جمله as دارد و عبارت ثابت nothing like as … as است.'],
              ['nothing as like', 'ترتیب درست کلمات nothing like as است.'],
              [
                'all the more',
                'با وجود as … as، اینجا بیان فاصله‌ی زیاد با nothing like as درست است.',
              ],
            ],
            'بهبود اقتصادی هیچ شباهتی از نظر سرعت به پیش‌بینی تحلیلگران بانک مرکزی نداشت.',
          ),
          g(
            'g6',
            'The more transparent a market is, ___ prices tend to be.',
            'the less volatile',
            [
              ['less volatile', 'بخش دوم هم حتماً به the نیاز دارد: the less volatile.'],
              [
                'the least volatile',
                'در الگوی تناسبی از صفت تفضیلی (less) استفاده می‌کنیم، نه عالی (least).',
              ],
              [
                'the fewer volatile',
                'fewer پیش از اسم جمع قابل‌شمارش می‌آید، نه پیش از صفت volatile.',
              ],
            ],
            'هرچه بازار شفاف‌تر باشد، قیمت‌ها معمولاً نوسان کمتری دارند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-intensifiers',
      'gapfill',
      meta(
        'utterly، virtually، downright، infinitely، marginally',
        'قید شدتِ هم‌نشینِ درست را با توجه به نوع صفت انتخاب کن.',
        ['grammar', 'en-c11-gradable-ungradable'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The two regional budgets are ___ identical, differing by less than one per cent.',
            'virtually',
            [
              ['very', 'identical صفت مطلق است و با very نمی‌آید.'],
              [
                'marginally',
                'marginally با صفت تفضیلی (مثل higher/lower) می‌آید، نه صفت مطلق identical.',
              ],
              ['infinitely', 'infinitely پیش از صفت تفضیلی می‌آید، نه identical.'],
            ],
            'دو بودجه‌ی منطقه‌ای عملاً یکسان‌اند و کمتر از یک درصد تفاوت دارند.',
          ),
          g(
            'g2',
            'Online settlement is ___ faster than manual paper clearing.',
            'infinitely',
            [
              ['very', 'very پیش از صفت تفضیلی (faster) نمی‌آید.'],
              ['utterly', 'utterly با صفت مطلق می‌آید، نه با صفت تفضیلی faster.'],
              ['downright', 'downright با صفت‌های منفی مطلق می‌آید، نه با صفت تفضیلی.'],
            ],
            'تسویه‌ی آنلاین بی‌نهایت سریع‌تر از پایاپای کاغذی دستی است.',
          ),
          g(
            'g3',
            'The revised tariff is only ___ lower than last year’s benchmark.',
            'marginally',
            [
              ['utterly', 'utterly با صفت تفضیلی lower هم‌نشین نمی‌شود.'],
              ['virtually', 'با صفت تفضیلی و معنای «اندکی»، marginally دقیق است.'],
              ['very', 'very قبل از صفت تفضیلی lower غلط است.'],
            ],
            'تعرفه‌ی اصلاح‌شده فقط اندکی پایین‌تر از شاخص معیار پارسال است.',
          ),
          g(
            'g4',
            'Ignoring rising debt-service costs in a downturn is ___ reckless.',
            'downright',
            [
              ['marginally', 'marginally با صفت تفضیلی می‌آید و شدت منفی ندارد.'],
              ['vastly', 'vastly پیش از صفت تفضیلی می‌آید، نه صفت reckless.'],
              ['fractionally', 'fractionally برای تفاوت عددیِ بسیار کوچک با صفت تفضیلی است.'],
            ],
            'نادیده گرفتن افزایش هزینه‌های بازپرداخت بدهی در دوران رکود کاملاً بی‌پروا است.',
          ),
          g(
            'g5',
            'Without emergency liquidity, the rescue plan proved ___ impossible to fund.',
            'utterly',
            [
              ['very', 'impossible صفت مطلق است و با very نمی‌آید.'],
              ['considerably', 'considerably با صفت تفضیلی یا درجه‌پذیر می‌آید، نه impossible.'],
              ['slightly', 'صفت مطلق impossible درجه‌پذیر نیست و با slightly نمی‌آید.'],
            ],
            'بدون نقدینگی اضطراری، تأمین مالی طرح نجات به‌کلی غیرممکن از آب درآمد.',
          ),
          g(
            'g6',
            'Unit costs were ___ lower once the plant reached full output.',
            'vastly',
            [
              ['utterly', 'utterly با صفت تفضیلی lower نمی‌آید.'],
              ['very', 'very پیش از صفت تفضیلی lower غلط است.'],
              ['downright', 'downright پیش از صفت منفی غیرتفضیلی می‌آید.'],
            ],
            'وقتی کارخانه به ظرفیت کامل تولید رسید، هزینه‌ی هر واحد به‌مراتب پایین‌تر آمد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های مقایسه و شدت دقیق',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-advanced-comparison'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'هرچه تقاضا سریع‌تر رشد کند، کمبودها زودتر ظاهر می‌شوند.',
            ['The', 'faster', 'demand', 'grows,', 'the', 'sooner', 'shortages', 'appear.'],
            { extra: ['fastest'] },
          ),
          sent(
            's2',
            'سهم صادرات ما اصلاً به بزرگیِ رقیبمان نیست.',
            [
              'Our',
              'export',
              'share',
              'is',
              'nowhere',
              'near',
              'as',
              'large',
              'as',
              'our',
              'rival’s.',
            ],
            { extra: ['than'] },
          ),
          sent(
            's3',
            'حاشیه‌ی سود باریک، انضباط مالی را بیش از پیش حیاتی می‌کند.',
            [
              'The',
              'tight',
              'margin',
              'makes',
              'cost',
              'discipline',
              'all',
              'the',
              'more',
              'vital.',
            ],
            { extra: ['most'] },
          ),
          sent(
            's4',
            'دو قرارداد عملاً یکسان‌اند.',
            ['The', 'two', 'contracts', 'are', 'virtually', 'identical.'],
            { extra: ['very'] },
          ),
          sent('s5', 'تعرفه‌ی جدید فقط اندکی پایین‌تر از نرخ قبلی است.', [
            'The',
            'new',
            'tariff',
            'is',
            'only',
            'marginally',
            'lower',
            'than',
            'the',
            'old',
            'rate.',
          ]),
          sent('s6', 'این بخش به‌شدت نسبت به تغییر نرخ بهره حساس است.', [
            'The',
            'sector',
            'is',
            'highly',
            'sensitive',
            'to',
            'interest-rate',
            'shifts.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز مقایسه و قیدهای شدت',
        'درست یا غلط؟',
        ['grammar', 'en-c11-gradable-ungradable'],
        2,
        2,
      ),
      {
        seconds: 55,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The more risk you take, the higher the potential yield.» درست است.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «The more prices rise, more households cut spending.» درست است.',
            false,
            'بخش دوم هم به the نیاز دارد: the more households cut spending.',
          ),
          tf(
            'b3',
            'جمله‌ی «The two forecasts are very identical.» درست است.',
            false,
            'identical صفت مطلق است؛ با virtually یا almost می‌آید، نه very.',
          ),
          tf('b4', 'جمله‌ی «Output was marginally higher this quarter.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «The plant exports twice more grain than last year.» ساختار استاندارد دارد.',
            false,
            'برای نسبت عددی می‌گوییم twice as much grain as last year.',
          ),
          tf('b6', 'قید «downright» معمولاً با صفت‌های منفی مثل reckless یا absurd می‌آید.', true),
          tf(
            'b7',
            'جمله‌ی «The margin was utterly higher than expected.» درست است.',
            false,
            'utterly با صفت تفضیلی نمی‌آید؛ vastly یا considerably higher درست است.',
          ),
          tf('b8', 'در «nowhere near as swift as expected»، وجود هر دو as ضروری است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'ارائه‌ی گزارش فصلی اقتصاد',
        'با تحلیلگر ارشد درباره‌ی تورم، تعرفه‌ها و بازدهی فصل جدید گفت‌وگو کن.',
        ['communication', 'economy'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'briefing',
            title: 'نشست تحلیل بازار',
            emoji: '📊',
            setting: 'پیش از جلسه‌ی هیئت‌مدیره با تحلیلگر مالی ارقام فصل سوم را مرور می‌کنی.',
            turns: [
              say(
                'Sami',
                'Did the tariff cut boost export margins as much as the board hoped?',
                'آیا کاهش تعرفه حاشیه‌ی سود صادرات را آن‌قدر که هیئت‌مدیره امید داشت بالا برد؟',
              ),
              you(
                'Not really — margins are only marginally higher than last quarter.',
                [
                  'Not really — margins are only utterly higher than last quarter.',
                  'utterly با صفت تفضیلی higher نمی‌آید؛ marginally higher درست است.',
                ],
                [
                  'Not really — margins are only very higher than last quarter.',
                  'very پیش از صفت تفضیلی higher غلط است.',
                ],
              ),
              say(
                'Sami',
                'And how does our liquidity compare with our main rival’s?',
                'و نقدینگی ما در مقایسه با رقیب اصلی چطور است؟',
              ),
              you(
                'Our reserves are nowhere near as large as theirs, which makes cost discipline all the more vital.',
                [
                  'Our reserves are nowhere near so large than theirs, which makes cost discipline vital.',
                  'ساختار درست nowhere near as + صفت + as است، نه so … than.',
                ],
                [
                  'Our reserves are nowhere near large as theirs, which makes cost discipline all more vital.',
                  'هم as اول لازم است (nowhere near as large as) و هم عبارت ثابت all the more است.',
                ],
              ),
              say(
                'Sami',
                'Some managers still want to double borrowing before rates settle.',
                'بعضی مدیران هنوز می‌خواهند پیش از ثبات نرخ‌ها، وام‌گیری را دو برابر کنند.',
              ),
              you(
                'In a market this volatile, doubling debt right now would be downright reckless.',
                [
                  'In a market this volatile, doubling debt right now would be vastly reckless.',
                  'vastly با صفت تفضیلی می‌آید؛ برای صفت منفی reckless، قید downright دقیق است.',
                ],
                [
                  'In a market this volatile, doubling debt right now would be marginally reckless.',
                  'marginally با صفت تفضیلی می‌آید و شدت هشدار جمله را منتقل نمی‌کند.',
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
        'چالش: دقت و درجه در مقایسه',
        'واژه‌های اقتصادی و ساختارهای مقایسه‌ای این درس را بسنج.',
        ['vocabulary', 'economy'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'liquidity', 'نقدینگی', ['تورم', 'رکود اقتصادی', 'یارانه']),
          qs('c2', 'volatile', 'پرنوسان، بی‌ثبات', ['کاملاً یکسان', 'سریع', 'معتدل']),
          q('c3', 'The tighter credit gets, ___ small firms expand.', 'the more cautiously', [
            'more cautiously',
            'the most cautiously',
            'the cautious',
          ]),
          q('c4', 'The two tax proposals are ___ identical in practice.', 'virtually', [
            'very',
            'marginally',
            'infinitely',
          ]),
          q(
            'c5',
            'Solar generation now costs less than ___ as it did ten years ago.',
            'half as much',
            ['half more', 'half as many', 'twice less'],
          ),
          qs('c6', 'benchmark', 'شاخص معیار، محک', ['کسری بودجه', 'تسویه‌ی مالی', 'وام‌گیرنده']),
          q('c7', 'Automated clearing is ___ faster than the legacy system.', 'vastly', [
            'very',
            'utterly',
            'downright',
          ]),
          q('c8', 'Output growth was ___ strong as the ministry had forecast.', 'nothing like as', [
            'nothing like than',
            'all the more',
            'nowhere near than',
          ]),
        ],
      },
    ),
  ],
};
