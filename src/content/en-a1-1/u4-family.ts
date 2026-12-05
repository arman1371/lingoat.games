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

const U = 'en-a1-1-family';

const close = vocabList(U, 'خانواده‌ی نزدیک', [
  ['family', 'خانواده', '👨‍👩‍👧‍👦'],
  ['mother', 'مادر', '👩'],
  ['father', 'پدر', '👨'],
  ['parents', 'والدین', '👫'],
  ['brother', 'برادر', '👦'],
  ['sister', 'خواهر', '👧'],
  ['son', 'پسر (فرزند)', '🧒'],
  ['daughter', 'دختر (فرزند)', '👧'],
  ['husband', 'شوهر', '🤵'],
  ['wife', 'همسر (زن)', '👰'],
  ['baby', 'نوزاد', '👶'],
  ['child', 'کودک', '🧒'],
]);

const wide = vocabList(U, 'خانواده‌ی بزرگ و دوستان', [
  ['grandmother', 'مادربزرگ', '👵'],
  ['grandfather', 'پدربزرگ', '👴'],
  ['uncle', 'عمو / دایی', '🧔'],
  ['aunt', 'عمه / خاله', '👩‍🦰'],
  ['cousin', 'پسرعمو / دخترعمو', '🧑‍🤝‍🧑'],
  ['friend', 'دوست', '🤗'],
  ['neighbour', 'همسایه', '🏘️'],
  ['old', 'پیر / مسن', '🧓'],
  ['young', 'جوان', '🧑'],
  ['big', 'بزرگ', '🐘'],
  ['small', 'کوچک', '🐭'],
  ['happy', 'خوشحال', '😄'],
]);

const all = [...close, ...wide];

