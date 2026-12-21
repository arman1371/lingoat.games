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

const U = 'en-b1-2-repairs';

const repairList = vocabList(U, 'تعمیر و تجهیزات', [
  ['mend', 'وصله کردن، ترمیم کردن', '🧵'],
  ['install', 'نصب کردن', '🔌'],
  ['leak', 'نشتی', '💧'],
  ['plumber', 'لوله‌کش', '🚰'],
  ['electrician', 'برقکار', '⚡'],
  ['tailor', 'خیاط', '✂️'],
  ['screen', 'صفحه‌نمایش', '🖥️'],
  ['engine', 'موتور', '⚙️'],
  ['spare part', 'قطعه‌ی یدکی', '🔩'],
  ['crack', 'ترک', '🪟'],
  ['scratch', 'خط و خش', '〰️'],
  ['blocked', 'مسدود', '🚧'],
]);

const serviceList = vocabList(U, 'خدمات و هزینه', [
  ['haircut', 'اصلاح مو', '💇'],
  ['dry-clean', 'خشک‌شویی کردن', '🧥'],
  ['manicure', 'مانیکور', '💅'],
  ['invoice', 'صورت‌حساب', '🧾'],
  ['estimate', 'برآورد هزینه', '🧮'],
  ['warranty', 'ضمانت‌نامه', '📜'],
  ['delivery', 'تحویل، تحویل کالا', '📦'],
  ['out of order', 'خراب، از کار افتاده', '🛑'],
  ['service charge', 'هزینه‌ی خدمات', '💸'],
  ['take back', 'پس بردن، پس گرفتن', '↩️'],
  ['carry out', 'انجام دادن', '🛠️'],
  ['workshop', 'تعمیرگاه، کارگاه', '🏭'],
]);

const all = [...repairList, ...serviceList];

