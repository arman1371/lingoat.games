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

const U = 'en-c1-2-cohesion';

const academicList = vocabList(U, 'انسجام و پژوهش دانشگاهی', [
  ['coherence', 'انسجام منطقی متن', '🧵'],
  ['hypothesis', 'فرضیه', '🧪'],
  ['phenomenon', 'پدیده', '🌌'],
  ['dissertation', 'رساله‌ی دانشگاهی', '📜'],
  ['bibliography', 'کتاب‌نامه، فهرست منابع', '📚'],
  ['cohort', 'گروه هم‌دوره در پژوهش', '👥'],
  ['empirical', 'تجربی، مبتنی بر مشاهده', '🔬'],
  ['rigorous', 'دقیق و سخت‌گیرانه', '📐'],
  ['seminal', 'بنیادین و اثرگذار', '🌱'],
  ['oversight', 'غفلت، سهو', '🙈'],
  ['methodology', 'روش‌شناسی', '🧭'],
  ['paradigm', 'الگوی فکری، پارادایم', '🔷'],
]);

const linkingList = vocabList(U, 'ارجاع و فشرده‌سازی متن', [
  ['the former', 'مورد اول', '1️⃣'],
  ['the latter', 'مورد دوم', '2️⃣'],
  ['aforementioned', 'پیش‌گفته، یادشده', '☝️'],
  ['concise', 'مختصر و مفید', '✂️'],
  ['redundant', 'زائد، تکراری', '♻️'],
  ['succinct', 'فشرده و دقیق', '🎯'],
  ['trajectory', 'مسیر حرکت و تحول', '📈'],
  ['assertion', 'ادعا، اظهار صریح', '🗣️'],
  ['consensus', 'اجماع، هم‌نظری', '🤝'],
  ['corollary', 'نتیجه‌ی طبیعی', '➡️'],
  ['ramification', 'پیامد فرعی و گسترده', '🌿'],
  ['precaution', 'اقدام احتیاطی', '🛡️'],
]);

const all = [...academicList, ...linkingList];

