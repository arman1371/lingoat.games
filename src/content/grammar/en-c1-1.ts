import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic, Section } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-c1-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});

const S = {
  stative: wp('Stative_verb', 'Stative verb'),
  historicPresent: wp('Historical_present', 'Historical present'),
  futureInPast: wp('Future_in_the_past', 'Future in the past'),
  epistemic: wp('Epistemic_modality', 'Epistemic modality'),
  modals: wp('English_modal_verbs', 'English modal verbs'),
  phrasalVerb: wp('English_phrasal_verbs', 'English phrasal verbs'),
  nominalisation: wp('Nominalization', 'Nominalization'),
  nonfinite: wp('Non-finite_verb', 'Non-finite verb'),
  participle: wp('Participle', 'Participle'),
  dangling: wp('Dangling_modifier', 'Dangling modifier'),
  relative: wp('Relative_clause', 'Relative clause'),
  concessive: wp('Concessive_clause', 'Concessive clause'),
  discourse: wp('Discourse_marker', 'Discourse marker'),
  conjunction: wp('Conjunction_(grammar)', 'Conjunction (grammar)'),
  infinitive: wp('Infinitive', 'Infinitive'),
  gerund: wp('Gerund', 'Gerund'),
  comparison: wp('Comparison_(grammar)', 'Comparison (grammar)'),
  intensifier: wp('Intensifier', 'Intensifier'),
  indirectSpeech: wp('Indirect_speech', 'Indirect speech'),
  hedging: wp('Hedge_(linguistics)', 'Hedge (linguistics)'),
};

const forms = (
  heading: string,
  caption: string,
  headers: string[],
  rows: string[][],
  ex: [string, string][],
  tipTitle: string,
  tipText: string,
): Section =>
  section('forms', heading, table(caption, headers, rows), examples(...ex), tip(tipTitle, tipText));

const mistakes = (...items: string[]): Section =>
  section('mistakes', 'اشتباه‌های رایج', mistake('مراقب باش', ...items));

