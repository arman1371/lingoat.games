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

const U = 'en-b2-2-formal';

const emailList = vocabList(U, 'ایمیل و نامه‌ی رسمی', [
  ['enquire', 'استعلام کردن، پرس‌وجو کردن', '❓'],
  ['further to', 'در ادامه‌ی', '↪️'],
  ['enclosed', 'پیوست‌شده (داخل نامه)', '📎'],
  ['in accordance with', 'طبق، مطابق با', '📜'],
  ['at your earliest convenience', 'در اولین فرصت مناسب', '🕘'],
  ['acknowledge receipt', 'دریافت را تأیید کردن', '📬'],
  ['commence', 'آغاز شدن یا کردن', '🚦'],
  ['terminate', 'خاتمه دادن', '🛑'],
  ['inconvenience', 'مزاحمت، دردسر', '😕'],
  ['forthcoming', 'پیش‌رو، آینده', '📅'],
  ['rectify', 'اصلاح کردن', '🛠️'],
  ['ascertain', 'مسلم کردن، بررسی و تأیید کردن', '🔎'],
]);

const reportList = vocabList(U, 'اسم‌های انتزاعی در گزارش', [
  ['implementation', 'اجرا، پیاده‌سازی', '⚙️'],
  ['assessment', 'ارزیابی', '📝'],
  ['deterioration', 'وخامت، بدتر شدن', '📉'],
  ['enhancement', 'بهبود، ارتقا', '⬆️'],
  ['proliferation', 'گسترش سریع', '🌿'],
  ['reluctance', 'بی‌میلی', '😒'],
  ['compliance', 'رعایت مقررات', '✅'],
  ['discrepancy', 'مغایرت، ناهمخوانی', '🧮'],
  ['shortfall', 'کسری، کمبود', '🕳️'],
  ['surge', 'جهش ناگهانی', '🌊'],
  ['adherence', 'پایبندی', '🧲'],
  ['disclosure', 'افشا، اعلام', '📢'],
]);

const all = [...emailList, ...reportList];

