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

const U = 'en-a2-2-office';

const tools = vocabList(U, 'دفتر و ارتباط', [
  ['email', 'ایمیل', '📧'],
  ['phone call', 'تماس تلفنی', '📞'],
  ['message', 'پیام', '💬'],
  ['meeting', 'جلسه', '👥'],
  ['appointment', 'قرار ملاقات', '📅'],
  ['report', 'گزارش', '📄'],
  ['printer', 'چاپگر', '🖨️'],
  ['laptop', 'لپ‌تاپ', '💻'],
  ['password', 'رمز عبور', '🔑'],
  ['document', 'سند', '🗂️'],
  ['deadline', 'مهلت', '⏳'],
  ['schedule', 'برنامه‌ی زمانی', '🗓️'],
]);

const actions = vocabList(U, 'کارهای اداری', [
  ['send', 'فرستادن', '📤'],
  ['call back', 'پس زنگ زدن', '↩️'],
  ['leave a message', 'پیام گذاشتن', '📝'],
  ['open', 'باز کردن', '📂'],
  ['close', 'بستن', '🚪'],
  ['repeat', 'تکرار کردن', '🔁'],
  ['spell', 'هجی کردن', '🔤'],
  ['wait', 'منتظر ماندن', '⏳'],
  ['book', 'رزرو کردن', '📖'],
  ['cancel', 'لغو کردن', '❌'],
  ['borrow', 'قرض گرفتن', '🤲'],
  ['explain', 'توضیح دادن', '🗣️'],
]);

const all = [...tools, ...actions];