export const family: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 4,
    title: 'My family',
    subtitle: 'اعضای خانواده، صفت‌های ملکی و have / has',
    emoji: '👨‍👩‍👧‍👦',
    goals: [
      'خانواده‌ام را معرفی کنم',
      'از my, your, his, her استفاده کنم',
      'با have / has بگویم چه کسی را دارم',
    ],
    grammar: ['my, your, his, her', '’s برای مالکیت', 'have / has'],
    vocabFields: ['خانواده‌ی نزدیک', 'خانواده‌ی بزرگ و دوستان'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'family', {
      a: { title: 'خانواده‌ی نزدیک', description: 'مادر، پدر، برادر، خواهر و ...', words: close },
      b: { title: 'خانواده‌ی بزرگ', description: 'مادربزرگ، عمو، دوست و صفت‌ها.', words: wide },
      listen: ['mother', 'father', 'brother', 'sister', 'uncle', 'cousin', 'baby', 'friend'],
      spell: [
        ['unscramble', 'mother', 'مادر', '👩'],
        ['unscramble', 'sister', 'خواهر', '👧'],
        ['type', 'father', 'پدر', '👨'],
        ['type', 'brother', 'برادر', '👦'],
        ['type', 'family', 'خانواده', '👨‍👩‍👧‍👦'],
        ['type', 'friend', 'دوست', '🤗'],
      ],
    }),

    activity(
      U,
      'sort-his-her',
      'sortit',
      meta('his یا her؟', 'به جنسیت صاحب‌شان نگاه کن.', ['grammar', 'en-possessives'], 2, 3),
      {
        instruction: 'این شخص مرد است (his) یا زن (her)؟',
        buckets: [
          { id: 'his', label: 'his (مال او – مرد)', emoji: '👨' },
          { id: 'her', label: 'her (مال او – زن)', emoji: '👩' },
        ],
        items: cards('c', [
          ['Ali', 'his', 'علی (مرد)'],
          ['Sara', 'her', 'سارا (زن)'],
          ['Reza', 'his', 'رضا (مرد)'],
          ['Mina', 'her', 'مینا (زن)'],
          ['my father', 'his', 'پدرم (مرد)'],
          ['my mother', 'her', 'مادرم (زن)'],
          ['my brother', 'his', 'برادرم (مرد)'],
          ['my sister', 'her', 'خواهرم (زن)'],
        ]),
      },
    ),

    activity(
      U,
      'gap-possessives',
      'gapfill',
      meta(
        'my، your، his یا her؟',
        'صفت ملکی درست را انتخاب کن.',
        ['grammar', 'en-possessives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'This is ___ mother. (I)',
            'my',
            [
              ['your', 'your مال «تو» است، اما اینجا گوینده I است.'],
              ['her', 'her مال یک زن است، اما اینجا گوینده I است.'],
            ],
            'این مادر من است.',
          ),
          g(
            'g2',
            'Is this ___ brother? (you)',
            'your',
            [
              ['my', 'گوینده از «تو» می‌پرسد، پس your.'],
              ['his', 'his مال یک مرد است.'],
            ],
            'این برادر توست؟',
          ),
          g(
            'g3',
            'Ali is a teacher. ___ wife is a doctor.',
            'His',
            [
              ['Her', 'Ali مرد است، پس his.'],
              ['Their', 'Ali یک نفر است.'],
            ],
            'علی معلم است. همسرش پزشک است.',
          ),
          g(
            'g4',
            'Sara is a student. ___ father is an engineer.',
            'Her',
            [
              ['His', 'Sara زن است، پس her.'],
              ['Our', 'Sara دیگران را شامل نمی‌شود.'],
            ],
            'سارا دانشجو است. پدرش مهندس است.',
          ),
          g(
            'g5',
            'We live with ___ grandparents. (we)',
            'our',
            [
              ['their', 'ما هستیم، پس our.'],
              ['my', 'گوینده «ما» است.'],
            ],
            'ما با پدربزرگ و مادربزرگمان زندگی می‌کنیم.',
          ),
          g(
            'g6',
            'This is ___ book. (Ali)',
            'Ali’s',
            [
              ['Alis', 'برای مالکیت ’s لازم است.'],
              ['Ali', 'برای مالکیت باید ’s اضافه کنی.'],
            ],
            'این کتابِ علی است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-have',
      'conjugation',
      meta('have و has', 'شکل درست have را بنویس.', ['grammar', 'en-present-simple'], 2, 4),
      {
        tables: [
          enForms(
            'have',
            'have',
            'داشتن',
            ['have', 'have', 'has', 'have', 'have', 'have'],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'have-neg',
            'have (not)',
            'نداشتن',
            ['don’t have', 'don’t have', 'doesn’t have', 'don’t have', 'don’t have', 'don’t have'],
            ['I', 'he/she/it', 'we'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('خانواده‌ام', 'جمله‌های خانواده را بساز.', ['grammar', 'en-possessives'], 2, 4),
      {
        items: [
          sent('s1', 'این مادر من است.', ['This', 'is', 'my', 'mother.']),
          sent('s2', 'من دو برادر دارم.', ['I', 'have', 'two', 'brothers.']),
          sent('s3', 'او یک خواهر دارد.', ['She', 'has', 'a', 'sister.'], { extra: ['have'] }),
          sent('s4', 'پدر سارا معلم است.', ['Sara’s', 'father', 'is', 'a', 'teacher.']),
          sent('s5', 'خانواده‌ی من بزرگ است.', ['My', 'family', 'is', 'big.'], {
            extra: ['small'],
          }),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز خانواده', 'درست یا غلط؟', ['grammar', 'en-possessives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', '«Mother» یعنی مادر.', true),
          tf('b2', '«Brother» یعنی خواهر.', false, 'brother برادر است و sister خواهر.'),
          tf('b3', 'جمله‌ی «He has a sister.» درست است.', true),
          tf('b4', 'جمله‌ی «He have a sister.» درست است.', false, 'با he فعل has می‌آید.'),
          tf('b5', 'جمله‌ی «This is her father.» درباره‌ی پدرِ یک زن است.', true),
          tf(
            'b6',
            'جمله‌ی «Sara is his sister.» درباره‌ی خواهرِ یک زن است.',
            false,
            'his مال یک مرد است؛ her مال یک زن.',
          ),
          tf('b7', '«Grandfather» یعنی پدربزرگ.', true),
          tf(
            'b8',
            'جمله‌ی «We are our friends.» همیشه درست است.',
            false,
            'our یعنی «مال ما»؛ اینجا معنی ندارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('درباره‌ی خانواده', 'درباره‌ی خانواده‌ات حرف بزن.', ['communication', 'family'], 2, 4),
      {
        scenes: [
          {
            id: 'photo',
            title: 'عکس خانوادگی',
            emoji: '🖼️',
            setting: 'یک دوست به عکس خانواده‌ی تو نگاه می‌کند.',
            turns: [
              say('Tom', 'Who is this?', 'این کیست؟'),
              you(
                'This is my sister, Mina.',
                ['This are my sister.', 'با this فعل is می‌آید.'],
                ['My name is Mina.', 'سؤال درباره‌ی شخص عکس بود.'],
              ),
              say('Tom', 'Is she older than you?', 'او از تو بزرگ‌تر است؟'),
              you('No, she is younger.', ['No, he is younger.', 'Mina زن است، پس she.']),
              say('Tom', 'Do you have brothers?', 'برادر داری؟'),
              you('Yes, I have two brothers.', [
                'Yes, I has two brothers.',
                'با I فعل have می‌آید.',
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
      meta('چالش: خانواده', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'family'], 3, 3),
      {
        questions: [
          qs('c1', 'grandmother', 'مادربزرگ', ['مادر', 'عمه / خاله', 'همسایه']),
          q(
            'c2',
            'Sara has a brother. ___ name is Ali.',
            'His',
            ['Her', 'My', 'Their'],
            'اسمِ برادر: his name.',
          ),
          q('c3', 'My mother ___ two sisters.', 'has', ['have', 'am', 'are']),
          q('c4', 'This is Ali’s book.', 'کتابِ علی', [
            'علی کتاب است',
            'علی و کتاب',
            'کتاب‌های علی',
          ]),
          q('c5', 'My uncle and aunt are ___ parents’ friends.', 'my', ['me', 'I', 'mine']),
          q('c6', 'We love ___ family.', 'our', ['we', 'us', 'ours']),
        ],
      },
    ),
  ],
};
