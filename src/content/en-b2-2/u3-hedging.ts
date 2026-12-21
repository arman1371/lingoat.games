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

const U = 'en-b2-2-hedging';

const carefulList = vocabList(U, 'احتیاط در پژوهش و بحث', [
  ['tentative', 'آزمایشی، محتاطانه', '🧪'],
  ['conceivable', 'قابل‌تصور، ممکن', '🤔'],
  ['speculative', 'مبتنی بر حدس', '🔮'],
  ['inconclusive', 'بی‌نتیجه، نامعلوم', '❔'],
  ['correlation', 'همبستگی', '📈'],
  ['oversimplify', 'بیش‌ازحد ساده کردن', '🧩'],
  ['sweeping', 'کلی و بی‌دقت', '🧹'],
  ['generalisation', 'تعمیم', '🌐'],
  ['caveat', 'قید، هشدار احتیاطی', '⚠️'],
  ['nuance', 'ظرافت معنایی', '🎨'],
  ['on balance', 'در مجموع', '⚖️'],
  ['to a certain degree', 'تا حدی', '🌡️'],
]);

const markerList = vocabList(U, 'نشانه‌های گفتمان', [
  ['admittedly', 'باید اعتراف کرد', '🙋'],
  ['notwithstanding', 'با وجود', '🚧'],
  ['conversely', 'در مقابل، برعکس', '🔁'],
  ['by and large', 'در کل، به‌طور کلی', '🔭'],
  ['broadly speaking', 'به‌طور کلی', '🗺️'],
  ['strictly speaking', 'دقیقاً بگوییم', '📏'],
  ['in a nutshell', 'خلاصه، در یک جمله', '🥜'],
  ['to be fair', 'انصاف بدهیم', '🤝'],
  ['as a rule', 'معمولاً، به‌طور کلی', '📘'],
  ['for the most part', 'بیشتر اوقات', '🕰️'],
  ['granted', 'قبول، درست است', '👍'],
  ['be that as it may', 'هرچه باشد', '🤷'],
]);

const all = [...carefulList, ...markerList];

