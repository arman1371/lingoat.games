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

const U = 'en-b1-1-travel';

const airportList = vocabList(U, 'سفر و فرودگاه', [
  ['border', 'مرز', '🛂'],
  ['customs', 'گمرک', '🛃'],
  ['visa', 'ویزا', '📘'],
  ['luggage', 'بار و چمدان', '🧳'],
  ['boarding pass', 'کارت پرواز', '🎫'],
  ['security', 'بازرسی امنیتی', '🛡️'],
  ['departure', 'خروج و پرواز', '🛫'],
  ['arrival', 'ورود و رسیدن', '🛬'],
  ['gate', 'گیت پرواز', '🚪'],
  ['passenger', 'مسافر', '🧍'],
  ['check-in', 'پذیرش پرواز', '✅'],
  ['insurance', 'بیمه', '📑'],
]);

const guessList = vocabList(U, 'حدس و قاطعیت', [
  ['certain', 'مطمئن', '💯'],
  ['possible', 'ممکن', '🟡'],
  ['impossible', 'غیرممکن', '🚫'],
  ['obvious', 'آشکار', '👀'],
  ['clue', 'سرنخ', '🔎'],
  ['evidence', 'مدرک', '🧪'],
  ['suspect', 'مشکوک بودن به', '🕵️'],
  ['guess', 'حدس زدن', '🎲'],
  ['conclusion', 'نتیجه‌گیری', '🏁'],
  ['doubt', 'تردید', '❓'],
  ['permission', 'اجازه', '🙋'],
  ['ability', 'توانایی', '💪'],
]);

const all = [...airportList, ...guessList];