/**
 * English C1.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENC11_TOPICS: GrammarTopic[] = [
  // ---- unit 1: Subtle Time & Aspect -------------------------------------------------------------
  {
    id: 'en-c11-aspect-nuance',
    title: 'کاربرد پویای فعل‌های حالتی و حال تاریخی',
    tagline: 'He’s being difficult، I’m thinking of …، حال تاریخی در روایت',
    level: LEVEL,
    summary:
      'در سطح پیشرفته می‌بینیم که برخی **فعل‌های حالتی** (مثل **be، think، see، have، love**) وقتی به شکل **استمراری** می‌آیند، معنی **رفتار موقت، تصمیم در جریان یا تجربه‌ی لحظه‌ای** می‌گیرند. همچنین در روایت تاریخی، خلاصه‌ی فیلم و تیتر خبرها، **حال ساده** جای گذشته را می‌گیرد تا ماجرا زنده و فوری به نظر برسد.',
    sections: [
      forms(
        'حالتی در برابر پویا',
        'تغییر معنی فعل‌های حالتی در حالت استمراری',
        ['فعل', 'معنی حالتی (ساده)', 'معنی پویا (استمراری)'],
        [
          [
            'be',
            'He is selfish. (ویژگی همیشگی)',
            'He is being selfish today. (الان رفتار خودخواهانه نشان می‌دهد)',
          ],
          [
            'think',
            'I think it’s fair. (عقیده داشتن)',
            'I’m thinking of resigning. (در فکرِ کاری بودن)',
          ],
          [
            'see',
            'I see your point. (متوجه شدن / دیدن)',
            'She’s seeing a specialist. (ملاقات / قرار گذاشتن)',
          ],
          [
            'love / enjoy',
            'I love jazz. (علاقه‌ی کلی)',
            'I’m loving this exhibition. (در این لحظه حسابی لذت می‌برم)',
          ],
          [
            'weigh / taste',
            'The parcel weighs two kilos. (اندازه / مزه داشتن)',
            'The chef is tasting the sauce. (عملِ چشیدن یا وزن کردن)',
          ],
        ],
        [
          [
            'She’s normally patient, so I’m surprised she’s being so impatient right now.',
            'او معمولاً صبور است، برای همین تعجب می‌کنم که الان این‌قدر بی‌حوصله رفتار می‌کند.',
          ],
          [
            'We’re weighing up the risks before signing anything.',
            'قبل از امضا کردنِ هر چیزی داریم ریسک‌ها را می‌سنجیم.',
          ],
          [
            'In 1989 the border opens, crowds gather at the checkpoints, and a divided city reunites.',
            'در ۱۹۸۹ مرز باز می‌شود، جمعیت پشت ایست‌های بازرسی جمع می‌شوند و شهری دوتکه دوباره یکی می‌شود.',
          ],
        ],
        'حال تاریخی و تغییر زمان در روایت',
        'در روایت تاریخی و نقد کتاب/فیلم، **حال ساده** رویدادهای اصلی را جلو می‌برد و **حال استمراری** صحنه‌ی پس‌زمینه را می‌سازد. در گفتار غیررسمی هم برای تعریف یک خاطره‌ی هیجان‌انگیز گاهی ناگهان به حال ساده می‌رویم: **So I walk into the hall and the lights go out.**',
      ),
      mistakes(
        '✗ He is being tall.  ✓ He is tall. (قد ویژگی همیشگی است، نه رفتار انتخابی و موقت)',
        '✗ I am thinking that the treaty was unfair.  ✓ I think that the treaty was unfair. (برای عقیده از ساده‌اش استفاده کن)',
        '✗ She is knowing the answer.  ✓ She knows the answer. (know تقریباً هیچ‌وقت استمراری نمی‌شود)',
      ),
    ],
    related: ['en-c11-future-in-past', 'en-present-continuous', 'en-b11-pp-vs-past'],
    sources: [S.stative, S.historicPresent],
  },
  {
    id: 'en-c11-future-in-past',
    title: 'آینده در گذشته: was going to، was to have done، would',
    tagline: 'قصدِ انجام‌نشده، آستانه‌ی وقوع و سرنوشت در روایت',
    level: LEVEL,
    summary:
      'وقتی از نقطه‌ای در **گذشته** به **آینده‌ی همان زمان** نگاه می‌کنیم، بسته به اینکه کار انجام شد، لغو شد یا در لحظه‌ی آخر متوقف شد، یکی از ساختارهای **was going to**، **was about to**، **was to**، **was to have + اسم مفعول** یا **would** را انتخاب می‌کنیم.',
    sections: [
      forms(
        'ساختارهای آینده در گذشته',
        'تفاوت پنج ساختار اصلی آینده از دید گذشته',
        ['ساختار', 'کاربرد دقیق', 'مثال'],
        [
          [
            'was / were going to + فعل',
            'قصد قبلی (اغلب انجام نشد)',
            'We were going to publish the letter, but legal advisers stepped in.',
          ],
          [
            'was / were about to + فعل',
            'چند لحظه مانده به شروع کار',
            'The envoy was about to speak when the microphone failed.',
          ],
          [
            'was / were to + فعل',
            'سرنوشت بعدی در روایت تاریخی یا برنامه‌ی رسمی',
            'That brief meeting was to transform bilateral relations.',
          ],
          [
            'was / were to have + اسم مفعول',
            'برنامه‌ی رسمی که هرگز عملی نشد',
            'The summit was to have opened on Monday, but talks broke down.',
          ],
          [
            'would + فعل ساده',
            'نگاه راوی به آینده‌ی بعدیِ آن لحظه',
            'Years later, the archive would reveal the missing memorandum.',
          ],
        ],
        [
          [
            'Nobody imagined the ceasefire would hold for barely forty-eight hours.',
            'هیچ‌کس تصور نمی‌کرد آتش‌بس به‌زحمت چهل‌وهشت ساعت دوام بیاورد.',
          ],
          [
            'The bridge was to have been inaugurated in June, yet funding dried up.',
            'قرار بود پل در ژوئن افتتاح شود، اما بودجه ته کشید.',
          ],
          [
            'I was just about to archive the files when the editor called.',
            'درست در آستانه‌ی بایگانی کردن پرونده‌ها بودم که سردبیر زنگ زد.',
          ],
        ],
        'was to یا was to have done؟',
        '**was to + فعل ساده** معمولاً نشان می‌دهد آن اتفاق بعداً واقعاً افتاد (به‌ویژه در متن‌های تاریخی). اما **was to have + اسم مفعول** روشن می‌کند که برنامه رسمی بوده ولی **عملی نشده است**.',
      ),
      mistakes(
        '✗ The conference was to be take place in Vienna.  ✓ The conference was to take place in Vienna.',
        '✗ She was about to leave when she was knowing the news.  ✓ She was about to leave when she heard the news.',
        '✗ Little did he know he will become prime minister.  ✓ Little did he know he would become prime minister. (در گذشته‌نگری از would استفاده کن)',
      ),
    ],
    related: ['en-c11-aspect-nuance', 'en-b21-be-to-about-to', 'en-b12-future-forms'],
    sources: [S.futureInPast],
  },

  // ---- unit 2: Shades of Certainty --------------------------------------------------------------
  {
    id: 'en-c11-epistemic-modals',
    title: 'درجه‌های اطمینان: will / would، should، may well، could easily',
    tagline: 'حدس قوی، انتظار منطقی و احتمالِ تقویت‌شده',
    level: LEVEL,
    summary:
      'در سطح C1 افعال وجهی فقط برای اجازه و اجبار نیستند؛ آن‌ها **درجه‌ی اطمینان گوینده** را با ظرافت تنظیم می‌کنند. **will / won’t** برای فرض قوی درباره‌ی حال یا رفتار همیشگی می‌آید، **should / ought to** انتظار منطقی را می‌رساند، و **may well / might well / could easily** احتمال را بالا می‌برند.',
    sections: [
      forms(
        'طیف اطمینان',
        'کاربرد معرفتی (حدس و انتظار) افعال وجهی',
        ['ساختار', 'درجه‌ی اطمینان / کاربرد', 'مثال'],
        [
          [
            'will / won’t (+ be / have done)',
            'فرض بسیار قوی درباره‌ی حال یا گذشته',
            'That will be the lab courier — she always arrives at nine.',
          ],
          [
            'will / would (رفتار همیشگی)',
            'عادتِ قابل‌پیش‌بینی (گاهی با گلایه)',
            'The old sensor would drift whenever humidity spiked.',
          ],
          [
            'should / ought to',
            'انتظار منطقی (اگر همه‌چیز طبق روال باشد)',
            'The revised catalyst should cut reaction time in half.',
          ],
          [
            'may well / might well',
            'احتمال نسبتاً بالا (بسیار رایج در پژوهش)',
            'These findings may well reshape current guidelines.',
          ],
          [
            'could easily / might just',
            'احتمال قابل‌توجه / احتمال ضعیف اما ممکن',
            'A tiny calibration error could easily skew the readings.',
          ],
        ],
        [
          [
            'You’ll have heard by now that the grant was approved.',
            'تا الان حتماً شنیده‌اید که بودجه‌ی پژوهشی تصویب شده است.',
          ],
          [
            'The sample ought to have stabilised by midnight.',
            'نمونه منطقاً باید تا نیمه‌شب پایدار شده باشد.',
          ],
          [
            'The anomaly might well stem from contaminated reagents.',
            'این ناهنجاری به‌احتمال زیاد از واکنشگرهای آلوده ناشی می‌شود.',
          ],
        ],
        'تفاوت should با must در حدس',
        '**must** یعنی شواهد قوی در دست داری و نتیجه‌گیری می‌کنی (**She must be in the lab — her coat is here**). اما **should / ought to** یعنی طبق برنامه و روال عادی انتظار می‌رود این‌طور باشد (**The analysis should be finished by noon**). برای پیش‌بینیِ منفیِ ناخوشایند از **should** استفاده نمی‌کنیم.',
      ),
      mistakes(
        '✗ The experiment should fail if the power drops.  ✓ The experiment is likely to / may well fail if the power drops. (should معمولاً برای نتیجه‌ی مطلوب یا مورد انتظار است)',
        '✗ This theory can well be true.  ✓ This theory may well / might well be true. (با well از may/might استفاده کن، نه can)',
        '✗ That mustn’t be the supervisor; she’s in Zurich.  ✓ That can’t / won’t be the supervisor; she’s in Zurich.',
      ),
    ],
    related: ['en-c11-modal-expressions', 'en-b11-deduction', 'en-b21-past-deduction'],
    sources: [S.epistemic, S.modals],
  },
  {
    id: 'en-c11-modal-expressions',
    title: 'عبارت‌های وجهی: be bound to، be liable to، be apt to، stand to',
    tagline: 'جایگزین‌های دقیق و رسمی برای افعال وجهی',
    level: LEVEL,
    summary:
      'در متن‌های علمی، خبری و رسمی، عبارت‌های شبه‌وجهی مثل **be bound to**، **be liable to**، **be apt to**، **be supposed to**، **stand to** و **be unlikely to** دقیق‌تر از can و may عمل می‌کنند. همه‌ی آن‌ها با **مصدر با to** می‌آیند و می‌توان آن‌ها را در هر زمانی صرف کرد.',
    sections: [
      forms(
        'معنی و کاربرد',
        'شش عبارت وجهی کلیدی در سطح C1',
        ['عبارت', 'معنی دقیق', 'مثال'],
        [
          [
            'be bound to + فعل',
            'تقریباً حتمی است (نتیجه‌ی طبیعی)',
            'Small glitches are bound to arise in a pilot study.',
          ],
          [
            'be liable to + فعل',
            'مستعدِ (معمولاً پیامد منفی یا ناخواسته)',
            'Untested batteries are liable to overheat.',
          ],
          [
            'be apt to + فعل',
            'معمولاً تمایل دارد (رفتار تکرارشونده)',
            'Reviewers are apt to overlook subtle baseline shifts.',
          ],
          [
            'be supposed to + فعل',
            'قرار است / گفته می‌شود که',
            'The compound is supposed to remain inert at room temperature.',
          ],
          [
            'stand to + gain / lose / benefit',
            'در موقعیت برد یا باخت بزرگ بودن',
            'Coastal regions stand to benefit most from the new model.',
          ],
          [
            'be unlikely to + فعل',
            'بعید است که (رسمی‌تر از probably won’t)',
            'A single trial is unlikely to settle the debate.',
          ],
        ],
        [
          [
            'Without peer replication, the claim is unlikely to gain traction.',
            'بدون تکرار آزمایش توسط همتایان، بعید است این ادعا جا بیفتد.',
          ],
          [
            'Several laboratories stand to lose funding if the programme closes.',
            'اگر برنامه بسته شود، چند آزمایشگاه ممکن است بودجه‌شان را از دست بدهند.',
          ],
          [
            'Early instruments were liable to give erratic readings in cold air.',
            'ابزارهای اولیه در هوای سرد مستعدِ دادنِ عددهای نامنظم بودند.',
          ],
        ],
        'فرق liable to و apt to',
        'هر دو نشان می‌دهند چیزی اغلب یا به‌راحتی اتفاق می‌افتد، اما **be liable to** بیشتر برای **خطر یا پیامد نامطلوب** می‌آید (liable to crack / fail) و **be apt to** برای **عادت یا گرایشِ طبیعی** (apt to forget / underestimate).',
      ),
      mistakes(
        '✗ The method is bound for succeeding.  ✓ The method is bound to succeed.',
        '✗ They stand losing their licence.  ✓ They stand to lose their licence.',
        '✗ He is unlikely that he will attend.  ✓ He is unlikely to attend. / It is unlikely that he will attend.',
      ),
    ],
    related: ['en-c11-epistemic-modals', 'en-b21-be-to-about-to', 'en-b22-hedging'],
    sources: [S.epistemic, S.modals],
  },

  // ---- unit 3: Three-Part Phrasals --------------------------------------------------------------
  {
    id: 'en-c11-three-part-phrasals',
    title: 'افعال عبارتی سه‌بخشی: put up with، get round to، live up to',
    tagline: 'فعل + قید + حرف اضافه — همیشه جدانشدنی',
    level: LEVEL,
    summary:
      'افعال عبارتی سه‌بخشی از **فعل + قید + حرف اضافه** ساخته می‌شوند (مثل **come up against**، **do away with**، **make up for**). این ساختارها **جدانشدنی** هستند: چه مفعول اسم باشد چه ضمیر، همیشه بعد از حرف اضافه‌ی آخر می‌آید، و اگر بعدشان فعل بیاید حتماً به شکل **-ing** است.',
    sections: [
      forms(
        'هشت فعل سه‌بخشی پرکاربرد',
        'معنی و الگوی دستوری افعال عبارتی سه‌بخشی',
        ['فعل سه‌بخشی', 'معنی فارسی', 'مثال'],
        [
          ['put up with', 'تحمل کردن', 'Staff shouldn’t have to put up with poor ventilation.'],
          [
            'get round to (+ -ing)',
            'بالاخره فرصت پیدا کردن برای',
            'I haven’t got round to updating the rota yet.',
          ],
          [
            'come down to',
            'در نهایت بستگی داشتن به / خلاصه شدن در',
            'Retention comes down to fair pay and autonomy.',
          ],
          [
            'live up to',
            'در حدِ (انتظار / شهرت) بودن',
            'The redesigned portal failed to live up to expectations.',
          ],
          [
            'do away with',
            'برچیدن، حذف کردن (قانون/عادت)',
            'The firm decided to do away with rigid dress codes.',
          ],
          [
            'fall back on',
            'در زمان اضطرار به چیزی تکیه کردن',
            'We keep a reserve fund to fall back on during slow quarters.',
          ],
          [
            'make up for',
            'جبران کردن',
            'Her clarity more than makes up for her lack of seniority.',
          ],
          [
            'come up against',
            'روبه‌رو شدن با (مانع/مخالفت)',
            'The merger came up against stiff regulatory opposition.',
          ],
        ],
        [
          [
            'It was an awkward oversight, and she worked late to make up for it.',
            'غفلت بدی بود و او تا دیر وقت کار کرد تا جبرانش کند.',
          ],
          [
            'Did you finally get round to answering the compliance audit?',
            'بالاخره فرصت کردی به ممیزی انطباق پاسخ بدهی؟',
          ],
          [
            'No matter how complex the dispute seems, it comes down to trust.',
            'هرچقدر هم اختلاف پیچیده به نظر برسد، در نهایت به اعتماد برمی‌گردد.',
          ],
        ],
        'حرف اضافه‌ی آخر را فراموش نکن',
        'در افعال سه‌بخشی، حرف اضافه‌ی پایانی (to، with، on، for، against) واقعی است؛ بنابراین **to** در **get round to** و **live up to** حرف اضافه است و بعدش **اسم یا فعل-ing** می‌آید، نه فعل ساده.',
      ),
      mistakes(
        '✗ I haven’t got round to send the invoice.  ✓ I haven’t got round to sending the invoice.',
        '✗ We cannot put it up with anymore.  ✓ We cannot put up with it anymore. (ضمیر همیشه در آخر می‌آید)',
        '✗ They decided to do away the old policy.  ✓ They decided to do away with the old policy.',
      ),
    ],
    related: ['en-c11-phrasal-nouns', 'en-b21-phrasal-verbs', 'en-c11-verb-preposition-ing'],
    sources: [S.phrasalVerb],
  },
  {
    id: 'en-c11-phrasal-nouns',
    title: 'اسم‌های ساخته‌شده از افعال عبارتی: breakthrough، setback، backlash',
    tagline: 'تبدیل فعل عبارتی به اسم فشرده و خبری',
    level: LEVEL,
    summary:
      'انگلیسی پیشرفته از افعال عبارتی **اسم‌های ترکیبی** می‌سازد که در محیط کار، اقتصاد و خبر بسیار پرکاربردند. بعضی از آن‌ها با **ذره در پایان** ساخته می‌شوند (**breakthrough، setback، takeover، backlash**) و بعضی با **ذره در آغاز** (**outcome، downturn، upshot، outcry**).',
    sections: [
      forms(
        'دو الگوی ساخت',
        'اسم‌های مشتق از افعال عبارتی',
        ['الگو', 'اسم‌ها', 'مثال در جمله'],
        [
          [
            'فعل + ذره',
            'breakthrough (دستاورد بزرگ)، setback (عقب‌گرد)، takeover (تصاحب)، backlash (واکنش منفی شدید)',
            'The hostile takeover provoked an immediate backlash.',
          ],
          [
            'ذره + فعل',
            'outcome (پیامد)، downturn (رکود)، upshot (مآل/نتیجه‌ی نهایی)، outcry (اعتراض عمومی)',
            'The upshot of the downturn was a freeze on hiring.',
          ],
          [
            'جمع بستن',
            'setbacks، outcomes، breakthroughs، takeovers',
            'Several minor setbacks delayed the launch by two months.',
          ],
        ],
        [
          [
            'After years of testing, the engineers celebrated a genuine breakthrough.',
            'پس از سال‌ها آزمایش، مهندسان یک دستاورد واقعی را جشن گرفتند.',
          ],
          [
            'The closure of the local branch sparked a public outcry.',
            'تعطیلی شعبه‌ی محلی موجی از اعتراض عمومی به راه انداخت.',
          ],
          [
            'No one could predict the outcome of the restructuring.',
            'هیچ‌کس نمی‌توانست نتیجه‌ی بازساختاردهی را پیش‌بینی کند.',
          ],
        ],
        'تکیه‌ی تلفظ و لحن',
        'وقتی فعل عبارتی به اسم تبدیل می‌شود، **تکیه‌ی صوتی** تقریباً همیشه به **بخش اول** منتقل می‌شود (مقایسه کن: to take **óver** در برابر a **táke**over). همچنین این اسم‌ها معمولاً به‌صورت یک واژه‌ی پیوسته نوشته می‌شوند و قابل‌شمارش‌اند.',
      ),
      mistakes(
        '✗ There was a sudden take over of the startup.  ✓ There was a sudden takeover of the startup.',
        '✗ The project suffered two major set-backs up.  ✓ The project suffered two major setbacks.',
        '✗ The outcoming of the meeting was positive.  ✓ The outcome of the meeting was positive.',
      ),
    ],
    related: ['en-c11-three-part-phrasals', 'en-b22-nominalisation', 'en-b22-word-families'],
    sources: [S.phrasalVerb, S.nominalisation],
  },

  // ---- unit 4: Dense Clauses --------------------------------------------------------------------
  {
    id: 'en-c11-nonfinite-clauses',
    title: 'جمله‌واره‌های بی‌شخص: With + مفعول + -ing/pp، What with، Given that',
    tagline: 'فشرده‌سازی علت، زمینه و پرهیز از وصف معلق',
    level: LEVEL,
    summary:
      'در روزنامه‌نگاری و نوشتار پیشرفته، به‌جای دو جمله‌ی بلند از ساختارهای فشرده استفاده می‌کنیم: **With + مفعول + -ing / اسم مفعول / صفت** برای پس‌زمینه یا علت همزمان، **What with + اسم** برای فهرست کردن فشارها، و **Given (that)** به معنی «با توجه به اینکه». مراقب باش فاعل جمله‌واره‌ی وصفی با فاعل اصلی یکی باشد تا **وصف معلق** نسازی.',
    sections: [
      forms(
        'ساختارهای فشرده',
        'الگوهای جمله‌واره‌ی بی‌شخص و مطلق',
        ['ساختار', 'کاربرد', 'مثال'],
        [
          [
            'With + اسم + -ing (معلوم)',
            'زمینه یا علت در حال رخ دادن',
            'With print sales falling, newspapers rely on digital subscriptions.',
          ],
          [
            'With + اسم + اسم مفعول (مجهول)',
            'نتیجه‌ی کاری که انجام شده',
            'With the embargo lifted, correspondents rushed to publish.',
          ],
          [
            'What with + اسم (و اسم)',
            'ذکر چند دلیلِ مزاحم (لحن طبیعی)',
            'What with the tight deadline and conflicting leaks, editing took all night.',
          ],
          [
            'Given + اسم / Given that + جمله',
            'با توجه به … / با فرض اینکه …',
            'Given that two sources corroborated the claim, the editor ran the piece.',
          ],
          [
            'پرهیز از وصف معلق',
            'فاعل بخش اول = فاعل جمله‌ی اصلی',
            'Checking the archive, the reporter spotted a discrepancy.',
          ],
        ],
        [
          [
            'With cameras rolling, the spokesperson hesitated before answering.',
            'در حالی که دوربین‌ها روشن بودند، سخنگو پیش از پاسخ مکث کرد.',
          ],
          [
            'Given the sensitivity of the leak, the paper withheld the source’s name.',
            'با توجه به حساسیت افشاگری، روزنامه نام منبع را محفوظ نگه داشت.',
          ],
          [
            'Having verified every figure, the team submitted the investigation.',
            'پس از راستی‌آزمایی همه‌ی ارقام، تیم گزارش تحقیقی را تحویل داد.',
          ],
        ],
        'وصف معلق (Dangling participle) چیست؟',
        'در جمله‌ی غلط **Reading the headline, the mistake was obvious**، چون فاعل جمله‌ی اصلی *the mistake* است، به نظر می‌رسد «اشتباه» داشته تیتر را می‌خوانده! شکل درست این است که فاعل اصلی همان کسی باشد که کار را انجام داده: **Reading the headline, the editor spotted the mistake.**',
      ),
      mistakes(
        '✗ With the deadline approaches, tempers are fraying.  ✓ With the deadline approaching, tempers are fraying.',
        '✗ Given that the high cost, we cancelled the broadcast.  ✓ Given the high cost / Given that the cost is high, we cancelled the broadcast.',
        '✗ Walking into the newsroom, the screens immediately caught my eye.  ✓ Walking into the newsroom, I immediately noticed the screens.',
      ),
    ],
    related: [
      'en-c11-sentential-relatives',
      'en-b21-participle-clauses',
      'en-b21-reduced-relative',
    ],
    sources: [S.nonfinite, S.participle, S.dangling],
  },
  {
    id: 'en-c11-sentential-relatives',
    title: 'جمله‌واره‌ی موصولی کل جمله: , which …، at which point، whereby',
    tagline: 'ارجاع به کل جمله‌ی قبل و پیوندهای رسمی موصولی',
    level: LEVEL,
    summary:
      'وقتی **, which** پس از ویرگول می‌آید، می‌تواند به **کل جمله‌ی قبلی** ارجاع دهد (نه فقط به یک اسم)، و فعل آن همیشه **مفرد** است. برای بیان دقیقِ زمان، شرط یا سازوکار، از عبارت‌های **at which point**، **in which case**، **by which time** و **whereby** استفاده می‌کنیم.',
    sections: [
      forms(
        'پیوندهای موصولی پیشرفته',
        'ارجاع به جمله‌ی کامل و موصولی‌های رسمی',
        ['عبارت', 'معنی فارسی', 'مثال'],
        [
          [
            ', which + فعل مفرد',
            'که این امر … (ارجاع به کل جمله)',
            'The broadcaster issued a correction, which restored some trust.',
          ],
          [
            ', at which point',
            'که در آن لحظه …',
            'The anchor pressed for specifics, at which point the guest walked out.',
          ],
          [
            ', in which case',
            'که در آن صورت …',
            'The footage may be unverified, in which case we must not air it.',
          ],
          [
            ', by which time',
            'که تا آن زمان …',
            'The briefing starts at six, by which time the press release will be live.',
          ],
          [
            'whereby + جمله',
            'که به موجب آن / از طریق آن (برای سیستم/قانون)',
            'The outlet adopted a policy whereby corrections appear on the front page.',
          ],
        ],
        [
          [
            'Several witnesses withdrew their statements, which complicated the inquiry.',
            'چند شاهد اظهاراتشان را پس گرفتند که این امر تحقیق را پیچیده کرد.',
          ],
          [
            'They designed a mechanism whereby readers can flag factual errors.',
            'سازوکاری طراحی کردند که از طریق آن خوانندگان می‌توانند خطاهای واقعی را گزارش دهند.',
          ],
          [
            'The hearing lasted until dusk, by which time most journalists had filed their copy.',
            'جلسه تا غروب طول کشید و تا آن زمان بیشتر خبرنگاران گزارششان را فرستاده بودند.',
          ],
        ],
        'هیچ‌وقت that را جای which نگذار',
        'برای اشاره به **کل جمله‌ی قبل**، فقط **, which** درست است و **what** یا **that** غلط است. همچنین بعد از **whereby** یک جمله‌ی کامل با فاعل و فعل می‌آید و بیشتر بعد از اسم‌هایی مثل *system، process، scheme، policy، agreement* به کار می‌رود.',
      ),
      mistakes(
        '✗ The story went viral, that surprised the newsroom.  ✓ The story went viral, which surprised the newsroom.',
        '✗ He resigned abruptly, what triggered fresh rumours.  ✓ He resigned abruptly, which triggered fresh rumours.',
        '✗ The hearings were delayed, which were frustrating.  ✓ The hearings were delayed, which was frustrating. (ارجاع به کل جمله فعل مفرد می‌گیرد)',
      ),
    ],
    related: [
      'en-c11-nonfinite-clauses',
      'en-b22-relative-advanced',
      'en-b12-relative-nondefining',
    ],
    sources: [S.relative],
  },

  // ---- unit 5: Building an Argument -------------------------------------------------------------
  {
    id: 'en-c11-concessive-c1',
    title: 'تضاد و پذیرش رسمی: notwithstanding، albeit، much as، even so',
    tagline: 'پذیرش ظریفِ دیدگاه مقابل در بحث و سخنرانی',
    level: LEVEL,
    summary:
      'در یک استدلال سطح C1، پیش از دفاع از موضع خود، نقطه‌قوت یا محدودیتِ طرف مقابل را می‌پذیریم. ساختارهایی مثل **notwithstanding**، **albeit**، **much as**، **granted (that)**، **even so** و **all the same** این تعادل را با لحنی حرفه‌ای و سنجیده برقرار می‌کنند.',
    sections: [
      forms(
        'ساختارهای پذیرش و تضاد',
        'تفاوت دستوری پیوندهای تضاد در سطح C1',
        ['عبارت', 'چیزی که بعدش می‌آید', 'مثال'],
        [
          [
            'notwithstanding',
            'اسم / گروه اسمی (حتی بعد از اسم)',
            'Notwithstanding initial scepticism, the motion passed.',
          ],
          [
            'albeit',
            'صفت / قید / عبارت حرف‌اضافه‌ای (بدون فعل)',
            'The panel reached a consensus, albeit a fragile one.',
          ],
          [
            'much as',
            'فاعل + فعل (با اینکه خیلی)',
            'Much as I respect the speaker, I question her figures.',
          ],
          [
            'granted (that)',
            'جمله‌ی کامل (قبول است که)',
            'Granted that the pilot cost more, the savings are substantial.',
          ],
          [
            'Even so, / All the same,',
            'جمله‌ی جدید (با این حال)',
            'The sample was small. Even so, the trend is hard to ignore.',
          ],
        ],
        [
          [
            'The reform succeeded, albeit more slowly than advocates had hoped.',
            'اصلاحات موفق شد، هرچند کندتر از آن‌چه حامیانش امیدوار بودند.',
          ],
          [
            'These concerns are valid. All the same, postponing the vote would be unwise.',
            'این نگرانی‌ها به‌جا هستند. با این حال، به تعویق انداختن رأی‌گیری عاقلانه نخواهد بود.',
          ],
          [
            'Much as we would like a unanimous decision, a majority must suffice.',
            'هرچند خیلی دوست داریم تصمیم به اتفاق آرا باشد، اکثریت باید کافی باشد.',
          ],
        ],
        'مراقب albeit باش',
        'بعد از **albeit** هیچ‌وقت فاعل + فعلِ صرف‌شده نمی‌آوریم؛ فقط یک **صفت، قید، گروه اسمی کوتاه یا عبارت حرف‌اضافه‌ای** می‌آید (**albeit slowly**، **albeit at a higher cost**). اگر جمله‌ی کامل داری، از **although** یا **even though** استفاده کن.',
      ),
      mistakes(
        '✗ He accepted the offer, albeit it was lower than expected.  ✓ He accepted the offer, albeit a lower one than expected. / although it was lower …',
        '✗ Notwithstanding it rained, the debate continued.  ✓ Notwithstanding the rain, the debate continued.',
        '✗ Much as I respect her, but I disagree.  ✓ Much as I respect her, I disagree. (but اضافه نمی‌شود)',
      ),
    ],
    related: ['en-c11-cause-consequence-c1', 'en-b21-concession', 'en-b22-fronting'],
    sources: [S.concessive, S.discourse],
  },
  {
    id: 'en-c11-cause-consequence-c1',
    title: 'علت و نتیجه در استدلال رسمی: stem from، give rise to، hence، thereby',
    tagline: 'پیوند دقیق ریشه، استدلال و پیامد',
    level: LEVEL,
    summary:
      'در مقاله‌ها و سخنرانی‌های تحلیلی به‌جای تکرار *because* و *so* از فعل‌ها و پیوندهای دقیق‌تر استفاده می‌کنیم: **stem from** (ریشه داشتن در)، **give rise to** (موجب شدن)، **on the grounds that** (به این دلیل که)، **hence** (از این رو)، **thereby + -ing** (و بدین ترتیب) و **consequently** (در نتیجه).',
    sections: [
      forms(
        'الگوهای علت و نتیجه',
        'فعل‌ها و پیوندهای تحلیلی علت و پیامد',
        ['عبارت', 'جهت و ساختار دستوری', 'مثال'],
        [
          [
            'stem from + اسم',
            'نتیجه ← علت (ناشی شدن از)',
            'The deadlock stems from conflicting budget priorities.',
          ],
          [
            'give rise to + اسم',
            'علت ← نتیجه (ایجاد کردن)',
            'Vague wording can give rise to costly disputes.',
          ],
          [
            'on the grounds that + جمله',
            'دلیل رسمیِ یک تصمیم',
            'The proposal was shelved on the grounds that it lacked evidence.',
          ],
          [
            'hence + اسم / عبارت کوتاه',
            'نتیجه‌ی فشرده (اغلب بدون فعل)',
            'Attendance doubled; hence the need for a larger hall.',
          ],
          [
            ', thereby + فعل-ing',
            'نتیجه‌ی مستقیم عمل جمله‌ی قبل',
            'The moderator set strict time limits, thereby keeping the debate focused.',
          ],
          [
            'Consequently, + جمله',
            'آغاز جمله‌ی نتیجه با ویرگول',
            'Two panellists withdrew. Consequently, the agenda was shortened.',
          ],
        ],
        [
          [
            'Public frustration largely stems from a lack of transparency.',
            'نارضایتی عمومی عمدتاً از نبود شفافیت ناشی می‌شود.',
          ],
          [
            'They merged the two committees, thereby eliminating duplicate reviews.',
            'دو کمیته را ادغام کردند و بدین ترتیب بررسی‌های تکراری را حذف کردند.',
          ],
          [
            'The chair adjourned the session on the grounds that no quorum was present.',
            'رئیس جلسه را به این دلیل که حد نصاب وجود نداشت تعطیل کرد.',
          ],
        ],
        'تفاوت hence و thereby',
        '**hence** معمولاً قبل از یک **گروه اسمی** می‌آید (**hence the delay**، **hence our caution**) و خودش نیازی به فعل ندارد. اما **thereby** تقریباً همیشه پیش از **فعل-ing** می‌آید تا نشان دهد عمل قبلی چگونه به نتیجه‌ای انجامیده است (**thereby reducing costs**).',
      ),
      mistakes(
        '✗ The delay gave rise from poor planning.  ✓ The delay stemmed from poor planning. / Poor planning gave rise to the delay.',
        '✗ They cut fees, thereby attract more delegates.  ✓ They cut fees, thereby attracting more delegates.',
        '✗ He resigned on the ground that he disagreed.  ✓ He resigned on the grounds that he disagreed. (grounds در این عبارت جمع است)',
      ),
    ],
    related: ['en-c11-concessive-c1', 'en-b21-cause-result', 'en-b22-discourse-markers'],
    sources: [S.conjunction, S.discourse],
  },

  // ---- unit 6: Complex Verb Patterns ------------------------------------------------------------
  {
    id: 'en-c11-perfect-infinitive',
    title: 'مصدر کامل: seem to have done، claim to have been، glad to have met',
    tagline: 'اشاره به کاری پیش‌تر از زمان فعل اصلی',
    level: LEVEL,
    summary:
      '**مصدر کامل** با **to have + اسم مفعول** (و در مجهول **to have been + اسم مفعول**) نشان می‌دهد که عملِ دوم **پیش از** زمان فعل اصلی رخ داده است. این ساختار بعد از فعل‌هایی مثل **seem، appear، claim، pretend، happen**، بعد از صفت‌های احساسی (**glad، relieved، sorry**) و بعد از **would like / love** (برای حسرت گذشته) می‌آید.',
    sections: [
      forms(
        'کاربردهای مصدر کامل',
        'ساختارهای معلوم، استمراری و مجهول مصدر کامل',
        ['ساختار', 'کاربرد', 'مثال'],
        [
          [
            'seem / appear + to have + اسم مفعول',
            'برداشت کنونی از اتفاق گذشته',
            'The therapy seems to have eased her anxiety.',
          ],
          [
            'claim / pretend / happen + to have + اسم مفعول',
            'ادعا یا تصادف درباره‌ی گذشته',
            'Several subjects claimed to have forgotten the prompt.',
          ],
          [
            'صفت احساسی + to have + اسم مفعول',
            'احساس الان درباره‌ی اتفاق قبلی',
            'I’m relieved to have completed the assessment.',
          ],
          [
            'would like / love + to have + اسم مفعول',
            'آرزوی برآورده‌نشده در گذشته',
            'She would love to have studied neuroscience earlier.',
          ],
          [
            'to have been + اسم مفعول / -ing',
            'مصدر کامل مجهول یا استمراری',
            'The bias appears to have been overlooked for years.',
          ],
        ],
        [
          [
            'He happens to have read the original paper last week.',
            'اتفاقاً هفته‌ی پیش مقاله‌ی اصلی را خوانده است.',
          ],
          [
            'Participants appeared to have been guessing under time pressure.',
            'به نظر می‌رسید شرکت‌کنندگان زیر فشار زمان فقط حدس می‌زده‌اند.',
          ],
          [
            'We were fortunate to have secured ethical approval before autumn.',
            'خوش‌شانس بودیم که پیش از پاییز تأییدیه‌ی اخلاقی را گرفته بودیم.',
          ],
        ],
        'تفاوت زمان دو عمل',
        'مقایسه کن: **She seems to understand** (الان به نظر می‌رسد که الان می‌فهمد) در برابر **She seems to have understood** (الان به نظر می‌رسد که قبلاً فهمیده است). همچنین در **I would have liked to go** و **I would like to have gone** هر دو حسرت گذشته‌اند، اما **would have liked to have gone** تکرارِ اضافی دارد و معمولاً پرهیز می‌شود.',
      ),
      mistakes(
        '✗ She claims to saw the effect in the lab.  ✓ She claims to have seen the effect in the lab.',
        '✗ The data seems to have corrupt during transfer.  ✓ The data seems to have been corrupted during transfer. (مجهول لازم است)',
        '✗ I would have liked to have met the author.  ✓ I would like to have met / I would have liked to meet the author.',
      ),
    ],
    related: [
      'en-c11-verb-preposition-ing',
      'en-b12-gerund-infinitive',
      'en-b21-passive-reporting',
    ],
    sources: [S.infinitive],
  },
  {
    id: 'en-c11-verb-preposition-ing',
    title: 'فعل + حرف اضافه + -ing: insist on، object to، resent، prevent from',
    tagline: 'تشخیص حرف اضافه‌ی to و آوردن فاعل پیش از -ing',
    level: LEVEL,
    summary:
      'پس از هر حرف اضافه — از جمله وقتی **to** حرف اضافه است نه نشانه‌ی مصدر (**object to، look forward to، be accustomed to، be committed to**) — باید **فعل-ing** یا اسم بیاید. با فعل‌هایی مثل **insist on، resent، prevent from** می‌توانیم فاعلِ عملِ -ing را هم مشخص کنیم (با ضمیر مفعولی یا ملکیِ رسمی‌تر).',
    sections: [
      forms(
        'الگوهای کلیدی',
        'فعل‌ها و عبارت‌هایی که با حرف اضافه و -ing می‌آیند',
        ['ساختار', 'معنی', 'مثال'],
        [
          [
            'object to + (sb) -ing',
            'مخالفت کردن با',
            'Clients often object to being interrupted mid-sentence.',
          ],
          [
            'be accustomed / used to + -ing',
            'عادت داشتن به',
            'Clinicians are accustomed to handling high-stress cases.',
          ],
          [
            'look forward to + -ing',
            'مشتاقانه منتظر بودن',
            'We look forward to analysing the follow-up responses.',
          ],
          [
            'insist on + (sb / sb’s) -ing',
            'اصرار کردن روی',
            'The psychologist insisted on them / their keeping a sleep diary.',
          ],
          [
            'resent + (sb / sb’s) -ing',
            'دلخور و ناراحت بودن از',
            'He resented being treated like a novice.',
          ],
          [
            'prevent / discourage + sb + from + -ing',
            'مانع شدن از',
            'Cognitive fatigue can prevent people from making sound choices.',
          ],
        ],
        [
          [
            'The ethics board insisted on every volunteer signing a consent form.',
            'کمیته‌ی اخلاق اصرار داشت که هر داوطلب فرم رضایت‌نامه امضا کند.',
          ],
          [
            'She deeply resented his taking credit for the team’s insight.',
            'او به‌شدت از اینکه اعتبار ایده‌ی تیم را به نام خودش زد ناراحت بود.',
          ],
          [
            'Nothing prevents an experienced therapist from questioning an early diagnosis.',
            'هیچ‌چیز مانع یک درمانگر باتجربه از بازبینی یک تشخیص اولیه نمی‌شود.',
          ],
        ],
        'آزمونِ تشخیص toِ حرف اضافه',
        'اگر بتوانی بعد از **to** یک **اسم** بگذاری (**object to the rule**، **accustomed to noise**، **committed to quality**)، آن **to** حرف اضافه است؛ پس اگر فعل آمد حتماً باید **-ing** بگیرد (**object to waiting**، **accustomed to working**).',
      ),
      mistakes(
        '✗ Many people object to share personal data.  ✓ Many people object to sharing personal data.',
        '✗ She isn’t accustomed to work night shifts.  ✓ She isn’t accustomed to working night shifts.',
        '✗ Fear prevented him to speak openly.  ✓ Fear prevented him from speaking openly.',
      ),
    ],
    related: ['en-c11-perfect-infinitive', 'en-b12-gerund-infinitive', 'en-b21-forecast-verbs'],
    sources: [S.gerund],
  },

  // ---- unit 7: Precision & Degree ---------------------------------------------------------------
  {
    id: 'en-c11-advanced-comparison',
    title: 'مقایسه‌ی پیشرفته: the more … the more، nowhere near as، all the more',
    tagline: 'بیان دقیق تناسب، فاصله و نسبت در تحلیل اقتصادی',
    level: LEVEL,
    summary:
      'برای بیان رابطه‌ی متقابل و تفاوت‌های دقیق از ساختارهای مقایسه‌ای پیشرفته استفاده می‌کنیم: **the + تفضیلی …، the + تفضیلی …** برای تغییر همزمان، **nowhere near as / nothing like as** برای فاصله‌ی زیاد، **half / twice as … as** برای نسبت عددی، و **all the more** به معنی «دوچندان / بیشتر از پیش».',
    sections: [
      forms(
        'ساختارهای مقایسه‌ی دقیق',
        'الگوهای پیشرفته برای تناسب و نسبت',
        ['ساختار', 'معنی و کاربرد', 'مثال'],
        [
          [
            'The + تفضیلی …، the + تفضیلی …',
            'هرچه … بیشتر، … بیشتر',
            'The higher borrowing costs climb, the slower investment becomes.',
          ],
          [
            'nowhere near as + صفت/قید + as',
            'اصلاً به اندازه‌ی … نیست',
            'Wage growth is nowhere near as rapid as inflation.',
          ],
          [
            'nothing like as + صفت/قید + as',
            'هیچ شباهتی از نظر اندازه به … ندارد',
            'The recovery was nothing like as swift as analysts predicted.',
          ],
          [
            'half / twice / three times as … as',
            'نسبت دقیق (نصف، دو برابر …)',
            'Renewables now cost less than half as much as they did a decade ago.',
          ],
          [
            'all the more + صفت / قید',
            'بیشتر از قبل (به‌ویژه به دلیلِ …)',
            'The tight margin makes cost discipline all the more vital.',
          ],
        ],
        [
          [
            'The more transparent a market is, the less volatile prices tend to be.',
            'هرچه بازار شفاف‌تر باشد، قیمت‌ها معمولاً نوسان کمتری دارند.',
          ],
          [
            'Our export share is nowhere near as large as our closest rival’s.',
            'سهم صادرات ما اصلاً به بزرگیِ نزدیک‌ترین رقیبمان نیست.',
          ],
          [
            'Having survived two recessions made the expansion all the more impressive.',
            'عبور از دو رکود باعث شد این رشد بیش از پیش تحسین‌برانگیز باشد.',
          ],
        ],
        'ترتیب کلمه‌ها در The more … the more',
        'در هر دو بخش، **the + صفت یا قید تفضیلی** اول می‌آید و بعد **فاعل + فعل** (با ترتیب عادی، نه سؤالی): **The faster demand grows, the sooner shortages appear.** وقتی خودِ اسم مقایسه می‌شود، اسم بلافاصله بعد از more/less می‌آید: **The more risk you take, the higher the potential return.**',
      ),
      mistakes(
        '✗ The more prices rise, more consumers cut back.  ✓ The more prices rise, the more consumers cut back. (هر دو بخش the می‌خواهد)',
        '✗ This quarter is nowhere near so strong than last year.  ✓ This quarter is nowhere near as strong as last year.',
        '✗ The plant produces twice more steel than before.  ✓ The plant produces twice as much steel as before.',
      ),
    ],
    related: ['en-c11-gradable-ungradable', 'en-comparatives', 'en-b21-articles-advanced'],
    sources: [S.comparison],
  },
  {
    id: 'en-c11-gradable-ungradable',
    title: 'قیدهای شدت با صفت‌های درجه‌پذیر و مطلق: utterly، virtually، marginally',
    tagline: 'هم‌نشینی درست قید شدت با صفت ساده، مطلق و تفضیلی',
    level: LEVEL,
    summary:
      'در انگلیسی هر قید شدتی با هر صفتی نمی‌آید. **صفت‌های درجه‌پذیر** (مثل *expensive، slow، competitive*) با قیدهایی مثل *fairly، considerably، remarkably* می‌آیند، ولی **صفت‌های مطلق و شدید** (مثل *impossible، identical، absurd، exhausted*) با **utterly، virtually، downright، completely** می‌آیند. برای **صفت‌های تفضیلی** هم از **infinitely، vastly، marginally** استفاده می‌کنیم.',
    sections: [
      forms(
        'سه‌گروه صفت و قید شدت',
        'تطبیق قیدهای شدت در سطح C1',
        ['نوع صفت', 'قیدهای مناسب', 'مثال'],
        [
          [
            'صفت مطلق / شدید (ungradable)',
            'utterly، completely، totally، downright، virtually',
            'The forecast proved utterly unrealistic. / The two budgets are virtually identical.',
          ],
          [
            'صفت تفضیلی (comparative)',
            'infinitely، vastly، considerably، marginally، fractionally',
            'Output was marginally higher, while unit costs were vastly lower.',
          ],
          [
            'صفت درجه‌پذیر (gradable)',
            'highly، deeply، remarkably، slightly، modestly',
            'The sector remains highly sensitive to interest-rate shifts.',
          ],
          [
            'قیدهای منفیِ شدید',
            'downright (+ صفت منفی)، utterly (+ منفی/شدید)',
            'Ignoring debt service costs is downright reckless.',
          ],
        ],
        [
          [
            'The revised tariff is only marginally lower than the original rate.',
            'تعرفه‌ی اصلاح‌شده فقط اندکی پایین‌تر از نرخ اولیه است.',
          ],
          [
            'Online settlement is infinitely faster than paper clearing.',
            'تسویه‌ی آنلاین بی‌نهایت سریع‌تر از پایاپای کاغذی است.',
          ],
          [
            'Without liquidity, the rescue plan is virtually impossible to execute.',
            'بدون نقدینگی، اجرای طرح نجات عملاً غیرممکن است.',
          ],
        ],
        'چرا very با صفت مطلق غلط است؟',
        'صفتی مثل **identical** (یکسان) یا **impossible** (غیرممکن) خودش در نهایتِ طیف قرار دارد؛ پس نمی‌گوییم *very identical* یا *very impossible*، بلکه می‌گوییم **virtually identical** (عملاً یکسان) یا **utterly impossible** (به‌کلی غیرممکن). همین‌طور **very** قبل از صفت تفضیلی نمی‌آید (*very better* غلط است؛ **vastly / infinitely / far better** درست است).',
      ),
      mistakes(
        '✗ The two contracts are very identical.  ✓ The two contracts are virtually identical.',
        '✗ The new model is very more efficient.  ✓ The new model is vastly / infinitely / considerably more efficient.',
        '✗ The margin was utterly higher this quarter.  ✓ The margin was marginally / considerably higher this quarter. (utterly با تفضیلی نمی‌آید)',
      ),
    ],
    related: ['en-c11-advanced-comparison', 'en-b22-advanced-collocations', 'en-comparatives'],
    sources: [S.intensifier, S.comparison],
  },

  // ---- unit 8: Reporting & Stance ---------------------------------------------------------------
  {
    id: 'en-c11-reporting-verbs-c1',
    title: 'افعال گزارشی دقیق: allege، concede، refute، urge، boast، vow',
    tagline: 'نقل‌قولِ دقیقِ موضع و الگوی دستوری هر فعل',
    level: LEVEL,
    summary:
      'در گزارش‌های تجاری، حقوقی و آکادمیک، به‌جای تکرار *say*، فعلی را انتخاب می‌کنیم که **نگرش و نیت گوینده** را نشان دهد: **allege** (ادعای اثبات‌نشده کردن)، **concede** (ناچار پذیرفتن)، **refute** (رد و ابطال کردن)، **urge** (اکیداً خواستن)، **boast** (لاف زدن)، **hint** (کنایه زدن) و **vow** (عهد کردن). هر فعل الگوی دستوری خاص خودش را دارد.',
    sections: [
      forms(
        'الگوی دستوری افعال گزارشی',
        'تطبیق هر فعل گزارشی با ساختار درستش',
        ['الگو', 'افعال', 'مثال'],
        [
          [
            'فعل + that-clause',
            'allege، concede، hint (at + اسم / that)، boast (that)',
            'The audit alleges that expenses were misclassified.',
          ],
          [
            'فعل + اسم / ادعا',
            'refute (+ a claim / allegation / report)',
            'The board swiftly refuted the allegation of price-fixing.',
          ],
          [
            'فعل + مفعول + to + فعل',
            'urge، press، advise، warn (not) to',
            'Exporters urged the ministry to streamline customs checks.',
          ],
          [
            'فعل + to + فعل ساده',
            'vow، pledge، threaten، decline',
            'The conglomerate vowed to cut supply-chain emissions by half.',
          ],
          [
            'فعل + (مفعول) + حرف اضافه + -ing',
            'boast about/of + -ing، hint at + -ing، accuse sb of + -ing',
            'The founder boasted of turning a profit in the first quarter.',
          ],
        ],
        [
          [
            'The finance director conceded that the forecast had been overly optimistic.',
            'مدیر مالی اذعان کرد که پیش‌بینی بیش‌ازحد خوش‌بینانه بوده است.',
          ],
          [
            'Officials hinted at relaxing visa rules for visiting executives.',
            'مقامات به تسهیل مقررات ویزا برای مدیران بازدیدکننده اشاره کردند.',
          ],
          [
            'Shareholders urged the board to appoint an independent auditor.',
            'سهام‌داران از هیئت‌مدیره اکیداً خواستند حسابرس مستقل منصوب کند.',
          ],
        ],
        'تفاوت deny و refute',
        '**deny** یعنی «انکار کردن» (فقط می‌گویی درست نیست)، ولی **refute** یعنی «با دلیل و مدرک **رد و باطل کردن**». همچنین بعد از **urge** همیشه **مفعول + to + فعل** می‌آید و بعد از **boast** یا **that** می‌آید یا **about / of + اسم / -ing**.',
      ),
      mistakes(
        '✗ They urged to sign the pact quickly.  ✓ They urged the partners to sign the pact quickly. (urge مفعول می‌خواهد)',
        '✗ She refuted to comment on the merger.  ✓ She declined / refused to comment on the merger. (refute با اسم/ادعا می‌آید)',
        '✗ The rivals alleged them of dumping goods.  ✓ The rivals accused them of dumping goods. / alleged that they were dumping goods.',
      ),
    ],
    related: ['en-c11-impersonal-stance', 'en-b12-reported-statements', 'en-b12-reported-commands'],
    sources: [S.indirectSpeech],
  },
  {
    id: 'en-c11-impersonal-stance',
    title: 'موضع‌گیری غیرشخصی و آکادمیک: It stands to reason، Suffice it to say',
    tagline: 'بیان دیدگاه تحلیلی بدون تکیه بر I think',
    level: LEVEL,
    summary:
      'در گزارش‌های بین‌المللی و نوشتار آکادمیک، موضع‌گیری معمولاً با ساختارهای **غیرشخصی** بیان می‌شود تا استدلال عینی‌تر و معتبرتر به نظر برسد: **It stands to reason that** (منطقی است که)، **There is little doubt that** (تردید اندکی است که)، **It remains to be seen whether** (هنوز باید دید آیا) و **Suffice it to say (that)** (همین بس که).',
    sections: [
      forms(
        'ساختارهای موضع‌گیری رسمی',
        'عبارت‌های کلیدی برای بیان قضاوت عینی',
        ['ساختار', 'معنی و کارکرد', 'مثال'],
        [
          [
            'It stands to reason that + جمله',
            'کاملاً منطقی است که …',
            'It stands to reason that supply bottlenecks will push prices up.',
          ],
          [
            'There is little / no doubt that + جمله',
            'تردید کمی / هیچ تردیدی نیست که …',
            'There is little doubt that cross-border trade has shifted.',
          ],
          [
            'It remains to be seen whether / how …',
            'هنوز باید دید آیا / چگونه …',
            'It remains to be seen whether the new treaty will attract investment.',
          ],
          [
            'Suffice it to say (that) + جمله',
            'همین بس که … (خلاصه کردنِ ماجرای طولانی)',
            'Suffice it to say, the joint venture fell short of every target.',
          ],
          [
            'It is worth noting / bearing in mind that',
            'شایان ذکر است / باید در نظر داشت که …',
            'It is worth bearing in mind that currency swings distorted the figures.',
          ],
        ],
        [
          [
            'It remains to be seen how emerging markets will absorb the tariff hike.',
            'هنوز باید دید بازارهای نوظهور چگونه افزایش تعرفه را جذب خواهند کرد.',
          ],
          [
            'There is little doubt that compliance costs hit smaller exporters hardest.',
            'تردید کمی وجود دارد که هزینه‌های انطباق بیشتر از همه به صادرکنندگان کوچک ضربه می‌زند.',
          ],
          [
            'Suffice it to say that the arbitration dragged on for three years.',
            'همین بس که داوری سه سال به درازا کشید.',
          ],
        ],
        'ساختار ثابت Suffice it to say',
        'در **Suffice it to say**، فعل **suffice** شکل التزامیِ ثابت است (هیچ‌وقت *suffices* یا *It suffices to say* نمی‌گوییم؛ خود عبارت با *Suffice it to say* شروع می‌شود). بعد از **It remains to be seen** هم تقریباً همیشه **whether** یا کلمه‌ی پرسشی (**how، what، if**) می‌آید، نه *that*.',
      ),
      mistakes(
        '✗ It remains to be seen that the merger will work.  ✓ It remains to be seen whether the merger will work.',
        '✗ Suffices it to say, talks broke down.  ✓ Suffice it to say, talks broke down.',
        '✗ It stands to a reason that costs will rise.  ✓ It stands to reason that costs will rise. (بدون a)',
      ),
    ],
    related: ['en-c11-reporting-verbs-c1', 'en-b22-hedging', 'en-b22-formal-register'],
    sources: [S.hedging, S.indirectSpeech],
  },
];
