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

const U = 'en-b1-1-lately';

const doingList = vocabList(U, 'کارهای این روزها', [
  ['decorate', 'خانه را رنگ و دکور کردن', '🎨'],
  ['rehearse', 'تمرین کردن (نمایش یا موسیقی)', '🎭'],
  ['revise', 'مرور کردن (برای امتحان)', '📚'],
  ['jog', 'آرام دویدن', '🏃'],
  ['bake', 'پختن (کیک و نان)', '🧁'],
  ['tidy up', 'مرتب کردن', '🧺'],
  ['download', 'دانلود کردن', '⬇️'],
  ['binge-watch', 'پشت‌سرهم تماشا کردن (سریال)', '📺'],
  ['fix', 'درست کردن', '🔨'],
  ['argue', 'بحث و دعوا کردن', '💢'],
  ['chat', 'گپ زدن', '💬'],
  ['look for', 'دنبال چیزی گشتن', '🔍'],
]);

const stateList = vocabList(U, 'حال و ظاهر', [
  ['exhausted', 'کاملاً خسته', '😩'],
  ['out of breath', 'نفس‌نفس‌زنان', '😮‍💨'],
  ['muddy', 'گل‌آلود', '🟤'],
  ['dusty', 'خاک‌آلود', '🌫️'],
  ['sunburnt', 'آفتاب‌سوخته', '🌞'],
  ['sore', 'دردناک (عضله)', '🦵'],
  ['dizzy', 'سرگیجه‌دار', '😵‍💫'],
  ['soaked', 'خیس خیس', '💦'],
  ['messy', 'نامرتب', '🗑️'],
  ['spotless', 'تمیز و بی‌لک', '✨'],
  ['nervous', 'مضطرب', '😬'],
  ['proud', 'سربلند', '😊'],
]);

const all = [...doingList, ...stateList];