export const cohesion: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 1,
    title: 'Flow & Cohesion',
    subtitle:
      'زنجیره‌ی ارجاع و حذف متنی: the former / the latter، اسم‌های پوسته، gapping و حذف بعد از to',
    emoji: '🧵',
    goals: [
      'با the former، the latter و such + اسم از تکرار در متن دانشگاهی پرهیز کنم',
      'کل یک جمله را با اسم‌های پوسته‌ای مثل this trend و this phenomenon جمع‌بندی کنم',
      'با gapping، حذف بعد از to و حذف گروه فعلی نثر روان و فشرده بنویسم',
      'با الگوی not so much X as Y توصیف دقیق‌تری ارائه بدهم',
    ],
    grammar: [
      'reference chains: the former / the latter, such + noun, shell nouns',
      'textual ellipsis: gapping, to-ellipsis, VP ellipsis, not so much X as Y',
    ],
    vocabFields: ['انسجام و پژوهش دانشگاهی', 'ارجاع و فشرده‌سازی متن'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'university-study', {
      a: {
        title: 'انسجام و پژوهش دانشگاهی',
        description: 'واژگان کلیدی برای خواندن و نوشتن متن‌های آکادمیک.',
        words: academicList,
      },
      b: {
        title: 'ارجاع و فشرده‌سازی متن',
        description: 'عبارت‌هایی برای پیوند دادن و خلاصه‌گویی دقیق.',
        words: linkingList,
      },
      listen: [
        'coherence',
        'hypothesis',
        'phenomenon',
        'dissertation',
        'empirical',
        'rigorous',
        'succinct',
        'ramification',
      ],
      spell: [
        ['unscramble', 'coherence', 'انسجام منطقی متن', '🧵'],
        ['unscramble', 'empirical', 'تجربی، مبتنی بر مشاهده', '🔬'],
        ['type', 'hypothesis', 'فرضیه', '🧪'],
        ['type', 'phenomenon', 'پدیده', '🌌'],
        ['type', 'succinct', 'فشرده و دقیق', '🎯'],
        ['type', 'corollary', 'نتیجه‌ی طبیعی', '➡️'],
      ],
    }),

    activity(
      U,
      'sort-cohesion',
      'sortit',
      meta(
        'ارجاع یا حذف متنی؟',
        'تشخیص بده هر جمله با ارجاع پیوند ساخته یا با حذف بخش تکراری.',
        ['grammar', 'en-c12-reference-chains'],
        1,
        3,
      ),
      {
        instruction: 'در این جمله کدام تکنیک انسجام متن به کار رفته است؟',
        buckets: [
          { id: 'reference', label: 'ارجاع و اسم پوسته', emoji: '🔗' },
          { id: 'ellipsis', label: 'حذف متنی', emoji: '✂️' },
        ],
        items: cards('c', [
          [
            'We compared two models; the latter proved far more accurate.',
            'reference',
            'دو مدل را مقایسه کردیم؛ دومی بسیار دقیق‌تر از آب درآمد.',
          ],
          [
            'Nima drafted the introduction, and Tara the literature review.',
            'ellipsis',
            'نیما مقدمه را نوشت و تارا مرور پیشینه را.',
          ],
          [
            'Tuition rose again, and this trend discouraged international applicants.',
            'reference',
            'شهریه دوباره بالا رفت و این روند متقاضیان بین‌المللی را دلسرد کرد.',
          ],
          [
            'She urged me to submit the paper, so I intend to.',
            'ellipsis',
            'او مرا تشویق کرد مقاله را بفرستم، پس قصد دارم بفرستم.',
          ],
          [
            'Such measures seldom address the underlying cause of attrition.',
            'reference',
            'چنین اقدام‌هایی به‌ندرت ریشه‌ی اصلی ترک تحصیل را حل می‌کنند.',
          ],
          [
            'He completed the lab audit, though his partner hadn’t.',
            'ellipsis',
            'او ممیزی آزمایشگاه را تمام کرد، هرچند همکارش نکرده بود.',
          ],
          [
            'The seminar discussed this phenomenon in considerable depth.',
            'reference',
            'سمینار این پدیده را با عمق قابل‌توجهی بررسی کرد.',
          ],
          [
            'Her remark was not so much critical as cautiously optimistic.',
            'ellipsis',
            'سخن او نه آن‌قدر انتقادی که بااحتیاط خوش‌بینانه بود.',
          ],
          [
            'The aforementioned cohort was tracked for five academic years.',
            'reference',
            'گروه هم‌دوره‌ی یادشده به مدت پنج سال تحصیلی پیگیری شد.',
          ],
          [
            'Though concise, the appendix answers every methodological doubt.',
            'ellipsis',
            'پیوست هرچند کوتاه است، به همه‌ی تردیدهای روش‌شناختی پاسخ می‌دهد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-reference',
      'gapfill',
      meta(
        'the former / the latter و اسم‌های پوسته',
        'ابزار ارجاع دقیق را برای پیوند جمله‌ها انتخاب کن.',
        ['grammar', 'en-c12-reference-chains'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'The committee weighed scholarships against loans; ___ relieve pressure without adding debt.',
            'the former',
            [
              [
                'the latter',
                'loans مورد دوم است، اما کاهش فشار بدون بدهی مربوط به مورد اول (scholarships) است.',
              ],
              ['former', 'همیشه با حرف تعریف the می‌آید: the former.'],
              [
                'the first one',
                'در مقایسه‌ی دو مورد جمع در نثر رسمی the former دقیق و هم‌خوان است.',
              ],
            ],
            'کمیته بورسیه‌ها را با وام‌ها سنجید؛ اولی‌ها بدون افزودن بدهی فشار را کم می‌کنند.',
          ),
          g(
            'g2',
            'Students may take either an oral exam or a written dissertation, though ___ requires more months.',
            'the latter',
            [
              [
                'the former',
                'آزمون شفاهی مورد اول است؛ رساله‌ی کتبی که چند ماه زمان می‌برد مورد دوم است.',
              ],
              ['latter', 'بدون حرف تعریف the به کار نمی‌رود: the latter.'],
              ['the later', 'later به معنی «دیرتر» است، نه «مورد دوم» (latter).'],
            ],
            'دانشجویان می‌توانند آزمون شفاهی یا رساله‌ی کتبی انتخاب کنند، هرچند دومی ماه‌های بیشتری می‌طلبد.',
          ),
          g(
            'g3',
            'Several universities cut library hours, yet ___ rarely save substantial money.',
            'such measures',
            [
              ['such a measures', 'measures جمع است و a نمی‌گیرد.'],
              ['so measures', 'قبل از اسم از such استفاده می‌کنیم، نه so.'],
              ['such measure', 'اسم قابل‌شمارش مفرد بدون a درست نیست؛ اینجا فعل save هم جمع است.'],
            ],
            'چند دانشگاه ساعات کتابخانه را کم کردند، با این حال چنین اقدام‌هایی به‌ندرت پول زیادی ذخیره می‌کنند.',
          ),
          g(
            'g4',
            'Online lectures doubled attendance in winter; ___ surprised even sceptical deans.',
            'this phenomenon',
            [
              ['this phenomena', 'phenomena جمع است و با this مفرد هم‌خوان نیست.'],
              ['these phenomenon', 'these جمع است و اسم مفرد نمی‌گیرد.'],
              ['such phenomena is', 'phenomena جمع است و اینجا به یک پدیده اشاره دارد.'],
            ],
            'کلاس‌های آنلاین حضور در زمستان را دو برابر کرد؛ این پدیده حتی رؤسای شکاک را هم شگفت‌زده کرد.',
          ),
          g(
            'g5',
            '___ an empirical approach demands patience, funding, and transparent data.',
            'Such',
            [
              ['So', 'پیش از an + صفت + اسم از Such استفاده می‌کنیم، نه So.'],
              ['Like', 'Like در ابتدای گروه اسمی فاعل به‌معنای «چنین» به کار نمی‌رود.'],
              ['This kind', 'This kind بدون of پیش از an نمی‌آید.'],
            ],
            'چنین رویکرد تجربی‌ای صبر، بودجه و داده‌های شفاف می‌طلبد.',
          ),
          g(
            'g6',
            'Plagiarism cases fell after workshops began, and ___ reassured the ethics board.',
            'this trend',
            [
              ['this trends', 'بعد از this اسم مفرد می‌آید: this trend.'],
              ['these trend', 'بعد از these اسم جمع می‌آید.'],
              ['such a trend are', 'trend مفرد است و با reassured نیازی به are ندارد.'],
            ],
            'پس از آغاز کارگاه‌ها موارد سرقت علمی کاهش یافت و این روند هیئت اخلاق را آسوده‌خاطر کرد.',
          ),
          g(
            'g7',
            'Both the hypothesis and the raw dataset are archived; ___ is accessible to peer reviewers.',
            'the latter',
            [
              ['the last', 'وقتی دقیقاً دو مورد داریم از the latter استفاده می‌کنیم، نه the last.'],
              ['the former ones', 'مرجع مفرد است و فعل is مفرد آمده؛ the latter درست است.'],
              ['latter one', 'عبارت استاندارد the latter است.'],
            ],
            'هم فرضیه و هم مجموعه‌داده‌ی خام بایگانی شده‌اند؛ دومی برای داوران همتا در دسترس است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-ellipsis',
      'gapfill',
      meta(
        'حذف متنی: gapping، to و not so much X as Y',
        'شکل کوتاه و درست را برای تکمیل جمله انتخاب کن.',
        ['grammar', 'en-c12-textual-ellipsis'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Dr Patel supervises the statistics module, and Dr Okafor ___ .',
            'the microeconomics seminar',
            [
              [
                'does the microeconomics seminar',
                'در حذف فعل (gapping) وقتی مفعول جدید می‌آوریم، فعل کمکی does نمی‌گذاریم.',
              ],
              [
                'supervising the microeconomics seminar',
                'وجه وصفی -ing جای فعل حذف‌شده در gapping نمی‌آید.',
              ],
              [
                'to supervise microeconomics',
                'در gapping مفعول دوم مستقیماً پس از فاعل دوم می‌آید، نه با مصدر to.',
              ],
            ],
            'دکتر پاتل بر درس آمار نظارت می‌کند و دکتر اوکافور بر سمینار اقتصاد خرد.',
          ),
          g(
            'g2',
            'I wanted to attend the keynote lecture, even though I wasn’t strictly required ___.',
            'to',
            [
              ['to attend it to', 'تکرار to در پایان نادرست است؛ یک to برای حذف مصدر کافی است.'],
              ['it', 'بعد از required برای حذف مصدر، to می‌آید نه it.'],
              ['so', 'بعد از required از so استفاده نمی‌کنیم.'],
            ],
            'می‌خواستم در سخنرانی اصلی شرکت کنم، هرچند الزاماً مجبور به این کار نبودم.',
          ),
          g(
            'g3',
            'She is not yet a full professor, although her colleagues already treat her as if she expected ___.',
            'to be',
            [
              ['to', 'وقتی فعل حذف‌شده be است، معمولاً to be را کامل نگه می‌داریم.'],
              ['being', 'بعد از expect مصدر با to می‌آید، نه -ing.'],
              ['is', 'بعد از expected فعل صرف‌شده‌ی is نمی‌آید.'],
            ],
            'او هنوز استاد تمام نیست، هرچند همکارانش طوری با او رفتار می‌کنند که انگار انتظار دارد باشد.',
          ),
          g(
            'g4',
            'The flaw in the paper is not so much its tone ___ its lack of empirical proof.',
            'as',
            [
              ['than', 'ساختار ثابت not so much X as Y است، نه than.'],
              ['like', 'در این ساختار برای بخش دوم as می‌آید، نه like.'],
              ['but', 'با not so much از as استفاده می‌کنیم.'],
            ],
            'ایراد مقاله نه آن‌قدر لحن آن بلکه نبود شواهد تجربی است.',
          ),
          g(
            'g5',
            'Most fellows revised their chapters on schedule, whereas two juniors ___.',
            'did not',
            [
              ['did not to', 'بعد از فعل کمکی did حرف to نمی‌آید.'],
              [
                'were not',
                'فعل جمله‌ی اول revised (گذشته‌ی ساده) است؛ پس فعل کمکی did not لازم است.',
              ],
              [
                'had not revised it',
                'chapters جمع است و برای حذف کامل گروه فعلی did not کافی است.',
              ],
            ],
            'بیشتر پژوهشگران فصل‌هایشان را به‌موقع بازنویسی کردند، در حالی که دو عضو تازه‌کار این کار را نکردند.',
          ),
          g(
            'g6',
            'I would gladly proofread your bibliography if I ___.',
            'could',
            [
              ['could to', 'بعد از فعل‌های وجهی مثل could هرگز to نمی‌آید.'],
              ['can', 'جمله‌ی شرطی با would است؛ پس شکل گذشته‌ی could هماهنگ است.'],
              ['would', 'در بند شرطی if به‌جای تکرار would برای توانایی از could استفاده می‌کنیم.'],
            ],
            'اگر می‌توانستم، با کمال میل کتاب‌نامه‌ات را ویراستاری می‌کردم.',
          ),
          g(
            'g7',
            '___ rigorous, the peer-review process still misses subtle errors occasionally.',
            'Though',
            [
              ['Despite', 'بعد از Despite اسم یا -ing می‌آید، نه صفت تنها (rigorous).'],
              [
                'However',
                'However پیش از صفت به معنی «هرچقدر هم» نیازمند فاعل و فعل است (However rigorous it is).',
              ],
              ['Because', 'معنای جمله تقابل است («هرچند دقیق است، باز هم …»)، نه علت.'],
            ],
            'فرایند داوری همتا هرچند سخت‌گیرانه است، گاهی هنوز خطاهای ظریف را از قلم می‌اندازد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با ارجاع و حذف',
        'واژه‌ها را مرتب کن تا جمله‌ای منسجم و دانشگاهی بسازی.',
        ['grammar', 'en-c12-textual-ellipsis'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'آن تأخیر نه آن‌قدر یک اشتباه که یک اقدام احتیاطی بود.',
            [
              'The',
              'delay',
              'was',
              'not',
              'so',
              'much',
              'an',
              'oversight',
              'as',
              'a',
              'precaution.',
            ],
            { extra: ['than'] },
          ),
          sent('s2', 'مینا داده‌ها را تحلیل کرد و رضا کتاب‌نامه را.', [
            'Mina',
            'analysed',
            'the',
            'data,',
            'and',
            'Reza',
            'the',
            'bibliography.',
          ]),
          sent(
            's3',
            'می‌خواستم در کارگاه شرکت کنم، اما موفق نشدم.',
            ['I', 'meant', 'to', 'attend', 'the', 'workshop,', 'but', 'I', 'failed', 'to.'],
            { extra: ['it'] },
          ),
          sent(
            's4',
            'چنین اقدام‌هایی به‌ندرت مشکل اصلی را حل می‌کنند.',
            ['Such', 'measures', 'rarely', 'solve', 'the', 'root', 'problem.'],
            { extra: ['a'] },
          ),
          sent('s5', 'او هنوز سرپرست نیست، هرچند امیدوار است بشود.', [
            'She',
            'is',
            'not',
            'a',
            'chair',
            'yet,',
            'though',
            'she',
            'hopes',
            'to',
            'be.',
          ]),
          sent(
            's6',
            'دو روش را آزمودیم؛ دومی دقیق‌تر بود.',
            ['We', 'tested', 'two', 'methods;', 'the', 'latter', 'was', 'more', 'accurate.'],
            { extra: ['later'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز انسجام متن', 'درست یا غلط؟', ['grammar', 'en-c12-reference-chains'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'عبارت «the former» به مورد اول و «the latter» به مورد دوم از دو مورد اشاره دارد.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «Such a measures helped the faculty.» درست است.',
            false,
            'measures جمع است و a نمی‌گیرد: Such measures helped the faculty.',
          ),
          tf('b3', 'جمله‌ی «It is not so much a flaw as an oversight.» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «I wanted to apply, but I couldn’t to.» درست است.',
            false,
            'بعد از فعل وجهی couldn’t حرف to نمی‌آید: but I couldn’t.',
          ),
          tf(
            'b5',
            'در «Enrolment fell; this trend alarmed the dean.»، عبارت «this trend» یک اسم پوسته است.',
            true,
          ),
          tf(
            'b6',
            'عبارت «the latter» را می‌توان برای اشاره به مورد سوم از سه مورد به کار برد.',
            false,
            'the former و the latter فقط وقتی به کار می‌روند که دقیقاً دو مورد داریم.',
          ),
          tf('b7', 'جمله‌ی «She isn’t ready, though she claims to be.» درست است.', true),
          tf(
            'b8',
            'جمله‌ی «It is not so much costly than slow.» درست است.',
            false,
            'الگوی درست not so much X as Y است، نه than.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'ویرایش پیش‌نویس مقاله',
        'با استاد راهنما درباره‌ی انسجام و کوتاه‌تر کردن پایان‌نامه حرف بزن.',
        ['communication', 'university-study'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'supervision',
            title: 'جلسه‌ی مشاوره‌ی پایان‌نامه',
            emoji: '🎓',
            setting: 'در دفتر استاد راهنما درباره‌ی ساختار فصل دوم گفت‌وگو می‌کنی.',
            turns: [
              say(
                'Dr Lin',
                'Your second chapter compares surveys and interviews, yet you repeat both nouns six times.',
                'فصل دومت پرسش‌نامه‌ها و مصاحبه‌ها را مقایسه می‌کند، ولی هر دو اسم را شش بار تکرار کرده‌ای.',
              ),
              you(
                'Good point. I’ll use the former and the latter to tighten the paragraph.',
                [
                  'Good point. I’ll use former and later to tighten the paragraph.',
                  'هم حرف تعریف the لازم است و هم املای مورد دوم latter است نه later.',
                ],
                [
                  'Good point. I’ll use the first and the latter ones to tighten it.',
                  'جفت طبیعی و دقیق the former and the latter است.',
                ],
              ),
              say(
                'Dr Lin',
                'Also, you wrote “This is worrying” right after the dropout statistics. Readers may wonder what “this” means.',
                'همین‌طور درست بعد از آمار ترک تحصیل نوشته‌ای «This is worrying». خواننده ممکن است نداند منظور از «this» چیست.',
              ),
              you(
                'I’ll replace it with “this trend” so the reference chain stays crystal clear.',
                [
                  'I’ll replace it with “these trend” so the reference stays clear.',
                  'these جمع است و با trend مفرد هم‌خوان نیست: this trend.',
                ],
                [
                  'I’ll replace it with “such a trends” so the reference stays clear.',
                  'trends جمع است و a نمی‌گیرد؛ برای ارجاع مستقیم this trend دقیق‌تر است.',
                ],
              ),
              say(
                'Dr Lin',
                'Did you manage to trim the redundant table in the appendix?',
                'توانستی جدول زائد در پیوست را کوتاه کنی؟',
              ),
              you(
                'Not yet, though I intend to before Friday’s seminar.',
                [
                  'Not yet, though I intend before Friday’s seminar.',
                  'در حذف مصدر پس از intend باید to را نگه داری: I intend to.',
                ],
                [
                  'Not yet, though I must to before Friday’s seminar.',
                  'بعد از فعل وجهی must حرف to نمی‌آید.',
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
        'چالش: انسجام و حذف متنی',
        'همه‌ی واژگان و ساختارهای درس اول را بیازما.',
        ['vocabulary', 'university-study'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'succinct', 'فشرده و دقیق', ['زائد و تکراری', 'سخت‌گیرانه', 'بنیادین']),
          qs('c2', 'ramification', 'پیامد فرعی و گسترده', ['اقدام احتیاطی', 'روش‌شناسی', 'غفلت']),
          q('c3', 'We compared two cohorts; ___ showed far higher retention.', 'the latter', [
            'the later',
            'latter',
            'the last one',
          ]),
          q('c4', '___ empirical evidence rarely emerges from a single pilot study.', 'Such', [
            'So',
            'Such an',
            'These',
          ]),
          q('c5', 'The critique was not so much unfair ___ poorly documented.', 'as', [
            'than',
            'like',
            'but',
          ]),
          qs('c6', 'oversight', 'غفلت، سهو', ['اجماع', 'ادعا', 'فرضیه']),
          q('c7', 'She hasn’t published the monograph yet, though she expects ___.', 'to', [
            'it',
            'so',
            'to it',
          ]),
          q(
            'c8',
            'Funding shifted toward applied labs, and ___ alarmed pure theorists.',
            'this trend',
            ['this trends', 'these trend', 'such trend'],
          ),
        ],
      },
    ),
  ],
};
