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

const U = 'en-b1-2-places';

const cityList = vocabList(U, 'شهر و مکان‌ها', [
  ['landmark', 'نشانه‌ی شهر، مکان دیدنی', '🗼'],
  ['suburb', 'حومه‌ی شهر', '🏘️'],
  ['neighbourhood', 'محله', '🏙️'],
  ['harbour', 'بندر', '⚓'],
  ['cathedral', 'کلیسای جامع', '⛪'],
  ['fountain', 'فواره', '⛲'],
  ['skyscraper', 'آسمان‌خراش', '🏢'],
  ['district', 'ناحیه، منطقه', '🗺️'],
  ['fortress', 'دژ، قلعه‌ی نظامی', '🏰'],
  ['square', 'میدان', '🟦'],
  ['temple', 'معبد', '🛕'],
  ['viewpoint', 'نقطه‌ی دید، چشم‌انداز', '🔭'],
]);

const peopleList = vocabList(U, 'مردم و حرفه‌ها', [
  ['architect', 'معمار', '📐'],
  ['tour guide', 'راهنمای تور', '🚩'],
  ['mayor', 'شهردار', '🎖️'],
  ['resident', 'ساکن', '🏠'],
  ['volunteer', 'داوطلب', '🙋'],
  ['local', 'اهل محل', '👨‍🌾'],
  ['visitor', 'بازدیدکننده', '🧳'],
  ['shopkeeper', 'مغازه‌دار', '🏪'],
  ['passer-by', 'رهگذر', '🚶'],
  ['inhabitant', 'ساکن، مردم یک شهر', '👥'],
  ['craftsman', 'صنعتگر', '🛠️'],
  ['historian', 'مورخ', '📚'],
]);

const all = [...cityList, ...peopleList];

