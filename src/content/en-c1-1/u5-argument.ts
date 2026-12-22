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

const U = 'en-c1-1-argument';

const debateList = vocabList(U, 'سخنرانی، مناظره و مدیریت بحث', [
  ['consensus', 'اجماع، توافق همگانی', '🤝'],
  ['motion', 'پیشنهاد رسمی در جلسه', '📜'],
  ['quorum', 'حد نصاب رسمی جلسه', '👥'],
  ['deadlock', 'بن‌بست در مذاکره', '🚧'],
  ['panellist', 'عضو میزگرد', '🎙️'],
  ['moderator', 'مدیر جلسه، مجری مناظره', '🎛️'],
  ['adjourn', 'تعطیل یا موکول کردن جلسه', '🔔'],
  ['rebuttal', 'پاسخ ردیه، نقض استدلال', '↩️'],
  ['counterargument', 'استدلال متقابل', '⚖️'],
  ['premise', 'پیش‌فرض، مقدمه‌ی استدلال', '🧱'],
  ['scepticism', 'تردید، بدبینی سنجیده', '🤨'],
  ['unanimous', 'به اتفاق آرا', '✅'],
]);

const logicList = vocabList(U, 'منطق، علت و پیوند استدلال', [
  ['advocate', 'حامی، مدافع یک ایده', '📣'],
  ['shelve', 'بایگانی کردن یا کنار گذاشتن طرح', '🗄️'],
  ['substantial', 'چشمگیر، قابل‌توجه', '📈'],
  ['fragile', 'شکننده، ناپایدار', '🧊'],
  ['transparency', 'شفافیت', '🔎'],
  ['flawed', 'دارای ایراد منطقی', '⚠️'],
  ['compelling', 'قانع‌کننده، متقاعدکننده', '💡'],
  ['pragmatic', 'عمل‌گرا، واقع‌بینانه', '🧭'],
  ['concession', 'امتیازدهی، پذیرش بخشی از نظر مقابل', '🤲'],
  ['delegate', 'نماینده‌ی حاضر در کنفرانس', '🪪'],
  ['agenda', 'دستور جلسه', '📋'],
  ['outcome', 'پیامد، نتیجه‌ی نهایی', '🎯'],
]);

const all = [...debateList, ...logicList];

