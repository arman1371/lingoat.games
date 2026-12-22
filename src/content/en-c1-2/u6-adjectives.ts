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

const U = 'en-c1-2-adjectives';

const urbanList = vocabList(U, 'شهرسازی و پایداری شهری', [
  ['zoning', 'پهنه‌بندی شهری', '🗺️'],
  ['congestion', 'ترافیک و تراکم خودرو', '🚗'],
  ['drainage', 'سامانه‌ی زهکشی', '🌧️'],
  ['pedestrian', 'عابر پیاده', '🚶'],
  ['tramway', 'خط تراموا', '🚋'],
  ['corridor', 'کریدور سبز یا حمل‌ونقل', '🌳'],
  ['derelict', 'متروکه و فرسوده', '🏚️'],
  ['councillor', 'عضو شورای شهر', '🏛️'],
  ['consultation', 'مشورت عمومی', '🗣️'],
  ['salvage', 'نجات دادن و بازیافت کردن', '♻️'],
  ['depot', 'توقفگاه و انبار ناوگان', '🚌'],
  ['masterplan', 'طرح جامع شهری', '📐'],
]);

const modifierList = vocabList(U, 'صفت‌های مرکب و توصیف دقیق', [
  ['well-documented', 'کاملاً مستندشده', '📑'],
  ['far-reaching', 'دامنه‌دار و اثرگذار', '🌐'],
  ['thought-provoking', 'تأمل‌برانگیز', '💭'],
  ['ill-equipped', 'کم‌تجهیز، نامناسب‌آماده', '⚠️'],
  ['state-of-the-art', 'بسیار پیشرفته، روزآمد', '🚀'],
  ['self-defeating', 'خودویرانگر، نتیجه معکوس‌دهنده', '🔁'],
  ['low-carbon', 'کم‌کربن', '🌱'],
  ['short-sighted', 'کوته‌بینانه', '👓'],
  ['long-overdue', 'مدت‌ها به تعویق افتاده', '⏰'],
  ['densely populated', 'پرتراکم از نظر جمعیت', '🏙️'],
  ['elect', 'منتخب (پیش از آغاز به کار)', '🗳️'],
  ['worth noting', 'شایان توجه', '📌'],
]);

const all = [...urbanList, ...modifierList];

