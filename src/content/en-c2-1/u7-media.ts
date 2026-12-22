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

const U = 'en-c2-1-media';

const headlineList = vocabList(U, 'زبان تیترها و خبرنویسی', [
  ['vow', 'قول قاطع دادن (در تیتر)', '✊'],
  ['slam', 'به‌شدت انتقاد کردن (در تیتر)', '💥'],
  ['spark', 'برانگیختن موج واکنش', '⚡'],
  ['bid', 'تلاش برای دستیابی به هدف', '🎯'],
  ['axe', 'لغو یا حذف کردن (شغل یا طرح)', '🪓'],
  ['curb', 'مهار و محدود کردن', '🛑'],
  ['probe', 'تحقیق رسمی و بازرسی', '🔎'],
  ['backlash', 'واکنش منفی گسترده', '🌊'],
  ['watchdog', 'نهاد ناظر مستقل', '🐕'],
  ['row', 'جنجال و مشاجره‌ی عمومی', '🗣️'],
  ['toll', 'شمار تلفات یا خسارت', '📉'],
  ['stall', 'متوقف شدن و به بن‌بست رسیدن', '⏸️'],
]);

const framingList = vocabList(U, 'قاب‌بندی، جهت‌گیری و پیش‌فرض', [
  ['framing', 'قاب‌بندی خبری', '🖼️'],
  ['presupposition', 'پیش‌فرض پنهان جمله', '🧩'],
  ['allegedly', 'به‌ادعا، در اتهام اثبات‌نشده', '⚖️'],
  ['reportedly', 'بنابر گزارش منابع', '🗞️'],
  ['concede', 'ناچار به پذیرش شدن', '🏳️'],
  ['reveal', 'فاش کردن (با پیش‌فرض صدق)', '💡'],
  ['claim', 'ادعا کردن (با فاصله و تردید)', '❓'],
  ['editorial', 'سرمقاله و دیدگاه رسانه', '✍️'],
  ['spin', 'توجیه و چرخش تبلیغاتی خبر', '🌀'],
  ['impartial', 'بی‌طرف و منصف', '⚖️'],
  ['loaded', 'دارای بار ارزشی و جهت‌دار', '🎯'],
  ['uncorroborated', 'تأییدنشده از منابع مستقل', '📄'],
]);

const all = [...headlineList, ...framingList];

