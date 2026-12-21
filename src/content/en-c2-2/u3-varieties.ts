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

const U = 'en-c2-2-varieties';

const varietiesList = vocabList(U, 'گونه‌های جهانی انگلیسی', [
  ['dialect', 'گویش منطقه‌ای', '🗺️'],
  ['vernacular', 'زبان بومی و روزمره', '🏘️'],
  ['idiomatic', 'اصطلاحی و طبیعی در زبان', '💬'],
  ['lingua franca', 'زبان میانجی بین‌المللی', '🌐'],
  ['register', 'سطح و لحن کاربردی زبان', '🎚️'],
  ['colloquialism', 'تعبیر محاوره‌ای', '🗣️'],
  ['rhotic', 'تلفظ‌کننده‌ی صدای r پایانی', '🎙️'],
  ['orthography', 'نظام املایی و نوشتاری', '✍️'],
  ['code-switching', 'جابه‌جایی میان دو گونه یا زبان', '🔀'],
  ['intelligibility', 'قابل‌فهم بودن متقابل', '👂'],
  ['loanword', 'وام‌واژه از زبان دیگر', '🧳'],
  ['standardisation', 'معیارسازی زبانی', '📏'],
]);

const ukUsList = vocabList(U, 'تفاوت‌های واژگانی بریتانیایی و آمریکایی', [
  ['fortnight', 'دو هفته (بریتانیایی)', '📅'],
  ['table a motion', 'طرح کردن (UK) / به تعویق انداختن (US)', '🏛️'],
  ['homely', 'دنج (UK) / بی‌جلوه و ساده (US)', '🏡'],
  ['momentarily', 'برای لحظه‌ای (UK) / به‌زودی (US)', '⏱️'],
  ['presently', 'به‌زودی (UK) / در حال حاضر (US)', '🕒'],
  ['quite', 'نسبتاً (UK) / خیلی (US)', '⚖️'],
  ['solicitor', 'وکیل مشاور (بریتانیایی)', '💼'],
  ['attorney', 'وکیل دادگستری (آمریکایی)', '⚖️'],
  ['pavement', 'پیاده‌رو (UK) / آسفالت خیابان (US)', '🚶'],
  ['redundancy', 'تعدیل نیرو (بریتانیایی)', '📉'],
  ['layoff', 'تعدیل نیرو (آمریکایی)', '📦'],
  ['queue', 'صف کشیدن (بریتانیایی)', '🧍'],
]);

const all = [...varietiesList, ...ukUsList];

