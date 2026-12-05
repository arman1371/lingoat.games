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
} from './helpers';

const U = 'en-a1-1-introduce';

const me = vocabList(U, 'معرفی خود', [
  ['name', 'نام', '🏷️'],
  ['My name is …', 'اسم من … است', '🙋'],
  ['What’s your name?', 'اسمت چیست؟', '❓'],
  ['I’m from …', 'من اهل … هستم', '🏠'],
  ['Where are you from?', 'اهل کجایی؟', '🌍'],
  ['job', 'شغل', '💼'],
  ['student', 'دانشجو', '🎓'],
  ['teacher', 'معلم', '🧑‍🏫'],
  ['doctor', 'پزشک', '🧑‍⚕️'],
  ['engineer', 'مهندس', '👷'],
  ['nurse', 'پرستار', '🩺'],
  ['driver', 'راننده', '🚗'],
  ['cook', 'آشپز', '🧑‍🍳'],
]);

const world = vocabList(U, 'کشورها و زبان‌ها', [
  ['Iran', 'ایران', '🇮🇷'],
  ['Germany', 'آلمان', '🇩🇪'],
  ['France', 'فرانسه', '🇫🇷'],
  ['England', 'انگلستان', '🇬🇧'],
  ['Turkey', 'ترکیه', '🇹🇷'],
  ['Italy', 'ایتالیا', '🇮🇹'],
  ['Iranian', 'ایرانی', '🧑'],
  ['German', 'آلمانی', '🥨'],
  ['French', 'فرانسوی', '🥖'],
  ['Persian', 'فارسی (زبان)', '📖'],
  ['English', 'انگلیسی (زبان)', '🗣️'],
  ['language', 'زبان', '💬'],
  ['country', 'کشور', '🗺️'],
]);

const all = [...me, ...world];

