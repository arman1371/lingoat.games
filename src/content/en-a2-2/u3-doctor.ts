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

const U = 'en-a2-2-doctor';

const body = vocabList(U, 'بدن و بیماری', [
  ['head', 'سر', '🗣️'],
  ['stomach', 'معده / شکم', '🤢'],
  ['back', 'کمر / پشت', '🔙'],
  ['throat', 'گلو', '🗣️'],
  ['tooth', 'دندان', '🦷'],
  ['headache', 'سردرد', '🤕'],
  ['stomach ache', 'دل‌درد', '🤢'],
  ['toothache', 'دندان‌درد', '😬'],
  ['cold', 'سرماخوردگی', '🤧'],
  ['fever', 'تب', '🌡️'],
  ['cough', 'سرفه', '😷'],
  ['sore throat', 'گلودرد', '😖'],
]);

const care = vocabList(U, 'نزد دکتر', [
  ['medicine', 'دارو', '💊'],
  ['pharmacy', 'داروخانه', '🏪'],
  ['prescription', 'نسخه', '📋'],
  ['hospital', 'بیمارستان', '🏥'],
  ['dentist', 'دندان‌پزشک', '🦷'],
  ['rest', 'استراحت کردن', '🛌'],
  ['sick', 'بیمار', '🤒'],
  ['healthy', 'سالم', '💪'],
  ['advice', 'توصیه', '💡'],
  ['pain', 'درد', '😣'],
  ['hurt', 'درد گرفتن', '🩹'],
  ['better', 'بهتر', '😊'],
]);

const all = [...body, ...care];

