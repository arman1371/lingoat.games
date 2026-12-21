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

const U = 'en-b2-1-nouns';

const qualityList = vocabList(U, 'ویژگی کالا', [
  ['sleek', 'براق و خوش‌خط، شیک', '🛼'],
  ['durable', 'بادوام', '🧱'],
  ['lightweight', 'سبک', '🪶'],
  ['bulky', 'حجیم', '📦'],
  ['fragile', 'شکننده', '🥚'],
  ['handmade', 'دست‌ساز', '🧶'],
  ['antique', 'عتیقه', '🏺'],
  ['stylish', 'شیک و خوش‌سلیقه', '🕶️'],
  ['shabby', 'کهنه و مندرس', '🧦'],
  ['flimsy', 'سست، ناپایدار', '📄'],
  ['versatile', 'چندمنظوره', '🧰'],
  ['ergonomic', 'ارگونومیک', '🪑'],
]);

const buyList = vocabList(U, 'خرید و مصرف', [
  ['haggle', 'چانه زدن', '🏷️'],
  ['consumer', 'مصرف‌کننده', '🛍️'],
  ['defect', 'نقص', '🛡️'],
  ['reimburse', 'هزینه را برگرداندن', '💸'],
  ['counterfeit', 'تقلبی', '🎭'],
  ['extravagant', 'پرخرج، اسرافی', '💎'],
  ['overpriced', 'گران‌تر از ارزش', '📈'],
  ['impulse buy', 'خرید ناگهانی', '⚡'],
  ['second-hand', 'دست‌دوم', '♻️'],
  ['purchase', 'خرید', '🧾'],
  ['subscription', 'اشتراک', '🔁'],
  ['voucher', 'کوپن، برگه‌ی خرید', '🧻'],
]);

const all = [...qualityList, ...buyList];

