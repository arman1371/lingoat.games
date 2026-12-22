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

const U = 'en-c1-1-modals';

const evidenceList = vocabList(U, 'پژوهش و ارزیابی شواهد', [
  ['hypothesis', 'فرضیه', '🔬'],
  ['anomaly', 'ناهنجاری، مورد غیرعادی', '⚠️'],
  ['replicate', 'تکرار و بازتولید کردن آزمایش', '🔁'],
  ['catalyst', 'کاتالیزور، عامل شتاب‌دهنده', '⚗️'],
  ['calibration', 'تنظیم دقیق، کالیبراسیون', '🎛️'],
  ['plausible', 'پذیرفتنی، معقول', '🤔'],
  ['erratic', 'نامنظم، غیرقابل‌پیش‌بینی', '📉'],
  ['skew', 'منحرف کردن (داده‌ها)', '↗️'],
  ['reagent', 'واکنشگر شیمیایی', '🧪'],
  ['baseline', 'خط پایه، مبنای سنجش', '📏'],
  ['corroborate', 'تأیید و پشتیبانی کردن با مدرک', '✅'],
  ['overturn', 'واژگون کردن، باطل کردن (نظریه)', '🔄'],
]);

const riskList = vocabList(U, 'احتمال، پیامد و پیش‌بینی علمی', [
  ['prototype', 'نمونه‌ی اولیه', '🛠️'],
  ['stall', 'متوقف شدن، راکد ماندن', '🛑'],
  ['overheat', 'بیش‌ازحد داغ شدن', '🔥'],
  ['inert', 'خنثی، بی‌واکنش', '🧊'],
  ['traction', 'اقبال، جا افتادن', '📈'],
  ['pilot study', 'مطالعه‌ی آزمایشی', '🧭'],
  ['glitch', 'نقص جزئی فنی', '👾'],
  ['grant', 'پژوهانه، کمک‌هزینه‌ی تحقیق', '💶'],
  ['flawed', 'دارای ایراد، معیوب', '🩹'],
  ['conclusive', 'قطعی، قانع‌کننده', '🎯'],
  ['outweigh', 'سنگینی کردن بر، چربیدن بر', '⚖️'],
  ['viable', 'شدنی، قابل‌اجرا', '🌱'],
]);

const all = [...evidenceList, ...riskList];

