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

const U = 'en-c1-1-clauses';

const newsroomList = vocabList(U, 'اتاق خبر و روزنامه‌نگاری تحقیقی', [
  ['embargo', 'ممنوعیت انتشار پیش از موعد', '🤐'],
  ['correspondent', 'خبرنگار اعزامی', '🎙️'],
  ['retract', 'پس گرفتن (خبر یا ادعا)', '↩️'],
  ['credibility', 'اعتبار، اعتمادپذیری', '🏅'],
  ['discrepancy', 'تناقض، مغایرت در ارقام', '🔍'],
  ['withhold', 'خودداری کردن از افشا', '🔒'],
  ['whistleblower', 'افشاگر فساد', '📣'],
  ['footage', 'تصاویر ویدیویی خبری', '🎥'],
  ['editorial', 'سرمقاله، تحریریه', '📰'],
  ['briefing', 'نشست خبری توجیهی', '🗣️'],
  ['verify', 'راستی‌آزمایی کردن', '✅'],
  ['circulation', 'تیراژ، میزان انتشار', '📊'],
]);

const mediaList = vocabList(U, 'رسانه، سیاست‌گذاری و ارجاع', [
  ['unverified', 'راستی‌آزمایی‌نشده', '❓'],
  ['broadcaster', 'شبکه‌ی پخش، رسانه', '📡'],
  ['press release', 'بیانیه‌ی مطبوعاتی', '📄'],
  ['flag', 'علامت‌گذاری و گزارش کردن خطا', '🚩'],
  ['defamation', 'افترا، تهمت رسانه‌ای', '⚖️'],
  ['redacted', 'سانسور و سیاه‌شده (در سند)', '⬛'],
  ['syndicate', 'پخش همزمان در چند رسانه', '🌐'],
  ['paywall', 'دیوار اشتراک پولی', '💳'],
  ['anchor', 'مجری اصلی خبر', '📺'],
  ['rumour', 'شایعه', '💬'],
  ['inquiry', 'تحقیق رسمی', '🔎'],
  ['copy', 'متن آماده‌ی چاپ خبر', '✍️'],
]);

const all = [...newsroomList, ...mediaList];

