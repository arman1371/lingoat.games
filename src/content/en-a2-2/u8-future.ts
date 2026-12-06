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

const U = 'en-a2-2-future';

const career = vocabList(U, 'کار و آینده', [
  ['career', 'مسیر شغلی', '📈'],
  ['interview', 'مصاحبه', '🎤'],
  ['application', 'درخواست', '📨'],
  ['experience', 'تجربه', '🧰'],
  ['skill', 'مهارت', '🛠️'],
  ['degree', 'مدرک دانشگاهی', '🎓'],
  ['course', 'دوره', '📚'],
  ['promotion', 'ارتقا', '⬆️'],
  ['business', 'کسب‌وکار', '🏪'],
  ['future', 'آینده', '🔮'],
  ['dream', 'رؤیا', '💭'],
  ['goal', 'هدف', '🎯'],
]);

const verbs = vocabList(U, 'فعل‌ها و شرط', [
  ['apply for', 'درخواست دادن برای', '📝'],
  ['get', 'به دست آوردن', '🎁'],
  ['earn', 'درآمد داشتن', '💶'],
  ['save', 'پس‌انداز کردن', '🐷'],
  ['improve', 'بهتر کردن', '📊'],
  ['succeed', 'موفق شدن', '🏆'],
  ['fail', 'شکست خوردن', '💥'],
  ['hope', 'امیدوار بودن', '🤞'],
  ['practise', 'تمرین کردن', '🔁'],
  ['enjoy', 'لذت بردن', '😍'],
  ['if', 'اگر', '❓'],
  ['maybe', 'شاید', '🤷'],
]);

const all = [...career, ...verbs];

