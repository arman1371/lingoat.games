import { vocabList } from '../builders';
import {
  activity,
  cards,
  enForms,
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

const U = 'en-b1-2-plans';

const planList = vocabList(U, 'برنامه‌ریزی', [
  ['arrange', 'ترتیب دادن، هماهنگ کردن', '🗓️'],
  ['reschedule', 'زمان را عوض کردن', '🔁'],
  ['available', 'در دسترس، آزاد', '🟢'],
  ['diary', 'دفتر برنامه', '📔'],
  ['itinerary', 'برنامه‌ی سفر', '🧭'],
  ['commitment', 'تعهد', '🤞'],
  ['agenda', 'دستور جلسه', '📃'],
  ['in advance', 'از پیش', '⏩'],
  ['double-booked', 'دو قرار هم‌زمان داشتن', '⚠️'],
  ['catch up', 'گپ زدن پس از مدت‌ها', '☕'],
  ['drop by', 'سر زدن', '🚪'],
  ['get back to', 'بعداً پاسخ دادن به', '📞'],
]);

const tripList = vocabList(U, 'سفر و آماده شدن', [
  ['check in', 'ثبت ورود، تحویل بار', '🛄'],
  ['pack', 'بار بستن', '🧳'],
  ['get ready', 'آماده شدن', '🪞'],
  ['boarding gate', 'گیت پرواز', '🚪'],
  ['cancellation', 'لغو', '❌'],
  ['passport control', 'کنترل گذرنامه', '🛂'],
  ['souvenir', 'سوغاتی', '🎁'],
  ['backpack', 'کوله‌پشتی', '🎒'],
  ['take off', 'بلند شدن (هواپیما)', '🛫'],
  ['land', 'فرود آمدن', '🛬'],
  ['connecting flight', 'پرواز ترانزیت', '🔀'],
  ['jet lag', 'اختلال ساعت بدن پس از پرواز', '🥱'],
]);

const all = [...planList, ...tripList];

export const plans: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 7,
    title: 'I’m going to …',
    subtitle: 'برنامه و قرار: will، going to، حال استمراری، آینده‌ی استمراری و جمله‌ی زمانی',
    emoji: '🗓️',
    goals: [
      'بین will، going to و حال استمراری برای آینده فرق بگذارم',
      'با will be + -ing و will have + اسم مفعول درباره‌ی آینده حرف بزنم',
      'بعد از when، as soon as و until از حال ساده استفاده کنم',
    ],
    grammar: [
      'will / going to / present continuous',
      'future continuous',
      'future perfect',
      'time clauses',
    ],
    vocabFields: ['برنامه‌ریزی', 'سفر و آماده شدن'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'events-plans', {
      a: { title: 'برنامه‌ریزی', description: 'قرار، دفتر برنامه و دستور جلسه.', words: planList },
      b: { title: 'سفر و آماده شدن', description: 'چمدان، گیت و تأخیر.', words: tripList },
      listen: [
        'arrange',
        'reschedule',
        'available',
        'itinerary',
        'cancellation',
        'souvenir',
        'backpack',
        'jet lag',
      ],
      spell: [
        ['unscramble', 'itinerary', 'برنامه‌ی سفر', '🧭'],
        ['unscramble', 'souvenir', 'سوغاتی', '🎁'],
        ['type', 'diary', 'دفتر برنامه', '📔'],
        ['type', 'agenda', 'دستور جلسه', '📃'],
        ['type', 'backpack', 'کوله‌پشتی', '🎒'],
        ['type', 'pack', 'بار بستن', '🧳'],
      ],
    }),

    activity(
      U,
      'sort-future',
      'sortit',
      meta(
        'کدام آینده؟',
        'نوع جمله را با شکل آینده‌اش جفت کن.',
        ['grammar', 'en-b12-future-forms'],
        1,
        3,
      ),
      {
        instruction: 'این جمله تصمیم لحظه‌ای / پیش‌بینی است، قصد یا نشانه، یا قرار قطعی؟',
        buckets: [
          { id: 'will', label: 'will (تصمیم لحظه‌ای)', emoji: '💡' },
          { id: 'going', label: 'going to (قصد / نشانه)', emoji: '🎯' },
          { id: 'cont', label: 'حال استمراری (قرار قطعی)', emoji: '📆' },
        ],
        items: cards('c', [
          ['I’ll help you with the bags.', 'will', 'همین الان کیف‌ها را کمکت می‌کنم.'],
          [
            'Look at those clouds! It’s going to rain.',
            'going',
            'به آن ابرها نگاه کن! باران می‌گیرد.',
          ],
          ['I’m meeting Sara at six tomorrow.', 'cont', 'فردا ساعت شش با سارا قرار دارم.'],
          ['I think she’ll pass the exam.', 'will', 'فکر می‌کنم او در آزمون قبول می‌شود.'],
          ['We’re going to buy a flat next year.', 'going', 'سال آینده می‌خواهیم آپارتمانی بخریم.'],
          ['They’re flying to Rome on Friday.', 'cont', 'آن‌ها جمعه به رم پرواز می‌کنند.'],
          ['I’m going to learn Spanish this year.', 'going', 'امسال می‌خواهم اسپانیایی یاد بگیرم.'],
          ['It’s cold in here. I’ll close the window.', 'will', 'اینجا سرد است. پنجره را می‌بندم.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-forms',
      'gapfill',
      meta(
        'will یا going to؟',
        'شکل مناسب برای آینده را انتخاب کن.',
        ['grammar', 'en-b12-future-forms'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'A: It’s hot in here.  B: Really? I ___ the window.',
            'will open',
            [
              ['am going to open', 'این تصمیم همین لحظه گرفته می‌شود؛ برای آن will طبیعی‌تر است.'],
              ['opened', 'گذشته‌ی ساده درباره‌ی آینده نیست؛ تصمیم لحظه‌ای: will open.'],
            ],
            'الف: اینجا گرم است. ب: واقعاً؟ پنجره را باز می‌کنم.',
          ),
          g(
            'g2',
            'I’ve saved some money, so I ___ buy a new laptop next month.',
            'am going to',
            [
              ['will', 'برای قصدی که از قبل داری (پس‌انداز کرده‌ای) going to طبیعی‌تر است.'],
              ['bought', 'گذشته‌ی ساده با next month نمی‌آید؛ قصد آینده: am going to.'],
            ],
            'مقداری پول پس‌انداز کرده‌ام، پس ماه بعد لپ‌تاپ جدیدی می‌خرم.',
          ),
          g(
            'g3',
            'Look at those black clouds! It ___ rain.',
            'is going to',
            [
              ['rains', 'حال ساده برای پیش‌بینی بر پایه‌ی نشانه نمی‌آید؛ is going to rain.'],
              [
                'is raining',
                'is raining یعنی همین الان باران می‌بارد؛ نشانه‌ی آینده: is going to.',
              ],
            ],
            'به آن ابرهای سیاه نگاه کن! باران می‌گیرد.',
          ),
          g(
            'g4',
            'Sorry, I can’t come at six. I ___ my dentist then.',
            'am seeing',
            [
              ['have seen', 'حال کامل درباره‌ی آینده نیست؛ برای قرار از پیش تنظیم‌شده: am seeing.'],
              ['was seeing', 'was seeing گذشته است؛ قرار آینده را با am seeing می‌گوییم.'],
            ],
            'ببخشید، ساعت شش نمی‌توانم بیایم. آن موقع پیش دندانپزشکم قرار دارم.',
          ),
          g(
            'g5',
            'I think the match ___ be exciting.',
            'will',
            [
              ['is going', 'بعد از is going باید to بیاید: is going to be.'],
              ['has', 'has با be نمی‌آید؛ پیش‌بینی آینده: will be.'],
            ],
            'فکر می‌کنم مسابقه هیجان‌انگیز می‌شود.',
          ),
          g(
            'g6',
            'Don’t worry. I promise I ___ tell anyone.',
            'won’t',
            [
              ['don’t', 'برای قول دادنِ آینده will / won’t می‌آید، نه don’t.'],
              ['wouldn’t', 'wouldn’t گذشته‌ی will است؛ قول برای آینده: won’t.'],
            ],
            'نگران نباش. قول می‌دهم به کسی نگویم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-going-to',
      'conjugation',
      meta(
        'am / is / are going to',
        'شکل درست going to را برای هر ضمیر کامل کن.',
        ['grammar', 'en-b12-future-forms'],
        2,
        4,
      ),
      {
        tables: [
          enForms(
            'study',
            'be going to study',
            'درس خواندن (قصد)',
            [
              'am going to study',
              'are going to study',
              'is going to study',
              'are going to study',
              'are going to study',
              'are going to study',
            ],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'travel',
            'be going to travel',
            'سفر کردن (قصد)',
            [
              'am going to travel',
              'are going to travel',
              'is going to travel',
              'are going to travel',
              'are going to travel',
              'are going to travel',
            ],
            ['you', 'he/she/it', 'we'],
          ),
          enForms(
            'stay',
            'be going to stay',
            'ماندن (قصد)',
            [
              'am going to stay',
              'are going to stay',
              'is going to stay',
              'are going to stay',
              'are going to stay',
              'are going to stay',
            ],
            ['I', 'you (pl.)', 'he/she/it'],
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-continuous',
      'gapfill',
      meta(
        'آینده‌ی استمراری و کامل',
        'will be + -ing یا will have + اسم مفعول؟',
        ['grammar', 'en-b12-future-continuous'],
        3,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'This time tomorrow I ___ on a beach.',
            'will be lying',
            [
              [
                'will lie',
                'برای کاری که در لحظه‌ای معین از آینده در جریان است will be + -ing می‌گوییم.',
              ],
              ['lie', 'برای آینده فعل ساده کافی نیست؛ will be lying.'],
            ],
            'همین موقع فردا روی ساحل دراز کشیده‌ام.',
          ),
          g(
            'g2',
            'Don’t call me at eight. I ___ dinner with my parents.',
            'will be having',
            [
              ['had', 'گذشته‌ی ساده درباره‌ی آینده نیست؛ ساعت هشت فردا: will be having.'],
              ['have had', 'حال کامل درباره‌ی آینده نیست؛ کاری در جریان: will be having.'],
            ],
            'ساعت هشت زنگ نزن. با پدر و مادرم شام می‌خورم.',
          ),
          g(
            'g3',
            'By next June, she ___ her degree.',
            'will have finished',
            [
              [
                'will be finishing',
                'با By + زمان آینده، کاری که تا آن زمان تمام شده است will have + اسم مفعول می‌گیرد.',
              ],
              ['has finished', 'حال کامل درباره‌ی آینده نیست؛ By next June: will have finished.'],
            ],
            'تا ژوئن آینده او تحصیلش را تمام کرده است.',
          ),
          g(
            'g4',
            'In ten years’ time I ___ in a big house by the sea.',
            'will be living',
            [
              ['am living', 'am living حال است؛ برای ده سال بعد will be living می‌گوییم.'],
              ['lived', 'گذشته‌ی ساده درباره‌ی آینده نیست؛ will be living.'],
            ],
            'ده سال دیگر در خانه‌ای بزرگ کنار دریا زندگی می‌کنم.',
          ),
          g(
            'g5',
            'By the time you arrive, we ___ dinner.',
            'will have cooked',
            [
              [
                'cooked',
                'گذشته‌ی ساده درباره‌ی آینده نیست؛ By the time you arrive: will have cooked.',
              ],
              ['cook', 'برای کاری که تا آن زمان تمام شده، will have + اسم مفعول لازم است.'],
            ],
            'تا شما برسید، ما شام را پخته‌ایم.',
          ),
          g(
            'g6',
            'Hurry up! The film ___ by the time we get there.',
            'will have started',
            [
              [
                'started',
                'گذشته‌ی ساده درباره‌ی آینده نیست؛ By the time we get there: will have started.',
              ],
              ['start', 'برای کاری که تا آن زمان انجام شده، will have + اسم مفعول لازم است.'],
            ],
            'عجله کن! تا ما برسیم فیلم شروع شده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-time-clauses',
      'gapfill',
      meta(
        'جمله‌ی زمانی',
        'بعد از when، as soon as و until از حال ساده استفاده کن.',
        ['grammar', 'en-b12-time-clauses'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I’ll call you as soon as I ___ home.',
            'get',
            [
              ['will get', 'بعد از as soon as برای آینده حال ساده می‌آید، نه will.'],
              ['got', 'جمله درباره‌ی آینده است؛ بعد از as soon as حال ساده: get.'],
            ],
            'همین‌که به خانه برسم به تو زنگ می‌زنم.',
          ),
          g(
            'g2',
            'When she ___ the news, she’ll be thrilled.',
            'hears',
            [
              ['will hear', 'بعد از when برای آینده حال ساده می‌آید، نه will.'],
              ['heard', 'جمله درباره‌ی آینده است؛ بعد از when حال ساده: hears.'],
            ],
            'وقتی خبر را بشنود، ذوق‌زده می‌شود.',
          ),
          g(
            'g3',
            'We won’t start until everyone ___.',
            'arrives',
            [
              ['will arrive', 'بعد از until برای آینده حال ساده می‌آید، نه will.'],
              ['arrived', 'جمله درباره‌ی آینده است؛ بعد از until حال ساده: arrives.'],
            ],
            'تا همه نرسند شروع نمی‌کنیم.',
          ),
          g(
            'g4',
            'Before you ___ the exam, check your answers.',
            'finish',
            [
              ['will finish', 'بعد از before برای آینده حال ساده می‌آید، نه will.'],
              ['finished', 'جمله درباره‌ی آینده است؛ بعد از before حال ساده: finish.'],
            ],
            'پیش از آن‌که امتحان را تمام کنی، جواب‌هایت را بررسی کن.',
          ),
          g(
            'g5',
            'I’ll text you when I ___ at the airport.',
            'arrive',
            [
              ['will arrive', 'بعد از when برای آینده حال ساده می‌آید، نه will.'],
              ['arrived', 'جمله درباره‌ی آینده است؛ بعد از when حال ساده: arrive.'],
            ],
            'وقتی به فرودگاه برسم برایت پیام می‌دهم.',
          ),
          g(
            'g6',
            'If it ___ tomorrow, we’ll stay at home.',
            'rains',
            [
              ['will rain', 'بعد از if برای آینده حال ساده می‌آید، نه will.'],
              ['rained', 'جمله با we’ll درباره‌ی آینده است؛ بعد از if حال ساده: rains.'],
            ],
            'اگر فردا باران ببارد، در خانه می‌مانیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های آینده', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b12-future-forms'], 2, 4),
      {
        items: [
          sent('s1', 'فردا ساعت شش با سارا قرار دارم.', [
            'I’m',
            'meeting',
            'Sara',
            'at',
            'six',
            'tomorrow.',
          ]),
          sent('s2', 'ببین! باران می‌گیرد.', ['Look!', 'It’s', 'going', 'to', 'rain.'], {
            extra: ['will'],
          }),
          sent(
            's3',
            'همین‌که برسم به تو زنگ می‌زنم.',
            ['I’ll', 'call', 'you', 'as', 'soon', 'as', 'I', 'arrive.'],
            { extra: ['will'] },
          ),
          sent('s4', 'همین موقع فردا روی ساحل دراز کشیده‌ام.', [
            'This',
            'time',
            'tomorrow',
            'I’ll',
            'be',
            'lying',
            'on',
            'a',
            'beach.',
          ]),
          sent('s5', 'تا ژوئن او تحصیلش را تمام کرده است.', [
            'By',
            'June',
            'she',
            'will',
            'have',
            'finished',
            'her',
            'degree.',
          ]),
          sent(
            's6',
            'تا او نرسد شروع نمی‌کنیم.',
            ['We', 'won’t', 'start', 'until', 'she', 'arrives.'],
            { extra: ['will'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز آینده', 'درست یا غلط؟', ['grammar', 'en-b12-time-clauses'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «I’ll call you when I will arrive.» درست است.',
            false,
            'بعد از when برای آینده حال ساده می‌آید: when I arrive.',
          ),
          tf('b2', 'جمله‌ی «She’ll be sleeping at midnight.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «If it will rain, we’ll stay in.» درست است.',
            false,
            'بعد از if برای آینده حال ساده می‌آید: If it rains.',
          ),
          tf('b4', 'جمله‌ی «By 2030 they will have built a new bridge.» درست است.', true),
          tf('b5', 'جمله‌ی «We’ll wait until he comes.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «I’m going to see you tomorrow at nine» با حال استمراری هم می‌تواند گفته شود: I’m seeing you tomorrow at nine.',
            true,
          ),
          tf('b7', '«Reschedule» یعنی زمان را عوض کردن.', true),
          tf('b8', '«Agenda» یعنی سوغاتی.', false, 'agenda یعنی دستور جلسه؛ سوغاتی souvenir است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('هماهنگ کردن قرار', 'برای یک جلسه هماهنگ کن.', ['communication', 'events-plans'], 2, 4),
      {
        scenes: [
          {
            id: 'meeting',
            title: 'هماهنگی جلسه',
            emoji: '🗓️',
            setting: 'همکارت می‌خواهد با تو برای جلسه هماهنگ کند.',
            turns: [
              say(
                'Mia',
                'Are you free on Friday? I’d like to arrange a meeting.',
                'جمعه وقت داری؟ می‌خواهم جلسه‌ای هماهنگ کنم.',
              ),
              you(
                'Sorry, I’m flying to Berlin on Friday. How about Monday?',
                [
                  'Sorry, I flew to Berlin on Friday. How about Monday?',
                  'قرار آینده با گذشته‌ی ساده نمی‌آید؛ حال استمراری: I’m flying.',
                ],
                [
                  'Sorry, I flying to Berlin on Friday. How about Monday?',
                  'در حال استمراری فعل کمکی am لازم است: I’m flying.',
                ],
              ),
              say(
                'Mia',
                'Monday is fine. Shall I book the room in advance?',
                'دوشنبه خوب است. اتاق را از پیش رزرو کنم؟',
              ),
              you(
                'Yes, please. I’ll send you the agenda as soon as I get back.',
                [
                  'Yes, please. I’ll send you the agenda as soon as I will get back.',
                  'بعد از as soon as برای آینده حال ساده می‌آید، نه will.',
                ],
                [
                  'Yes, please. I’ll send you the agenda as soon as I got back.',
                  'جمله درباره‌ی آینده است؛ بعد از as soon as حال ساده: get.',
                ],
              ),
              say(
                'Mia',
                'Great. The client is going to bring a colleague, by the way.',
                'عالی. راستی، مشتری قرار است یک همکارش را هم بیاورد.',
              ),
              you(
                'No problem. By then I’ll have finished the report.',
                [
                  'No problem. By then I finished the report.',
                  'گذشته‌ی ساده درباره‌ی آینده نیست؛ By then: will have finished.',
                ],
                [
                  'No problem. By then I’ll have finish the report.',
                  'بعد از will have اسم مفعول می‌آید: finished.',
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
        'چالش: برنامه و سفر',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'events-plans'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'itinerary', 'برنامه‌ی سفر', ['دفتر برنامه', 'دستور جلسه', 'سوغاتی']),
          qs('c2', 'double-booked', 'دو قرار هم‌زمان داشتن', ['در دسترس', 'از پیش', 'تأخیر']),
          q('c3', 'Look at the sky! It ___ snow.', 'is going to', ['snows', 'would', 'has']),
          q('c4', 'I’ll tell her as soon as she ___.', 'arrives', [
            'will arrive',
            'arrived',
            'arriving',
          ]),
          q('c5', 'This time next week I ___ in Paris.', 'will be sitting', [
            'will have sat',
            'sat',
            'sitting',
          ]),
          q('c6', 'By 2030 scientists ___ a cure.', 'will have found', [
            'will be finding',
            'found',
            'finds',
          ]),
          q('c7', 'We ___ the Smiths on Saturday. We’ve booked a table.', 'are meeting', [
            'met',
            'meeting',
            'have met',
          ]),
          q('c8', 'Which sentence is correct?', 'We’ll leave when the rain stops.', [
            'We’ll leave when the rain will stop.',
            'We leave when the rain will stop.',
            'We’ll leave when the rain stopped.',
          ]),
        ],
      },
    ),
  ],
};
