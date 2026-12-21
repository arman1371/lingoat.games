import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic, Section } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-b2-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  inversion: wp('Subject%E2%80%93auxiliary_inversion', 'Subject–auxiliary inversion'),
  inversionGeneral: wp('Inversion_(linguistics)', 'Inversion (linguistics)'),
  doSupport: wp('Do-support', 'Do-support'),
  cleft: wp('Cleft_sentence', 'Cleft sentence'),
  topicalization: wp('Topicalization', 'Topicalization'),
  hedge: wp('Hedge_(linguistics)', 'Hedge (linguistics)'),
  epistemic: wp('Epistemic_modality', 'Epistemic modality'),
  discourse: wp('Discourse_marker', 'Discourse marker'),
  conjunctive: wp('Conjunctive_adverb', 'Conjunctive adverb'),
  nominalization: wp('Nominalization', 'Nominalization'),
  register: wp('Register_(sociolinguistics)', 'Register (sociolinguistics)'),
  relative: wp('Relative_clause', 'Relative clause'),
  content: wp('Content_clause', 'Content clause'),
  ellipsis: wp('Ellipsis_(linguistics)', 'Ellipsis (linguistics)'),
  proform: wp('Pro-form', 'Pro-form'),
  idiom: wp('Idiom', 'Idiom'),
  collocation: wp('Collocation', 'Collocation'),
  prefix: wp('Prefix', 'Prefix'),
  suffix: wp('Suffix', 'Suffix'),
  wordFormation: wp('Word_formation', 'Word formation'),
  derivation: wp('Derivation_(linguistics)', 'Derivation (linguistics)'),
  paronym: wp('Paronym', 'Paronym'),
  subjunctive: wp('English_subjunctive', 'English subjunctive'),
  conditional: wp('Conditional_sentence', 'Conditional sentence'),
  counterfactual: wp('Counterfactual_conditional', 'Counterfactual conditional'),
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
 * English B2.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENB22_TOPICS: GrammarTopic[] = [
  // ---- unit 1: Never have I … ------------------------------------------------------------------
  {
    id: 'en-b22-negative-inversion',
    title: 'وارونگی بعد از قید منفی: Never have I …',
    tagline: 'هرگز …، به‌ندرت …، تازه … که …',
    level: LEVEL,
    summary:
      'وقتی یک **قید منفی یا محدودکننده** اول جمله می‌آید، بخش بعدی **ترتیب سؤالی** می‌گیرد: **قید + فعل کمکی + فاعل + فعل اصلی**. اگر فعل کمکی نداریم، do / does / did اضافه می‌شود. این ساختار رسمی و تأکیدی است.',
    sections: [
      forms(
        'ساختارها',
        'وارونگی بعد از قید منفی',
        ['قید', 'ساختار', 'مثال'],
        [
          [
            'Never / Rarely / Seldom',
            'قید + فعل کمکی + فاعل + فعل',
            'Never have I seen such a crowd.',
          ],
          ['Little', 'Little + did + فاعل + فعل ساده', 'Little did she know the truth.'],
          [
            'Hardly / Scarcely … when',
            'had + فاعل + اسم مفعول … when',
            'Hardly had we arrived when it began to rain.',
          ],
          [
            'No sooner … than',
            'had + فاعل + اسم مفعول … than',
            'No sooner had she left than the phone rang.',
          ],
          ['Not once / Nowhere', 'قید + do/did یا فعل کمکی + فاعل', 'Not once did he apologise.'],
        ],
        [
          ['Rarely does a politician admit a mistake.', 'سیاستمدار به‌ندرت اشتباهش را می‌پذیرد.'],
          [
            'Seldom have we eaten out since the baby was born.',
            'از وقتی بچه به دنیا آمده، به‌ندرت بیرون غذا خورده‌ایم.',
          ],
          [
            'She has never been late, nor has she left early.',
            'او هرگز دیر نیامده، و هرگز هم زود نرفته است.',
          ],
        ],
        'وارونگی برای چیست؟',
        'جمله‌ی عادی **I have never seen** کاملاً درست است. وارونگی فقط وقتی است که می‌خواهی **تأکید رسمی یا ادبی** بدهی. بعد از **nor** و **neither** هم همین ترتیب سؤالی می‌آید.',
      ),
      mistakes(
        '✗ Never I have seen such a crowd.  ✓ Never have I seen such a crowd.',
        '✗ No sooner had he left when she arrived.  ✓ No sooner had he left than she arrived. (Hardly … when)',
        '✗ Rarely she complains.  ✓ Rarely does she complain.',
      ),
    ],
    related: ['en-b22-only-not-until', 'en-b22-so-such-inversion', 'en-b12-third-conditional'],
    sources: [S.inversion, S.doSupport],
  },
  {
    id: 'en-b22-only-not-until',
    title: 'Only after، Not until، Not only و Under no circumstances',
    tagline: 'فقط بعد از …، تا … نشده بود که …، نه‌تنها …',
    level: LEVEL,
    summary:
      'بعد از **Only + (after / when / then / by …)**، **Not until**، **Not only** و عبارت‌های منفی مثل **Under no circumstances**، **On no account**، **At no time**، بخش اصلی جمله وارونه می‌شود: **فعل کمکی + فاعل + فعل**.',
    sections: [
      forms(
        'ساختارها',
        'وارونگی بعد از Only و Not',
        ['شروع جمله', 'ساختار', 'مثال'],
        [
          [
            'Only after / when / then / by …',
            'Only … + فعل کمکی + فاعل',
            'Only after dinner did she mention it.',
          ],
          [
            'Not until + بند',
            'Not until … + فعل کمکی + فاعل',
            'Not until midnight did he realise.',
          ],
          [
            'Not only … but also',
            'Not only + فعل کمکی + فاعل … but …',
            'Not only did he arrive late, but he also forgot the files.',
          ],
          [
            'Under no circumstances / On no account / At no time',
            'عبارت + فعل کمکی + فاعل',
            'Under no circumstances should you open it.',
          ],
        ],
        [
          [
            'Only when the manager apologised did the staff return to work.',
            'فقط وقتی مدیر عذرخواهی کرد کارکنان سر کار برگشتند.',
          ],
          [
            'Not until I got home did I realise I had lost my keys.',
            'تا به خانه نرسیدم نفهمیدم کلیدهایم را گم کرده‌ام.',
          ],
          ['On no account must the door be left unlocked.', 'به‌هیچ‌وجه نباید در قفل‌نشده بماند.'],
        ],
        'وارونگی در بخش دوم',
        'در **Not until I got home did I realise …** بند بعد از Not until عادی است و **وارونگی در بخش اصلی** (did I realise) انجام می‌شود، نه در بند اول.',
      ),
      mistakes(
        '✗ Not until I got home I realised I had lost my keys.  ✓ Not until I got home did I realise …',
        '✗ Only after dinner she spoke.  ✓ Only after dinner did she speak.',
        '✗ Under no circumstances you should open it.  ✓ Under no circumstances should you open it.',
      ),
    ],
    related: ['en-b22-negative-inversion', 'en-b22-so-such-inversion'],
    sources: [S.inversion, S.inversionGeneral],
  },
  {
    id: 'en-b22-so-such-inversion',
    title: 'So … that و Such … that با وارونگی',
    tagline: 'آن‌قدر … که …',
    level: LEVEL,
    summary:
      'برای تأکید رسمی، **So + صفت یا قید** یا **Such** را اول جمله می‌آوریم و بعد از آن **فعل + فاعل**: **So tired was she that …**، **Such was the demand that …**. در حالت عادی: **so + صفت** و **such + a/an + صفت + اسم**.',
    sections: [
      forms(
        'عادی و وارونه',
        'So و Such در جمله‌ی عادی و وارونه',
        ['ساختار', 'حالت عادی', 'حالت تأکیدی'],
        [
          [
            'so + صفت',
            'The noise was so loud that nobody slept.',
            'So loud was the noise that nobody slept.',
          ],
          [
            'such + (a) + صفت + اسم',
            'It was such a shock that she fainted.',
            'Such was the shock that she fainted.',
          ],
          [
            'so + قید',
            'The company grew so fast that it needed a new office.',
            'So fast did the company grow that it needed a new office.',
          ],
        ],
        [
          [
            'So rapidly did prices rise that people stopped shopping.',
            'قیمت‌ها آن‌قدر سریع بالا رفت که مردم خرید را متوقف کردند.',
          ],
          [
            'Such was his talent that he was signed at sixteen.',
            'استعدادش آن‌قدر بود که در شانزده‌سالگی قرارداد بست.',
          ],
        ],
        'so یا such؟',
        'قبل از **صفت تنها** (بدون اسم) از **so** استفاده کن. در حالت عادی قبل از **a + صفت + اسم** می‌آید **such**. در شکل وارونه‌ی **Such was …** بعدش همیشه **be** می‌آید.',
      ),
      mistakes(
        '✗ So loud the noise was that …  ✓ So loud was the noise that …',
        '✗ It was so a loud noise.  ✓ It was such a loud noise. (so + صفت تنها)',
        '✗ Such loud was the noise.  ✓ So loud was the noise.',
      ),
    ],
    related: ['en-b22-negative-inversion', 'en-b21-cause-result'],
    sources: [S.inversion],
  },

  // ---- unit 2: What I need is … ------------------------------------------------------------------
  {
    id: 'en-b22-it-cleft',
    title: 'It-cleft: It was … that / who …',
    tagline: 'این … بود که …',
    level: LEVEL,
    summary:
      'برای برجسته کردن یک بخش جمله آن را بعد از **It is / It was** می‌گذاریم و بقیه را با **that** یا **who** (برای آدم) می‌آوریم: **It was Maria who found the error.** برای زمان و مکان هم **that** می‌آید.',
    sections: [
      forms(
        'چه چیزی را می‌شود برجسته کرد؟',
        'It-cleft',
        ['بخش برجسته', 'ساختار', 'مثال'],
        [
          ['فاعل', 'It was + آدم + who / that', 'It was Maria who found the error.'],
          ['مفعول', 'It was + چیز + that', 'It was the report that she lost.'],
          ['زمان یا مکان', 'It was + عبارت + that', 'It was in Berlin that we first met.'],
          [
            'تازه وقتی …',
            'It wasn’t until + زمان + that',
            'It wasn’t until Friday that she replied.',
          ],
        ],
        [
          ['It is the lack of sleep that makes me irritable.', 'کم‌خوابی است که مرا بدخلق می‌کند.'],
          [
            'It was only when she left that I understood how much she did.',
            'فقط وقتی رفت فهمیدم چقدر کار می‌کرد.',
          ],
        ],
        'It همیشه مفرد است',
        'حتی وقتی بخش برجسته جمع است، می‌گوییم **It was my brothers who …** (نه It were). فعل بعد از who با بخش برجسته مطابقت می‌کند: It was my brothers who **were** late.',
      ),
      mistakes(
        '✗ It was John what broke the vase.  ✓ It was John who broke the vase.',
        '✗ It were my brothers who called.  ✓ It was my brothers who called.',
        '✗ It was yesterday when I saw him. (رسمی)  ✓ It was yesterday that I saw him.',
      ),
    ],
    related: ['en-b22-wh-cleft', 'en-b22-fronting'],
    sources: [S.cleft],
  },
  {
    id: 'en-b22-wh-cleft',
    title: 'Wh-cleft: What I need is …',
    tagline: 'آنچه لازم دارم …، تنها چیزی که می‌خواهم …',
    level: LEVEL,
    summary:
      'جمله‌ی شکافته‌ی What: **What + فاعل + فعل + is / was + بخش برجسته**. شکل‌های مشابه: **All I want is …**، **The thing that worries me is …**، **The reason why I called is that …**.',
    sections: [
      forms(
        'ساختارها',
        'Wh-cleft',
        ['ساختار', 'مثال'],
        [
          ['What + بند + is / was + اسم', 'What I need is a long holiday.'],
          ['All (that) + بند + is / was', 'All I want is some peace and quiet.'],
          [
            'The thing / person / place + that + بند + is',
            'The thing that worries me is the cost.',
          ],
          ['The reason why + بند + is that …', 'The reason why I called is that I need help.'],
          ['What happened was (that) …', 'What happened was that the power went out.'],
        ],
        [
          [
            'What annoys me is the way he talks to waiters.',
            'چیزی که اذیتم می‌کند طرز حرف زدنش با پیشخدمت‌هاست.',
          ],
          ['All I did was ask a simple question.', 'فقط یک سؤال ساده پرسیدم.'],
          ['What she did next was call the police.', 'کاری که بعد کرد زنگ زدن به پلیس بود.'],
        ],
        'بعد از was چه می‌آید؟',
        'بعد از **All I did was** و **What she did was** هم فعل ساده می‌آید (was call) و هم **to + فعل** (was to call). برای اسم و جمله هم **is / was** کافی است.',
      ),
      mistakes(
        '✗ That I need is a holiday.  ✓ What I need is a holiday.',
        '✗ What I need it is a rest.  ✓ What I need is a rest.',
        '✗ The reason because I called is …  ✓ The reason why I called is …',
      ),
    ],
    related: ['en-b22-it-cleft', 'en-b22-fronting'],
    sources: [S.cleft],
  },
  {
    id: 'en-b22-fronting',
    title: 'جلو آوردن برای تأکید: Tired as she was …',
    tagline: 'هرچند …، هرچقدر …، واقعاً …',
    level: LEVEL,
    summary:
      '**صفت / قید + as + فاعل + فعل** یعنی «هرچند»: **Tired as she was, she kept working.** همین معنی را **Much as I like it** و **Try as he might** دارند. برای تأکید روی فعل **do / did + فعل ساده** و برای دعوت مؤدبانه **Do + فعل ساده** می‌گوییم.',
    sections: [
      forms(
        'الگوها',
        'جلو آوردن و do تأکیدی',
        ['الگو', 'مثال'],
        [
          ['صفت + as + فاعل + فعل', 'Tired as she was, she kept going.'],
          ['Much as + فاعل + فعل', 'Much as I’d like to help, I haven’t got the time.'],
          ['Try as + فاعل + might', 'Try as he might, he couldn’t open the jar.'],
          ['Strange as it may seem', 'Strange as it may seem, I enjoyed the exam.'],
          ['do / did + فعل ساده', 'I did tell you about the meeting!'],
          ['Do + فعل ساده (دعوت)', 'Do let me know if you need anything.'],
        ],
        [
          ['Exhausted as he was, he carried on working.', 'هرچند خسته بود، به کار ادامه داد.'],
          [
            'Believe it or not, she walked across the desert alone.',
            'باور کن یا نه، او تنها از بیابان گذشت.',
          ],
        ],
        'قبل از as',
        'قبل از **as** فقط **صفت، قید یا much** می‌آید، بدون حرف تعریف: Tired as she was (نه A tired as she was). **Though** هم گاهی همین جا می‌آید: Tired though she was.',
      ),
      mistakes(
        '✗ Tiring as she was, she kept going.  ✓ Tired as she was, she kept going. (او خسته بود)',
        '✗ Believe it and not.  ✓ Believe it or not.',
        '✗ I did told you.  ✓ I did tell you.',
      ),
    ],
    related: ['en-b22-it-cleft', 'en-b22-wh-cleft', 'en-b21-concession'],
    sources: [S.topicalization, S.cleft],
  },

  // ---- unit 3: Arguably … ------------------------------------------------------------------------
  {
    id: 'en-b22-hedging',
    title: 'احتیاط در بیان: seem، appear، tend to، arguably',
    tagline: 'به نظر می‌رسد …، معمولاً …، می‌توان گفت …',
    level: LEVEL,
    summary:
      'در گفت‌وگوی دانشگاهی و مقاله ادعای قطعی کمتر می‌آید. برای نرم کردن ادعا از **seem / appear (to)**، **tend to**، **be likely to**، **may / might / could**، فعل‌هایی مثل **suggest / indicate** و قیدهایی مثل **arguably، presumably، somewhat، partly، to some extent** استفاده می‌کنیم.',
    sections: [
      forms(
        'ابزارهای احتیاط',
        'ابزارهای احتیاط',
        ['ابزار', 'مثال'],
        [
          ['seem / appear + to', 'The results seem to suggest a link.'],
          ['It seems / appears that …', 'It seems that the economy is slowing down.'],
          ['There seems / appears to be …', 'There appears to be a link between sleep and memory.'],
          ['tend to / be likely to', 'Teenagers tend to spend more time online.'],
          ['may / might / could', 'This may point to a different explanation.'],
          ['suggest / indicate', 'Research suggests that diet plays a role.'],
          ['قیدها', 'Arguably, she is the best player of her generation.'],
        ],
        [
          ['The new method is somewhat easier to use.', 'روش جدید تا حدی استفاده‌اش آسان‌تر است.'],
          ['The strike was partly caused by low pay.', 'اعتصاب تا حدی به‌خاطر حقوق پایین بود.'],
          ['I agree with you to some extent.', 'تا حدی با تو موافقم.'],
        ],
        'مطابقت فعل',
        '**seem** و **appear** فعل حالتی‌اند و استمراری نمی‌شوند. فعل با فاعل مطابقت می‌کند: The results **seem** …، There **appears** to be **a** link.',
      ),
      mistakes(
        '✗ The results seems to show an improvement.  ✓ The results seem to show an improvement.',
        '✗ It is seeming that prices will fall.  ✓ It seems that prices will fall.',
        '✗ This proves that diet matters. (در بحث محتاطانه)  ✓ This suggests that diet may matter.',
      ),
    ],
    related: ['en-b22-discourse-markers', 'en-b21-past-deduction'],
    sources: [S.hedge, S.epistemic],
  },
  {
    id: 'en-b22-discourse-markers',
    title: 'نشانه‌های گفتمان: having said that، by contrast',
    tagline: 'با این حال …، در مقابل …، تا جایی که به من مربوط است …',
    level: LEVEL,
    summary:
      '**نشانه‌های گفتمان** بحث را سازمان می‌دهند: تضاد (**having said that، nevertheless، by contrast**)، نتیجه (**as a result، therefore**)، دیدگاه (**as far as I’m concerned، in my view**)، موضوع (**with regard to، as for**) و خلاصه (**in a nutshell، on balance**). اغلب اول جمله می‌آیند و بعدشان ویرگول.',
    sections: [
      forms(
        'چه کاری می‌کنند؟',
        'نشانه‌های گفتمان',
        ['کار', 'نشانه‌ها'],
        [
          ['تضاد', 'having said that, nevertheless, by contrast, on the other hand, conversely'],
          ['اعتراف', 'admittedly, granted, to be fair'],
          ['دیدگاه', 'in my view, as far as I’m concerned, to my mind'],
          ['موضوع', 'with regard to, regarding, as for'],
          ['خلاصه', 'in a nutshell, on balance, all things considered'],
          ['کلی‌گویی', 'by and large, broadly speaking, as a rule'],
        ],
        [
          [
            'I agree it is expensive. Having said that, it is worth it.',
            'قبول دارم گران است. با این حال ارزشش را دارد.',
          ],
          [
            'The first model failed. By contrast, the second sold millions.',
            'مدل اول شکست خورد. در مقابل، مدل دوم میلیون‌ها فروخت.',
          ],
          ['With regard to your question, the answer is yes.', 'درباره‌ی سؤالتان، جواب مثبت است.'],
        ],
        'ساختار عبارت',
        'عبارت‌ها ثابت‌اند: **as far as I’m concerned** (نه concerning)، **with regard to** (نه with regards of)، **on balance** (نه in balance)، **in spite of / despite** + اسم.',
      ),
      mistakes(
        '✗ Having said, the cost is high.  ✓ Having said that, the cost is high.',
        '✗ As far as I concerned, we should go.  ✓ As far as I’m concerned, we should go.',
        '✗ In balance, the plan is good.  ✓ On balance, the plan is good.',
      ),
    ],
    related: ['en-b22-hedging', 'en-b21-concession'],
    sources: [S.discourse, S.conjunctive],
  },

  // ---- unit 4: Formally speaking ----------------------------------------------------------------
  {
    id: 'en-b22-nominalisation',
    title: 'اسم‌سازی: decide → decision',
    tagline: 'فعل و صفت را اسم کن تا جمله رسمی‌تر شود',
    level: LEVEL,
    summary:
      'در گزارش و مقاله فعل یا صفت را به **اسم** تبدیل می‌کنیم تا جمله فشرده‌تر و رسمی‌تر شود: **The company expanded quickly → The rapid expansion of the company …**. پسوندهای رایج: **-tion، -ment، -ence، -ity، -ness، -th**.',
    sections: [
      forms(
        'تبدیل‌ها',
        'اسم‌سازی',
        ['فعل / صفت', 'اسم', 'مثال'],
        [
          ['decide', 'decision', 'The decision to expand led to new jobs.'],
          ['grow', 'growth', 'Economic growth has slowed.'],
          ['implement', 'implementation', 'The implementation took six months.'],
          ['fail', 'failure', 'The failure of the plan surprised no one.'],
          ['able', 'ability', 'Her ability to learn is impressive.'],
          ['rise (فعل)', 'a rise', 'There was a sharp rise in prices.'],
        ],
        [
          [
            'Prices rose sharply. → There was a sharp rise in prices.',
            'قیمت‌ها شدیداً بالا رفت. ← جهش شدیدی در قیمت‌ها رخ داد.',
          ],
          [
            'They announced that they would cut taxes. → Their announcement of tax cuts …',
            'اعلام کردند که مالیات‌ها را کم می‌کنند. ← اعلام کاهش مالیات‌ها آنان …',
          ],
        ],
        'چه چیزی تغییر می‌کند؟',
        'قید می‌شود **صفت** (rapidly → rapid expansion) و مفعول با **of** می‌آید (the destruction **of** the forest). زیاده‌روی نکن: چند اسم پشت سر هم متن را سنگین می‌کند.',
      ),
      mistakes(
        '✗ The decide of the government surprised us.  ✓ The decision of the government surprised us.',
        '✗ There was a rise sharp in prices.  ✓ There was a sharp rise in prices.',
        '✗ the growth of the economy slow  ✓ the slow growth of the economy',
      ),
    ],
    related: ['en-b22-formal-register', 'en-b22-word-families'],
    sources: [S.nominalization],
  },
  {
    id: 'en-b22-formal-register',
    title: 'لحن رسمی و عبارت‌های نامه‌نگاری',
    tagline: 'Please find attached، I would be grateful if …',
    level: LEVEL,
    summary:
      'در نوشتار رسمی از **واژه‌های رسمی‌تر** (commence، inform، obtain)، فعل‌های کامل به‌جای عبارتی و **بدون اختصار** استفاده می‌کنیم. برای ایمیل و نامه عبارت‌های ثابتی داریم: **I am writing to enquire …**، **Please find attached …**، **I would be grateful if you could …**، **Further to …**.',
    sections: [
      forms(
        'غیررسمی → رسمی',
        'واژه‌های رسمی',
        ['غیررسمی', 'رسمی', 'مثال'],
        [
          ['start', 'commence', 'The meeting will commence at nine.'],
          ['ask about', 'enquire about', 'I am writing to enquire about the vacancy.'],
          ['get', 'obtain / receive', 'You can obtain a permit online.'],
          ['tell', 'inform', 'We regret to inform you …'],
          ['need', 'require', 'This job requires experience.'],
          ['help', 'assist', 'Please let us assist you.'],
        ],
        [
          [
            'I would be grateful if you could confirm receipt.',
            'ممنون می‌شوم دریافت را تأیید کنید.',
          ],
          [
            'Further to our telephone conversation, I am writing to confirm the date.',
            'در ادامه‌ی مکالمه‌ی تلفنی‌مان، برای تأیید تاریخ می‌نویسم.',
          ],
        ],
        'در نامه‌ی رسمی',
        'اختصار (I’ve، don’t) نمی‌آوریم: **I have، do not**. جمله‌های مؤدبانه با **would / could** ساخته می‌شوند: **I would be grateful if you could …** (نه can).',
      ),
      section(
        'letters',
        'آغاز و پایان نامه',
        table(
          'سلام و خداحافظی',
          ['شروع', 'پایان'],
          [
            ['Dear Sir or Madam', 'Yours faithfully'],
            ['Dear Mr Jones / Ms Patel', 'Yours sincerely'],
          ],
        ),
        tip(
          'نام را می‌دانی؟',
          'اگر نام شخص را می‌دانی از **Yours sincerely** استفاده کن، اگر نمی‌دانی (**Dear Sir or Madam**) از **Yours faithfully**.',
        ),
      ),
      mistakes(
        '✗ Dear Sir or Madam … Yours sincerely  ✓ Dear Sir or Madam … Yours faithfully',
        '✗ I would be grateful if you can reply.  ✓ I would be grateful if you could reply.',
        '✗ I am writing to ask for info.  ✓ I am writing to enquire about …',
      ),
    ],
    related: ['en-b22-nominalisation', 'en-b22-discourse-markers'],
    sources: [S.register],
  },

  // ---- unit 5: The one who … ---------------------------------------------------------------------
  {
    id: 'en-b22-relative-advanced',
    title: 'جمله‌واره‌ی وصفی پیشرفته: to whom، some of which، whose',
    tagline: 'حرف اضافه + whom / which، مقدار + of whom / which، whose',
    level: LEVEL,
    summary:
      'در نوشتار رسمی حرف اضافه جلوی **whom** (آدم) یا **which** (چیز) می‌آید: **the man to whom I spoke، the house in which we live**. بعد از حرف اضافه **that** نمی‌آید. **some / many / most / both of whom / which** مقدار را اضافه می‌کند و **which** بعد از ویرگول می‌تواند به کل جمله‌ی قبل اشاره کند.',
    sections: [
      forms(
        'الگوها',
        'جمله‌واره‌ی وصفی پیشرفته',
        ['الگو', 'مثال'],
        [
          ['حرف اضافه + whom / which', 'The colleague to whom I wrote has not replied.'],
          ['some / many / most / both of whom', 'She has two brothers, both of whom are doctors.'],
          ['some / most / all of which', 'He wrote ten books, most of which became bestsellers.'],
          ['whose + اسم', 'The author whose novel won the prize is only twenty.'],
          ['، which (کل جمله)', 'He passed the exam, which surprised everyone.'],
        ],
        [
          [
            'The village in which I grew up has changed completely.',
            'روستایی که در آن بزرگ شدم کاملاً تغییر کرده است.',
          ],
          [
            'Many of the guests, who had travelled from abroad, were exhausted.',
            'بسیاری از مهمانان، که از خارج سفر کرده بودند، خسته بودند.',
          ],
        ],
        'حرف اضافه آخر جمله',
        'در گفتار حرف اضافه آخر جمله می‌رود و **who / that** کافی است: **the man (who) I spoke to**. شکل **to whom** رسمی‌تر است و فقط با whom یا which می‌آید.',
      ),
      mistakes(
        '✗ the man to who I spoke  ✓ the man to whom I spoke',
        '✗ the house in that we live  ✓ the house in which we live',
        '✗ The author whom book won …  ✓ The author whose book won …',
      ),
    ],
    related: ['en-b12-relative-defining', 'en-b12-relative-nondefining', 'en-b21-reduced-relative'],
    sources: [S.relative],
  },
  {
    id: 'en-b22-noun-clauses',
    title: 'جمله‌واره‌ی اسمی: what، whether، that، whatever',
    tagline: 'اینکه …، آنچه …، آیا …، هرچه …',
    level: LEVEL,
    summary:
      'جمله‌واره‌ی اسمی خودش **نقش اسم** دارد (فاعل یا مفعول). با **that** (اینکه)، **what** (آنچه)، **whether / if** (آیا)، **how / where / why**، و **whatever / whoever** شروع می‌شود. ترتیب بعد از کلمه‌ی پرسشی **عادی** است، نه سؤالی.',
    sections: [
      forms(
        'آغازگرها',
        'جمله‌واره‌ی اسمی',
        ['آغازگر', 'مثال'],
        [
          ['that', 'That she was late didn’t bother us.'],
          ['what', 'What she said surprised everyone.'],
          ['whether / if', 'I don’t know whether he will come.'],
          ['how / where / why', 'I can’t remember where I left my keys.'],
          ['whatever / whoever', 'Whatever you decide is fine with me.'],
          ['the fact that', 'The fact that he lied upset her deeply.'],
        ],
        [
          ['The question is how we can afford it.', 'مسئله این است که چطور از پسش برآییم.'],
          [
            'The decision depends on whether we can raise the money.',
            'تصمیم بستگی به این دارد که بتوانیم پول جمع کنیم یا نه.',
          ],
        ],
        'whether یا if؟',
        'بعد از **حرف اضافه** (depends on …)، بعد از **to** و در ابتدای جمله فقط **whether** می‌آید. بعد از **whether** معمولاً **or not** هم می‌شود: whether or not.',
      ),
      mistakes(
        '✗ I’m not sure that to do next.  ✓ I’m not sure what to do next.',
        '✗ It depends on if we can pay.  ✓ It depends on whether we can pay.',
        '✗ Where did he go is unknown.  ✓ Where he went is unknown.',
      ),
    ],
    related: ['en-b22-relative-advanced', 'en-b12-reported-questions'],
    sources: [S.content],
  },
  {
    id: 'en-b22-ellipsis-substitution',
    title: 'حذف و جایگزینی: one/ones، so/not، do so',
    tagline: 'تکرار نکن',
    level: LEVEL,
    summary:
      'برای پرهیز از تکرار از **جایگزین** و **حذف** استفاده می‌کنیم: **one / ones** جای اسم قابل‌شمارش، **so / not** جای جمله‌واره بعد از think / hope / believe، **do (so)** جای فعل، و **to** به‌تنهایی جای مصدر.',
    sections: [
      forms(
        'جایگزین‌ها',
        'حذف و جایگزینی',
        ['ابزار', 'مثال'],
        [
          ['one / ones', 'I need a new phone. This one is too slow.'],
          ['so (مثبت)', 'Will it be sunny? — I hope so.'],
          ['not (منفی)', 'Will it rain? — I hope not.'],
          ['do / did / does', 'Tom said he would help, and he did.'],
          ['to (حذف مصدر)', 'You can come if you want to.'],
          ['if so / if not', 'Is the exam hard? If so, I’ll study more.'],
        ],
        [
          [
            'Which shoes do you prefer, the red ones or the black ones?',
            'کدام کفش‌ها را ترجیح می‌دهی، قرمزها یا مشکی‌ها؟',
          ],
          [
            'She wanted to leave, but her boss told her not to.',
            'می‌خواست برود، ولی رئیسش گفت نرود.',
          ],
        ],
        'one و ones',
        '**one** جای اسم مفرد و **ones** جای اسم جمع می‌نشیند و معمولاً **صفت** یا **the / this / which** قبلش می‌آید. بعد از **my / your** تنها نمی‌آید (✗ my one) ولی با صفت می‌آید: my old one. برای اسم ناشمارا (water) از one استفاده نمی‌کنیم.',
      ),
      mistakes(
        '✗ I hope it. / I hope no.  ✓ I hope so. / I hope not.',
        '✗ the red one (برای کفش‌های جمع)  ✓ the red ones',
        '✗ You can come if you want it.  ✓ You can come if you want to.',
      ),
    ],
    related: ['en-b22-relative-advanced', 'en-b22-noun-clauses'],
    sources: [S.ellipsis, S.proform],
  },

  // ---- unit 6: Break the ice ---------------------------------------------------------------------
  {
    id: 'en-b22-idioms',
    title: 'اصطلاح‌ها و عبارت‌های ثابت',
    tagline: 'معنی کل از معنی تک‌تک کلمه‌ها نمی‌آید',
    level: LEVEL,
    summary:
      '**اصطلاح** گروهی از کلمه‌هاست که معنی‌اش از معنی تک‌تک کلمه‌ها به دست نمی‌آید (**the tip of the iceberg**). بیشتر اصطلاح‌ها **ثابت‌اند**: کلمه‌ای را عوض نکن. معمولاً فقط زمان فعل و ضمیر فاعل تغییر می‌کند.',
    sections: [
      forms(
        'دسته‌بندی',
        'اصطلاح‌های رایج',
        ['حوزه', 'اصطلاح', 'معنی'],
        [
          ['کار', 'touch base', 'تماس گرفتن و هماهنگ کردن'],
          ['کار', 'back to the drawing board', 'دوباره از اول شروع کردن'],
          ['کار', 'in the red', 'در زیان'],
          ['احساس', 'over the moon', 'بی‌نهایت خوشحال'],
          ['احساس', 'under the weather', 'کسل'],
          ['زندگی', 'a blessing in disguise', 'نعمت پنهان'],
        ],
        [
          ['These complaints are just the tip of the iceberg.', 'این شکایت‌ها فقط نوک کوه یخ است.'],
          ['We need to think outside the box.', 'باید خارج از چارچوب فکر کنیم.'],
          [
            'Don’t make a fuss; it’s only a storm in a teacup.',
            'جنجال نکن؛ فقط بحثی بی‌اهمیت است.',
          ],
        ],
        'ثابت بمان',
        'اصطلاح را **کامل با یک جمله** یاد بگیر. نمی‌توان گفت the top of the iceberg یا back to the drawing table. اصطلاح‌ها گاهی غیررسمی‌اند؛ در نوشتار بسیار رسمی کم از آن‌ها استفاده کن.',
      ),
      mistakes(
        '✗ the top of the iceberg  ✓ the tip of the iceberg',
        '✗ back to the drawing table  ✓ back to the drawing board',
        '✗ a drop of the ocean  ✓ a drop in the ocean',
      ),
    ],
    related: ['en-b22-advanced-collocations', 'en-b21-phrasal-verbs'],
    sources: [S.idiom],
  },
  {
    id: 'en-b22-advanced-collocations',
    title: 'هم‌نشینی‌های پیشرفته: قید + صفت و فعل + اسم',
    tagline: 'bitterly disappointed، reach a consensus',
    level: LEVEL,
    summary:
      'قیدها فقط با **صفت‌های مشخص** هم‌نشین می‌شوند: **bitterly disappointed، deeply concerned، fiercely competitive، absolutely delighted**. فعل‌ها هم با **اسم‌های مشخص** می‌آیند: **reach a consensus، draw a conclusion، pose a threat، bring about change، meet a deadline**.',
    sections: [
      forms(
        'نمونه‌ها',
        'هم‌نشینی‌های پیشرفته',
        ['نوع', 'هم‌نشینی', 'مثال'],
        [
          ['قید + صفت', 'bitterly disappointed', 'She was bitterly disappointed by the result.'],
          ['قید + صفت', 'fiercely competitive', 'The market is fiercely competitive.'],
          ['قید + صفت', 'absolutely delighted', 'We are absolutely delighted with the news.'],
          ['فعل + اسم', 'reach a consensus', 'The two sides finally reached a consensus.'],
          ['فعل + اسم', 'draw a conclusion', 'Experts drew a clear conclusion from the data.'],
          ['فعل + اسم', 'pose a threat', 'Rising seas pose a threat to coastal towns.'],
        ],
        [
          [
            'The new law will bring about major changes in the industry.',
            'قانون جدید تغییرات بزرگی در صنعت ایجاد می‌کند.',
          ],
          [
            'We must meet the deadline, or the contract will be cancelled.',
            'باید به مهلت برسیم وگرنه قرارداد لغو می‌شود.',
          ],
        ],
        'قیدهای قوی',
        'برای صفت‌های **افراطی** (delighted، exhausted، terrible) قیدهای **absolutely، utterly، completely** می‌آیند و **very** نمی‌آید: absolutely delighted (نه very delighted).',
      ),
      mistakes(
        '✗ strongly disappointed  ✓ bitterly / deeply disappointed',
        '✗ make a conclusion  ✓ draw / reach a conclusion',
        '✗ do a threat  ✓ pose a threat',
      ),
    ],
    related: ['en-b21-collocations', 'en-b22-idioms'],
    sources: [S.collocation],
  },

  // ---- unit 7: Word by word ----------------------------------------------------------------------
  {
    id: 'en-b22-prefixes-suffixes',
    title: 'پیشوند و پسوند',
    tagline: 'un-، il-، mis-، over-، -en، -ise',
    level: LEVEL,
    summary:
      '**پیشوندهای منفی**: un- (unfair)، in- که قبل از l، m، r می‌شود il-، im-، ir- (illegal، impossible، irregular)، dis- (disagree)، mis- (misunderstand). **پیشوندهای دیگر**: over-، under-، re-، out-. **پسوندهای فعل‌ساز**: -en، -ise / -ize، -ify.',
    sections: [
      forms(
        'پیشوندها',
        'پیشوندهای رایج',
        ['پیشوند', 'معنی', 'مثال'],
        [
          ['un-', 'نه', 'unfair, unlikely'],
          ['in- / im- / il- / ir-', 'نه', 'inaccurate, impossible, illegal, irregular'],
          ['dis- / mis-', 'مخالف، اشتباه', 'disagree, misinterpret'],
          ['over- / under-', 'بیش‌ازحد، کمتر از حد', 'overestimate, undermine'],
          ['re-', 'دوباره', 'reinforce, rebuild'],
          ['out-', 'بیشتر بودن از', 'outnumber, outgrow'],
        ],
        [
          ['It is illegal to park here.', 'پارک کردن اینجا غیرقانونی است.'],
          ['He misinterpreted my message.', 'او پیام مرا اشتباه تفسیر کرد.'],
          ['We must widen the road for bikes.', 'باید جاده را برای دوچرخه عریض‌تر کنیم.'],
        ],
        'شکل پیشوند in-',
        'پیشوند منفی **in-** به حرف بعد از خودش وابسته است: قبل از **l** → il- (illegal)، قبل از **m / p** → im- (immature، impossible)، قبل از **r** → ir- (irregular).',
      ),
      section(
        'suffixes',
        'پسوندهای فعل‌ساز',
        table(
          'پسوندهای فعل‌ساز',
          ['پسوند', 'مثال', 'معنی'],
          [
            ['-en', 'widen, strengthen', 'پهن‌تر، قوی‌تر کردن'],
            ['-ise / -ize', 'standardise, maximise', 'ساختن یا کردن'],
            ['-ify', 'simplify, clarify', 'ساده یا روشن کردن'],
          ],
        ),
      ),
      mistakes(
        '✗ unlegal / inlegal  ✓ illegal',
        '✗ inresponsible  ✓ irresponsible',
        '✗ disinterpret  ✓ misinterpret',
      ),
    ],
    related: ['en-b22-word-families', 'en-b22-confusable-words'],
    sources: [S.prefix, S.suffix, S.wordFormation],
  },
  {
    id: 'en-b22-word-families',
    title: 'خانواده‌ی واژه: اسم، فعل، صفت، قید',
    tagline: 'decide، decision، decisive، decisively',
    level: LEVEL,
    summary:
      'از یک ریشه چند واژه با **نقش‌های مختلف** ساخته می‌شود: **decide** (فعل)، **decision** (اسم)، **decisive** (صفت)، **decisively** (قید). نقش جای خالی را از **کلمه‌های اطرافش** تشخیص بده: بعد از the اسم، قبل از اسم صفت، بعد از to فعل، کنار فعل قید.',
    sections: [
      forms(
        'خانواده‌ها',
        'خانواده‌ی واژه',
        ['اسم', 'فعل', 'صفت', 'قید'],
        [
          ['decision', 'decide', 'decisive', 'decisively'],
          ['success', 'succeed', 'successful', 'successfully'],
          ['emphasis', 'emphasise', 'emphatic', 'emphatically'],
          ['construction', 'construct', 'constructive', 'constructively'],
          ['honesty', '—', 'honest', 'honestly'],
          ['importance', '—', 'important', 'importantly'],
        ],
        [
          ['She is a very decisive person.', 'او آدم بسیار قاطعی است.'],
          ['He answered the question honestly.', 'او صادقانه جواب داد.'],
          ['The construction of the bridge took three years.', 'ساخت پل سه سال طول کشید.'],
        ],
        'تکیه‌ی واژه',
        'در بعضی خانواده‌ها تکیه جابه‌جا می‌شود: **PHOtograph، phoTOgrapher، photoGRAPHic**. هنگام یاد گرفتن واژه‌ی جدید، تکیه‌اش را هم یاد بگیر.',
      ),
      mistakes(
        '✗ a decisive of the committee  ✓ a decision of the committee',
        '✗ He answered honest.  ✓ He answered honestly.',
        '✗ The succeed of the plan  ✓ The success of the plan',
      ),
    ],
    related: ['en-b22-prefixes-suffixes', 'en-b22-nominalisation'],
    sources: [S.derivation, S.wordFormation],
  },
  {
    id: 'en-b22-confusable-words',
    title: 'واژه‌های گیج‌کننده: affect/effect و …',
    tagline: 'شبیه هم‌اند، ولی یکی نیستند',
    level: LEVEL,
    summary:
      '**affect** فعل است (تأثیر گذاشتن) و **effect** اسم (اثر). **economic** یعنی مربوط به اقتصاد و **economical** یعنی صرفه‌جو. **historic** یعنی تاریخ‌ساز و **historical** یعنی مربوط به گذشته. **principal** مدیر یا اصلی است و **principle** اصل. **lose** گم کردن است و **loose** شل.',
    sections: [
      forms(
        'جفت‌واژه‌ها',
        'واژه‌های گیج‌کننده',
        ['واژه', 'معنی', 'مثال'],
        [
          [
            'affect / effect',
            'تأثیر گذاشتن / اثر',
            'The law will affect many firms. The effects were obvious.',
          ],
          ['economic / economical', 'اقتصادی / صرفه‌جو', 'economic growth; an economical car'],
          ['historic / historical', 'تاریخ‌ساز / تاریخی', 'a historic victory; a historical novel'],
          [
            'principal / principle',
            'مدیر، اصلی / اصل',
            'the school principal; a matter of principle',
          ],
          ['lose / loose', 'گم کردن / شل', 'Don’t lose your keys. The screw is loose.'],
          ['sensible / sensitive', 'معقول / حساس', 'a sensible choice; sensitive skin'],
        ],
        [
          ['This small car is very economical.', 'این ماشین کوچک بسیار مقرون‌به‌صرفه است.'],
          [
            'The principal gave a speech to the students.',
            'مدیر مدرسه برای دانش‌آموزان سخنرانی کرد.',
          ],
        ],
        'راه ساده‌ی به‌خاطر سپردن',
        '**A**ffect = **A**ction (فعل)، **E**ffect = **E**nd result (اسم). اگر بعد از a / the / an صفت یا اسم می‌آید معمولاً **effect** است.',
      ),
      mistakes(
        '✗ The new law will effect everyone.  ✓ The new law will affect everyone.',
        '✗ the school principle  ✓ the school principal',
        '✗ Don’t loose your keys.  ✓ Don’t lose your keys.',
      ),
    ],
    related: ['en-b22-prefixes-suffixes', 'en-b22-word-families'],
    sources: [S.paronym],
  },

  // ---- unit 8: It is essential that … -----------------------------------------------------------
  {
    id: 'en-b22-mandative-subjunctive',
    title: 'ساختار رسمی: suggest that he be …',
    tagline: 'پیشنهاد می‌کنم او … باشد / برود',
    level: LEVEL,
    summary:
      'بعد از فعل‌هایی مثل **suggest، recommend، insist، demand، propose، request، ask** و عبارت‌هایی مثل **It is essential / vital / important that**، **شکل ساده‌ی فعل** (بدون s، بدون زمان) می‌آید: **I suggest that she take a break.** منفی: **that he not …**. در انگلیسی بریتانیایی **should + فعل ساده** هم می‌آید.',
    sections: [
      forms(
        'الگوها',
        'ساختار رسمی بعد از that',
        ['آغازگر', 'مثال'],
        [
          ['suggest / recommend / propose', 'I suggest that she take a break.'],
          ['insist / demand', 'The board demanded that the report be revised.'],
          ['request / ask / require', 'They requested that he attend the hearing.'],
          ['It is essential / vital / important that', 'It is essential that everyone be present.'],
          ['منفی', 'We recommend that she not travel alone.'],
          ['با should (بریتانیایی)', 'I suggest that she should take a break.'],
        ],
        [
          [
            'The committee insisted that the report be submitted by Friday.',
            'کمیته اصرار کرد که گزارش تا جمعه تحویل داده شود.',
          ],
          [
            'It was vital that the patient be treated immediately.',
            'ضروری بود که بیمار فوراً درمان شود.',
          ],
        ],
        'فاعل سوم‌شخص',
        'برخلاف حال ساده، بعد از **suggest that he** نمی‌نویسیم sees: می‌نویسیم **see**. فعل **be** هم همیشه **be** می‌ماند (نه is، was).',
      ),
      mistakes(
        '✗ I suggest that he will see a doctor.  ✓ I suggest that he see a doctor.',
        '✗ They insisted that she to leave.  ✓ They insisted that she leave.',
        '✗ It is essential that the form is signed.  ✓ It is essential that the form be signed.',
      ),
    ],
    related: ['en-b22-formal-conditionals', 'en-b21-would-rather'],
    sources: [S.subjunctive],
  },
  {
    id: 'en-b22-formal-conditionals',
    title: 'شرط رسمی: Were … to، Should you، Had I known',
    tagline: 'بدون if، با وارونگی',
    level: LEVEL,
    summary:
      'در متن رسمی **if** را برمی‌داریم و فعل کمکی را جلوی فاعل می‌آوریم: **Should you need help** (آینده)، **Were it not for …** (حال)، **Had I known** (گذشته). **If … were to** درباره‌ی آینده‌ی خیالی است. **provided that، as long as، unless، but for** هم شرط می‌سازند.',
    sections: [
      forms(
        'شکل‌ها',
        'شرط رسمی',
        ['با if', 'بدون if (رسمی)'],
        [
          ['If you need help, call me.', 'Should you need help, call me.'],
          ['If I had known, I would have left.', 'Had I known, I would have left.'],
          [
            'If it weren’t for her help, we would struggle.',
            'Were it not for her help, we would struggle.',
          ],
          ['If the firm went bankrupt, …', 'Were the firm to go bankrupt, …'],
          ['If the rain hadn’t come, …', 'But for the rain, the match would have gone ahead.'],
        ],
        [
          [
            'Should you need further information, please contact me.',
            'اگر به اطلاعات بیشتری نیاز داشتید، لطفاً با من تماس بگیرید.',
          ],
          [
            'You may use the car provided that you drive carefully.',
            'می‌توانی از ماشین استفاده کنی، به شرط اینکه با احتیاط برانی.',
          ],
        ],
        'کدام شکل برای کدام زمان؟',
        '**Should** برای شرط درباره‌ی آینده (یا احتمال کم)، **Were … to** برای فرض خیالی آینده، **Had + اسم مفعول** برای گذشته. منفی: **Had I not known**، **Were it not for**.',
      ),
      mistakes(
        '✗ If the company would go bankrupt …  ✓ If the company were to go bankrupt …',
        '✗ Had I know about it …  ✓ Had I known about it …',
        '✗ Should you needing help …  ✓ Should you need help …',
      ),
    ],
    related: [
      'en-b21-mixed-conditionals',
      'en-b12-third-conditional',
      'en-b22-mandative-subjunctive',
    ],
    sources: [S.conditional, S.counterfactual],
  },
  {
    id: 'en-b22-as-if',
    title: 'as if و as though',
    tagline: 'انگار که …، به‌طوری که انگار …',
    level: LEVEL,
    summary:
      '**as if / as though** دو حالت دارند: **خیالی یا ناراست** با گذشته (**He talks as if he were the boss**) و با **had + اسم مفعول** برای گذشته (**as though she had seen a ghost**)؛ و **واقعی‌شدنی** با حال (**It looks as if it is going to rain**). **as if to + فعل ساده** هم می‌آید. بعد از **Suppose / Imagine** هم برای فرض خیالی گذشته می‌آید.',
    sections: [
      forms(
        'حالت‌ها',
        'as if و as though',
        ['حالت', 'ساختار', 'مثال'],
        [
          ['خیالی (حال)', 'as if + were / گذشته', 'He talks as if he were the boss.'],
          [
            'خیالی (گذشته)',
            'as if + had + اسم مفعول',
            'She looked as though she had seen a ghost.',
          ],
          ['واقعی‌شدنی', 'It looks as if + حال', 'It looks as if it is going to rain.'],
          ['هدف حرکت', 'as if to + فعل', 'He opened his mouth as if to speak.'],
          [
            'فرض',
            'Suppose + گذشته / had + اسم مفعول',
            'Suppose you had won the lottery, what would you have done?',
          ],
        ],
        [
          [
            'It was as though she had never met him before.',
            'طوری بود که انگار هرگز او را ندیده بود.',
          ],
          [
            'He behaves as if nothing had happened.',
            'طوری رفتار می‌کند که انگار هیچ اتفاقی نیفتاده.',
          ],
        ],
        'were یا was؟',
        'در متن رسمی بعد از **as if** برای همه‌ی فاعل‌ها **were** می‌آید (as if he **were**). در گفتار روزمره **was** هم شنیده می‌شود، ولی در امتحان و نوشتار رسمی were را بنویس.',
      ),
      mistakes(
        '✗ He talks as if he is the boss. (در حالی که رئیس نیست)  ✓ He talks as if he were the boss.',
        '✗ She looked as though she has seen a ghost.  ✓ She looked as though she had seen a ghost.',
        '✗ It looks like though it will rain.  ✓ It looks as though it will rain.',
      ),
    ],
    related: ['en-b21-wish-if-only', 'en-b22-formal-conditionals'],
    sources: [S.subjunctive, S.counterfactual],
  },
];
