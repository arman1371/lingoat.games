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

const U = 'en-b1-1-made';

const makeList = vocabList(U, 'تولید و فروش', [
  ['produce', 'تولید کردن', '🏭'],
  ['manufacture', 'در کارخانه ساختن', '🔩'],
  ['export', 'صادر کردن', '🚢'],
  ['import', 'وارد کردن', '📦'],
  ['invent', 'اختراع کردن', '💡'],
  ['design', 'طراحی کردن', '✏️'],
  ['damage', 'آسیب زدن', '💥'],
  ['steal', 'دزدیدن', '🥷'],
  ['deliver', 'تحویل دادن', '🚚'],
  ['sell', 'فروختن', '🏷️'],
  ['repair', 'تعمیر کردن', '🔧'],
  ['publish', 'منتشر کردن', '📚'],
]);

const historyList = vocabList(U, 'تاریخ و بناها', [
  ['castle', 'قلعه', '🏰'],
  ['palace', 'کاخ', '👑'],
  ['bridge', 'پل', '🌉'],
  ['tower', 'برج', '🗼'],
  ['century', 'قرن', '💯'],
  ['ancient', 'باستانی', '🏺'],
  ['empire', 'امپراتوری', '🏛️'],
  ['ruins', 'خرابه‌ها', '🧱'],
  ['statue', 'مجسمه', '🗽'],
  ['monument', 'بنای یادبود', '🗿'],
  ['king', 'پادشاه', '🤴'],
  ['battle', 'نبرد', '⚔️'],
]);

const all = [...makeList, ...historyList];

