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

const U = 'en-a1-2-health';

const body = vocabList(U, 'بدن', [
  ['head', 'سر', '🗣️'],
  ['eye', 'چشم', '👁️'],
  ['ear', 'گوش', '👂'],
  ['nose', 'بینی', '👃'],
  ['mouth', 'دهان', '👄'],
  ['tooth', 'دندان', '🦷'],
  ['arm', 'بازو', '💪'],
  ['hand', 'دست', '✋'],
  ['leg', 'پا', '🦵'],
  ['foot', 'کف پا', '🦶'],
  ['back', 'پشت / کمر', '🔙'],
  ['stomach', 'شکم', '🫃'],
]);

const ill = vocabList(U, 'بیماری و دکتر', [
  ['headache', 'سردرد', '🤕'],
  ['toothache', 'دندان‌درد', '😬'],
  ['stomach ache', 'دل‌درد', '🤢'],
  ['cold', 'سرماخوردگی', '🤧'],
  ['fever', 'تب', '🌡️'],
  ['cough', 'سرفه', '😷'],
  ['ill', 'بیمار', '🤒'],
  ['doctor', 'دکتر', '👩‍⚕️'],
  ['medicine', 'دارو', '💊'],
  ['pharmacy', 'داروخانه', '🏥'],
  ['rest', 'استراحت', '🛌'],
  ['better', 'بهتر', '😊'],
]);

const all = [...body, ...ill];