export const adjectives: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 6,
    title: 'Adjective & Noun Power',
    subtitle:
      'صفت‌های پس‌اسمی و مرکب: the people involved، matters concerned، well-documented، far-reaching و قواعد خط تیره',
    emoji: '🚲',
    goals: [
      'صفت‌های پس‌اسمی مثل the people involved و the only solution available را درست به کار ببرم',
      'تفاوت معنایی صفت پیش و پس از اسم را در concerned، present، involved و responsible بشناسم',
      'صفت‌های مرکب پیشرفته مانند far-reaching، state-of-the-art و self-defeating بسازم',
      'قواعد خط تیره (hyphen) را پیش از اسم، پس از فعل و با قیدهای -ly رعایت کنم',
    ],
    grammar: [
      'postpositive adjectives (the people involved, the only solution available, president elect, something worth noting)',
      'compound modifiers & hyphenation rules (well-documented, far-reaching, state-of-the-art, -ly adverbs)',
    ],
    vocabFields: ['شهرسازی و پایداری شهری', 'صفت‌های مرکب و توصیف دقیق'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'city-sustainability', {
      a: {
        title: 'شهرسازی و پایداری شهری',
        description: 'واژگان برنامه‌ریزی شهری، حمل‌ونقل و زیست‌پذیری.',
        words: urbanList,
      },
      b: {
        title: 'صفت‌های مرکب و توصیف دقیق',
        description: 'صفت‌های فشرده و حرفه‌ای برای تحلیل و گزارش.',
        words: modifierList,
      },
      listen: [
        'congestion',
        'drainage',
        'pedestrian',
        'derelict',
        'councillor',
        'consultation',
        'far-reaching',
        'self-defeating',
      ],
      spell: [
        ['unscramble', 'derelict', 'متروکه و فرسوده', '🏚️'],
        ['unscramble', 'drainage', 'سامانه‌ی زهکشی', '🌧️'],
        ['type', 'congestion', 'ترافیک و تراکم خودرو', '🚗'],
        ['type', 'pedestrian', 'عابر پیاده', '🚶'],
        ['type', 'far-reaching', 'دامنه‌دار و اثرگذار', '🌐'],
        ['type', 'ill-equipped', 'کم‌تجهیز، نامناسب‌آماده', '⚠️'],
      ],
    }),

    activity(
      U,
      'sort-adjectives',
      'sortit',
      meta(
        'جایگاه صفت و تغییر معنا',
        'تشخیص بده هر ترکیب به صفت پس‌اسمی اشاره دارد یا صفت پیش‌اسمی و مرکب.',
        ['grammar', 'en-c12-postpositive-adjectives'],
        1,
        3,
      ),
      {
        instruction: 'در این عبارت صفت کجا آمده و چه ساختاری دارد؟',
        buckets: [
          { id: 'postpositive', label: 'صفت پس‌اسمی', emoji: '🏷️' },
          { id: 'compound', label: 'صفت مرکب پیش‌اسمی', emoji: '🧱' },
        ],
        items: cards('c', [
          [
            'the residents concerned about the tramway',
            'postpositive',
            'ساکنان مربوطه / نگران درباره‌ی خط تراموا',
          ],
          ['a far-reaching transit masterplan', 'compound', 'طرح جامع حمل‌ونقل دامنه‌دار'],
          ['the only green corridor available', 'postpositive', 'تنها کریدور سبز در دسترس'],
          [
            'a state-of-the-art electric bus depot',
            'compound',
            'توقفگاه بسیار پیشرفته‌ی اتوبوس برقی',
          ],
          ['the mayor elect', 'postpositive', 'شهردار منتخب'],
          ['a self-defeating motorway expansion', 'compound', 'گسترش خودویرانگر بزرگراه'],
          [
            'something worth noting in the zoning draft',
            'postpositive',
            'نکته‌ای شایان توجه در پیش‌نویس پهنه‌بندی',
          ],
          ['an ill-equipped drainage network', 'compound', 'شبکه‌ی زهکشی کم‌تجهیز'],
          [
            'all councillors present at the vote',
            'postpositive',
            'همه‌ی اعضای شورای شهرِ حاضر در رأی‌گیری',
          ],
          [
            'a thought-provoking urban design lecture',
            'compound',
            'سخنرانی تأمل‌برانگیز درباره‌ی طراحی شهری',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-postpositive',
      'gapfill',
      meta(
        'صفت‌های پس‌اسمی و تغییر معنا',
        'جایگاه و شکل دقیق صفت را با توجه به معنای جمله انتخاب کن.',
        ['grammar', 'en-c12-postpositive-adjectives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Every architect ___ signed off on the pedestrian plaza redesign.',
            'involved',
            [
              ['involving', 'معماران درگیر پروژه بودند (مفعولی)، نه اینکه کاری را شامل شوند.'],
              ['involve', 'فعل ساده جای صفت پس‌اسمی را نمی‌گیرد.'],
              [
                'who involving',
                'پس از who فعل کمکی لازم است؛ involved به‌تنهایی دقیق و کوتاه است.',
              ],
            ],
            'همه‌ی معماران درگیر در پروژه بازطراحی میدان عابر پیاده را تأیید کردند.',
          ),
          g(
            'g2',
            'The clerk emailed all ___ to confirm the date of the public consultation.',
            'residents concerned',
            [
              [
                'concerned residents',
                'concerned residents یعنی «ساکنانِ نگران»، اما اینجا منظور «ساکنانِ ذی‌نفع/مربوطه» است.',
              ],
              ['residents concerning', 'concerning معنای «نگران‌کننده» می‌دهد، نه «مربوطه».'],
              ['concerning residents', 'این ترکیب به معنای «ساکنان نگران‌کننده» است و درست نیست.'],
            ],
            'منشی به همه‌ی ساکنانِ مربوطه ایمیل زد تا تاریخ مشورت عمومی را تأیید کند.',
          ),
          g(
            'g3',
            'Converting the derelict warehouse is the only housing option ___ this decade.',
            'available',
            [
              ['availably', 'بعد از اسم صفت می‌آید، نه قید.'],
              ['availability', 'availability اسم است و اینجا صفت پس‌اسمی لازم است.'],
              ['availing', 'availing به معنای «در دسترس» نیست.'],
            ],
            'تبدیل انبار متروکه تنها گزینه‌ی مسکنِ در دسترس در این دهه است.',
          ),
          g(
            'g4',
            'The ___ pledged to expand cycle lanes before taking office in June.',
            'mayor elect',
            [
              ['elect mayor', 'در لقب‌های رسمی elect همیشه پس از اسم می‌آید: mayor elect.'],
              ['mayor electedly', 'قید اینجا نادرست است.'],
              ['electing mayor', 'electing یعنی «انتخاب‌کننده»، نه «منتخب».'],
            ],
            'شهردار منتخب پیش از تحویل گرفتن سمت در ژوئن، وعده‌ی گسترش مسیرهای دوچرخه را داد.',
          ),
          g(
            'g5',
            'There is ___ in the appendix regarding heatwaves and tree canopy.',
            'something worth noting',
            [
              [
                'worth noting something',
                'صفت همراه متمم (worth noting) باید پس از something بیاید.',
              ],
              ['something worth to note', 'بعد از worth همیشه شکل -ing می‌آید: worth noting.'],
              [
                'a worth noting thing',
                'صفت‌های مرکب با worth پیش از اسم به‌شکل a worth noting thing نمی‌آیند.',
              ],
            ],
            'در پیوست نکته‌ای شایان توجه درباره‌ی موج گرما و سایه‌بان درختان وجود دارد.',
          ),
          g(
            'g6',
            'All ___ voted unanimously to fund the low-carbon tramway.',
            'councillors present',
            [
              [
                'present councillors',
                'present councillors یعنی «اعضای کنونی شورا»، اما در رأی‌گیری منظور «اعضای حاضر در جلسه» است.',
              ],
              ['presenting councillors', 'presenting یعنی «ارائه‌دهنده»، نه «حاضر در جلسه».'],
              ['councillors presently', 'presently قید است و به معنای «به‌زودی» یا «اکنون».'],
            ],
            'همه‌ی اعضای حاضر در جلسه به‌اتفاق آرا به تأمین مالی تراموای کم‌کربن رأی دادند.',
          ),
          g(
            'g7',
            'Auditors identified the ___ for the unapproved drainage shortcut.',
            'contractor responsible',
            [
              [
                'responsible contractor',
                'responsible پیش از اسم یعنی «پیمانکار مسئولیت‌پذیر»، اما پس از اسم یعنی «مقصر/مسئولِ آن خطا».',
              ],
              ['contractor responsibly', 'قید جای صفت را نمی‌گیرد.'],
              ['responsibility contractor', 'اسم جای صفت پس‌اسمی را نمی‌گیرد.'],
            ],
            'ممیزان پیمانکارِ مسئولِ آن میان‌بُر غیرمجاز در زهکشی را شناسایی کردند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-compound',
      'gapfill',
      meta(
        'صفت‌های مرکب و قواعد خط تیره',
        'شکل دقیق صفت مرکب را از نظر خط تیره، مفرد/جمع و وجه وصفی انتخاب کن.',
        ['grammar', 'en-c12-compound-modifiers'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The municipality unveiled a ___ masterplan to cut commuter congestion.',
            'ten-year',
            [
              ['ten-years', 'در صفت مرکب عددی پیش از اسم، اسم همیشه مفرد می‌ماند: ten-year.'],
              ['ten year’s', 'شکل مالکیتی اینجا کاربرد ندارد؛ صفت مرکب با خط تیره لازم است.'],
              ['ten years', 'پیش از اسم به‌عنوان صفت مرکب، صورت مفرد با خط تیره می‌آید.'],
            ],
            'شهرداری طرح جامع ده‌ساله‌ای برای کاهش ترافیک رفت‌وآمد رونمایی کرد.',
          ),
          g(
            'g2',
            'Widening ring roads often proves a ___ strategy that attracts even more cars.',
            'self-defeating',
            [
              [
                'self-defeated',
                'راهبرد خودویرانگر است (فاعلی، اثرگذار بر خودش)؛ پس -ing لازم است.',
              ],
              ['self defeatingly', 'پیش از اسم (strategy) صفت لازم است، نه قید.'],
              ['defeating-self', 'ترتیب ثابت self- پیش از وجه وصفی است.'],
            ],
            'عریض کردن کمربندی‌ها اغلب راهبردی خودویرانگر از آب درمی‌آید که خودروهای بیشتری جذب می‌کند.',
          ),
          g(
            'g3',
            'Air-quality benefits of car-free streets are now ___ across northern Europe.',
            'well documented',
            [
              ['well-documenting', 'مزایا مستند شده‌اند (مفعولی)، پس documented لازم است.'],
              [
                'well-documented',
                'در جایگاه مسندی (پس از فعل are و بدون اسمِ بعد)، معمولاً خط تیره حذف می‌شود.',
              ],
              ['good documented', 'قیدِ well پیش از اسم مفعول می‌آید، نه صفت good.'],
            ],
            'مزایای کیفیت هوای خیابان‌های بدون خودرو اکنون در سراسر شمال اروپا کاملاً مستند است.',
          ),
          g(
            'g4',
            'Bike-sharing works best in ___ districts with frequent tram stops.',
            'densely populated',
            [
              [
                'densely-populated',
                'پس از قیدهایی که به -ly ختم می‌شوند (densely) خط تیره نمی‌گذاریم.',
              ],
              ['dense-populated', 'پیش از اسم مفعول populated قید densely لازم است، نه صفت dense.'],
              ['densely populating', 'مناطق پرجمعیت‌شده (مفعولی) هستند: populated.'],
            ],
            'اشتراک دوچرخه در محله‌های پرتراکم با ایستگاه‌های پرتعداد تراموا بهترین کارایی را دارد.',
          ),
          g(
            'g5',
            'The engineer gave a ___ talk on salvaging bricks from derelict mills.',
            'thought-provoking',
            [
              ['thought-provoked', 'سخنرانی فکر را برمی‌انگیزد (فاعلی)؛ پس -ing درست است.'],
              ['thoughts-provoking', 'در صفت مرکب، اسم اول مفرد می‌ماند: thought-provoking.'],
              ['provoking-thought', 'ترتیب ثابت thought-provoking است.'],
            ],
            'مهندس سخنرانی تأمل‌برانگیزی درباره‌ی بازیافت آجر از کارخانه‌های متروکه ارائه داد.',
          ),
          g(
            'g6',
            'The new ___ bus depot runs entirely on rooftop solar arrays.',
            'state-of-the-art',
            [
              ['states-of-the-art', 'در این عبارت ثابت state مفرد است: state-of-the-art.'],
              ['state of the arts', 'پیش از اسم خط تیره دارد و art مفرد است.'],
              ['state-of-arts', 'حرف تعریف the و صورت مفرد art در این عبارت ثابت‌اند.'],
            ],
            'توقفگاه بسیار پیشرفته‌ی جدید اتوبوس کاملاً با پنل‌های خورشیدی سقفی کار می‌کند.',
          ),
          g(
            'g7',
            'Older coastal suburbs remain ___ to cope with sudden storm surges.',
            'ill-equipped',
            [
              ['ill-equipping', 'حومه‌ها کم‌تجهیزند (مفعولی)؛ پس equipped لازم است.'],
              ['bad-equipped', 'ترکیب استاندارد ill-equipped است، نه bad-equipped.'],
              ['ill-equip', 'پس از remain صفت/اسم مفعول می‌آید، نه فعل ساده.'],
            ],
            'حومه‌های ساحلی قدیمی‌تر همچنان برای مقابله با طغیان‌های ناگهانی طوفان کم‌تجهیزند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با صفت‌های پیشرفته',
        'واژه‌ها را مرتب کن تا جمله‌ای دقیق درباره‌ی شهرسازی بسازی.',
        ['grammar', 'en-c12-compound-modifiers'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'شورا اصلاحات دامنه‌داری در پهنه‌بندی تصویب کرد.',
            ['The', 'council', 'approved', 'far-reaching', 'zoning', 'reforms.'],
            { extra: ['far-reached'] },
          ),
          sent('s2', 'همه‌ی ساکنانِ درگیر در این طرح دعوت شدند.', [
            'All',
            'the',
            'residents',
            'involved',
            'were',
            'invited',
            'to',
            'comment.',
          ]),
          sent(
            's3',
            'این تنها گزینه‌ی حمل‌ونقلِ در دسترس است.',
            ['This', 'is', 'the', 'only', 'transit', 'option', 'available.'],
            { extra: ['availably'] },
          ),
          sent(
            's4',
            'آن‌ها یک شبکه‌ی پنج‌کیلومتری دوچرخه ساختند.',
            ['They', 'built', 'a', 'five-kilometre', 'cycle', 'network.'],
            { extra: ['five-kilometres'] },
          ),
          sent('s5', 'نکته‌ای شایان توجه در گزارش زهکشی وجود دارد.', [
            'There',
            'is',
            'something',
            'worth',
            'noting',
            'in',
            'the',
            'drainage',
            'report.',
          ]),
          sent('s6', 'شهردار منتخب از توقفگاه بسیار پیشرفته بازدید کرد.', [
            'The',
            'mayor',
            'elect',
            'toured',
            'the',
            'state-of-the-art',
            'depot.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز صفت‌های پس‌اسمی و مرکب',
        'درست یا غلط؟',
        ['grammar', 'en-c12-postpositive-adjectives'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'عبارت «the residents concerned» یعنی ساکنانِ مربوطه یا ذی‌نفع در ماجرا.', true),
          tf(
            'b2',
            'عبارت «a ten-years transit plan» از نظر دستوری درست است.',
            false,
            'اسم در صفت مرکب عددی مفرد می‌ماند: a ten-year transit plan.',
          ),
          tf(
            'b3',
            'در «a densely populated suburb» بعد از قید densely (-ly) خط تیره نمی‌گذاریم.',
            true,
          ),
          tf(
            'b4',
            'عبارت «the elect president» شکل استاندارد برای «رئیس‌جمهور منتخب» است.',
            false,
            'elect به‌عنوان لقب رسمی پس از اسم می‌آید: the president elect.',
          ),
          tf('b5', 'عبارت «something worth noting» درست است.', true),
          tf(
            'b6',
            'عبارت «a thought-provoked lecture» یعنی یک سخنرانی تأمل‌برانگیز.',
            false,
            'سخنرانی فکر را برمی‌انگیزد (فاعلی)؛ پس thought-provoking درست است.',
          ),
          tf(
            'b7',
            'تفاوت معنایی میان «the present mayor» (شهردار کنونی) و «the councillors present» (اعضای حاضر در جلسه) واقعی است.',
            true,
          ),
          tf(
            'b8',
            'عبارت «the only available solution» هرگز نمی‌تواند به‌شکل «the only solution available» نوشته شود.',
            false,
            'پس از the only، هر دو جایگاه مجاز است و شکل پس‌اسمی available بسیار رایج است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'جلسه‌ی شورای شهر',
        'با برنامه‌ریز شهری درباره‌ی طرح جامع حمل‌ونقل و بازخورد ساکنان گفت‌وگو کن.',
        ['communication', 'city-sustainability'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'town-hall',
            title: 'نشست مشورت عمومی شهرسازی',
            emoji: '🚲',
            setting: 'در سالن شورا با طراح شهری درباره‌ی طرح جدید تراموا صحبت می‌کنی.',
            turns: [
              say(
                'Hannah',
                'Did every neighbourhood association receive the updated tramway drawings?',
                'آیا همه‌ی انجمن‌های محلی نقشه‌های به‌روزشده‌ی تراموا را دریافت کردند؟',
              ),
              you(
                'Yes, we sent invitations to all residents involved last week.',
                [
                  'Yes, we sent invitations to all involving residents last week.',
                  'ساکنان درگیر پروژه بودند؛ شکل پس‌اسمی all residents involved درست است.',
                ],
                [
                  'Yes, we sent invitations to all involvedly residents last week.',
                  'involvedly قید است و اینجا نادرست است.',
                ],
              ),
              say(
                'Hannah',
                'Some commuters still argue we should just add two lanes to the ring road.',
                'بعضی از مسافران روزانه هنوز می‌گویند فقط دو خط به کمربندی اضافه کنیم.',
              ),
              you(
                'Honestly, widening motorways is a self-defeating way to cut congestion.',
                [
                  'Honestly, widening motorways is a self-defeated way to cut congestion.',
                  'روش خودویرانگر است (فاعلی)؛ پس self-defeating درست است.',
                ],
                [
                  'Honestly, widening motorways is a self-defeat way to cut congestion.',
                  'صفت مرکب استاندارد self-defeating است.',
                ],
              ),
              say(
                'Hannah',
                'How long will the new drainage and corridor upgrade take?',
                'ارتقای زهکشی و کریدور سبز چقدر طول می‌کشد؟',
              ),
              you(
                'It’s a five-year programme, and the benefits are well documented.',
                [
                  'It’s a five-years programme, and the benefits are well documented.',
                  'در صفت مرکب عددی اسم مفرد می‌ماند: a five-year programme.',
                ],
                [
                  'It’s a five-year programme, and the benefits are well-documenting.',
                  'مزایا مستند شده‌اند (مفعولی): well documented.',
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
        'چالش: صفت‌های پس‌اسمی و مرکب',
        'واژگان شهرسازی و قواعد صفت‌های پیشرفته را بیازما.',
        ['vocabulary', 'city-sustainability'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'derelict', 'متروکه و فرسوده', ['پرتراکم', 'کم‌کربن', 'منتخب']),
          qs('c2', 'salvage', 'نجات دادن و بازیافت کردن', [
            'پهنه‌بندی کردن',
            'مشورت کردن',
            'تراکم ایجاد کردن',
          ]),
          q(
            'c3',
            'All ___ agreed to postpone the demolition until autumn.',
            'councillors present',
            ['presenting councillors', 'councillors presently', 'presently councillors'],
          ),
          q('c4', 'The city adopted a ___ strategy to electrify municipal buses.', 'far-reaching', [
            'far-reached',
            'farly-reaching',
            'fars-reaching',
          ]),
          q(
            'c5',
            'Tram lines thrive in ___ neighbourhoods with walkable high streets.',
            'densely populated',
            ['densely-populated', 'dense-populated', 'densely populating'],
          ),
          qs('c6', 'zoning', 'پهنه‌بندی شهری', ['زهکشی', 'توقفگاه ناوگان', 'کریدور سبز']),
          q(
            'c7',
            'There is ___ in the consultant’s footnote on flood barriers.',
            'something worth noting',
            ['worth noting something', 'something worth to note', 'something noted worth'],
          ),
          q('c8', 'The ___ will address the urban sustainability summit tomorrow.', 'mayor elect', [
            'elect mayor',
            'electing mayor',
            'mayor electedly',
          ]),
        ],
      },
    ),
  ],
};
