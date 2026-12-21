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

const U = 'en-c1-2-it-there';

const medicalList = vocabList(U, 'پزشکی، تشخیص و درمان', [
  ['clinician', 'پزشک بالینی', '🩺'],
  ['diagnosis', 'تشخیص بیماری', '📋'],
  ['immunity', 'ایمنی بدن', '🛡️'],
  ['allergen', 'ماده‌ی حساسیت‌زا', '🌾'],
  ['supplement', 'مکمل غذایی', '💊'],
  ['antibiotic', 'آنتی‌بیوتیک', '🧫'],
  ['toxicity', 'سمیت', '☣️'],
  ['fatigue', 'خستگی مفرط', '😴'],
  ['strain', 'سویه‌ی ویروس یا باکتری', '🦠'],
  ['dosage', 'دُز، مقدار مصرف دارو', '⚖️'],
  ['metabolism', 'سوخت‌وساز بدن', '🔥'],
  ['deficiency', 'کمبود ویتامین یا ماده', '📉'],
]);

const careList = vocabList(U, 'مراقبت، تغذیه و ارزیابی بالینی', [
  ['nutritionist', 'متخصص تغذیه', '🥗'],
  ['deem', 'تلقی کردن، دانستن (رسمی)', '🧐'],
  ['refrigerate', 'در یخچال نگه داشتن', '❄️'],
  ['monitor', 'پایش و کنترل کردن', '📈'],
  ['fast', 'ناشتا ماندن، روزه گرفتن', '⏳'],
  ['chart', 'پرونده‌ی بالینی بیمار', '🗂️'],
  ['relief', 'تسکین درد یا علائم', '🌿'],
  ['mild', 'خفیف', '🌤️'],
  ['vacant', 'خالی، آزاد (تخت یا اتاق)', '🛏️'],
  ['unwise', 'غیرعاقلانه', '⚠️'],
  ['gut', 'دستگاه گوارش، روده', '🫀'],
  ['vaccine', 'واکسن', '💉'],
]);

const all = [...medicalList, ...careList];