export const lately: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 2,
    title: 'What have you been doing?',
    subtitle: 'کارهای این روزها و نتیجه‌شان: حال کامل استمراری',
    emoji: '🔄',
    goals: [
      'بگویم این روزها چه کارهایی کرده‌ام',
      'بپرسم «چه مدت است که …؟» با How long',
      'بین حال کامل ساده و استمراری فرق بگذارم',
    ],
    grammar: ['present perfect continuous', 'How long …?', 'for / since'],
    vocabFields: ['کارهای این روزها', 'حال و ظاهر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'health-fitness', {
      a: { title: 'کارهای این روزها', description: 'تمرین، پخت و مرور.', words: doingList },
      b: { title: 'حال و ظاهر', description: 'خسته، گل‌آلود و سرگیجه‌دار.', words: stateList },
      listen: [
        'decorate',
        'rehearse',
        'revise',
        'exhausted',
        'out of breath',
        'sunburnt',
        'spotless',
        'nervous',
      ],
      spell: [
        ['unscramble', 'rehearse', 'تمرین کردن (نمایش یا موسیقی)', '🎭'],
        ['unscramble', 'revise', 'مرور کردن (برای امتحان)', '📚'],
        ['type', 'muddy', 'گل‌آلود', '🟤'],
        ['type', 'dusty', 'خاک‌آلود', '🌫️'],
        ['type', 'dizzy', 'سرگیجه‌دار', '😵‍💫'],
        ['type', 'soaked', 'خیس خیس', '💦'],
      ],
    }),

    activity(
      U,
      'sort-perfect',
      'sortit',
      meta(
        'ساده یا استمراری؟',
        'جمله را با نوع حال کامل دسته‌بندی کن.',
        ['grammar', 'en-b11-pp-continuous'],
        1,
        3,
      ),
      {
        instruction: 'این جمله روی نتیجه و تعداد تأکید دارد یا روی خود فعالیت و مدتش؟',
        buckets: [
          { id: 'simple', label: 'نتیجه یا تعداد', emoji: '✅' },
          { id: 'cont', label: 'خود فعالیت و مدت', emoji: '🔄' },
        ],
        items: cards('c', [
          ['I have been revising all week.', 'cont', 'تمام هفته درس مرور کرده‌ام.'],
          ['I have revised three chapters.', 'simple', 'سه فصل را مرور کرده‌ام.'],
          ['She has been baking since morning.', 'cont', 'او از صبح مشغول پختن بوده است.'],
          ['She has baked twelve cakes.', 'simple', 'او دوازده کیک پخته است.'],
          [
            'They have been rehearsing for two hours.',
            'cont',
            'آن‌ها دو ساعت است که تمرین می‌کنند.',
          ],
          ['He has fixed the car.', 'simple', 'او ماشین را درست کرده است.'],
          ['How long have you been jogging?', 'cont', 'چه مدت است که دو می‌کنی؟'],
          ['How many emails have you sent?', 'simple', 'چند ایمیل فرستاده‌ای؟'],
        ]),
      },
    ),

    activity(
      U,
      'gap-continuous',
      'gapfill',
      meta(
        'have been + -ing',
        'شکل درست حال کامل استمراری را انتخاب کن.',
        ['grammar', 'en-b11-pp-continuous'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She is out of breath. She ___.',
            'has been running',
            [
              ['has been run', 'بعد از been فعل -ing می‌آید: running.'],
              ['have been running', 'با she باید has been بگویی.'],
              ['was been running', 'was و been با هم نمی‌آیند؛ حال کامل: has been running.'],
            ],
            'او نفس‌نفس می‌زند. دویده است.',
          ),
          g(
            'g2',
            'We ___ for the bus for twenty minutes.',
            'have been waiting',
            [
              ['have waiting', 'بین have و -ing باید been بیاید.'],
              ['has been waiting', 'با we باید have been بگویی.'],
              ['are waited', 'این جمله مجهول نیست؛ می‌خواهیم بگوییم منتظر بوده‌ایم.'],
            ],
            'بیست دقیقه است که منتظر اتوبوس هستیم.',
          ),
          g(
            'g3',
            'How long ___ you been learning English?',
            'have',
            [
              ['do', 'با been حال کامل می‌سازیم؛ How long have you been …?'],
              ['did', 'بعد از did نمی‌توانی been و -ing بیاوری.'],
            ],
            'چه مدت است که انگلیسی یاد می‌گیری؟',
          ),
          g(
            'g4',
            'I ___ this film three times.',
            'have seen',
            [
              ['have been seeing', 'وقتی تعداد دفعات را می‌گوییم، حال کامل ساده لازم است.'],
              ['am seeing', 'برای تعداد دفعاتِ انجام‌شده، حال کامل می‌گوییم.'],
            ],
            'این فیلم را سه بار دیده‌ام.',
          ),
          g(
            'g5',
            'He has been ___ in the garden since breakfast.',
            'working',
            [
              ['work', 'بعد از been فعل با -ing می‌آید.'],
              ['worked', 'بعد از has been اسم مفعول نمی‌آید؛ -ing لازم است.'],
            ],
            'او از موقع صبحانه در باغ کار می‌کند.',
          ),
          g(
            'g6',
            'I know Anna. I ___ her for ten years.',
            'have known',
            [
              ['have been knowing', 'know فعل حالت است و استمراری نمی‌شود.'],
              ['know', 'با for + مدت زمان حال کامل لازم است.'],
            ],
            'آنا را می‌شناسم. ده سال است که می‌شناسمش.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-continuous',
      'conjugation',
      meta(
        'have been + -ing برای هر ضمیر',
        'شکل درست را برای هر ضمیر بنویس.',
        ['grammar', 'en-b11-pp-continuous'],
        2,
        4,
      ),
      {
        tables: [
          enForms(
            'wait',
            'wait',
            'منتظر ماندن',
            [
              'have been waiting',
              'have been waiting',
              'has been waiting',
              'have been waiting',
              'have been waiting',
              'have been waiting',
            ],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'study',
            'study',
            'درس خواندن',
            [
              'have been studying',
              'have been studying',
              'has been studying',
              'have been studying',
              'have been studying',
              'have been studying',
            ],
            ['you', 'he/she/it', 'we'],
          ),
          enForms(
            'cook',
            'cook',
            'آشپزی کردن',
            [
              'have been cooking',
              'have been cooking',
              'has been cooking',
              'have been cooking',
              'have been cooking',
              'have been cooking',
            ],
            ['I', 'he/she/it', 'you (pl.)'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های این روزها',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b11-pp-continuous'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'من از امروز صبح کار می‌کنم.', [
            'I',
            'have',
            'been',
            'working',
            'since',
            'this',
            'morning.',
          ]),
          sent('s2', 'چه مدت است که منتظری؟', ['How', 'long', 'have', 'you', 'been', 'waiting?']),
          sent(
            's3',
            'او تمام هفته درس مرور کرده است.',
            ['She', 'has', 'been', 'revising', 'all', 'week.'],
            { extra: ['have'] },
          ),
          sent('s4', 'خسته‌ام، چون تمام روز خانه را رنگ کرده‌ام.', [
            'I’m',
            'tired',
            'because',
            'I',
            'have',
            'been',
            'decorating',
            'all',
            'day.',
          ]),
          sent('s5', 'آن‌ها دو ساعت است که تمرین می‌کنند.', [
            'They',
            'have',
            'been',
            'rehearsing',
            'for',
            'two',
            'hours.',
          ]),
          sent('s6', 'باران می‌بارید. خیابان خیس است.', [
            'It',
            'has',
            'been',
            'raining.',
            'The',
            'street',
            'is',
            'wet.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز حال کامل استمراری', 'درست یا غلط؟', ['grammar', 'en-b11-pp-continuous'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «I have been knowing him for years.» درست است.',
            false,
            'know فعل حالت است؛ I have known him for years.',
          ),
          tf('b2', 'جمله‌ی «She has been cooking for two hours.» درست است.', true),
          tf('b3', 'جمله‌ی «How long have you been living here?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «We have been waiting since two hours.» درست است.',
            false,
            'با مدت زمان for می‌گوییم: for two hours.',
          ),
          tf('b5', 'جمله‌ی «She has been running. She is out of breath.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «I have been writing five emails.» درست است.',
            false,
            'وقتی تعداد را می‌گوییم، حال کامل ساده می‌آید: I have written five emails.',
          ),
          tf('b7', '«Exhausted» یعنی کاملاً خسته.', true),
          tf('b8', '«Spotless» یعنی نامرتب.', false, 'spotless یعنی تمیز و بی‌لک.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'چه کار می‌کرده‌ای؟',
        'درباره‌ی این روزهایت حرف بزن.',
        ['communication', 'health-fitness'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'tired',
            title: 'خیلی خسته‌ای!',
            emoji: '😩',
            setting: 'دوستت می‌بیند که خسته‌ای.',
            turns: [
              say(
                'Ben',
                'You look exhausted! What have you been doing?',
                'خیلی خسته به نظر می‌رسی! چه کار می‌کرده‌ای؟',
              ),
              you(
                'I’ve been revising for my exam all week.',
                ['I have revising for my exam all week.', 'بین have و -ing باید been بیاید.'],
                [
                  'I’ve been revise for my exam all week.',
                  'بعد از been فعل -ing می‌آید: revising.',
                ],
              ),
              say(
                'Ben',
                'How long have you been studying every day?',
                'هر روز چه مدت درس می‌خوانی؟',
              ),
              you(
                'About six hours. I haven’t slept well lately.',
                [
                  'About six hours. I didn’t slept well lately.',
                  'بعد از didn’t فعل ساده می‌آید، و با lately حال کامل می‌گوییم.',
                ],
                [
                  'About six hours. I don’t sleep well lately.',
                  'با lately (اخیراً) حال کامل می‌گوییم: haven’t slept.',
                ],
              ),
              say(
                'Ben',
                'You should take a break. Have you been eating properly?',
                'باید استراحت کنی. درست غذا می‌خوری؟',
              ),
              you(
                'Not really. I’ve been eating a lot of fast food.',
                ['Not really. I’ve eating a lot of fast food.', 'بین have و -ing باید been بیاید.'],
                [
                  'Not really. I’ve been eat a lot of fast food.',
                  'بعد از been فعل -ing می‌آید: eating.',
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
        'چالش: این روزها',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'health-fitness'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'exhausted', 'کاملاً خسته', ['سرگیجه‌دار', 'آفتاب‌سوخته', 'مضطرب']),
          qs('c2', 'rehearse', 'تمرین کردن (نمایش یا موسیقی)', [
            'مرور کردن (برای امتحان)',
            'گپ زدن',
            'دانلود کردن',
          ]),
          q('c3', 'It has been raining all day. The streets are ___.', 'soaked', [
            'spotless',
            'proud',
            'nervous',
          ]),
          q('c4', 'They ___ for two hours, so they are tired.', 'have been walking', [
            'has been walking',
            'have walking',
            'are been walking',
          ]),
          q('c5', 'Which sentence is correct?', 'How long have you been waiting?', [
            'How long are you been waiting?',
            'How long have you wait?',
            'How long did you been waiting?',
          ]),
          q('c6', 'I’ve ___ four emails this morning.', 'written', [
            'been writing',
            'write',
            'wrote',
          ]),
          q('c7', 'He has been working here ___ 2019.', 'since', ['for', 'during', 'ago']),
          q(
            'c8',
            'Which verb is not used with “have been -ing”?',
            'know',
            ['wait', 'study', 'cook'],
            'know فعل حالت است: I have known her for years.',
          ),
        ],
      },
    ),
  ],
};
