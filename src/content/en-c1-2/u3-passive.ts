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

const U = 'en-c1-2-passive';

const courtList = vocabList(U, 'دادگاه و فرایند قانونی', [
  ['statute', 'قانون مصوب', '📜'],
  ['affidavit', 'سوگندنامه‌ی کتبی', '✍️'],
  ['defendant', 'متهم، خوانده', '🧑‍⚖️'],
  ['verdict', 'حکم نهایی دادگاه', '🔨'],
  ['alibi', 'دلیل نبودن در محل جرم', '🕵️'],
  ['exhibit', 'مدرک ارائه‌شده در دادگاه', '🗂️'],
  ['bailiff', 'مأمور انتظامات دادگاه', '🛡️'],
  ['recess', 'تنفس در جلسه‌ی دادگاه', '⏸️'],
  ['appeal', 'درخواست تجدیدنظر', '📑'],
  ['mandate', 'حکم مأموریت، اختیار قانونی', '🏛️'],
  ['notarise', 'تأیید رسمی در دفترخانه کردن', '🔏'],
  ['confiscate', 'توقیف و ضبط کردن', '🚫'],
]);

const changeList = vocabList(U, 'تغییر، انحلال و فعل‌های ارگاتیو', [
  ['shatter', 'خرد شدن یا خرد کردن', '💥'],
  ['adjourn', 'به تعویق افتادن یا انداختن جلسه', '🕰️'],
  ['dissolve', 'منحل شدن یا منحل کردن', '💧'],
  ['escalate', 'تشدید شدن یا تشدید کردن', '📈'],
  ['collapse', 'فرو ریختن', '🏚️'],
  ['break up', 'پراکنده شدن یا متفرق کردن', '💨'],
  ['amend', 'اصلاح قانونی کردن', '📝'],
  ['seal', 'مهروموم کردن', '🔒'],
  ['freeze', 'مسدود کردن یا یخ زدن', '❄️'],
  ['resume', 'از سر گرفته شدن یا از سر گرفتن', '▶️'],
  ['vanish', 'ناپدید شدن', '🌫️'],
  ['comply', 'پیروی و تمکین کردن', '✅'],
]);

const all = [...courtList, ...changeList];