export const future: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 8,
    title: 'Future plans',
    subtitle: 'شغل آینده، شرط نوع اول و enjoy / like + -ing',
    emoji: '🔮',
    goals: [
      'درباره‌ی آینده‌ی شغلی‌ام حرف بزنم',
      'با if بگویم اگر چیزی شود، چه می‌شود',
      'بگویم از چه کارهایی لذت می‌برم',
    ],
    grammar: ['if + حال، will', 'like / enjoy + -ing'],
    vocabFields: ['کار و آینده', 'فعل‌ها و شرط'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'career-goals', {
      a: { title: 'کار و آینده', description: 'مصاحبه، مهارت و هدف.', words: career },
      b: { title: 'فعل‌ها و شرط', description: 'درخواست، پس‌انداز و موفقیت.', words: verbs },
      listen: ['career', 'interview', 'skill', 'degree', 'goal', 'earn', 'succeed', 'hope'],
      spell: [
        ['unscramble', 'career', 'مسیر شغلی', '📈'],
        ['unscramble', 'future', 'آینده', '🔮'],
        ['type', 'skill', 'مهارت', '🛠️'],
        ['type', 'goal', 'هدف', '🎯'],
        ['type', 'earn', 'درآمد داشتن', '💶'],
        ['type', 'save', 'پس‌انداز کردن', '🐷'],
      ],
    }),

    activity(
      U,
      'sort-if',
      'sortit',
      meta('نتیجه یا شرط؟', 'بخش جمله را دسته‌بندی کن.', ['grammar', 'en-first-conditional'], 1, 3),
      {
        instruction: 'این بخش شرط است یا نتیجه؟',
        buckets: [
          { id: 'if', label: 'شرط (if …)', emoji: '❓' },
          { id: 'result', label: 'نتیجه (will …)', emoji: '➡️' },
        ],
        items: cards('c', [
          ['If I study hard', 'if', 'اگر سخت درس بخوانم'],
          ['If it rains tomorrow', 'if', 'اگر فردا باران ببارد'],
          ['If you practise every day', 'if', 'اگر هر روز تمرین کنی'],
          ['I will pass the exam', 'result', 'در امتحان قبول می‌شوم'],
          ['we will stay at home', 'result', 'در خانه می‌مانیم'],
          ['your English will improve', 'result', 'انگلیسی‌ات بهتر می‌شود'],
        ]),
      },
    ),

    activity(
      U,
      'gap-conditional',
      'gapfill',
      meta('if و will', 'جمله‌ی شرطی را کامل کن.', ['grammar', 'en-first-conditional'], 2, 4),
      {
        items: [
          g(
            'g1',
            'If I get the job, I ___ buy a car.',
            'will',
            [
              ['would', 'در شرط نوع اول نتیجه با will می‌آید.'],
              ['am', 'برای نتیجه‌ی آینده will می‌گوییم.'],
            ],
            'اگر کار را بگیرم، ماشین می‌خرم.',
          ),
          g(
            'g2',
            'If she ___ hard, she will succeed.',
            'works',
            [
              ['will work', 'بعد از if زمان حال می‌آید، نه will.'],
              ['working', 'بعد از if زمان حال ساده می‌آید.'],
            ],
            'اگر او سخت کار کند، موفق می‌شود.',
          ),
          g(
            'g3',
            'If you don’t practise, you ___ improve.',
            'won’t',
            [
              ['don’t', 'در نتیجه‌ی منفی won’t می‌گوییم.'],
              ['wouldn’t', 'شرط نوع اول با will / won’t ساخته می‌شود.'],
            ],
            'اگر تمرین نکنی، بهتر نمی‌شوی.',
          ),
          g(
            'g4',
            'I enjoy ___ new skills.',
            'learning',
            [
              ['learn', 'بعد از enjoy فعل با -ing می‌آید.'],
              ['to learn', 'بعد از enjoy، to نمی‌آید؛ -ing می‌آید.'],
            ],
            'از یادگیری مهارت‌های جدید لذت می‌برم.',
          ),
          g(
            'g5',
            'We ___ stay at home if it rains.',
            'will',
            [
              ['would', 'شرط نوع اول با will ساخته می‌شود.'],
              ['are', 'برای نتیجه‌ی آینده will می‌گوییم.'],
            ],
            'اگر باران ببارد، در خانه می‌مانیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('اگر … آنگاه …', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-first-conditional'], 2, 4),
      {
        items: [
          sent('s1', 'اگر درس بخوانی، قبول می‌شوی.', [
            'If',
            'you',
            'study,',
            'you',
            'will',
            'pass.',
          ]),
          sent('s2', 'اگر فردا باران ببارد، نمی‌آیم.', [
            'If',
            'it',
            'rains',
            'tomorrow,',
            'I',
            'won’t',
            'come.',
          ]),
          sent('s3', 'من از آشپزی لذت می‌برم.', ['I', 'enjoy', 'cooking.']),
          sent('s4', 'او می‌خواهد برای این کار درخواست بدهد.', [
            'She',
            'wants',
            'to',
            'apply',
            'for',
            'this',
            'job.',
          ]),
          sent('s5', 'شاید آینده‌ی بهتری داشته باشیم.', [
            'Maybe',
            'we',
            'will',
            'have',
            'a',
            'better',
            'future.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز آینده', 'درست یا غلط؟', ['grammar', 'en-first-conditional'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «If it rains, I will stay home.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «If it will rain, I stay home.» درست است.',
            false,
            'بعد از if زمان حال می‌آید.',
          ),
          tf('b3', 'جمله‌ی «I enjoy swimming.» درست است.', true),
          tf('b4', 'جمله‌ی «I enjoy to swim.» درست است.', false, 'بعد از enjoy، -ing می‌آید.'),
          tf('b5', 'جمله‌ی «If you work hard, you will succeed.» درست است.', true),
          tf('b6', 'جمله‌ی «She will to come.» درست است.', false, 'بعد از will فعل ساده می‌آید.'),
          tf('b7', '«Interview» یعنی مصاحبه.', true),
          tf('b8', '«Degree» یعنی دوره.', false, 'degree یعنی مدرک دانشگاهی.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('مصاحبه‌ی شغلی', 'درباره‌ی آینده‌ات بگو.', ['communication', 'career-goals'], 2, 4),
      {
        scenes: [
          {
            id: 'interview',
            title: 'مصاحبه',
            emoji: '🎤',
            setting: 'در مصاحبه‌ی شغلی هستی.',
            turns: [
              say('Interviewer', 'Why do you want this job?', 'چرا این شغل را می‌خواهید؟'),
              you(
                'I enjoy working with people.',
                ['I enjoy to work with people.', 'بعد از enjoy، -ing می‌آید.'],
                ['I enjoy work with people.', 'بعد از enjoy، فعل -ing می‌گیرد.'],
              ),
              say('Interviewer', 'What are your goals?', 'هدف‌هایتان چیست؟'),
              you('If I get this job, I will learn new skills.', [
                'If I will get this job, I learn new skills.',
                'بعد از if زمان حال می‌آید.',
              ]),
              say(
                'Interviewer',
                'Where do you hope to be in five years?',
                'امیدوارید پنج سال دیگر کجا باشید؟',
              ),
              you('I hope to be a manager. I will work hard.', [
                'I hope be a manager.',
                'بعد از hope، to می‌آید.',
              ]),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: آینده', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'career-goals'], 3, 3),
      {
        questions: [
          qs('c1', 'promotion', 'ارتقا', ['مصاحبه', 'مهارت', 'مدرک']),
          qs('c2', 'succeed', 'موفق شدن', ['شکست خوردن', 'پس‌انداز کردن', 'امیدوار بودن']),
          q('c3', 'If we ___ early, we will get good seats.', 'arrive', [
            'will arrive',
            'arrived',
            'arriving',
          ]),
          q('c4', 'If you ___ the exam, you will be happy.', 'pass', [
            'will pass',
            'passes',
            'passed',
          ]),
          q('c5', 'Which is correct?', 'She likes cooking.', [
            'She likes cook.',
            'She likes to cooking.',
            'She like cooking.',
          ]),
          q('c6', 'Your aim for the future is your …', 'goal', ['degree', 'salary', 'course']),
        ],
      },
    ),
  ],
};
