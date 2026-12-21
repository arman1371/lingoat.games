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

const U = 'en-b1-1-shop';

const shopList = vocabList(U, 'در فروشگاه', [
  ['receipt', 'رسید خرید', '🧾'],
  ['refund', 'بازپرداخت پول', '💸'],
  ['exchange', 'تعویض کردن', '🔄'],
  ['guarantee', 'گارانتی', '🛡️'],
  ['faulty', 'معیوب', '🔌'],
  ['complaint', 'شکایت', '😠'],
  ['customer', 'مشتری', '🧑‍💼'],
  ['shop assistant', 'فروشنده', '🛍️'],
  ['bargain', 'جنس ارزان و خوش‌قیمت', '🏷️'],
  ['trolley', 'چرخ خرید', '🛒'],
  ['checkout', 'صندوق', '💳'],
  ['stock', 'موجودی انبار', '📦'],
]);

const problemList = vocabList(U, 'مشکل و عذرخواهی', [
  ['complain', 'شکایت کردن', '😤'],
  ['apologise', 'عذرخواهی کردن', '🙇'],
  ['replace', 'جایگزین کردن', '🔁'],
  ['delay', 'تأخیر', '⏰'],
  ['mistake', 'اشتباه', '❗'],
  ['broken', 'شکسته یا خراب', '💔'],
  ['missing', 'گم‌شده یا ناقص', '❓'],
  ['rude', 'بی‌ادب', '😒'],
  ['wrong', 'نادرست', '❌'],
  ['unhappy', 'ناراضی', '☹️'],
  ['satisfied', 'راضی', '😌'],
  ['fault', 'ایراد', '⚠️'],
]);

const all = [...shopList, ...problemList];