export const argument: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 5,
    title: 'Building an Argument',
    subtitle:
      'تضاد و پذیرش رسمی (notwithstanding / albeit / much as) و علت و نتیجه (stem from / hence / thereby)',
    emoji: '🎤',
    goals: [
      'با notwithstanding، albeit، much as و granted (that) دیدگاه مقابل را سنجیده بپذیرم',
      'با Even so و All the same به موضع اصلی خود برگردم',
      'با stem from و give rise to رابطه‌ی علت و معلول را دقیق بیان کنم',
      'از on the grounds that، hence و thereby + -ing در سخنرانی و متن تحلیلی استفاده کنم',
    ],
    grammar: ['concessive structures (C1)', 'cause & consequence (C1)'],
    vocabFields: ['سخنرانی، مناظره و مدیریت بحث', 'منطق، علت و پیوند استدلال'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'presenting-moderating', {
      a: {
        title: 'سخنرانی، مناظره و مدیریت بحث',
        description: 'واژه‌های کلیدی برای اداره‌ی میزگرد و پاسخ به استدلال مقابل.',
        words: debateList,
      },
      b: {
        title: 'منطق، علت و پیوند استدلال',
        description: 'واژه‌هایی برای ارزیابی شواهد و نتیجه‌گیری رسمی.',
        words: logicList,
      },
      listen: [
        'consensus',
        'quorum',
        'deadlock',
        'moderator',
        'rebuttal',
        'scepticism',
        'transparency',
        'compelling',
      ],
      spell: [
        ['unscramble', 'quorum', 'حد نصاب رسمی جلسه', '👥'],
        ['unscramble', 'premise', 'پیش‌فرض، مقدمه‌ی استدلال', '🧱'],
        ['type', 'consensus', 'اجماع، توافق همگانی', '🤝'],
        ['type', 'rebuttal', 'پاسخ ردیه، نقض استدلال', '↩️'],
        ['type', 'pragmatic', 'عمل‌گرا، واقع‌بینانه', '🧭'],
        ['type', 'adjourn', 'تعطیل یا موکول کردن جلسه', '🔔'],
      ],
    }),

    activity(
      U,
      'sort-concession-cause',
      'sortit',
      meta(
        'پذیرش و تضاد یا علت و نتیجه؟',
        'تشخیص بده هر جمله رابطه‌ی تضاد و پذیرش را نشان می‌دهد یا علت و پیامد را.',
        ['grammar', 'en-c11-concessive-c1'],
        1,
        3,
      ),
      {
        instruction: 'این جمله بیانگر تضاد/پذیرش است یا علت/نتیجه؟',
        buckets: [
          { id: 'concession', label: 'تضاد و پذیرش', emoji: '⚖️' },
          { id: 'cause', label: 'علت و نتیجه', emoji: '🔗' },
        ],
        items: cards('c', [
          [
            'Notwithstanding initial scepticism, the motion passed.',
            'concession',
            'با وجود تردید اولیه، پیشنهاد تصویب شد.',
          ],
          [
            'The deadlock stems from conflicting budget priorities.',
            'cause',
            'بن‌بست از اولویت‌های بودجه‌ای متعارض ناشی می‌شود.',
          ],
          [
            'The panel reached a consensus, albeit a fragile one.',
            'concession',
            'میزگرد به اجماع رسید، هرچند اجماعی شکننده.',
          ],
          [
            'Vague wording can give rise to costly disputes.',
            'cause',
            'عبارت‌بندی مبهم می‌تواند موجب اختلاف‌های پرهزینه شود.',
          ],
          [
            'Much as I respect the speaker, I question her figures.',
            'concession',
            'هرچند به سخنران احترام می‌گذارم، در ارقامش تردید دارم.',
          ],
          [
            'Attendance doubled; hence the need for a larger hall.',
            'cause',
            'شمار حاضران دو برابر شد؛ از این رو نیاز به سالن بزرگ‌تر پیش آمد.',
          ],
          [
            'The sample was small. Even so, the trend is hard to ignore.',
            'concession',
            'نمونه کوچک بود. با این حال، نادیده گرفتن روند دشوار است.',
          ],
          [
            'The moderator enforced time limits, thereby keeping the debate focused.',
            'cause',
            'مجری محدودیت زمانی گذاشت و بدین ترتیب بحث را متمرکز نگه داشت.',
          ],
          [
            'Granted that the pilot cost more, the savings are substantial.',
            'concession',
            'قبول که طرح آزمایشی گران‌تر بود، اما صرفه‌جویی‌ها چشمگیر است.',
          ],
          [
            'The motion was shelved on the grounds that it lacked evidence.',
            'cause',
            'پیشنهاد به این دلیل که شواهد کافی نداشت کنار گذاشته شد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-concessive',
      'gapfill',
      meta(
        'notwithstanding، albeit، much as، granted that',
        'پیوند تضاد و پذیرش مناسب را با توجه به ساختار پس از آن انتخاب کن.',
        ['grammar', 'en-c11-concessive-c1'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ fierce opposition from two delegates, the chair called a vote.',
            'Notwithstanding',
            [
              ['Although', 'بعد از Although جمله‌ی کامل با فعل می‌آید، نه گروه اسمی.'],
              ['Much as', 'Much as به فاعل و فعل نیاز دارد، نه گروه اسمی.'],
              ['Even so', 'Even so یک قید مستقل آغاز جمله با ویرگول است، نه حرف اضافه پیش از اسم.'],
            ],
            'با وجود مخالفت شدید دو نماینده، رئیس جلسه رأی‌گیری اعلام کرد.',
          ),
          g(
            'g2',
            'The committee approved a pragmatic compromise, ___ a temporary one.',
            'albeit',
            [
              [
                'although',
                'بعد از although معمولاً جمله‌ی کامل می‌آید؛ پیش از یک گروه اسمی کوتاه albeit دقیق است.',
              ],
              [
                'despite',
                'despite رابطه‌ی تضاد با اسم بیرونی است، نه تعدیلِ صفت/گروه اسمیِ همان اسم.',
              ],
              ['even so', 'Even so بین دو جمله‌ی مستقل می‌آید، نه وسط یک گروه اسمی.'],
            ],
            'کمیته سازش عمل‌گرایانه‌ای را تصویب کرد، هرچند موقتی.',
          ),
          g(
            'g3',
            '___ I admire the panellist’s clarity, her core premise remains flawed.',
            'Much as',
            [
              ['Notwithstanding', 'بعد از Notwithstanding اسم می‌آید، نه فاعل + فعل (I admire).'],
              ['Albeit', 'بعد از albeit هرگز فاعل و فعل صرف‌شده نمی‌آید.'],
              ['All the same', 'All the same قید ربط بین دو جمله است، نه حرف ربط وابسته‌ساز.'],
            ],
            'هرچند وضوح سخن عضو میزگرد را تحسین می‌کنم، پیش‌فرض اصلی‌اش همچنان ایراد دارد.',
          ),
          g(
            'g4',
            '___ the timeline is tight, postponing the summit would weaken our case.',
            'Granted that',
            [
              ['Notwithstanding', 'بعد از Notwithstanding گروه اسمی می‌آید، نه جمله‌ی کامل.'],
              ['Albeit', 'albeit پیش از جمله‌ی کامل با فعل نمی‌آید.'],
              ['Even so', 'Even so حرف ربط وابسته‌ساز برای شروع جمله‌ی پیرو نیست.'],
            ],
            'قبول است که جدول زمانی فشرده است، اما به تعویق انداختن نشست استدلال ما را ضعیف می‌کند.',
          ),
          g(
            'g5',
            'Her rebuttal addressed only half the objections. ___, it swayed undecided voters.',
            'Even so',
            [
              ['Albeit', 'albeit جمله‌ی مستقل جدید با ویرگول را شروع نمی‌کند.'],
              ['Notwithstanding', 'Notwithstanding حرف اضافه است و به اسم نیاز دارد.'],
              ['Much as', 'Much as حرف ربط وابسته‌ساز است و بدون جمله‌ی دوم کامل نمی‌شود.'],
            ],
            'پاسخ ردیه‌ی او فقط به نیمی از اعتراض‌ها پرداخت. با این حال، رأی‌دهندگان مردد را متقاعد کرد.',
          ),
          g(
            'g6',
            'The policy delivered substantial gains, ___ at a slower pace than advocates promised.',
            'albeit',
            [
              [
                'however',
                'however پیش از یک عبارت حرف‌اضافه‌ای کوتاه مثل at a slower pace طبیعی نیست.',
              ],
              ['granted', 'granted به معنی «قبول است که» پیش از جمله‌ی کامل می‌آید.'],
              ['much as', 'much as به فاعل و فعل نیاز دارد.'],
            ],
            'سیاست جدید دستاوردهای چشمگیری داشت، هرچند با سرعتی کندتر از وعده‌ی حامیانش.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-cause-consequence',
      'gapfill',
      meta(
        'stem from، give rise to، hence، thereby، on the grounds that',
        'فعل یا پیوند علت و نتیجه‌ی دقیق را در جای خالی بگذار.',
        ['grammar', 'en-c11-cause-consequence-c1'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Most of the audience’s scepticism ___ a lack of transparency in the audit.',
            'stems from',
            [
              [
                'gives rise to',
                'جهت رابطه برعکس است: تردید از نبود شفافیت ناشی می‌شود (stem from)، نه اینکه باعث آن شود.',
              ],
              [
                'gives rise from',
                'این ترکیب غلط است؛ give rise همیشه با to می‌آید و stem با from.',
              ],
              ['hence', 'اینجا جای خالی به فعل اصلی جمله نیاز دارد، نه قید.'],
            ],
            'بیشتر تردید مخاطبان از نبود شفافیت در حسابرسی ناشی می‌شود.',
          ),
          g(
            'g2',
            'Ambiguous criteria can ___ unnecessary deadlocks during committee reviews.',
            'give rise to',
            [
              ['stem from', 'معیارهای مبهم علت‌اند و بن‌بست نتیجه؛ پس give rise to («موجب شدن»).'],
              ['stems from', 'هم جهت رابطه برعکس است و هم بعد از can فعل ساده می‌آید.'],
              ['thereby', 'بعد از can به فعل نیاز داریم، نه قید thereby.'],
            ],
            'معیارهای مبهم می‌تواند موجب بن‌بست‌های غیرضروری در بررسی‌های کمیته شود.',
          ),
          g(
            'g3',
            'They merged the two working groups, ___ eliminating duplicate reports.',
            'thereby',
            [
              ['hence', 'پیش از فعل-ing برای بیان نتیجه‌ی مستقیم عمل قبل، thereby دقیق است.'],
              [
                'on the grounds that',
                'on the grounds that علت را بیان می‌کند و جمله‌ی کامل می‌خواهد.',
              ],
              [
                'consequently',
                'consequently معمولاً با جمله‌ی کامل می‌آید، نه مستقیم قبل از -ing پس از ویرگول.',
              ],
            ],
            'دو کارگروه را ادغام کردند و بدین ترتیب گزارش‌های تکراری را حذف کردند.',
          ),
          g(
            'g4',
            'The chair adjourned the meeting ___ no quorum was present.',
            'on the grounds that',
            [
              [
                'on the ground that',
                'در این عبارت رسمی، grounds همیشه جمع است: on the grounds that.',
              ],
              ['hence', 'hence نتیجه را بیان می‌کند، نه علت تعطیل شدن جلسه را.'],
              ['thereby', 'thereby پیامد را با فعل-ing بیان می‌کند، نه دلیل با جمله‌ی کامل.'],
            ],
            'رئیس جلسه را به این دلیل که حد نصاب وجود نداشت تعطیل کرد.',
          ),
          g(
            'g5',
            'Three panellists cancelled overnight; ___ the revised agenda.',
            'hence',
            [
              ['thereby', 'thereby پیش از فعل-ing می‌آید، اما اینجا گروه اسمی بدون فعل داریم.'],
              ['because', 'because به جمله‌ی کامل نیاز دارد و علت را معرفی می‌کند، نه نتیجه را.'],
              ['stemming from', 'دستور جلسه‌ی جدید نتیجه‌ی لغو شدن است، نه علت آن.'],
            ],
            'سه عضو میزگرد شبانه لغو کردند؛ از این رو دستور جلسه‌ی اصلاح‌شده پیش آمد.',
          ),
          g(
            'g6',
            'The counterargument lacked empirical data. ___, the board rejected the amendment.',
            'Consequently',
            [
              ['Thereby', 'thereby جمله‌ی مستقل جدید با ویرگول را شروع نمی‌کند.'],
              [
                'On the grounds that',
                'این عبارت علت می‌آورد و با جمله‌ی کامل در نقش پیرو به کار می‌رود.',
              ],
              ['Albeit', 'albeit بیانگر تضاد کوتاه است، نه نتیجه‌گیری.'],
            ],
            'استدلال متقابل داده‌ی تجربی نداشت. در نتیجه، هیئت‌مدیره اصلاحیه را رد کرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'ساختن استدلال منسجم',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-concessive-c1'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'با وجود تردید اولیه، پیشنهاد به اتفاق آرا تصویب شد.',
            [
              'Notwithstanding',
              'initial',
              'scepticism,',
              'the',
              'motion',
              'passed',
              'unanimously.',
            ],
            { extra: ['although'] },
          ),
          sent(
            's2',
            'میزگرد به اجماع رسید، هرچند اجماعی شکننده.',
            ['The', 'panel', 'reached', 'a', 'consensus,', 'albeit', 'a', 'fragile', 'one.'],
            { extra: ['was'] },
          ),
          sent(
            's3',
            'هرچند به او احترام می‌گذارم، با نتیجه‌گیری‌اش مخالفم.',
            ['Much', 'as', 'I', 'respect', 'her,', 'I', 'disagree', 'with', 'her', 'conclusion.'],
            { extra: ['but'] },
          ),
          sent(
            's4',
            'آن‌ها زمان‌بندی سخت‌گیرانه گذاشتند و بدین ترتیب بحث را متمرکز نگه داشتند.',
            [
              'They',
              'set',
              'strict',
              'time',
              'limits,',
              'thereby',
              'keeping',
              'the',
              'debate',
              'focused.',
            ],
            { extra: ['keep'] },
          ),
          sent('s5', 'بن‌بست از نبود شفافیت ناشی می‌شود.', [
            'The',
            'deadlock',
            'stems',
            'from',
            'a',
            'lack',
            'of',
            'transparency.',
          ]),
          sent('s6', 'طرح به این دلیل که شواهد کافی نداشت کنار گذاشته شد.', [
            'The',
            'proposal',
            'was',
            'shelved',
            'on',
            'the',
            'grounds',
            'that',
            'it',
            'lacked',
            'evidence.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز استدلال و پیوندها',
        'درست یا غلط؟',
        ['grammar', 'en-c11-cause-consequence-c1'],
        2,
        2,
      ),
      {
        seconds: 55,
        statements: [
          tf('b1', 'جمله‌ی «The reform worked, albeit slowly.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «The reform worked, albeit it took years.» درست است.',
            false,
            'بعد از albeit فاعل و فعل صرف‌شده نمی‌آید؛ باید گفت although it took years.',
          ),
          tf(
            'b3',
            'جمله‌ی «Much as I agree with the premise, but I doubt the outcome.» درست است.',
            false,
            'در انگلیسی بعد از جمله‌واره‌ی Much as هرگز but اضافه نمی‌شود.',
          ),
          tf(
            'b4',
            'عبارت «Notwithstanding the delay, the summit opened on schedule.» درست است.',
            true,
          ),
          tf(
            'b5',
            'جمله‌ی «They simplified the rules, thereby encourage participation.» درست است.',
            false,
            'بعد از thereby شکل -ing می‌آید: thereby encouraging participation.',
          ),
          tf('b6', 'در عبارت رسمی «on the grounds that»، واژه‌ی grounds همیشه جمع است.', true),
          tf(
            'b7',
            'جمله‌ی «The dispute gave rise from poor communication.» درست است.',
            false,
            'می‌گوییم stemmed from (ناشی شد از) یا Poor communication gave rise to the dispute.',
          ),
          tf(
            'b8',
            'در «Attendance doubled; hence the need for a larger hall»، بعد از hence گروه اسمی بدون فعل آمده و درست است.',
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
        'اداره‌ی یک میزگرد پرتنش',
        'در یک نشست تخصصی با مدیر جلسه درباره‌ی ادامه‌ی مناظره و رأی‌گیری تصمیم بگیر.',
        ['communication', 'presenting-moderating'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'panel',
            title: 'جمع‌بندی میزگرد',
            emoji: '🎤',
            setting: 'در پایان یک میزگرد تخصصی، با مجری درباره‌ی پاسخ به اعتراض‌ها صحبت می‌کنی.',
            turns: [
              say(
                'Nadia',
                'Two delegates still think the pilot cost far too much to justify a full rollout.',
                'دو نماینده هنوز فکر می‌کنند طرح آزمایشی خیلی پرهزینه بوده و اجرای کامل را توجیه نمی‌کند.',
              ),
              you(
                'Granted that the pilot cost more, the long-term savings are substantial.',
                [
                  'Albeit the pilot cost more, the long-term savings are substantial.',
                  'بعد از albeit جمله‌ی کامل (فاعل + فعل) نمی‌آید؛ اینجا Granted that درست است.',
                ],
                [
                  'Notwithstanding the pilot cost more, the long-term savings are substantial.',
                  'بعد از Notwithstanding گروه اسمی می‌آید، نه جمله‌ی کامل.',
                ],
              ),
              say(
                'Nadia',
                'True. Why do you think their rebuttal gained so much traction on the floor?',
                'درست است. به نظرت چرا ردیه‌ی آن‌ها در سالن این‌قدر توجه جلب کرد؟',
              ),
              you(
                'Most of the scepticism stems from the fact that the budget appendix was released late.',
                [
                  'Most of the scepticism gives rise to the fact that the budget appendix was released late.',
                  'اینجا تردید نتیجه است و انتشار دیرهنگام علت؛ پس stems from، نه gives rise to.',
                ],
                [
                  'Most of the scepticism stems to the fact that the budget appendix was released late.',
                  'حرف اضافه‌ی درست بعد از stem همیشه from است، نه to.',
                ],
              ),
              say(
                'Nadia',
                'If we publish the full breakdown tonight, how will that help tomorrow’s vote?',
                'اگر امشب جزئیات کامل را منتشر کنیم، به رأی‌گیری فردا چطور کمک می‌کند؟',
              ),
              you(
                'It will clarify every figure, thereby removing the main excuse to adjourn.',
                [
                  'It will clarify every figure, thereby remove the main excuse to adjourn.',
                  'بعد از thereby باید فعل-ing بیاید: thereby removing.',
                ],
                [
                  'It will clarify every figure, hence removing the main excuse to adjourn.',
                  'پیش از فعل-ing برای بیان پیامد مستقیمِ عمل قبل، thereby دقیق‌تر از hence است.',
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
        'چالش: ساختار استدلال',
        'واژه‌ها و پیوندهای منطقی این درس را بسنج.',
        ['vocabulary', 'presenting-moderating'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'rebuttal', 'پاسخ ردیه، نقض استدلال', [
            'حد نصاب رسمی جلسه',
            'دستور جلسه',
            'اجماع',
          ]),
          qs('c2', 'deadlock', 'بن‌بست در مذاکره', ['شفافیت', 'پیشنهاد رسمی', 'امتیازدهی']),
          q('c3', 'The committee reached an agreement, ___ a tentative one.', 'albeit', [
            'although',
            'much as',
            'even so',
          ]),
          q(
            'c4',
            'The chair shelved the motion ___ it had not been circulated in time.',
            'on the grounds that',
            ['on the ground that', 'hence', 'thereby'],
          ),
          q(
            'c5',
            'They introduced a five-minute rule, ___ giving every delegate a turn.',
            'thereby',
            ['hence', 'albeit', 'notwithstanding'],
          ),
          qs('c6', 'compelling', 'قانع‌کننده، متقاعدکننده', [
            'شکننده',
            'دارای ایراد منطقی',
            'به اتفاق آرا',
          ]),
          q('c7', '___ I appreciate the gesture, the core issue remains unresolved.', 'Much as', [
            'Notwithstanding',
            'Albeit',
            'Consequently',
          ]),
          q('c8', 'Conflicting regulations often ___ costly delays.', 'give rise to', [
            'stem from',
            'give rise from',
            'stem to',
          ]),
        ],
      },
    ),
  ],
};
