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

const U = 'en-b2-2-emphasis';

const priorityList = vocabList(U, 'اولویت و انگیزه', [
  ['overriding', 'مهم‌تر از همه', '⭐'],
  ['paramount', 'حیاتی، بسیار مهم', '🔝'],
  ['driving force', 'نیروی محرک', '🚀'],
  ['aspiration', 'آرزو، هدف بلندپروازانه', '🌠'],
  ['fulfilment', 'رضایت و کامیابی', '😌'],
  ['perseverance', 'پشتکار', '🧗'],
  ['resilience', 'تاب‌آوری', '🌱'],
  ['dedication', 'فداکاری، تعهد کامل', '🎗️'],
  ['the bottom line', 'نکته‌ی اصلی، نتیجه‌ی نهایی', '📉'],
  ['at the heart of', 'در مرکز، در اصل', '❤️'],
  ['cherish', 'عزیز داشتن', '🧸'],
  ['sought-after', 'پرطرفدار، مورد تقاضا', '🔍'],
]);

const causeList = vocabList(U, 'علت و مسئولیت', [
  ['instigator', 'محرک، آغازگر', '🌳'],
  ['contributing factor', 'عامل مؤثر', '🧩'],
  ['set off', 'به راه انداختن', '🔔'],
  ['catalyst', 'عامل تسریع‌کننده', '⚗️'],
  ['scapegoat', 'بز قربانی', '🐐'],
  ['pinpoint', 'دقیق مشخص کردن', '📍'],
  ['arise from', 'ناشی شدن از', '🌿'],
  ['accountable', 'پاسخ‌گو', '📋'],
  ['single out', 'جدا کردن، برجسته کردن', '☝️'],
  ['give credit', 'تقدیر کردن', '🏅'],
  ['bear the brunt', 'بیشترین فشار را تحمل کردن', '🛡️'],
  ['in the first place', 'از اساس، در وهله‌ی اول', '1️⃣'],
]);

const all = [...priorityList, ...causeList];

