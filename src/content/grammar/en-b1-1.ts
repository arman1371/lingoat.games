import { examples, mistake, p, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-b1-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  perfect: wp('Present_perfect', 'Present perfect'),
  continuous: wp('Continuous_and_progressive_aspects', 'Continuous and progressive aspects'),
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  pastPerfect: wp('Past_perfect', 'Past perfect'),
  conjunction: wp('Conjunction_(grammar)', 'Conjunction (grammar)'),
  passive: wp('Passive_voice', 'Passive voice'),
  quantifier: wp('Quantifier_(linguistics)', 'Quantifier (linguistics)'),
  articles: wp('English_articles', 'English articles'),
  conditional: wp('Conditional_sentence', 'Conditional sentence'),
  subjunctive: wp('English_subjunctive', 'English subjunctive'),
};

/**
 * English B1.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENB11_TOPICS: GrammarTopic[] = [
  {
    id: 'en-b11-pp-vs-past',
    title: 'گذشته‌ی ساده یا حال کامل؟',
    tagline: 'زمانِ کار مشخص است یا نه؟',
    level: LEVEL,
    summary:
      'اگر **زمان مشخصِ تمام‌شده** را می‌گویی (yesterday، last year، in 2019، two days ago) از **گذشته‌ی ساده** استفاده کن. اگر زمان مهم نیست و **تجربه یا نتیجه تا همین حالا** مهم است (ever، never، so far، just، today) از **حال کامل** (have / has + اسم مفعول) استفاده کن.',
    sections: [
      section(
        'compare',
        'مقایسه‌ی دو زمان',
        table(
          'کدام زمان، با چه نشانه‌ای؟',
          ['زمان', 'نشانه‌ها', 'مثال'],
          [
            [
              'گذشته‌ی ساده',
              'yesterday، last week، in 2019، ago، When did …?',
              'I saw him yesterday.',
            ],
            ['حال کامل', 'ever، never، so far، already، just، today', 'I have seen him today.'],
          ],
        ),
        examples(
          ['I moved to Tehran in 2015.', 'سال ۲۰۱۵ به تهران نقل‌مکان کردم.'],
          ['Have you ever moved abroad?', 'تا حالا به خارج از کشور نقل‌مکان کرده‌ای؟'],
          ['When did you graduate?', 'کی فارغ‌التحصیل شدی؟'],
        ),
        tip(
          'قاعده‌ی ساده',
          'با **When …؟** و هر زمان مشخص گذشته، گذشته‌ی ساده می‌گوییم. حال کامل را با زمان مشخص گذشته نمی‌گوییم: ✗ I have seen him yesterday.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I have seen him last week.  ✓ I saw him last week.',
          '✗ When have you moved?  ✓ When did you move?',
          '✗ I have saw it.  ✓ I have seen it. (اسم مفعول: seen)',
        ),
      ),
    ],
    related: ['en-b11-for-since', 'en-b11-pp-continuous'],
    sources: [S.perfect],
  },
  {
    id: 'en-b11-for-since',
    title: 'for، since، already، yet، just',
    tagline: 'از کی؟ چه مدت؟ تا حالا؟',
    level: LEVEL,
    summary:
      'با حال کامل، **for** مدت زمان را می‌گوید (for two years) و **since** نقطه‌ی شروع را (since 2020). **just** یعنی «همین الان»، **already** یعنی «قبلاً» (در جمله‌ی مثبت) و **yet** یعنی «هنوز» (در منفی و سؤال، آخر جمله).',
    sections: [
      section(
        'forms',
        'کلمه‌ها و جایشان',
        table(
          'نشانه‌های حال کامل.',
          ['کلمه', 'معنی', 'مثال'],
          [
            ['for + مدت', 'برای مدتی', 'I have lived here for ten years.'],
            ['since + شروع', 'از زمانی', 'We have known her since 2012.'],
            ['just', 'همین الان', 'She has just left.'],
            ['already', 'قبلاً / زودتر از انتظار', 'He has already eaten.'],
            ['yet', 'هنوز (منفی / سؤال)', 'Have you finished yet? I haven’t finished yet.'],
          ],
        ),
        examples(
          ['They have been friends for five years.', 'آن‌ها پنج سال است که دوست هستند.'],
          ['She has worked here since January.', 'او از ژانویه اینجا کار می‌کند.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I have lived here since ten years.  ✓ I have lived here for ten years.',
          '✗ I haven’t seen it already.  ✓ I haven’t seen it yet.',
          '✗ I live here for ten years.  ✓ I have lived here for ten years.',
        ),
      ),
    ],
    related: ['en-b11-pp-vs-past', 'en-b11-pp-continuous'],
    sources: [S.perfect],
  },
  {
    id: 'en-b11-pp-continuous',
    title: 'حال کامل استمراری',
    tagline: 'چه مدت است که این کار را می‌کنی؟',
    level: LEVEL,
    summary:
      'ساختار **have / has been + فعل-ing** کاری را می‌گوید که از گذشته شروع شده و تا حالا **ادامه دارد** (یا تازه تمام شده و اثرش پیداست). با **How long …؟**، **for** و **since** می‌آید. وقتی **تعداد یا نتیجه** مهم است، حال کامل ساده می‌گوییم.',
    sections: [
      section(
        'forms',
        'ساختار و کاربرد',
        table(
          'ساده یا استمراری؟',
          ['زمان', 'تأکید', 'مثال'],
          [
            ['have + اسم مفعول', 'نتیجه / تعداد', 'I have written four emails.'],
            ['have been + -ing', 'خود فعالیت / مدت', 'I have been writing emails all morning.'],
          ],
        ),
        examples(
          ['How long have you been waiting?', 'چه مدت است که منتظری؟'],
          ['She has been working since nine.', 'او از ساعت نه مشغول کار است.'],
          ['It has been raining. The street is wet.', 'باران می‌بارید. خیابان خیس است.'],
        ),
        tip(
          'فعل‌های حالت',
          'فعل‌هایی مثل **know**، **like**، **love** و **have** (داشتن) معمولاً استمراری نمی‌شوند: I have known her for years.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I have waiting for an hour.  ✓ I have been waiting for an hour.',
          '✗ She has been knowing him for years.  ✓ She has known him for years.',
          '✗ I have been writing five emails.  ✓ I have written five emails.',
        ),
      ),
    ],
    related: ['en-b11-pp-vs-past', 'en-b11-for-since'],
    sources: [S.continuous],
  },
  {
    id: 'en-b11-used-to',
    title: 'used to و would',
    tagline: 'قبلاً این‌طور بود',
    level: LEVEL,
    summary:
      '**used to + فعل ساده** عادت یا وضعیتی را می‌گوید که در گذشته بود و دیگر نیست. منفی و سؤال با **did** ساخته می‌شود و **use to** (بدون d) می‌گیرد. **would** فقط برای عادت‌های تکراری می‌آید، نه برای وضعیت‌هایی مثل be، live و have.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'used to در سه حالت.',
          ['حالت', 'ساختار', 'مثال'],
          [
            ['مثبت', 'used to + فعل', 'I used to play marbles.'],
            ['منفی', 'didn’t use to + فعل', 'She didn’t use to like tea.'],
            ['سؤال', 'Did … use to + فعل؟', 'Did you use to have a nickname?'],
          ],
        ),
        examples(
          ['We used to live in a village.', 'قبلاً در یک روستا زندگی می‌کردیم.'],
          ['Every night my mum would read me a story.', 'هر شب مادرم برایم قصه می‌خواند.'],
        ),
        tip(
          'used to یا would؟',
          'برای **وضعیت** فقط used to: He used to be shy. برای **عادت تکراری** هر دو درست است. **be used to + -ing** یعنی «عادت داشتن»: I’m used to getting up early.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I didn’t used to like it.  ✓ I didn’t use to like it.',
          '✗ We would live in a village.  ✓ We used to live in a village.',
          '✗ I used to going there.  ✓ I used to go there.',
        ),
      ),
    ],
    related: ['en-b11-pp-vs-past', 'en-b11-past-perfect'],
    sources: [S.modals],
  },
  {
    id: 'en-b11-past-perfect',
    title: 'گذشته‌ی کامل (had + اسم مفعول)',
    tagline: 'پیش از آن چه شده بود؟',
    level: LEVEL,
    summary:
      'گذشته‌ی کامل کاری را می‌گوید که **پیش از یک کار یا زمان دیگر در گذشته** تمام شده بود: **had + اسم مفعول**. برای همه‌ی ضمیرها had می‌گوییم. منفی‌اش **hadn’t** است و سؤالش **Had you …؟**',
    sections: [
      section(
        'forms',
        'ساختار و کاربرد',
        table(
          'گذشته‌ی کامل.',
          ['حالت', 'مثال'],
          [
            ['مثبت', 'When I arrived, the film had started.'],
            ['منفی', 'We hadn’t eaten, so we were hungry.'],
            ['سؤال', 'Had you met him before?'],
          ],
        ),
        examples(
          [
            'The thief had escaped before the police arrived.',
            'دزد قبل از رسیدن پلیس فرار کرده بود.',
          ],
          [
            'She was sad because she had lost her keys.',
            'او غمگین بود چون کلیدهایش را گم کرده بود.',
          ],
        ),
        p('کار **اول** با had + اسم مفعول و کار **بعدی** با گذشته‌ی ساده گفته می‌شود.'),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ When I arrived, the film has started.  ✓ … the film had started.',
          '✗ She had went home.  ✓ She had gone home.',
          '✗ We didn’t had lunch.  ✓ We hadn’t had lunch.',
        ),
      ),
    ],
    related: ['en-b11-story-linkers', 'en-b11-pp-vs-past'],
    sources: [S.pastPerfect],
  },
  {
    id: 'en-b11-story-linkers',
    title: 'کلمه‌های ربط در داستان',
    tagline: 'اول چه شد؟ بعد چه شد؟',
    level: LEVEL,
    summary:
      'برای تعریف یک ماجرا به ترتیب از **at first، then، after that، later، in the end، eventually** استفاده می‌کنیم. **meanwhile** یعنی «در همین حال». **as soon as**، **by the time** و **until** دو رویداد را در یک جمله به هم وصل می‌کنند.',
    sections: [
      section(
        'forms',
        'ربط‌های داستان',
        table(
          'ترتیب و هم‌زمانی.',
          ['کلمه', 'معنی', 'مثال'],
          [
            ['at first', 'در ابتدا', 'At first I was afraid.'],
            ['meanwhile', 'در همین حال', 'Meanwhile, she bought the tickets.'],
            ['in the end / eventually', 'در پایان / سرانجام', 'In the end, we found it.'],
            ['as soon as', 'به‌محض این‌که', 'As soon as I opened the door, it rained.'],
            ['by the time', 'تا وقتی که', 'By the time I got there, he had left.'],
            ['until', 'تا این‌که', 'We waited until the doors opened.'],
          ],
        ),
        examples(
          ['Luckily, nobody was hurt.', 'خوشبختانه کسی آسیب ندید.'],
          ['All of a sudden, the lights went out.', 'ناگهان چراغ‌ها خاموش شدند.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ At the end I took a taxi.  ✓ In the end I took a taxi.',
          '✗ We waited until the doors will open.  ✓ We waited until the doors opened.',
        ),
      ),
    ],
    related: ['en-b11-past-perfect', 'en-b11-used-to'],
    sources: [S.conjunction],
  },
  {
    id: 'en-b11-passive',
    title: 'مجهول (passive)',
    tagline: 'کار روی چیزی انجام می‌شود',
    level: LEVEL,
    summary:
      'در جمله‌ی مجهول، مهم این است که **چه چیزی** ساخته یا فروخته می‌شود، نه **چه کسی** این کار را می‌کند. ساختار: **am / is / are / was / were + اسم مفعول**. اگر انجام‌دهنده لازم بود، با **by** می‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'مجهول حال و گذشته.',
          ['زمان', 'ساختار', 'مثال'],
          [
            ['حال', 'is / are + اسم مفعول', 'Cars are made here.'],
            ['گذشته', 'was / were + اسم مفعول', 'The bridge was built in 1900.'],
            ['سؤال', 'Is / Was … + اسم مفعول؟', 'Was it built by a king?'],
          ],
        ),
        examples(
          ['English is spoken in many countries.', 'انگلیسی در کشورهای زیادی صحبت می‌شود.'],
          ['My bike was stolen yesterday.', 'دوچرخه‌ام دیروز دزدیده شد.'],
          ['Hamlet was written by Shakespeare.', 'هملت را شکسپیر نوشت.'],
        ),
        tip(
          'اسم مفعول بی‌قاعده',
          'بعضی اسم مفعول‌ها شکل خاص دارند: make → **made**، build → **built**، steal → **stolen**، sell → **sold**، grow → **grown**.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ The bridge built in 1900.  ✓ The bridge was built in 1900.',
          '✗ The windows was broken.  ✓ The windows were broken.',
          '✗ Tickets are sell here.  ✓ Tickets are sold here.',
        ),
      ),
    ],
    related: ['en-b11-pp-vs-past', 'en-b11-articles'],
    sources: [S.passive],
  },
  {
    id: 'en-b11-quantifiers',
    title: 'few / little، plenty of، none',
    tagline: 'چقدر؟ چند تا؟',
    level: LEVEL,
    summary:
      'با اسم **شمردنی جمع** از **a few / few / many** و با اسم **نشمردنی** از **a little / little / much** استفاده می‌کنیم. **a few / a little** یعنی «چند تا / کمی» (مثبت) و **few / little** یعنی «تقریباً هیچ» (منفی). **plenty of** یعنی «کلی» و با هر دو می‌آید.',
    sections: [
      section(
        'forms',
        'جدول مقدارنماها',
        table(
          'شمردنی و نشمردنی.',
          ['معنی', 'شمردنی (جمع)', 'نشمردنی'],
          [
            ['چند تا / کمی', 'a few friends', 'a little time'],
            ['تقریباً هیچ', 'few friends', 'little time'],
            ['زیاد (سؤال / منفی)', 'many friends', 'much time'],
            ['کلی', 'plenty of friends', 'plenty of time'],
          ],
        ),
        examples(
          ['I have a few questions.', 'چند سؤال دارم.'],
          ['We have little time.', 'وقت خیلی کمی داریم.'],
          ['There is none left.', 'هیچ‌کدام نمانده.'],
        ),
        tip(
          'no و none',
          '**no** قبل از اسم می‌آید (There is no milk) و **none** جای اسم را می‌گیرد (There is none left).',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ a little customers  ✓ a few customers',
          '✗ How many money?  ✓ How much money?',
          '✗ I need an information.  ✓ I need some information.',
        ),
      ),
    ],
    related: ['en-b11-articles'],
    sources: [S.quantifier],
  },
  {
    id: 'en-b11-articles',
    title: 'a، the یا بدون حرف تعریف',
    tagline: 'کدام حرف تعریف؟',
    level: LEVEL,
    summary:
      '**a / an** را برای اولین‌بار و برای «یکی از چند تا» می‌آوریم. **the** را وقتی می‌آوریم که شنونده می‌داند کدام (یا فقط یکی وجود دارد). برای **حرف کلی** با اسم جمع و نشمردنی، و برای ورزش‌ها و وعده‌ی غذایی، **هیچ حرف تعریفی** نمی‌آید.',
    sections: [
      section(
        'forms',
        'کدام را بگویم؟',
        table(
          'سه انتخاب.',
          ['وضعیت', 'حرف تعریف', 'مثال'],
          [
            ['اولین بار', 'a / an', 'I bought a jacket.'],
            ['دفعه‌ی دوم، یا معلوم', 'the', 'The jacket was cheap.'],
            ['فقط یکی هست', 'the', 'The moon is bright.'],
            ['حرف کلی، ورزش، وعده‌ی غذایی', 'بدون حرف تعریف', 'I love music. He plays football.'],
          ],
        ),
        examples(
          ['She is an engineer.', 'او مهندس است.'],
          ['Can you close the door, please?', 'لطفاً در را ببندید.'],
        ),
        tip('a یا an؟', 'به **صدا** نگاه کن، نه حرف: an engineer، an hour، a university.'),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She is engineer.  ✓ She is an engineer.',
          '✗ I love the music. (کلی)  ✓ I love music.',
          '✗ He plays the football.  ✓ He plays football.',
        ),
      ),
    ],
    related: ['en-b11-quantifiers'],
    sources: [S.articles],
  },
  {
    id: 'en-b11-obligation',
    title: 'had to، be allowed to، be able to',
    tagline: 'مجبور بودم، اجازه داشتم، توانستم',
    level: LEVEL,
    summary:
      'گذشته‌ی **must** و **have to** می‌شود **had to**. **needn’t** یا **don’t need to** یعنی «لازم نیست». **be allowed to** یعنی «اجازه داشتن» و **be able to** یعنی «توانستن». **can** گذشته‌اش **could** است (برای یک بار خاص: was able to).',
    sections: [
      section(
        'forms',
        'جدول',
        table(
          'اجبار، اجازه و توانایی.',
          ['مفهوم', 'حال', 'گذشته'],
          [
            ['اجبار', 'must / have to', 'had to'],
            ['لازم نیست', 'don’t have to / needn’t', 'didn’t have to'],
            ['اجازه', 'am / is / are allowed to', 'was / were allowed to'],
            ['توانایی', 'can / am able to', 'could / was able to'],
          ],
        ),
        examples(
          ['I had to wait for an hour.', 'مجبور شدم یک ساعت صبر کنم.'],
          ['You aren’t allowed to park here.', 'اجازه ندارید اینجا پارک کنید.'],
          ['She wasn’t able to come.', 'او نتوانست بیاید.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Yesterday I must work.  ✓ Yesterday I had to work.',
          '✗ Do we allowed to go?  ✓ Are we allowed to go?',
          '✗ You mustn’t pay. (می‌خواهی بگویی لازم نیست)  ✓ You don’t have to pay.',
        ),
      ),
    ],
    related: ['en-b11-deduction', 'en-must-have-to'],
    sources: [S.modals],
  },
  {
    id: 'en-b11-deduction',
    title: 'must be، might be، can’t be',
    tagline: 'حدس بزن: چقدر مطمئنی؟',
    level: LEVEL,
    summary:
      'برای حدس زدن از **must be** (تقریباً مطمئنم هست)، **might / may / could be** (شاید) و **can’t be** (مطمئنم نیست) استفاده می‌کنیم. برای کار در جریان **must be + -ing** می‌گوییم. **mustn’t** برای حدس به کار نمی‌رود.',
    sections: [
      section(
        'forms',
        'چقدر مطمئنی؟',
        table(
          'از قطعی تا ناممکن.',
          ['میزان اطمینان', 'ساختار', 'مثال'],
          [
            ['تقریباً قطعی (هست)', 'must be', 'She must be tired.'],
            ['شاید', 'might / may / could be', 'He might be at home.'],
            ['تقریباً قطعی (نیست)', 'can’t be', 'That can’t be true.'],
          ],
        ),
        examples(
          [
            'Listen! Somebody must be playing the piano.',
            'گوش کن! حتماً یک نفر دارد پیانو می‌زند.',
          ],
          [
            'The lights are off. They can’t be at home.',
            'چراغ‌ها خاموش است. نمی‌توانند خانه باشند.',
          ],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ He mustn’t be at home.  ✓ He can’t be at home.',
          '✗ She must is tired.  ✓ She must be tired.',
        ),
      ),
    ],
    related: ['en-b11-obligation'],
    sources: [S.modals],
  },
  {
    id: 'en-b11-second-conditional',
    title: 'شرطی نوع دوم: if + گذشته، would',
    tagline: 'اگر این‌طور بود، چه می‌شد؟',
    level: LEVEL,
    summary:
      'برای موقعیت **خیالی یا غیرمحتمل** در حال یا آینده می‌گوییم: **if + گذشته‌ی ساده، would + فعل ساده**. بعد از if معمولاً **would** نمی‌آید. با be در این ساختار معمولاً برای همه‌ی ضمیرها **were** می‌گوییم: If I were you, …',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'شرطی واقعی و خیالی.',
          ['نوع', 'ساختار', 'مثال'],
          [
            ['ممکن', 'if + حال، will', 'If I have time, I’ll help you.'],
            ['خیالی', 'if + گذشته، would', 'If I had time, I would help you.'],
          ],
        ),
        examples(
          [
            'If I won the lottery, I would travel the world.',
            'اگر برنده‌ی لاتاری می‌شدم، دور دنیا را می‌گشتم.',
          ],
          ['If I were you, I would call him.', 'اگر جای تو بودم، به او زنگ می‌زدم.'],
          ['What would you do if you found a wallet?', 'اگر کیف پولی پیدا می‌کردی چه کار می‌کردی؟'],
        ),
        p('ترتیب دو بخش را می‌شود عوض کرد: **I would travel the world if I won the lottery.**'),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ If I would win, I would travel.  ✓ If I won, I would travel.',
          '✗ If I have money, I would buy it. (خیالی)  ✓ If I had money, I would buy it.',
          '✗ If I am you, I would wait.  ✓ If I were you, I would wait.',
        ),
      ),
    ],
    related: ['en-b11-wish', 'en-first-conditional'],
    sources: [S.conditional],
  },
  {
    id: 'en-b11-wish',
    title: 'I wish + گذشته',
    tagline: 'کاش این‌طور بود',
    level: LEVEL,
    summary:
      'برای آرزوی چیزی که **الان واقعی نیست** بعد از **wish** گذشته‌ی ساده می‌آید: I wish I had a car. با be معمولاً **were**: I wish I were taller. برای توانایی **could** می‌گوییم: I wish I could swim.',
    sections: [
      section(
        'forms',
        'ساختار',
        examples(
          ['I wish I had more time.', 'کاش وقت بیشتری داشتم.'],
          ['She wishes she lived by the sea.', 'او آرزو می‌کند کنار دریا زندگی کند.'],
          ['I wish it were summer.', 'کاش تابستان بود.'],
          ['I wish I could fly.', 'کاش می‌توانستم پرواز کنم.'],
        ),
        tip(
          'همان ایده',
          'مثل شرطی نوع دوم، زمان گذشته در اینجا **واقعی نیست** و فقط به معنی «غیرواقعی» است، نه «گذشته».',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I wish I have a car.  ✓ I wish I had a car.',
          '✗ I wish I will be rich.  ✓ I wish I were rich.',
          '✗ I wish I can swim.  ✓ I wish I could swim.',
        ),
      ),
    ],
    related: ['en-b11-second-conditional'],
    sources: [S.subjunctive],
  },
];