export const itThere: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 5,
    title: 'Preparatory It & There',
    subtitle:
      'ساختارهای مقدماتی it و وجودی there: find it + صفت + to/that، take it for granted، There appears to be و There being…',
    emoji: '🩺',
    goals: [
      'با find/make/consider/owe it + صفت/اسم + to/that جمله‌های طبیعی و دقیق بسازم',
      'عبارت‌های ثابت take it for granted that و see to it that را درست به کار ببرم',
      'ساختارهای There appears/seems to be و There is no point -ing را با مطابقت درست بسازم',
      'از There comes a time when و بند رسمی There being… در متن‌های علمی و پزشکی استفاده کنم',
    ],
    grammar: [
      'preparatory it: find/make/consider/owe it + adj/noun + to/that, take it for granted, see to it that',
      'existential there: There appears/seems to be, There is no point/use -ing, There comes a time when, There being…',
    ],
    vocabFields: ['پزشکی، تشخیص و درمان', 'مراقبت، تغذیه و ارزیابی بالینی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'medicine-nutrition', {
      a: {
        title: 'پزشکی، تشخیص و درمان',
        description: 'واژگان تخصصی بالینی و سلامت.',
        words: medicalList,
      },
      b: {
        title: 'مراقبت، تغذیه و ارزیابی بالینی',
        description: 'واژگان تغذیه و مراقبت‌های درمانی.',
        words: careList,
      },
      listen: [
        'clinician',
        'diagnosis',
        'allergen',
        'supplement',
        'toxicity',
        'fatigue',
        'metabolism',
        'deficiency',
      ],
      spell: [
        ['unscramble', 'allergen', 'ماده‌ی حساسیت‌زا', '🌾'],
        ['unscramble', 'fatigue', 'خستگی مفرط', '😴'],
        ['type', 'diagnosis', 'تشخیص بیماری', '📋'],
        ['type', 'clinician', 'پزشک بالینی', '🩺'],
        ['type', 'deficiency', 'کمبود ویتامین یا ماده', '📉'],
        ['type', 'dosage', 'دُز، مقدار مصرف دارو', '⚖️'],
      ],
    }),

    activity(
      U,
      'sort-it-there',
      'sortit',
      meta(
        'ساختار مقدماتی it یا وجودی there؟',
        'تشخیص بده هر جمله بر پایه‌ی it مقدماتی ساخته شده یا there وجودی.',
        ['grammar', 'en-c12-preparatory-it'],
        1,
        3,
      ),
      {
        instruction: 'در این جمله کدام ساختار مقدماتی به کار رفته است؟',
        buckets: [
          { id: 'prep-it', label: 'مقدماتی it', emoji: '📌' },
          { id: 'exist-there', label: 'وجودی there', emoji: '📍' },
        ],
        items: cards('c', [
          [
            'Clinicians find it essential to monitor iron deficiency.',
            'prep-it',
            'پزشکان بالینی پایش کمبود آهن را ضروری می‌دانند.',
          ],
          [
            'There appear to be two distinct strains in the samples.',
            'exist-there',
            'به نظر می‌رسد دو سویه‌ی متمایز در نمونه‌ها وجود دارد.',
          ],
          [
            'Many shoppers take it for granted that herbal supplements are safe.',
            'prep-it',
            'بسیاری از خریداران ایمن بودن مکمل‌های گیاهی را مسلم فرض می‌کنند.',
          ],
          [
            'There is no point taking antibiotics for a viral cough.',
            'exist-there',
            'مصرف آنتی‌بیوتیک برای سرفه‌ی ویروسی فایده‌ای ندارد.',
          ],
          [
            'Clear labelling makes it easier to avoid hidden allergens.',
            'prep-it',
            'برچسب‌گذاری شفاف پرهیز از مواد حساسیت‌زای پنهان را آسان‌تر می‌کند.',
          ],
          [
            'There being no vacant beds, the ward transferred two patients.',
            'exist-there',
            'از آنجا که تخت خالی نبود، بخش دو بیمار را منتقل کرد.',
          ],
          [
            'Please see to it that the vaccines stay refrigerated.',
            'prep-it',
            'لطفاً اطمینان حاصل کنید که واکسن‌ها در یخچال بمانند.',
          ],
          [
            'There comes a time when rest helps more than extra training.',
            'exist-there',
            'زمانی می‌رسد که استراحت بیشتر از تمرین اضافه کمک می‌کند.',
          ],
          [
            'We owe it to our patients to explain every dosage clearly.',
            'prep-it',
            'در قبال بیمارانمان وظیفه داریم مقدار مصرف هر دارو را روشن توضیح دهیم.',
          ],
          [
            'There seems to be a close link between gut bacteria and immunity.',
            'exist-there',
            'به نظر می‌رسد پیوند نزدیکی میان باکتری‌های روده و ایمنی وجود دارد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-it',
      'gapfill',
      meta(
        'ساختار مقدماتی it',
        'ضمیر it و دنباله‌ی دقیق را پس از find، make، consider و عبارت‌های ثابت انتخاب کن.',
        ['grammar', 'en-c12-preparatory-it'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Nutritionists consider ___ unwise to eliminate whole food groups without a diagnosis.',
            'it',
            [
              ['that', 'پیش از صفت + مصدر (unwise to…) ضمیر مقدماتی it می‌آید، نه that.'],
              ['this', 'در الگوی consider + مفعول مقدماتی + صفت + to، همیشه it به کار می‌رود.'],
              ['there', 'there برای وجود داشتن است؛ اینجا مفعول مقدماتی it لازم است.'],
            ],
            'متخصصان تغذیه حذف کامل گروه‌های غذایی بدون تشخیص را غیرعاقلانه می‌دانند.',
          ),
          g(
            'g2',
            'Modern blood tests make ___ to detect vitamin deficiency far earlier.',
            'it possible',
            [
              [
                'possible',
                'در انگلیسی بعد از make پیش از مصدر (to detect) نمی‌توان it را حذف کرد.',
              ],
              ['that possible', 'ضمیر مقدماتی استاندارد it است: make it possible to…'],
              ['it possibly', 'بعد از make it صفت می‌آید (possible)، نه قید.'],
            ],
            'آزمایش‌های خون مدرن تشخیص بسیار زودتر کمبود ویتامین را ممکن می‌سازند.',
          ),
          g(
            'g3',
            'Patients often take it ___ that clean drinking water is always available.',
            'for granted',
            [
              ['as granted', 'عبارت ثابت take it for granted است، نه as granted.'],
              ['for grant', 'در این اصطلاح اسم مفعول granted می‌آید.'],
              ['to granted', 'حرف اضافه‌ی درست for است: take it for granted.'],
            ],
            'بیماران اغلب در دسترس بودن همیشگی آب آشامیدنی پاک را مسلم فرض می‌کنند.',
          ),
          g(
            'g4',
            'The head nurse will see ___ that every patient’s chart is updated before midnight.',
            'to it',
            [
              ['it', 'عبارت ثابت see to it that است؛ بدون حرف اضافه‌ی to نادرست است.'],
              ['for it', 'حرف اضافه‌ی ثابت این عبارت to است: see to it that.'],
              ['to that', 'پیش از بند that باید ضمیر it بیاید: see to it that.'],
            ],
            'سرپرستار اطمینان حاصل خواهد کرد که پرونده‌ی هر بیمار پیش از نیمه‌شب به‌روزرسانی شود.',
          ),
          g(
            'g5',
            'We owe ___ to ourselves to protect our sleep and metabolism.',
            'it',
            [
              ['that', 'الگوی ثابت owe it to + شخص + to + فعل است.'],
              ['this', 'ضمیر مقدماتی در این ساختار همیشه it است.'],
              ['us', 'مفعول مقدماتی it پیش از to ourselves می‌آید.'],
            ],
            'در قبال خودمان وظیفه داریم از خواب و سوخت‌وسازمان محافظت کنیم.',
          ),
          g(
            'g6',
            'Older patients greatly appreciate ___ when clinicians avoid dense jargon.',
            'it',
            [
              ['them', 'منظور خود موقعیت (when clinicians…) است؛ پس appreciate it when لازم است.'],
              ['that', 'با بند زمانی/شرطی when یا if بعد از appreciate ضمیر it می‌آید.'],
              ['there', 'there اینجا نقش دستوری ندارد.'],
            ],
            'بیماران سالمند خیلی قدردانی می‌کنند وقتی پزشکان از اصطلاحات پیچیده پرهیز کنند.',
          ),
          g(
            'g7',
            'The ethics panel deemed it ___ to halt the trial after mild toxicity appeared.',
            'prudent',
            [
              ['prudently', 'در الگوی deem it + صفت + to صفت لازم است، نه قید.'],
              ['prudence', 'prudence اسم است؛ اینجا صفت prudent دقیق است.'],
              ['to prudent', 'پیش از صفت to نمی‌آید.'],
            ],
            'هیئت اخلاق پس از بروز سمیت خفیف، توقف کارآزمایی را عاقلانه دانست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-there',
      'gapfill',
      meta(
        'ساختارهای وجودی there',
        'مطابقت فعل، شکل -ing و بند رسمی There being را تمرین کن.',
        ['grammar', 'en-c12-existential-there'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'There ___ to be several unexpected allergens in the imported sauce.',
            'appear',
            [
              [
                'appears',
                'اسم بعد از to be جمع است (several unexpected allergens)؛ پس appear بدون s.',
              ],
              [
                'is appearing',
                'appear در این معنای حالتی استمراری نمی‌شود و فاعل واقعی هم جمع است.',
              ],
              ['appeared to being', 'بعد از to شکل ساده‌ی be می‌آید، نه being.'],
            ],
            'به نظر می‌رسد چندین ماده‌ی حساسیت‌زای غیرمنتظره در سس وارداتی وجود دارد.',
          ),
          g(
            'g2',
            'There is no point ___ expensive supplements without checking your iron levels first.',
            'buying',
            [
              ['to buy', 'بعد از There is no point همیشه شکل -ing می‌آید، نه مصدر با to.'],
              ['buy', 'فعل ساده بدون -ing بعد از no point نادرست است.'],
              ['bought', 'اسم مفعول اینجا معنا نمی‌دهد؛ ساختار There is no point + -ing است.'],
            ],
            'خرید مکمل‌های گران بدون بررسی اولیه‌ی سطح آهن فایده‌ای ندارد.',
          ),
          g(
            'g3',
            '___ no signs of toxicity, the clinicians cleared the vaccine for phase three.',
            'There being',
            [
              [
                'It being',
                'برای بیان نبودن/وجود داشتن در بند وصفی از There being استفاده می‌کنیم، نه It being.',
              ],
              [
                'There is',
                'دو جمله‌ی مستقل با ویرگول به هم وصل نمی‌شوند؛ بند وصفی There being لازم است.',
              ],
              ['Being there', 'ترتیب ثابت بند وصفی وجودی There being است.'],
            ],
            'از آنجا که نشانه‌ای از سمیت نبود، پزشکان واکسن را برای مرحله‌ی سوم تأیید کردند.',
          ),
          g(
            'g4',
            'There ___ a point in recovery when gentle walking helps more than bed rest.',
            'comes',
            [
              ['come', 'a point مفرد است؛ پس فعل مفرد comes لازم است.'],
              ['is coming', 'برای بیان قاعده‌ی کلی، حال ساده‌ی There comes a point طبیعی‌تر است.'],
              ['coming', 'جمله به فعل صرف‌شده نیاز دارد.'],
            ],
            'در دوران نقاهت نقطه‌ای می‌رسد که پیاده‌روی ملایم بیشتر از استراحت مطلق کمک می‌کند.',
          ),
          g(
            'g5',
            'There is no use ___ about side effects before reading the dosage leaflet.',
            'panicking',
            [
              ['to panic', 'بعد از There is no use شکل -ing می‌آید: panicking.'],
              ['panic', 'بعد از no use فعل ساده نمی‌آید.'],
              ['panicked', 'اسم مفعول در این ساختار نادرست است.'],
            ],
            'وحشت کردن از عوارض جانبی پیش از خواندن بروشور مقدار مصرف فایده‌ای ندارد.',
          ),
          g(
            'g6',
            'There ___ to be a clear link between chronic fatigue and poor sleep.',
            'seems',
            [
              ['seem', 'a clear link مفرد است؛ پس seems با s لازم است.'],
              ['is seeming', 'seem فعل حالتی است و استمراری نمی‌شود.'],
              ['seems being', 'بعد از seems مصدر با to می‌آید: seems to be.'],
            ],
            'به نظر می‌رسد پیوند روشنی میان خستگی مزمن و بدخوابی وجود دارد.',
          ),
          g(
            'g7',
            'There is no need ___ before this particular cholesterol test.',
            'to fast',
            [
              [
                'fasting',
                'برخلاف no point / no use، بعد از There is no need مصدر با to می‌آید: to fast.',
              ],
              ['fast', 'بعد از no need حرف to لازم است.'],
              ['of fasting', 'ساختار طبیعی There is no need to + فعل ساده است.'],
            ],
            'پیش از این آزمایش کلسترول خاص نیازی به ناشتا ماندن نیست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با it و there',
        'واژه‌ها را مرتب کن تا جمله‌ای دقیق و بالینی بسازی.',
        ['grammar', 'en-c12-preparatory-it'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'بیماران پایبندی به رژیم‌های سخت‌گیرانه را دشوار می‌یابند.',
            ['Patients', 'find', 'it', 'hard', 'to', 'follow', 'strict', 'diets.'],
            { extra: ['that'] },
          ),
          sent('s2', 'بسیاری از مردم سلامت خود را مسلم فرض می‌کنند.', [
            'Many',
            'people',
            'take',
            'it',
            'for',
            'granted',
            'that',
            'they',
            'are',
            'healthy.',
          ]),
          sent(
            's3',
            'لطفاً اطمینان حاصل کن که نمونه‌ها در یخچال بمانند.',
            ['Please', 'see', 'to', 'it', 'that', 'the', 'samples', 'stay', 'chilled.'],
            { extra: ['for'] },
          ),
          sent(
            's4',
            'مصرف آنتی‌بیوتیک برای سرماخوردگی ویروسی فایده‌ای ندارد.',
            ['There', 'is', 'no', 'point', 'taking', 'antibiotics', 'for', 'a', 'virus.'],
            { extra: ['to'] },
          ),
          sent(
            's5',
            'به نظر می‌رسد دو سویه‌ی متفاوت در منطقه وجود دارد.',
            ['There', 'appear', 'to', 'be', 'two', 'different', 'strains', 'locally.'],
            { extra: ['appears'] },
          ),
          sent('s6', 'از آنجا که تخت خالی نبود، درمانگاه او را منتقل کرد.', [
            'There',
            'being',
            'no',
            'vacant',
            'beds,',
            'the',
            'clinic',
            'transferred',
            'him.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز it و there', 'درست یا غلط؟', ['grammar', 'en-c12-existential-there'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «Clinicians find it vital to monitor dosage.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «I find difficult to avoid hidden sugar.» درست است.',
            false,
            'پس از find پیش از صفت + مصدر باید ضمیر مقدماتی it بیاید: I find it difficult to…',
          ),
          tf('b3', 'جمله‌ی «There appear to be several side effects.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «There is no point to take vitamins blindly.» درست است.',
            false,
            'پس از There is no point شکل -ing می‌آید: There is no point taking…',
          ),
          tf('b5', 'جمله‌ی «Please see to it that the vials are refrigerated.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «It being no nurse on duty, we waited.» برای بیان «نبودن پرستار» درست است.',
            false,
            'برای بیان وجود یا نبودن در بند وصفی از There being استفاده می‌کنیم: There being no nurse…',
          ),
          tf('b7', 'جمله‌ی «There is no need to fast before this test.» درست است.', true),
          tf(
            'b8',
            'جمله‌ی «Don’t take for granted that immunity lasts forever.» درست است.',
            false,
            'ضمیر it در عبارت ثابت take it for granted قابل حذف نیست.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'مشاوره در کلینیک تغذیه',
        'با پزشک بالینی درباره‌ی آزمایش‌ها، مکمل‌ها و رژیم غذایی گفت‌وگو کن.',
        ['communication', 'medicine-nutrition'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'clinic-consult',
            title: 'گفت‌وگو در کلینیک سلامت',
            emoji: '🩺',
            setting: 'نتایج آزمایش خونت را با پزشک کلینیک بررسی می‌کنی.',
            turns: [
              say(
                'Dr Nair',
                'Your iron levels are slightly low, though nothing alarming. How is your energy?',
                'سطح آهنت کمی پایین است، هرچند نگران‌کننده نیست. انرژی‌ات چطور است؟',
              ),
              you(
                'Honestly, I find it hard to focus after midday because of fatigue.',
                [
                  'Honestly, I find hard to focus after midday because of fatigue.',
                  'پس از find پیش از صفت + مصدر، ضمیر مقدماتی it لازم است: find it hard to…',
                ],
                [
                  'Honestly, I find that hard to focus after midday.',
                  'ساختار طبیعی find it + صفت + to است، نه find that.',
                ],
              ),
              say(
                'Dr Nair',
                'Should I prescribe a high-dose supplement immediately, or adjust your diet first?',
                'فوراً مکمل با دُز بالا تجویز کنم یا اول رژیمت را تنظیم کنیم؟',
              ),
              you(
                'There is no point taking heavy pills before we check absorption.',
                [
                  'There is no point to take heavy pills before we check absorption.',
                  'بعد از There is no point فعل با -ing می‌آید: taking.',
                ],
                [
                  'It is no point taking heavy pills before we check absorption.',
                  'در این ساختار وجودی There می‌آید: There is no point…',
                ],
              ),
              say(
                'Dr Nair',
                'Agreed—and please keep the liquid iron bottle cool once opened.',
                'موافقم—و لطفاً بطری آهن مایع را پس از باز شدن خنک نگه دار.',
              ),
              you(
                'Of course, I’ll see to it that it stays refrigerated.',
                [
                  'Of course, I’ll see it that it stays refrigerated.',
                  'حرف اضافه‌ی to در عبارت ثابت see to it that لازم است.',
                ],
                [
                  'Of course, I’ll see for it that it stays refrigerated.',
                  'عبارت درست see to it that است، نه see for it.',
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
        'چالش: ساختارهای it و there',
        'واژگان پزشکی و ساختارهای مقدماتی it و there را بسنج.',
        ['vocabulary', 'medicine-nutrition'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'deficiency', 'کمبود ویتامین یا ماده', ['سمیت', 'تشخیص بیماری', 'مقدار مصرف']),
          qs('c2', 'allergen', 'ماده‌ی حساسیت‌زا', ['واکسن', 'سویه‌ی ویروس', 'آنتی‌بیوتیک']),
          q('c3', 'Clear food charts make ___ for parents to spot hidden nuts.', 'it simpler', [
            'simpler',
            'that simpler',
            'it simply',
          ]),
          q('c4', 'There ___ to be three distinct factors behind the patient’s fatigue.', 'seem', [
            'seems',
            'is seeming',
            'seeming',
          ]),
          q('c5', 'Many travellers take ___ for granted that local tap water is sterile.', 'it', [
            'this',
            'that',
            'there',
          ]),
          qs('c6', 'deem', 'تلقی کردن، دانستن (رسمی)', ['ناشتا ماندن', 'پایش کردن', 'تسکین دادن']),
          q('c7', 'There is no use ___ a second opinion if we skip the lab panel.', 'seeking', [
            'to seek',
            'seek',
            'sought',
          ]),
          q('c8', '___ no alternative therapy available, the team opted for rest.', 'There being', [
            'It being',
            'There is',
            'Being there',
          ]),
        ],
      },
    ),
  ],
};