export const media: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 7,
    title: 'Headlines & Framing',
    subtitle: 'دستور فشرده‌ی تیترهای انگلیسی و تشخیص قاب‌بندی، فعل‌های جهت‌دار و پیش‌فرض در رسانه',
    emoji: '🗞️',
    goals: [
      'قواعد دستور تیترها (حال ساده برای گذشته، مصدر با to برای آینده، حذف be) را دقیق بخوانم و بنویسم',
      'فعل‌های کوتاه و کوبنده‌ی تیتر مثل vow، slam، spark، bid و axe را بشناسم',
      'تفاوت پیش‌فرض در افعال گزارشگر (claim در برابر reveal، admit در برابر explain) را تحلیل کنم',
      'کاربرد دقیق قیدهای allegedly و reportedly را در گزارش بی‌طرف رعایت کنم',
    ],
    grammar: ['headlinese grammar & verbs', 'framing, loaded reporting verbs & presupposition'],
    vocabFields: ['زبان تیترها و خبرنویسی', 'قاب‌بندی، جهت‌گیری و پیش‌فرض'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-media-opinion', {
      a: {
        title: 'زبان تیترها و خبرنویسی',
        description: 'فعل‌ها و اسم‌های کوتاه و پرتکرار در تیتر روزنامه‌ها.',
        words: headlineList,
      },
      b: {
        title: 'قاب‌بندی، جهت‌گیری و پیش‌فرض',
        description: 'واژگان تحلیل سوگیری و گزارشگری انتقادی.',
        words: framingList,
      },
      listen: [
        'backlash',
        'watchdog',
        'editorial',
        'framing',
        'presupposition',
        'allegedly',
        'reportedly',
        'concede',
      ],
      spell: [
        ['unscramble', 'watchdog', 'نهاد ناظر مستقل', '🐕'],
        ['unscramble', 'backlash', 'واکنش منفی گسترده', '🌊'],
        ['type', 'allegedly', 'به‌ادعا، در اتهام اثبات‌نشده', '⚖️'],
        ['type', 'reportedly', 'بنابر گزارش منابع', '🗞️'],
        ['type', 'impartial', 'بی‌طرف و منصف', '⚖️'],
        ['type', 'concede', 'ناچار به پذیرش شدن', '🏳️'],
      ],
    }),

    activity(
      U,
      'sort-headlines',
      'sortit',
      meta(
        'گذشته، آینده یا مجهول در تیتر؟',
        'زمان یا جهت واقعی هر تیتر خبری را تشخیص بده.',
        ['grammar', 'en-c21-headlinese'],
        1,
        3,
      ),
      {
        instruction: 'این تیتر انگلیسی در جمله‌ی کامل به چه زمانی یا ساختاری اشاره دارد؟',
        buckets: [
          { id: 'past', label: 'رویداد گذشته (حال ساده در تیتر)', emoji: '⏮️' },
          { id: 'future', label: 'برنامه‌ی آینده (to + فعل)', emoji: '⏭️' },
          { id: 'passive', label: 'مجهول (اسم مفعول بدون be)', emoji: '🔄' },
        ],
        items: cards('c', [
          ['Central Bank Cuts Key Rate', 'past', 'بانک مرکزی نرخ پایه را کاهش داد.'],
          ['Mayor to Unveil Metro Plan', 'future', 'شهردار قرار است طرح مترو را رونمایی کند.'],
          ['Ferry Services Halted by Gale', 'passive', 'خدمات کشتی بر اثر تندباد متوقف شد.'],
          ['Energy Firm Axes 300 Roles', 'past', 'شرکت انرژی ۳۰۰ شغل را حذف کرد.'],
          [
            'Ministers to Hold Crisis Talks',
            'future',
            'وزیران گفت‌وگوهای بحران برگزار خواهند کرد.',
          ],
          [
            'Rare Manuscript Found in Attic',
            'passive',
            'نسخه‌ی خطی نایاب در اتاق زیرشیروانی پیدا شد.',
          ],
          [
            'Union Slams Proposed Pay Freeze',
            'past',
            'اتحادیه به‌شدت از طرح تثبیت دستمزد انتقاد کرد.',
          ],
          [
            'Watchdog to Probe Rail Delays',
            'future',
            'نهاد ناظر قرار است تأخیرهای ریلی را بررسی کند.',
          ],
          [
            'Historic Bridge Closed Over Cracks',
            'passive',
            'پل تاریخی به دلیل ترک‌خوردگی بسته شد.',
          ],
          ['Draft Bill Sparks Council Row', 'past', 'پیش‌نویس لایحه جنجال در شورا برانگیخت.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-headlinese',
      'gapfill',
      meta(
        'نگارش و خوانش تیترها',
        'واژه یا شکل دستوری درست تیتر را انتخاب کن.',
        ['grammar', 'en-c21-headlinese'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Regional Rail Operator ___ Cut Overnight Services Next Month',
            'to',
            [
              ['will', 'در زبان تیترها برای آینده به‌جای will از مصدر با to استفاده می‌شود.'],
              ['is going', 'در تیتر ساختار کوتاه to + verb می‌آید و is going حذف می‌شود.'],
              ['cuts', 'حال ساده در تیتر برای رویداد گذشته است، در حالی که Next Month آینده است.'],
            ],
            'اپراتور ریلی منطقه‌ای ماه آینده خدمات شبانه را کاهش خواهد داد.',
          ),
          g(
            'g2',
            'Consumer Watchdog ___ Telecom Giant Over Hidden Fees',
            'Slams',
            [
              [
                'Slammed',
                'در تیترهای انگلیسی برای خبر تازه از حال ساده استفاده می‌شود، نه گذشته‌ی ساده.',
              ],
              ['Has Slammed', 'فعل کمکی has در تیتر حذف می‌شود و حال ساده می‌آید.'],
              ['to Slam', 'اینجا خبرِ واکنش انجام‌شده مطرح است؛ حال ساده (Slams) گزارش می‌دهد.'],
            ],
            'نهاد ناظر مصرف‌کننده به‌شدت به غول مخابراتی بابت هزینه‌های پنهان تاخت.',
          ),
          g(
            'g3',
            'Coastal Highway ___ After Overnight Landslide',
            'Blocked',
            [
              ['Blocking', 'جاده مسدود شده است (مجهول)، پس اسم مفعول بدون be می‌آید: Blocked.'],
              ['Is Blocking', 'فعل کمکی و صفت فاعلی معنای معلوم می‌سازد که نادرست است.'],
              ['Blocks', 'جاده خودش چیزی را مسدود نکرده؛ معنای مجهول لازم است.'],
            ],
            'بزرگراه ساحلی پس از رانش شبانه مسدود شد.',
          ),
          g(
            'g4',
            'Airlines ___ 500 Ground Staff in Cost-Cutting Drive',
            'Axe',
            [
              ['Vow', 'vow یعنی قول دادن و مفعول مستقیمِ افراد (500 staff) نمی‌گیرد.'],
              ['Spark', 'spark یعنی برانگیختن واکنش یا بحران، نه تعدیل کارکنان.'],
              ['Bid', 'bid یعنی تلاش کردن و معنای حذف شغل نمی‌دهد.'],
            ],
            'شرکت‌های هواپیمایی در برنامه‌ی کاهش هزینه ۵۰۰ نیروی زمینی را تعدیل کردند.',
          ),
          g(
            'g5',
            'Tax Proposal ___ Backlash Among Small Business Owners',
            'Sparks',
            [
              ['Axes', 'axe یعنی لغو یا حذف کردن، نه برانگیختن موج انتقاد.'],
              ['Vows', 'vow برای تعهد اشخاص و نهادهاست، نه پیش‌نویس قانون.'],
              ['Stalls', 'stall یعنی متوقف شدن و با backlash این هم‌نشینی را ندارد.'],
            ],
            'پیشنهاد مالیاتی موجی از واکنش منفی میان صاحبان کسب‌وکارهای کوچک برانگیخت.',
          ),
          g(
            'g6',
            'City Council ___ to Curb Short-Term Rentals Before Summer',
            'Vows',
            [
              ['Slams', 'slam با to + فعل نمی‌آید؛ vow to + verb یعنی قول قاطع دادن.'],
              ['Sparks', 'spark مصدر با to برای قول دادن نمی‌گیرد.'],
              ['Probes', 'probe یعنی تحقیق کردن درباره‌ی یک موضوع، نه قول دادن برای انجام کار.'],
            ],
            'شورای شهر قول قاطع داد اجاره‌های کوتاه‌مدت را پیش از تابستان مهار کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-framing',
      'gapfill',
      meta(
        'تشخیص قاب‌بندی و بار افعال گزارشگر',
        'فعل یا قیدی را انتخاب کن که با جهت‌گیریِ خواسته‌شده هم‌خوان است.',
        ['grammar', 'en-c21-framing-bias'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Auditors ___ three undisclosed accounts, confirming months of suspicion.',
            'revealed',
            [
              [
                'claimed',
                'ادامه‌ی جمله (confirming) نشان می‌دهد موضوع حقیقت اثبات‌شده است؛ پس reveal مناسب‌تر است.',
              ],
              ['alleged', 'allege تردید می‌اندازد و با confirming تضاد دارد.'],
              ['speculated', 'speculate یعنی حدس زدن، نه افشای مدرک تأییدشده.'],
            ],
            'حسابرسان سه حساب اعلام‌نشده را فاش کردند و ماه‌ها گمانه‌زنی را تأیید نمودند.',
          ),
          g(
            'g2',
            'The contractor ___ billed the city for work that was never carried out.',
            'allegedly',
            [
              ['undoubtedly', 'در گزارش حقوقی پیش از حکم دادگاه نباید اتهام را قطعی نوشت.'],
              ['concededly', 'واژه‌ی معیاری در خبرنویسی حقوقی نیست.'],
              ['plainly', 'plainly لحن داوری قطعی دارد و بی‌طرفی خبری را می‌شکند.'],
            ],
            'پیمانکار بنا بر اتهامات، برای کاری که هرگز انجام نشد به شهر فاکتور داده است.',
          ),
          g(
            'g3',
            'Under questioning, the director finally ___ that the forecast had been overly rosy.',
            'conceded',
            [
              ['boasted', 'boast یعنی لاف زدن، در حالی که پذیرش ضعف مطرح است.'],
              [
                'revealed',
                'reveal به افشای ناگهانی حقیقت اشاره دارد، نه پذیرشِ ناگزیر زیر فشار پرسش.',
              ],
              ['celebrated', 'با پذیرش یک پیش‌بینی اشتباه هم‌خوانی ندارد.'],
            ],
            'مدیر زیر فشار پرسش‌ها سرانجام ناچار به پذیرش شد که پیش‌بینی بیش‌ازحد خوش‌بینانه بوده است.',
          ),
          g(
            'g4',
            'Trade talks have ___ stalled over agricultural quotas, according to two diplomats.',
            'reportedly',
            [
              [
                'allegedly',
                'allegedly برای اتهام یا تخلف حقوقی است؛ اینجا نقل خبر از منابع دیپلماتیک است.',
              ],
              [
                'provenly',
                'چون رسانه مستقلاً تأیید نکرده و به دو دیپلمات استناد می‌کند، reportedly دقیق است.',
              ],
              ['admittedly', 'admittedly یعنی «باید پذیرفت» و نشانه‌ی نقل از منبع نیست.'],
            ],
            'به گزارش منابع، مذاکرات تجاری بر سر سهمیه‌های کشاورزی متوقف شده است.',
          ),
          g(
            'g5',
            'To keep the report impartial, the editor changed “admitted” to the more neutral “___”.',
            'explained',
            [
              ['confessed', 'confess حتی از admit هم بار تقصیر و گناه بیشتری دارد.'],
              ['claimed', 'claim تردید و بی‌اعتمادی به گوینده القا می‌کند.'],
              ['alleged', 'allege بار اتهام‌زنی دارد و خنثی نیست.'],
            ],
            'برای بی‌طرف نگه داشتن گزارش، دبیر خبر واژه‌ی «اعتراف کرد» را به واژه‌ی خنثی‌تر «توضیح داد» تغییر داد.',
          ),
          g(
            'g6',
            'The spokesperson ___ that the outage lasted only seconds, though users posted longer logs.',
            'claimed',
            [
              [
                'revealed',
                'بخش دوم جمله ادعا را زیر سؤال می‌برد؛ reveal آن را حقیقت قطعی فرض می‌کرد.',
              ],
              ['confirmed', 'confirm یعنی تأیید حقیقت، در تضاد با شواهد کاربران.'],
              ['demonstrated', 'demonstrate یعنی با مدرک نشان داد، که با تردید جمله نمی‌خواند.'],
            ],
            'سخنگو ادعا کرد قطعی فقط چند ثانیه طول کشیده، هرچند کاربران گزارش‌های طولانی‌تری منتشر کردند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساخت تیتر و جمله‌ی بی‌طرف',
        'واژه‌ها را با ترتیب درست کنار هم بگذار.',
        ['grammar', 'en-c21-framing-bias'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'نهاد ناظر قرار است تأخیرهای ریلی را بررسی کند.',
            ['Watchdog', 'to', 'Probe', 'Rail', 'Delays'],
            { extra: ['will'] },
          ),
          sent('s2', 'پیمانکار بنا بر اتهامات، فاکتورهای جعلی ارسال کرده است.', [
            'The',
            'contractor',
            'allegedly',
            'submitted',
            'forged',
            'invoices.',
          ]),
          sent('s3', 'به گزارش منابع، مذاکرات بر سر تعرفه‌ها متوقف شده است.', [
            'Talks',
            'have',
            'reportedly',
            'stalled',
            'over',
            'tariffs.',
          ]),
          sent('s4', 'آژانس ناچار به پذیرش شد که برآوردها ناقص بوده‌اند.', [
            'The',
            'agency',
            'conceded',
            'that',
            'the',
            'estimates',
            'were',
            'flawed.',
          ]),
          sent('s5', 'حسابرسان سه حساب پنهان را افشا کردند.', [
            'Auditors',
            'revealed',
            'three',
            'hidden',
            'accounts.',
          ]),
          sent('s6', 'اتحادیه به‌شدت از طرح کاهش بودجه انتقاد کرد.', [
            'Union',
            'Slams',
            'Budget',
            'Cut',
            'Plan',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز تیتر و قاب‌بندی', 'درست یا غلط؟', ['grammar', 'en-c21-headlinese'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'در تیترهای انگلیسی، «to + فعل» معمولاً به یک رویداد یا برنامه‌ی آینده اشاره دارد.',
            true,
          ),
          tf(
            'b2',
            'تیتر «Minister Resigns» یعنی وزیر قرار است هفته‌ی آینده استعفا بدهد.',
            false,
            'حال ساده در تیتر برای رویدادی است که همین حالا یا در گذشته‌ی نزدیک اتفاق افتاده است.',
          ),
          tf('b3', 'فعل «reveal» پیش‌فرض می‌گیرد که گزاره‌ی بعدی حقیقت دارد.', true),
          tf(
            'b4',
            'فعل «claim» و «confirm» هر دو میزان یقین یکسانی دارند.',
            false,
            'confirm یقین و تأیید را می‌رساند، اما claim فاصله و تردید ایجاد می‌کند.',
          ),
          tf(
            'b5',
            'قید «allegedly» معمولاً در گزارش‌های حقوقی برای اتهام اثبات‌نشده به کار می‌رود.',
            true,
          ),
          tf(
            'b6',
            'در تیتر «Bridge Damaged in Storm»، فعل جمله معلوم است.',
            false,
            'اسم مفعول بدون be در تیتر ساختار مجهول دارد (پل آسیب دید).',
          ),
          tf('b7', 'فعل «axe» در زبان تیترها یعنی لغو طرح یا تعدیل نیرو.', true),
          tf(
            'b8',
            'عبارت «uncorroborated» یعنی «تأییدشده از چند منبع مستقل».',
            false,
            'uncorroborated یعنی تأییدنشده از منابع مستقل.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'میز دبیری اخبار',
        'با دبیر خبر روی بی‌طرفی یک گزارش و تیتر صفحه اول کار کن.',
        ['communication', 'c21-media-opinion'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'newsroom-desk',
            title: 'بازبینی تیتر و لحن گزارش',
            emoji: '🗞️',
            setting:
              'در تحریریه‌ی روزنامه پیش از چاپ، تیتر و افعال گزارشگر یک خبر حساس را با دبیر ارشد بررسی می‌کنی.',
            turns: [
              say(
                'Hannah',
                'Our draft headline says "Council Will Review Parking Fees Tomorrow". Too wordy for print.',
                'تیتر پیشنهادی ما می‌گوید «شورا فردا هزینه‌ی پارکینگ را بازبینی خواهد کرد». برای چاپ خیلی طولانی است.',
              ),
              you(
                'Let’s tighten it to "Council to Review Parking Fees" — standard headlinese for future plans.',
                [
                  'Let’s tighten it to "Council Reviews Parking Fees" — standard headlinese for future plans.',
                  'حال ساده در تیتر برای کار انجام‌شده در گذشته است، نه برنامه‌ی آینده.',
                ],
                [
                  'Let’s tighten it to "Council Reviewed Parking Fees" — standard headlinese for future plans.',
                  'در تیترها برای آینده از مصدر با to استفاده می‌شود، نه گذشته‌ی ساده.',
                ],
              ),
              say(
                'Hannah',
                'Good call. Now look at paragraph two: "The firm revealed it had followed every safety rule."',
                'خوب است. حالا بند دوم را ببین: «شرکت فاش کرد که همه‌ی قواعد ایمنی را رعایت کرده است.»',
              ),
              you(
                'We haven’t verified that independently; change "revealed" to "claimed" or "maintained".',
                [
                  'We haven’t verified that independently; change "revealed" to "confirmed".',
                  'confirm هم مثل reveal ادعا را حقیقتِ تأییدشده نشان می‌دهد.',
                ],
                [
                  'We haven’t verified that independently; change "revealed" to "exposed".',
                  'expose هم پیش‌فرض صدق دارد و برای ادعای تأییدنشده مناسب نیست.',
                ],
              ),
              say(
                'Hannah',
                'And what about the accusation that a manager altered inspection logs?',
                'و درباره‌ی اتهام اینکه یک مدیر گزارش‌های بازرسی را دستکاری کرده چه؟',
              ),
              you(
                'Since no charges are proved yet, write that the manager allegedly altered the logs.',
                [
                  'Since no charges are proved yet, write that the manager plainly altered the logs.',
                  'plainly اتهام اثبات‌نشده را قطعی جلوه می‌دهد و از نظر حقوقی خطرناک است.',
                ],
                [
                  'Since no charges are proved yet, write that the manager revealed altering the logs.',
                  'اینجا باید با قید allegedly فاصله‌ی حقوقی حفظ شود.',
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
        'چالش: تیترها و قاب‌بندی خبری',
        'واژگان رسانه‌ای و ظرافت‌های قاب‌بندی را آزمایش کن.',
        ['vocabulary', 'c21-media-opinion'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'curb', 'مهار و محدود کردن', ['توقف و بن‌بست', 'تحقیق رسمی', 'قول قاطع']),
          qs('c2', 'impartial', 'بی‌طرف و منصف', ['جهت‌دار', 'تأییدنشده', 'تبلیغاتی']),
          q('c3', 'Central Bank ___ Launch Digital Pilot in Autumn', 'to', [
            'will',
            'launched',
            'launching',
          ]),
          q('c4', 'The whistleblower ___ internal emails proving the cover-up.', 'revealed', [
            'alleged',
            'claimed',
            'speculated',
          ]),
          qs('c5', 'spin', 'توجیه و چرخش تبلیغاتی خبر', ['سرمقاله', 'نهاد ناظر', 'شمار تلفات']),
          q('c6', 'The official ___ accepted undisclosed gifts, prosecutors say.', 'allegedly', [
            'plainly',
            'undoubtedly',
            'boastfully',
          ]),
          qs('c7', 'row', 'جنجال و مشاجره‌ی عمومی', ['واکنش منفی', 'تلاش', 'قاب‌بندی']),
          q('c8', 'New Fare Hikes ___ Outcry Among Commuters', 'Spark', ['Axe', 'Vow', 'Curb']),
        ],
      },
    ),
  ],
};