export const office: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-2',
    order: 2,
    title: 'Office and phone',
    subtitle: 'تلفن، ایمیل، جلسه و درخواست مؤدبانه با Could you',
    emoji: '📞',
    goals: [
      'با تلفن و ایمیل کار ساده‌ی اداری انجام دهم',
      'مؤدبانه درخواست کنم و اجازه بخواهم',
      'قرار ملاقات بگذارم یا لغو کنم',
    ],
    grammar: ['Could you …?', 'Can I …?', 'Would you mind …?'],
    vocabFields: ['دفتر و ارتباط', 'کارهای اداری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'offices-services', {
      a: { title: 'دفتر و ارتباط', description: 'ایمیل، جلسه و رمز.', words: tools },
      b: { title: 'کارهای اداری', description: 'فعل‌های کار در دفتر.', words: actions },
      listen: ['email', 'meeting', 'report', 'deadline', 'send', 'repeat', 'cancel', 'explain'],
      spell: [
        ['unscramble', 'email', 'ایمیل', '📧'],
        ['unscramble', 'meeting', 'جلسه', '👥'],
        ['type', 'report', 'گزارش', '📄'],
        ['type', 'send', 'فرستادن', '📤'],
        ['type', 'cancel', 'لغو کردن', '❌'],
        ['type', 'wait', 'منتظر ماندن', '⏳'],
      ],
    }),

    activity(
      U,
      'sort-polite',
      'sortit',
      meta(
        'مؤدبانه یا ساده؟',
        'درخواست‌ها را دسته‌بندی کن.',
        ['grammar', 'en-could-requests'],
        1,
        3,
      ),
      {
        instruction: 'این درخواست مؤدبانه است یا خیلی مستقیم؟',
        buckets: [
          { id: 'polite', label: 'مؤدبانه', emoji: '🙏' },
          { id: 'direct', label: 'مستقیم', emoji: '📣' },
        ],
        items: cards('c', [
          ['Could you open the window, please?', 'polite', 'لطفاً پنجره را باز می‌کنید؟'],
          ['Would you mind waiting a moment?', 'polite', 'ممکن است لحظه‌ای صبر کنید؟'],
          ['Can I borrow your pen, please?', 'polite', 'لطفاً قلمتان را قرض بگیرم؟'],
          ['Could I speak to Mr Brown?', 'polite', 'می‌توانم با آقای براون صحبت کنم؟'],
          ['Open the window.', 'direct', 'پنجره را باز کن.'],
          ['Wait here.', 'direct', 'اینجا صبر کن.'],
          ['Give me your pen.', 'direct', 'قلمت را بده.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-could',
      'gapfill',
      meta('Could یا Can؟', 'درخواست را کامل کن.', ['grammar', 'en-could-requests'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ you repeat that, please?',
            'Could',
            [
              ['Do', 'برای درخواست مؤدبانه Could یا Can می‌گوییم.'],
              ['Are', 'repeat فعل اصلی است؛ با Could می‌پرسیم.'],
            ],
            'لطفاً می‌توانید تکرار کنید؟',
          ),
          g(
            'g2',
            'Could you ___ me an email?',
            'send',
            [
              ['sending', 'بعد از Could you فعل ساده می‌آید.'],
              ['to send', 'بعد از Could you، to نمی‌آید.'],
            ],
            'می‌توانید برایم ایمیل بفرستید؟',
          ),
          g(
            'g3',
            '___ I use your phone, please?',
            'Can',
            [
              ['Do', 'برای اجازه گرفتن Can I یا Could I می‌گوییم.'],
              ['Am', 'use فعل اصلی است؛ با Can می‌پرسیم.'],
            ],
            'لطفاً می‌توانم از تلفنتان استفاده کنم؟',
          ),
          g(
            'g4',
            'Would you mind ___ the door?',
            'closing',
            [
              ['close', 'بعد از Would you mind فعل با -ing می‌آید.'],
              ['to close', 'بعد از mind، to نمی‌آید؛ -ing می‌آید.'],
            ],
            'ممکن است در را ببندید؟',
          ),
          g(
            'g5',
            'Could I ___ a message?',
            'leave',
            [
              ['leaving', 'بعد از Could I فعل ساده می‌آید.'],
              ['to leave', 'بعد از Could I، to نمی‌آید.'],
            ],
            'می‌توانم پیام بگذارم؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'درخواست‌های مؤدبانه',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-could-requests'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'لطفاً می‌توانید آهسته‌تر صحبت کنید؟', [
            'Could',
            'you',
            'speak',
            'more',
            'slowly,',
            'please?',
          ]),
          sent('s2', 'می‌توانم با مدیر صحبت کنم؟', ['Can', 'I', 'speak', 'to', 'the', 'manager?']),
          sent(
            's3',
            'ممکن است نامش را هجی کنید؟',
            ['Would', 'you', 'mind', 'spelling', 'his', 'name?'],
            { extra: ['spell'] },
          ),
          sent('s4', 'می‌توانی گزارش را بفرستی؟', ['Could', 'you', 'send', 'the', 'report?']),
          sent('s5', 'من می‌خواهم قرارم را لغو کنم.', [
            'I',
            'want',
            'to',
            'cancel',
            'my',
            'appointment.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز دفتر', 'درست یا غلط؟', ['grammar', 'en-could-requests'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «Could you help me?» مؤدبانه است.', true),
          tf(
            'b2',
            'جمله‌ی «Could you to help me?» درست است.',
            false,
            'بعد از Could you، to نمی‌آید.',
          ),
          tf('b3', 'جمله‌ی «Can I sit here?» برای اجازه گرفتن است.', true),
          tf(
            'b4',
            'جمله‌ی «Would you mind to wait?» درست است.',
            false,
            'بعد از mind، -ing می‌آید: waiting.',
          ),
          tf('b5', 'جمله‌ی «Could I leave a message?» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «Could you sends it?» درست است.',
            false,
            'بعد از Could you فعل ساده می‌آید.',
          ),
          tf('b7', '«Deadline» یعنی مهلت.', true),
          tf('b8', '«Printer» یعنی لپ‌تاپ.', false, 'printer یعنی چاپگر.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('تماس تلفنی', 'با دفتر تماس بگیر.', ['communication', 'post-phone'], 2, 4),
      {
        scenes: [
          {
            id: 'call',
            title: 'تماس با شرکت',
            emoji: '📞',
            setting: 'می‌خواهی با مدیر شرکت صحبت کنی.',
            turns: [
              say(
                'Receptionist',
                'Good morning, Smith and Co. How can I help you?',
                'صبح بخیر، شرکت اسمیت. چطور می‌توانم کمکتان کنم؟',
              ),
              you(
                'Good morning. Could I speak to Mr Smith, please?',
                ['Good morning. I speak to Mr Smith.', 'برای درخواست مؤدبانه Could I بگو.'],
                ['Good morning. Could I to speak to Mr Smith?', 'بعد از Could I، to نمی‌آید.'],
              ),
              say(
                'Receptionist',
                'I’m sorry, he is in a meeting. Would you like to leave a message?',
                'متأسفم، در جلسه است. می‌خواهید پیام بگذارید؟',
              ),
              you('Yes, please. Could you ask him to call me back?', [
                'Yes. Ask him to call me.',
                'مؤدبانه‌تر بگو: Could you ask him …?',
              ]),
              say(
                'Receptionist',
                'Of course. Could you spell your name, please?',
                'حتماً. لطفاً اسمتان را هجی می‌کنید؟',
              ),
              you('Sure. It’s S-A-R-A.', [
                'Sure. It is Sara spell.',
                'اسم را همین‌طور هجی کن: S-A-R-A.',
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
        'چالش: دفتر و تلفن',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'offices-services'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'appointment', 'قرار ملاقات', ['جلسه', 'گزارش', 'مهلت']),
          qs('c2', 'borrow', 'قرض گرفتن', ['فرستادن', 'رزرو کردن', 'لغو کردن']),
          q('c3', '___ you please close the door?', 'Could', ['Do', 'Are', 'Will to']),
          q('c4', 'Which is polite?', 'Would you mind waiting?', [
            'Would you mind to wait?',
            'You wait now.',
            'Wait, please you.',
          ]),
          q('c5', 'Which is correct?', 'Can I use your laptop?', [
            'Can I to use your laptop?',
            'Can I using your laptop?',
            'Do I can use your laptop?',
          ]),
          q('c6', 'You want to say a person can’t talk now. You say: He is in a …', 'meeting', [
            'printer',
            'password',
            'report',
          ]),
        ],
      },
    ),
  ],
};
