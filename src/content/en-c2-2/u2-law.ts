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

const U = 'en-c2-2-law';

const legalList = vocabList(U, 'حقوق و قراردادها', [
  ['statute', 'قانون مصوب', '📜'],
  ['clause', 'بند قرارداد یا قانون', '📑'],
  ['jurisdiction', 'حوزه‌ی قضایی، صلاحیت دادگاه', '⚖️'],
  ['precedent', 'رویه‌ی قضایی پیشین', '🏛️'],
  ['litigation', 'دادرسی و دعوای حقوقی', '👨‍⚖️'],
  ['arbitration', 'داوری خارج از دادگاه', '🤝'],
  ['liability', 'مسئولیت حقوقی و مالی', '🧾'],
  ['indemnify', 'جبران خسارت و مصون داشتن', '🛡️'],
  ['breach', 'نقض قرارداد یا تعهد', '⚠️'],
  ['binding', 'لازم‌الاجرا', '🔒'],
  ['stipulate', 'به‌صراحت شرط کردن', '✍️'],
  ['waive', 'چشم‌پوشی قانونی کردن از حق', '🙅'],
]);

const governanceList = vocabList(U, 'حکمرانی و قانون‌گذاری', [
  ['sovereignty', 'حاکمیت ملی', '🏳️'],
  ['ordinance', 'آیین‌نامه یا مصوبه‌ی محلی', '📋'],
  ['ratification', 'تصویب نهایی معاهده', '✅'],
  ['oversight', 'نظارت نهادی', '👁️'],
  ['accountability', 'پاسخ‌گویی قانونی', '🧭'],
  ['due process', 'دادرسی عادلانه و قانونی', '⚖️'],
  ['constitutional', 'مطابق با قانون اساسی', '📘'],
  ['amendment', 'اصلاحیه، متمم', '📝'],
  ['veto', 'حق وتو، رد مصوبه', '🚫'],
  ['mandate', 'مأموریت یا اختیار قانونی', '📌'],
  ['enact', 'به قانون تبدیل و اجرا کردن', '🔨'],
  ['repeal', 'لغو رسمی قانون', '🗑️'],
]);

const all = [...legalList, ...governanceList];