export const doctor: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 3,
    title: 'At the doctor',
    subtitle: 'بدن، بیماری و نصیحت با should',
    emoji: '🏥',
    goals: [
      'بگویم کجایم درد می‌کند',
      'نزد پزشک یا در داروخانه حرف بزنم',
      'با should و shouldn’t نصیحت کنم',
    ],
    grammar: ['should', 'shouldn’t', 'What’s the matter?'],
    vocabFields: ['بدن و بیماری', 'نزد دکتر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'health-body', {
      a: { title: 'بدن و بیماری', description: 'درد و نشانه‌ها.', words: body },
      b: { title: 'نزد دکتر', description: 'دارو، داروخانه و توصیه.', words: care },
      listen: ['headache', 'fever', 'cough', 'medicine', 'pharmacy', 'hospital', 'sick', 'advice'],
      spell: [
        ['unscramble', 'fever', 'تب', '🌡️'],
        ['unscramble', 'cough', 'سرفه', '😷'],
        ['type', 'cold', 'سرماخوردگی', '🤧'],
        ['type', 'medicine', 'دارو', '💊'],
        ['type', 'sick', 'بیمار', '🤒'],
        ['type', 'pain', 'درد', '😣'],
      ],
    }),

    activity(
      U,
      'sort-advice',
      'sortit',
      meta('خوب است یا نه؟', 'نصیحت‌ها را دسته‌بندی کن.', ['grammar', 'en-should'], 1, 3),
      {
        instruction: 'این کار برای آدم بیمار خوب است یا نه؟',
        buckets: [
          { id: 'should', label: 'باید بکند', emoji: '✅' },
          { id: 'shouldnt', label: 'نباید بکند', emoji: '🚫' },
        ],
        items: cards('c', [
          ['You should rest.', 'should', 'باید استراحت کنی.'],
          ['You should drink water.', 'should', 'باید آب بنوشی.'],
          ['You should see a doctor.', 'should', 'باید به پزشک سر بزنی.'],
          ['You should stay in bed.', 'should', 'باید در رختخواب بمانی.'],
          ['You shouldn’t go to work.', 'shouldnt', 'نباید سر کار بروی.'],
          ['You shouldn’t eat a lot.', 'shouldnt', 'نباید زیاد بخوری.'],
          ['You shouldn’t stay up late.', 'shouldnt', 'نباید تا دیروقت بیدار بمانی.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-should',
      'gapfill',
      meta('should و shouldn’t', 'نصیحت را کامل کن.', ['grammar', 'en-should'], 2, 4),
      {
        items: [
          g(
            'g1',
            'You ___ see a doctor.',
            'should',
            [
              ['should to', 'بعد از should، to نمی‌آید.'],
              ['shoulds', 'should شکل s نمی‌گیرد.'],
            ],
            'باید پزشک را ببینی.',
          ),
          g(
            'g2',
            'She ___ go to work. She has a fever.',
            'shouldn’t',
            [
              ['don’t should', 'منفی should، shouldn’t است.'],
              ['doesn’t should', 'منفی should، shouldn’t است.'],
            ],
            'او نباید سر کار برود. تب دارد.',
          ),
          g(
            'g3',
            'He should ___ more water.',
            'drink',
            [
              ['drinks', 'بعد از should فعل ساده می‌آید.'],
              ['drinking', 'بعد از should فعل ساده می‌آید.'],
            ],
            'او باید آب بیشتری بنوشد.',
          ),
          g(
            'g4',
            '___ I take this medicine?',
            'Should',
            [
              ['Do', 'سؤال با should را با خود should می‌سازیم.'],
              ['Am', 'take فعل اصلی است؛ با Should می‌پرسیم.'],
            ],
            'باید این دارو را بخورم؟',
          ),
          g(
            'g5',
            'I have a toothache. I ___ see the dentist.',
            'should',
            [
              ['must to', 'برای نصیحت should طبیعی‌تر است.'],
              ['am', 'برای نصیحت از should استفاده می‌کنیم.'],
            ],
            'دندان‌درد دارم. باید پیش دندان‌پزشک بروم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('پیش دکتر', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-should'], 2, 4),
      {
        items: [
          sent('s1', 'من سردرد دارم.', ['I', 'have', 'a', 'headache.']),
          sent('s2', 'تو باید استراحت کنی.', ['You', 'should', 'rest', 'at', 'home.'], {
            extra: ['shouldn’t'],
          }),
          sent('s3', 'او نباید قهوه بخورد.', ['He', 'shouldn’t', 'drink', 'coffee.']),
          sent('s4', 'مشکل چیست؟', ['What', 'is', 'the', 'matter?']),
          sent('s5', 'پسرم تب دارد و سرفه می‌کند.', [
            'My',
            'son',
            'has',
            'a',
            'fever',
            'and',
            'a',
            'cough.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سلامت', 'درست یا غلط؟', ['grammar', 'en-should'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «You should rest.» یعنی باید استراحت کنی.', true),
          tf('b2', 'جمله‌ی «You should to rest.» درست است.', false, 'بعد از should، to نمی‌آید.'),
          tf('b3', 'جمله‌ی «She shouldn’t smoke.» یعنی نباید سیگار بکشد.', true),
          tf('b4', 'جمله‌ی «He shoulds go.» درست است.', false, 'should شکل s نمی‌گیرد.'),
          tf('b5', 'جمله‌ی «I have a sore throat.» یعنی گلودرد دارم.', true),
          tf('b6', 'جمله‌ی «I am headache.» درست است.', false, 'می‌گوییم I have a headache.'),
          tf('b7', '«Pharmacy» یعنی داروخانه.', true),
          tf('b8', '«Fever» یعنی سرفه.', false, 'fever یعنی تب.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('نزد دکتر', 'مشکلت را بگو.', ['communication', 'health-body'], 2, 4),
      {
        scenes: [
          {
            id: 'clinic',
            title: 'در مطب',
            emoji: '🏥',
            setting: 'حالت خوب نیست و پیش پزشک رفته‌ای.',
            turns: [
              say('Doctor', 'Good morning. What’s the matter?', 'صبح بخیر. مشکل چیست؟'),
              you(
                'I have a sore throat and a cough.',
                ['I am a sore throat.', 'می‌گوییم I have a sore throat.'],
                ['I have sore throat cough.', 'جمله‌ات کامل نیست؛ از a و and استفاده کن.'],
              ),
              say(
                'Doctor',
                'How long have you been sick? Do you have a fever?',
                'چند وقت است بیمارید؟ تب دارید؟',
              ),
              you('Since Monday. Yes, I have a fever.', [
                'Since Monday. Yes, I am fever.',
                'می‌گوییم I have a fever.',
              ]),
              say(
                'Doctor',
                'You should stay in bed and drink a lot of water.',
                'باید در رختخواب بمانید و آب زیاد بنوشید.',
              ),
              you('Should I take medicine?', [
                'I should take medicine?',
                'سؤال را با Should شروع کن.',
              ]),
              say(
                'Doctor',
                'Yes. Take this one twice a day.',
                'بله. این یکی را روزی دو بار بخورید.',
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
      meta('چالش: سلامت', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'health-body'], 3, 3),
      {
        questions: [
          qs('c1', 'prescription', 'نسخه', ['دارو', 'بیمارستان', 'توصیه']),
          qs('c2', 'toothache', 'دندان‌درد', ['سردرد', 'دل‌درد', 'گلودرد']),
          q('c3', 'You ___ smoke. It is bad for you.', 'shouldn’t', [
            'should',
            'doesn’t',
            'mustn’t to',
          ]),
          q('c4', 'Which is correct?', 'He should see a dentist.', [
            'He should sees a dentist.',
            'He should to see a dentist.',
            'He shoulds see a dentist.',
          ]),
          q('c5', 'You are tired. Good advice:', 'You should go to bed early.', [
            'You shouldn’t sleep.',
            'You should work all night.',
            'You should drink five coffees.',
          ]),
          q('c6', 'You buy medicine in a …', 'pharmacy', ['factory', 'office', 'bank']),
        ],
      },
    ),
  ],
};