export const clauses: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 4,
    title: 'Dense Clauses',
    subtitle:
      'جمله‌واره‌های بی‌شخص (With + مفعول + -ing/pp، Given that) و موصولی کل جمله (, which / whereby)',
    emoji: '🧱',
    goals: [
      'با With + مفعول + -ing / اسم مفعول، پس‌زمینه و علت را فشرده بیان کنم',
      'از What with و Given (that) در نوشتار و گفتار تحلیلی استفاده کنم',
      'از خطای وصف معلق (dangling participle) در آغاز جمله پرهیز کنم',
      'با , which، at which point، in which case، by which time و whereby جمله‌ها را پیوند بدهم',
    ],
    grammar: ['non-finite & absolute clauses', 'sentential & formal relative clauses'],
    vocabFields: ['اتاق خبر و روزنامه‌نگاری تحقیقی', 'رسانه، سیاست‌گذاری و ارجاع'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'media-news', {
      a: {
        title: 'اتاق خبر و روزنامه‌نگاری تحقیقی',
        description: 'واژه‌های روزنامه‌نگاری حرفه‌ای و راستی‌آزمایی.',
        words: newsroomList,
      },
      b: {
        title: 'رسانه، سیاست‌گذاری و ارجاع',
        description: 'واژه‌هایی برای پخش، اشتراک و حقوق رسانه.',
        words: mediaList,
      },
      listen: [
        'embargo',
        'correspondent',
        'credibility',
        'discrepancy',
        'whistleblower',
        'broadcaster',
        'defamation',
        'paywall',
      ],
      spell: [
        ['unscramble', 'embargo', 'ممنوعیت انتشار پیش از موعد', '🤐'],
        ['unscramble', 'retract', 'پس گرفتن (خبر یا ادعا)', '↩️'],
        ['type', 'credibility', 'اعتبار، اعتمادپذیری', '🏅'],
        ['type', 'discrepancy', 'تناقض، مغایرت در ارقام', '🔍'],
        ['type', 'defamation', 'افترا، تهمت رسانه‌ای', '⚖️'],
        ['type', 'broadcaster', 'شبکه‌ی پخش، رسانه', '📡'],
      ],
    }),

    activity(
      U,
      'sort-dangling',
      'sortit',
      meta(
        'ساختار درست یا وصف معلق؟',
        'ببین فاعل جمله‌واره‌ی وصفی با فاعل جمله‌ی اصلی هم‌خوان است یا نه.',
        ['grammar', 'en-c11-nonfinite-clauses'],
        1,
        3,
      ),
      {
        instruction: 'آیا فاعل بخش اول با فاعل جمله‌ی اصلی درست هماهنگ شده است؟',
        buckets: [
          { id: 'clear', label: 'هماهنگ و درست', emoji: '✅' },
          { id: 'dangling', label: 'وصف معلق (نادرست)', emoji: '⚠️' },
        ],
        items: cards('c', [
          [
            'Scanning the transcript, the editor noticed a contradiction.',
            'clear',
            'سردبیر هنگام مرور متن متوجه تناقضی شد.',
          ],
          [
            'Scanning the transcript, a contradiction became obvious.',
            'dangling',
            'تناقض نمی‌تواند متن را مرور کند (وصف معلق).',
          ],
          [
            'Having verified both sources, the reporter filed the piece.',
            'clear',
            'خبرنگار پس از راستی‌آزمایی هر دو منبع، گزارش را ارسال کرد.',
          ],
          [
            'Having verified both sources, the article was published at dawn.',
            'dangling',
            'مقاله خودش منابع را راستی‌آزمایی نکرده است (وصف معلق).',
          ],
          [
            'With print circulation falling, papers depend on digital paywalls.',
            'clear',
            'با افت تیراژ چاپی، روزنامه‌ها به اشتراک دیجیتال متکی‌اند.',
          ],
          [
            'Walking into the studio, the bright lights blinded the guest.',
            'dangling',
            'نورها وارد استودیو نشده‌اند (وصف معلق).',
          ],
          [
            'Given the legal risk, the broadcaster withheld the footage.',
            'clear',
            'با توجه به ریسک حقوقی، شبکه از پخش تصاویر خودداری کرد.',
          ],
          [
            'Rushing to meet the deadline, several typos slipped into the copy.',
            'dangling',
            'غلط‌های تایپی عجله نکرده‌اند (وصف معلق).',
          ],
          [
            'Pressured by advertisers, the magazine retracted its editorial.',
            'clear',
            'مجله زیر فشار آگهی‌دهندگان سرمقاله‌اش را پس گرفت.',
          ],
          [
            'Editing the podcast late at night, the microphone suddenly died.',
            'dangling',
            'میکروفون پادکست را ویرایش نمی‌کرد (وصف معلق).',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-nonfinite',
      'gapfill',
      meta(
        'With + مفعول + -ing/pp، What with، Given that',
        'ساختار فشرده‌ی مناسب را برای هر جمله‌ی خبری انتخاب کن.',
        ['grammar', 'en-c11-nonfinite-clauses'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ the embargo lifted at midnight, news desks rushed to publish the leak.',
            'With',
            [
              ['Because', 'بعد از Because جمله‌ی کامل با فعل صرف‌شده می‌آید، نه اسم + اسم مفعول.'],
              ['Although', 'Although به جمله‌ی کامل نیاز دارد و معنی تضاد می‌دهد.'],
              [
                'Despite',
                'Despite معنی تضاد می‌دهد؛ اینجا رابطه‌ی زمانی/علتیِ همزمان است: With + O + pp.',
              ],
            ],
            'با برداشته شدن ممنوعیت انتشار در نیمه‌شب، تحریریه‌ها برای انتشار افشاگری شتافتند.',
          ),
          g(
            'g2',
            'With viewers ___ away from live television, broadcasters are investing in podcasts.',
            'drifting',
            [
              ['drift', 'در ساختار With + مفعول + صفت فاعلی، شکل -ing لازم است: drifting.'],
              [
                'drifted',
                'مفعول (viewers) خودش کار را انجام می‌دهد (معلوم)؛ پس drifting، نه drifted.',
              ],
              ['are drifting', 'بعد از With فعل صرف‌شده نمی‌آید؛ صفت فاعلی -ing می‌آید.'],
            ],
            'با فاصله گرفتن بینندگان از تلویزیون زنده، شبکه‌ها در پادکست سرمایه‌گذاری می‌کنند.',
          ),
          g(
            'g3',
            '___ the documents were heavily redacted, verifying the dates took weeks.',
            'Given that',
            [
              ['Given', 'وقتی بعدش جمله‌ی کامل (فاعل + فعل) می‌آید، Given that لازم است.'],
              ['What with', 'بعد از What with گروه اسمی می‌آید، نه جمله‌ی کامل.'],
              ['With', 'بعد از With جمله‌ی کامل با فعل صرف‌شده (were) نمی‌آید.'],
            ],
            'با توجه به اینکه اسناد به‌شدت سانسور شده بودند، راستی‌آزمایی تاریخ‌ها هفته‌ها طول کشید.',
          ),
          g(
            'g4',
            '___ the tight deadline and two conflicting leaks, nobody slept in the newsroom.',
            'What with',
            [
              ['Given that', 'بعد از Given that جمله‌ی کامل می‌آید، اما اینجا دو گروه اسمی داریم.'],
              ['While', 'While به جمله یا صفت فاعلی نیاز دارد، نه دو اسم به عنوان دلیل فشار.'],
              ['Whereas', 'Whereas برای مقایسه‌ی دو جمله‌ی متضاد است.'],
            ],
            'با این ضرب‌الاجل تنگ و دو افشاگری متناقض، هیچ‌کس در اتاق خبر نخوابید.',
          ),
          g(
            'g5',
            'With the key witness ___ from the studio, the debate lost its momentum.',
            'absent',
            [
              ['absenting', 'صفت ساده (absent) در الگوی With + مفعول + صفت دقیق و طبیعی است.'],
              ['was absent', 'بعد از With فعل صرف‌شده (was) نمی‌آید.'],
              ['to be absent', 'در ساختار With + O + صفت نیازی به to be نیست.'],
            ],
            'با غیبت شاهد کلیدی در استودیو، مناظره شتابش را از دست داد.',
          ),
          g(
            'g6',
            '___ the threat of defamation lawsuits, every paragraph is checked by lawyers.',
            'Given',
            [
              [
                'Given that',
                'اینجا بعد از جای خالی گروه اسمی داریم (بدون فعل)؛ پس Given بدون that.',
              ],
              ['Because', 'Because به جمله‌ی کامل نیاز دارد.'],
              ['Providing that', 'Providing that به معنی «به شرط اینکه» و با جمله‌ی کامل می‌آید.'],
            ],
            'با توجه به تهدید شکایت‌های افترا، هر پاراگراف توسط وکلا بررسی می‌شود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-relatives',
      'gapfill',
      meta(
        ', which، at which point، in which case، whereby',
        'پیوند موصولی رسمی و دقیق را در جای خالی بگذار.',
        ['grammar', 'en-c11-sentential-relatives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The paper retracted its front-page claim, ___ badly dented its credibility.',
            'which',
            [
              ['that', 'برای ارجاع به کل جمله‌ی قبل پس از ویرگول هرگز that نمی‌آید.'],
              ['what', 'what ضمیر موصولیِ پس از ویرگول برای ارجاع به جمله‌ی قبل نیست.'],
              ['whereby', 'whereby به معنی «که از طریق آن» است، نه فاعل فعل dented.'],
            ],
            'روزنامه ادعای صفحه‌ی اولش را پس گرفت که این امر به اعتبارش ضربه‌ی شدیدی زد.',
          ),
          g(
            'g2',
            'The anchor pressed the minister on the missing figures, ___ he abruptly ended the interview.',
            'at which point',
            [
              [
                'in which case',
                'in which case برای موقعیت فرضی («در آن صورت») است، نه لحظه‌ی واقعیِ بعدی.',
              ],
              ['by which time', 'by which time یعنی «تا آن زمان»، نه «درست در آن لحظه».'],
              ['whereby', 'whereby برای سازوکار و سیستم است، نه لحظه‌ی وقوع اتفاق.'],
            ],
            'مجری وزیر را روی ارقام گم‌شده تحت فشار گذاشت که در آن لحظه او مصاحبه را ناگهان قطع کرد.',
          ),
          g(
            'g3',
            'The footage may turn out to be altered, ___ the network will issue an apology.',
            'in which case',
            [
              [
                'at which point',
                'اینجا حالت احتمالی/شرطی داریم (may turn out)؛ پس in which case («در آن صورت»).',
              ],
              ['by which time', 'by which time زمانِ تکمیل شدن کاری تا یک مقطع است.'],
              ['whereby', 'whereby برای تعریف سیستم یا توافق است، نه نتیجه‌ی شرطی.'],
            ],
            'ممکن است مشخص شود تصاویر دستکاری شده‌اند که در آن صورت شبکه عذرخواهی خواهد کرد.',
          ),
          g(
            'g4',
            'The newspaper introduced a system ___ subscribers can flag factual discrepancies directly.',
            'whereby',
            [
              [
                'in which case',
                'in which case برای نتیجه‌ی یک فرض است، نه توصیف سازوکار یک سیستم.',
              ],
              ['at which point', 'at which point به لحظه‌ی زمانی اشاره دارد، نه روش کار سیستم.'],
              [
                'which',
                'بدون حرف اضافه (by which / whereby)، جمله‌ی بعد از which کامل است و پیوند ناقص می‌ماند.',
              ],
            ],
            'روزنامه سامانه‌ای معرفی کرد که از طریق آن مشترکان می‌توانند مغایرت‌های واقعی را مستقیم گزارش دهند.',
          ),
          g(
            'g5',
            'The inquiry is not expected to finish until November, ___ public interest may have faded.',
            'by which time',
            [
              [
                'in which case',
                'اینجا به مقطعی در آینده (November) اشاره داریم و تا آن زمان اتفاقی افتاده است: by which time.',
              ],
              ['whereby', 'whereby برای سازوکار است، نه مقطع زمانی.'],
              [
                'at which point',
                'با may have faded (کامل)، قید «تا آن زمان» (by which time) هماهنگ است.',
              ],
            ],
            'انتظار نمی‌رود تحقیق تا نوامبر تمام شود که تا آن زمان شاید علاقه‌ی عمومی فروکش کرده باشد.',
          ),
          g(
            'g6',
            'Two correspondents resigned on the same day, which ___ speculation of an internal rift.',
            'fuelled',
            [
              ['were fuelling', 'ارجاعِ which به کل جمله‌ی قبل مفرد است؛ فعل جمع were غلط است.'],
              ['are fuelling', 'هم زمان گذشته است (resigned) و هم ارجاع به کل جمله مفرد است.'],
              [
                'have fuelled',
                'با whichِ ارجاع به کل جمله فعل مفرد (has / fuelled) می‌آید، نه جمع have.',
              ],
            ],
            'دو خبرنگار در یک روز استعفا دادند که این امر به گمانه‌زنی درباره‌ی شکاف داخلی دامن زد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های فشرده و موصولی',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-sentential-relatives'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'با توجه به حساسیت افشاگری، روزنامه نام منبع را محفوظ نگه داشت.',
            [
              'Given',
              'the',
              'sensitivity',
              'of',
              'the',
              'leak,',
              'the',
              'paper',
              'withheld',
              'the',
              'source’s',
              'name.',
            ],
            { extra: ['that'] },
          ),
          sent(
            's2',
            'آن‌ها سازوکاری ایجاد کردند که از طریق آن خوانندگان می‌توانند خطاها را گزارش دهند.',
            ['They', 'created', 'a', 'system', 'whereby', 'readers', 'can', 'flag', 'errors.'],
            { extra: ['what'] },
          ),
          sent('s3', 'شبکه ممکن است پخش را به تعویق بیندازد که در آن صورت بیانیه می‌دهیم.', [
            'The',
            'network',
            'may',
            'delay',
            'the',
            'broadcast,',
            'in',
            'which',
            'case',
            'we',
            'will',
            'issue',
            'a',
            'statement.',
          ]),
          sent(
            's4',
            'با افت فروش چاپی، رسانه‌ها به اشتراک دیجیتال متکی‌اند.',
            [
              'With',
              'print',
              'sales',
              'falling,',
              'outlets',
              'rely',
              'on',
              'digital',
              'subscriptions.',
            ],
            { extra: ['fall'] },
          ),
          sent('s5', 'مجری سوال سختی پرسید که در آن لحظه مهمان استودیو را ترک کرد.', [
            'The',
            'anchor',
            'asked',
            'a',
            'tough',
            'question,',
            'at',
            'which',
            'point',
            'the',
            'guest',
            'left.',
          ]),
          sent('s6', 'سردبیر خبر را پس گرفت که این امر به اعتبار روزنامه آسیب زد.', [
            'The',
            'editor',
            'retracted',
            'the',
            'story,',
            'which',
            'damaged',
            'the',
            'paper’s',
            'credibility.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز جمله‌واره‌های فشرده',
        'درست یا غلط؟',
        ['grammar', 'en-c11-sentential-relatives'],
        2,
        2,
      ),
      {
        seconds: 55,
        statements: [
          tf(
            'b1',
            'جمله‌ی «The editor retracted the piece, which stunned the staff.» درست است.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «The editor retracted the piece, that stunned the staff.» درست است.',
            false,
            'برای ارجاع به کل جمله‌ی قبل پس از ویرگول فقط which می‌آید، نه that.',
          ),
          tf('b3', 'وقتی «, which» به کل جمله‌ی قبل اشاره می‌کند، فعل بعدش همیشه مفرد است.', true),
          tf(
            'b4',
            'جمله‌ی «With the cameras roll, the correspondent began speaking.» درست است.',
            false,
            'در ساختار With + مفعول + صفت فاعلی، شکل -ing لازم است: With the cameras rolling.',
          ),
          tf(
            'b5',
            'واژه‌ی «whereby» در متن رسمی پس از اسم‌هایی مثل system، scheme یا policy می‌آید.',
            true,
          ),
          tf(
            'b6',
            'جمله‌ی «Given that the tight deadline, we cut two sections.» درست است.',
            false,
            'قبل از گروه اسمی بدون فعل از Given (بدون that) استفاده می‌کنیم.',
          ),
          tf(
            'b7',
            'در جمله‌ی «Reading the press release, the mistake was obvious» خطای وصف معلق وجود دارد.',
            true,
          ),
          tf(
            'b8',
            'عبارت «in which case» به معنی «تا آن زمان» است.',
            false,
            'in which case یعنی «که در آن صورت»؛ «تا آن زمان» برابر by which time است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست تحریریه پیش از چاپ',
        'در اتاق خبر با سردبیر درباره‌ی راستی‌آزمایی یک افشاگری تصمیم بگیر.',
        ['communication', 'media-news'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'newsroom',
            title: 'تصمیم پیش از ضرب‌الاجل',
            emoji: '📰',
            setting: 'یک ساعت مانده به چاپ، با سردبیر درباره‌ی گزارش تحقیقی صحبت می‌کنی.',
            turns: [
              say(
                'Claire',
                'The whistleblower sent twenty redacted pages, and legal hasn’t signed off yet.',
                'افشاگر بیست صفحه‌ی سانسورشده فرستاده و بخش حقوقی هنوز تأیید نکرده است.',
              ),
              you(
                'Given that legal hasn’t cleared it, we should hold the story until tomorrow.',
                [
                  'Given legal hasn’t cleared it, we should hold the story.',
                  'در لحن رسمی پیش از جمله‌ی کامل (legal hasn’t cleared)، Given that دقیق‌تر است.',
                ],
                [
                  'What with legal hasn’t cleared it, we should hold the story.',
                  'بعد از What with گروه اسمی می‌آید، نه جمله‌ی کامل.',
                ],
              ),
              say(
                'Claire',
                'What if the rival paper breaks the embargo before our morning edition?',
                'اگر روزنامه‌ی رقیب پیش از نسخه‌ی صبح ما ممنوعیت انتشار را بشکند چه؟',
              ),
              you(
                'In which case we can publish our verified summary online immediately.',
                [
                  'By which time we can publish our verified summary online immediately.',
                  'برای حالت فرضی «در آن صورت» از in which case استفاده می‌کنیم، نه by which time.',
                ],
                [
                  'Whereby we can publish our verified summary online immediately.',
                  'whereby برای سازوکار یک سیستم است، نه پاسخ به حالت فرضی.',
                ],
              ),
              say(
                'Claire',
                'Good call. Did the spokesperson comment on the missing figures at all?',
                'تصمیم خوبی است. سخنگو اصلاً درباره‌ی ارقام گم‌شده نظری داد؟',
              ),
              you(
                'He refused to answer, which only deepened our doubts about the report.',
                [
                  'He refused to answer, that only deepened our doubts about the report.',
                  'برای ارجاع به کل جمله‌ی قبل پس از ویرگول باید which بیاید، نه that.',
                ],
                [
                  'He refused to answer, what only deepened our doubts about the report.',
                  'در انگلیسی استاندارد برای ارجاع به جمله‌ی قبل از which استفاده می‌کنیم، نه what.',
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
        'چالش: جمله‌واره‌های فشرده',
        'واژه‌های رسانه و ساختارهای موصولی را بسنج.',
        ['vocabulary', 'media-news'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'discrepancy', 'تناقض، مغایرت در ارقام', [
            'تیراژ',
            'سرمقاله',
            'نشست خبری توجیهی',
          ]),
          qs('c2', 'withhold', 'خودداری کردن از افشا', [
            'راستی‌آزمایی کردن',
            'پس گرفتن',
            'علامت‌گذاری کردن',
          ]),
          q(
            'c3',
            'The network launched a scheme ___ viewers can verify archive clips.',
            'whereby',
            ['what', 'in which case', 'at which point'],
          ),
          q('c4', 'With the deadline ___, editors worked through the night.', 'approaching', [
            'approaches',
            'approached',
            'is approaching',
          ]),
          q(
            'c5',
            'The trial may run until June, ___ the witnesses will have moved abroad.',
            'by which time',
            ['whereby', 'in which case', 'that'],
          ),
          qs('c6', 'redacted', 'سانسور و سیاه‌شده (در سند)', [
            'راستی‌آزمایی‌نشده',
            'معتبر',
            'معمولی',
          ]),
          q('c7', 'Both outlets issued corrections, ___ helped calm the controversy.', 'which', [
            'that',
            'what',
            'which they',
          ]),
          q('c8', '___ the unverified nature of the clip, we chose not to air it.', 'Given', [
            'Given that',
            'Because',
            'Whereas',
          ]),
        ],
      },
    ),
  ],
};