export const modals: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 2,
    title: 'Shades of Certainty',
    subtitle:
      'درجه‌های اطمینان با will / should / may well و عبارت‌های be bound to / be liable to / stand to',
    emoji: '🎚️',
    goals: [
      'با will، would و should فرض قوی، رفتار همیشگی و انتظار منطقی بیان کنم',
      'احتمال را با may well، might well و could easily دقیق تنظیم کنم',
      'تفاوت be bound to، be liable to و be apt to را درست به کار ببرم',
      'از stand to و be unlikely to در تحلیل علمی و پژوهشی استفاده کنم',
    ],
    grammar: ['epistemic modals', 'modal expressions'],
    vocabFields: ['پژوهش و ارزیابی شواهد', 'احتمال، پیامد و پیش‌بینی علمی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'science-research', {
      a: {
        title: 'پژوهش و ارزیابی شواهد',
        description: 'واژه‌هایی برای بررسی داده، فرضیه و ناهنجاری علمی.',
        words: evidenceList,
      },
      b: {
        title: 'احتمال، پیامد و پیش‌بینی علمی',
        description: 'واژه‌هایی برای ریسک، نمونه‌ی اولیه و امکان‌سنجی.',
        words: riskList,
      },
      listen: [
        'hypothesis',
        'anomaly',
        'calibration',
        'plausible',
        'corroborate',
        'prototype',
        'conclusive',
        'outweigh',
      ],
      spell: [
        ['unscramble', 'anomaly', 'ناهنجاری، مورد غیرعادی', '⚠️'],
        ['unscramble', 'plausible', 'پذیرفتنی، معقول', '🤔'],
        ['type', 'hypothesis', 'فرضیه', '🔬'],
        ['type', 'corroborate', 'تأیید و پشتیبانی کردن با مدرک', '✅'],
        ['type', 'prototype', 'نمونه‌ی اولیه', '🛠️'],
        ['type', 'viable', 'شدنی، قابل‌اجرا', '🌱'],
      ],
    }),

    activity(
      U,
      'sort-certainty',
      'sortit',
      meta(
        'میزان اطمینان چقدر است؟',
        'هر جمله را بر اساس درجه‌ی اطمینان گوینده دسته‌بندی کن.',
        ['grammar', 'en-c11-epistemic-modals'],
        1,
        3,
      ),
      {
        instruction: 'گوینده در این جمله تقریباً مطمئن است یا فقط احتمال و انتظار را بیان می‌کند؟',
        buckets: [
          { id: 'strong', label: 'اطمینان بالا / حتمی', emoji: '🔒' },
          { id: 'moderate', label: 'احتمال یا انتظار منطقی', emoji: '🎚️' },
        ],
        items: cards('c', [
          [
            'That will be the lab courier at reception.',
            'strong',
            'آن حتماً پیک آزمایشگاه در پذیرش است.',
          ],
          [
            'Minor glitches are bound to happen in a pilot study.',
            'strong',
            'نقص‌های کوچک در مطالعه‌ی آزمایشی حتمی است.',
          ],
          [
            'You’ll have read the updated safety protocol by now.',
            'strong',
            'تا الان حتماً پروتکل ایمنی جدید را خوانده‌اید.',
          ],
          [
            'Without extra funding, the project is bound to stall.',
            'strong',
            'بدون بودجه‌ی اضافی، پروژه حتماً متوقف می‌شود.',
          ],
          [
            'The revised model may well explain the anomaly.',
            'moderate',
            'مدل اصلاح‌شده به‌احتمال زیاد ناهنجاری را توضیح می‌دهد.',
          ],
          [
            'The readings should stabilise within an hour.',
            'moderate',
            'عددها منطقاً باید ظرف یک ساعت پایدار شوند.',
          ],
          [
            'A tiny calibration drift could easily skew the baseline.',
            'moderate',
            'انحراف کوچک کالیبراسیون به‌راحتی می‌تواند خط پایه را منحرف کند.',
          ],
          [
            'The sample ought to be ready for inspection by noon.',
            'moderate',
            'نمونه منطقاً باید تا ظهر آماده‌ی بررسی باشد.',
          ],
          [
            'Early prototypes are apt to overheat during long runs.',
            'moderate',
            'نمونه‌های اولیه معمولاً در اجراهای طولانی بیش‌ازحد داغ می‌شوند.',
          ],
          [
            'That can’t be the final dataset; half the rows are missing.',
            'strong',
            'آن محال است مجموعه‌داده‌ی نهایی باشد؛ نیمی از ردیف‌ها نیست.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-epistemic',
      'gapfill',
      meta(
        'will، should، may well، could easily',
        'فعل وجهی دقیق را برای بیان حدس، عادت یا انتظار انتخاب کن.',
        ['grammar', 'en-c11-epistemic-modals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Don’t worry about the courier — that ___ be her ringing the lab bell now.',
            'will',
            [
              ['mustn’t', 'mustn’t برای منع است، نه حدس قوی.'],
              ['ought', 'بعد از ought حرف to لازم است؛ اینجا مستقیم be داریم.'],
              ['may well to', 'بعد از may well هرگز to نمی‌آید.'],
            ],
            'نگران پیک نباش — آن حتماً خودش است که الان زنگ آزمایشگاه را می‌زند.',
          ),
          g(
            'g2',
            'These new observations ___ overturn two decades of textbook theory.',
            'may well',
            [
              ['can well', 'با well از may یا might استفاده می‌کنیم، نه can.'],
              ['should well', 'should با well ترکیب نمی‌شود.'],
              ['will well', 'will با well چنین ساختاری نمی‌سازد.'],
            ],
            'این مشاهدات جدید به‌احتمال زیاد دو دهه نظریه‌ی کتاب‌های درسی را واژگون خواهد کرد.',
          ),
          g(
            'g3',
            'If all instruments stay calibrated, the assay ___ finish before five o’clock.',
            'should',
            [
              ['can’t', 'جمله درباره‌ی انتظار منطقیِ مثبت است، نه ناممکن بودن.'],
              ['wouldn’t', 'اینجا شرط واقعی (stay) و انتظار منطقی داریم، پس should.'],
              ['mustn’t', 'mustn’t به معنی «نباید» (ممنوعیت) است.'],
            ],
            'اگر همه‌ی دستگاه‌ها کالیبره بمانند، سنجش منطقاً باید پیش از ساعت پنج تمام شود.',
          ),
          g(
            'g4',
            'Even a trace of moisture ___ skew the spectroscopic readings.',
            'could easily',
            [
              ['should easily', 'should برای پیامد ناخوشایند و خطا به کار نمی‌رود.'],
              ['must easily', 'must با easily برای بیان احتمالِ خطا ترکیب نمی‌شود.'],
              ['ought easily', 'بعد از ought به to نیاز است و برای پیامد منفی مناسب نیست.'],
            ],
            'حتی ذره‌ای رطوبت به‌راحتی می‌تواند عددهای طیف‌سنجی را منحرف کند.',
          ),
          g(
            'g5',
            'Back in the old facility, the freezer ___ lose power whenever a storm hit.',
            'would',
            [
              [
                'will',
                'ماجرا در گذشته است (Back in the old facility / hit)؛ رفتار همیشگی گذشته با would می‌آید.',
              ],
              ['should', 'should برای انتظار است، نه عادت تکراری در گذشته.'],
              ['may well', 'may well حدس درباره‌ی حال/آینده است، نه رفتار تکراری گذشته.'],
            ],
            'در ساختمان قدیمی، فریزر هر وقت طوفان می‌شد برقش می‌رفت.',
          ),
          g(
            'g6',
            'You ___ heard by now that our grant proposal passed the first round.',
            'will have',
            [
              [
                'would have',
                'برای فرض قوی درباره‌ی کاری که تا الان انجام شده، will have + اسم مفعول می‌آید.',
              ],
              [
                'should be',
                'بعد از should be اسم مفعول heard معنی مجهول می‌دهد و با فاعل You نمی‌خواند.',
              ],
              ['can have', 'برای حدس مثبت درباره‌ی گذشته از can have استفاده نمی‌کنیم.'],
            ],
            'تا الان حتماً شنیده‌اید که طرح پژوهانه‌ی ما مرحله‌ی اول را گذرانده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-expressions',
      'gapfill',
      meta(
        'be bound to، be liable to، stand to',
        'عبارت وجهی مناسب را با توجه به معنی و ساختار انتخاب کن.',
        ['grammar', 'en-c11-modal-expressions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Unsealed samples are ___ degrade rapidly at room temperature.',
            'liable to',
            [
              [
                'liable for',
                'liable for + اسم یعنی «مسئول حقوقیِ چیزی»؛ برای استعدادِ آسیب با فعل، liable to می‌آید.',
              ],
              [
                'bound for',
                'bound for برای مقصد سفر است؛ برای حتمی بودن از bound to استفاده می‌کنیم.',
              ],
              ['stand to', 'قبل از جای خالی are داریم؛ stand to با are نمی‌آید.'],
            ],
            'نمونه‌های مهروموم‌نشده در دمای اتاق مستعدِ تخریب سریع هستند.',
          ),
          g(
            'g2',
            'Rural clinics ___ benefit enormously if the portable scanner proves viable.',
            'stand to',
            [
              ['are stand to', 'stand فعل اصلی است و بدون are می‌آید: clinics stand to benefit.'],
              ['bound to', 'بدون فعل are قبل از bound جمله ناقص است.'],
              ['unlikely to', 'بدون are قبل از unlikely جمله ناقص است و معنی هم برعکس می‌شود.'],
            ],
            'اگر اسکنر قابل‌حمل شدنی از آب دربیاید، درمانگاه‌های روستایی سود فراوانی خواهند برد.',
          ),
          g(
            'g3',
            'Even seasoned analysts are ___ overlook tiny baseline drifts when tired.',
            'apt to',
            [
              ['apt for', 'بعد از apt همیشه to + فعل ساده می‌آید.'],
              ['supposed', 'بدون to ساختار ناقص است.'],
              ['stand to', 'بعد از are فعل ساده‌ی stand نمی‌آید.'],
            ],
            'حتی تحلیلگران باتجربه هنگام خستگی معمولاً انحراف‌های کوچک خط پایه را از قلم می‌اندازند.',
          ),
          g(
            'g4',
            'With three independent labs corroborating the result, the paper is ___ attract attention.',
            'bound to',
            [
              ['unlikely to', 'تأیید سه آزمایشگاه مستقل باعث می‌شود جلب توجه حتمی باشد، نه بعید.'],
              ['liable for', 'liable for + اسم برای مسئولیت حقوقی است، نه نتیجه‌ی حتمی با فعل.'],
              ['bound of', 'حرف اضافه‌ی درست بعد از bound همیشه to است.'],
            ],
            'با تأیید سه آزمایشگاه مستقل، مقاله حتماً توجه زیادی جلب خواهد کرد.',
          ),
          g(
            'g5',
            'A single unverified trial is ___ settle such a longstanding controversy.',
            'unlikely to',
            [
              ['bound to', 'یک آزمایشِ تأییدنشده بعید است بحثی دیرینه را حل کند، نه حتمی.'],
              [
                'unlikely that',
                'بعد از فاعل مشخص (A single trial is) ساختار unlikely to + فعل می‌آید.',
              ],
              ['liable to', 'liable to برای مستعدِ خطر/پیامد منفی است، نه بعید بودن.'],
            ],
            'بعید است یک آزمایش تأییدنشده به چنین مناقشه‌ی دیرینه‌ای پایان دهد.',
          ),
          g(
            'g6',
            'This reagent is ___ remain completely inert unless exposed to ultraviolet light.',
            'supposed to',
            [
              ['supposing to', 'ساختار درست صفت مفعولی supposed to است، نه supposing.'],
              ['stand to', 'بعد از is فعل ساده‌ی stand نمی‌آید.'],
              ['apt for', 'با فعل ساده to لازم است، نه for.'],
            ],
            'این واکنشگر قرار است کاملاً خنثی بماند، مگر اینکه در معرض نور فرابنفش قرار بگیرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-contrast',
      'gapfill',
      meta(
        'مرز باریک احتمال و خطر',
        'در هر جمله دقیق‌ترین گزینه را برای لحن علمی انتخاب کن.',
        ['grammar', 'en-c11-modal-expressions'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Several start-ups ___ lose their entire investment if the patent is rejected.',
            'stand to',
            [
              ['are liable for', 'بعد از liable for اسم می‌آید، اما اینجا فعل ساده‌ی lose داریم.'],
              ['are bound', 'بدون to ساختار ناقص است.'],
              ['ought', 'بعد از ought به to نیاز است و stand to دقیقاً برای ریسک سود/زیان می‌آید.'],
            ],
            'اگر ثبت اختراع رد شود، چند استارتاپ ممکن است کل سرمایه‌گذاری‌شان را از دست بدهند.',
          ),
          g(
            'g2',
            'Without peer replication, the hypothesis is ___ gain much traction.',
            'unlikely to',
            [
              ['not bound', 'بدون to ساختار ناقص است.'],
              [
                'improbable to',
                'improbable معمولاً با It is improbable that می‌آید، نه فاعل شخصی + to.',
              ],
              ['liable to', 'معنی جمله «بعید است جا بیفتد» است، نه «مستعدِ جا افتادن».'],
            ],
            'بدون تکرار آزمایش توسط همتایان، بعید است فرضیه اقبال چندانی بیابد.',
          ),
          g(
            'g3',
            'Software built in a rush is ___ suffer from erratic glitches.',
            'liable to',
            [
              ['standing to', 'stand to در استمراری به این شکل برای ریسک فنی به کار نمی‌رود.'],
              ['supposed', 'بدون to ناقص است و معنی «قرار است دچار نقص شود» عجیب است.'],
              ['unlikely to', 'نرم‌افزارِ عجولانه مستعدِ نقص است، نه بعید به نقص.'],
            ],
            'نرم‌افزاری که با عجله ساخته شود مستعدِ نقص‌های نامنظم است.',
          ),
          g(
            'g4',
            'The catalyst ___ have lost potency after six months in storage.',
            'may well',
            [
              ['is bound', 'بعد از is bound باید to بیاید؛ اینجا مستقیم have داریم.'],
              ['can well', 'با well از may یا might استفاده کن، نه can.'],
              [
                'stands to',
                'بعد از stands to فعل ساده می‌آید و اینجا به احتمال در گذشته اشاره داریم.',
              ],
            ],
            'کاتالیزور به‌احتمال زیاد پس از شش ماه انبارداری توانش را از دست داده است.',
          ),
          g(
            'g5',
            'The benefits of early screening are ___ outweigh the modest extra cost.',
            'bound to',
            [
              ['stand to', 'قبل از جای خالی are داریم؛ با stand to فعل are نمی‌آید.'],
              ['liable', 'بدون to ساختار ناقص است و liable بیشتر برای پیامد منفی است.'],
              ['possible to', 'با فاعل جمع (The benefits are) از possible to استفاده نمی‌کنیم.'],
            ],
            'مزایای غربالگری زودهنگام حتماً بر هزینه‌ی اضافی اندک می‌چربد.',
          ),
          g(
            'g6',
            'Observers ___ underestimate how long clinical validation actually takes.',
            'are apt to',
            [
              ['apt to', 'بدون فعل are جمله فعل اصلی ندارد.'],
              ['are apt for', 'بعد از apt با فعل ساده، to می‌آید.'],
              ['stand to', 'stand to برای برد یا باخت بزرگ است، نه عادتِ دست‌کم گرفتن.'],
            ],
            'ناظران معمولاً دست‌کم می‌گیرند که اعتبارسنجی بالینی واقعاً چقدر طول می‌کشد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های احتمال و قطعیت',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-modal-expressions'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'این یافته‌ها به‌احتمال زیاد فرضیه‌های پیشین را واژگون خواهد کرد.',
            ['These', 'findings', 'may', 'well', 'overturn', 'earlier', 'assumptions.'],
            { extra: ['can'] },
          ),
          sent(
            's2',
            'باتری‌های آزمایش‌نشده مستعدِ داغ شدن بیش‌ازحد هستند.',
            ['Untested', 'batteries', 'are', 'liable', 'to', 'overheat.'],
            { extra: ['for'] },
          ),
          sent('s3', 'اگر ادغام شکست بخورد، سرمایه‌گذاران میلیون‌ها دلار از دست خواهند داد.', [
            'Investors',
            'stand',
            'to',
            'lose',
            'millions',
            'if',
            'the',
            'merger',
            'fails.',
          ]),
          sent(
            's4',
            'بعید است یک مطالعه‌ی آزمایشیِ تنها به این بحث پایان دهد.',
            ['A', 'single', 'pilot', 'study', 'is', 'unlikely', 'to', 'settle', 'the', 'debate.'],
            { extra: ['that'] },
          ),
          sent('s5', 'نمونه منطقاً باید تا ظهر پایدار شده باشد.', [
            'The',
            'sample',
            'ought',
            'to',
            'have',
            'stabilised',
            'by',
            'noon.',
          ]),
          sent('s6', 'خطای کوچک کالیبراسیون به‌راحتی می‌تواند داده‌ها را منحرف کند.', [
            'A',
            'small',
            'calibration',
            'error',
            'could',
            'easily',
            'skew',
            'the',
            'data.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز قطعیت و احتمال', 'درست یا غلط؟', ['grammar', 'en-c11-epistemic-modals'], 2, 2),
      {
        seconds: 55,
        statements: [
          tf('b1', 'جمله‌ی «This discovery may well change clinical practice.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «This discovery can well change clinical practice.» درست است.',
            false,
            'با well از may یا might استفاده می‌کنیم، نه can.',
          ),
          tf(
            'b3',
            'جمله‌ی «That’ll be Dr Lin at the door.» برای حدس قوی درباره‌ی حال درست است.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «The bridge should collapse during the next storm.» کاربرد طبیعی should است.',
            false,
            'should برای انتظار منطقیِ عادی یا مطلوب است؛ برای خطر از is liable to یا may well استفاده کن.',
          ),
          tf('b5', 'جمله‌ی «Several labs stand to benefit from the new grant.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «They are stand to lose funding.» از نظر دستوری درست است.',
            false,
            'stand فعل اصلی است و بدون are می‌آید: They stand to lose.',
          ),
          tf(
            'b7',
            'عبارت «be liable to» اغلب برای استعدادِ وقوع یک مشکل یا خطا به کار می‌رود.',
            true,
          ),
          tf(
            'b8',
            'جمله‌ی «The method is unlikely that it works.» درست است.',
            false,
            'با فاعل مشخص می‌گوییم The method is unlikely to work.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'ارزیابی نمونه‌ی اولیه در آزمایشگاه',
        'با سرپرست پژوهش درباره‌ی داده‌ها و احتمال موفقیت صحبت کن.',
        ['communication', 'science-research'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'lab-review',
            title: 'جلسه‌ی بررسی داده‌ها',
            emoji: '🔬',
            setting: 'با سرپرست آزمایشگاه نتایج مطالعه‌ی آزمایشی را مرور می‌کنی.',
            turns: [
              say(
                'Dr Novak',
                'The third batch showed an unexpected temperature spike. What do you make of it?',
                'دسته‌ی سوم افزایش دمای غیرمنتظره‌ای نشان داد. برداشتت چیست؟',
              ),
              you(
                'A minor calibration drift could easily have skewed the baseline.',
                [
                  'A minor calibration drift should easily have skewed the baseline.',
                  'برای احتمال وقوع یک خطا از could easily استفاده می‌کنیم، نه should.',
                ],
                [
                  'A minor calibration drift can well have skewed the baseline.',
                  'با well از may یا might می‌آید، نه can.',
                ],
              ),
              say(
                'Dr Novak',
                'Should we run the prototype overnight to test durability?',
                'آیا نمونه‌ی اولیه را شب تا صبح روشن بگذاریم تا دوامش را بسنجیم؟',
              ),
              you(
                'Careful — without the cooling sleeve, early units are liable to overheat.',
                [
                  'Careful — without the cooling sleeve, early units are liable for overheat.',
                  'قبل از فعل ساده از liable to استفاده می‌کنیم، نه liable for.',
                ],
                [
                  'Careful — without the cooling sleeve, early units stand to overheat.',
                  'stand to بیشتر با gain / lose / benefit می‌آید؛ برای خطر فنی liable to طبیعی‌تر است.',
                ],
              ),
              say(
                'Dr Novak',
                'Fair point. If the replication holds up next week, will the consortium fund phase two?',
                'نکته‌ی خوبی است. اگر هفته‌ی بعد تکرار آزمایش موفق باشد، کنسرسیوم مرحله‌ی دوم را تأمین مالی می‌کند؟',
              ),
              you(
                'They stand to gain a major edge, so approval is bound to follow.',
                [
                  'They are stand to gain a major edge, so approval is bound to follow.',
                  'stand فعل اصلی است و بدون are می‌آید: They stand to gain.',
                ],
                [
                  'They stand to gain a major edge, so approval is bound for follow.',
                  'برای حتمی بودن با فعل ساده از bound to استفاده می‌کنیم.',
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
        'چالش: درجه‌های اطمینان',
        'واژه‌ها و ساختارهای احتمال را امتحان کن.',
        ['vocabulary', 'science-research'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'corroborate', 'تأیید و پشتیبانی کردن با مدرک', [
            'منحرف کردن',
            'واژگون کردن',
            'متوقف شدن',
          ]),
          qs('c2', 'erratic', 'نامنظم، غیرقابل‌پیش‌بینی', ['قطعی', 'خنثی', 'پذیرفتنی']),
          q('c3', 'That ___ be the technician — she promised to arrive at eight.', 'will', [
            'mustn’t',
            'ought',
            'may well to',
          ]),
          q(
            'c4',
            'Without proper insulation, the cables are ___ corrode in coastal air.',
            'liable to',
            ['liable for', 'stand to', 'bound for'],
          ),
          q('c5', 'Local hospitals ___ benefit enormously from faster diagnostics.', 'stand to', [
            'are stand to',
            'are bound',
            'ought',
          ]),
          qs('c6', 'viable', 'شدنی، قابل‌اجرا', ['دارای ایراد', 'بی‌واکنش', 'نامنظم']),
          q('c7', 'This study ___ prompt a full review of existing guidelines.', 'may well', [
            'can well',
            'should well',
            'will well',
          ]),
          q(
            'c8',
            'One flawed sample is ___ invalidate the entire five-year trial.',
            'unlikely to',
            ['unlikely that', 'bound for', 'not apt'],
          ),
        ],
      },
    ),
  ],
};