export const nouns: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 7,
    title: 'Both, each, whole',
    subtitle: 'both / either / neither، each / every / all / whole، ترتیب صفت‌ها و حرف تعریف',
    emoji: '🛍️',
    goals: [
      'کالا و خرید را توصیف کنم',
      'both، either و neither را برای دو چیز درست به کار ببرم',
      'each، every، all و whole را از هم تشخیص بدهم',
      'صفت‌ها را به ترتیب درست قبل از اسم بگذارم و حرف تعریف را درست انتخاب کنم',
    ],
    grammar: [
      'both / either / neither',
      'each / every / all / whole / none',
      'adjective order',
      'articles: the rich, the Netherlands, half an hour',
    ],
    vocabFields: ['ویژگی کالا', 'خرید و مصرف'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'consumption', {
      a: { title: 'ویژگی کالا', description: 'بادوام، شکننده و شیک.', words: qualityList },
      b: { title: 'خرید و مصرف', description: 'گارانتی، تخفیف و بازپرداخت.', words: buyList },
      listen: [
        'sleek',
        'durable',
        'fragile',
        'handmade',
        'haggle',
        'defect',
        'reimburse',
        'counterfeit',
      ],
      spell: [
        ['unscramble', 'durable', 'بادوام', '🧱'],
        ['unscramble', 'reimburse', 'هزینه را برگرداندن', '💸'],
        ['type', 'fragile', 'شکننده', '🥚'],
        ['type', 'haggle', 'چانه زدن', '🏷️'],
        ['type', 'extravagant', 'پرخرج، اسرافی', '💎'],
        ['type', 'antique', 'عتیقه', '🏺'],
      ],
    }),

    activity(
      U,
      'sort-two-more',
      'sortit',
      meta(
        'دو چیز یا بیشتر؟',
        'کدام جمله درباره‌ی دو چیز است و کدام درباره‌ی بیش از دو؟',
        ['grammar', 'en-b21-both-either-neither'],
        1,
        3,
      ),
      {
        instruction: 'این تعیین‌کننده برای دو چیز به کار می‌رود یا برای بیش از دو؟',
        buckets: [
          { id: 'two', label: 'دو چیز', emoji: '✌️' },
          { id: 'more', label: 'بیش از دو', emoji: '🖐️' },
        ],
        items: cards('c', [
          ['Both of my parents are teachers.', 'two', 'هر دو والدینم معلم‌اند.'],
          ['All of my cousins live in Tehran.', 'more', 'همه‌ی پسرعمو و دخترعموهایم در تهران‌اند.'],
          ['Neither of my parents is a teacher.', 'two', 'هیچ‌کدام از والدینم معلم نیست.'],
          ['None of the students was late.', 'more', 'هیچ‌یک از دانش‌آموزان دیر نکرد.'],
          [
            'You can park on either side of the street.',
            'two',
            'می‌توانی در هر دو طرف خیابان پارک کنی.',
          ],
          ['Every room has a sea view.', 'more', 'هر اتاق منظره‌ی دریا دارد.'],
          [
            'Either of the two roads leads to the village.',
            'two',
            'هر کدام از این دو جاده به روستا می‌رود.',
          ],
          ['Most of the guests left early.', 'more', 'بیشتر مهمان‌ها زود رفتند.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-both-either',
      'gapfill',
      meta(
        'both، either، neither',
        'تعیین‌کننده‌ی درست را برای دو چیز انتخاب کن.',
        ['grammar', 'en-b21-both-either-neither'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ my parents work at the hospital. My mum is a nurse and my dad is a doctor.',
            'Both',
            [
              ['Either', 'Either یعنی «یکی از دو»؛ اینجا درباره‌ی هر دو حرف می‌زنیم.'],
              ['All', 'All برای بیش از دو نفر است؛ برای دو نفر Both می‌گوییم.'],
            ],
            'هر دو والدینم در بیمارستان کار می‌کنند. مادرم پرستار است و پدرم پزشک.',
          ),
          g(
            'g2',
            '“Tea or coffee?” “___ is fine, thanks.”',
            'Either',
            [
              ['Both', 'Both فعل جمع می‌گیرد و یعنی «هر دو»؛ اینجا یکی از دو را می‌خواهیم.'],
              ['Neither', 'Neither یعنی «هیچ‌کدام»؛ ولی جمله‌ی بعدش مثبت است.'],
            ],
            '«چای یا قهوه؟» «هر کدام باشد خوب است، ممنون.»',
          ),
          g(
            'g3',
            'I don’t like ___ of the two films.',
            'either',
            [
              ['neither', 'جمله از قبل منفی است (don’t)؛ دوباره neither نمی‌آید.'],
              ['both', 'don’t … both معنی نمی‌دهد؛ در جمله‌ی منفی either می‌گوییم.'],
            ],
            'هیچ‌کدام از این دو فیلم را دوست ندارم.',
          ),
          g(
            'g4',
            '___ of the twins plays the piano; they are both tone-deaf.',
            'Neither',
            [
              ['Both', 'Both یعنی هر دو پیانو می‌زنند؛ ولی گوش موسیقایی ندارند.'],
              ['Either', 'Either یعنی «یکی از دو» و معنی جمله را برعکس می‌کند.'],
            ],
            'هیچ‌کدام از دوقلوها پیانو نمی‌زند؛ هر دو گوششان موسیقایی نیست.',
          ),
          g(
            'g5',
            'She speaks ___ French nor Spanish.',
            'neither',
            [
              ['either', 'either با or می‌آید، نه nor: either … or.'],
              ['both', 'both با and می‌آید، نه nor.'],
            ],
            'نه فرانسوی بلد است نه اسپانیایی.',
          ),
          g(
            'g6',
            'You can have ___ the soup or the salad, but not both.',
            'either',
            [
              ['both', 'both با and می‌آید، نه or؛ و جمله می‌گوید هر دو نه.'],
              ['neither', 'neither با nor می‌آید، نه or.'],
            ],
            'می‌توانی یا سوپ بخوری یا سالاد، ولی هر دو نه.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-each-every',
      'gapfill',
      meta(
        'each، every، all، whole',
        'تعیین‌کننده‌ی درست را انتخاب کن.',
        ['grammar', 'en-b21-each-every-whole'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ student in the class has a laptop.',
            'Every',
            [
              ['All', 'بعد از All اسم جمع می‌آید؛ برای اسم مفرد Every می‌گوییم.'],
              ['Whole', 'whole بعد از the می‌آید و برای تمام یک چیز است.'],
              ['Most', 'بعد از Most اسم جمع می‌آید و فعل جمع می‌شود.'],
            ],
            'هر دانش‌آموز کلاس لپ‌تاپ دارد.',
          ),
          g(
            'g2',
            'I spent the ___ day cleaning the house.',
            'whole',
            [
              ['all', 'بعد از the نمی‌گوییم all day؛ می‌گوییم the whole day یا all day.'],
              ['every', 'every بعد از the نمی‌آید.'],
              ['each', 'each بعد از the نمی‌آید.'],
            ],
            'تمام روز را صرف تمیز کردن خانه کردم.',
          ),
          g(
            'g3',
            '___ of the three children got a present.',
            'Each',
            [
              [
                'Every',
                'بعد از every حرف اضافه‌ی of نمی‌آید؛ می‌گوییم every child یا each of the children.',
              ],
              ['Whole', 'whole بعد از the می‌آید و با of نمی‌آید.'],
              ['Neither', 'neither فقط برای دو چیز است؛ اینجا سه بچه داریم.'],
            ],
            'به هر کدام از سه بچه هدیه‌ای رسید.',
          ),
          g(
            'g4',
            '___ the guests enjoyed the party.',
            'All',
            [
              ['Every', 'every بعد از خودش the نمی‌گیرد.'],
              ['Whole', 'whole بعد از the می‌آید، نه قبل از آن.'],
              ['Each', 'each بعد از خودش the نمی‌گیرد.'],
            ],
            'همه‌ی مهمان‌ها از مهمانی لذت بردند.',
          ),
          g(
            'g5',
            'There is a bus ___ two hours.',
            'every',
            [
              ['each', 'برای فاصله‌ی زمانی منظم every two hours می‌گوییم.'],
              ['whole', 'whole به معنی «تمام» است و برای فاصله نمی‌آید.'],
              ['all', 'all two hours معنی فاصله نمی‌دهد؛ every two hours درست است.'],
            ],
            'هر دو ساعت یک اتوبوس هست.',
          ),
          g(
            'g6',
            '___ of the answers was correct.',
            'None',
            [
              ['Every', 'every با of نمی‌آید؛ برای «هیچ‌کدام» None of می‌گوییم.'],
              ['All', 'All of … یعنی «همه»، و فعل was با آن جور نیست.'],
              ['Whole', 'whole با of نمی‌آید و «هیچ‌کدام» نیست.'],
            ],
            'هیچ‌کدام از جواب‌ها درست نبود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-order',
      'gapfill',
      meta(
        'ترتیب صفت‌ها',
        'صفت‌ها را به ترتیب درست بچین.',
        ['grammar', 'en-b21-adjective-order'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She bought ___ bag.',
            'a lovely old Italian leather',
            [
              [
                'an Italian old lovely leather',
                'ترتیب: نظر (lovely)، سن (old)، منشأ (Italian)، جنس (leather).',
              ],
              [
                'a leather lovely old Italian',
                'ترتیب: نظر، سن، منشأ، جنس؛ جنس درست قبل از اسم می‌آید.',
              ],
            ],
            'او یک کیف چرمی ایتالیایی قدیمی و زیبا خرید.',
          ),
          g(
            'g2',
            'He lives in ___ house.',
            'a big white wooden',
            [
              ['a wooden big white', 'ترتیب: اندازه (big)، رنگ (white)، جنس (wooden).'],
              ['a white big wooden', 'ترتیب: اندازه قبل از رنگ می‌آید: big white.'],
            ],
            'او در یک خانه‌ی چوبی سفید و بزرگ زندگی می‌کند.',
          ),
          g(
            'g3',
            'We had ___ flight to Tokyo.',
            'a twelve-hour',
            [
              ['a twelve-hours', 'در صفت ترکیبی واحد جمع نمی‌شود: a twelve-hour flight.'],
              ['a twelve hours', 'صفت ترکیبی با خط تیره و مفرد نوشته می‌شود: twelve-hour.'],
            ],
            'ما یک پرواز دوازده‌ساعته به توکیو داشتیم.',
          ),
          g(
            'g4',
            'They bought ___ table.',
            'a lovely big round',
            [
              ['a round big lovely', 'ترتیب: نظر (lovely)، اندازه (big)، شکل (round).'],
              ['a big round lovely', 'نظر (lovely) اول می‌آید: lovely big round.'],
            ],
            'آن‌ها یک میز گرد بزرگ و قشنگ خریدند.',
          ),
          g(
            'g5',
            'It’s cold, so wear ___ coat.',
            'a warm woollen winter',
            [
              ['a winter woollen warm', 'ترتیب: نظر (warm)، جنس (woollen)، کاربرد (winter).'],
              ['a woollen warm winter', 'نظر (warm) قبل از جنس (woollen) می‌آید.'],
            ],
            'هوا سرد است، پس یک پالتوی زمستانی پشمی گرم بپوش.',
          ),
          g(
            'g6',
            'He drives ___ car.',
            'an old red German',
            [
              ['a German red old', 'ترتیب: سن (old)، رنگ (red)، منشأ (German).'],
              ['an old German red', 'رنگ (red) قبل از منشأ (German) می‌آید.'],
            ],
            'او یک ماشین آلمانی قرمز قدیمی می‌راند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-articles',
      'gapfill',
      meta(
        'حرف تعریف پیشرفته',
        'the، a، an و عبارت‌های ثابت را درست انتخاب کن.',
        ['grammar', 'en-b21-articles-advanced'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'We’re flying to ___ Netherlands next week.',
            'the',
            [
              ['a', 'نام کشورِ جمع (the Netherlands) با the می‌آید.'],
              ['an', 'نام کشورِ جمع (the Netherlands) با the می‌آید.'],
            ],
            'هفته‌ی آینده به هلند پرواز می‌کنیم.',
          ),
          g(
            'g2',
            '___ rich should pay more tax, some people say.',
            'The',
            [
              ['A', 'برای گروه کلی از the + صفت استفاده می‌کنیم: the rich.'],
              ['Every', 'برای گروه کلی از the + صفت استفاده می‌کنیم: the rich.'],
            ],
            'بعضی‌ها می‌گویند ثروتمندان باید مالیات بیشتری بدهند.',
          ),
          g(
            'g3',
            'We waited for ___ hour.',
            'half an',
            [
              ['half a', 'hour با صدای مصوت شروع می‌شود، پس an می‌آید: half an hour.'],
              ['an half', 'ترتیب درست half an hour است.'],
              ['half-a', 'درست نوشته نمی‌شود؛ half an hour.'],
            ],
            'نیم ساعت منتظر ماندیم.',
          ),
          g(
            'g4',
            'What ___ lovely surprise!',
            'a',
            [
              ['an', 'lovely با صدای صامت شروع می‌شود، پس a می‌آید.'],
              ['the', 'در تعجب What + a + صفت + اسم می‌آید، نه the.'],
              ['such', 'در تعجب با What، such نمی‌آید.'],
            ],
            'چه سورپرایز قشنگی!',
          ),
          g(
            'g5',
            'He studies at ___ small university in Vienna.',
            'a',
            [
              ['an', 'small با صدای صامت شروع می‌شود، پس a می‌آید.'],
              ['some', 'برای یک دانشگاه (مفرد) a می‌گوییم؛ some اینجا جور نیست.'],
              ['any', 'any در جمله‌ی مثبت معنی «هر» می‌دهد؛ برای یک دانشگاه a لازم است.'],
            ],
            'او در یک دانشگاه کوچک در وین درس می‌خواند.',
          ),
          g(
            'g6',
            'The more you practise, ___ better you get.',
            'the',
            [
              ['a', 'در ساختار The more …, the better … هر دو بخش با the می‌آیند.'],
              ['more', 'در ساختار The more …, the better … بخش دوم هم با the می‌آید.'],
              ['that', 'در ساختار The more …, the better … از the استفاده می‌کنیم.'],
            ],
            'هر چه بیشتر تمرین کنی، بهتر می‌شوی.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های اسمی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b21-adjective-order'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'هیچ‌کدام از جواب‌ها درست نیست.', [
            'Neither',
            'of',
            'the',
            'answers',
            'is',
            'correct.',
          ]),
          sent('s2', 'هر دو والدینم معلم‌اند.', [
            'Both',
            'of',
            'my',
            'parents',
            'are',
            'teachers.',
          ]),
          sent('s3', 'تمام روز خانه را تمیز کردم.', [
            'I',
            'spent',
            'the',
            'whole',
            'day',
            'cleaning',
            'the',
            'house.',
          ]),
          sent('s4', 'او یک کیف چرمی ایتالیایی قدیمی و زیبا خرید.', [
            'She',
            'bought',
            'a',
            'lovely',
            'old',
            'Italian',
            'leather',
            'bag.',
          ]),
          sent('s5', 'هر دو ساعت یک اتوبوس هست.', [
            'There',
            'is',
            'a',
            'bus',
            'every',
            'two',
            'hours.',
          ]),
          sent('s6', 'ما یک پرواز دوازده‌ساعته به توکیو داشتیم.', [
            'We',
            'had',
            'a',
            'twelve-hour',
            'flight',
            'to',
            'Tokyo.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز تعیین‌کننده‌ها', 'درست یا غلط؟', ['grammar', 'en-b21-each-every-whole'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Both of my sisters are doctors.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «I don’t know neither of them.» درست است.',
            false,
            'منفی دوگانه است؛ بگو I don’t know either of them یا I know neither of them.',
          ),
          tf('b3', 'جمله‌ی «The whole cake was eaten.» درست است.', true),
          tf('b4', 'جمله‌ی «All the cake was eaten.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «Every students have a book.» درست است.',
            false,
            'بعد از every اسم مفرد و فعل مفرد می‌آید: Every student has a book.',
          ),
          tf(
            'b6',
            'جمله‌ی «She wore a leather black jacket.» درست است.',
            false,
            'رنگ قبل از جنس می‌آید: a black leather jacket.',
          ),
          tf(
            'b7',
            'جمله‌ی «We took a three-hours flight.» درست است.',
            false,
            'در صفت ترکیبی مفرد می‌آید: a three-hour flight.',
          ),
          tf('b8', 'جمله‌ی «The elderly need special care.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'خرید میز',
        'در مغازه با فروشنده درباره‌ی میز حرف بزن.',
        ['communication', 'consumption'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'furniture-shop',
            title: 'مغازه‌ی مبلمان',
            emoji: '🪑',
            setting: 'دنبال یک میز خوب می‌گردی.',
            turns: [
              say(
                'Seller',
                'Good morning! What are you looking for?',
                'صبح بخیر! دنبال چه چیزی می‌گردید؟',
              ),
              you(
                'I’m looking for a lovely big round wooden table.',
                [
                  'I’m looking for a wooden round big lovely table.',
                  'ترتیب صفت‌ها: نظر، اندازه، شکل، جنس.',
                ],
                [
                  'I’m looking for a big lovely wooden round table.',
                  'ترتیب صفت‌ها: نظر (lovely)، اندازه (big)، شکل (round)، جنس (wooden).',
                ],
              ),
              say(
                'Seller',
                'We have two. Either of them is half price this week.',
                'دو تا داریم. این هفته هر کدام نصف قیمت است.',
              ),
              you(
                'Great. Neither of them is too expensive.',
                [
                  'Great. Both of them is too expensive.',
                  'Both فعل جمع می‌گیرد و معنی هم عوض می‌شود؛ برای «هیچ‌کدام» Neither of می‌گوییم.',
                ],
                [
                  'Great. Neither of them aren’t too expensive.',
                  'Neither خودش منفی است؛ دوباره منفی نمی‌آوریم.',
                ],
              ),
              say(
                'Seller',
                'Every item in the shop has a two-year warranty.',
                'هر کالای مغازه گارانتی دوساله دارد.',
              ),
              you(
                'Good. I’ve spent the whole morning looking for a table.',
                [
                  'Good. I’ve spent the all morning looking for a table.',
                  'بعد از the می‌گوییم whole؛ the all غلط است.',
                ],
                [
                  'Good. I’ve spent whole morning looking for a table.',
                  'whole با the می‌آید: the whole morning.',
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
        'چالش: خرید و صفت‌ها',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'consumption'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'durable', 'بادوام', ['شکننده', 'حجیم', 'کهنه و مندرس']),
          qs('c2', 'counterfeit', 'تقلبی', ['دست‌دوم', 'گران‌تر از ارزش', 'تجمل']),
          q('c3', 'I like ___ of the two songs. They’re terrible.', 'neither', [
            'either',
            'both',
            'any',
          ]),
          q('c4', 'Which sentence is correct?', 'She wore a beautiful long silk dress.', [
            'She wore a silk long beautiful dress.',
            'She wore a long beautiful silk dress.',
            'She wore a beautiful silk long dress.',
          ]),
          q('c5', '___ the guests were tired after the long trip.', 'All', [
            'Every',
            'Whole',
            'Each',
          ]),
          q('c6', '___ rich are not always happy.', 'The', ['A', 'An', 'Each']),
          qs('c7', 'haggle', 'چانه زدن', ['رسید خرید', 'اشتراک', 'مصرف‌کننده']),
          q('c8', 'There is a train ___ twenty minutes.', 'every', ['each', 'whole', 'all']),
        ],
      },
    ),
  ],
};