export const formal: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 4,
    title: 'Formally speaking',
    subtitle: 'اسم‌سازی و لحن رسمی: decide → decision، انتخاب واژه‌ی رسمی، ایمیل و گزارش',
    emoji: '📨',
    goals: [
      'ایمیل و نامه‌ی رسمی بنویسم',
      'فعل و صفت را به اسم تبدیل کنم (decide → decision)',
      'واژه‌ی رسمی را از واژه‌ی غیررسمی تشخیص بدهم',
      'در گزارش از اسم‌های انتزاعی استفاده کنم',
    ],
    grammar: ['nominalisation', 'formal register and email phrases'],
    vocabFields: ['ایمیل و نامه‌ی رسمی', 'اسم‌های انتزاعی در گزارش'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'international-business', {
      a: {
        title: 'ایمیل و نامه‌ی رسمی',
        description: 'عبارت‌های رسمی برای نامه‌نگاری.',
        words: emailList,
      },
      b: {
        title: 'اسم‌های انتزاعی در گزارش',
        description: 'واژه‌هایی که در گزارش زیاد می‌بینی.',
        words: reportList,
      },
      listen: [
        'enquire',
        'enclosed',
        'commence',
        'terminate',
        'rectify',
        'shortfall',
        'surge',
        'discrepancy',
      ],
      spell: [
        ['unscramble', 'inconvenience', 'مزاحمت، دردسر', '😕'],
        ['unscramble', 'compliance', 'رعایت مقررات', '✅'],
        ['type', 'forthcoming', 'پیش‌رو، آینده', '📅'],
        ['type', 'discrepancy', 'مغایرت، ناهمخوانی', '🧮'],
        ['type', 'reluctance', 'بی‌میلی', '😒'],
        ['type', 'shortfall', 'کسری، کمبود', '🕳️'],
      ],
    }),

    activity(
      U,
      'sort-register',
      'sortit',
      meta(
        'رسمی یا غیررسمی؟',
        'لحن جمله را تشخیص بده.',
        ['grammar', 'en-b22-formal-register'],
        1,
        3,
      ),
      {
        instruction: 'این جمله برای کدام موقعیت مناسب است؟',
        buckets: [
          { id: 'formal', label: 'رسمی (نامه، گزارش)', emoji: '👔' },
          { id: 'informal', label: 'غیررسمی (دوستانه)', emoji: '👕' },
        ],
        items: cards('c', [
          [
            'I would be grateful if you could confirm receipt.',
            'formal',
            'ممنون می‌شوم دریافت را تأیید کنید.',
          ],
          [
            'Thanks a lot for getting back to me so fast!',
            'informal',
            'ممنون که این‌قدر زود جواب دادی!',
          ],
          [
            'We regret to inform you that the post has been filled.',
            'formal',
            'متأسفانه باید اطلاع بدهیم که این پست پر شده است.',
          ],
          [
            'Sorry, but we’ve already given the job to someone else.',
            'informal',
            'ببخشید، ولی کار را قبلاً به یکی دیگر داده‌ایم.',
          ],
          ['Please find attached the relevant documents.', 'formal', 'مدارک مربوط پیوست است.'],
          [
            'I’ve stuck the files on the end of this email.',
            'informal',
            'فایل‌ها را آخر این ایمیل گذاشته‌ام.',
          ],
          [
            'The company intends to commence operations in March.',
            'formal',
            'شرکت قصد دارد در ماه مارس فعالیت را آغاز کند.',
          ],
          ['We’re going to kick things off in March.', 'informal', 'می‌خواهیم ماه مارس شروع کنیم.'],
          [
            'I am writing to enquire about the vacancy.',
            'formal',
            'برای پرس‌وجو درباره‌ی موقعیت شغلی می‌نویسم.',
          ],
          [
            'Just wondering if you’ve got any jobs going.',
            'informal',
            'می‌خواستم بپرسم کار خالی داری یا نه.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-nominal',
      'gapfill',
      meta(
        'فعل یا صفت → اسم',
        'شکل اسمی درست را انتخاب کن.',
        ['grammar', 'en-b22-nominalisation'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The company decided to expand. This ___ led to hundreds of new jobs.',
            'decision',
            [
              ['decide', 'بعد از This و قبل از led اسم لازم است، نه فعل.'],
              ['decisive', 'decisive صفت است؛ اسم decide می‌شود decision.'],
              ['decisively', 'decisively قید است و اینجا اسم لازم است.'],
            ],
            'شرکت تصمیم گرفت گسترش پیدا کند. این تصمیم به صدها شغل جدید انجامید.',
          ),
          g(
            'g2',
            'There was a sharp ___ in prices last winter.',
            'rise',
            [
              ['rose', 'بعد از a sharp اسم لازم است؛ rose گذشته‌ی فعل است.'],
              ['risen', 'risen اسم مفعول فعل است و بعد از a sharp جا ندارد.'],
              ['rising', 'بعد از a sharp برای این معنی اسم rise می‌آید.'],
            ],
            'زمستان گذشته جهش شدیدی در قیمت‌ها رخ داد.',
          ),
          g(
            'g3',
            'The government announced its ___ to reduce income tax.',
            'intention',
            [
              ['intend', 'بعد از its اسم لازم است، نه فعل.'],
              ['intentional', 'intentional صفت است؛ اسم intend می‌شود intention.'],
              ['intentionally', 'intentionally قید است و بعد از its اسم لازم است.'],
            ],
            'دولت قصد خود را برای کاهش مالیات بر درآمد اعلام کرد.',
          ),
          g(
            'g4',
            'Economic ___ has slowed down in recent years.',
            'growth',
            [
              ['grow', 'فاعل جمله اسم است؛ grow فعل است.'],
              ['grew', 'grew گذشته‌ی فعل است و اینجا اسم لازم است.'],
              ['grown', 'grown صفت یا اسم مفعول است؛ اسم grow می‌شود growth.'],
            ],
            'رشد اقتصادی در سال‌های اخیر کند شده است.',
          ),
          g(
            'g5',
            'The ___ of the new software took six months.',
            'implementation',
            [
              ['implement', 'بعد از The و قبل از of اسم لازم است.'],
              ['implemented', 'implemented گذشته یا اسم مفعول است و اینجا اسم لازم است.'],
              ['implementer', 'implementer یعنی «اجراکننده» و معنی فرایند اجرا نمی‌دهد.'],
            ],
            'اجرای نرم‌افزار جدید شش ماه طول کشید.',
          ),
          g(
            'g6',
            'Her ___ at the news was obvious to everyone.',
            'disappointment',
            [
              ['disappoint', 'بعد از Her اسم لازم است، نه فعل.'],
              ['disappointing', 'disappointing یعنی «ناامیدکننده» و صفت است.'],
              ['disappointed', 'disappointed صفت است؛ اسمش disappointment است.'],
            ],
            'ناامیدی او از آن خبر برای همه آشکار بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-register',
      'gapfill',
      meta(
        'عبارت‌های رسمی',
        'عبارت رسمی درست را در نامه کامل کن.',
        ['grammar', 'en-b22-formal-register'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I am writing to ___ about the position advertised on your website.',
            'enquire',
            [
              ['enquiry', 'بعد از to فعل لازم است؛ enquiry اسم است.'],
              ['enquiring', 'بعد از I am writing to فعل ساده می‌آید.'],
              ['enquires', 'بعد از to فعل ساده بدون s می‌آید.'],
            ],
            'برای پرس‌وجو درباره‌ی موقعیت شغلی اعلام‌شده در وب‌سایت شما می‌نویسم.',
          ),
          g(
            'g2',
            'Please find ___ the signed contract.',
            'attached',
            [
              ['attach', 'عبارت ثابت Please find attached است.'],
              ['attaching', 'عبارت ثابت Please find attached است.'],
              ['attachment', 'برای این عبارت صفت/اسم مفعول attached می‌آید.'],
            ],
            'قرارداد امضاشده پیوست است.',
          ),
          g(
            'g3',
            'I would be grateful if you ___ send me the brochure.',
            'could',
            [
              ['can', 'بعد از I would be grateful if شکل گذشته‌نما (could) می‌آید.'],
              ['shall', 'shall بعد از I would be grateful if نمی‌آید؛ could می‌گوییم.'],
              ['must', 'must اجبار است و در درخواست مؤدبانه نمی‌آید.'],
            ],
            'ممنون می‌شوم اگر بروشور را برایم بفرستید.',
          ),
          g(
            'g4',
            'Further ___ our telephone conversation, I am writing to confirm the date.',
            'to',
            [
              ['of', 'عبارت ثابت Further to است.'],
              ['with', 'عبارت ثابت Further to است.'],
              ['at', 'عبارت ثابت Further to است.'],
            ],
            'در ادامه‌ی مکالمه‌ی تلفنی‌مان، برای تأیید تاریخ می‌نویسم.',
          ),
          g(
            'g5',
            'We regret to ___ you that your application was unsuccessful.',
            'inform',
            [
              ['informing', 'بعد از regret to فعل ساده می‌آید.'],
              ['information', 'information اسم است؛ بعد از to فعل لازم است.'],
              ['informed', 'بعد از to فعل ساده می‌آید، نه گذشته.'],
            ],
            'متأسفانه باید به اطلاع شما برسانیم که درخواستتان پذیرفته نشد.',
          ),
          g(
            'g6',
            'Dear Sir or Madam, … Yours ___.',
            'faithfully',
            [
              ['sincerely', 'Yours sincerely وقتی است که نام شخص را می‌دانی (Dear Mr Jones).'],
              ['truthfully', 'این شکل برای پایان نامه‌ی رسمی به کار نمی‌رود.'],
              ['lovingly', 'lovingly برای نامه‌ی صمیمی است، نه رسمی.'],
            ],
            'با احترام (برای نامه‌ای که با Dear Sir or Madam شروع شده).',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های رسمی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b22-nominalisation'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'رشد سریع شرکت شغل‌های جدید ایجاد کرد.', [
            'The',
            'rapid',
            'growth',
            'of',
            'the',
            'company',
            'created',
            'new',
            'jobs.',
          ]),
          sent('s2', 'قرارداد امضاشده پیوست است.', [
            'Please',
            'find',
            'attached',
            'the',
            'signed',
            'contract.',
          ]),
          sent('s3', 'ممنون می‌شوم اگر دریافت را تأیید کنید.', [
            'I',
            'would',
            'be',
            'grateful',
            'if',
            'you',
            'could',
            'confirm',
            'receipt.',
          ]),
          sent('s4', 'تصمیم دولت برای کاهش مالیات‌ها واکنش‌های شدیدی برانگیخت.', [
            'The',
            'government’s',
            'decision',
            'to',
            'reduce',
            'taxes',
            'provoked',
            'strong',
            'reactions.',
          ]),
          sent('s5', 'متأسفانه باید به اطلاع شما برسانیم که درخواستتان رد شده است.', [
            'We',
            'regret',
            'to',
            'inform',
            'you',
            'that',
            'your',
            'application',
            'has',
            'been',
            'rejected.',
          ]),
          sent(
            's6',
            'در ادامه‌ی مکالمه‌ی تلفنی‌مان، برای تأیید تاریخ می‌نویسم.',
            [
              'Further',
              'to',
              'our',
              'telephone',
              'conversation,',
              'I',
              'am',
              'writing',
              'to',
              'confirm',
              'the',
              'date.',
            ],
            { extra: ['of'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زبان رسمی', 'درست یا غلط؟', ['grammar', 'en-b22-nominalisation'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The company expanded quickly.» را می‌شود با «The rapid expansion of the company» اسمی کرد.',
            true,
          ),
          tf('b2', 'اسم‌سازی یعنی تبدیل فعل یا صفت به اسم.', true),
          tf(
            'b3',
            'عبارت «Please find attached» غیررسمی است.',
            false,
            'Please find attached عبارتی رسمی است که در ایمیل‌های کاری می‌آید.',
          ),
          tf(
            'b4',
            'جمله‌ی «I’ve stuck the file on the end.» برای نامه‌ی رسمی مناسب است.',
            false,
            'این جمله غیررسمی است؛ در نامه‌ی رسمی Please find attached می‌گوییم.',
          ),
          tf('b5', 'اسم فعل decide می‌شود decision.', true),
          tf('b6', 'اسم فعل fail می‌شود failer.', false, 'اسم fail می‌شود failure.'),
          tf(
            'b7',
            'نامه‌ای که با Dear Sir or Madam شروع شده با Yours faithfully تمام می‌شود.',
            true,
          ),
          tf(
            'b8',
            'با Dear Sir or Madam پایان نامه Yours sincerely است.',
            false,
            'با Dear Sir or Madam پایان Yours faithfully است؛ Yours sincerely با نام شخص می‌آید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'پاسخ به شکایت مشتری',
        'یک ایمیل رسمی را با هم بنویسید.',
        ['communication', 'international-business'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'complaint-email',
            title: 'نوشتن ایمیل رسمی',
            emoji: '✉️',
            setting: 'با همکارت پاسخ رسمی به خانم Patel را می‌نویسی.',
            turns: [
              say(
                'Sam',
                'We need to reply to Ms Patel’s complaint. How should we begin the email?',
                'باید به شکایت خانم Patel جواب بدهیم. ایمیل را چطور شروع کنیم؟',
              ),
              you(
                'I am writing in response to your email of 3 May.',
                [
                  'I am writing to answering your email of 3 May.',
                  'بعد از I am writing to فعل ساده می‌آید: to answer.',
                ],
                [
                  'Just writing back about your mail of 3 May.',
                  'برای پاسخ به شکایت مشتری لحن دوستانه و غیررسمی مناسب نیست.',
                ],
              ),
              say('Sam', 'Good. And how do we apologise?', 'خوب. عذرخواهی را چطور بنویسیم؟'),
              you(
                'We sincerely apologise for any inconvenience caused.',
                [
                  'We are sorry about the hassle.',
                  'hassle غیررسمی است؛ در نامه‌ی رسمی inconvenience می‌گوییم.',
                ],
                [
                  'We sincerely apologise about any inconvenience causing.',
                  'اسم مفعول لازم است: inconvenience caused.',
                ],
              ),
              say(
                'Sam',
                'And how do we end the email to Ms Patel?',
                'و ایمیل به خانم Patel را چطور تمام کنیم؟',
              ),
              you(
                'I look forward to hearing from you. Yours sincerely, Sam.',
                [
                  'I look forward to hearing from you. Yours faithfully, Sam.',
                  'وقتی نام مخاطب را می‌دانی (Ms Patel) Yours sincerely می‌گوییم.',
                ],
                [
                  'I look forward to hearing from you. Cheers, Sam.',
                  'Cheers غیررسمی است و برای پایان ایمیل رسمی مناسب نیست.',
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
        'چالش: زبان رسمی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'international-business'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'discrepancy', 'مغایرت', ['کسری', 'ارزیابی', 'افشا']),
          qs('c2', 'rectify', 'اصلاح کردن', ['خاتمه دادن', 'آغاز کردن', 'تأیید کردن']),
          q('c3', 'Choose the most formal word for “start”.', 'commence', [
            'kick off',
            'get going',
            'set off',
          ]),
          q('c4', 'Choose the noun form of “fail”.', 'failure', [
            'failment',
            'failation',
            'failedness',
          ]),
          q('c5', 'The ___ of new safety rules reduced accidents.', 'introduction', [
            'introduce',
            'introduced',
            'introducer',
          ]),
          qs('c6', 'at your earliest convenience', 'در اولین فرصت مناسب', [
            'دیر یا زود',
            'همین حالا',
            'هر وقت نخواستید',
          ]),
          q('c7', 'I would be grateful if you ___ reply by Friday.', 'could', [
            'can',
            'must',
            'shall',
          ]),
          q('c8', 'Which closing is correct after “Dear Mr Jones”?', 'Yours sincerely', [
            'Yours faithfully',
            'Cheers',
            'Yours lovingly',
          ]),
        ],
      },
    ),
  ],
};