export const emphasis: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 2,
    title: 'What I need is …',
    subtitle: 'جمله‌ی شکافته و تأکید: It was … that، What I need is …، Fronting',
    emoji: '🎯',
    goals: [
      'درباره‌ی اولویت‌ها و علت‌ها حرف بزنم',
      'با It was … that بخش مهم جمله را برجسته کنم',
      'با What … is و All I … is تأکید بسازم',
      'با Tired as she was و do/did تأکید را بالا ببرم',
    ],
    grammar: ['it-cleft', 'wh-cleft and all-cleft', 'fronting and emphatic do'],
    vocabFields: ['اولویت و انگیزه', 'علت و مسئولیت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'career-goals', {
      a: {
        title: 'اولویت و انگیزه',
        description: 'چیزهایی که برایمان مهم‌اند.',
        words: priorityList,
      },
      b: { title: 'علت و مسئولیت', description: 'ریشه‌ی مشکل و مقصر.', words: causeList },
      listen: [
        'paramount',
        'aspiration',
        'perseverance',
        'resilience',
        'scapegoat',
        'catalyst',
        'pinpoint',
        'accountable',
      ],
      spell: [
        ['unscramble', 'perseverance', 'پشتکار', '🧗'],
        ['unscramble', 'accountable', 'پاسخ‌گو', '📋'],
        ['type', 'resilience', 'تاب‌آوری', '🌱'],
        ['type', 'scapegoat', 'بز قربانی', '🐐'],
        ['type', 'catalyst', 'عامل تسریع‌کننده', '⚗️'],
        ['type', 'paramount', 'حیاتی، بسیار مهم', '🔝'],
      ],
    }),

    activity(
      U,
      'sort-cleft',
      'sortit',
      meta(
        'It-cleft یا Wh-cleft؟',
        'جمله با It شروع شده یا با What / All؟',
        ['grammar', 'en-b22-it-cleft'],
        1,
        3,
      ),
      {
        instruction: 'این جمله‌ی شکافته از کدام نوع است؟',
        buckets: [
          { id: 'it', label: 'It was … that / who', emoji: '👆' },
          { id: 'wh', label: 'What / All … is', emoji: '❓' },
        ],
        items: cards('c', [
          ['It was Maria who found the error.', 'it', 'ماریا بود که خطا را پیدا کرد.'],
          ['What I need is a long holiday.', 'wh', 'آنچه لازم دارم یک مرخصی طولانی است.'],
          ['It’s the noise that annoys me.', 'it', 'این سروصداست که اذیتم می‌کند.'],
          ['What annoys me is the noise.', 'wh', 'آنچه اذیتم می‌کند سروصداست.'],
          ['All I want is some peace.', 'wh', 'تنها چیزی که می‌خواهم کمی آرامش است.'],
          ['It was in 2015 that we moved here.', 'it', 'سال ۲۰۱۵ بود که به اینجا آمدیم.'],
          ['The thing that worries me is the cost.', 'wh', 'چیزی که نگرانم می‌کند هزینه است.'],
          ['It wasn’t until Friday that she called.', 'it', 'تا جمعه نشده بود که زنگ بزند.'],
          ['All I did was ask a question.', 'wh', 'فقط یک سؤال پرسیدم.'],
          ['It is your attitude that has to change.', 'it', 'این نگرش توست که باید عوض شود.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-it-cleft',
      'gapfill',
      meta(
        'It was … that',
        'ضمیر یا حرف ربط درست را برای جمله‌ی شکافته انتخاب کن.',
        ['grammar', 'en-b22-it-cleft'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It was my brother ___ broke the window, not me.',
            'who',
            [
              ['which', 'which برای چیزهاست؛ برای آدم who می‌گوییم.'],
              ['whom', 'whom مفعول است، ولی اینجا «my brother» فاعلِ broke است.'],
              ['whose', 'whose مالکیت نشان می‌دهد و اینجا معنا ندارد.'],
            ],
            'برادرم بود که پنجره را شکست، نه من.',
          ),
          g(
            'g2',
            'It was in Berlin ___ we first met.',
            'that',
            [
              ['who', 'who برای آدم است، ولی اینجا یک مکان تأکید شده است.'],
              ['whose', 'whose مالکیت نشان می‌دهد.'],
              ['what', 'بعد از It was + بخش برجسته، that می‌آید، نه what.'],
            ],
            'در برلین بود که اولین بار همدیگر را دیدیم.',
          ),
          g(
            'g3',
            'It wasn’t until Friday ___ she replied.',
            'that',
            [
              ['than', 'than برای مقایسه است؛ در It wasn’t until … باید that بیاید.'],
              ['then', 'then به معنی «سپس» است و حرف ربط نیست.'],
              ['which', 'برای زمان در این ساختار that می‌آید، نه which.'],
            ],
            'تا جمعه نشده بود که جواب بدهد.',
          ),
          g(
            'g4',
            'It is the lack of sleep ___ makes me irritable.',
            'that',
            [
              ['what', 'what در It-cleft نمی‌آید؛ بعد از بخش برجسته that می‌آید.'],
              ['who', 'who برای آدم است و lack of sleep یک چیز است.'],
              ['whose', 'whose مالکیت نشان می‌دهد.'],
            ],
            'کم‌خوابی است که مرا بدخلق می‌کند.',
          ),
          g(
            'g5',
            '___ was the manager who approved the budget, not the director.',
            'It',
            [
              ['There', 'برای جمله‌ی شکافته با It شروع می‌کنیم، نه There.'],
              ['What', 'What در It-cleft نمی‌آید.'],
              ['Which', 'Which اینجا ضمیر ابتدای جمله‌ی شکافته نیست؛ It لازم است.'],
            ],
            'مدیر بود که بودجه را تأیید کرد، نه رئیس کل.',
          ),
          g(
            'g6',
            'It was only when she left ___ I understood how much she did.',
            'that',
            [
              ['which', 'برای زمان در It-cleft that می‌آید.'],
              ['then', 'then حرف ربط نیست.'],
              ['who', 'who برای آدم است و اینجا بخش برجسته یک زمان است.'],
            ],
            'فقط وقتی رفت فهمیدم چقدر کار می‌کرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-wh-cleft',
      'gapfill',
      meta(
        'What … is',
        'در جمله‌ی شکافته‌ی What و All چه چیزی می‌آید؟',
        ['grammar', 'en-b22-wh-cleft'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ I need is a long holiday.',
            'What',
            [
              ['That', 'برای «آنچه» از What استفاده می‌کنیم.'],
              ['Which', 'Which برای انتخاب بین چند گزینه است؛ اینجا What لازم است.'],
              ['It', 'It در It-cleft می‌آید، اما بعد از آن that لازم است، نه I need is.'],
            ],
            'آنچه لازم دارم یک مرخصی طولانی است.',
          ),
          g(
            'g2',
            'All I want ___ some peace and quiet.',
            'is',
            [
              ['are', 'All I want یک بخش مفرد است؛ پس is.'],
              ['was', 'want حال است؛ پس is.'],
              ['be', 'بعد از All I want فعل be صرف‌شده لازم است: is.'],
            ],
            'تنها چیزی که می‌خواهم کمی آرامش است.',
          ),
          g(
            'g3',
            'The thing ___ worries me most is the cost.',
            'that',
            [
              [
                'what',
                'بعد از the thing از that استفاده می‌کنیم؛ What خودش جای the thing را می‌گیرد.',
              ],
              ['who', 'who برای آدم است و the thing یک چیز است.'],
              ['whom', 'whom برای آدم است و اینجا فاعل worries لازم است.'],
            ],
            'چیزی که بیشتر از همه نگرانم می‌کند هزینه است.',
          ),
          g(
            'g4',
            'The reason ___ I called is that I need your help.',
            'why',
            [
              ['because', 'بعد از The reason از why می‌آید؛ because جای the reason را می‌گیرد.'],
              ['what', 'what با the reason نمی‌آید.'],
              ['how', 'how درباره‌ی روش است، نه دلیل.'],
            ],
            'دلیل زنگ زدنم این است که به کمک تو نیاز دارم.',
          ),
          g(
            'g5',
            'All I did ___ ask a simple question.',
            'was',
            [
              ['is', 'did گذشته است؛ پس was.'],
              ['were', 'All I did مفرد است؛ پس was.'],
              ['does', 'بعد از All I did فعل be می‌آید.'],
            ],
            'فقط یک سؤال ساده پرسیدم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-fronting',
      'gapfill',
      meta(
        'Tired as she was …',
        'تأکید با صفت در ابتدای جمله و با do / did.',
        ['grammar', 'en-b22-fronting'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ as she was, she kept working.',
            'Tired',
            [
              ['Tiring', 'Tiring یعنی «خسته‌کننده»؛ او خسته بود: Tired.'],
              ['Tire', 'بعد از as شکل صفت می‌آید، نه فعل ساده.'],
              ['Tiredly', 'در این ساختار صفت لازم است، نه قید.'],
            ],
            'هرچند خسته بود، به کار ادامه داد.',
          ),
          g(
            'g2',
            'Much ___ I’d like to help, I simply don’t have the time.',
            'as',
            [
              ['than', 'than برای مقایسه است؛ در Much as I’d like به معنی «هرچقدر هم» as می‌آید.'],
              ['so', 'so این‌جا معنی «هرچقدر هم» نمی‌دهد.'],
              ['that', 'that این ساختار را نمی‌سازد؛ Much as … ثابت است.'],
            ],
            'هرچقدر هم دلم بخواهد کمک کنم، وقت ندارم.',
          ),
          g(
            'g3',
            'Strange as it ___ seem, I actually enjoyed the exam.',
            'may',
            [
              ['will', 'این عبارت ثابت است: Strange as it may seem.'],
              ['does', 'بعد از does فعل ساده می‌آید و اینجا ساختار ثابت may است.'],
              ['has', 'has اینجا جا ندارد؛ Strange as it may seem.'],
            ],
            'عجیب است، ولی از امتحان واقعاً لذت بردم.',
          ),
          g(
            'g4',
            'I ___ tell you about the meeting, but you weren’t listening!',
            'did',
            [
              ['was', 'برای تأکید روی گذشته‌ی ساده از did + فعل ساده استفاده می‌کنیم.'],
              ['had', 'had بعد از خود اسم مفعول می‌خواهد؛ اینجا tell ساده است.'],
              ['do', 'ماجرا گذشته است؛ پس did.'],
            ],
            'من به تو درباره‌ی جلسه گفتم، ولی گوش نمی‌دادی!',
          ),
          g(
            'g5',
            'Do ___ me know if you need anything.',
            'let',
            [
              ['to let', 'بعد از Do (تأکیدی) فعل ساده می‌آید، بدون to.'],
              ['letting', 'بعد از Do (تأکیدی) فعل ساده می‌آید، نه -ing.'],
              ['lets', 'بعد از Do (تأکیدی) فعل ساده می‌آید، بدون s.'],
            ],
            'حتماً اگر چیزی لازم داشتی به من خبر بده.',
          ),
          g(
            'g6',
            'Believe it ___ not, he walked across the desert alone.',
            'or',
            [
              ['and', 'عبارت ثابت است: Believe it or not.'],
              ['nor', 'nor بعد از not می‌آید، ولی عبارت ثابت or not است.'],
              ['but', 'but به معنی «اما» است و در این عبارت نمی‌آید.'],
            ],
            'باور کن یا نه، او تنها از بیابان گذشت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های تأکیدی', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b22-wh-cleft'], 2, 4),
      {
        items: [
          sent(
            's1',
            'آنچه واقعاً لازم دارم یک مرخصی طولانی است.',
            ['What', 'I', 'really', 'need', 'is', 'a', 'long', 'holiday.'],
            { extra: ['that'] },
          ),
          sent('s2', 'این مسئولیت بود، نه حقوق، که مرا نگران می‌کرد.', [
            'It',
            'was',
            'the',
            'responsibility,',
            'not',
            'the',
            'salary,',
            'that',
            'worried',
            'me.',
          ]),
          sent('s3', 'ژانویه بود که به لندن نقل مکان کردیم.', [
            'It',
            'was',
            'in',
            'January',
            'that',
            'we',
            'moved',
            'to',
            'London.',
          ]),
          sent(
            's4',
            'تنها چیزی که می‌خواهم کمی آرامش است.',
            ['All', 'I', 'want', 'is', 'a', 'little', 'peace.'],
            { extra: ['are'] },
          ),
          sent(
            's5',
            'هرچند خسته بود، به کار ادامه داد.',
            ['Exhausted', 'as', 'he', 'was,', 'he', 'carried', 'on', 'working.'],
            { extra: ['though'] },
          ),
          sent('s6', 'تا ساعت ده نشده بود که به خانه رسیدیم.', [
            'It',
            'wasn’t',
            'until',
            'ten',
            'o’clock',
            'that',
            'we',
            'got',
            'home.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز تأکید', 'درست یا غلط؟', ['grammar', 'en-b22-it-cleft'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «What I need is more time.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «It was John what broke the vase.» درست است.',
            false,
            'در It-cleft بعد از بخش برجسته who یا that می‌آید: It was John who broke the vase.',
          ),
          tf('b3', 'جمله‌ی «It was in 2019 that she started the company.» درست است.', true),
          tf('b4', 'جمله‌ی «Tired as she was, she kept going.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «Tiring as she was, she kept going.» به معنی «هرچند خسته بود» است.',
            false,
            'tiring یعنی «خسته‌کننده»؛ برای حالتِ خسته بودن tired می‌گوییم.',
          ),
          tf(
            'b6',
            'جمله‌ی «Believe it and not, he won the lottery twice.» درست است.',
            false,
            'عبارت ثابت Believe it or not است.',
          ),
          tf('b7', 'جمله‌ی «What annoys me most is the noise.» درست است.', true),
          tf('b8', 'جمله‌ی «Much as I like him, I don’t trust him.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'چرا پروژه عقب افتاد؟',
        'با جمله‌های تأکیدی علت و نیاز را توضیح بده.',
        ['communication', 'career-goals'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'debrief',
            title: 'جلسه‌ی بررسی پروژه',
            emoji: '📋',
            setting: 'تیم دلیل تأخیر پروژه را بررسی می‌کند.',
            turns: [
              say(
                'Maya',
                'Why did the project fall behind schedule?',
                'چرا پروژه از برنامه عقب افتاد؟',
              ),
              you(
                'It was the missing data that caused most of the delay.',
                [
                  'It was the missing data what caused most of the delay.',
                  'در It-cleft بعد از بخش برجسته that یا which می‌آید، نه what.',
                ],
                [
                  'It the missing data was that caused most of the delay.',
                  'ساختار It-cleft با It was شروع می‌شود و بعد بخش برجسته می‌آید.',
                ],
              ),
              say('Maya', 'So what should we do next?', 'پس بعدش چه کار کنیم؟'),
              you(
                'What we need is a much clearer schedule.',
                [
                  'That we need is a much clearer schedule.',
                  'برای «آنچه» در جمله‌ی شکافته What می‌گوییم، نه That.',
                ],
                [
                  'What we need it is a much clearer schedule.',
                  'بعد از What we need فعل is می‌آید و ضمیر it اضافه است.',
                ],
              ),
              say('Maya', 'And what about the budget?', 'و بودجه چه شد؟'),
              you(
                'Strange as it may seem, we are still under budget.',
                [
                  'Strange that it may seem, we are still under budget.',
                  'عبارت ثابت Strange as it may seem است.',
                ],
                [
                  'Strangely as it may seem, we are still under budget.',
                  'بعد از صفت اول جمله و as، فقط صفت می‌آید: Strange as it may seem.',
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
      meta('چالش: تأکید', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'career-goals'], 3, 4),
      {
        questions: [
          qs('c1', 'paramount', 'حیاتی', ['آسان', 'قابل‌تغییر', 'قدیمی']),
          qs('c2', 'scapegoat', 'بز قربانی', ['قهرمان', 'شاهد', 'مدیر']),
          q('c3', 'It was the CEO ___ announced the merger.', 'who', ['which', 'whose', 'what']),
          q('c4', '___ really matters is that everyone is safe.', 'What', ['That', 'It', 'Which']),
          q('c5', 'Exhausted ___ he was, he finished the report.', 'as', ['than', 'so', 'that']),
          qs('c6', 'arise from', 'ناشی شدن از', ['منجر شدن به', 'جدا کردن', 'تقدیر کردن']),
          q('c7', 'All she wanted ___ a quiet evening.', 'was', ['were', 'are', 'did']),
          q('c8', 'It was ___ midnight that the lights came back on.', 'not until', [
            'until not',
            'no more than',
            'not before than',
          ]),
        ],
      },
    ),
  ],
};