export const hedging: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 3,
    title: 'Arguably …',
    subtitle: 'احتیاط در بیان و نشانه‌های گفتمان: It seems، tend to، arguably، having said that',
    emoji: '🧐',
    goals: [
      'ادعا را با احتیاط و مؤدبانه بیان کنم',
      'از seem، appear، tend to و likely to درست استفاده کنم',
      'با قیدهایی مثل arguably و somewhat شدت حرفم را تنظیم کنم',
      'با نشانه‌های گفتمان بحث را سازمان بدهم',
    ],
    grammar: ['hedging verbs and adverbs', 'discourse markers'],
    vocabFields: ['احتیاط در پژوهش و بحث', 'نشانه‌های گفتمان'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'opinion-doubt', {
      a: {
        title: 'احتیاط در پژوهش و بحث',
        description: 'کلمه‌هایی برای حرف زدن بدون ادعای قطعی.',
        words: carefulList,
      },
      b: {
        title: 'نشانه‌های گفتمان',
        description: 'عبارت‌هایی که بحث را سازمان می‌دهند.',
        words: markerList,
      },
      listen: [
        'tentative',
        'conceivable',
        'inconclusive',
        'correlation',
        'caveat',
        'nuance',
        'admittedly',
        'conversely',
      ],
      spell: [
        ['unscramble', 'conceivable', 'قابل‌تصور، ممکن', '🤔'],
        ['unscramble', 'admittedly', 'باید اعتراف کرد', '🙋'],
        ['type', 'inconclusive', 'بی‌نتیجه، نامعلوم', '❔'],
        ['type', 'conversely', 'در مقابل، برعکس', '🔁'],
        ['type', 'correlation', 'همبستگی', '📈'],
        ['type', 'caveat', 'قید، هشدار احتیاطی', '⚠️'],
      ],
    }),

    activity(
      U,
      'sort-claims',
      'sortit',
      meta(
        'قطعی یا محتاطانه؟',
        'ادعا را با احتیاط بیان کرده یا با قطعیت؟',
        ['grammar', 'en-b22-hedging'],
        1,
        3,
      ),
      {
        instruction: 'این جمله ادعا را چطور بیان می‌کند؟',
        buckets: [
          { id: 'absolute', label: 'قطعی و بدون احتیاط', emoji: '🔨' },
          { id: 'hedged', label: 'محتاطانه', emoji: '🪶' },
        ],
        items: cards('c', [
          [
            'Social media is ruining young people.',
            'absolute',
            'شبکه‌های اجتماعی جوانان را نابود می‌کند.',
          ],
          [
            'Social media may be affecting young people to some extent.',
            'hedged',
            'شبکه‌های اجتماعی ممکن است تا حدی روی جوانان اثر بگذارد.',
          ],
          [
            'This proves that the policy works.',
            'absolute',
            'این ثابت می‌کند که سیاست جواب می‌دهد.',
          ],
          [
            'This seems to suggest that the policy works.',
            'hedged',
            'به نظر می‌رسد این نشان بدهد سیاست جواب می‌دهد.',
          ],
          [
            'Everyone knows that money brings happiness.',
            'absolute',
            'همه می‌دانند پول شادی می‌آورد.',
          ],
          [
            'Money tends to bring a degree of comfort.',
            'hedged',
            'پول معمولاً مقداری آسایش می‌آورد.',
          ],
          [
            'The results are definitely caused by stress.',
            'absolute',
            'نتایج قطعاً ناشی از استرس است.',
          ],
          [
            'The results are arguably related to stress.',
            'hedged',
            'می‌توان گفت نتایج به استرس مربوط است.',
          ],
          ['It is obvious that prices will rise.', 'absolute', 'واضح است که قیمت‌ها بالا می‌رود.'],
          ['Prices are likely to rise slightly.', 'hedged', 'احتمالاً قیمت‌ها کمی بالا می‌رود.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-hedging',
      'gapfill',
      meta(
        'seem، appear، tend to',
        'فعل و ساختار مناسب برای بیان محتاطانه را انتخاب کن.',
        ['grammar', 'en-b22-hedging'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The results ___ to suggest that the new method is more effective.',
            'appear',
            [
              ['appears', 'results جمع است؛ پس appear.'],
              ['appearing', 'بعد از results فعل صرف‌شده لازم است، نه -ing.'],
              ['to appear', 'فعل صرف‌شده لازم است؛ to appear بعد از it می‌آید.'],
            ],
            'به نظر می‌رسد نتایج نشان بدهند که روش جدید مؤثرتر است.',
          ),
          g(
            'g2',
            'Teenagers ___ to spend more time online than adults.',
            'tend',
            [
              ['tends', 'Teenagers جمع است؛ پس tend بدون s.'],
              ['tending', 'فعل صرف‌شده لازم است، نه -ing.'],
              ['are tend', 'tend فعل عادی است و با are ترکیب نمی‌شود.'],
            ],
            'نوجوان‌ها معمولاً بیشتر از بزرگسالان وقتشان را آنلاین می‌گذرانند.',
          ),
          g(
            'g3',
            'It ___ that the economy is slowing down.',
            'seems',
            [
              ['seem', 'بعد از It فعل مفرد می‌آید: seems.'],
              ['is seeming', 'seem فعل حالتی است و معمولاً استمراری نمی‌شود.'],
              ['seems to', 'بعد از that جمله‌ی کامل می‌آید؛ seems to با فعل ساده می‌آید.'],
            ],
            'به نظر می‌رسد اقتصاد دارد کند می‌شود.',
          ),
          g(
            'g4',
            'There ___ to be a link between sleep and memory.',
            'appears',
            [
              ['appear', 'a link مفرد است؛ پس There appears.'],
              ['is appeared', 'appear مجهول نمی‌شود.'],
              ['are appearing', 'a link مفرد است و این شکل رایج نیست؛ There appears to be.'],
            ],
            'به نظر می‌رسد بین خواب و حافظه ارتباطی وجود دارد.',
          ),
          g(
            'g5',
            'The drug is ___ to reduce symptoms in most patients.',
            'likely',
            [
              ['probably', 'probably قید است و بعد از is نمی‌آید؛ is likely to.'],
              [
                'possible',
                'با فاعل شخص/چیز نمی‌گوییم is possible to؛ ساختار درست is likely to است.',
              ],
              ['probable', 'probable با is … to نمی‌آید؛ از likely استفاده کن.'],
            ],
            'احتمالاً دارو علائم را در بیشتر بیماران کم می‌کند.',
          ),
          g(
            'g6',
            'Research ___ that diet plays a role, but it is too early to be sure.',
            'suggests',
            [
              ['proves', 'proves بسیار قطعی است و با «too early to be sure» نمی‌خواند.'],
              ['confirms', 'confirms یعنی تأیید قطعی و با ادامه‌ی جمله تضاد دارد.'],
              ['demonstrates', 'demonstrates قطعی است و با «too early to be sure» نمی‌خواند.'],
            ],
            'پژوهش نشان می‌دهد رژیم غذایی نقش دارد، ولی هنوز زود است مطمئن باشیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-adverbs',
      'gapfill',
      meta(
        'arguably، somewhat، partly',
        'قید مناسب شدت ادعا را انتخاب کن.',
        ['grammar', 'en-b22-hedging'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___, she is the best player of her generation.',
            'Arguably',
            [
              ['Argue', 'اینجا قید لازم است، نه فعل.'],
              ['Arguable', 'Arguable صفت است؛ قید آن Arguably است.'],
              ['Argument', 'Argument اسم است و اینجا قید لازم است.'],
            ],
            'می‌توان گفت او بهترین بازیکن نسل خودش است.',
          ),
          g(
            'g2',
            '___, the delay was caused by a technical fault, but nobody is sure yet.',
            'Presumably',
            [
              ['Obviously', 'obviously قطعی است و با «nobody is sure» نمی‌خواند.'],
              ['Definitely', 'definitely قطعی است و با «nobody is sure» نمی‌خواند.'],
              ['Undoubtedly', 'undoubtedly یعنی بدون شک و با «nobody is sure» تضاد دارد.'],
            ],
            'احتمالاً تأخیر به‌خاطر نقص فنی بود، ولی هنوز کسی مطمئن نیست.',
          ),
          g(
            'g3',
            'I agree with you ___, but I think the proposal has weaknesses.',
            'to some extent',
            [
              ['to some extend', 'extend فعل است؛ اسم extent است.'],
              ['some extent', 'قبل از some extent حرف اضافه‌ی to لازم است.'],
              ['by some extent', 'عبارت ثابت to some extent است.'],
            ],
            'تا حدی با تو موافقم، ولی فکر می‌کنم طرح ضعف‌هایی دارد.',
          ),
          g(
            'g4',
            'The new system is ___ easier to use, though it still has problems.',
            'somewhat',
            [
              ['somewhere', 'somewhere یعنی «جایی»، نه «تا حدی».'],
              ['somehow', 'somehow یعنی «به‌نحوی»، نه «تا حدی».'],
              ['sometime', 'sometime یعنی «یک زمانی».'],
            ],
            'سیستم جدید تا حدی استفاده‌اش آسان‌تر است، هرچند هنوز مشکل دارد.',
          ),
          g(
            'g5',
            'The strike was ___ caused by poor pay; other factors also played a part.',
            'partly',
            [
              [
                'entirely',
                'entirely یعنی کاملاً و با «other factors also played a part» تضاد دارد.',
              ],
              ['solely', 'solely یعنی فقط و با ادامه‌ی جمله تضاد دارد.'],
              ['totally', 'totally یعنی کاملاً و با ادامه‌ی جمله نمی‌خواند.'],
            ],
            'اعتصاب تا حدی به‌خاطر حقوق پایین بود؛ عوامل دیگر هم نقش داشتند.',
          ),
          g(
            'g6',
            '___ speaking, the two options are quite similar.',
            'Broadly',
            [
              ['Broad', 'قید لازم است، نه صفت: Broadly speaking.'],
              ['Broadness', 'Broadness اسم است و این عبارت Broadly speaking است.'],
              ['Broaden', 'Broaden فعل است؛ عبارت درست Broadly speaking است.'],
            ],
            'به‌طور کلی، این دو گزینه خیلی شبیه هم هستند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-markers',
      'gapfill',
      meta(
        'Having said that …',
        'نشانه‌ی گفتمان درست را انتخاب کن.',
        ['grammar', 'en-b22-discourse-markers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I agree it is expensive. ___, it is worth every penny.',
            'Having said that',
            [
              ['As a result', 'As a result نتیجه می‌گیرد؛ اینجا تضاد لازم است.'],
              ['For example', 'For example مثال می‌آورد، نه تضاد.'],
              ['In addition', 'In addition چیزی اضافه می‌کند؛ اینجا نظر مخالف می‌آید.'],
            ],
            'قبول دارم گران است. با این حال ارزشش را دارد.',
          ),
          g(
            'g2',
            '___ the fact that it rained, the festival was a success.',
            'In spite of',
            [
              ['Because of', 'Because of علت می‌گوید؛ اینجا تضاد لازم است.'],
              ['In case of', 'In case of یعنی «در صورت …» و معنی تضاد نمی‌دهد.'],
              ['Due to', 'Due to علت می‌گوید، نه تضاد.'],
            ],
            'با وجود اینکه باران آمد، جشنواره موفق بود.',
          ),
          g(
            'g3',
            'As far as I’m ___, the project should be cancelled.',
            'concerned',
            [
              ['concerning', 'عبارت ثابت As far as I’m concerned است.'],
              ['concern', 'بعد از I’m باید صفت concerned بیاید.'],
              ['concerns', 'عبارت ثابت As far as I’m concerned است.'],
            ],
            'تا جایی که به من مربوط است، پروژه باید لغو شود.',
          ),
          g(
            'g4',
            'It was a difficult decision. ___, the board approved it unanimously.',
            'Nevertheless',
            [
              ['Therefore', 'Therefore نتیجه می‌گیرد؛ اینجا تضاد لازم است.'],
              ['Likewise', 'Likewise یعنی «همین‌طور» و معنی تضاد نمی‌دهد.'],
              ['For instance', 'For instance مثال می‌آورد.'],
            ],
            'تصمیم سختی بود. با این حال هیئت‌مدیره آن را به‌اتفاق آرا تأیید کرد.',
          ),
          g(
            'g5',
            'The first model was a failure. ___, the second one sold millions.',
            'By contrast',
            [
              ['Similarly', 'Similarly شباهت را نشان می‌دهد؛ اینجا تضاد است.'],
              ['As a result', 'As a result نتیجه‌ی مستقیم را می‌گوید و اینجا ارتباط علّی نیست.'],
              ['Furthermore', 'Furthermore چیز مشابهی اضافه می‌کند.'],
            ],
            'مدل اول شکست خورد. در مقابل، مدل دوم میلیون‌ها فروخت.',
          ),
          g(
            'g6',
            '___ your question about parking, there is a car park behind the building.',
            'With regard to',
            [
              ['In regard of', 'عبارت درست With regard to / In regard to است.'],
              ['At regard to', 'حرف اضافه‌ی درست with است: With regard to.'],
              ['By regard to', 'عبارت ثابت With regard to است.'],
            ],
            'درباره‌ی سؤالتان درباره‌ی پارکینگ، یک محوطه‌ی پارک پشت ساختمان هست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های محتاطانه', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b22-hedging'], 2, 4),
      {
        items: [
          sent('s1', 'به نظر می‌رسد این روش مؤثرتر از روش قبلی است.', [
            'It',
            'seems',
            'that',
            'this',
            'method',
            'is',
            'more',
            'effective',
            'than',
            'the',
            'previous',
            'one.',
          ]),
          sent('s2', 'نوجوان‌ها معمولاً بیشتر از بزرگسالان آنلاین هستند.', [
            'Teenagers',
            'tend',
            'to',
            'spend',
            'more',
            'time',
            'online',
            'than',
            'adults.',
          ]),
          sent('s3', 'می‌توان گفت او بهترین بازیکن نسل خودش است.', [
            'Arguably,',
            'she',
            'is',
            'the',
            'best',
            'player',
            'of',
            'her',
            'generation.',
          ]),
          sent('s4', 'تا حدی با تو موافقم.', [
            'I',
            'agree',
            'with',
            'you',
            'to',
            'some',
            'extent.',
          ]),
          sent('s5', 'در کل، این طرح موفق بود.', [
            'By',
            'and',
            'large,',
            'the',
            'plan',
            'was',
            'a',
            'success.',
          ]),
          sent('s6', 'با این حال، نباید فراموش کنیم که هزینه بالاست.', [
            'Having',
            'said',
            'that,',
            'we',
            'shouldn’t',
            'forget',
            'that',
            'the',
            'cost',
            'is',
            'high.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز احتیاط', 'درست یا غلط؟', ['grammar', 'en-b22-hedging'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «This proves that the policy works.» محتاطانه است.',
            false,
            'proves قطعی است؛ برای احتیاط seems to suggest یا may indicate می‌گوییم.',
          ),
          tf('b2', 'جمله‌ی «This seems to suggest that the policy works.» محتاطانه است.', true),
          tf(
            'b3',
            'جمله‌ی «Teenagers tends to sleep late.» درست است.',
            false,
            'Teenagers جمع است: Teenagers tend to sleep late.',
          ),
          tf('b4', 'جمله‌ی «There appears to be a link.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «The results seems to show an improvement.» درست است.',
            false,
            'results جمع است: The results seem to show an improvement.',
          ),
          tf('b6', 'عبارت strictly speaking یعنی «دقیقاً بگوییم».', true),
          tf('b7', 'عبارت be that as it may یعنی «با وجود آنچه گفتی، به هر حال».', true),
          tf(
            'b8',
            'عبارت having said that برای اضافه کردن یک نکته‌ی مشابه به کار می‌رود.',
            false,
            'Having said that تضاد می‌آورد: «با این حال».',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بحث در سمینار',
        'در یک بحث دانشگاهی با احتیاط نظر بده.',
        ['communication', 'opinion-doubt'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'seminar',
            title: 'سمینار کار از راه دور',
            emoji: '🎓',
            setting: 'در سمینار درباره‌ی کار از راه دور بحث می‌کنید.',
            turns: [
              say(
                'Dr. Hale',
                'What does the data suggest about remote work?',
                'داده‌ها درباره‌ی دورکاری چه می‌گویند؟',
              ),
              you(
                'It seems that remote workers tend to be slightly more productive.',
                [
                  'It seems that remote workers tends to be slightly more productive.',
                  'remote workers جمع است؛ پس tend بدون s.',
                ],
                [
                  'It proves that remote workers always are more productive.',
                  'در بحث دانشگاهی ادعای قطعی (proves، always) مناسب نیست؛ احتیاط لازم است.',
                ],
              ),
              say('Dr. Hale', 'Isn’t that a sweeping generalisation?', 'این یک تعمیم بی‌دقت نیست؟'),
              you(
                'Admittedly, it is. Having said that, the trend is clear.',
                [
                  'Admittedly, it is. Having said, the trend is clear.',
                  'عبارت کامل Having said that است.',
                ],
                [
                  'Admittedly, it is. As a result, the trend is clear.',
                  'As a result رابطه‌ی علّی می‌سازد؛ اینجا تضاد (Having said that) لازم است.',
                ],
              ),
              say('Dr. Hale', 'So what do you recommend?', 'پس چه پیشنهادی داری؟'),
              you(
                'On balance, a hybrid model seems the safest option.',
                [
                  'In balance, a hybrid model seems the safest option.',
                  'عبارت ثابت On balance است.',
                ],
                [
                  'On balance, a hybrid model is seeming the safest option.',
                  'seem فعل حالتی است و استمراری نمی‌شود.',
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
        'چالش: احتیاط و گفتمان',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'opinion-doubt'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'inconclusive', 'بی‌نتیجه', ['قطعی', 'ساده', 'پرطرفدار']),
          qs('c2', 'sweeping', 'کلی و بی‌دقت', ['ظریف', 'سریع', 'کوتاه']),
          q('c3', 'The new drug ___ to be more effective than the old one.', 'appears', [
            'appear',
            'appearing',
            'appeared to',
          ]),
          q('c4', 'Which sentence is the most cautious?', 'The data may point to a link.', [
            'The data proves a link.',
            'The data definitely shows a link.',
            'The data is a link.',
          ]),
          q('c5', 'The two plans are similar, but ___, the second is cheaper.', 'conversely', [
            'likewise',
            'moreover',
            'for example',
          ]),
          qs('c6', 'in a nutshell', 'خلاصه', ['در عمل', 'تا حدی', 'در نهایت']),
          q('c7', '___ speaking, a tomato is a fruit, not a vegetable.', 'Strictly', [
            'Strict',
            'Strictness',
            'Strictly of',
          ]),
          q('c8', 'It ___ that prices will fall next year.', 'is thought', [
            'thinks',
            'is thinking',
            'thought',
          ]),
        ],
      },
    ),
  ],
};