export const travel: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 7,
    title: 'Rules and guesses',
    subtitle: 'سفر، قانون و حدس زدن: had to، be allowed to، must be و can’t be',
    emoji: '🛂',
    goals: [
      'درباره‌ی اجبار، اجازه و توانایی (حال و گذشته) حرف بزنم',
      'با must be، might be و can’t be حدس بزنم',
      'در فرودگاه و مرز سؤال بپرسم',
    ],
    grammar: ['had to', 'be allowed to', 'be able to', 'needn’t', 'must / might / can’t be'],
    vocabFields: ['سفر و فرودگاه', 'حدس و قاطعیت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'travel-mobility', {
      a: { title: 'سفر و فرودگاه', description: 'مرز، ویزا و کارت پرواز.', words: airportList },
      b: { title: 'حدس و قاطعیت', description: 'سرنخ، مدرک و تردید.', words: guessList },
      listen: [
        'border',
        'customs',
        'visa',
        'luggage',
        'passenger',
        'clue',
        'evidence',
        'conclusion',
      ],
      spell: [
        ['unscramble', 'border', 'مرز', '🛂'],
        ['unscramble', 'customs', 'گمرک', '🛃'],
        ['type', 'visa', 'ویزا', '📘'],
        ['type', 'gate', 'گیت پرواز', '🚪'],
        ['type', 'clue', 'سرنخ', '🔎'],
        ['type', 'doubt', 'تردید', '❓'],
      ],
    }),

    activity(
      U,
      'sort-modal',
      'sortit',
      meta(
        'اجبار، اجازه یا توانایی؟',
        'جمله را دسته‌بندی کن.',
        ['grammar', 'en-b11-obligation'],
        1,
        3,
      ),
      {
        instruction: 'این جمله اجبار می‌گوید، اجازه یا توانایی؟',
        buckets: [
          { id: 'must', label: 'اجبار', emoji: '❗' },
          { id: 'allowed', label: 'اجازه', emoji: '🙋' },
          { id: 'able', label: 'توانایی', emoji: '💪' },
        ],
        items: cards('c', [
          ['You have to show your passport.', 'must', 'باید پاسپورتت را نشان بدهی.'],
          ['We needed to get a visa.', 'must', 'لازم بود ویزا بگیریم.'],
          ['You are allowed to take one bag.', 'allowed', 'اجازه داری یک کیف ببری.'],
          ['Passengers aren’t allowed to smoke.', 'allowed', 'مسافرها اجازه‌ی سیگار کشیدن ندارند.'],
          ['She was able to fix the problem.', 'able', 'او توانست مشکل را حل کند.'],
          ['I can’t swim.', 'able', 'شنا بلد نیستم.'],
          ['You had to check in online.', 'must', 'مجبور بودی آنلاین پذیرش کنی.'],
          ['Can I take photos here?', 'allowed', 'می‌توانم اینجا عکس بگیرم؟'],
        ]),
      },
    ),

    activity(
      U,
      'gap-obligation',
      'gapfill',
      meta(
        'had to، allowed to، able to',
        'شکل درست را انتخاب کن.',
        ['grammar', 'en-b11-obligation'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Yesterday I ___ get up at five to catch the flight.',
            'had to',
            [
              ['must', 'must شکل گذشته ندارد؛ برای گذشته had to می‌گوییم.'],
              ['have to', 'yesterday گذشته است؛ had to لازم است.'],
            ],
            'دیروز مجبور شدم ساعت پنج بیدار شوم تا به پرواز برسم.',
          ),
          g(
            'g2',
            'Passengers aren’t ___ to take liquids through security.',
            'allowed',
            [
              ['able', 'able یعنی توانایی، نه اجازه.'],
              ['must', 'بعد از must حرف to نمی‌آید و معنی هم اجازه نیست.'],
            ],
            'مسافرها اجازه ندارند مایعات را از بازرسی رد کنند.',
          ),
          g(
            'g3',
            'I wasn’t ___ to open the suitcase. The lock was broken.',
            'able',
            [
              ['allowed', 'allowed یعنی اجازه نداشتم؛ ولی علت قفل خراب است، پس نتوانستم.'],
              ['must', 'must بعد از wasn’t نمی‌آید.'],
            ],
            'نتوانستم چمدان را باز کنم. قفلش خراب بود.',
          ),
          g(
            'g4',
            'You ___ pay for the ticket. It’s free.',
            'needn’t',
            [
              ['mustn’t', 'mustn’t یعنی ممنوع است؛ «لازم نیست» با needn’t می‌شود.'],
              ['can’t', 'can’t یعنی نمی‌توانی؛ در این جمله معنی نمی‌دهد.'],
            ],
            'لازم نیست برای بلیت پول بدهی. رایگان است.',
          ),
          g(
            'g5',
            '___ we allowed to bring food on the plane?',
            'Are',
            [
              ['Do', 'سؤال با be allowed to ساخته می‌شود: Are we allowed …?'],
              ['Can', 'بعد از Can فعل ساده می‌آید و allowed نمی‌آید.'],
            ],
            'اجازه داریم غذا با خودمان توی هواپیما ببریم؟',
          ),
          g(
            'g6',
            'She ___ speak three languages when she was ten.',
            'could',
            [
              ['can', 'when she was ten گذشته است؛ could.'],
              ['must', 'must توانایی نمی‌رساند.'],
            ],
            'وقتی ده ساله بود، سه زبان بلد بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-deduction',
      'gapfill',
      meta(
        'must be، might be، can’t be',
        'حدس درست را انتخاب کن.',
        ['grammar', 'en-b11-deduction'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'He has been travelling for 20 hours. He ___ be very tired.',
            'must',
            [
              ['can’t', 'can’t یعنی مطمئنم نیست؛ اینجا تقریباً مطمئنیم که خسته است.'],
              ['mustn’t', 'mustn’t برای حدس به کار نمی‌رود.'],
            ],
            'او بیست ساعت است که در سفر است. حتماً خیلی خسته است.',
          ),
          g(
            'g2',
            'That ___ be Anna. She is in Italy this week.',
            'can’t',
            [
              ['must', 'must یعنی مطمئنم هست؛ ولی آنا ایتالیاست، پس نمی‌تواند او باشد.'],
              ['mustn’t', 'mustn’t برای حدس به کار نمی‌رود؛ can’t بگو.'],
            ],
            'این نمی‌تواند آنا باشد. این هفته در ایتالیاست.',
          ),
          g(
            'g3',
            'I’m not sure where Tom is. He ___ be at the gym.',
            'might',
            [
              ['must', 'must یعنی مطمئنم؛ اما تو مطمئن نیستی.'],
              ['can’t', 'can’t یعنی مطمئنم نیست؛ ولی تو فقط یک احتمال می‌گویی.'],
            ],
            'مطمئن نیستم تام کجاست. شاید در باشگاه باشد.',
          ),
          g(
            'g4',
            'The car is gone and the door is locked. They ___ be at home.',
            'can’t',
            [
              ['must', 'نشانه‌ها می‌گویند خانه نیستند؛ must یعنی حتماً هستند.'],
              ['mustn’t', 'mustn’t برای حدس به کار نمی‌رود.'],
            ],
            'ماشین نیست و در قفل است. نمی‌توانند خانه باشند.',
          ),
          g(
            'g5',
            'Listen! Somebody ___ playing the piano.',
            'must be',
            [
              ['must', 'برای کار در جریان must be + -ing می‌گوییم.'],
              ['must is', 'بعد از must شکل ساده‌ی be می‌آید: must be.'],
              ['must been', 'بعد از must شکل ساده‌ی be می‌آید: must be.'],
            ],
            'گوش کن! حتماً یک نفر دارد پیانو می‌زند.',
          ),
          g(
            'g6',
            'She has lived here for years, so she ___ know the area very well.',
            'must',
            [
              ['can’t', 'سال‌ها زندگی کرده؛ can’t یعنی بعید است بداند.'],
              ['mustn’t', 'mustn’t برای حدس به کار نمی‌رود.'],
            ],
            'سال‌هاست اینجا زندگی می‌کند، پس حتماً منطقه را خوب می‌شناسد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های سفر', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b11-obligation'], 2, 4),
      {
        items: [
          sent(
            's1',
            'دیروز مجبور شدم زود بیدار شوم.',
            ['I', 'had', 'to', 'get', 'up', 'early', 'yesterday.'],
            { extra: ['must'] },
          ),
          sent('s2', 'اجازه ندارید اینجا عکس بگیرید.', [
            'You',
            'aren’t',
            'allowed',
            'to',
            'take',
            'photos',
            'here.',
          ]),
          sent('s3', 'او نتوانست ویزا را بگیرد.', [
            'She',
            'wasn’t',
            'able',
            'to',
            'get',
            'the',
            'visa.',
          ]),
          sent('s4', 'لازم نیست کارت پروازت را چاپ کنی.', [
            'You',
            'don’t',
            'have',
            'to',
            'print',
            'your',
            'boarding',
            'pass.',
          ]),
          sent('s5', 'او حتماً خیلی خسته است.', ['He', 'must', 'be', 'very', 'tired.']),
          sent('s6', 'این نمی‌تواند درست باشد!', ['That', 'can’t', 'be', 'true!']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز اجبار و حدس', 'درست یا غلط؟', ['grammar', 'en-b11-obligation'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «Yesterday I must work late.» درست است.',
            false,
            'برای گذشته had to می‌گوییم: I had to work late.',
          ),
          tf('b2', 'جمله‌ی «You mustn’t smoke here.» یعنی سیگار کشیدن اینجا ممنوع است.', true),
          tf('b3', 'جمله‌ی «She might be at home.» یعنی شاید در خانه باشد.', true),
          tf(
            'b4',
            'جمله‌ی «He can’t be at work. I saw him at the cinema.» یعنی مطمئنم سرِ کار نیست.',
            true,
          ),
          tf('b5', 'جمله‌ی «Are you allowed to park here?» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «He must be happy.» یعنی هیچ‌چیز نمی‌دانیم.',
            false,
            'must be یعنی تقریباً مطمئنیم که خوشحال است.',
          ),
          tf('b7', '«Customs» یعنی گمرک.', true),
          tf('b8', '«Gate» یعنی مسافر.', false, 'gate یعنی گیت پرواز؛ مسافر passenger است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'در فرودگاه',
        'در بازرسی فرودگاه سؤال بپرس.',
        ['communication', 'travel-mobility'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'airport',
            title: 'بازرسی فرودگاه',
            emoji: '🛂',
            setting: 'جلوی مأمور فرودگاه ایستاده‌ای.',
            turns: [
              say(
                'Officer',
                'Good morning. May I see your passport and boarding pass?',
                'صبح بخیر. می‌توانم پاسپورت و کارت پرواز را ببینم؟',
              ),
              you(
                'Here you are. Do I have to show my visa too?',
                ['Here you are. Must I to show my visa too?', 'بعد از must حرف to نمی‌آید.'],
                [
                  'Here you are. Do I must show my visa too?',
                  'سؤال با must را با do نمی‌سازیم؛ Do I have to …?',
                ],
              ),
              say(
                'Officer',
                'No, you don’t have to. But you aren’t allowed to take liquids through security.',
                'نه، لازم نیست. ولی اجازه ندارید مایعات را از بازرسی رد کنید.',
              ),
              you(
                'Oh, I didn’t know that. Am I allowed to take a small water bottle?',
                [
                  'Oh, I didn’t know that. Do I allowed to take a small water bottle?',
                  'برای be allowed to سؤال را با Am / Are / Is می‌سازیم.',
                ],
                [
                  'Oh, I didn’t know that. Am I allow to take a small water bottle?',
                  'بعد از Am I اسم مفعول allowed می‌آید.',
                ],
              ),
              say('Officer', 'Sorry, it must be empty.', 'متأسفم، باید خالی باشد.'),
              you(
                'Okay. Last time I had to throw it away.',
                [
                  'Okay. Last time I must throw it away.',
                  'Last time گذشته است؛ must شکل گذشته ندارد، had to.',
                ],
                [
                  'Okay. Last time I had throw it away.',
                  'بعد از had to فعل ساده می‌آید و to نباید حذف شود.',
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
        'چالش: قانون و حدس',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'travel-mobility'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'luggage', 'بار و چمدان', ['مسافر', 'مرز', 'بیمه']),
          qs('c2', 'evidence', 'مدرک', ['سرنخ', 'تردید', 'اجازه']),
          q('c3', 'When I was a child, I ___ stay up after nine.', 'wasn’t allowed to', [
            'mustn’t',
            'am not allowed to',
            'can’t',
          ]),
          q('c4', 'We ___ queue for an hour at customs.', 'had to', ['must', 'have to', 'had']),
          q('c5', 'Which sentence means “لازم نیست”?', 'You don’t have to come.', [
            'You mustn’t come.',
            'You can’t come.',
            'You must come.',
          ]),
          q('c6', 'The lights are off. They ___ be at home.', 'can’t', ['must', 'mustn’t', 'will']),
          q('c7', 'I’m not sure. It ___ be the right answer.', 'might', [
            'must',
            'can’t',
            'shouldn’t',
          ]),
          q('c8', 'Which question is correct?', 'Are we allowed to take photos?', [
            'Do we allowed to take photos?',
            'Are we allow to take photos?',
            'Must we to take photos?',
          ]),
        ],
      },
    ),
  ],
};
