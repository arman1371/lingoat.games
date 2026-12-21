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

const U = 'en-c2-1-modality';

const medicalList = vocabList(U, 'پزشکی و نظام سلامت', [
  ['prognosis', 'پیش‌آگهی بیماری', '🩺'],
  ['pathology', 'آسیب‌شناسی', '🔬'],
  ['biopsy', 'نمونه‌برداری بافتی', '🧪'],
  ['dosage', 'دُز و مقدار دارو', '💊'],
  ['triage', 'اولویت‌بندی بیماران (تریاژ)', '🚑'],
  ['palliative', 'تسکینی و مراقبتی', '🕊️'],
  ['protocol', 'شیوه‌نامه‌ی بالینی', '📋'],
  ['remission', 'فروکش کردن بیماری', '🌿'],
  ['subside', 'فرو نشستن (علائم)', '📉'],
  ['sterile', 'سترون و استریل', '🧼'],
  ['adverse', 'نامطلوب و زیان‌بار', '⚠️'],
  ['efficacy', 'اثربخشی درمانی', '✅'],
]);

const moodList = vocabList(U, 'وجه التزامی ثابت و افعال وجهی', [
  ['suffice', 'کافی بودن', '✋'],
  ['lest', 'مبادا که، از بیم آنکه', '🚨'],
  ['come what may', 'هرچه پیش آید', '🛡️'],
  ['heaven forbid', 'خدای ناکرده', '🙏'],
  ['so be it', 'باشد، هرچه بادا باد', '⚖️'],
  ['suffice it to say', 'همین بس که بگویم', '💬'],
  ['far be it from me', 'دور از من باد', '🙇'],
  ['lest we forget', 'مبادا فراموش کنیم', '🕯️'],
  ['might as well', 'حالا که این‌طور شد، بهتر است', '🤷'],
  ['non-negotiable', 'غیرقابل مذاکره', '🔒'],
  ['precaution', 'اقدام احتیاطی', '🧤'],
  ['conservative', 'محتاطانه (در درمان)', '🧭'],
]);

const all = [...medicalList, ...moodList];