export const varieties: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c2-2',
    order: 3,
    title: 'Global Englishes',
    subtitle: 'انگلیسی بریتانیایی، آمریکایی و گونه‌های جهانی: تفاوت‌های دستوری و واژه‌های دوپهلو',
    emoji: '🗺️',
    goals: [
      'مفاهیم زبان‌شناسی اجتماعی مثل dialect، register و lingua franca را به کار ببرم',
      'تفاوت‌های دستوری UK و US (اسم جمع‌نما، gotten، زمان فعل با just/yet) را تشخیص بدهم',
      'واژه‌های دوپهلو مثل table a motion، quite، momentarily و homely را دقیق بفهمم',
      'در مکاتبات و گفت‌وگوهای بین‌المللی از سوءتفاهم میان گونه‌ها پرهیز کنم',
    ],
    grammar: [
      'UK vs US grammar: collective nouns, gotten/got, have you got, different from/to/than, just/already/yet',
      'UK vs US false friends & register shifts: table a motion, quite, momentarily, homely, presently, fortnight',
    ],
    vocabFields: ['گونه‌های جهانی انگلیسی', 'تفاوت‌های واژگانی بریتانیایی و آمریکایی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'language-regions', {
      a: {
        title: 'گونه‌های جهانی انگلیسی',
        description: 'واژگان تحلیل گویش، لحن و زبان میانجی.',
        words: varietiesList,
      },
      b: {
        title: 'تفاوت‌های واژگانی بریتانیایی و آمریکایی',
        description: 'واژه‌هایی که در دو سوی اقیانوس معنایشان فرق می‌کند.',
        words: ukUsList,
      },
      listen: [
        'vernacular',
        'orthography',
        'intelligibility',
        'fortnight',
        'homely',
        'momentarily',
        'solicitor',
        'redundancy',
      ],
      spell: [
        ['unscramble', 'dialect', 'گویش منطقه‌ای', '🗺️'],
        ['unscramble', 'fortnight', 'دو هفته (بریتانیایی)', '📅'],
        ['type', 'vernacular', 'زبان بومی و روزمره', '🏘️'],
        ['type', 'orthography', 'نظام املایی و نوشتاری', '✍️'],
        ['type', 'solicitor', 'وکیل مشاور (بریتانیایی)', '💼'],
        ['type', 'redundancy', 'تعدیل نیرو (بریتانیایی)', '📉'],
      ],
    }),

    activity(
      U,
      'sort-uk-us',
      'sortit',
      meta(
        'بریتانیایی یا آمریکایی؟',
        'ببین هر جمله ویژگی دستوری کدام گونه را دارد.',
        ['grammar', 'en-c22-uk-us-grammar'],
        1,
        3,
      ),
      {
        instruction: 'این جمله بیشتر نمونه‌ی انگلیسی بریتانیایی است یا آمریکایی؟',
        buckets: [
          { id: 'uk', label: 'انگلیسی بریتانیایی (UK)', emoji: '🇬🇧' },
          { id: 'us', label: 'انگلیسی آمریکایی (US)', emoji: '🇺🇸' },
        ],
        items: cards('c', [
          [
            'The committee have reached a unanimous verdict.',
            'uk',
            'کمیته به رأیی همگانی رسیده است.',
          ],
          ['Did you eat lunch yet?', 'us', 'هنوز ناهار خورده‌ای؟'],
          [
            'Have you got a moment to review the draft?',
            'uk',
            'لحظه‌ای وقت داری پیش‌نویس را ببینی؟',
          ],
          [
            'Winter has gotten far colder this decade.',
            'us',
            'زمستان در این دهه بسیار سردتر شده است.',
          ],
          [
            'My uncle is still in hospital after surgery.',
            'uk',
            'عمویم پس از جراحی هنوز در بیمارستان بستری است.',
          ],
          ['Her approach is different than mine.', 'us', 'رویکرد او با رویکرد من متفاوت است.'],
          [
            'We usually visit our cousins at the weekend.',
            'uk',
            'ما معمولاً آخر هفته به دیدن پسرعموها می‌رویم.',
          ],
          [
            'I just finished reading the final chapter.',
            'us',
            'همین الان خواندن فصل آخر را تمام کردم.',
          ],
          [
            'The band are releasing a new album in May.',
            'uk',
            'گروه موسیقی در ماه مه آلبوم تازه‌ای منتشر می‌کند.',
          ],
          [
            'Do you have time to call the attorney on the weekend?',
            'us',
            'آخر هفته وقت داری به وکیل زنگ بزنی؟',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-grammar',
      'gapfill',
      meta(
        'دستور بریتانیایی و آمریکایی',
        'شکل دستوری مناسب هر گونه را انتخاب کن.',
        ['grammar', 'en-c22-uk-us-grammar'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '(UK) The national team ___ celebrating their victory across London.',
            'are',
            [
              ['is being', 'فعل celebrate اینجا معلوم است؛ با ضمیر their، فعل جمع are هماهنگ است.'],
              ['was', 'با their و زمان حال استمراری، فعل جمع حال (are) درست است.'],
              ['has', 'بعد از has شکل -ing نمی‌آید.'],
            ],
            'تیم ملی در سراسر لندن پیروزی‌اش را جشن گرفته است.',
          ),
          g(
            'g2',
            '(US) Over the past year, commuting has ___ noticeably faster.',
            'gotten',
            [
              ['got', 'در انگلیسی آمریکایی، اسم مفعول get برای تغییر وضعیت gotten است.'],
              ['getting', 'بعد از has اسم مفعول می‌آید، نه -ing.'],
              ['get', 'بعد از has شکل ساده نمی‌آید.'],
            ],
            'در طول سال گذشته، رفت‌وآمد به‌طور محسوسی سریع‌تر شده است.',
          ),
          g(
            'g3',
            '(UK) ___ you got the revised timetable for tomorrow?',
            'Have',
            [
              ['Do', 'در ساختار have got سؤال با Have ساخته می‌شود، نه Do.'],
              ['Are', 'با got برای مالکیت، فعل کمکی Have می‌آید نه Are.'],
              ['Did', 'برای مالکیت در زمان حال از Have استفاده می‌کنیم.'],
            ],
            'آیا برنامه‌ی زمان‌بندی اصلاح‌شده برای فردا را داری؟',
          ),
          g(
            'g4',
            '(US) Wait—___ you already send the invoice to Chicago?',
            'did',
            [
              ['have', 'با فعل ساده (send) فعل کمکی did می‌آید؛ have به اسم مفعول sent نیاز دارد.'],
              ['were', 'با send ساده were نمی‌آید.'],
              ['do', 'already در این پرسش به کار انجام‌شده در گذشته اشاره دارد، پس did.'],
            ],
            'صبر کن — آیا از قبل فاکتور را به شیکاگو فرستادی؟',
          ),
          g(
            'g5',
            '(UK & US standard) This dialect is markedly different ___ the northern variety.',
            'from',
            [
              ['of', 'different هیچ‌گاه با حرف اضافه‌ی of نمی‌آید.'],
              ['with', 'در انگلیسی استاندارد different با with به کار نمی‌رود.'],
              ['by', 'حرف اضافه‌ی استاندارد مشترک در هر دو گونه different from است.'],
            ],
            'این گویش با گونه‌ی شمالی تفاوت چشمگیری دارد.',
          ),
          g(
            'g6',
            '(US) She ___ a spare charger in her backpack.',
            'has',
            [
              [
                'has gotten',
                'در آمریکا has gotten برای مالکیت ثابت به کار نمی‌رود، بلکه برای به دست آوردن است.',
              ],
              ['got to', 'got to به معنای اجبار است نه مالکیت.'],
              ['have', 'فاعل سوم‌شخص مفرد (She) فعل has می‌گیرد.'],
            ],
            'او یک شارژر اضافه در کوله‌پشتی‌اش دارد.',
          ),
          g(
            'g7',
            '(UK) Have you spoken to the solicitor ___?',
            'yet',
            [
              [
                'already',
                'در پرسش خنثیِ پایان جمله با حال کامل، yet می‌آید (already تعجب نشان می‌دهد).',
              ],
              ['just', 'just پیش از اسم مفعول می‌آید، نه در پایان جمله.'],
              ['still', 'still در پرسش‌های حال کامل در پایان جمله نمی‌آید.'],
            ],
            'آیا هنوز با وکیل مشاور صحبت کرده‌ای؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-lexis',
      'gapfill',
      meta(
        'واژه‌های دوپهلو و تغییر معنا',
        'معنای درست هر واژه را در بافت بریتانیایی یا آمریکایی کامل کن.',
        ['grammar', 'en-c22-uk-us-lexis'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'In the British Parliament, to ___ a motion means to submit it for discussion.',
            'table',
            [
              [
                'shelve',
                'shelve به معنای کنار گذاشتن است، که معادل کاربرد آمریکایی table است نه بریتانیایی.',
              ],
              ['chair', 'chair a meeting یعنی ریاست جلسه را بر عهده گرفتن.'],
              ['waive', 'waive یعنی صرف‌نظر کردن از حق، نه طرح پیشنهاد.'],
            ],
            'در پارلمان بریتانیا، table کردن یک طرح یعنی ارائه دادن آن برای بحث.',
          ),
          g(
            'g2',
            'The London reviewer called the cottage ___, meaning warm and cosy.',
            'homely',
            [
              ['momentary', 'momentary به معنای لحظه‌ای و کوتاه است.'],
              ['fortnightly', 'fortnightly به معنای هر دو هفته یک‌بار است.'],
              ['rhotic', 'rhotic اصطلاح آواشناختی است.'],
            ],
            'منتقد لندنی کلبه را homely خواند، به معنای گرم و دنج.',
          ),
          g(
            'g3',
            'In US announcements, “we will board ___” means very soon.',
            'momentarily',
            [
              ['fortnightly', 'fortnightly یعنی دوهفته‌ای.'],
              ['homely', 'homely صفت است و ربطی به زمان ندارد.'],
              ['quite', 'quite قید مقدار است، نه قید زمان.'],
            ],
            'در اعلان‌های آمریکایی، «we will board momentarily» یعنی تا لحظاتی دیگر سوار می‌شویم.',
          ),
          g(
            'g4',
            'A ___ in British English refers to a period of two weeks.',
            'fortnight',
            [
              ['solicitor', 'solicitor به معنای وکیل مشاور است.'],
              ['pavement', 'pavement در بریتانیا پیاده‌رو است.'],
              ['layoff', 'layoff تعدیل نیرو در انگلیسی آمریکایی است.'],
            ],
            'واژه‌ی fortnight در انگلیسی بریتانیایی به دوره‌ای دوهفته‌ای اشاره دارد.',
          ),
          g(
            'g5',
            'When a British colleague says a draft is “___ good”, they often mean it is merely fair, not outstanding.',
            'quite',
            [
              [
                'utterly',
                'utterly همیشه شدت کامل را نشان می‌دهد و با good به معنای کاهنده نمی‌آید.',
              ],
              ['presently', 'presently قید زمان است.'],
              ['barely', 'barely یعنی به‌زحمت، نه «نسبتاً خوب».'],
            ],
            'وقتی همکار بریتانیایی می‌گوید پیش‌نویس «quite good» است، اغلب منظورش نسبتاً خوب است نه عالی.',
          ),
          g(
            'g6',
            'In modern US English, ___ usually means “at the moment”, whereas in older UK usage it means “soon”.',
            'presently',
            [
              ['momentarily', 'در آمریکا momentarily یعنی «به‌زودی» و در بریتانیا «برای یک لحظه».'],
              ['previously', 'previously در هر دو گونه به معنای «پیش‌تر» است.'],
              ['formerly', 'formerly در هر دو گونه یعنی «سابقاً».'],
            ],
            'در انگلیسی آمریکایی امروز، presently معمولاً یعنی «در حال حاضر»، اما در کاربرد سنتی بریتانیایی یعنی «به‌زودی».',
          ),
          g(
            'g7',
            'In the UK, pedestrians walk on the ___, whereas in the US that word means the paved road surface.',
            'pavement',
            [
              ['queue', 'queue به معنای صف است.'],
              ['redundancy', 'redundancy به معنای تعدیل نیرو است.'],
              ['vernacular', 'vernacular به معنای زبان روزمره و بومی است.'],
            ],
            'در بریتانیا عابران روی pavement (پیاده‌رو) راه می‌روند، اما در آمریکا این واژه به سطح آسفالت جاده اشاره دارد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های گونه‌های انگلیسی',
        'واژه‌ها را به ترتیب درست بچین.',
        ['grammar', 'en-c22-uk-us-grammar'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'تیم ما در بریتانیا پیروزی‌اش را جشن می‌گیرد.', [
            'The',
            'team',
            'are',
            'celebrating',
            'their',
            'hard-earned',
            'victory.',
          ]),
          sent(
            's2',
            'هوا در این ماه در آمریکا به‌طرز محسوسی سردتر شده است.',
            ['The', 'weather', 'has', 'gotten', 'noticeably', 'colder', 'this', 'month.'],
            { extra: ['getting'] },
          ),
          sent('s3', 'در لندن، طرح کردن پیشنهاد بحث را آغاز می‌کند.', [
            'In',
            'London,',
            'tabling',
            'a',
            'proposal',
            'opens',
            'the',
            'debate.',
          ]),
          sent('s4', 'این گویش با گونه‌ی معیار تفاوت آشکاری دارد.', [
            'This',
            'dialect',
            'is',
            'clearly',
            'different',
            'from',
            'the',
            'standard',
            'variety.',
          ]),
          sent('s5', 'ما دو هفته دیگر در ادینبرو دیدار می‌کنیم.', [
            'We',
            'are',
            'meeting',
            'in',
            'Edinburgh',
            'in',
            'a',
            'fortnight.',
          ]),
          sent('s6', 'انگلیسی در علم و تجارت به‌عنوان زبان میانجی عمل می‌کند.', [
            'English',
            'serves',
            'as',
            'a',
            'global',
            'lingua',
            'franca.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز گونه‌های انگلیسی', 'درست یا غلط؟', ['grammar', 'en-c22-uk-us-lexis'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'عبارت «table a motion» در آمریکا یعنی موضوع را به تعویق بیندازیم و کنار بگذاریم.',
            true,
          ),
          tf(
            'b2',
            'در انگلیسی آمریکایی، «Have you gotten a sister?» شکل طبیعی برای پرسیدن درباره‌ی مالکیت است.',
            false,
            'gotten برای مالکیت ثابت به کار نمی‌رود؛ Do you have a sister? درست است.',
          ),
          tf(
            'b3',
            'در بریتانیا اسم‌های جمع‌نما مثل government و team می‌توانند با فعل جمع بیایند.',
            true,
          ),
          tf(
            'b4',
            'واژه‌ی «homely» در آمریکا تعریفی بسیار مثبت برای چهره‌ی انسان است.',
            false,
            'در آمریکا homely برای چهره معنای «ساده و نازیبا» دارد، اما در بریتانیا برای خانه یعنی «دنج».',
          ),
          tf(
            'b5',
            'ساختار «different from» در هر دو گونه‌ی بریتانیایی و آمریکایی استاندارد است.',
            true,
          ),
          tf(
            'b6',
            'در انگلیسی بریتانیایی، «a fortnight» یعنی چهار شب.',
            false,
            'fortnight یعنی دو هفته (چهارده شب).',
          ),
          tf(
            'b7',
            'در آمریکا استفاده از گذشته‌ی ساده با just و yet (Did you eat yet?) کاملاً رایج است.',
            true,
          ),
          tf(
            'b8',
            'در بریتانیا، «quite good» همیشه از «very good» قوی‌تر است.',
            false,
            'در بریتانیا quite پیش از صفت ملایم اغلب کاهنده است («نسبتاً خوب»).',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'سوءتفاهم دو سوی اقیانوس',
        'در جلسه‌ای با همکاران بریتانیایی و آمریکایی ابهام واژگانی را روشن کن.',
        ['communication', 'language-regions'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'transatlantic-call',
            title: 'تماس بین‌المللی لندن و بوستون',
            emoji: '🌐',
            setting:
              'در جلسه‌ی آنلاین میان دفتر لندن و دفتر بوستون، دو تعبیر باعث سوءتفاهم شده است.',
            turns: [
              say(
                'Claire (UK)',
                'Great, so we’ll table the budget revision at Tuesday’s board meeting.',
                'عالی، پس اصلاحیه‌ی بودجه را در جلسه‌ی سه‌شنبه table می‌کنیم.',
              ),
              you(
                'Just to clarify for Boston: Claire means putting it on the agenda, not postponing it.',
                [
                  'Just to clarify for Boston: Claire means cancelling the budget permanently.',
                  'در انگلیسی بریتانیایی table a motion یعنی مطرح کردن در دستور جلسه، نه لغو کردن.',
                ],
                [
                  'In both London and Boston, “table” always means shelving an item.',
                  'برعکس، در لندن یعنی طرح کردن و در بوستون یعنی به تعویق انداختن.',
                ],
              ),
              say(
                'Mark (US)',
                'Aha, glad you caught that! And Claire said our prototype looked “quite good”—was she thrilled?',
                'آها، خوب شد متوجه شدی! کلر گفت نمونه‌ی اولیه‌مان «quite good» بود — یعنی خیلی ذوق‌زده بود؟',
              ),
              you(
                'In British usage, “quite good” is often polite understatement, so let’s ask for detailed notes.',
                [
                  'In British usage, “quite good” always means utter perfection.',
                  'در کاربرد بریتانیایی، quite با صفت ملایم معمولاً به معنای «نسبتاً خوب» است نه بی‌نقص.',
                ],
                [
                  'In British usage, “quite good” means she rejected the project outright.',
                  'به معنای رد کامل نیست، بلکه ستایشی محتاطانه و میانه‌رو است.',
                ],
              ),
              say(
                'Claire (UK)',
                'Spot on! Shall we reconvene in a fortnight once the team have tested version two?',
                'دقیقاً! آیا یک fortnight دیگر، وقتی تیم نسخه‌ی دوم را آزمایش کرد، دوباره جلسه بگذاریم؟',
              ),
              you(
                'Two weeks from Tuesday works well for both offices—I will send the calendar invite.',
                [
                  'Four days from Tuesday is a bit rushed for Boston.',
                  'fortnight یعنی دو هفته (چهارده روز)، نه چهار روز.',
                ],
                [
                  'One month from Tuesday sounds fine to everyone.',
                  'fortnight برابر دو هفته است، نه یک ماه.',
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
        'چالش: گونه‌های جهانی انگلیسی',
        'همه‌ی آموخته‌های واحد سوم را بسنج.',
        ['vocabulary', 'language-regions'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'lingua franca', 'زبان میانجی بین‌المللی', [
            'گویش منطقه‌ای',
            'نظام املایی و نوشتاری',
            'تعبیر محاوره‌ای',
          ]),
          qs('c2', 'orthography', 'نظام املایی و نوشتاری', [
            'وام‌واژه از زبان دیگر',
            'قابل‌فهم بودن متقابل',
            'زبان بومی و روزمره',
          ]),
          q('c3', 'What does “to table a bill” mean in US English?', 'to postpone or shelve it', [
            'to introduce it for immediate debate',
            'to sign it into law',
            'to translate it into another dialect',
          ]),
          q(
            'c4',
            'Which sentence reflects typical British English grammar?',
            'The government have announced new grants.',
            [
              'The prices have gotten higher.',
              'Did you finish the essay yet?',
              'Her accent is different than his.',
            ],
          ),
          q(
            'c5',
            'In British English, calling a guest room “homely” means it is ___.',
            'cosy and welcoming',
            ['plain and unattractive', 'built for only two weeks', 'located near a pavement'],
          ),
          qs('c6', 'code-switching', 'جابه‌جایی میان دو گونه یا زبان', [
            'معیارسازی زبانی',
            'تلفظ‌کننده‌ی صدای r پایانی',
            'تعدیل نیرو (بریتانیایی)',
          ]),
          q(
            'c7',
            'Which preposition after “different” is universally standard in both UK and US English?',
            'from',
            ['of', 'with', 'against'],
          ),
          q('c8', 'In US English, “We will begin momentarily” means ___.', 'very soon', [
            'for only a brief second',
            'in two weeks',
            'at the weekend',
          ]),
        ],
      },
    ),
  ],
};