export const repairs: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 8,
    title: 'Have it repaired',
    subtitle: 'تعمیر و خدمات: مجهول با فعل کمکی و have something done',
    emoji: '🛠️',
    goals: [
      'مجهول با فعل‌های کمکی (must be done، can be fixed) بسازم',
      'مجهول استمراری (is being repaired) را به کار ببرم',
      'با have / get something done بگویم کار را دیگری برایم انجام می‌دهد',
    ],
    grammar: [
      'passive with modals',
      'is / are being + past participle',
      'have / get something done',
    ],
    vocabFields: ['تعمیر و تجهیزات', 'خدمات و هزینه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'service-complaints', {
      a: { title: 'تعمیر و تجهیزات', description: 'نشتی، موتور و قطعه‌ی یدکی.', words: repairList },
      b: { title: 'خدمات و هزینه', description: 'صورت‌حساب، برآورد و ضمانت.', words: serviceList },
      listen: [
        'mend',
        'install',
        'plumber',
        'electrician',
        'invoice',
        'estimate',
        'warranty',
        'workshop',
      ],
      spell: [
        ['unscramble', 'electrician', 'برقکار', '⚡'],
        ['unscramble', 'warranty', 'ضمانت‌نامه', '📜'],
        ['type', 'tailor', 'خیاط', '✂️'],
        ['type', 'engine', 'موتور', '⚙️'],
        ['type', 'invoice', 'صورت‌حساب', '🧾'],
        ['type', 'scratch', 'خط و خش', '〰️'],
      ],
    }),

    activity(
      U,
      'sort-who-does',
      'sortit',
      meta(
        'خودم یا دیگری؟',
        'چه کسی کار را انجام می‌دهد؟',
        ['grammar', 'en-b12-have-something-done'],
        1,
        3,
      ),
      {
        instruction: 'خودش کار را می‌کند یا آن را به دیگری می‌سپارد؟',
        buckets: [
          { id: 'self', label: 'خودش انجام می‌دهد', emoji: '🙋' },
          { id: 'done', label: 'کسی برایش انجام می‌دهد', emoji: '🧑‍🔧' },
        ],
        items: cards('c', [
          ['I’m painting the fence myself.', 'self', 'نرده را خودم رنگ می‌کنم.'],
          ['I’m having the fence painted.', 'done', 'نرده را به نقاش می‌سپارم تا رنگ کند.'],
          ['She cut her hair herself.', 'self', 'او موهایش را خودش کوتاه کرد.'],
          [
            'She had her hair cut yesterday.',
            'done',
            'او دیروز موهایش را کوتاه کرد (پیش آرایشگر).',
          ],
          ['We repaired the roof ourselves.', 'self', 'ما بام را خودمان تعمیر کردیم.'],
          ['We’re getting the roof repaired.', 'done', 'داریم بام را تعمیر می‌دهیم.'],
          ['He cleans his suit at home.', 'self', 'او کتش را در خانه تمیز می‌کند.'],
          ['He has his suit dry-cleaned every month.', 'done', 'او هر ماه کتش را خشک‌شویی می‌دهد.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-passive-modal',
      'gapfill',
      meta(
        'مجهول با فعل کمکی',
        'مجهول درست را انتخاب کن.',
        ['grammar', 'en-b12-passive-modals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The screen must ___ before Friday.',
            'be repaired',
            [
              ['repair', 'مجهول بعد از must با be + اسم مفعول ساخته می‌شود: must be repaired.'],
              ['be repairing', 'بعد از be در مجهول اسم مفعول می‌آید، نه -ing: be repaired.'],
            ],
            'صفحه‌نمایش باید تا جمعه تعمیر شود.',
          ),
          g(
            'g2',
            'This machine can ___ only by an expert.',
            'be fixed',
            [
              ['fixed', 'بین can و اسم مفعول باید be بیاید: can be fixed.'],
              ['fix', 'مجهول با be + اسم مفعول ساخته می‌شود: can be fixed.'],
            ],
            'این دستگاه را فقط یک متخصص می‌تواند تعمیر کند.',
          ),
          g(
            'g3',
            'The invoice should ___ yesterday.',
            'have been sent',
            [
              [
                'be sent',
                'برای کاری که در گذشته باید انجام می‌شد should have been + اسم مفعول لازم است.',
              ],
              ['have sent', 'برای مجهول، بعد از have باید been بیاید: have been sent.'],
            ],
            'صورت‌حساب باید دیروز فرستاده می‌شد.',
          ),
          g(
            'g4',
            'The leak has to ___ immediately.',
            'be stopped',
            [
              ['stop', 'مجهول با be + اسم مفعول ساخته می‌شود: has to be stopped.'],
              ['stopping', 'بعد از has to فعل ساده می‌آید و برای مجهول be stopped.'],
            ],
            'نشتی باید فوراً بسته شود.',
          ),
          g(
            'g5',
            'Please be patient. Your car ___ at the moment.',
            'is being repaired',
            [
              ['is repaired', 'برای کاری که همین الان در جریان است is being + اسم مفعول می‌گوییم.'],
              ['is repairing', 'ماشین خودش تعمیر نمی‌کند، تعمیر می‌شود: is being repaired.'],
            ],
            'لطفاً صبور باشید. ماشین شما همین الان در حال تعمیر است.',
          ),
          g(
            'g6',
            'This jacket can’t ___ — it’s too badly damaged.',
            'be mended',
            [
              ['mend', 'مجهول با be + اسم مفعول ساخته می‌شود: can’t be mended.'],
              ['mended', 'بین can’t و اسم مفعول باید be بیاید: can’t be mended.'],
            ],
            'این کت قابل ترمیم نیست — خیلی آسیب دیده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-being',
      'conjugation',
      meta(
        'am / is / are being + اسم مفعول',
        'مجهول استمراری را برای هر ضمیر کامل کن.',
        ['grammar', 'en-b12-passive-modals'],
        3,
        4,
      ),
      {
        tables: [
          enForms(
            'serve',
            'be being served',
            'پذیرایی شدن (در حال انجام)',
            [
              'am being served',
              'are being served',
              'is being served',
              'are being served',
              'are being served',
              'are being served',
            ],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'help',
            'be being helped',
            'کمک شدن (در حال انجام)',
            [
              'am being helped',
              'are being helped',
              'is being helped',
              'are being helped',
              'are being helped',
              'are being helped',
            ],
            ['I', 'you', 'he/she/it'],
          ),
          enForms(
            'check',
            'be being checked',
            'بررسی شدن (در حال انجام)',
            [
              'am being checked',
              'are being checked',
              'is being checked',
              'are being checked',
              'are being checked',
              'are being checked',
            ],
            ['he/she/it', 'we', 'you (pl.)'],
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-have-done',
      'gapfill',
      meta(
        'have something done',
        'شکل درست را انتخاب کن.',
        ['grammar', 'en-b12-have-something-done'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I’m going to have my car ___ tomorrow.',
            'repaired',
            [
              ['repair', 'ساختار have + مفعول + اسم مفعول است: have my car repaired.'],
              ['repairing', 'بعد از have + مفعول، اسم مفعول می‌آید، نه -ing: repaired.'],
            ],
            'فردا ماشینم را تعمیر می‌دهم.',
          ),
          g(
            'g2',
            'She had her hair ___ yesterday.',
            'cut',
            [
              ['cutting', 'ساختار had + مفعول + اسم مفعول است: had her hair cut.'],
              ['to cut', 'بعد از had + مفعول، اسم مفعول (cut) می‌آید، نه to + فعل.'],
            ],
            'او دیروز موهایش را کوتاه کرد.',
          ),
          g(
            'g3',
            'We ___ the windows cleaned every month.',
            'have',
            [
              ['do', 'do the windows cleaned نادرست است؛ ساختار have + مفعول + اسم مفعول است.'],
              ['make', 'make برای این ساختار نمی‌آید؛ have the windows cleaned.'],
            ],
            'ما هر ماه پنجره‌ها را تمیز می‌دهیم.',
          ),
          g(
            'g4',
            'He ___ his teeth checked last week.',
            'had',
            [
              ['has', 'last week یعنی گذشته؛ شکل گذشته‌ی have می‌شود had.'],
              ['was', 'ساختار با have ساخته می‌شود، نه was: had his teeth checked.'],
            ],
            'او هفته‌ی پیش دندان‌هایش را معاینه کرد.',
          ),
          g(
            'g5',
            'I’d like to ___ this suit dry-cleaned, please.',
            'have',
            [
              ['make', 'make برای این ساختار نمی‌آید؛ have this suit dry-cleaned.'],
              ['be', 'be این ساختار را نمی‌سازد؛ برای سپردن کار به دیگری have لازم است.'],
            ],
            'می‌خواهم این کت را خشک‌شویی بدهم، لطفاً.',
          ),
          g(
            'g6',
            'She ___ her phone stolen on the bus.',
            'had',
            [
              [
                'was',
                'was با her phone stolen جمله‌ی درست نمی‌سازد؛ ساختار had + مفعول + اسم مفعول است.',
              ],
              ['did', 'did با اسم مفعول (stolen) این ساختار را نمی‌سازد؛ had her phone stolen.'],
            ],
            'گوشی‌اش در اتوبوس دزدیده شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های تعمیر',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-passive-modals'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'فردا ماشینم را تعمیر می‌دهم.', [
            'I’m',
            'having',
            'my',
            'car',
            'repaired',
            'tomorrow.',
          ]),
          sent('s2', 'او دیروز موهایش را کوتاه کرد.', [
            'She',
            'had',
            'her',
            'hair',
            'cut',
            'yesterday.',
          ]),
          sent('s3', 'نشتی باید فوراً بسته شود.', [
            'The',
            'leak',
            'must',
            'be',
            'stopped',
            'immediately.',
          ]),
          sent('s4', 'این دستگاه را فقط یک متخصص می‌تواند تعمیر کند.', [
            'This',
            'machine',
            'can',
            'only',
            'be',
            'fixed',
            'by',
            'an',
            'expert.',
          ]),
          sent('s5', 'صورت‌حساب باید دیروز فرستاده می‌شد.', [
            'The',
            'invoice',
            'should',
            'have',
            'been',
            'sent',
            'yesterday.',
          ]),
          sent('s6', 'ماشین من الان در حال تعمیر است.', [
            'My',
            'car',
            'is',
            'being',
            'repaired',
            'now.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مجهول و have', 'درست یا غلط؟', ['grammar', 'en-b12-passive-modals'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The window can fixed.» درست است.',
            false,
            'بین can و اسم مفعول باید be بیاید: can be fixed.',
          ),
          tf('b2', 'جمله‌ی «The room must be cleaned.» درست است.', true),
          tf('b3', 'جمله‌ی «I had my hair cut.» یعنی موهایم را پیش آرایشگر کوتاه کردم.', true),
          tf(
            'b4',
            'جمله‌ی «I must repair my car by a mechanic.» درست است.',
            false,
            'برای سپردن کار به دیگری: I must have my car repaired.',
          ),
          tf('b5', 'جمله‌ی «The road is being built.» یعنی همین الان در حال ساخت است.', true),
          tf('b6', 'جمله‌ی «He had his wallet stolen.» ممکن است تجربه‌ی بد را بیان کند.', true),
          tf('b7', '«Warranty» یعنی ضمانت‌نامه.', true),
          tf(
            'b8',
            '«Plumber» یعنی برقکار.',
            false,
            'plumber یعنی لوله‌کش؛ برقکار electrician است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'در تعمیرگاه',
        'مشکل ماشینت را توضیح بده.',
        ['communication', 'service-complaints'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'workshop',
            title: 'تعمیرگاه',
            emoji: '🔧',
            setting: 'ماشینت صدای عجیبی می‌دهد و پیش مکانیک رفته‌ای.',
            turns: [
              say(
                'Mechanic',
                'Good morning. What seems to be the problem?',
                'صبح بخیر. مشکل چیست؟',
              ),
              you(
                'My car makes a strange noise. I’d like to have it checked.',
                [
                  'My car makes a strange noise. I’d like to have it check.',
                  'ساختار have + مفعول + اسم مفعول است: have it checked.',
                ],
                [
                  'My car makes a strange noise. I’d like to make it checked.',
                  'make برای این ساختار نمی‌آید؛ have it checked.',
                ],
              ),
              say(
                'Mechanic',
                'Your brakes need to be replaced. It will cost two hundred euros.',
                'ترمزهایتان باید عوض شود. دویست یورو هزینه دارد.',
              ),
              you(
                'That’s expensive. Can the old ones be repaired instead?',
                [
                  'That’s expensive. Can the old ones repaired instead?',
                  'بین can و اسم مفعول باید be بیاید: can be repaired.',
                ],
                [
                  'That’s expensive. Can the old ones be repairing instead?',
                  'در مجهول بعد از be اسم مفعول می‌آید: be repaired.',
                ],
              ),
              say(
                'Mechanic',
                'I’m afraid not. But the work is covered by the warranty.',
                'متأسفم، نه. ولی هزینه‌ی کار زیر پوشش ضمانت‌نامه است.',
              ),
              you(
                'Good. Then please go ahead. I need my car repaired by Friday.',
                [
                  'Good. Then please go ahead. I need my car repair by Friday.',
                  'ساختار need + مفعول + اسم مفعول است: need my car repaired.',
                ],
                [
                  'Good. Then please go ahead. I need my car repairing by Friday.',
                  'بعد از مفعول اسم مفعول می‌آید، نه -ing: repaired.',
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
        'چالش: تعمیر و خدمات',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'service-complaints'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'estimate', 'برآورد هزینه', ['صورت‌حساب', 'ضمانت‌نامه', 'تحویل']),
          qs('c2', 'spare part', 'قطعه‌ی یدکی', ['موتور', 'نشتی', 'ترک']),
          q('c3', 'The report must ___ by tomorrow.', 'be finished', [
            'finish',
            'finished',
            'being finished',
          ]),
          q('c4', 'Your order ___ at the moment.', 'is being prepared', [
            'is prepared',
            'is preparing',
            'prepares',
          ]),
          q('c5', 'I’m going to have my house ___.', 'painted', ['paint', 'painting', 'to paint']),
          q('c6', 'Which sentence is correct?', 'The tickets should have been booked earlier.', [
            'The tickets should be booked earlier yesterday.',
            'The tickets should have booked earlier.',
            'The tickets should been booked earlier.',
          ]),
          q('c7', 'She ___ her photo taken at a studio.', 'had', ['made', 'was', 'did']),
          q(
            'c8',
            'Which sentence means someone else cleaned the carpets?',
            'We had the carpets cleaned.',
            [
              'We cleaned the carpets ourselves.',
              'We have cleaned the carpets.',
              'We were cleaning the carpets.',
            ],
          ),
        ],
      },
    ),
  ],
};