export const modality: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-1',
    order: 6,
    title: 'Formulaic Mood',
    subtitle:
      'وجه التزامی ثابت (Suffice it to say، Lest) و ظرافت‌های وجهی (might as well، dare / need)',
    emoji: '📜',
    goals: [
      'عبارت‌های التزامی ثابت مثل Suffice it to say، Come what may و Lest we forget را دقیق به کار ببرم',
      'چرایی حذف -s سوم‌شخص و زمان در وجه التزامی ثابت را بشناسم',
      'از might as well، would rather have done و should happen to با ظرافت استفاده کنم',
      'کاربرد نیمه‌وجهی dare و need را در پرسش و نفی رسمی به کار ببرم',
    ],
    grammar: [
      'formulaic subjunctive expressions',
      'might as well / would rather have / dare & need',
    ],
    vocabFields: ['پزشکی و نظام سلامت', 'وجه التزامی ثابت و افعال وجهی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c21-medicine', {
      a: {
        title: 'پزشکی و نظام سلامت',
        description: 'واژگان بالینی، تشخیص و مراقبت درمانی.',
        words: medicalList,
      },
      b: {
        title: 'وجه التزامی ثابت و افعال وجهی',
        description: 'عبارت‌های ثابت التزامی و نشانه‌های احتیاط.',
        words: moodList,
      },
      listen: [
        'prognosis',
        'pathology',
        'biopsy',
        'dosage',
        'triage',
        'palliative',
        'lest',
        'suffice',
      ],
      spell: [
        ['unscramble', 'triage', 'اولویت‌بندی بیماران (تریاژ)', '🚑'],
        ['unscramble', 'biopsy', 'نمونه‌برداری بافتی', '🧪'],
        ['type', 'prognosis', 'پیش‌آگهی بیماری', '🩺'],
        ['type', 'pathology', 'آسیب‌شناسی', '🔬'],
        ['type', 'efficacy', 'اثربخشی درمانی', '✅'],
        ['type', 'subside', 'فرو نشستن (علائم)', '📉'],
      ],
    }),

    activity(
      U,
      'sort-modality',
      'sortit',
      meta(
        'التزامی ثابت یا ظرافت وجهی؟',
        'هر جمله را در دسته‌ی دستوری درست بگذار.',
        ['grammar', 'en-c21-formulaic-subjunctive'],
        1,
        3,
      ),
      {
        instruction: 'این جمله کدام ساختار را تمرین می‌دهد؟',
        buckets: [
          { id: 'subjunctive', label: 'وجه التزامی ثابت', emoji: '📜' },
          { id: 'modal', label: 'ظرافت وجهی / نیمه‌وجهی', emoji: '🎛️' },
        ],
        items: cards('c', [
          [
            'Suffice it to say, the biopsy came back clear.',
            'subjunctive',
            'همین بس که نمونه‌برداری پاک آمد.',
          ],
          [
            'Since the clinic is empty, we might as well run the scan now.',
            'modal',
            'چون کلینیک خلوت است، بهتر است اسکن را همین الان بگیریم.',
          ],
          [
            'Come what may, the trauma unit stays staffed overnight.',
            'subjunctive',
            'هرچه پیش آید، بخش تروما شبانه کادر دارد.',
          ],
          [
            'I would rather have consulted the neurologist yesterday.',
            'modal',
            'ترجیح می‌دادم دیروز با متخصص مغز و اعصاب مشورت کرده بودم.',
          ],
          [
            'Record every dose carefully, lest an error occur.',
            'subjunctive',
            'هر دُز را دقیق ثبت کن، مبادا خطایی رخ دهد.',
          ],
          [
            'Need we repeat the blood panel if the fever subsides?',
            'modal',
            'آیا اگر تب فرو بنشیند لازم است آزمایش خون را تکرار کنیم؟',
          ],
          [
            'Heaven forbid that another shortage hit the ward.',
            'subjunctive',
            'خدای ناکرده کمبود دیگری گریبان بخش را بگیرد.',
          ],
          [
            'Should you happen to feel dizzy, pause the infusion.',
            'modal',
            'اگر احیاناً سرگیجه حس کردید، تزریق را متوقف کنید.',
          ],
          [
            'If they insist on a transfer, so be it.',
            'subjunctive',
            'اگر بر انتقال اصرار دارند، باشد.',
          ],
          [
            'Dare I suggest a more conservative dosage?',
            'modal',
            'آیا جرئت دارم دُز محتاطانه‌تری پیشنهاد بدهم؟',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-subjunctive',
      'gapfill',
      meta(
        'عبارت‌های التزامی ثابت',
        'شکل دقیق وجه التزامی را در جای خالی بگذار.',
        ['grammar', 'en-c21-formulaic-subjunctive'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ it to say, the Phase 3 trial confirmed the drug’s efficacy.',
            'Suffice',
            [
              ['Suffices', 'در وجه التزامی ثابت -s سوم‌شخص نمی‌آید: Suffice it to say.'],
              ['Sufficed', 'این عبارت ثابت زمان گذشته نمی‌گیرد.'],
              ['Sufficing', 'شکل -ing در این عبارت ثابت نادرست است.'],
            ],
            'همین بس که بگویم کارآزمایی فاز ۳ اثربخشی دارو را تأیید کرد.',
          ),
          g(
            'g2',
            'The pharmacist double-checked the label lest a dosage error ___.',
            'occur',
            [
              ['occurs', 'بعد از lest در لحن رسمی شکل ساده‌ی التزامی می‌آید: occur.'],
              ['does not occur', 'lest خودش معنای منفی «مبادا» دارد و با نفی نمی‌آید.'],
              [
                'occurred',
                'بعد از lest شکل ساده‌ی فعل (یا should + فعل ساده) می‌آید، نه گذشته‌ی ساده.',
              ],
            ],
            'داروساز برچسب را دوباره بررسی کرد مبادا خطای دُز رخ دهد.',
          ),
          g(
            'g3',
            '___ what may, patient confidentiality remains non-negotiable.',
            'Come',
            [
              ['Comes', 'در عبارت ثابت التزامی Come what may فعل بدون s می‌آید.'],
              ['Coming', 'صفت فاعلی جای وجه التزامی را نمی‌گیرد.'],
              ['Whatever comes', 'در این جمله what may ادامه دارد؛ پس فقط Come درست است.'],
            ],
            'هرچه پیش آید، محرمانگی بیمار غیرقابل مذاکره می‌ماند.',
          ),
          g(
            'g4',
            'Heaven ___ that a power cut strike during surgery.',
            'forbid',
            [
              ['forbids', 'در دعای ثابت التزامی Heaven forbid هیچ -s سوم‌شخصی نمی‌آید.'],
              ['forbade', 'زمان گذشته در این عبارت ثابت نادرست است.'],
              ['forbidding', 'شکل -ing اینجا ساختار جمله را می‌شکند.'],
            ],
            'خدای ناکرده هنگام جراحی برق قطع شود.',
          ),
          g(
            'g5',
            'If the ethics board requires another month of review, ___.',
            'so be it',
            [
              ['so is it', 'عبارت ثابت التزامی so be it است، نه is.'],
              ['so it be', 'ترتیب ثابت واژه‌ها so be it است.'],
              ['be it so much', 'much در این عبارت ثابت جا ندارد.'],
            ],
            'اگر کمیته‌ی اخلاق یک ماه بررسی بیشتر بخواهد، باشد.',
          ),
          g(
            'g6',
            '___ we forget, routine antibiotics did not exist a century ago.',
            'Lest',
            [
              ['Unless', 'عبارت ثابت یادآوری Lest we forget است (مبادا فراموش کنیم).'],
              ['Lest not', 'lest خودش منفی است و با not جمع نمی‌شود.'],
              ['Least', 'least به معنای «کمترین» است، نه «مبادا».'],
            ],
            'مبادا فراموش کنیم که یک قرن پیش آنتی‌بیوتیک‌های معمولی وجود نداشتند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-modals',
      'gapfill',
      meta(
        'ظرافت‌های وجهی و نیمه‌وجهی',
        'ساختار وجهی درست را انتخاب کن.',
        ['grammar', 'en-c21-modal-subtlety'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The lab technician is still here, so we ___ run the control sample tonight.',
            'might as well',
            [
              ['might as well to', 'بعد از might as well مصدر بدون to می‌آید.'],
              ['might so well', 'عبارت ثابت might as well (یا may as well) است.'],
              ['would as well', 'فعل وجهی این ساختار may یا might است، نه would.'],
            ],
            'تکنسین آزمایشگاه هنوز اینجاست، پس بهتر است نمونه‌ی شاهد را همین امشب آزمایش کنیم.',
          ),
          g(
            'g2',
            'The surgeon would rather ___ the full pathology report before operating.',
            'have seen',
            [
              [
                'saw',
                'برای ترجیح یا حسرت درباره‌ی گذشته‌ی همان فاعل، would rather have + اسم مفعول می‌آید.',
              ],
              ['to have seen', 'بعد از would rather حرف to نمی‌آید.'],
              ['have saw', 'اسم مفعول see می‌شود seen، نه saw.'],
            ],
            'جراح ترجیح می‌داد پیش از عمل گزارش کامل آسیب‌شناسی را دیده بود.',
          ),
          g(
            'g3',
            '___ you happen to notice a rash, discontinue the ointment immediately.',
            'Should',
            [
              ['If should', 'وقتی شرط وارونه می‌شود، if حذف می‌شود و Should اول جمله می‌آید.'],
              ['Would', 'برای احتمال کم در شرط رسمیِ وارونه Should … happen to می‌آید.'],
              ['Might', 'Might با happen to در شرط وارونه به کار نمی‌رود.'],
            ],
            'اگر احیاناً متوجه جوش پوستی شدید، پماد را فوراً قطع کنید.',
          ),
          g(
            'g4',
            '___ I remind the committee that sterile protocol saves lives?',
            'Need',
            [
              ['Need to', 'در کاربرد نیمه‌وجهیِ پرسشی، Need بدون to جلوی فاعل می‌آید.'],
              ['Needs', 'فعل نیمه‌وجهی -s سوم‌شخص نمی‌گیرد و فاعل اینجا I است.'],
              ['Do need', 'در پرسش عادی با do باید گفت Do I need to remind…'],
            ],
            'آیا لازم است به کمیته یادآوری کنم که شیوه‌نامه‌ی استریل جان انسان‌ها را نجات می‌دهد؟',
          ),
          g(
            'g5',
            '___ I suggest we postpone discharge until the fever fully subsides?',
            'Dare',
            [
              ['Dare to', 'در کاربرد نیمه‌وجهی پرسشی، Dare بدون to می‌آید: Dare I suggest…'],
              ['Daring', 'اینجا فعل کمکی نیمه‌وجهی Dare لازم است.'],
              ['May dare', 'دو فعل وجهی کنار هم قرار نمی‌گیرند.'],
            ],
            'آیا جرئت دارم پیشنهاد بدهم ترخیص را تا فرونشستن کامل تب به تعویق بیندازیم؟',
          ),
          g(
            'g6',
            'You ___ bother repeating the scan; the baseline image is crystal clear.',
            'needn’t',
            [
              ['needn’t to', 'بعد از شکل نیمه‌وجهی needn’t حرف to نمی‌آید.'],
              ['don’t need', 'با don’t need باید to بیاید (don’t need to bother).'],
              ['aren’t need', 'need با فعل be منفی نمی‌شود.'],
            ],
            'نیازی نیست به خودتان زحمت تکرار اسکن بدهید؛ تصویر پایه کاملاً واضح است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با وجه التزامی و وجهی',
        'واژه‌ها را به ترتیب دقیق کنار هم بگذار.',
        ['grammar', 'en-c21-modal-subtlety'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'همین بس که بگویم بیمار اکنون در مرحله‌ی فروکش بیماری است.',
            ['Suffice', 'it', 'to', 'say,', 'the', 'patient', 'is', 'now', 'in', 'remission.'],
            { extra: ['Suffices'] },
          ),
          sent(
            's2',
            'هر دُز را ثبت کن مبادا اشتباهی رخ دهد.',
            ['Record', 'every', 'dose,', 'lest', 'a', 'mistake', 'occur.'],
            { extra: ['occurs'] },
          ),
          sent(
            's3',
            'حالا که اینجا هستیم بهتر است پرونده‌ها را بررسی کنیم.',
            [
              'Since',
              'we',
              'are',
              'here,',
              'we',
              'might',
              'as',
              'well',
              'review',
              'the',
              'charts.',
            ],
            { extra: ['to'] },
          ),
          sent('s4', 'ترجیح می‌دادم پیش از تصمیم با پزشک مشورت کرده بودم.', [
            'I',
            'would',
            'rather',
            'have',
            'consulted',
            'the',
            'doctor',
            'before',
            'deciding.',
          ]),
          sent('s5', 'اگر احیاناً علائم برگشتند، فوراً با بخش تماس بگیرید.', [
            'Should',
            'symptoms',
            'happen',
            'to',
            'return,',
            'call',
            'the',
            'ward',
            'at',
            'once.',
          ]),
          sent('s6', 'آیا لازم است دوباره یادآوری کنیم که شرایط استریل حیاتی است؟', [
            'Need',
            'we',
            'repeat',
            'that',
            'sterile',
            'conditions',
            'are',
            'vital?',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز وجه التزامی و افعال وجهی',
        'درست یا غلط؟',
        ['grammar', 'en-c21-formulaic-subjunctive'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Suffice it to say, the treatment worked.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Lest we don’t forget the lessons.» از نظر دستوری درست است.',
            false,
            'lest خودش معنای منفی «مبادا» دارد؛ پس Lest we forget درست است.',
          ),
          tf('b3', 'بعد از «might as well» فعل به‌صورت مصدر بدون to می‌آید.', true),
          tf(
            'b4',
            'جمله‌ی «Need we to check the dosage again?» در کاربرد نیمه‌وجهی درست است.',
            false,
            'وقتی Need جلوی فاعل می‌آید بدون to است: Need we check…',
          ),
          tf(
            'b5',
            '«would rather have + اسم مفعول» ترجیح یا حسرت درباره‌ی گذشته را بیان می‌کند.',
            true,
          ),
          tf(
            'b6',
            'عبارت درست «Suffices it to say» با s در پایان فعل است.',
            false,
            'وجه التزامی ثابت بدون s است: Suffice it to say.',
          ),
          tf('b7', '«Should you happen to…» یک شرط رسمی برای احتمالی کم است.', true),
          tf(
            'b8',
            'واژه‌ی «remission» در پزشکی یعنی وخیم‌تر شدن ناگهانی بیماری.',
            false,
            'remission یعنی فروکش کردن یا بهبود موقت/کامل علائم بیماری.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست بالینی بخش داخلی',
        'با پزشک ارشد درباره‌ی شیوه‌نامه‌ی درمان و نتیجه‌ی نمونه‌برداری گفت‌وگو کن.',
        ['communication', 'c21-medicine'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'ward-round',
            title: 'بازبینی پرونده‌ی بیمار',
            emoji: '🩺',
            setting:
              'در جلسه‌ی صبحگاهی بیمارستان با پزشک سرپرست درباره‌ی برنامه‌ی درمان یک بیمار بحث می‌کنی.',
            turns: [
              say(
                'Dr Patel',
                'Did the pathology lab finally confirm the biopsy results from Tuesday?',
                'آزمایشگاه آسیب‌شناسی بالاخره نتیجه‌ی نمونه‌برداری سه‌شنبه را تأیید کرد؟',
              ),
              you(
                'Suffice it to say, the findings were benign and the prognosis is encouraging.',
                [
                  'Suffices it to say, the findings were benign and the prognosis is encouraging.',
                  'در وجه التزامی ثابت، Suffice بدون -s می‌آید.',
                ],
                [
                  'Sufficed it to say, the findings were benign and the prognosis is encouraging.',
                  'این عبارت ثابت شکل گذشته نمی‌گیرد.',
                ],
              ),
              say(
                'Dr Patel',
                'Good. Since the pharmacy is still open, should we adjust her evening dosage now?',
                'خوب است. چون داروخانه هنوز باز است، دُز عصر او را همین الان تنظیم کنیم؟',
              ),
              you(
                'Yes, we might as well update the chart now, lest any confusion occur at handover.',
                [
                  'Yes, we might as well to update the chart now, lest any confusion occur at handover.',
                  'بعد از might as well مصدر بدون to می‌آید.',
                ],
                [
                  'Yes, we might as well update the chart now, lest any confusion doesn’t occur.',
                  'lest خودش معنای منفی دارد و با نفی نمی‌آید.',
                ],
              ),
              say(
                'Dr Patel',
                'What should we tell her family to watch for once she is discharged?',
                'به خانواده‌اش چه بگوییم که پس از ترخیص مراقبش باشند؟',
              ),
              you(
                'Should she happen to develop a fever, they must contact triage immediately.',
                [
                  'If should she happen to develop a fever, they must contact triage immediately.',
                  'در شرط وارونه if حذف می‌شود و Should اول جمله می‌آید.',
                ],
                [
                  'Should she happens to develop a fever, they must contact triage immediately.',
                  'بعد از Should فعل ساده می‌آید: happen.',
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
        'چالش: وجه التزامی ثابت و وجهی‌ها',
        'همه‌ی واژگان پزشکی و ساختارهای این درس را بسنج.',
        ['vocabulary', 'c21-medicine'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'prognosis', 'پیش‌آگهی بیماری', [
            'نمونه‌برداری بافتی',
            'اولویت‌بندی بیماران',
            'مقدار دارو',
          ]),
          qs('c2', 'palliative', 'تسکینی و مراقبتی', [
            'سترون و استریل',
            'نامطلوب و زیان‌بار',
            'غیرقابل مذاکره',
          ]),
          q('c3', '___ it to say that early triage prevented overcrowding.', 'Suffice', [
            'Suffices',
            'Sufficed',
            'Sufficing',
          ]),
          q('c4', 'Verify the allergy sheet twice, ___ an adverse reaction occur.', 'lest', [
            'least',
            'unless',
            'lest not',
          ]),
          qs('c5', 'efficacy', 'اثربخشی درمانی', [
            'فروکش کردن بیماری',
            'آسیب‌شناسی',
            'اقدام احتیاطی',
          ]),
          q(
            'c6',
            'I would rather ___ the specialist before signing the consent form.',
            'have asked',
            ['asked', 'to have asked', 'have ask'],
          ),
          qs('c7', 'adverse', 'نامطلوب و زیان‌بار', ['محتاطانه', 'کافی', 'آرام']),
          q('c8', '___ we delay the discharge if her vitals remain stable?', 'Need', [
            'Need to',
            'Needs',
            'Do need',
          ]),
        ],
      },
    ),
  ],
};
