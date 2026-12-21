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

const U = 'en-c2-2-mastery';

const stanceList = vocabList(U, 'نشانه‌های ظرافت و موضع‌گیری', [
  ['incidentally', 'در حاشیه، به‌مناسبت', '💬'],
  ['frankly', 'صادقانه و بی‌پرده', '🎯'],
  ['admittedly', 'باید اذعان کرد که', '🤝'],
  ['mind you', 'البته حواست باشد، با این حال', '☝️'],
  ['by all means', 'حتماً، با کمال میل', '✅'],
  ['for all that', 'با همه‌ی این احوال', '⚖️'],
  ['if anything', 'اگر چیزی باشد، حتی بیشتر', '🔍'],
  ['by no means', 'به‌هیچ‌وجه', '🚫'],
  ['ostensibly', 'به‌ظاهر، در ظاهر امر', '🎭'],
  ['arguably', 'به‌جرئت می‌توان گفت، قابل‌دفاع است که', '🗣️'],
  ['tacitly', 'به‌طور ضمنی و ناگفته', '🤫'],
  ['unequivocally', 'بی‌ابهام و قاطعانه', '📌'],
]);

const pairsList = vocabList(U, 'جفت‌های دقیق سطح استادی', [
  ['imply', 'به‌طور ضمنی اشاره کردن (گوینده)', '📤'],
  ['infer', 'استنباط و برداشت کردن (شنونده)', '📥'],
  ['disinterested', 'بی‌طرف و بی‌غرض', '⚖️'],
  ['uninterested', 'بی‌علاقه و بی‌تفاوت', '😐'],
  ['comprise', 'شامل بودن (کل شامل اجزا، بدون of)', '🧩'],
  ['consist of', 'تشکیل شدن از (با of)', '🔗'],
  ['lay', 'گذاشتن، قرار دادن (متعدی: laid)', '📦'],
  ['lie', 'دراز کشیدن، قرار داشتن (لازم: lay, lain)', '🛋️'],
  ['raise', 'بالا بردن (متعدی: raised)', '⬆️'],
  ['rise', 'بالا رفتن (لازم: rose, risen)', '📈'],
  ['fewer', 'کمتر (برای اسم جمع شمارا)', '🔢'],
  ['less', 'کمتر (برای اسم ناشمارا)', '💧'],
]);

const all = [...stanceList, ...pairsList];

