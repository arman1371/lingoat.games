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

const U = 'en-c1-1-tenses';

const eraList = vocabList(U, 'تغییر و تاریخ معاصر', [
  ['upheaval', 'دگرگونی شدید، آشوب', '🌊'],
  ['turning point', 'نقطه‌ی عطف', '🔀'],
  ['aftermath', 'پیامد، پس‌لرزه‌ی رویداد', '🌫️'],
  ['watershed', 'رویداد سرنوشت‌ساز', '🏔️'],
  ['treaty', 'پیمان، معاهده', '📜'],
  ['reunification', 'اتحاد دوباره', '🤝'],
  ['legacy', 'میراث، یادگار', '🏛️'],
  ['archive', 'بایگانی، آرشیو', '🗂️'],
  ['chronicle', 'وقایع‌نگاری، روایت تاریخی', '📖'],
  ['ceasefire', 'آتش‌بس', '🕊️'],
  ['envoy', 'فرستاده‌ی ویژه', '✉️'],
  ['dissident', 'مخالف سیاسی', '📣'],
]);

const shiftList = vocabList(U, 'روایت و چرخش زمان', [
  ['unfold', 'آشکار شدن، پیش رفتن', '🎞️'],
  ['foresee', 'پیش‌بینی کردن', '🔭'],
  ['imminent', 'قریب‌الوقوع', '⏳'],
  ['short-lived', 'کوتاه‌عمر', '⚡'],
  ['in retrospect', 'با نگاه به گذشته', '🪞'],
  ['on the verge of', 'در آستانه‌ی', '🚪'],
  ['abrupt', 'ناگهانی', '💥'],
  ['lingering', 'ماندگار، دیرپا', '🕰️'],
  ['fateful', 'سرنوشت‌ساز', '🎯'],
  ['memorandum', 'یادداشت رسمی', '📝'],
  ['postpone', 'به تعویق انداختن', '📆'],
  ['reshape', 'دوباره شکل دادن', '🛠️'],
]);

const all = [...eraList, ...shiftList];