export const places: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 6,
    title: 'The place where …',
    subtitle: 'شهر و مردم: جمله‌ی موصولی با who، which، whose و where',
    emoji: '🏙️',
    goals: [
      'مکان‌ها و آدم‌ها را با جمله‌ی موصولی توصیف کنم',
      'who، which، whose، where و when را درست انتخاب کنم',
      'بین جمله‌ی موصولی محدودکننده و غیرمحدودکننده (با ویرگول) فرق بگذارم',
    ],
    grammar: ['defining relative clauses', 'non-defining relative clauses', 'whose / where / when'],
    vocabFields: ['شهر و مکان‌ها', 'مردم و حرفه‌ها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'city-country', {
      a: { title: 'شهر و مکان‌ها', description: 'محله، بندر و آسمان‌خراش.', words: cityList },
      b: { title: 'مردم و حرفه‌ها', description: 'معمار، شهردار و راهنما.', words: peopleList },
      listen: [
        'landmark',
        'suburb',
        'harbour',
        'fountain',
        'architect',
        'mayor',
        'resident',
        'historian',
      ],
      spell: [
        ['unscramble', 'harbour', 'بندر', '⚓'],
        ['unscramble', 'architect', 'معمار', '📐'],
        ['type', 'square', 'میدان', '🟦'],
        ['type', 'temple', 'معبد', '🛕'],
        ['type', 'local', 'اهل محل', '👨‍🌾'],
        ['type', 'mayor', 'شهردار', '🎖️'],
      ],
    }),

    activity(
      U,
      'sort-relative',
      'sortit',
      meta(
        'who، which یا where؟',
        'کدام کلمه‌ی ربط در جمله آمده است؟',
        ['grammar', 'en-b12-relative-defining'],
        1,
        3,
      ),
      {
        instruction: 'جمله با کدام کلمه‌ی ربط ساخته شده است؟',
        buckets: [
          { id: 'who', label: 'who (آدم)', emoji: '🧑' },
          { id: 'which', label: 'which (چیز)', emoji: '📦' },
          { id: 'where', label: 'where (مکان)', emoji: '📍' },
        ],
        items: cards('c', [
          ['The woman who works here is my aunt.', 'who', 'زنی که اینجا کار می‌کند عمه‌ی من است.'],
          ['The book which I bought is great.', 'which', 'کتابی که خریدم عالی است.'],
          ['The town where I grew up is small.', 'where', 'شهری که در آن بزرگ شدم کوچک است.'],
          [
            'The guide who showed us the castle was funny.',
            'who',
            'راهنمایی که قلعه را نشانمان داد بامزه بود.',
          ],
          [
            'The bridge which crosses the river is old.',
            'which',
            'پلی که از رودخانه می‌گذرد قدیمی است.',
          ],
          [
            'The café where we met is closed.',
            'where',
            'کافه‌ای که در آن همدیگر را دیدیم بسته است.',
          ],
          [
            'The mayor who opened the fountain smiled.',
            'who',
            'شهردار که فواره را افتتاح کرد لبخند زد.',
          ],
          ['The museum which we visited has a garden.', 'which', 'موزه‌ای که دیدیم باغ دارد.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-defining',
      'gapfill',
      meta(
        'جمله‌ی موصولی',
        'کلمه‌ی ربط درست را انتخاب کن.',
        ['grammar', 'en-b12-relative-defining'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The man ___ lives next door is an architect.',
            'who',
            [
              ['which', 'برای آدم‌ها who (یا that) می‌گوییم، نه which.'],
              ['where', 'where برای مکان است؛ برای آدم who.'],
            ],
            'مردی که کنار ما زندگی می‌کند معمار است.',
          ),
          g(
            'g2',
            'This is the castle ___ was built in 1200.',
            'which',
            [
              ['who', 'برای چیزها which (یا that) می‌گوییم، نه who.'],
              ['whose', 'whose مالکیت را نشان می‌دهد؛ اینجا فاعل چیز است: which.'],
            ],
            'این قلعه‌ای است که در سال ۱۲۰۰ ساخته شد.',
          ),
          g(
            'g3',
            'That is the woman ___ car was stolen.',
            'whose',
            [
              ['who', 'برای مالکیت whose می‌آید: whose car.'],
              ['which', 'which برای چیز است؛ مالکیت را با whose می‌گوییم.'],
            ],
            'آن زنی است که ماشینش دزدیده شد.',
          ),
          g(
            'g4',
            'I love the village ___ my grandparents live.',
            'where',
            [
              ['who', 'who برای آدم است؛ برای مکان where می‌گوییم.'],
              ['whose', 'whose مالکیت است؛ برای مکان where.'],
            ],
            'روستایی را که پدربزرگ و مادربزرگم در آن زندگی می‌کنند دوست دارم.',
          ),
          g(
            'g5',
            'The photos ___ I took in Rome are on my laptop.',
            'which',
            [
              ['who', 'برای چیزها which (یا that) می‌گوییم، نه who.'],
              ['what', 'what در جمله‌ی موصولی بعد از اسم نمی‌آید؛ which یا that.'],
            ],
            'عکس‌هایی که در رم گرفتم در لپ‌تاپم است.',
          ),
          g(
            'g6',
            'I’ll never forget the day ___ we arrived in Istanbul.',
            'when',
            [
              ['where', 'where برای مکان است؛ برای زمان when می‌گوییم.'],
              ['who', 'who برای آدم است؛ برای زمان when.'],
            ],
            'روزی را که به استانبول رسیدیم هرگز فراموش نمی‌کنم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-nondefining',
      'gapfill',
      meta(
        'جمله‌ی موصولی با ویرگول',
        'کلمه‌ی ربط جمله‌ی توضیحی را انتخاب کن.',
        ['grammar', 'en-b12-relative-nondefining'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'My brother, ___ lives in Berlin, is a teacher.',
            'who',
            [
              ['that', 'در جمله‌ی توضیحی (بین ویرگول‌ها) that نمی‌آید.'],
              ['which', 'برای آدم who می‌گوییم؛ which برای چیزهاست.'],
            ],
            'برادرم که در برلین زندگی می‌کند معلم است.',
          ),
          g(
            'g2',
            'The Eiffel Tower, ___ is in Paris, is very famous.',
            'which',
            [
              ['that', 'در جمله‌ی توضیحی (بین ویرگول‌ها) that نمی‌آید.'],
              ['who', 'برای چیز which می‌گوییم، نه who.'],
            ],
            'برج ایفل که در پاریس است بسیار معروف است.',
          ),
          g(
            'g3',
            'Mr Brown, ___ daughter is a doctor, lives next door.',
            'whose',
            [
              ['who', 'برای مالکیت whose می‌آید: whose daughter.'],
              ['that', 'that مالکیت نشان نمی‌دهد و بعد از ویرگول نمی‌آید.'],
            ],
            'آقای براون که دخترش دکتر است کنار ما زندگی می‌کند.',
          ),
          g(
            'g4',
            'We visited Florence, ___ we saw the cathedral.',
            'where',
            [
              ['which', 'برای مکان در جمله‌ی توضیحی where می‌گوییم: Florence, where …'],
              ['that', 'بعد از ویرگول that نمی‌آید؛ برای مکان where.'],
            ],
            'به فلورانس رفتیم، جایی که کلیسای جامع را دیدیم.',
          ),
          g(
            'g5',
            'He passed the test, ___ surprised everyone.',
            'which',
            [
              [
                'that',
                'که کل جمله‌ی قبل را توضیح می‌دهد باید which بیاید؛ that بعد از ویرگول نمی‌آید.',
              ],
              ['who', 'who برای آدم است؛ اینجا کل جمله توضیح داده می‌شود: which.'],
            ],
            'او در آزمون قبول شد، که همه را غافلگیر کرد.',
          ),
          g(
            'g6',
            'The mayor, ___ opened the fountain yesterday, was very kind.',
            'who',
            [
              ['which', 'برای آدم who می‌گوییم؛ which برای چیز است.'],
              ['whose', 'whose مالکیت است؛ اینجا فاعل خود شهردار است: who.'],
            ],
            'شهردار که دیروز فواره را افتتاح کرد بسیار مهربان بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های موصولی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-relative-defining'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'مردی که کنار ما زندگی می‌کند معمار است.',
            ['The', 'man', 'who', 'lives', 'next', 'door', 'is', 'an', 'architect.'],
            { extra: ['which'] },
          ),
          sent('s2', 'این قلعه که در سال ۱۲۰۰ ساخته شد بسیار زیباست.', [
            'This',
            'castle,',
            'which',
            'was',
            'built',
            'in',
            '1200,',
            'is',
            'beautiful.',
          ]),
          sent('s3', 'زنی که ماشینش دزدیده شد شکایت کرد.', [
            'The',
            'woman',
            'whose',
            'car',
            'was',
            'stolen',
            'complained.',
          ]),
          sent('s4', 'روستایی را دوست دارم که پدربزرگ و مادربزرگم در آن زندگی می‌کنند.', [
            'I',
            'love',
            'the',
            'village',
            'where',
            'my',
            'grandparents',
            'live.',
          ]),
          sent('s5', 'برادرم که در برلین زندگی می‌کند معلم است.', [
            'My',
            'brother,',
            'who',
            'lives',
            'in',
            'Berlin,',
            'is',
            'a',
            'teacher.',
          ]),
          sent('s6', 'او امتحان را قبول شد، که همه را غافلگیر کرد.', [
            'She',
            'passed',
            'the',
            'exam,',
            'which',
            'surprised',
            'everyone.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز جمله‌ی موصولی', 'درست یا غلط؟', ['grammar', 'en-b12-relative-defining'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The girl which sits next to me is Maria.» درست است.',
            false,
            'برای آدم who یا that می‌گوییم: The girl who sits next to me.',
          ),
          tf('b2', 'جمله‌ی «That’s the man whose house burned down.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «My sister, that lives in Rome, is a nurse.» درست است.',
            false,
            'در جمله‌ی توضیحی با ویرگول that نمی‌آید: My sister, who lives in Rome, …',
          ),
          tf('b4', 'جمله‌ی «This is the shop where I bought my shoes.» درست است.', true),
          tf('b5', 'در «The book I read was great» می‌توان ضمیر موصولی مفعولی را حذف کرد.', true),
          tf(
            'b6',
            'در «The man who lives here is rich» می‌توان who را حذف کرد.',
            false,
            'who اینجا فاعل جمله‌ی موصولی است و حذف نمی‌شود.',
          ),
          tf('b7', '«Resident» یعنی ساکن.', true),
          tf('b8', '«Harbour» یعنی میدان.', false, 'harbour یعنی بندر؛ میدان square است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'گشت در شهر قدیمی',
        'با راهنمای تور درباره‌ی شهر حرف بزن.',
        ['communication', 'city-country'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'old-town',
            title: 'شهر قدیمی',
            emoji: '🏛️',
            setting: 'در یک تور شهری هستی و از راهنما سؤال می‌کنی.',
            turns: [
              say(
                'Guide',
                'Welcome to the old town. This is the square where the market was held.',
                'به شهر قدیمی خوش آمدید. این میدانی است که بازار در آن برگزار می‌شد.',
              ),
              you(
                'Interesting! Who is the man whose statue stands in the middle?',
                [
                  'Interesting! Who is the man who statue stands in the middle?',
                  'برای مالکیت whose می‌آید: whose statue.',
                ],
                [
                  'Interesting! Who is the man which statue stands in the middle?',
                  'which برای چیز است و مالکیت را با whose می‌گوییم.',
                ],
              ),
              say(
                'Guide',
                'He was the mayor who built the harbour.',
                'او شهردار بود، همان که بندر را ساخت.',
              ),
              you(
                'And what is the building which has the big clock?',
                [
                  'And what is the building who has the big clock?',
                  'برای چیز which یا that می‌گوییم، نه who.',
                ],
                [
                  'And what is the building where has the big clock?',
                  'where برای مکان است و بعدش فاعل می‌آید؛ اینجا فاعل خودِ ساختمان است: which.',
                ],
              ),
              say(
                'Guide',
                'It’s the cathedral, which dates from 1350.',
                'کلیسای جامع است که به سال ۱۳۵۰ برمی‌گردد.',
              ),
              you(
                'Great. Is there a café where we can sit and rest?',
                [
                  'Great. Is there a café who we can sit and rest?',
                  'برای مکان where می‌گوییم، نه who.',
                ],
                [
                  'Great. Is there a café whose we can sit and rest?',
                  'whose مالکیت است؛ برای مکان where.',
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
        'چالش: شهر و مردم',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'city-country'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'skyscraper', 'آسمان‌خراش', ['بندر', 'فواره', 'محله']),
          qs('c2', 'passer-by', 'رهگذر', ['مغازه‌دار', 'مورخ', 'داوطلب']),
          q('c3', 'The woman ___ lives upstairs is a pilot.', 'who', ['which', 'whose', 'where']),
          q('c4', 'The street ___ I grew up is very quiet.', 'where', ['who', 'whose', 'what']),
          q('c5', 'Which sentence is correct?', 'My uncle, who lives in Rome, is a chef.', [
            'My uncle, that lives in Rome, is a chef.',
            'My uncle, which lives in Rome, is a chef.',
            'My uncle who, lives in Rome, is a chef.',
          ]),
          q('c6', 'He is the man ___ wallet was stolen.', 'whose', ['who', 'which', 'where']),
          q('c7', 'She won the prize, ___ made her family proud.', 'which', [
            'who',
            'where',
            'that',
          ]),
          q('c8', 'Which relative pronoun can be left out?', 'The film (which) we saw was long.', [
            'The man (who) lives here is rich.',
            'The woman (whose) car was stolen is angry.',
            'The pilot (who) flew the plane landed safely.',
          ]),
        ],
      },
    ),
  ],
};