export const introduce: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 2,
    title: 'Who are you?',
    subtitle: 'معرفی خود، شغل، کشور و زبان',
    emoji: '🪪',
    goals: [
      'اسم و کشور خودم را بگویم',
      'شغل خودم را با a / an بگویم',
      'ضمیرهای I, you, he, she را درست به کار ببرم',
    ],
    grammar: ['ضمیرهای فاعلی', 'a / an', 'فعل be'],
    vocabFields: ['معرفی خود', 'کشورها و زبان‌ها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'introductions', {
      a: { title: 'کارت‌های معرفی', description: 'اسم، شغل و جمله‌های معرفی.', words: me },
      b: { title: 'کشورها و زبان‌ها', description: 'کشور، ملیت و زبان.', words: world },
      listen: ['name', 'student', 'doctor', 'Iran', 'German', 'English', 'engineer', 'nurse'],
      spell: [
        ['unscramble', 'name', 'نام', '🏷️'],
        ['unscramble', 'nurse', 'پرستار', '🩺'],
        ['type', 'teacher', 'معلم', '🧑‍🏫'],
        ['type', 'Iran', 'ایران', '🇮🇷'],
        ['type', 'driver', 'راننده', '🚗'],
        ['type', 'doctor', 'پزشک', '🧑‍⚕️'],
      ],
    }),

    activity(
      U,
      'sort-a-an',
      'sortit',
      meta('a یا an؟', 'پیش از این شغل‌ها a می‌گذاری یا an؟', ['grammar', 'en-articles'], 2, 3),
      {
        instruction: 'به صدای اول کلمه گوش کن: صامت → a، مصوت → an.',
        buckets: [
          { id: 'a', label: 'a', emoji: '🅰️' },
          { id: 'an', label: 'an', emoji: '🔤' },
        ],
        items: cards('c', [
          ['teacher', 'a', 'معلم'],
          ['doctor', 'a', 'پزشک'],
          ['student', 'a', 'دانشجو'],
          ['driver', 'a', 'راننده'],
          ['engineer', 'an', 'مهندس'],
          ['actor', 'an', 'بازیگر'],
          ['artist', 'an', 'هنرمند'],
          ['English teacher', 'an', 'معلم انگلیسی'],
        ]),
      },
    ),

    activity(
      U,
      'gap-pronouns',
      'gapfill',
      meta('کدام ضمیر؟', 'ضمیر درست را برای جای خالی انتخاب کن.', ['grammar', 'en-pronouns'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ am a student.',
            'I',
            [
              ['He', 'با am فقط I می‌آید.'],
              ['She', 'با am فقط I می‌آید.'],
            ],
            'من دانشجو هستم.',
          ),
          g(
            'g2',
            'Sara is my sister. ___ is a nurse.',
            'She',
            [
              ['He', 'Sara زن است، پس she.'],
              ['It', 'it برای آدم‌ها نیست.'],
            ],
            'سارا خواهر من است. او پرستار است.',
          ),
          g(
            'g3',
            'Ali is my brother. ___ is an engineer.',
            'He',
            [
              ['She', 'Ali مرد است، پس he.'],
              ['They', 'Ali یک نفر است، پس he.'],
            ],
            'علی برادر من است. او مهندس است.',
          ),
          g(
            'g4',
            'My parents are from Iran. ___ are teachers.',
            'They',
            [
              ['We', 'ما نیستیم؛ والدین من هستند.'],
              ['She', 'parents جمع است، پس they.'],
            ],
            'والدین من اهل ایران هستند. آن‌ها معلم‌اند.',
          ),
          g(
            'g5',
            'Tom and I are students. ___ are in Berlin.',
            'We',
            [
              ['They', 'من هم جزو گروه هستم، پس we.'],
              ['You', 'you یعنی «شما / تو» و من را شامل نمی‌شود.'],
            ],
            'تام و من دانشجو هستیم. ما در برلین هستیم.',
          ),
          g(
            'g6',
            'This is a book. ___ is new.',
            'It',
            [
              ['He', 'کتاب چیز است، پس it.'],
              ['She', 'کتاب چیز است، پس it.'],
            ],
            'این یک کتاب است. جدید است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-be',
      'conjugation',
      meta('فعل be', 'شکل درست am / is / are را بنویس.', ['grammar', 'en-be'], 2, 4),
      {
        tables: [
          enForms(
            'be',
            'be',
            'بودن',
            ['am', 'are', 'is', 'are', 'are', 'are'],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'be2',
            'be (not)',
            'نبودن',
            ['am not', 'aren’t', 'isn’t', 'aren’t', 'aren’t', 'aren’t'],
            ['I', 'you', 'he/she/it'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'سؤال و جواب',
        'جمله‌های معرفی را به ترتیب درست بچین.',
        ['grammar', 'en-questions'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'اسمت چیست؟', ['What’s', 'your', 'name?']),
          sent('s2', 'اسم من سارا است.', ['My', 'name', 'is', 'Sara.']),
          sent('s3', 'اهل کجایی؟', ['Where', 'are', 'you', 'from?']),
          sent('s4', 'من اهل ایران هستم.', ['I’m', 'from', 'Iran.'], { extra: ['am'] }),
          sent('s5', 'من یک معلم هستم.', ['I', 'am', 'a', 'teacher.']),
          sent('s6', 'آیا تو دانشجو هستی؟', ['Are', 'you', 'a', 'student?']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز معرفی', 'درست یا غلط؟ با ساعت مسابقه بده.', ['grammar', 'en-articles'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I am a doctor.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «I am doctor.» درست است.',
            false,
            'پیش از شغل باید a / an بگذاری: I am a doctor.',
          ),
          tf('b3', 'جمله‌ی «She is an engineer.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «He is a engineer.» درست است.',
            false,
            'engineer با صدای مصوت شروع می‌شود، پس an.',
          ),
          tf('b5', 'جمله‌ی «We are from Iran.» درست است.', true),
          tf('b6', 'جمله‌ی «They is teachers.» درست است.', false, 'با they فعل are می‌آید.'),
          tf('b7', '«Germany» یعنی آلمان.', true),
          tf(
            'b8',
            'جمله‌ی «Am a student.» درست است.',
            false,
            'ضمیر I را نمی‌توان انداخت: I am a student.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'خودت را معرفی کن',
        'دو گفت‌وگو: در کلاس و در کافه.',
        ['communication', 'introductions'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'class',
            title: 'اولین روز کلاس',
            emoji: '🏫',
            setting: 'در کلاس انگلیسی با یک همکلاسی آشنا می‌شوی.',
            turns: [
              say('Anna', 'Hi! What’s your name?', 'سلام! اسمت چیست؟'),
              you(
                'My name is Reza.',
                ['I’m fine, thanks.', 'این جواب «How are you?» است، نه اسم.'],
                ['Goodbye, Reza.', 'تازه آشنا شده‌اید؛ خداحافظی لازم نیست.'],
              ),
              say(
                'Anna',
                'Nice to meet you, Reza. Where are you from?',
                'از آشنایی خوشحالم، رضا. اهل کجایی؟',
              ),
              you(
                'I’m from Iran. And you?',
                ['I am Iranian from.', 'ترتیب جمله درست نیست: I’m from Iran.'],
                ['Yes, please.', 'سؤال بله/نه نبود.'],
              ),
              say('Anna', 'I’m from Germany. I’m a teacher.', 'من اهل آلمان هستم. معلم هستم.'),
              you('Nice to meet you, Anna!', ['See you later, Anna!', 'تازه رسیده‌اید.']),
            ],
          },
          {
            id: 'job',
            title: 'شغل شما چیست؟',
            emoji: '💼',
            setting: 'یک مهمان در مهمانی از شغلت می‌پرسد.',
            turns: [
              say('Tom', 'What’s your job?', 'شغلت چیست؟'),
              you(
                'I’m a nurse.',
                ['I’m nurse.', 'پیش از شغل باید a / an بگذاری.'],
                ['I’m fine.', 'سؤال درباره‌ی شغل بود.'],
              ),
              say('Tom', 'Great! Are you from here?', 'عالی! اهل اینجا هستی؟'),
              you('No, I’m from Iran.', ['No, I are from Iran.', 'با I فعل am می‌آید.']),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: معرفی', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'introductions'], 3, 3),
      {
        questions: [
          qs('c1', 'Where are you from?', 'I’m from Iran.', [
            'My name is Iran.',
            'I’m fine.',
            'Yes, please.',
          ]),
          q(
            'c2',
            'Which sentence is correct?',
            'She is a doctor.',
            ['She is doctor.', 'Is a doctor.', 'She are a doctor.'],
            'ضمیر، فعل be و a / an: She is a doctor.',
          ),
          q('c3', 'She’s from Germany. Her language is …', 'German', [
            'Persian',
            'French',
            'Turkish',
          ]),
          q('c4', 'Which is correct?', 'He is an engineer.', [
            'He is a engineer.',
            'He are an engineer.',
            'He an engineer.',
          ]),
          q('c5', 'My parents … from Iran.', 'are', ['is', 'am', 'be']),
          q('c6', 'What do you say to someone you meet?', 'Nice to meet you.', [
            'See you tomorrow.',
            'Good night.',
            'You’re welcome.',
          ]),
        ],
      },
    ),
  ],
};