export const tenses: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 1,
    title: 'Subtle Time & Aspect',
    subtitle: 'کاربرد پویای فعل‌های حالتی، حال تاریخی و آینده در گذشته (was to have done / would)',
    emoji: '🕰️',
    goals: [
      'تفاوت معنی فعل‌های حالتی را در شکل ساده و استمراری تشخیص بدهم',
      'در روایت تاریخی و خلاصه‌ی رویدادها از حال تاریخی استفاده کنم',
      'با was going to، was about to و was to have done قصدهای گذشته را بیان کنم',
      'با was to و would پیامدهای بعدیِ یک رویداد تاریخی را روایت کنم',
    ],
    grammar: ['dynamic stative verbs & historic present', 'future in the past'],
    vocabFields: ['تغییر و تاریخ معاصر', 'روایت و چرخش زمان'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'contemporary-history', {
      a: {
        title: 'تغییر و تاریخ معاصر',
        description: 'واژه‌های کلیدی برای روایت تحولات و رویدادهای تاریخی.',
        words: eraList,
      },
      b: {
        title: 'روایت و چرخش زمان',
        description: 'واژه‌هایی برای توصیف نقطه‌های عطف و نگاه به گذشته.',
        words: shiftList,
      },
      listen: [
        'upheaval',
        'aftermath',
        'watershed',
        'reunification',
        'ceasefire',
        'dissident',
        'imminent',
        'memorandum',
      ],
      spell: [
        ['unscramble', 'upheaval', 'دگرگونی شدید، آشوب', '🌊'],
        ['unscramble', 'aftermath', 'پیامد، پس‌لرزه‌ی رویداد', '🌫️'],
        ['type', 'watershed', 'رویداد سرنوشت‌ساز', '🏔️'],
        ['type', 'ceasefire', 'آتش‌بس', '🕊️'],
        ['type', 'imminent', 'قریب‌الوقوع', '⏳'],
        ['type', 'chronicle', 'وقایع‌نگاری، روایت تاریخی', '📖'],
      ],
    }),

    activity(
      U,
      'sort-aspect',
      'sortit',
      meta(
        'حالت همیشگی یا رفتار موقت؟',
        'ببین فعل در جمله ویژگی همیشگی را می‌گوید یا عملِ موقت و پویا را.',
        ['grammar', 'en-c11-aspect-nuance'],
        1,
        3,
      ),
      {
        instruction: 'این جمله حالت همیشگی/عقیده است یا رفتار موقت/پویا؟',
        buckets: [
          { id: 'stative', label: 'حالت همیشگی یا عقیده', emoji: '🪨' },
          { id: 'dynamic', label: 'رفتار موقت یا عمل پویا', emoji: '🎬' },
        ],
        items: cards('c', [
          ['The diplomat is usually polite.', 'stative', 'دیپلمات معمولاً مؤدب است.'],
          [
            'The diplomat is being unusually evasive today.',
            'dynamic',
            'دیپلمات امروز به‌طور غیرعادی طفره می‌رود.',
          ],
          [
            'I think the treaty needs revision.',
            'stative',
            'فکر می‌کنم معاهده به بازنگری نیاز دارد.',
          ],
          ['We are thinking of publishing the archive.', 'dynamic', 'در فکر انتشار بایگانی هستیم.'],
          [
            'She sees the flaw in their argument.',
            'stative',
            'او ایراد استدلالشان را متوجه می‌شود.',
          ],
          [
            'She is seeing the envoy after lunch.',
            'dynamic',
            'او بعد از ناهار با فرستاده‌ی ویژه ملاقات دارد.',
          ],
          [
            'The old dossier weighs nearly a kilo.',
            'stative',
            'پرونده‌ی قدیمی نزدیک به یک کیلو وزن دارد.',
          ],
          [
            'Historians are weighing the new evidence carefully.',
            'dynamic',
            'تاریخ‌نگاران دارند شواهد جدید را با دقت می‌سنجند.',
          ],
          [
            'Most readers love clear timelines.',
            'stative',
            'بیشتر خوانندگان خط زمانی روشن را دوست دارند.',
          ],
          [
            'I am loving this documentary series on the 1990s.',
            'dynamic',
            'الان دارم از این مجموعه‌ی مستند درباره‌ی دهه‌ی ۱۹۹۰ حسابی لذت می‌برم.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-stative',
      'gapfill',
      meta(
        'فعل‌های حالتی در کاربرد پویا',
        'شکل ساده یا استمراری مناسب را با توجه به ظرافت معنایی انتخاب کن.',
        ['grammar', 'en-c11-aspect-nuance'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'He is normally open-minded, so I cannot understand why he ___ so stubborn today.',
            'is being',
            [
              ['is', 'اینجا رفتار موقتِ امروز مطرح است (today)، نه ویژگی همیشگی؛ پس is being.'],
              ['was being', 'زمان جمله حال است (is normally / today)؛ پس is being.'],
              ['has been', 'برای رفتار عمدیِ درست همین الان، شکل استمراری is being دقیق‌تر است.'],
            ],
            'او معمولاً روشن‌فکر است، برای همین نمی‌فهمم چرا امروز این‌قدر لجبازی می‌کند.',
          ),
          g(
            'g2',
            'The curator ___ of digitising the entire postwar collection next spring.',
            'is thinking',
            [
              [
                'thinks',
                'وقتی think به معنی «در فکرِ انجام کاری بودن» است، استمراری می‌آید: is thinking of.',
              ],
              ['thought', 'قید next spring و برنامه‌ی جاری نشان می‌دهد زمان حال استمراری است.'],
              ['is thought', 'اینجا فاعل خودش در فکر انجام کار است و ساختار معلوم است، نه مجهول.'],
            ],
            'مسئول موزه در فکرِ دیجیتال‌سازی کل مجموعه‌ی پساجنگ در بهار آینده است.',
          ),
          g(
            'g3',
            'Personally, I ___ that the agreement left several border issues unresolved.',
            'think',
            [
              ['am thinking', 'برای بیان عقیده و نظر (think that)، فعل حالتی است و ساده می‌آید.'],
              ['am thought', 'معنی معلوم است (من عقیده دارم)، نه مجهول.'],
              ['have thought of', 'برای بیان باور کنونی، think ساده می‌آید.'],
            ],
            'شخصاً معتقدم این توافق چند مسئله‌ی مرزی را حل‌نشده گذاشت.',
          ),
          g(
            'g4',
            'In October 1989, protests spread across the country and the leadership finally ___ down.',
            'steps',
            [
              [
                'stepped',
                'بخش اول با حال تاریخی (spread) روایت شده؛ برای حفظ یکدستی حال تاریخی، steps می‌آید.',
              ],
              [
                'is stepping',
                'برای پیش بردن رویداد اصلی در حال تاریخی، حال ساده می‌آید، نه استمراری.',
              ],
              [
                'has stepped',
                'در روایت تاریخیِ یک تاریخ مشخص (In October 1989)، حال کامل نمی‌آید.',
              ],
            ],
            'در اکتبر ۱۹۸۹ اعتراض‌ها سراسر کشور را فرا می‌گیرد و رهبری سرانجام کناره‌گیری می‌کند.',
          ),
          g(
            'g5',
            'The archivist ___ the parchment carefully to check its thickness.',
            'is feeling',
            [
              [
                'feels',
                'اینجا عمل عمدیِ لمس کردن در جریان است؛ پس شکل پویا و استمراری is feeling.',
              ],
              ['is felt', 'فاعل کار را انجام می‌دهد و جمله معلوم است.'],
              ['has felt', 'برای عمل در حال انجام در همین لحظه، استمراری دقیق‌تر است.'],
            ],
            'بایگان دارد پوست‌نوشته را با دقت لمس می‌کند تا ضخامتش را بررسی کند.',
          ),
          g(
            'g6',
            'I ___ the historian who edited those diaries tomorrow afternoon.',
            'am seeing',
            [
              [
                'see',
                'وقتی see به معنی «ملاقات و قرار داشتن» است، برای قرارِ برنامه‌ریزی‌شده استمراری می‌آید.',
              ],
              ['am seen', 'اینجا ملاقات از سوی گوینده است و جمله معلوم است.'],
              ['have seen', 'قید tomorrow afternoon به آینده اشاره دارد، نه گذشته.'],
            ],
            'فردا بعدازظهر با تاریخ‌نگاری که آن دفترچه‌های خاطرات را ویرایش کرده ملاقات دارم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-future-past',
      'gapfill',
      meta(
        'آینده از دید گذشته',
        'بین was going to، was about to، was to و was to have done انتخاب کن.',
        ['grammar', 'en-c11-future-in-past'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The peace summit ___ in Geneva in May, but the border clash forced a cancellation.',
            'was to have taken place',
            [
              [
                'was taking place',
                'برای برنامه‌ی رسمیِ گذشته که لغو شد و عملی نشد، was to have + اسم مفعول دقیق است.',
              ],
              ['would take place', 'would نشان می‌دهد اتفاق افتاد؛ اینجا لغو شده است.'],
              ['was going to have taken place', 'ساختار درست was to have + اسم مفعول است.'],
            ],
            'قرار بود نشست صلح در ماه مه در ژنو برگزار شود، اما درگیری مرزی باعث لغو آن شد.',
          ),
          g(
            'g2',
            'The envoy was just ___ the podium when an aide handed her an urgent telegram.',
            'about to leave',
            [
              [
                'leaving',
                'بعد از was just … برای لحظه‌ای پیش از وقوع، about to + فعل ساده می‌آید.',
              ],
              ['to have left', 'برای کاری که درست در آستانه‌ی وقوع قطع شد، was about to می‌آید.'],
              ['going to leaving', 'بعد از to فعل ساده می‌آید، نه -ing.'],
            ],
            'فرستاده درست در آستانه‌ی ترک تریبون بود که دستیاری تلگراف فوری به دستش داد.',
          ),
          g(
            'g3',
            'Few observers realised that this modest trade pact ___ the continent for decades.',
            'was to reshape',
            [
              [
                'will reshape',
                'دیدگاه جمله در گذشته است (Few observers realised)؛ پس زمان باید گذشته‌نگر باشد.',
              ],
              [
                'was about to have reshaped',
                'ساختار about to have درست نیست؛ برای سرنوشت تاریخی was to می‌آید.',
              ],
              ['is to reshape', 'فعل اصلی realised گذشته است؛ پس was to، نه is to.'],
            ],
            'ناظران کمی متوجه بودند که این پیمان تجاری کوچک قرار است قاره را برای دهه‌ها دگرگون کند.',
          ),
          g(
            'g4',
            'We ___ release the classified memorandum, but legal counsel advised waiting.',
            'were going to',
            [
              [
                'were to have',
                'بعد از were to have باید اسم مفعول بیاید، اما اینجا release ساده است.',
              ],
              ['would', 'would معمولاً قصدِ لغوشده را مثل were going to بیان نمی‌کند.'],
              ['are going to', 'ادامه‌ی جمله گذشته است (advised)؛ پس were going to.'],
            ],
            'قصد داشتیم یادداشت محرمانه را منتشر کنیم، اما مشاور حقوقی توصیه کرد صبر کنیم.',
          ),
          g(
            'g5',
            'She fled the capital in 1978 and ___ never return to her birthplace.',
            'would',
            [
              ['will', 'روایت در گذشته است (fled in 1978)؛ آینده از دید گذشته با would می‌آید.'],
              ['was about to', 'about to برای چند لحظه‌ی بعد است، نه کل سال‌های آینده.'],
              ['was going to', 'going to نشانه‌ی قصد است، نه سرنوشتِ روایت‌شده در تاریخ.'],
            ],
            'او در ۱۹۷۸ از پایتخت گریخت و دیگر هرگز به زادگاهش بازنگشت.',
          ),
          g(
            'g6',
            'The monument ___ unveiled on Independence Day, yet bad weather delayed the ceremony.',
            'was to have been',
            [
              [
                'was to be',
                'چون مراسم به تعویق افتاد و در آن روز انجام نشد، شکل کامل was to have been دقیق‌تر است.',
              ],
              ['was about to been', 'بعد از about to فعل ساده (be) می‌آید، نه been.'],
              [
                'would have been',
                'اینجا شرط خیالی نداریم؛ برنامه‌ی رسمیِ لغوشده با was to have been می‌آید.',
              ],
            ],
            'قرار بود از بنای یادبود در روز استقلال پرده‌برداری شود، اما هوای بد مراسم را به تعویق انداخت.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-narrative-shifts',
      'gapfill',
      meta(
        'ظرافت زمان در متن تاریخی',
        'فعل مناسب را برای روایت زنده و دقیق انتخاب کن.',
        ['grammar', 'en-c11-future-in-past'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The ceasefire was supposed to last a month, yet it ___ collapse within three days.',
            'would',
            [
              ['will', 'روایت گذشته است (was supposed to)؛ پس would.'],
              ['is to', 'زمان روایت گذشته است و باید هم‌خوان باشد.'],
              ['was going to have', 'بعد از have اسم مفعول لازم است، اما collapse ساده است.'],
            ],
            'قرار بود آتش‌بس یک ماه دوام بیاورد، اما ظرف سه روز فرو پاشید.',
          ),
          g(
            'g2',
            'I was ___ ask the witness about the letter when the session was adjourned.',
            'on the verge of asking',
            [
              [
                'on the verge to ask',
                'بعد از حرف اضافه‌ی of باید فعل-ing بیاید: on the verge of asking.',
              ],
              ['about asking', 'ساختار درست about to ask است، نه about asking.'],
              ['to asking', 'این ترکیب دستوری نیست؛ on the verge of + -ing درست است.'],
            ],
            'در آستانه‌ی پرسیدن از شاهد درباره‌ی نامه بودم که جلسه تعطیل شد.',
          ),
          g(
            'g3',
            'That brief footnote in the 1962 report ___ prove decisive thirty years later.',
            'was to',
            [
              ['was to have', 'اتفاق سی سال بعد واقعاً رخ داد؛ پس شکل ساده‌ی was to درست است.'],
              ['is to', 'مقطع زمانی روایت در گذشته است (1962).'],
              ['was about to', 'about to برای وقوع فوری است، نه سی سال بعد.'],
            ],
            'آن پاورقی کوتاه در گزارش ۱۹۶۲ قرار بود سی سال بعد سرنوشت‌ساز شود.',
          ),
          g(
            'g4',
            'They ___ the archives last autumn, before a flood damaged the basement.',
            'were going to open',
            [
              ['will open', 'زمان مرجع last autumn در گذشته است.'],
              ['were about to opened', 'بعد از about to شکل ساده‌ی فعل می‌آید، نه گذشته.'],
              [
                'would open',
                'برای قصدِ برنامه‌ریزی‌شده که پیش از یک حادثه متوقف شد، were going to طبیعی‌تر است.',
              ],
            ],
            'قصد داشتند پاییز پارسال بایگانی را باز کنند، پیش از آنکه سیل به زیرزمین آسیب بزند.',
          ),
          g(
            'g5',
            'The delegation ___ signed the accord at noon, but last-minute objections stalled it.',
            'was to have',
            [
              ['was to', 'اینجا اسم مفعول signed داریم؛ پس was to have لازم است.'],
              ['was going to', 'بعد از was going to فعل ساده (sign) می‌آید، نه signed.'],
              ['would', 'بعد از would فعل ساده می‌آید، نه اسم مفعول signed.'],
            ],
            'قرار بود هیئت ظهر توافق‌نامه را امضا کند، اما مخالفت‌های لحظه‌ی آخر آن را متوقف کرد.',
          ),
          g(
            'g6',
            'In retrospect, nobody could have foreseen how quickly the regime ___ crumble.',
            'would',
            [
              ['will', 'بعد از could have foreseen دیدگاه در گذشته است؛ پس would.'],
              ['is going to', 'نمای زمانی جمله گذشته است؛ پس is going to ناهماهنگ است.'],
              ['was to have', 'بعد از was to have اسم مفعول می‌آید و اینجا crumble ساده است.'],
            ],
            'با نگاه به گذشته، هیچ‌کس نمی‌توانست پیش‌بینی کند رژیم با چه سرعتی فرو خواهد پاشید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های روایت و زمان',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-future-in-past'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'او معمولاً آرام است، اما امروز دارد غیرمنطقی رفتار می‌کند.',
            ['He', 'is', 'normally', 'calm,', 'but', 'today', 'he', 'is', 'being', 'unreasonable.'],
            { extra: ['be'] },
          ),
          sent(
            's2',
            'قرار بود نشست در ماه مه برگزار شود، اما لغو شد.',
            [
              'The',
              'summit',
              'was',
              'to',
              'have',
              'taken',
              'place',
              'in',
              'May,',
              'but',
              'it',
              'was',
              'cancelled.',
            ],
            { extra: ['take'] },
          ),
          sent('s3', 'درست در آستانه‌ی امضای پیمان بودند که تماس رسید.', [
            'They',
            'were',
            'about',
            'to',
            'sign',
            'the',
            'treaty',
            'when',
            'the',
            'call',
            'arrived.',
          ]),
          sent(
            's4',
            'آن تصمیم قرار بود تاریخ منطقه را دوباره شکل دهد.',
            ['That', 'decision', 'was', 'to', 'reshape', 'the', 'region’s', 'history.'],
            { extra: ['will'] },
          ),
          sent('s5', 'در فکر انتشار یادداشت‌های قدیمی در پاییز هستیم.', [
            'We',
            'are',
            'thinking',
            'of',
            'publishing',
            'the',
            'old',
            'memoranda',
            'in',
            'autumn.',
          ]),
          sent('s6', 'هیچ‌کس نمی‌دانست آتش‌بس این‌قدر کوتاه‌عمر خواهد بود.', [
            'Nobody',
            'knew',
            'the',
            'ceasefire',
            'would',
            'be',
            'so',
            'short-lived.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زمان و نمود', 'درست یا غلط؟', ['grammar', 'en-c11-aspect-nuance'], 2, 2),
      {
        seconds: 55,
        statements: [
          tf(
            'b1',
            'جمله‌ی «She is being remarkably patient with the journalists today.» درست است.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «He is being two metres tall.» برای بیان قد او درست است.',
            false,
            'قد ویژگی همیشگی است، نه رفتار موقت؛ پس He is two metres tall.',
          ),
          tf(
            'b3',
            'جمله‌ی «I’m thinking of visiting the Berlin archives.» یعنی در فکر انجام این کارم.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «I’m thinking that the treaty was fair.» برای بیان عقیده درست است.',
            false,
            'برای بیان عقیده از think ساده استفاده می‌کنیم: I think that …',
          ),
          tf(
            'b5',
            'ساختار «was to have + اسم مفعول» نشان می‌دهد برنامه‌ی رسمی گذشته عملی نشده است.',
            true,
          ),
          tf('b6', 'در روایت تاریخی، «In 1989 the border opens» نمونه‌ای از حال تاریخی است.', true),
          tf(
            'b7',
            'جمله‌ی «The treaty was about to have been signed when the lights went out.» طبیعی و درست است.',
            false,
            'بعد از was about to شکل ساده می‌آید: was about to be signed.',
          ),
          tf(
            'b8',
            'در جمله‌ی «She left in 1980 and would never return»، فعل would آینده را از دید گذشته بیان می‌کند.',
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
        'در نمایشگاه تاریخ معاصر',
        'با یک پژوهشگر درباره‌ی اسناد تاریخی و چرخش‌های زمانی گفت‌وگو کن.',
        ['communication', 'contemporary-history'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'exhibition',
            title: 'گفت‌وگو در آرشیو',
            emoji: '🏛️',
            setting: 'در نمایشگاه اسناد دهه‌ی ۱۹۹۰ با یک تاریخ‌نگار صحبت می‌کنی.',
            turns: [
              say(
                'Dr Patel',
                'This draft treaty is fascinating. Did you know the signing was postponed twice?',
                'این پیش‌نویس پیمان شگفت‌انگیز است. می‌دانستی امضایش دو بار به تعویق افتاد؟',
              ),
              you(
                'Yes! It was to have been signed in March, but last-minute disputes stalled it.',
                [
                  'Yes! It was to signed in March, but last-minute disputes stalled it.',
                  'بعد از was to ساختار مجهولِ لغوشده was to have been signed است.',
                ],
                [
                  'Yes! It will be signed in March, but last-minute disputes stalled it.',
                  'ماجرا در گذشته بوده و عملی نشده است؛ will زمان آینده‌ی حال است.',
                ],
              ),
              say(
                'Dr Patel',
                'And the curator seems a bit tense about the new digital catalogue.',
                'و مسئول موزه درباره‌ی فهرست دیجیتال جدید کمی عصبی به نظر می‌رسد.',
              ),
              you(
                'She is usually relaxed, so I’m surprised she’s being so cautious this week.',
                [
                  'She is usually relaxed, so I’m surprised she is so cautious this week.',
                  'برای رفتار موقتِ غیرمعمول در همین هفته، she’s being دقیق‌تر است.',
                ],
                [
                  'She is being usually relaxed, so I’m surprised she is cautious.',
                  'ویژگی همیشگی (usually relaxed) با is ساده می‌آید، نه is being.',
                ],
              ),
              say(
                'Dr Patel',
                'Are you planning to include these letters in your article?',
                'آیا قصد داری این نامه‌ها را در مقاله‌ات بیاوری؟',
              ),
              you(
                'I’m thinking of devoting a whole chapter to their aftermath.',
                [
                  'I think of devoting a whole chapter to their aftermath.',
                  'برای تصمیمی که الان در فکر آنی، I’m thinking of + -ing طبیعی است.',
                ],
                [
                  'I’m thinking that I devote a whole chapter to their aftermath.',
                  'بعد از I’m thinking برای قصد، of + -ing می‌آید.',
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
        'چالش: ظرافت زمان و نمود',
        'واژه‌ها و ساختارهای زمانی این درس را بسنج.',
        ['vocabulary', 'contemporary-history'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'watershed', 'رویداد سرنوشت‌ساز', ['بایگانی', 'آتش‌بس', 'یادداشت رسمی']),
          qs('c2', 'aftermath', 'پیامد، پس‌لرزه‌ی رویداد', ['نقطه‌ی عطف', 'اتحاد دوباره', 'پیمان']),
          q(
            'c3',
            'The conference ___ in April, yet the strike forced a cancellation.',
            'was to have opened',
            ['was opening', 'will have opened', 'was about to opened'],
          ),
          q(
            'c4',
            'He is usually tactful, so why ___ so blunt with the press today?',
            'is he being',
            ['is he', 'does he be', 'has he been being'],
          ),
          q('c5', 'We were just ___ the archive when the fire alarm went off.', 'about to enter', [
            'about entering',
            'to have entered',
            'going to entering',
          ]),
          qs('c6', 'in retrospect', 'با نگاه به گذشته', [
            'در آستانه‌ی',
            'کوتاه‌عمر',
            'قریب‌الوقوع',
          ]),
          q('c7', 'Little did the negotiators know that the truce ___ last only a week.', 'would', [
            'will',
            'is to',
            'was to have',
          ]),
          q('c8', 'We ___ of inviting two eyewitnesses to the panel next month.', 'are thinking', [
            'think',
            'are thought',
            'were to think',
          ]),
        ],
      },
    ),
  ],
};