export const law: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 2,
    title: 'Law & Governance',
    subtitle: 'زبان قرارداد و قانون‌گذاری: shall، whereas، notwithstanding و فشردگی اسمی',
    emoji: '⚖️',
    goals: [
      'واژگان تخصصی قرارداد، دادرسی و حکمرانی را دقیق به کار ببرم',
      'کاربرد الزام‌آور shall و پیوندهای حقوقی whereas، pursuant to و notwithstanding را مسلط شوم',
      'گروه‌های اسمی فشرده و چندلایه را بخوانم و بنویسم',
      'ساختارهای the extent to which و the degree to which را بدون خطا بسازم',
    ],
    grammar: [
      'legal shall, whereas, notwithstanding, pursuant to, subject to & without prejudice to',
      'multi-layered nominal density, the extent to which & the degree to which',
    ],
    vocabFields: ['حقوق و قراردادها', 'حکمرانی و قانون‌گذاری'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-law', {
      a: {
        title: 'حقوق و قراردادها',
        description: 'واژه‌های کلیدی در متن‌های حقوقی و قراردادها.',
        words: legalList,
      },
      b: {
        title: 'حکمرانی و قانون‌گذاری',
        description: 'مفاهیم دولت، پارلمان و نظارت عمومی.',
        words: governanceList,
      },
      listen: [
        'statute',
        'jurisdiction',
        'precedent',
        'litigation',
        'indemnify',
        'sovereignty',
        'ordinance',
        'repeal',
      ],
      spell: [
        ['unscramble', 'statute', 'قانون مصوب', '📜'],
        ['unscramble', 'repeal', 'لغو رسمی قانون', '🗑️'],
        ['type', 'jurisdiction', 'حوزه‌ی قضایی، صلاحیت دادگاه', '⚖️'],
        ['type', 'precedent', 'رویه‌ی قضایی پیشین', '🏛️'],
        ['type', 'stipulate', 'به‌صراحت شرط کردن', '✍️'],
        ['type', 'ratification', 'تصویب نهایی معاهده', '✅'],
      ],
    }),

    activity(
      U,
      'sort-legal',
      'sortit',
      meta(
        'نقش عبارت‌های حقوقی',
        'هر جمله را بر اساس نقش ساختار حقوقی آن دسته‌بندی کن.',
        ['grammar', 'en-c22-legal-structures'],
        1,
        3,
      ),
      {
        instruction: 'این بند حقوقی چه نقشی دارد؟',
        buckets: [
          { id: 'obligation', label: 'الزام (shall)', emoji: '🔒' },
          { id: 'condition', label: 'شرط و استناد (subject to / pursuant to)', emoji: '📑' },
          {
            id: 'override',
            label: 'تقابل و حفظ حق (notwithstanding / without prejudice)',
            emoji: '🛡️',
          },
        ],
        items: cards('c', [
          [
            'The supplier shall deliver all goods within fourteen days.',
            'obligation',
            'تأمین‌کننده مکلف است همه‌ی کالاها را ظرف چهارده روز تحویل دهد.',
          ],
          [
            'Approval is subject to independent financial audit.',
            'condition',
            'تأییدیه مشروط به حسابرسی مالی مستقل است.',
          ],
          [
            'Notwithstanding Clause 6, confidential records remain protected.',
            'override',
            'علی‌رغم بند ۶، اسناد محرمانه همچنان محفوظ می‌مانند.',
          ],
          [
            'No party shall assign this agreement without written consent.',
            'obligation',
            'هیچ‌یک از طرفین حق واگذاری این قرارداد بدون رضایت کتبی را ندارد.',
          ],
          [
            'Pursuant to Article 9, the appeal was lodged in May.',
            'condition',
            'به موجب ماده‌ی ۹، تجدیدنظرخواهی در ماه مه ثبت شد.',
          ],
          [
            'The offer is made without prejudice to our statutory rights.',
            'override',
            'این پیشنهاد بدون لطمه به حقوق قانونی ما ارائه می‌شود.',
          ],
          [
            'The board shall convene at least four times each year.',
            'obligation',
            'هیئت‌مدیره مکلف است دست‌کم چهار بار در سال تشکیل جلسه دهد.',
          ],
          [
            'Access to the archive is subject to security clearance.',
            'condition',
            'دسترسی به بایگانی مشروط به تأییدیه‌ی امنیتی است.',
          ],
          [
            'Notwithstanding prior practice, strict deadlines now govern.',
            'override',
            'علی‌رغم رویه‌ی پیشین، اکنون مهلت‌های سخت‌گیرانه حاکم است.',
          ],
          [
            'Pursuant to the new ordinance, licences expire annually.',
            'condition',
            'به موجب آیین‌نامه‌ی جدید، مجوزها سالانه منقضی می‌شوند.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-legal',
      'gapfill',
      meta(
        'ساختارهای حقوقی',
        'عبارت حقوقی درست را در بند قرارداد یا قانون انتخاب کن.',
        ['grammar', 'en-c22-legal-structures'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The licensee ___ maintain accurate records for five years.',
            'shall',
            [
              ['might', 'در متن قرارداد، الزام قانونی با shall بیان می‌شود نه احتمال (might).'],
              ['shall to', 'بعد از فعل کمکی shall حرف to نمی‌آید.'],
              ['is shall', 'shall خود فعل کمکی است و با is ترکیب نمی‌شود.'],
            ],
            'دارنده‌ی مجوز مکلف است سوابق دقیق را به مدت پنج سال نگهداری کند.',
          ),
          g(
            'g2',
            '___ Clause 14, the parties agree to resolve disputes by arbitration.',
            'Pursuant to',
            [
              ['Pursuant', 'این عبارت ثابت همیشه با حرف اضافه‌ی to می‌آید: Pursuant to.'],
              ['Pursuant of', 'حرف اضافه‌ی درست after pursuant، کلمه‌ی to است نه of.'],
              ['Whereas', 'Whereas با جمله‌ی کامل می‌آید، نه تنها یک گروه اسمی (Clause 14).'],
            ],
            'به موجب بند ۱۴، طرفین توافق می‌کنند اختلافات را از راه داوری حل کنند.',
          ),
          g(
            'g3',
            '___ the late filing, the court agreed to hear the petition.',
            'Notwithstanding',
            [
              ['Notwithstanding of', 'بعد از notwithstanding حرف اضافه‌ی of نمی‌آید.'],
              ['Subject to', 'Subject to یعنی «مشروط به»، که با معنای تقابل اینجا نمی‌خواند.'],
              ['Whereas', 'Whereas به جمله‌ی کامل با فعل نیاز دارد.'],
            ],
            'با وجود ثبت دیرهنگام، دادگاه پذیرفت به دادخواست رسیدگی کند.',
          ),
          g(
            'g4',
            'The treaty enters into force ___ ratification by at least twenty states.',
            'subject to',
            [
              ['subject of', 'عبارت حقوقی به معنای «مشروط به» همیشه subject to است.'],
              [
                'without prejudice',
                'اینجا شرط لازم‌الاجرا شدن مطرح است و علاوه بر آن to جا افتاده است.',
              ],
              ['pursuant', 'هم معنا متفاوت است و هم حرف اضافه‌ی to ندارد.'],
            ],
            'این معاهده مشروط به تصویب نهایی دست‌کم بیست کشور لازم‌الاجرا می‌شود.',
          ),
          g(
            'g5',
            'This interim payment is offered ___ to either party’s legal claims.',
            'without prejudice',
            [
              ['without prejudicing', 'اصطلاح ثابت حقوقی without prejudice to است.'],
              ['no prejudice', 'شکل حقوقی استاندارد without prejudice to است.'],
              ['notwithstanding', 'notwithstanding قبل از to نمی‌آید.'],
            ],
            'این پرداخت موقت بدون لطمه به ادعاهای حقوقی هر یک از طرفین ارائه می‌شود.',
          ),
          g(
            'g6',
            '___ the council holds statutory authority over zoning, it hereby enacts this rule.',
            'Whereas',
            [
              [
                'Notwithstanding',
                'اینجا مقدمه‌ی توافق‌نامه یا مصوبه است، نه تقابل؛ علاوه بر این جمله‌ی کامل داریم.',
              ],
              ['Pursuant to', 'Pursuant to با گروه اسمی می‌آید، نه جمله‌ی کامل.'],
              ['Subject to', 'Subject to حرف اضافه است و با گروه اسمی می‌آید.'],
            ],
            'نظر به اینکه شورا اختیار قانونی در منطقه‌بندی دارد، بدین‌وسیله این قاعده را تصویب می‌کند.',
          ),
          g(
            'g7',
            'Neither party ___ disclose trade secrets during or after the term.',
            'shall',
            [
              ['shall not', 'با وجود Neither در فاعل، نفی دوباره (shall not) نفی مضاعف می‌سازد.'],
              ['shalls', 'فعل کمکی shall هرگز s سوم‌شخص نمی‌گیرد.'],
              [
                'ought',
                'در متن قرارداد الزام دقیق با shall بیان می‌شود و علاوه بر آن ought نیاز به to دارد.',
              ],
            ],
            'هیچ‌یک از طرفین در طول دوره یا پس از آن نباید اسرار تجاری را فاش کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-nominal',
      'gapfill',
      meta(
        'فشردگی اسمی و the extent to which',
        'ساختار اسمی و مطابقت فعل را دقیق کامل کن.',
        ['grammar', 'en-c22-nominal-density'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The extent ___ municipal courts can review federal decrees remains disputed.',
            'to which',
            [
              ['to that', 'بعد از حرف اضافه (to) هرگز ضمیر موصولی that نمی‌آید؛ which لازم است.'],
              ['which', 'در عبارت ثابت the extent to which، حرف اضافه‌ی to ضروری است.'],
              ['of which', 'extent با حرف اضافه‌ی to می‌آید: to an extent → the extent to which.'],
            ],
            'میزانی که دادگاه‌های محلی می‌توانند فرمان‌های فدرال را بازبینی کنند همچنان مورد اختلاف است.',
          ),
          g(
            'g2',
            'The degree ___ regulators enforce safety standards varies across provinces.',
            'to which',
            [
              ['in which', 'با degree حرف اضافه‌ی to می‌آید: to a degree → the degree to which.'],
              ['that', 'بدون حرف اضافه‌ی to ساختار ناقص می‌ماند.'],
              ['to whom', 'whom برای انسان است، نه degree.'],
            ],
            'درجه‌ای که نهادهای ناظر معیارهای ایمنی را اجرا می‌کنند در استان‌ها متفاوت است.',
          ),
          g(
            'g3',
            'The systematic erosion of independent oversight bodies ___ alarmed jurists.',
            'has',
            [
              ['have', 'اسم هسته‌ی فاعل erosion (مفرد) است، نه bodies.'],
              ['are', 'هم مفرد است و هم با اسم مفعول alarmed فعل کمکی has لازم است.'],
              ['were', 'erosion مفرد است و جمله معلوم در حال کامل است.'],
            ],
            'فرسایش نظام‌مند نهادهای نظارتی مستقل، حقوقدانان را نگران کرده است.',
          ),
          g(
            'g4',
            'A ___ enacted transparency statute now binds all public contractors.',
            'newly',
            [
              ['new', 'برای توصیف اسم مفعول enacted قید لازم است: newly enacted.'],
              ['newness', 'newness اسم است و پیش از صفت وصفی enacted نمی‌آید.'],
              ['renew', 'renew فعل است و نقش قید ندارد.'],
            ],
            'قانون شفافیتِ تازه‌تصویب‌شده اکنون همه‌ی پیمانکاران دولتی را ملزم می‌کند.',
          ),
          g(
            'g5',
            'Public confidence depends, to a large ___, on visible accountability.',
            'extent',
            [
              ['size', 'هم‌نشینی ثابت رسمی to a large extent است، نه size.'],
              ['amount', 'با to a large از extent یا degree استفاده می‌کنیم.'],
              ['width', 'width برای ابعاد فیزیکی است، نه میزان انتزاعی.'],
            ],
            'اعتماد عمومی تا حد زیادی به پاسخ‌گویی ملموس بستگی دارد.',
          ),
          g(
            'g6',
            'The sudden ___ of long-standing trade tariffs triggered immediate litigation.',
            'repeal',
            [
              ['repealed', 'بعد از The sudden اسم لازم است، نه گذشته یا اسم مفعول.'],
              ['repealing', 'اسم دقیق و رسمی در نثر حقوقی the repeal of است.'],
              ['repeals', 'فعل یا جمع اینجا با a/the sudden همخوانی ندارد.'],
            ],
            'لغو ناگهانی تعرفه‌های تجاری دیرینه، بلافاصله دعاوی حقوقی برانگیخت.',
          ),
          g(
            'g7',
            'We must assess the extent to which these amendments ___ due process.',
            'safeguard',
            [
              ['safeguards', 'فاعل جمله‌واره these amendments (جمع) است؛ پس safeguard بدون s.'],
              ['safeguarding', 'بند موصولی به فعل اصلی صرف‌شده نیاز دارد.'],
              ['to safeguard', 'بعد از فاعل these amendments مصدر با to نمی‌آید.'],
            ],
            'باید ارزیابی کنیم که این اصلاحیه‌ها تا چه اندازه از دادرسی عادلانه صیانت می‌کنند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'نگارش بندهای حقوقی',
        'واژه‌ها را به ترتیب درست حقوقی بچین.',
        ['grammar', 'en-c22-legal-structures'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'علی‌رغم تأخیر، این توافق همچنان کاملاً لازم‌الاجرا باقی می‌ماند.',
            [
              'Notwithstanding',
              'the',
              'delay,',
              'the',
              'agreement',
              'remains',
              'fully',
              'binding.',
            ],
            { extra: ['of'] },
          ),
          sent('s2', 'پیمانکار مکلف است ظرف سی روز گزارش کتبی ارائه دهد.', [
            'The',
            'contractor',
            'shall',
            'submit',
            'a',
            'written',
            'report',
            'within',
            'thirty',
            'days.',
          ]),
          sent(
            's3',
            'میزانی که این قانون اعمال می‌شود همچنان محل بحث است.',
            ['The', 'extent', 'to', 'which', 'this', 'statute', 'applies', 'remains', 'contested.'],
            { extra: ['that'] },
          ),
          sent('s4', 'به موجب ماده‌ی ۵، همه‌ی اختلافات به داوری ارجاع می‌شوند.', [
            'Pursuant',
            'to',
            'Article',
            '5,',
            'all',
            'disputes',
            'go',
            'to',
            'arbitration.',
          ]),
          sent('s5', 'تصویب نهایی مشروط به بازبینی پارلمانی است.', [
            'Final',
            'approval',
            'is',
            'subject',
            'to',
            'parliamentary',
            'review.',
          ]),
          sent('s6', 'این پرداخت بدون لطمه به مطالبات آینده انجام می‌شود.', [
            'This',
            'payment',
            'is',
            'made',
            'without',
            'prejudice',
            'to',
            'future',
            'claims.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زبان حقوق', 'درست یا غلط؟', ['grammar', 'en-c22-legal-structures'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'در متن قرارداد، shall بیانگر الزام قانونی است نه صرفاً زمان آینده.', true),
          tf(
            'b2',
            'عبارت «Notwithstanding of the verdict» از نظر دستوری درست است.',
            false,
            'بعد از notwithstanding حرف اضافه‌ی of نمی‌آید.',
          ),
          tf('b3', 'در «the extent to which»، استفاده از that به جای which نادرست است.', true),
          tf(
            'b4',
            'در «The erosion of safeguards have accelerated»، فعل have درست است.',
            false,
            'اسم هسته erosion (مفرد) است؛ پس has accelerated درست است.',
          ),
          tf('b5', 'عبارت «without prejudice to» یعنی بدون لطمه به حقوق قانونی دیگر.', true),
          tf(
            'b6',
            'عبارت «Pursuant Clause 2» بدون حرف اضافه‌ی to درست است.',
            false,
            'شکل درست همیشه Pursuant to است.',
          ),
          tf('b7', 'واژه‌ی repeal به معنای لغو رسمی یک قانون مصوب است.', true),
          tf(
            'b8',
            'Whereas در ابتدای قراردادها برای آوردن مقدمه‌ها با جمله‌ی کامل به کار می‌رود.',
            true,
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'مرور پیش‌نویس قرارداد',
        'با مشاور حقوقی درباره‌ی بندهای یک قرارداد بین‌المللی گفت‌وگو کن.',
        ['communication', 'c22-law'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'contract-review',
            title: 'جلسه‌ی بررسی قرارداد',
            emoji: '⚖️',
            setting: 'در دفتر حقوقی بندهای پیش‌نویس یک توافق‌نامه‌ی همکاری را بررسی می‌کنی.',
            turns: [
              say(
                'Ms Patel',
                'Clause 8 says the partner “will try to protect client data”. Is that strong enough?',
                'بند ۸ می‌گوید شریک «تلاش خواهد کرد از داده‌های مشتری محافظت کند». به نظرت کافی است؟',
              ),
              you(
                'No—we should stipulate that the partner shall safeguard all client data.',
                [
                  'No—we should stipulate that the partner might safeguards all client data.',
                  'در قرارداد الزام را با shall + فعل ساده بیان می‌کنیم، نه might safeguards.',
                ],
                [
                  'Yes, “will try” creates the strictest binding obligation in law.',
                  'will try الزام قطعی ایجاد نمی‌کند؛ برای تعهد حقوقی از shall استفاده می‌کنیم.',
                ],
              ),
              say(
                'Ms Patel',
                'Agreed. What if an earlier email promised a looser schedule?',
                'موافقم. اگر ایمیل قبلی زمان‌بندی آزادتر وعده داده باشد چه؟',
              ),
              you(
                'Let’s add that notwithstanding any prior correspondence, this agreement governs.',
                [
                  'Let’s add that notwithstanding of any prior correspondence, this agreement governs.',
                  'بعد از notwithstanding حرف اضافه‌ی of نمی‌آید.',
                ],
                [
                  'Let’s add that subject to any prior emails, we waive the whole contract.',
                  'این دقیقاً برعکس هدف ماست؛ می‌خواهیم این قرارداد بر مکاتبات قبلی غلبه داشته باشد.',
                ],
              ),
              say(
                'Ms Patel',
                'And should our interim settlement limit our right to arbitrate later?',
                'و آیا توافق موقت ما باید حق داوری آینده‌مان را محدود کند؟',
              ),
              you(
                'Not at all—state explicitly that it is offered without prejudice to future arbitration.',
                [
                  'Not at all—state that it is offered pursuant future arbitration.',
                  'هم حرف اضافه‌ی to افتاده و هم بدون لطمه به حق با without prejudice to بیان می‌شود.',
                ],
                [
                  'Yes, let’s ask the other side to repeal our constitutional mandate.',
                  'repeal برای لغو قانون است و ربطی به حفظ حق داوری در قرارداد ندارد.',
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
        'چالش: حقوق و حکمرانی',
        'همه‌ی آموخته‌های واحد دوم را بسنج.',
        ['vocabulary', 'c22-law'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'jurisdiction', 'حوزه‌ی قضایی، صلاحیت دادگاه', [
            'مسئولیت حقوقی و مالی',
            'رویه‌ی قضایی پیشین',
            'داوری خارج از دادگاه',
          ]),
          qs('c2', 'indemnify', 'جبران خسارت و مصون داشتن', [
            'لغو رسمی قانون',
            'چشم‌پوشی قانونی کردن از حق',
            'به قانون تبدیل و اجرا کردن',
          ]),
          q('c3', 'Which phrase means “in accordance with” in legal English?', 'pursuant to', [
            'notwithstanding',
            'without prejudice to',
            'whereas',
          ]),
          q(
            'c4',
            'The degree ___ the ordinance is enforced depends on local funding.',
            'to which',
            ['to that', 'in which', 'which'],
          ),
          q(
            'c5',
            'The rapid proliferation of new regulations ___ strained small agencies.',
            'has',
            ['have', 'are', 'were'],
          ),
          qs('c6', 'due process', 'دادرسی عادلانه و قانونی', [
            'حاکمیت ملی',
            'تصویب نهایی معاهده',
            'حق وتو، رد مصوبه',
          ]),
          q(
            'c7',
            'Which clause creates a binding legal obligation?',
            'The lessee shall insure the premises.',
            [
              'The lessee might insure the premises.',
              'The lessee shall insures the premises.',
              'The lessee is shall insuring the premises.',
            ],
          ),
          q('c8', '___ Clause 2, the warranty does not cover wilful damage.', 'Notwithstanding', [
            'Notwithstanding of',
            'Whereas',
            'Subject',
          ]),
        ],
      },
    ),
  ],
};