export const shop: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 6,
    title: 'Shopping and complaints',
    subtitle: 'خرید و شکایت: few، little، plenty of و حرف تعریف',
    emoji: '🛍️',
    goals: [
      'در فروشگاه شکایت کنم و بازپرداخت بخواهم',
      'مقدار را با a few، a little، plenty of و none بگویم',
      'بین a، the و بدون حرف تعریف انتخاب کنم',
    ],
    grammar: ['a few / few', 'a little / little', 'plenty of / none', 'a / the / no article'],
    vocabFields: ['در فروشگاه', 'مشکل و عذرخواهی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'customer-service', {
      a: { title: 'در فروشگاه', description: 'رسید، گارانتی و صندوق.', words: shopList },
      b: { title: 'مشکل و عذرخواهی', description: 'شکایت، ایراد و جایگزین.', words: problemList },
      listen: [
        'receipt',
        'refund',
        'guarantee',
        'faulty',
        'complaint',
        'apologise',
        'replace',
        'satisfied',
      ],
      spell: [
        ['unscramble', 'receipt', 'رسید خرید', '🧾'],
        ['unscramble', 'refund', 'بازپرداخت پول', '💸'],
        ['type', 'stock', 'موجودی انبار', '📦'],
        ['type', 'rude', 'بی‌ادب', '😒'],
        ['type', 'fault', 'ایراد', '⚠️'],
        ['type', 'broken', 'شکسته یا خراب', '💔'],
      ],
    }),

    activity(
      U,
      'sort-count',
      'sortit',
      meta(
        'شمردنی یا نشمردنی؟',
        'مقدار را با اسمش دسته‌بندی کن.',
        ['grammar', 'en-b11-quantifiers'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت با اسم شمردنی (جمع) می‌آید یا نشمردنی؟',
        buckets: [
          { id: 'count', label: 'شمردنی (جمع)', emoji: '🔢' },
          { id: 'uncount', label: 'نشمردنی', emoji: '💧' },
        ],
        items: cards('c', [
          ['many customers', 'count', 'مشتری‌های زیاد'],
          ['much time', 'uncount', 'وقت زیاد'],
          ['a few bargains', 'count', 'چند جنس ارزان'],
          ['a little money', 'uncount', 'کمی پول'],
          ['few shop assistants', 'count', 'تقریباً هیچ فروشنده‌ای'],
          ['little information', 'uncount', 'اطلاعات بسیار کم'],
          ['How many trolleys?', 'count', 'چند تا چرخ خرید؟'],
          ['How much stock?', 'uncount', 'چقدر موجودی؟'],
        ]),
      },
    ),

    activity(
      U,
      'gap-quantifiers',
      'gapfill',
      meta(
        'a few، a little، plenty of',
        'مقدارنمای درست را انتخاب کن.',
        ['grammar', 'en-b11-quantifiers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Can I have ___ milk in my tea, please?',
            'a little',
            [
              ['a few', 'milk نشمردنی است؛ با نشمردنی a little می‌گوییم.'],
              ['many', 'many با اسم شمردنی جمع می‌آید.'],
            ],
            'می‌شود کمی شیر در چایم بریزید؟',
          ),
          g(
            'g2',
            'He is lonely. He has ___ friends.',
            'few',
            [
              ['a few', 'a few یعنی «چند تا» و حس مثبت دارد؛ او تنهاست، پس few (تقریباً هیچ).'],
              ['little', 'friends شمردنی است؛ با شمردنی few می‌گوییم.'],
            ],
            'او تنهاست. تقریباً دوستی ندارد.',
          ),
          g(
            'g3',
            'How ___ money did you spend?',
            'much',
            [
              ['many', 'money نشمردنی است؛ How much می‌گوییم.'],
              ['few', 'few در سؤال مقدار نمی‌آید و با نشمردنی هم نمی‌آید.'],
            ],
            'چقدر پول خرج کردی؟',
          ),
          g(
            'g4',
            'There is ___ bread in the kitchen, so we don’t need to buy any.',
            'plenty of',
            [
              ['a few', 'bread نشمردنی است؛ a few با شمردنی جمع می‌آید.'],
              ['many', 'bread نشمردنی است؛ many با شمردنی جمع می‌آید.'],
            ],
            'در آشپزخانه کلی نان هست، پس لازم نیست بخریم.',
          ),
          g(
            'g5',
            'The shelf is empty. There is ___ left.',
            'none',
            [
              ['no', 'no قبل از اسم می‌آید؛ آخر جمله none می‌گوییم.'],
              ['any', 'any در این جمله‌ی مثبت جا نمی‌افتد؛ none لازم است.'],
            ],
            'قفسه خالی است. هیچ‌کدام نمانده.',
          ),
          g(
            'g6',
            'I have ___ questions about the guarantee.',
            'a few',
            [
              ['a little', 'questions شمردنی جمع است؛ a few لازم است.'],
              ['much', 'much با اسم نشمردنی می‌آید.'],
            ],
            'چند سؤال درباره‌ی گارانتی دارم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-articles',
      'gapfill',
      meta(
        'a، the یا هیچ‌کدام',
        'حرف تعریف درست را انتخاب کن.',
        ['grammar', 'en-b11-articles'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I bought a jacket and a hat. ___ jacket was a bargain.',
            'The',
            [
              ['A', 'کت قبلاً گفته شده و معلوم است؛ the می‌گوییم.'],
              ['An', 'an قبل از صدای مصوت می‌آید و کت معلوم است.'],
            ],
            'یک کت و یک کلاه خریدم. کت ارزان بود.',
          ),
          g(
            'g2',
            '___ moon goes around the Earth.',
            'The',
            [
              ['A', 'فقط یک ماه وجود دارد؛ the می‌گوییم.'],
              ['An', 'فقط یک ماه وجود دارد؛ the می‌گوییم.'],
            ],
            'ماه دور زمین می‌گردد.',
          ),
          g(
            'g3',
            'She is ___ engineer.',
            'an',
            [
              ['a', 'engineer با صدای مصوت شروع می‌شود؛ an.'],
              ['the', 'برای شغل اولین بار a / an می‌گوییم.'],
            ],
            'او مهندس است.',
          ),
          g(
            'g4',
            'I’d like to open ___ restaurant one day.',
            'a',
            [
              ['the', 'هنوز رستوران مشخصی در کار نیست؛ the نمی‌گوییم.'],
              ['an', 'restaurant با صامت شروع می‌شود؛ a.'],
            ],
            'دوست دارم یک روز رستورانی باز کنم.',
          ),
          g(
            'g5',
            'Can you close ___ door, please?',
            'the',
            [
              ['a', 'هر دو می‌دانیم کدام در؛ the می‌گوییم.'],
              ['an', 'an قبل از صدای مصوت می‌آید و این‌جا معلوم است.'],
            ],
            'لطفاً در را ببندید.',
          ),
          g(
            'g6',
            'He plays ___ football every Sunday.',
            '(no article)',
            [
              ['the', 'بعد از play برای ورزش حرف تعریف نمی‌آید.'],
              ['a', 'ورزش‌ها حرف تعریف نمی‌گیرند.'],
            ],
            'او هر یکشنبه فوتبال بازی می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های فروشگاه',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b11-quantifiers'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'رسید ندارم، ولی بازپرداخت می‌خواهم.', [
            'I',
            'don’t',
            'have',
            'the',
            'receipt,',
            'but',
            'I',
            'want',
            'a',
            'refund.',
          ]),
          sent('s2', 'فقط چند مشتری در مغازه هستند.', [
            'There',
            'are',
            'only',
            'a',
            'few',
            'customers',
            'in',
            'the',
            'shop.',
          ]),
          sent('s3', 'چقدر وقت داریم؟', ['How', 'much', 'time', 'do', 'we', 'have?']),
          sent('s4', 'این جنس معیوب است. می‌خواهم تعویضش کنم.', [
            'It',
            'is',
            'faulty.',
            'I',
            'want',
            'to',
            'exchange',
            'it.',
          ]),
          sent('s5', 'قفسه خالی است. هیچ‌کدام نمانده.', [
            'The',
            'shelf',
            'is',
            'empty.',
            'There',
            'is',
            'none',
            'left.',
          ]),
          sent('s6', 'فروشنده خیلی بی‌ادب بود، پس شکایت کردم.', [
            'The',
            'shop',
            'assistant',
            'was',
            'very',
            'rude,',
            'so',
            'I',
            'complained.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مقدار و حرف تعریف', 'درست یا غلط؟', ['grammar', 'en-b11-quantifiers'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «There are a little customers.» درست است.',
            false,
            'customers شمردنی است؛ a few customers.',
          ),
          tf('b2', 'جمله‌ی «We have little time.» یعنی وقت کمی داریم که کافی نیست.', true),
          tf(
            'b3',
            'جمله‌ی «How many money do you have?» درست است.',
            false,
            'money نشمردنی است؛ How much money.',
          ),
          tf(
            'b4',
            'جمله‌ی «I need an information.» درست است.',
            false,
            'information نشمردنی است و a / an نمی‌گیرد.',
          ),
          tf('b5', 'جمله‌ی «There is plenty of food.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «She is a engineer.» درست است.',
            false,
            'قبل از صدای مصوت an می‌گوییم: an engineer.',
          ),
          tf('b7', '«Refund» یعنی بازپرداخت پول.', true),
          tf('b8', '«Faulty» یعنی خوش‌قیمت.', false, 'faulty یعنی معیوب.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('شکایت در فروشگاه', 'مؤدبانه شکایت کن.', ['communication', 'customer-service'], 2, 4),
      {
        scenes: [
          {
            id: 'complaint',
            title: 'گوشی معیوب',
            emoji: '📱',
            setting: 'گوشی خریده‌ای که کار نمی‌کند.',
            turns: [
              say(
                'Assistant',
                'Good morning. How can I help you?',
                'صبح بخیر. چطور می‌توانم کمکتان کنم؟',
              ),
              you(
                'I bought this phone yesterday, but it is faulty.',
                [
                  'I buy this phone yesterday, but it is fault.',
                  'برای خرید دیروز گذشته‌ی ساده لازم است، و «معیوب» صفت faulty است.',
                ],
                ['I bought this phone yesterday, but it faulty.', 'بین it و faulty باید is بیاید.'],
              ),
              say(
                'Assistant',
                'I’m sorry to hear that. Do you have the receipt?',
                'متأسفم. رسید را دارید؟',
              ),
              you(
                'Yes, here it is. I would like a refund, please.',
                [
                  'Yes, here it is. I would like refund, please.',
                  'refund اسم شمردنی مفرد است و حرف تعریف می‌خواهد: a refund.',
                ],
                [
                  'Yes, here it is. I would like a refunds, please.',
                  'بعد از a اسم مفرد می‌آید: a refund.',
                ],
              ),
              say(
                'Assistant',
                'Of course. We have plenty of other models in stock.',
                'حتماً. مدل‌های دیگر هم زیاد موجود داریم.',
              ),
              you(
                'I know, but I have only a little time. Could you hurry, please?',
                [
                  'I know, but I have only a few time. Could you hurry, please?',
                  'time نشمردنی است؛ a little time.',
                ],
                [
                  'I know, but I have only many time. Could you hurry, please?',
                  'time نشمردنی است؛ many با شمردنی جمع می‌آید.',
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
        'چالش: خرید و شکایت',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'customer-service'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'receipt', 'رسید خرید', ['گارانتی', 'صندوق', 'بازپرداخت پول']),
          qs('c2', 'apologise', 'عذرخواهی کردن', ['شکایت کردن', 'جایگزین کردن', 'تعویض کردن']),
          q('c3', 'There are ___ people in the shop. It is almost empty.', 'few', [
            'little',
            'much',
            'a little',
          ]),
          q('c4', 'How ___ sugar do you take?', 'much', ['many', 'few', 'a few']),
          q('c5', 'I’ve got no bread. Is there ___ in the cupboard?', 'any', ['none', 'no', 'few']),
          q('c6', 'He is ___ honest man.', 'an', ['a', 'any', '(no article)']),
          q('c7', 'I love ___ music, especially jazz.', '(no article)', ['the', 'a', 'an']),
          q('c8', 'Which sentence is correct?', 'We have a few questions.', [
            'We have a little questions.',
            'We have much questions.',
            'We have a few question.',
          ]),
        ],
      },
    ),
  ],
};