export const passive: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 3,
    title: 'Advanced Passive',
    subtitle:
      'الگوهای پیشرفته‌ی مجهول و فعل‌های ارگاتیو: have/get + O + -ing/pp، need + -ing، be to be و The door opened',
    emoji: '⚖️',
    goals: [
      'با have/get + مفعول + اسم مفعول یا -ing تجربه‌ها و مدیریت وضعیت‌ها را بیان کنم',
      'از need + -ing و be + to be + اسم مفعول در متن‌های حقوقی و رسمی استفاده کنم',
      'فعل‌های ارگاتیو مثل shatter، increase و break up را بدون مجهولِ اضافی به کار ببرم',
      'تشخیص بدهم چه زمانی مجهول لازم است و چه زمانی فعل معلوم ارگاتیو طبیعی‌تر است',
    ],
    grammar: [
      'have/get + object + -ing / past participle, need + -ing, be + to be + pp',
      'ergative verbs used transitively and intransitively without passive',
    ],
    vocabFields: ['دادگاه و فرایند قانونی', 'تغییر، انحلال و فعل‌های ارگاتیو'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'law-crime', {
      a: {
        title: 'دادگاه و فرایند قانونی',
        description: 'واژگان کلیدی حقوقی، اسناد و جلسه‌ی دادگاه.',
        words: courtList,
      },
      b: {
        title: 'تغییر، انحلال و فعل‌های ارگاتیو',
        description: 'فعل‌هایی برای توصیف تغییر وضعیت و روندها.',
        words: changeList,
      },
      listen: [
        'statute',
        'affidavit',
        'defendant',
        'verdict',
        'confiscate',
        'shatter',
        'adjourn',
        'escalate',
      ],
      spell: [
        ['unscramble', 'statute', 'قانون مصوب', '📜'],
        ['unscramble', 'verdict', 'حکم نهایی دادگاه', '🔨'],
        ['type', 'affidavit', 'سوگندنامه‌ی کتبی', '✍️'],
        ['type', 'confiscate', 'توقیف و ضبط کردن', '🚫'],
        ['type', 'adjourn', 'به تعویق افتادن یا انداختن جلسه', '🕰️'],
        ['type', 'escalate', 'تشدید شدن یا تشدید کردن', '📈'],
      ],
    }),

    activity(
      U,
      'sort-ergative',
      'sortit',
      meta(
        'مجهول رسمی یا ارگاتیو معلوم؟',
        'تشخیص بده هر جمله از الگوی مجهول پیشرفته استفاده کرده یا از فعل ارگاتیو بدون مجهول.',
        ['grammar', 'en-c12-ergative-verbs'],
        1,
        3,
      ),
      {
        instruction: 'کدام ساختار در این جمله به کار رفته است؟',
        buckets: [
          { id: 'passive-pattern', label: 'الگوی مجهول پیشرفته', emoji: '🛠️' },
          { id: 'ergative', label: 'فعل ارگاتیو (بدون مجهول)', emoji: '🔄' },
        ],
        items: cards('c', [
          [
            'The witness had his phone confiscated at the entrance.',
            'passive-pattern',
            'تلفن شاهد در ورودی ضبط شد.',
          ],
          [
            'The courtroom doors opened promptly at nine.',
            'ergative',
            'درهای تالار دادگاه رأس ساعت نه باز شد.',
          ],
          [
            'All exhibits are to be sealed before noon.',
            'passive-pattern',
            'همه‌ی مدارک باید پیش از ظهر مهروموم شوند.',
          ],
          [
            'The glass shattered when the crowd pressed forward.',
            'ergative',
            'وقتی جمعیت به جلو فشار آورد شیشه خرد شد.',
          ],
          [
            'Several clauses in the statute urgently need amending.',
            'passive-pattern',
            'چند بند در قانون مصوب فوراً نیاز به اصلاح دارند.',
          ],
          [
            'Reported cybercrime rates increased sharply last year.',
            'ergative',
            'آمار جرایم سایبری گزارش‌شده پارسال به‌شدت افزایش یافت.',
          ],
          [
            'The judge won’t have spectators shouting during testimony.',
            'passive-pattern',
            'قاضی اجازه نخواهد داد تماشاگران هنگام شهادت فریاد بزنند.',
          ],
          [
            'The protest broke up peacefully before midnight.',
            'ergative',
            'تجمع پیش از نیمه‌شب به‌آرامی پراکنده شد.',
          ],
          [
            'We must get the affidavit notarised by tomorrow.',
            'passive-pattern',
            'باید تا فردا سوگندنامه را در دفترخانه تأیید کنیم.',
          ],
          [
            'The hearing resumed after a twenty-minute recess.',
            'ergative',
            'جلسه‌ی دادرسی پس از بیست دقیقه تنفس از سر گرفته شد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-passive',
      'gapfill',
      meta(
        'have/get، need + -ing و be to be',
        'شکل دقیق الگوهای پیشرفته‌ی مجهول را انتخاب کن.',
        ['grammar', 'en-c12-passive-patterns'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The appellant had his bank accounts ___ pending the fraud investigation.',
            'frozen',
            [
              ['freezing', 'حساب‌ها مسدود شدند (مفعولی)، نه فاعلی؛ پس اسم مفعول frozen لازم است.'],
              ['to freeze', 'در الگوی have + مفعول + اسم مفعول از to استفاده نمی‌کنیم.'],
              ['froze', 'froze گذشته‌ی ساده است؛ اینجا اسم مفعول (frozen) لازم است.'],
            ],
            'حساب‌های بانکی تجدیدنظرخواه تا پایان تحقیق کلاهبرداری مسدود شد.',
          ),
          g(
            'g2',
            'That outdated privacy statute clearly needs ___ before autumn.',
            'amending',
            [
              [
                'to amending',
                'بعد از need یا -ing می‌آید (needs amending) یا to be + pp، نه to amending.',
              ],
              ['amend', 'فعل ساده بدون to be یا -ing بعد از needs درست نیست.'],
              ['amended', 'در انگلیسی معیار needs + -ing یا needs to be + pp به کار می‌رود.'],
            ],
            'آن قانون قدیمی حریم خصوصی به‌روشنی پیش از پاییز نیاز به اصلاح دارد.',
          ),
          g(
            'g3',
            'All confidential transcripts ___ inside the clerk’s vault overnight.',
            'are to be stored',
            [
              ['are to store', 'رونوشت‌ها ذخیره می‌شوند (مجهول)، نه اینکه خودشان ذخیره کنند.'],
              [
                'are being store',
                'بعد از being اسم مفعول می‌آید و برای دستور رسمی are to be + pp لازم است.',
              ],
              ['is to be stored', 'transcripts جمع است؛ پس are لازم است.'],
            ],
            'همه‌ی رونوشت‌های محرمانه باید شبانه در گاوصندوق منشی نگهداری شوند.',
          ),
          g(
            'g4',
            'The magistrate will not have lawyers ___ witnesses across the floor.',
            'interrupting',
            [
              ['interrupted', 'وکلا خودشان حرف شاهدان را قطع می‌کنند (فاعلی)؛ پس -ing لازم است.'],
              ['to interrupt', 'بعد از won’t have + مفعول برای تحمل نکردن یک رفتار، -ing می‌آید.'],
              ['interrupts', 'بعد از مفعول فعل صرف‌شده با s نمی‌آید.'],
            ],
            'قاضی تحمل نخواهد کرد که وکلا از آن سر تالار حرف شاهدان را قطع کنند.',
          ),
          g(
            'g5',
            'Can you get the recording equipment ___ before the deposition starts?',
            'working',
            [
              [
                'worked',
                'تجهیزات خودشان کار می‌کنند (فاعلی)؛ برای به کار انداختن، get + O + -ing می‌آید.',
              ],
              ['to working', 'بعد از get + مفعول یا -ing می‌آید یا to + فعل ساده، نه to working.'],
              ['works', 'بعد از مفعول فعل صرف‌شده نمی‌آید.'],
            ],
            'می‌توانی پیش از شروع شهادت‌گیری دستگاه ضبط را راه بیندازی؟',
          ),
          g(
            'g6',
            'No unmarked exhibits ___ into the deliberation room.',
            'are to be taken',
            [
              ['are to take', 'مدارک برده می‌شوند (مجهول)، پس to be taken لازم است.'],
              ['are to be taking', 'ساختار دستور رسمی مجهول be + to be + اسم مفعول است.'],
              ['to be taken', 'جمله به فعل اصلی (are) نیاز دارد.'],
            ],
            'هیچ مدرک بی‌برچسبی نباید به اتاق شور برده شود.',
          ),
          g(
            'g7',
            'We finally got the sworn affidavit ___ by the consulate.',
            'notarised',
            [
              ['notarising', 'سوگندنامه تأیید رسمی شد (مفعولی)؛ پس اسم مفعول notarised لازم است.'],
              ['notarise', 'بعد از get + مفعول در معنای مجهول شکل ساده نمی‌آید.'],
              ['to notarise', 'مفعول (affidavit) انجام‌دهنده‌ی کار نیست؛ پس اسم مفعول لازم است.'],
            ],
            'سرانجام توانستیم سوگندنامه را در کنسولگری تأیید رسمی کنیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-ergative',
      'gapfill',
      meta(
        'فعل‌های ارگاتیو بدون مجهول',
        'شکل طبیعی ارگاتیو یا مجهول مناسب را انتخاب کن.',
        ['grammar', 'en-c12-ergative-verbs'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'His carefully rehearsed alibi ___ under cross-examination.',
            'collapsed',
            [
              ['was collapsed', 'collapse فعل لازم است و به‌شکل مجهول به کار نمی‌رود.'],
              [
                'has been collapsing by',
                'به‌جز نادرست بودن by، گذشته‌ی ساده برای نتیجه‌ی مشخص طبیعی‌تر است.',
              ],
              ['was collapsing it', 'collapse مفعول مستقیم نمی‌گیرد.'],
            ],
            'بهانه‌ی به‌دقت تمرین‌شده‌ی او زیر بازجویی متقابل فرو ریخت.',
          ),
          g(
            'g2',
            'Commercial disputes ___ by nearly twenty percent over the decade.',
            'increased',
            [
              [
                'were increased',
                'برای توصیف روند آمار بدون ذکر عامل، شکل معلوم ارگاتیو increased طبیعی است.',
              ],
              ['were increasing by someone', 'در آمار کلی افزودن عامل مبهم طبیعی نیست.'],
              [
                'have been increased',
                'بدون عامل مشخص، فعل ارگاتیو معلوم (increased) رایج‌تر و دقیق‌تر است.',
              ],
            ],
            'اختلاف‌های تجاری در طول این دهه نزدیک به بیست درصد افزایش یافت.',
          ),
          g(
            'g3',
            'The crowd ___ once the bailiffs announced that the hearing had adjourned.',
            'broke up',
            [
              [
                'was broke up',
                'گذشته‌ی ساده (broke) پس از was نادرست است و اینجا ارگاتیو معلوم می‌خواهیم.',
              ],
              ['broken up', 'بدون فعل کمکی یا شکل گذشته‌ی ساده جمله فعل ندارد.'],
              ['was breaking up them', 'در کاربرد ارگاتیو، مفعول دیگری پس از فعل نمی‌آید.'],
            ],
            'وقتی مأموران دادگاه اعلام کردند جلسه به تعویق افتاده، جمعیت پراکنده شد.',
          ),
          g(
            'g4',
            'A key file mysteriously ___ from the digital archive overnight.',
            'vanished',
            [
              ['was vanished', 'vanish فعل لازم است و هرگز مجهول نمی‌شود.'],
              ['got vanished', 'vanish با got مجهول ساخته نمی‌شود.'],
              ['had been vanished', 'vanish مفعول ندارد و شکل مجهول آن غلط است.'],
            ],
            'یک پرونده‌ی کلیدی شبانه به‌طور مرموزی از بایگانی دیجیتال ناپدید شد.',
          ),
          g(
            'g5',
            'Tensions outside the courthouse ___ quickly after the verdict leaked.',
            'escalated',
            [
              [
                'were escalated',
                'وقتی عاملی ذکر نشده و تنش خودبه‌خود بالا گرفته، شکل ارگاتیو escalated طبیعی است.',
              ],
              ['escalating', 'جمله به فعل صرف‌شده نیاز دارد.'],
              ['got escalate', 'بعد از got شکل ساده‌ی فعل نمی‌آید.'],
            ],
            'تنش‌ها بیرون ساختمان دادگاه پس از درز حکم به‌سرعت تشدید شد.',
          ),
          g(
            'g6',
            'The investigative panel ___ once its statutory mandate expired.',
            'dissolved',
            [
              [
                'was dissolve',
                'پس از was شکل ساده‌ی فعل نمی‌آید؛ اینجا ارگاتیو dissolved درست است.',
              ],
              ['dissolving', 'فعل صرف‌شده لازم است.'],
              ['had been dissolve', 'شکل ساده‌ی فعل پس از been غلط است.'],
            ],
            'هیئت تحقیق به محض پایان دوره‌ی قانونی‌اش منحل شد.',
          ),
          g(
            'g7',
            'The sealed evidence pouch ___ cleanly by the forensic specialist.',
            'was opened',
            [
              [
                'opened',
                'چون عامل مشخص (by the forensic specialist) ذکر شده، مجهول was opened لازم است.',
              ],
              ['opening', 'فعل صرف‌شده لازم است.'],
              ['was opening', 'به‌همراه by + عامل برای کار انجام‌شده، مجهول ساده دقیق‌تر است.'],
            ],
            'کیسه‌ی مهروموم‌شده‌ی مدارک به‌دقت توسط کارشناس پزشکی قانونی باز شد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با مجهول پیشرفته',
        'واژه‌ها را مرتب کن تا جمله‌ای حقوقی و دقیق بسازی.',
        ['grammar', 'en-c12-passive-patterns'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'همه‌ی مدارک باید پیش از ظهر ثبت شوند.',
            ['All', 'exhibits', 'are', 'to', 'be', 'logged', 'before', 'noon.'],
            { extra: ['logging'] },
          ),
          sent(
            's2',
            'بند سوم این قانون نیاز به اصلاح دارد.',
            ['Clause', 'three', 'of', 'this', 'statute', 'needs', 'amending.'],
            { extra: ['to'] },
          ),
          sent('s3', 'تلفن متهم در فرودگاه ضبط شد.', [
            'The',
            'defendant',
            'had',
            'his',
            'phone',
            'confiscated',
            'at',
            'the',
            'airport.',
          ]),
          sent(
            's4',
            'جمعیت پیش از نیمه‌شب به‌آرامی پراکنده شد.',
            ['The', 'crowd', 'broke', 'up', 'peacefully', 'before', 'midnight.'],
            { extra: ['was'] },
          ),
          sent('s5', 'قاضی اجازه نخواهد داد شاهدان در دادگاه فریاد بزنند.', [
            'The',
            'judge',
            'won’t',
            'have',
            'witnesses',
            'shouting',
            'in',
            'court.',
          ]),
          sent(
            's6',
            'جلسه پس از یک تنفس کوتاه از سر گرفته شد.',
            ['The', 'hearing', 'resumed', 'after', 'a', 'brief', 'recess.'],
            { extra: ['were'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز مجهول و ارگاتیو', 'درست یا غلط؟', ['grammar', 'en-c12-ergative-verbs'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «The contract needs checking.» معنای مجهول دارد و درست است.', true),
          tf(
            'b2',
            'جمله‌ی «The contract needs to checking.» درست است.',
            false,
            'یا می‌گوییم needs checking یا needs to be checked؛ هرگز to + -ing نمی‌آید.',
          ),
          tf('b3', 'جمله‌ی «All files are to be sealed today.» برای دستور رسمی درست است.', true),
          tf(
            'b4',
            'جمله‌ی «His alibi was collapsed in court.» درست است.',
            false,
            'collapse فعل لازم است و مجهول نمی‌شود: His alibi collapsed in court.',
          ),
          tf('b5', 'جمله‌ی «The glass shattered on the floor.» یک کاربرد ارگاتیو درست است.', true),
          tf(
            'b6',
            'جمله‌ی «He had confiscated his passport.» یعنی گذرنامه‌اش را ضبط کردند.',
            false,
            'مفعول باید پیش از اسم مفعول بیاید: He had his passport confiscated.',
          ),
          tf('b7', 'جمله‌ی «I won’t have people interrupting me.» درست است.', true),
          tf(
            'b8',
            'فعل «vanish» را می‌توان در جمله‌ی «The evidence was vanished.» به‌صورت مجهول به کار برد.',
            false,
            'vanish فعل لازم است و شکل مجهول ندارد: The evidence vanished.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'آماده‌سازی پرونده‌ی دادگاه',
        'با وکیل همکار درباره‌ی مدارک، دستور دادگاه و روند پرونده حرف بزن.',
        ['communication', 'law-crime'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'chambers',
            title: 'در دفتر وکالت پیش از دادگاه',
            emoji: '⚖️',
            setting: 'با همکارت پرونده‌ی تجدیدنظر را پیش از جلسه مرور می‌کنی.',
            turns: [
              say(
                'Tariq',
                'Did you see the clerk’s memo? What is the rule for the new exhibits?',
                'یادداشت منشی دادگاه را دیدی؟ مقررات مربوط به مدارک جدید چیست؟',
              ),
              you(
                'All exhibits are to be sealed and logged before ten.',
                [
                  'All exhibits are to seal and log before ten.',
                  'مدارک مهروموم و ثبت می‌شوند؛ پس ساختار مجهول are to be sealed لازم است.',
                ],
                ['All exhibits is to be sealed before ten.', 'exhibits جمع است؛ پس are لازم است.'],
              ),
              say(
                'Tariq',
                'And what about the wording in clause four of the appeal?',
                'و درباره‌ی متن بند چهارم درخواست تجدیدنظر چطور؟',
              ),
              you(
                'That paragraph still needs amending before we file it.',
                [
                  'That paragraph still needs to amending before we file it.',
                  'بعد از needs یا -ing می‌آید (needs amending) یا to be amended.',
                ],
                [
                  'That paragraph still needs amend before we file it.',
                  'شکل ساده‌ی فعل بعد از needs نادرست است.',
                ],
              ),
              say(
                'Tariq',
                'I heard the rally outside grew loud earlier. Is it still blocking the street?',
                'شنیدم تجمع بیرون اوایل شلوغ شده بود. هنوز خیابان را بسته؟',
              ),
              you(
                'No, the crowd broke up quietly ten minutes ago.',
                [
                  'No, the crowd was broke up quietly ten minutes ago.',
                  'هم broke بعد از was غلط است و هم برای پراکنده شدن بدون ذکر عامل، broke up طبیعی‌تر است.',
                ],
                [
                  'No, the crowd was vanished ten minutes ago.',
                  'vanish مجهول نمی‌شود و برای تجمع broke up دقیق است.',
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
        'چالش: مجهول پیشرفته و ارگاتیو',
        'تسلط خود را بر الگوهای مجهول و فعل‌های ارگاتیو بیازما.',
        ['vocabulary', 'law-crime'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'affidavit', 'سوگندنامه‌ی کتبی', [
            'حکم نهایی دادگاه',
            'قانون مصوب',
            'تنفس دادگاه',
          ]),
          qs('c2', 'amend', 'اصلاح قانونی کردن', ['توقیف کردن', 'ناپدید شدن', 'فرو ریختن']),
          q('c3', 'Several witness statements urgently need ___.', 'verifying', [
            'to verifying',
            'verify',
            'be verified',
          ]),
          q('c4', 'The courier had his sealed briefcase ___ outside the ministry.', 'stolen', [
            'stealing',
            'to steal',
            'stole',
          ]),
          q('c5', 'No electronic devices ___ inside the deliberation room.', 'are to be brought', [
            'are to bring',
            'is to be brought',
            'are being bring',
          ]),
          qs('c6', 'recess', 'تنفس در جلسه‌ی دادگاه', [
            'درخواست تجدیدنظر',
            'مأمور دادگاه',
            'اختیار قانونی',
          ]),
          q(
            'c7',
            'After the ruling leaked, street protests ___ across the district.',
            'escalated',
            ['were escalate', 'got escalate', 'escalating'],
          ),
          q('c8', 'The presiding judge won’t have spectators ___ from the gallery.', 'shouting', [
            'shouted',
            'to shout',
            'shouts',
          ]),
        ],
      },
    ),
  ],
};
