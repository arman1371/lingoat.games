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
} from './helpers';

const U = 'en-a2-1-trips';

const places = vocabList(U, 'سفر و مکان‌ها', [
  ['trip', 'سفر کوتاه', '🧳'],
  ['ticket', 'بلیت', '🎫'],
  ['passport', 'گذرنامه', '🛂'],
  ['suitcase', 'چمدان', '💼'],
  ['map', 'نقشه', '🗺️'],
  ['airport', 'فرودگاه', '✈️'],
  ['station', 'ایستگاه قطار', '🚉'],
  ['flight', 'پرواز', '🛫'],
  ['beach', 'ساحل', '🏖️'],
  ['mountain', 'کوه', '⛰️'],
  ['museum', 'موزه', '🏛️'],
  ['journey', 'مسیر سفر', '🛣️'],
]);

const events = vocabList(U, 'اتفاق‌های سفر', [
  ['arrive', 'رسیدن', '📍'],
  ['leave', 'حرکت کردن', '🚪'],
  ['miss', 'از دست دادن', '😬'],
  ['wait', 'منتظر ماندن', '⏳'],
  ['visit', 'بازدید کردن', '🏰'],
  ['explore', 'گشتن و کاوش کردن', '🔍'],
  ['get lost', 'گم شدن', '🧭'],
  ['take a photo', 'عکس گرفتن', '📸'],
  ['suddenly', 'ناگهان', '⚡'],
  ['while', 'در حالی که', '🔄'],
  ['when', 'وقتی که', '🕒'],
  ['late', 'دیر', '⏰'],
]);

const all = [...places, ...events];