export const made: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 5,
    title: 'Made in …',
    subtitle: 'تولید، تاریخ و بناها: مجهول در حال و گذشته',
    emoji: '🏭',
    goals: [
      'بگویم چیزی کجا و چگونه ساخته می‌شود',
      'درباره‌ی تاریخ بناها با مجهول گذشته حرف بزنم',
      'بین جمله‌ی معلوم و مجهول فرق بگذارم',
    ],
    grammar: ['passive present', 'passive past', 'by + agent'],
    vocabFields: ['تولید و فروش', 'تاریخ و بناها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'history', {
      a: { title: 'تولید و فروش', description: 'تولید، صادرات و اختراع.', words: makeList },
      b: { title: 'تاریخ و بناها', description: 'قلعه، پل و قرن.', words: historyList },
      listen: ['produce', 'export', 'invent', 'steal', 'castle', 'palace', 'century', 'ancient'],
      spell: [
        ['unscramble', 'castle', 'قلعه', '🏰'],
        ['unscramble', 'bridge', 'پل', '🌉'],
        ['type', 'tower', 'برج', '🗼'],
        ['type', 'statue', 'مجسمه', '🗽'],
        ['type', 'battle', 'نبرد', '⚔️'],
        ['type', 'empire', 'امپراتوری', '🏛️'],
      ],
    }),

    activity(
      U,
      'sort-voice',
      'sortit',
      meta('معلوم یا مجهول؟', 'جمله را دسته‌بندی کن.', ['grammar', 'en-b11-passive'], 1, 3),
      {
        instruction:
          'در این جمله انجام‌دهنده‌ی کار فاعل است (معلوم) یا کار روی فاعل انجام می‌شود (مجهول)؟',
        buckets: [
          { id: 'active', label: 'معلوم', emoji: '👉' },
          { id: 'passive', label: 'مجهول', emoji: '📦' },
        ],
        items: cards('c', [
          ['They make cars in Germany.', 'active', 'آن‌ها در آلمان ماشین می‌سازند.'],
          ['Cars are made in Germany.', 'passive', 'ماشین‌ها در آلمان ساخته می‌شوند.'],
          ['Someone stole my bike.', 'active', 'یک نفر دوچرخه‌ام را دزدید.'],
          ['My bike was stolen.', 'passive', 'دوچرخه‌ام دزدیده شد.'],
          ['The company exports tea.', 'active', 'شرکت چای صادر می‌کند.'],
          ['Tea is exported to Europe.', 'passive', 'چای به اروپا صادر می‌شود.'],
          ['The bridge was built in 1900.', 'passive', 'پل در سال ۱۹۰۰ ساخته شد.'],
          ['They built the castle in 1250.', 'active', 'آن‌ها قلعه را در سال ۱۲۵۰ ساختند.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-passive',
      'gapfill',
      meta(
        'is made، was built',
        'شکل درست مجهول را انتخاب کن.',
        ['grammar', 'en-b11-passive'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Rice ___ in many Asian countries.',
            'is grown',
            [
              ['grows', 'برنج را مردم می‌کارند؛ جمله باید مجهول باشد.'],
              ['is grow', 'بعد از is اسم مفعول می‌آید: grown.'],
              ['grown', 'اسم مفعول به فعل کمکی is نیاز دارد.'],
            ],
            'برنج در کشورهای آسیایی زیادی کاشته می‌شود.',
          ),
          g(
            'g2',
            'The castle ___ in 1250.',
            'was built',
            [
              ['is built', '1250 در گذشته است؛ was لازم است.'],
              ['was build', 'اسم مفعول build می‌شود built.'],
            ],
            'قلعه در سال ۱۲۵۰ ساخته شد.',
          ),
          g(
            'g3',
            'These phones ___ in China.',
            'are made',
            [
              ['is made', 'phones جمع است؛ are لازم است.'],
              ['are make', 'بعد از are اسم مفعول می‌آید: made.'],
            ],
            'این گوشی‌ها در چین ساخته می‌شوند.',
          ),
          g(
            'g4',
            'My wallet ___ yesterday.',
            'was stolen',
            [
              ['stole', 'کیف پول خودش کاری نکرده؛ دزدیده شده است. جمله مجهول می‌خواهد.'],
              ['was steal', 'اسم مفعول steal می‌شود stolen.'],
            ],
            'کیف پولم دیروز دزدیده شد.',
          ),
          g(
            'g5',
            'When ___ the telephone invented?',
            'was',
            [
              ['is', 'اختراع در گذشته بود؛ was لازم است.'],
              ['did', 'بعد از did مجهول ساخته نمی‌شود؛ was invented.'],
            ],
            'تلفن کی اختراع شد؟',
          ),
          g(
            'g6',
            'Two bridges ___ damaged in the storm last night.',
            'were',
            [
              ['was', 'bridges جمع است؛ were لازم است.'],
              ['are', 'شب گذشته در گذشته است؛ were لازم است.'],
            ],
            'دو پل شب گذشته در طوفان آسیب دیدند.',
          ),
          g(
            'g7',
            'The Mona Lisa was painted ___ Leonardo da Vinci.',
            'by',
            [
              ['from', 'برای انجام‌دهنده‌ی کار در مجهول by می‌گوییم.'],
              ['with', 'with برای ابزار است؛ برای انجام‌دهنده by.'],
            ],
            'مونالیزا توسط لئوناردو داوینچی کشیده شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های مجهول', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b11-passive'], 2, 4),
      {
        items: [
          sent('s1', 'این ماشین‌ها در آلمان ساخته می‌شوند.', [
            'These',
            'cars',
            'are',
            'made',
            'in',
            'Germany.',
          ]),
          sent('s2', 'قلعه در سال ۱۲۵۰ ساخته شد.', [
            'The',
            'castle',
            'was',
            'built',
            'in',
            '1250.',
          ]),
          sent('s3', 'دوچرخه‌ام دیروز دزدیده شد.', ['My', 'bike', 'was', 'stolen', 'yesterday.']),
          sent('s4', 'چای از چین به اروپا صادر می‌شود.', [
            'Tea',
            'is',
            'exported',
            'from',
            'China',
            'to',
            'Europe.',
          ]),
          sent('s5', 'نامه‌ها دیروز فرستاده شدند؟', [
            'Were',
            'the',
            'letters',
            'sent',
            'yesterday?',
          ]),
          sent('s6', 'این پل را یک مهندس معروف طراحی کرد.', [
            'This',
            'bridge',
            'was',
            'designed',
            'by',
            'a',
            'famous',
            'engineer.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مجهول', 'درست یا غلط؟', ['grammar', 'en-b11-passive'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The bridge built in 1900.» درست است.',
            false,
            'فعل کمکی افتاده است: The bridge was built in 1900.',
          ),
          tf('b2', 'جمله‌ی «English is spoken in many countries.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «The windows was broken.» درست است.',
            false,
            'windows جمع است؛ The windows were broken.',
          ),
          tf('b4', 'جمله‌ی «Was the book written by him?» درست است.', true),
          tf('b5', 'جمله‌ی «Cars are made by robots.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «The castle was visit by many tourists.» درست است.',
            false,
            'اسم مفعول visit می‌شود visited.',
          ),
          tf(
            'b7',
            '«Export» یعنی وارد کردن.',
            false,
            'export یعنی صادر کردن؛ وارد کردن import است.',
          ),
          tf('b8', '«Century» یعنی قرن.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در قلعه', 'با راهنمای قلعه حرف بزن.', ['communication', 'history'], 2, 4),
      {
        scenes: [
          {
            id: 'castle',
            title: 'گشت در قلعه',
            emoji: '🏰',
            setting: 'با راهنما در یک قلعه‌ی قدیمی هستی.',
            turns: [
              say(
                'Guide',
                'This castle was built in the 13th century.',
                'این قلعه در قرن سیزدهم ساخته شد.',
              ),
              you(
                'Was it built by a king?',
                ['Did it build by a king?', 'سؤال مجهول گذشته با Was + اسم مفعول ساخته می‌شود.'],
                ['Was it build by a king?', 'اسم مفعول build می‌شود built.'],
              ),
              say(
                'Guide',
                'Yes. It was damaged in a battle, but it was repaired in 1900.',
                'بله. در یک نبرد آسیب دید، ولی در سال ۱۹۰۰ تعمیر شد.',
              ),
              you(
                'Are tickets sold here?',
                ['Are tickets sell here?', 'بعد از are اسم مفعول می‌آید: sold.'],
                ['Do tickets sold here?', 'سؤال مجهول حال با Are + اسم مفعول ساخته می‌شود.'],
              ),
              say(
                'Guide',
                'Yes, tickets are sold at the gate.',
                'بله، بلیت‌ها در ورودی فروخته می‌شوند.',
              ),
              you(
                'Are visitors allowed to take photos inside?',
                [
                  'Do visitors allowed to take photos inside?',
                  'برای سؤال مجهول از Are استفاده می‌کنیم.',
                ],
                [
                  'Are visitors allow to take photos inside?',
                  'بعد از are اسم مفعول می‌آید: allowed.',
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
      meta('چالش: ساخته شد', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'history'], 3, 4),
      {
        questions: [
          qs('c1', 'export', 'صادر کردن', ['وارد کردن', 'تولید کردن', 'تحویل دادن']),
          qs('c2', 'ancient', 'باستانی', ['مدرن', 'خرابه‌ها', 'پادشاه']),
          q('c3', 'This bridge ___ in 1900.', 'was built', ['is built', 'was build', 'built']),
          q('c4', 'Which sentence is correct?', 'Coffee is grown in Brazil.', [
            'Coffee grown in Brazil.',
            'Coffee is grow in Brazil.',
            'Coffee are grown in Brazil.',
          ]),
          q('c5', 'Which question is correct?', 'Were the letters sent yesterday?', [
            'Did the letters sent yesterday?',
            'Was the letters sent yesterday?',
            'Were the letters send yesterday?',
          ]),
          q('c6', '“Someone stole my bag.” = My bag ___.', 'was stolen', [
            'is stolen',
            'stole',
            'was steal',
          ]),
          q('c7', 'Hamlet was written ___ Shakespeare.', 'by', ['from', 'with', 'of']),
          q('c8', 'Which sentence is passive?', 'Tea is exported to Europe.', [
            'They export tea to Europe.',
            'She exports tea.',
            'We exported tea last year.',
          ]),
        ],
      },
    ),
  ],
};