export const mastery: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 8,
    title: 'Total Mastery',
    subtitle: 'تسلط کامل سطح C2: نشانه‌های ظریف موضع‌گیری و جمع‌بندی تله‌های دقیق واژگانی و دستوری',
    emoji: '👑',
    goals: [
      'نشانه‌های موضع‌گیری مثل admittedly، mind you، for all that، if anything و by all means را با لحن دقیق به کار ببرم',
      'تفاوت by all means (با کمال میل) و by no means (به‌هیچ‌وجه + وارونگی) را بی‌خطا تشخیص بدهم',
      'جفت‌های حساس سطح C2 (like/as، fewer/less، lie/lay، rise/raise، imply/infer، disinterested/uninterested، comprise/consist of) را بدون اشتباه به کار ببرم',
      'در گفت‌وگو و نقد حرفه‌ای لحن متعادل، دقیق و بی‌نقص حفظ کنم',
    ],
    grammar: [
      'nuance & stance particles: incidentally, frankly, admittedly, mind you, by all means, for all that, if anything',
      'C2 precision synthesis: like/as, fewer/less, lie/lay, rise/raise, imply/infer, disinterested/uninterested, comprise/consist of',
    ],
    vocabFields: ['نشانه‌های ظرافت و موضع‌گیری', 'جفت‌های دقیق سطح استادی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'c22-stance', {
      a: {
        title: 'نشانه‌های ظرافت و موضع‌گیری',
        description: 'قیدها و عبارت‌های هدایت لحن در گفتار و نوشتار فرهیخته.',
        words: stanceList,
      },
      b: {
        title: 'جفت‌های دقیق سطح استادی',
        description: 'واژه‌های نزدیک و تله‌های رایج در آزمون‌ها و نگارش حرفه‌ای.',
        words: pairsList,
      },
      listen: [
        'incidentally',
        'admittedly',
        'ostensibly',
        'arguably',
        'unequivocally',
        'disinterested',
        'uninterested',
        'comprise',
      ],
      spell: [
        ['unscramble', 'frankly', 'صادقانه و بی‌پرده', '🎯'],
        ['unscramble', 'tacitly', 'به‌طور ضمنی و ناگفته', '🤫'],
        ['type', 'admittedly', 'باید اذعان کرد که', '🤝'],
        ['type', 'comprise', 'شامل بودن (کل شامل اجزا، بدون of)', '🧩'],
        ['type', 'imply', 'به‌طور ضمنی اشاره کردن (گوینده)', '📤'],
        ['type', 'infer', 'استنباط و برداشت کردن (شنونده)', '📥'],
      ],
    }),

    activity(
      U,
      'sort-nuance',
      'sortit',
      meta(
        'نقش نشانه‌های موضع‌گیری',
        'هر جمله را بر اساس کارکرد لحنی نشانه‌ی برجسته در دسته‌ی درست بگذار.',
        ['grammar', 'en-c22-nuance-particles'],
        1,
        3,
      ),
      {
        instruction: 'این نشانه‌ی موضع‌گیری در جمله چه نقشی بازی می‌کند؟',
        buckets: [
          {
            id: 'concede',
            label: 'اعتراف و تعدیل (admittedly / mind you / for all that)',
            emoji: '⚖️',
          },
          { id: 'sharpen', label: 'صراحت و تصحیح (frankly / if anything)', emoji: '🎯' },
          { id: 'social', label: 'حاشیه و اجازه (incidentally / by all means)', emoji: '💬' },
        ],
        items: cards('c', [
          [
            'Admittedly, the sample was modest, yet the pattern holds.',
            'concede',
            'باید پذیرفت نمونه محدود بود، اما الگو همچنان پابرجاست.',
          ],
          [
            'The rent is steep—mind you, the flat overlooks the park.',
            'concede',
            'اجاره بالاست — البته حواست باشد آپارتمان رو به پارک است.',
          ],
          [
            'The play had pacing flaws; for all that, the finale soared.',
            'concede',
            'نمایش در ریتم ایرادهایی داشت؛ با همه‌ی این احوال، پایانش اوج گرفت.',
          ],
          [
            'Frankly, the draft buries its strongest argument in a footnote.',
            'sharpen',
            'صادقانه بگویم، پیش‌نویس قوی‌ترین استدلالش را در پاورقی پنهان کرده.',
          ],
          [
            'She was not discouraged; if anything, the setback sharpened her focus.',
            'sharpen',
            'او دلسرد نشد؛ اگر چیزی باشد، این عقب‌گرد تمرکزش را تیزتر کرد.',
          ],
          [
            'Incidentally, did the editor send back the revised preface?',
            'social',
            'به‌مناسبت، آیا ویراستار پیشگفتار اصلاح‌شده را برگرداند؟',
          ],
          [
            'By all means, share the slide deck with the visiting fellows.',
            'social',
            'حتماً، با کمال میل اسلایدها را با پژوهشگران مهمان به اشتراک بگذار.',
          ],
          [
            'He rarely complains; mind you, today’s delay tested everyone.',
            'concede',
            'او به‌ندرت شکایت می‌کند؛ البته امروز تأخیر صبر همه را لبریز کرد.',
          ],
          [
            'The update did not slow the app—if anything, it runs faster now.',
            'sharpen',
            'به‌روزرسانی برنامه را کند نکرد؛ حتی سریع‌تر هم اجرا می‌شود.',
          ],
          [
            'By all means, interrupt me if any figure looks off.',
            'social',
            'حتماً، اگر عددی نادرست به نظر رسید حرفم را قطع کن.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-nuance',
      'gapfill',
      meta(
        'نشانه‌های ظرافت در گفتار و نوشتار',
        'نشانه‌ی دقیق موضع‌گیری را با توجه به لحن جمله انتخاب کن.',
        ['grammar', 'en-c22-nuance-particles'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___, the pilot phase ran over budget; for all that, it saved years of work.',
            'Admittedly',
            [
              ['By all means', 'by all means برای اجازه و تشویق است، نه پذیرش یک نقطه‌ضعف.'],
              ['Incidentally', 'اینجا پذیرش کاستی پیش از دفاع مطرح است، نه نکته‌ای حاشیه‌ای.'],
              ['By no means', 'by no means نفی شدید می‌آورد و با وارونگی همراه می‌شود.'],
            ],
            'باید اذعان کرد مرحله‌ی آزمایشی از بودجه فراتر رفت؛ با همه‌ی این احوال، سال‌ها کار را صرفه‌جویی کرد.',
          ),
          g(
            'g2',
            'The audience was not bored; ___, they stayed an extra hour for questions.',
            'if anything',
            [
              ['mind you', 'اینجا تصحیح و تشدید جهت مقابل است، که با if anything ساخته می‌شود.'],
              ['by all means', 'by all means برای اجازه دادن به کار می‌رود.'],
              ['incidentally', 'incidentally موضوع فرعی اضافه می‌کند، نه تشدید جهت مقابل.'],
            ],
            'مخاطبان حوصله‌شان سر نرفت؛ اگر چیزی باشد، حتی یک ساعت بیشتر برای پرسش‌وپاسخ ماندند.',
          ),
          g(
            'g3',
            '___, bring a colleague along to tomorrow’s briefing—we have plenty of seats.',
            'By all means',
            [
              ['By no means', 'by no means یعنی «به‌هیچ‌وجه» و معنای جمله را کاملاً برعکس می‌کند!'],
              ['For all that', 'for all that نتیجه‌گیری علی‌رغم موارد پیشین است، نه دعوت گرم.'],
              ['Admittedly', 'اینجا اجازه و استقبال است، نه اعتراف به کاستی.'],
            ],
            'حتماً، با کمال میل همکارت را هم به جلسه‌ی فردا بیاور — جای کافی داریم.',
          ),
          g(
            'g4',
            'The critique was sharp; ___, the committee still endorsed the core proposal.',
            'for all that',
            [
              [
                'by all means',
                'by all means معنای «حتماً/بی‌تعارف» دارد، نه «با همه‌ی این احوال».',
              ],
              ['incidentally', 'اینجا تقابل و نتیجه‌گیری علی‌رغم نقد است، نه نکته‌ی فرعی.'],
              [
                'if anything',
                'if anything جهت مقابل را تشدید می‌کند، اما اینجا «با همه‌ی این‌ها» لازم است.',
              ],
            ],
            'نقد تند بود؛ با همه‌ی این احوال، کمیته همچنان پیشنهاد اصلی را تأیید کرد.',
          ),
          g(
            'g5',
            'The train is pricey—___, it drops you right in the old quarter.',
            'mind you',
            [
              ['mind to you', 'اصطلاح درست بدون to است: mind you.'],
              ['by no means', 'by no means نفی مطلق است و تعدیل محاوره‌ای-فرهیخته نمی‌سازد.'],
              ['incidentally', 'اینجا آوردن یک نکته‌ی تعدیل‌کننده‌ی متقابل است، نه حاشیه‌روی.'],
            ],
            'قطار گران است — البته حواست باشد درست وسط بافت قدیم پیاده‌ات می‌کند.',
          ),
          g(
            'g6',
            '___ is this settlement an admission of liability.',
            'By no means',
            [
              [
                'By all means',
                'در جمله‌ی وارونه با بار منفی («به‌هیچ‌وجه») از By no means استفاده می‌شود.',
              ],
              ['Admittedly', 'Admittedly وارونگی نمی‌آورد و معنای مثبت اعترافی دارد.'],
              ['Frankly', 'Frankly وارونگی (is this) ایجاد نمی‌کند.'],
            ],
            'این مصالحه به‌هیچ‌وجه به معنای پذیرش مسئولیت حقوقی نیست.',
          ),
          g(
            'g7',
            '___, have you had a chance to review the bibliography I sent last week?',
            'Incidentally',
            [
              [
                'For all that',
                'برای باز کردن یک پرسش فرعی در حاشیه‌ی گفت‌وگو از Incidentally استفاده می‌کنیم.',
              ],
              ['Admittedly', 'اینجا اعتراف به ضعفی در کار نیست.'],
              ['If anything', 'if anything پس از یک حکم پیشین برای تصحیح می‌آید.'],
            ],
            'راستی به‌مناسبت، فرصت کردی کتاب‌نامه‌ای را که هفته‌ی پیش فرستادم مرور کنی؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-synthesis',
      'gapfill',
      meta(
        'جمع‌بندی جفت‌های دقیق C2',
        'واژه‌ی دقیق را در هر یک از تله‌های کلاسیک سطح C2 انتخاب کن.',
        ['grammar', 'en-c22-c2-synthesis'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'A mediator must remain strictly ___, favouring neither side.',
            'disinterested',
            [
              [
                'uninterested',
                'uninterested یعنی «بی‌علاقه»؛ میانجی باید بی‌طرف (disinterested) باشد، نه بی‌علاقه.',
              ],
              ['inferred', 'inferred اسم مفعول فعل استنباط کردن است و به معنا نمی‌خورد.'],
              ['ostensible', 'ostensible یعنی «ظاهری» و معنای بی‌طرفی نمی‌دهد.'],
            ],
            'میانجی باید کاملاً بی‌طرف بماند و جانب هیچ طرفی را نگیرد.',
          ),
          g(
            'g2',
            'Are you ___ that the figures were edited after the audit?',
            'implying',
            [
              [
                'inferring',
                'گوینده implies (اشاره‌ی ضمنی می‌کند) و شنونده infers (برداشت می‌کند).',
              ],
              ['comprising', 'comprise یعنی شامل بودن و با نقل‌قول ضمنی ارتباطی ندارد.'],
              ['laying', 'lay یعنی قرار دادن، نه اشاره‌ی ضمنی.'],
            ],
            'آیا به‌طور ضمنی اشاره می‌کنی که ارقام پس از حسابرسی دست‌کاری شده‌اند؟',
          ),
          g(
            'g3',
            'The anthology ___ fourteen essays from seven languages.',
            'comprises',
            [
              ['comprises of', 'فعل comprise بدون حرف اضافه‌ی of به کار می‌رود.'],
              ['consists', 'consist بدون of ناقص است؛ باید گفت consists of.'],
              ['raises', 'raise به معنای بالا بردن است، نه شامل بودن.'],
            ],
            'این گلچین شامل چهارده جستار از هفت زبان است.',
          ),
          g(
            'g4',
            'She ___ the manuscript on the lectern and paused before speaking.',
            'laid',
            [
              [
                'lay',
                'lay گذشته‌ی lie (دراز کشیدن، لازم) است؛ اینجا مفعول (the manuscript) داریم پس laid لازم است.',
              ],
              ['lain', 'lain اسم مفعول lie است و بدون فعل کمکی و با مفعول نمی‌آید.'],
              ['lied', 'lied گذشته‌ی lie به معنای «دروغ گفتن» است.'],
            ],
            'او دست‌نوشته را روی تریبون گذاشت و پیش از سخنرانی مکثی کرد.',
          ),
          g(
            'g5',
            'After the long flight, he ___ down for an hour to recover.',
            'lay',
            [
              [
                'laid',
                'laid متعدی است و به مفعول نیاز دارد؛ گذشته‌ی ساده‌ی lie (دراز کشیدن) می‌شود lay.',
              ],
              ['lain', 'lain اسم مفعول است و بدون had/has به‌عنوان گذشته‌ی ساده نمی‌آید.'],
              ['lied', 'lied یعنی «دروغ گفت»، نه «دراز کشید».'],
            ],
            'پس از پرواز طولانی، یک ساعت دراز کشید تا جان بگیرد.',
          ),
          g(
            'g6',
            'The revised manual contains ___ ambiguities and less jargon.',
            'fewer',
            [
              ['less', 'ambiguities اسم جمع شماراست، پس در انگلیسی دقیق از fewer استفاده می‌کنیم.'],
              ['few', 'در تقابل با less jargon، شکل تفضیلی fewer لازم است.'],
              ['lesser', 'lesser پیش از اسم جمع شمارا برای مقایسه عددی به کار نمی‌رود.'],
            ],
            'دفترچه‌ی راهنمای بازنگری‌شده ابهام‌های کمتر و اصطلاحات پیچیده‌ی کمتری دارد.',
          ),
          g(
            'g7',
            'Having trained ___ a linguist, she approaches legal texts with precision.',
            'as',
            [
              [
                'like',
                'برای نقش و حرفه‌ی واقعی («به‌عنوان زبان‌شناس») از as استفاده می‌کنیم، نه like.',
              ],
              ['for', 'train as a linguist ترکیب دقیق برای نقش حرفه‌ای است.'],
              ['so', 'so پیش از گروه اسمی a linguist نمی‌آید.'],
            ],
            'از آنجا که به‌عنوان زبان‌شناس آموزش دیده، با دقت به متن‌های حقوقی نزدیک می‌شود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با ظرافت C2',
        'واژه‌ها را با لحن و دقت کامل سطح استادی بچین.',
        ['grammar', 'en-c22-nuance-particles'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'باید پذیرفت نمونه کوچک بود؛ با همه‌ی این احوال، روند آشکار است.',
            [
              'Admittedly,',
              'the',
              'sample',
              'was',
              'small;',
              'for',
              'all',
              'that,',
              'the',
              'trend',
              'is',
              'clear.',
            ],
            { extra: ['despite'] },
          ),
          sent(
            's2',
            'به‌هیچ‌وجه این گزارش نهایی نیست.',
            ['By', 'no', 'means', 'is', 'this', 'report', 'final.'],
            { extra: ['all'] },
          ),
          sent('s3', 'او رنجیده نشد؛ اگر چیزی باشد، حتی لبخند زد.', [
            'She',
            'was',
            'not',
            'offended;',
            'if',
            'anything,',
            'she',
            'smiled.',
          ]),
          sent('s4', 'داور باید بی‌طرف باشد، هرگز بی‌علاقه نه.', [
            'A',
            'judge',
            'must',
            'be',
            'disinterested,',
            'never',
            'uninterested.',
          ]),
          sent('s5', 'او پرونده را روی میز گذاشت و پنجره را باز کرد.', [
            'He',
            'laid',
            'the',
            'dossier',
            'on',
            'the',
            'desk',
            'and',
            'opened',
            'the',
            'window.',
          ]),
          sent('s6', 'این شورا از نه عضو تشکیل شده است.', [
            'The',
            'council',
            'comprises',
            'nine',
            'members.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز تسلط کامل C2', 'درست یا غلط؟', ['grammar', 'en-c22-c2-synthesis'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'گوینده implies (اشاره‌ی ضمنی می‌کند) و شنونده یا خواننده infers (استنباط می‌کند).',
            true,
          ),
          tf(
            'b2',
            'واژه‌ی disinterested یعنی «بی‌علاقه و حوصله‌سررفته».',
            false,
            'disinterested یعنی «بی‌طرف و بی‌غرض»؛ «بی‌علاقه» می‌شود uninterested.',
          ),
          tf(
            'b3',
            'گذشته‌ی ساده‌ی lie (دراز کشیدن) می‌شود lay که هم‌شکل حال ساده‌ی lay (گذاشتن) است.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «By all means is this proposal rejected.» برای نفی شدید درست است.',
            false,
            'نفی شدید با «By no means» است؛ «By all means» یعنی «حتماً/با کمال میل».',
          ),
          tf(
            'b5',
            'در سبک دقیق، پیش از اسم جمع شمارا از fewer استفاده می‌کنیم: fewer mistakes.',
            true,
          ),
          tf(
            'b6',
            'فعل rise متعدی است و باید بگوییم «They rose the interest rate.»',
            false,
            'rise لازم است (Prices rose)؛ فعل متعدی raise است (They raised the interest rate).',
          ),
          tf(
            'b7',
            'برای بیان نقش واقعی شغلی می‌گوییم «She works as an editor» و نه «like an editor».',
            true,
          ),
          tf(
            'b8',
            'در جمله‌ی «The committee comprises seven experts.» نبودِ of کاملاً درست است.',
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
        'گفت‌وگوی نهایی داوری و ویرایش',
        'در نشست پایانی هیئت تحریریه با دقت کامل سطح C2 نظر بده.',
        ['communication', 'c22-stance'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'editorial-board',
            title: 'نشست نهایی هیئت تحریریه',
            emoji: '👑',
            setting:
              'در جلسه‌ی نهایی داوری یک شماره‌ی ویژه با سردبیر درباره‌ی کیفیت مقاله‌ها گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Chief Editor',
                'The issue comprises ten long-form essays, and we go to press tomorrow. Frankly, how confident are you in the final edits?',
                'این شماره شامل ده جستار بلند است و فردا به چاپ می‌رود. صادقانه بگو، چقدر به ویرایش نهایی اطمینان داری؟',
              ),
              you(
                'Admittedly, two chapters ran late; for all that, the issue has fewer slips than any prior edition.',
                [
                  'By no means, two chapters ran late; less slips remain.',
                  'برای اعتراف به کاستی Admittedly و پیش از اسم شمارای slips از fewer استفاده می‌کنیم.',
                ],
                [
                  'Incidentally, the issue comprises of ten essays and less errors.',
                  'فعل comprise بدون of می‌آید و پیش از errors باید fewer بگذاریم.',
                ],
              ),
              say(
                'Chief Editor',
                'One reviewer worried that our lead essay sounded too cautious. Did the revisions dilute its thesis?',
                'یکی از داوران نگران بود جستار اصلی بیش از حد محتاطانه باشد. آیا اصلاحات تز آن را رقیق کرد؟',
              ),
              you(
                'Not at all—if anything, trimming the rhetoric made the core argument unequivocally sharper.',
                [
                  'Not at all—mind to you, the author inferred a sharper claim.',
                  'عبارت درست mind you است و نویسنده implies می‌کند، نه infers.',
                ],
                [
                  'Not at all—by all means is the argument weaker now.',
                  'by all means یعنی «حتماً/با کمال میل» و وارونگی منفی نمی‌سازد.',
                ],
              ),
              say(
                'Chief Editor',
                'Splendid. May I share your editorial note with our guest contributors before we lock the proofs?',
                'عالی است. می‌توانم یادداشت ویراستاری تو را پیش از بستن نمونه‌چاپ با نویسندگان مهمان به اشتراک بگذارم؟',
              ),
              you(
                'By all means—and as a disinterested reader, I hope it helps them polish their final paragraphs.',
                [
                  'By no means—as an uninterested reader, I hope it helps them.',
                  'هم By no means (به‌هیچ‌وجه) و هم uninterested (بی‌علاقه) دقیقاً خلاف منظور جمله است.',
                ],
                [
                  'By all means—like a disinterested reader, I laid down my pen.',
                  'برای بیان نقش واقعی از as استفاده می‌کنیم، نه like.',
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
        'چالش: تسلط کامل C2',
        'آزمون نهایی تمام ظرایف واحد هشتم و سطح C2.2.',
        ['vocabulary', 'c22-stance'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'disinterested', 'بی‌طرف و بی‌غرض', [
            'بی‌علاقه و بی‌تفاوت',
            'به‌ظاهر، در ظاهر امر',
            'به‌طور ضمنی و ناگفته',
          ]),
          qs('c2', 'unequivocally', 'بی‌ابهام و قاطعانه', [
            'در حاشیه، به‌مناسبت',
            'باید اذعان کرد که',
            'به‌ظاهر، در ظاهر امر',
          ]),
          q(
            'c3',
            'Which sentence uses lie/lay correctly?',
            'She laid the contract on the table and lay down to rest.',
            [
              'She lay the contract on the table and laid down to rest.',
              'She lain the contract on the table and lied down to rest.',
              'She laid the contract on the table and laid down to rest.',
            ],
          ),
          q(
            'c4',
            'Which sentence distinguishes imply and infer correctly?',
            'His tone implied doubt, so we inferred a delay.',
            [
              'His tone inferred doubt, so we implied a delay.',
              'His tone implied doubt, so we implied a delay.',
              'His tone inferred doubt, so we inferred a delay.',
            ],
          ),
          q(
            'c5',
            'Which sentence uses “by no means” accurately?',
            'By no means is the debate settled.',
            [
              'By all means is the debate settled.',
              'By no means the debate is settled.',
              'By all means, the debate is not settled.',
            ],
          ),
          q('c6', 'Complete: “The panel ___ five jurists and two historians.”', 'comprises', [
            'comprises of',
            'consists',
            'is comprised',
          ]),
          q(
            'c7',
            'Complete: “The test did not deter her; ___, it strengthened her resolve.”',
            'if anything',
            ['by all means', 'incidentally', 'by no means'],
          ),
          q('c8', 'Which phrase follows strict C2 usage?', 'fewer obstacles and less bureaucracy', [
            'less obstacles and fewer bureaucracy',
            'fewer obstacles and fewer bureaucracy',
            'less obstacles and less bureaucracy',
          ]),
        ],
      },
    ),
  ],
};