export const health: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 5,
    title: 'Body & health',
    subtitle: 'بدن، بیماری، have got و ضمیرهای مفعولی',
    emoji: '🩺',
    goals: [
      'اعضای بدن را نام ببرم',
      'به دکتر بگویم چه دردی دارم',
      'با me، him و her درست جمله بسازم',
    ],
    grammar: ['have got / has got', 'me, you, him, her …'],
    vocabFields: ['بدن', 'بیماری و دکتر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'health-body', {
      a: { title: 'بدن', description: 'اعضای بدن.', words: body },
      b: { title: 'بیماری', description: 'دردها و دکتر.', words: ill },
      listen: ['head', 'nose', 'hand', 'leg', 'fever', 'cough', 'doctor', 'medicine'],
      spell: [
        ['unscramble', 'doctor', 'دکتر', '👩‍⚕️'],
        ['unscramble', 'mouth', 'دهان', '👄'],
        ['type', 'nose', 'بینی', '👃'],
        ['type', 'hand', 'دست', '✋'],
        ['type', 'fever', 'تب', '🌡️'],
        ['type', 'cough', 'سرفه', '😷'],
      ],
    }),

    activity(
      U,
      'sort-pain',
      'sortit',
      meta('کدام عضو؟', 'درد را به محلش ببر.', ['vocabulary', 'health-body'], 1, 3),
      {
        instruction: 'این درد مربوط به سر است یا شکم؟',
        buckets: [
          { id: 'head', label: 'سر', emoji: '🗣️' },
          { id: 'stomach', label: 'شکم', emoji: '🫃' },
        ],
        items: cards('c', [
          ['I’ve got a headache.', 'head', 'سردرد دارم.'],
          ['I’ve got a toothache.', 'head', 'دندان‌درد دارم.'],
          ['I’ve got a sore eye.', 'head', 'چشمم درد می‌کند.'],
          ['I’ve got a stomach ache.', 'stomach', 'دل‌درد دارم.'],
          ['My stomach hurts.', 'stomach', 'شکمم درد می‌کند.'],
          ['I feel sick after lunch.', 'stomach', 'بعد از ناهار حالم بد است.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-have-got',
      'gapfill',
      meta('have got یا has got؟', 'شکل درست را انتخاب کن.', ['grammar', 'en-have-got'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ a headache.',
            'have got',
            [
              ['has got', 'با I باید have بگذاری.'],
              ['am got', 'فعل got با have می‌آید.'],
            ],
            'سردرد دارم.',
          ),
          g(
            'g2',
            'She ___ a fever.',
            'has got',
            [
              ['have got', 'با she باید has بگذاری.'],
              ['is got', 'برای داشتن have/has می‌آید.'],
            ],
            'او تب دارد.',
          ),
          g(
            'g3',
            '___ you got a pen?',
            'Have',
            [
              ['Has', 'با you باید have بگذاری.'],
              ['Do', 'با got سؤال را با have/has می‌سازیم.'],
            ],
            'خودکار داری؟',
          ),
          g(
            'g4',
            'He ___ got a car.',
            'hasn’t',
            [
              ['haven’t', 'با he باید hasn’t بگذاری.'],
              ['doesn’t', 'با got منفی را با haven’t / hasn’t می‌سازیم.'],
            ],
            'او ماشین ندارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-object',
      'gapfill',
      meta('ضمیر مفعولی', 'ضمیر درست را انتخاب کن.', ['grammar', 'en-object-pronouns'], 2, 4),
      {
        items: [
          g(
            'g1',
            'The doctor is nice. I like ___.',
            'her',
            [
              ['she', 'بعد از فعل ضمیر مفعولی می‌آید.'],
              ['him', 'دکتر زن است: her.'],
            ],
            'دکتر مهربان است. او را دوست دارم.',
          ),
          g(
            'g2',
            'Please help ___. I’m ill.',
            'me',
            [
              ['I', 'بعد از فعل ضمیر مفعولی می‌آید: me.'],
              ['my', 'my صفت ملکی است.'],
            ],
            'لطفاً کمکم کن. بیمارم.',
          ),
          g(
            'g3',
            'My brother is ill. I call ___.',
            'him',
            [
              ['he', 'بعد از فعل ضمیر مفعولی می‌آید.'],
              ['her', 'برادر مرد است: him.'],
            ],
            'برادرم بیمار است. به او زنگ می‌زنم.',
          ),
          g(
            'g4',
            'The children have a cough. The doctor sees ___.',
            'them',
            [
              ['they', 'بعد از فعل ضمیر مفعولی می‌آید.'],
              ['us', 'us یعنی «ما را».'],
            ],
            'بچه‌ها سرفه دارند. دکتر آن‌ها را می‌بیند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های سلامت', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-have-got'], 2, 4),
      {
        items: [
          sent('s1', 'من سردرد دارم.', ['I', 'have', 'got', 'a', 'headache.']),
          sent('s2', 'او تب ندارد.', ['He', 'hasn’t', 'got', 'a', 'fever.'], {
            extra: ['haven’t'],
          }),
          sent('s3', 'سرماخورده‌ای؟', ['Have', 'you', 'got', 'a', 'cold?'], { extra: ['Has'] }),
          sent('s4', 'برو پیش دکتر.', ['Go', 'to', 'the', 'doctor.']),
          sent('s5', 'دکتر به من دارو می‌دهد.', ['The', 'doctor', 'gives', 'me', 'medicine.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سلامت', 'درست یا غلط؟', ['grammar', 'en-have-got'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «She has got a cold.» درست است.', true),
          tf('b2', 'جمله‌ی «She have got a cold.» درست است.', false, 'با she باید has بگذاری.'),
          tf('b3', 'جمله‌ی «Help me, please.» درست است.', true),
          tf('b4', 'جمله‌ی «Help I, please.» درست است.', false, 'ضمیر مفعولی me می‌آید.'),
          tf('b5', '«Fever» یعنی تب.', true),
          tf('b6', 'جمله‌ی «I like she.» درست است.', false, 'بعد از فعل: I like her.'),
          tf('b7', 'جمله‌ی «Have you got a pen?» درست است.', true),
          tf('b8', '«Pharmacy» یعنی بیمارستان.', false, 'pharmacy یعنی داروخانه.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('پیش دکتر', 'به دکتر درد خود را توضیح می‌دهی.', ['communication', 'health-body'], 2, 4),
      {
        scenes: [
          {
            id: 'doctor',
            title: 'در مطب',
            emoji: '🩺',
            setting: 'حالت خوب نیست و پیش دکتر می‌روی.',
            turns: [
              say('Doctor', 'Hello. What’s the matter?', 'سلام. مشکل چیست؟'),
              you(
                'I’ve got a headache and a cough.',
                ['I has got a headache.', 'با I باید have بگذاری.'],
                ['I am headache.', 'دردها با have got گفته می‌شوند.'],
              ),
              say('Doctor', 'Have you got a fever?', 'تب هم داری؟'),
              you('No, I haven’t.', [
                'No, I don’t.',
                'پاسخ کوتاه با have ساخته می‌شود: No, I haven’t.',
              ]),
              say('Doctor', 'Take this medicine and rest.', 'این دارو را بخور و استراحت کن.'),
              you('Thank you. Can you call me tomorrow?', [
                'Thank you. Can you call I tomorrow?',
                'بعد از فعل ضمیر مفعولی me می‌آید.',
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
      meta(
        'چالش: بدن و سلامت',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'health-body'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'stomach ache', 'دل‌درد', ['سردرد', 'دندان‌درد', 'سرفه']),
          q('c2', 'He ___ a cold.', 'has got', ['have got', 'is got', 'got has']),
          q('c3', '___ they got a doctor?', 'Have', ['Has', 'Do', 'Are']),
          q('c4', 'I love Sara. I call ___ every day.', 'her', ['she', 'him', 'hers']),
          q('c5', 'Which is correct?', 'She hasn’t got a fever.', [
            'She haven’t got a fever.',
            'She doesn’t got a fever.',
            'She not has got a fever.',
          ]),
          q('c6', 'Tom is my friend. I like ___.', 'him', ['he', 'her', 'them']),
        ],
      },
    ),
  ],
};
