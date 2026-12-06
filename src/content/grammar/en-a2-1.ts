import { examples, mistake, p, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-a2-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  continuous: wp('Continuous_and_progressive_aspects', 'Continuous and progressive aspects'),
  comparison: wp('Comparison_(grammar)', 'Comparison (grammar)'),
  perfect: wp('Present_perfect', 'Present perfect'),
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  countable: wp('Count_noun', 'Count noun'),
  conditional: wp('English_conditional_sentences', 'English conditional sentences'),
  adverb: wp('Adverb', 'Adverb'),
  grammar: wp('English_grammar', 'English grammar'),
};

/**
 * English A2.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const EN21_TOPICS: GrammarTopic[] = [
  {
    id: 'en-a21-past-continuous',
    title: 'گذشته‌ی استمراری',
    tagline: 'کاری که در گذشته در جریان بود',
    level: LEVEL,
    summary:
      'گذشته‌ی استمراری با **was / were + فعل-ing** ساخته می‌شود و کاری را نشان می‌دهد که در یک لحظه‌ی گذشته در جریان بود، مثل «داشتم می‌خواندم».',
    sections: [
      section(
        'form',
        'ساختن آن',
        table(
          'was / were با -ing.',
          ['ضمیر', 'مثبت', 'منفی'],
          [
            ['I / he / she / it', 'was working', 'wasn’t working'],
            ['you / we / they', 'were working', 'weren’t working'],
          ],
        ),
        examples(
          ['I was reading at nine.', 'ساعت نه داشتم می‌خواندم.'],
          ['They were waiting for the bus.', 'منتظر اتوبوس بودند.'],
          ['Was he sleeping?', 'خواب بود؟'],
        ),
      ),
      section(
        'when-while',
        'when و while',
        p(
          'کار طولانی را با **was/were + -ing** و کار کوتاهی که وسطش اتفاق افتاد را با گذشته‌ی ساده می‌گوییم: I **was walking** when it **started** to rain.',
        ),
        examples(
          ['She called while I was cooking.', 'وقتی داشتم آشپزی می‌کردم زنگ زد.'],
          ['We were driving when the car stopped.', 'داشتیم رانندگی می‌کردیم که ماشین ایستاد.'],
        ),
        mistake(
          'مراقب باش',
          '✗ I was read.  ✓ I was reading.',
          '✗ I was walking when it was starting.  ✓ … when it started.',
        ),
      ),
    ],
    related: ['en-a21-present-perfect'],
    sources: [S.continuous, S.grammar],
  },
  {
    id: 'en-a21-comparatives',
    title: 'صفت تفضیلی و عالی',
    tagline: 'بزرگ‌تر، بزرگ‌ترین، گران‌تر از …',
    level: LEVEL,
    summary:
      'برای مقایسه صفت کوتاه **-er / -est** می‌گیرد (cheaper, the cheapest) و صفت بلند **more / the most** (more expensive). بعد از تفضیلی برای «از» **than** می‌آید.',
    sections: [
      section(
        'forms',
        'قاعده‌ها',
        table(
          'ساختن تفضیلی و عالی.',
          ['نوع صفت', 'تفضیلی', 'عالی'],
          [
            ['کوتاه: cheap', 'cheaper', 'the cheapest'],
            ['ختم به e: nice', 'nicer', 'the nicest'],
            ['صامت دوبرابر: big', 'bigger', 'the biggest'],
            ['y: easy', 'easier', 'the easiest'],
            ['بلند: expensive', 'more expensive', 'the most expensive'],
            ['بی‌قاعده: good', 'better', 'the best'],
            ['بی‌قاعده: bad', 'worse', 'the worst'],
          ],
        ),
        examples(
          ['Tehran is bigger than Shiraz.', 'تهران از شیراز بزرگ‌تر است.'],
          ['This is the most beautiful city.', 'این زیباترین شهر است.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ more cheaper  ✓ cheaper',
          '✗ He is taller that me.  ✓ He is taller than me.',
          '✗ the most best  ✓ the best',
        ),
        tip(
          'the برای عالی',
          'صفت عالی همیشه یک «the» پیش از خود دارد: the cheapest، the most famous.',
        ),
      ),
    ],
    related: ['en-a21-adverbs'],
    sources: [S.comparison],
  },
  {
    id: 'en-a21-present-perfect',
    title: 'حال کامل',
    tagline: 'Have you ever …؟',
    level: LEVEL,
    summary:
      'حال کامل (**have / has + اسم مفعول**) برای تجربه‌ها و اتفاق‌هایی است که زمان دقیقشان مهم نیست یا اثرشان تا حالا مانده است.',
    sections: [
      section(
        'form',
        'ساختن آن',
        p(
          'اسم مفعول فعل باقاعده مثل گذشته‌ی ساده -ed دارد (visited). فعل‌های بی‌قاعده شکل خودشان را دارند.',
        ),
        table(
          'چند اسم مفعول بی‌قاعده.',
          ['فعل', 'گذشته', 'اسم مفعول'],
          [
            ['go', 'went', 'gone / been'],
            ['see', 'saw', 'seen'],
            ['eat', 'ate', 'eaten'],
            ['do', 'did', 'done'],
            ['be', 'was / were', 'been'],
          ],
        ),
        examples(
          ['I have visited Rome.', 'رم را دیده‌ام.'],
          ['Have you ever eaten sushi?', 'تا حالا سوشی خورده‌ای؟'],
          ['She has never flown.', 'او هرگز پرواز نکرده است.'],
        ),
      ),
      section(
        'when',
        'کی حال کامل، کی گذشته‌ی ساده؟',
        p(
          'اگر زمان مشخصی گفته شود (yesterday, in 2020, last week) گذشته‌ی ساده می‌آید: I **went** to Rome **in 2020**. بدون زمان مشخص و برای تجربه، حال کامل: I **have been** to Rome.',
        ),
        mistake(
          'مراقب باش',
          '✗ I have seen him yesterday.  ✓ I saw him yesterday.',
          '✗ Did you ever eat sushi?  ✓ Have you ever eaten sushi?',
        ),
      ),
    ],
    related: ['en-a21-past-continuous'],
    sources: [S.perfect],
  },
  {
    id: 'en-a21-should-must',
    title: 'should, must, have to',
    tagline: 'توصیه، اجبار و ممنوعیت',
    level: LEVEL,
    summary:
      '**should** توصیه است («بهتر است»)، **must** و **have to** اجبار («باید»). مراقب منفی‌ها باش: **mustn’t** یعنی ممنوع، **don’t have to** یعنی لازم نیست.',
    sections: [
      section(
        'meaning',
        'معنی‌ها',
        table(
          'سه فعل، سه درجه.',
          ['عبارت', 'معنی', 'منفی'],
          [
            ['should', 'بهتر است (توصیه)', 'shouldn’t: بهتر است نه'],
            ['must / have to', 'باید (اجبار)', 'mustn’t: ممنوع است'],
            ['have to', 'باید (قانون یا برنامه)', 'don’t have to: لازم نیست'],
          ],
        ),
        examples(
          ['You should see a doctor.', 'بهتر است پیش دکتر بروی.'],
          ['You mustn’t park here.', 'نباید اینجا پارک کنی.'],
          ['I don’t have to work today.', 'امروز لازم نیست کار کنم.'],
        ),
      ),
      section(
        'form',
        'ساختار',
        p(
          'بعد از should و must فعل ساده می‌آید و **s** سوم‌شخص ندارند: She should rest. فقط have to تغییر می‌کند: he **has to**، she **doesn’t have to**.',
        ),
        mistake(
          'مراقب باش',
          '✗ You should to go.  ✓ You should go.',
          '✗ He musts work.  ✓ He must work. / He has to work.',
        ),
      ),
    ],
    related: ['en-a21-could'],
    sources: [S.modals],
  },
  {
    id: 'en-a21-quantifiers',
    title: 'some, any, much, many',
    tagline: 'چقدر؟ چندتا؟ کمی؟',
    level: LEVEL,
    summary:
      'برای مقدار باید بدانی اسم **قابل‌شمارش** است (apple, egg) یا **ناشمارش** (water, rice). **many** با قابل‌شمارش و **much** با ناشمارش می‌آید؛ **some** در جمله‌ی مثبت و **any** در سؤال و منفی.',
    sections: [
      section(
        'table',
        'کدام با کدام؟',
        table(
          'قابل‌شمارش و ناشمارش.',
          ['حالت', 'قابل‌شمارش (apples)', 'ناشمارش (water)'],
          [
            ['مثبت', 'some apples', 'some water'],
            ['سؤال و منفی', 'any apples', 'any water'],
            ['چقدر / چندتا؟', 'How many apples?', 'How much water?'],
            ['زیاد', 'a lot of / many', 'a lot of / much'],
            ['کم', 'a few', 'a little'],
          ],
        ),
        examples(
          ['I’d like some water.', 'کمی آب می‌خواهم.'],
          ['Is there any milk?', 'شیر هست؟'],
          ['We don’t have many eggs.', 'تخم‌مرغ زیادی نداریم.'],
        ),
      ),
      section(
        'tips',
        'نکته‌ها',
        tip(
          'پیشنهاد و درخواست',
          'در پیشنهاد و درخواست هم some می‌آید: Would you like some tea؟ Could I have some water؟',
        ),
        mistake(
          'مراقب باش',
          '✗ How much apples?  ✓ How many apples?',
          '✗ I have many money.  ✓ I have a lot of money.',
        ),
      ),
    ],
    related: ['en-a21-could'],
    sources: [S.countable],
  },
  {
    id: 'en-a21-could',
    title: 'Could I …? / Could you …?',
    tagline: 'درخواست مؤدبانه',
    level: LEVEL,
    summary:
      'برای درخواست مؤدبانه **Could I …?** (اجازه گرفتن) و **Could you …?** (از دیگری خواستن) به کار می‌رود؛ مؤدب‌تر از can و خیلی مؤدب‌تر از want.',
    sections: [
      section(
        'use',
        'کجا به کار می‌رود',
        table(
          'دو الگوی اصلی.',
          ['الگو', 'معنی', 'مثال'],
          [
            ['Could I + فعل', 'می‌توانم … ؟', 'Could I have the key, please?'],
            ['Could you + فعل', 'می‌شود … ؟', 'Could you help me?'],
          ],
        ),
        examples(
          ['Could I have a room for two nights?', 'می‌شود یک اتاق برای دو شب داشته باشم؟'],
          ['Could you repeat that, please?', 'لطفاً تکرار می‌کنید؟'],
        ),
      ),
      section(
        'answers',
        'جواب دادن',
        p(
          'پاسخ مثبت: **Of course. / Sure. / Certainly.** پاسخ منفی مؤدبانه: **I’m sorry, but …**. بعد از could فعل ساده می‌آید و to نمی‌آید.',
        ),
        mistake(
          'مراقب باش',
          '✗ Could you to help me?  ✓ Could you help me?',
          '✗ I want a room.  ✓ I’d like a room. / Could I have a room?',
        ),
      ),
    ],
    related: ['en-a21-should-must', 'en-a21-quantifiers'],
    sources: [S.modals],
  },
  {
    id: 'en-a21-will-if',
    title: 'will و if',
    tagline: 'پیش‌بینی، وعده و شرط',
    level: LEVEL,
    summary:
      '**will** برای پیش‌بینی، وعده و تصمیم لحظه‌ای است. در جمله‌ی شرطی ساده بعد از **if** زمان حال می‌آید و در نتیجه **will**.',
    sections: [
      section(
        'will',
        'will و won’t',
        p(
          'will برای همه‌ی ضمیرها یکی است و فعل بعد از آن ساده می‌ماند. شکل کوتاه **’ll** و منفی **won’t** است.',
        ),
        examples(
          ['It will be sunny tomorrow.', 'فردا آفتابی می‌شود.'],
          ['I won’t be late.', 'دیر نمی‌کنم.'],
          ['I’ll help you.', 'کمکت می‌کنم.'],
        ),
      ),
      section(
        'if',
        'if + حال، will',
        p(
          'اگر چیزی ممکن است اتفاق بیفتد: **If** + حال ساده، **will** + فعل. جمله‌ی if می‌تواند اول یا آخر بیاید.',
        ),
        examples(
          ['If it rains, we’ll stay at home.', 'اگر باران بیاید در خانه می‌مانیم.'],
          ['You’ll catch the train if you hurry.', 'اگر عجله کنی به قطار می‌رسی.'],
        ),
        mistake(
          'مراقب باش',
          '✗ If it will rain, we’ll stay.  ✓ If it rains, we’ll stay.',
          '✗ I will to go.  ✓ I will go.',
        ),
      ),
    ],
    related: ['en-a21-should-must'],
    sources: [S.conditional],
  },
  {
    id: 'en-a21-adverbs',
    title: 'قید حالت، too و enough',
    tagline: 'چطور؟ بیش از حد؟ کافی؟',
    level: LEVEL,
    summary:
      'قید حالت می‌گوید کاری **چطور** انجام می‌شود: معمولاً صفت + **-ly** (slowly). **too** یعنی بیش از حد و **enough** یعنی به اندازه‌ی کافی.',
    sections: [
      section(
        'manner',
        'ساختن قید',
        table(
          'از صفت به قید.',
          ['صفت', 'قید', 'نکته'],
          [
            ['slow', 'slowly', '+ ly'],
            ['careful', 'carefully', '+ ly'],
            ['easy', 'easily', 'y → ily'],
            ['good', 'well', 'بی‌قاعده'],
            ['fast / hard', 'fast / hard', 'همان شکل'],
          ],
        ),
        examples(
          ['She drives carefully.', 'او با احتیاط رانندگی می‌کند.'],
          ['He speaks English well.', 'او خوب انگلیسی حرف می‌زند.'],
        ),
      ),
      section(
        'too-enough',
        'too و enough',
        p(
          '**too** قبل از صفت می‌آید و حس منفی دارد: too cold = زیادی سرد. **enough** بعد از صفت می‌آید: warm enough = به اندازه‌ی کافی گرم. بعد از enough یا too می‌توانی **to + فعل** بیاوری.',
        ),
        examples(
          ['It’s too hot to walk.', 'برای راه رفتن زیادی گرم است.'],
          ['The room is big enough.', 'اتاق به اندازه‌ی کافی بزرگ است.'],
        ),
        mistake(
          'مراقب باش',
          '✗ She drives careful.  ✓ She drives carefully.',
          '✗ enough big  ✓ big enough',
        ),
      ),
    ],
    related: ['en-a21-comparatives'],
    sources: [S.adverb],
  },
];