export const trips: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 1,
    title: 'Trips',
    subtitle: 'سفر، ایستگاه و گذشته‌ی استمراری',
    emoji: '🧳',
    goals: [
      'درباره‌ی یک سفر حرف بزنم',
      'بگویم در یک لحظه‌ی گذشته چه کار می‌کردم',
      'با when و while دو اتفاق را به هم وصل کنم',
    ],
    grammar: ['was / were + -ing', 'when و while'],
    vocabFields: ['سفر و مکان‌ها', 'اتفاق‌های سفر'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'tourism', {
      a: { title: 'سفر و مکان‌ها', description: 'واژه‌های مسافرت و گردشگری.', words: places },
      b: { title: 'اتفاق‌های سفر', description: 'فعل‌ها و قیدهای داستان سفر.', words: events },
      listen: ['suitcase', 'passport', 'airport', 'arrive', 'suddenly', 'explore', 'wait', 'visit'],
      spell: [
        ['unscramble', 'ticket', 'بلیت', '🎫'],
        ['unscramble', 'flight', 'پرواز', '🛫'],
        ['type', 'beach', 'ساحل', '🏖️'],
        ['type', 'passport', 'گذرنامه', '🛂'],
        ['type', 'arrive', 'رسیدن', '📍'],
        ['type', 'suddenly', 'ناگهان', '⚡'],
      ],
    }),

    activity(
      U,
      'gap-past-continuous',
      'gapfill',
      meta(
        'گذشته‌ی استمراری',
        'was یا were و شکل -ing را انتخاب کن.',
        ['grammar', 'en-a21-past-continuous'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I ___ reading when you called.',
            'was',
            [
              ['were', 'با I باید was بگذاری.'],
              ['am', 'برای گذشته was لازم است.'],
            ],
            'وقتی زنگ زدی داشتم می‌خواندم.',
          ),
          g(
            'g2',
            'They ___ waiting for the train.',
            'were',
            [
              ['was', 'با they باید were بگذاری.'],
              ['are', 'برای گذشته were لازم است.'],
            ],
            'آن‌ها منتظر قطار بودند.',
          ),
          g(
            'g3',
            'She was ___ a photo of the beach.',
            'taking',
            [
              ['take', 'بعد از was فعل -ing می‌آید.'],
              ['took', 'بعد از was شکل گذشته نمی‌آید؛ -ing می‌آید.'],
            ],
            'او داشت از ساحل عکس می‌گرفت.',
          ),
          g(
            'g4',
            'We were walking ___ it started to rain.',
            'when',
            [
              ['while', 'کار کوتاه (started) با when وصل می‌شود.'],
              ['because', 'اینجا «چون» معنی نمی‌دهد.'],
            ],
            'داشتیم راه می‌رفتیم که باران شروع شد.',
          ),
          g(
            'g5',
            '___ he sleeping at ten?',
            'Was',
            [
              ['Were', 'با he باید was بگذاری.'],
              ['Is', 'برای گذشته was لازم است.'],
            ],
            'ساعت ده خواب بود؟',
          ),
          g(
            'g6',
            'While I ___ packing, the phone rang.',
            'was',
            [
              ['were', 'با I باید was بگذاری.'],
              ['am', 'برای گذشته was لازم است.'],
            ],
            'وقتی داشتم چمدان می‌بستم تلفن زنگ زد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-was-were',
      'sortit',
      meta(
        'was یا were؟',
        'کدام فعل با این فاعل می‌آید؟',
        ['grammar', 'en-a21-past-continuous'],
        2,
        3,
      ),
      {
        instruction: 'برای هر فاعل بگذار was بیاید یا were.',
        buckets: [
          { id: 'was', label: 'was', emoji: '1️⃣' },
          { id: 'were', label: 'were', emoji: '👥' },
        ],
        items: cards('c', [
          ['I', 'was', 'من'],
          ['My sister', 'was', 'خواهرم'],
          ['The bus', 'was', 'اتوبوس'],
          ['The children', 'were', 'بچه‌ها'],
          ['You and I', 'were', 'من و تو'],
          ['The tourists', 'were', 'گردشگرها'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های سفر',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-a21-past-continuous'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'ما منتظر اتوبوس بودیم.', ['We', 'were', 'waiting', 'for', 'the', 'bus.'], {
            extra: ['was'],
          }),
          sent('s2', 'او داشت عکس می‌گرفت.', ['She', 'was', 'taking', 'photos.'], {
            extra: ['were'],
          }),
          sent('s3', 'وقتی رسیدم باران می‌بارید.', [
            'It',
            'was',
            'raining',
            'when',
            'I',
            'arrived.',
          ]),
          sent('s4', 'آن‌ها در فرودگاه چه کار می‌کردند؟', [
            'What',
            'were',
            'they',
            'doing',
            'at',
            'the',
            'airport?',
          ]),
          sent('s5', 'من خواب نبودم.', ['I', 'wasn’t', 'sleeping.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز گذشته‌ی استمراری', 'درست یا غلط؟', ['grammar', 'en-a21-past-continuous'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I was sleeping.» درست است.', true),
          tf('b2', 'جمله‌ی «I were sleeping.» درست است.', false, 'با I باید was بگذاری.'),
          tf('b3', 'جمله‌ی «They were waiting.» درست است.', true),
          tf('b4', 'جمله‌ی «They was waiting.» درست است.', false, 'با they باید were بگذاری.'),
          tf(
            'b5',
            'جمله‌ی «She was walk.» درست است.',
            false,
            'بعد از was باید -ing بیاید: walking.',
          ),
          tf('b6', 'جمله‌ی «Were you reading?» درست است.', true),
          tf('b7', '«Suddenly» یعنی ناگهان.', true),
          tf('b8', 'برای کار کوتاهی که وسط کار طولانی رخ می‌دهد معمولاً when می‌آید.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('چرا دیر کردی؟', 'برای دیر رسیدن توضیح بده.', ['communication', 'transport'], 2, 4),
      {
        scenes: [
          {
            id: 'late',
            title: 'در ایستگاه',
            emoji: '🚉',
            setting: 'دوستت می‌پرسد دیروز چرا دیر رسیدی.',
            turns: [
              say('Sam', 'Why were you late yesterday?', 'دیروز چرا دیر کردی؟'),
              you(
                'I was waiting for the bus for an hour.',
                ['I waiting for the bus.', 'فعل کمکی was را جا انداختی.'],
                ['I am waiting for the bus.', 'برای گذشته باید was waiting بگویی.'],
              ),
              say('Sam', 'What were you doing at the station?', 'در ایستگاه چه کار می‌کردی؟'),
              you(
                'I was reading a book.',
                ['I reading a book.', 'فعل کمکی was را جا انداختی.'],
                ['I were reading a book.', 'با I باید was بگذاری.'],
              ),
              say('Sam', 'Did you miss the train?', 'قطار را از دست دادی؟'),
              you('Yes, I did. I arrived at ten.', [
                'Yes, I am.',
                'سؤال با did است؛ جواب: Yes, I did.',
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
      meta('چالش: سفر', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'tourism'], 3, 3),
      {
        questions: [
          qs('c1', 'suddenly', 'ناگهان', ['آهسته', 'دیر', 'همیشه']),
          q('c2', 'We ___ waiting when the bus came.', 'were', ['was', 'are', 'be']),
          q('c3', 'Which is correct?', 'She was taking photos.', [
            'She was take photos.',
            'She were taking photos.',
            'She taking photos.',
          ]),
          q('c4', 'I was walking ___ I saw an old friend.', 'when', ['while', 'during', 'because']),
          q('c5', '___ they sleeping at nine?', 'Were', ['Was', 'Are', 'Did']),
          qs('c6', 'passport', 'گذرنامه', ['بلیت', 'چمدان', 'نقشه']),
        ],
      },
    ),
  ],
};
