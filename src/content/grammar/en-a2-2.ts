import { examples, mistake, p, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-a2-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  comparison: wp('Comparison_(grammar)', 'Comparison (grammar)'),
  relative: wp('Relative_pronoun', 'Relative pronoun'),
  adverb: wp('Adverb', 'Adverb'),
  conditional: wp('Conditional_sentence', 'Conditional sentence'),
  gerund: wp('Gerund', 'Gerund'),
  grammar: wp('English_grammar', 'English grammar'),
};

/**
 * English A2.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const EN22_TOPICS: GrammarTopic[] = [
  {
    id: 'en-must-have-to',
    title: 'must / have to',
    tagline: 'چه کاری باید بکنم؟',
    level: LEVEL,
    summary:
      'برای «باید» از **must** یا **have to** استفاده می‌کنیم. **don’t have to** یعنی «لازم نیست»، اما **mustn’t** یعنی «ممنوع است». این دو را قاطی نکن.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'باید، لازم نیست و ممنوع است.',
          ['معنی', 'ساختار', 'مثال'],
          [
            ['باید', 'must / have to', 'You must wait. I have to work.'],
            ['لازم نیست', 'don’t / doesn’t have to', 'You don’t have to pay.'],
            ['ممنوع است', 'mustn’t', 'You mustn’t smoke here.'],
          ],
        ),
        examples(
          ['She has to wear a uniform.', 'او باید لباس فرم بپوشد.'],
          ['We don’t have to work on Sunday.', 'یکشنبه لازم نیست کار کنیم.'],
          ['Do you have to start early?', 'باید زود شروع کنی؟'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I must to go.  ✓ I must go.',
          '✗ He have to work.  ✓ He has to work.',
          '✗ You mustn’t pay. (می‌خواهی بگویی لازم نیست)  ✓ You don’t have to pay.',
        ),
      ),
    ],
    related: ['en-can', 'en-should'],
    sources: [S.modals],
  },
  {
    id: 'en-could-requests',
    title: 'Could you …? / Can I …?',
    tagline: 'مؤدبانه درخواست کن',
    level: LEVEL,
    summary:
      'برای درخواست از **Could you …?** یا **Can you …?** و برای اجازه گرفتن از **Can I …?** یا **Could I …?** استفاده می‌کنیم. **Could** مؤدبانه‌تر است. بعد از آن‌ها فعل ساده می‌آید.',
    sections: [
      section(
        'use',
        'درخواست و اجازه',
        examples(
          ['Could you repeat that, please?', 'لطفاً می‌توانید تکرار کنید؟'],
          ['Can I use your phone?', 'می‌توانم از گوشی‌تان استفاده کنم؟'],
          ['Would you mind waiting a moment?', 'ممکن است لحظه‌ای صبر کنید؟'],
        ),
        tip(
          'Would you mind …؟',
          'بعد از **Would you mind** فعل با **-ing** می‌آید: Would you mind closing the door؟',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Could you to help me?  ✓ Could you help me?',
          '✗ Do you could help me?  ✓ Could you help me?',
          '✗ Would you mind to wait?  ✓ Would you mind waiting?',
        ),
      ),
    ],
    related: ['en-can', 'en-would-like'],
    sources: [S.modals],
  },
  {
    id: 'en-should',
    title: 'should / shouldn’t',
    tagline: 'نصیحت کن',
    level: LEVEL,
    summary:
      '**should** یعنی «بهتر است / باید» و برای نصیحت به کار می‌رود. منفی‌اش **shouldn’t** است. بعد از should فعل ساده می‌آید و برای همه‌ی ضمیرها یک شکل دارد.',
    sections: [
      section(
        'use',
        'نصیحت کردن',
        examples(
          ['You should see a doctor.', 'باید به پزشک سر بزنی.'],
          ['He shouldn’t eat so much sugar.', 'او نباید این‌قدر شکر بخورد.'],
          ['Should I take this medicine?', 'باید این دارو را بخورم؟'],
        ),
        p('برای نصیحت از **I think you should …** و **Why don’t you …؟** هم می‌توانی استفاده کنی.'),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She shoulds rest.  ✓ She should rest.',
          '✗ You should to go.  ✓ You should go.',
          '✗ Do I should go?  ✓ Should I go?',
        ),
      ),
    ],
    related: ['en-must-have-to', 'en-can'],
    sources: [S.modals],
  },
  {
    id: 'en-too-enough',
    title: 'too / enough',
    tagline: 'خیلی زیاد یا کافی؟',
    level: LEVEL,
    summary:
      '**too** یعنی «بیش از حد» و معمولاً بد است. **enough** یعنی «کافی». too قبل از صفت می‌آید، enough بعد از صفت و قبل از اسم. با اسم نشمردنی **too much** و با اسم شمردنی جمع **too many** می‌گوییم.',
    sections: [
      section(
        'forms',
        'جای کلمه‌ها',
        table(
          'too و enough کنار صفت و اسم.',
          ['ساختار', 'مثال'],
          [
            ['too + صفت', 'It is too hot.'],
            ['صفت + enough', 'He is old enough.'],
            ['too much + نشمردنی', 'too much sugar'],
            ['too many + شمردنی', 'too many cars'],
            ['enough + اسم', 'enough time'],
          ],
        ),
        examples(
          ['The coffee is too hot to drink.', 'قهوه آن‌قدر داغ است که نمی‌شود نوشید.'],
          ['I don’t sleep enough.', 'به اندازه‌ی کافی نمی‌خوابم.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ He is enough tall.  ✓ He is tall enough.',
          '✗ too much cars  ✓ too many cars',
        ),
      ),
    ],
    related: ['en-can'],
    sources: [S.grammar],
  },
  {
    id: 'en-comparatives',
    title: 'مقایسه: -er / more … than',
    tagline: 'کدام بزرگ‌تر است؟',
    level: LEVEL,
    summary:
      'برای مقایسه‌ی دو چیز به صفت کوتاه **-er** اضافه می‌کنیم (cheaper، faster) و قبل از صفت بلند **more** می‌گذاریم (more expensive). بعدش **than** می‌آید. برای «مثل هم» از **as … as** استفاده می‌کنیم.',
    sections: [
      section(
        'forms',
        'ساختن شکل مقایسه‌ای',
        table(
          'صفت کوتاه و بلند.',
          ['صفت', 'مقایسه‌ای', 'قاعده'],
          [
            ['cheap', 'cheaper', '+ er'],
            ['big', 'bigger', 'حرف آخر دوبار'],
            ['easy', 'easier', 'y → ier'],
            ['expensive', 'more expensive', 'more + صفت بلند'],
            ['good', 'better', 'بی‌قاعده'],
            ['bad', 'worse', 'بی‌قاعده'],
          ],
        ),
        examples(
          ['A car is more expensive than a bike.', 'ماشین از دوچرخه گران‌تر است.'],
          ['My bag is as heavy as yours.', 'کیف من به سنگینی کیف توست.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ more cheap  ✓ cheaper',
          '✗ He is taller that me.  ✓ He is taller than me.',
          '✗ as bigger as  ✓ as big as',
        ),
      ),
    ],
    related: ['en-superlatives'],
    sources: [S.comparison],
  },
  {
    id: 'en-superlatives',
    title: 'صفت عالی: the -est / the most',
    tagline: 'بهترین، بزرگ‌ترین، زیباترین',
    level: LEVEL,
    summary:
      'برای «از همه … تر» به صفت کوتاه **the … -est** و قبل از صفت بلند **the most** اضافه می‌کنیم. **good → the best** و **bad → the worst** بی‌قاعده‌اند. بعدش معمولاً **in** یا **of** می‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'صفت ساده، مقایسه‌ای و عالی.',
          ['صفت', 'مقایسه‌ای', 'عالی'],
          [
            ['tall', 'taller', 'the tallest'],
            ['big', 'bigger', 'the biggest'],
            ['famous', 'more famous', 'the most famous'],
            ['good', 'better', 'the best'],
            ['bad', 'worse', 'the worst'],
          ],
        ),
        examples(
          ['Everest is the highest mountain in the world.', 'اورست بلندترین کوه دنیاست.'],
          ['It was the worst day of my life.', 'بدترین روز زندگی‌ام بود.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ the most tall  ✓ the tallest',
          '✗ the goodest  ✓ the best',
          '✗ biggest city (بدون the)  ✓ the biggest city',
        ),
      ),
    ],
    related: ['en-comparatives'],
    sources: [S.comparison],
  },
  {
    id: 'en-relative-clauses',
    title: 'who / which / that',
    tagline: 'جمله را کامل‌تر کن',
    level: LEVEL,
    summary:
      'برای توضیح دادن درباره‌ی آدم یا چیز از **who**، **which** و **that** استفاده می‌کنیم. **who** برای آدم، **which** برای چیز و **that** برای هر دو است. این کلمه جمله‌ی بعدی را به اسم قبلی وصل می‌کند.',
    sections: [
      section(
        'use',
        'چه وقت کدام؟',
        table(
          'انتخاب ضمیر موصولی.',
          ['برای', 'ضمیر', 'مثال'],
          [
            ['آدم', 'who / that', 'a doctor who works at night'],
            ['چیز', 'which / that', 'a phone which is cheap'],
          ],
        ),
        examples(
          ['She is a teacher who loves her job.', 'او معلمی است که شغلش را دوست دارد.'],
          ['This is the book that I like.', 'این کتابی است که دوستش دارم.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ a man which works here  ✓ a man who works here',
          '✗ the book who I read  ✓ the book which I read',
        ),
      ),
    ],
    related: ['en-adverbs-manner'],
    sources: [S.relative],
  },
  {
    id: 'en-adverbs-manner',
    title: 'قید حالت: quickly, well',
    tagline: 'کاری را چطور انجام می‌دهیم؟',
    level: LEVEL,
    summary:
      'قید حالت می‌گوید کاری **چطور** انجام می‌شود. بیشتر قیدها از صفت + **-ly** ساخته می‌شوند (slow → slowly). **good** یک استثناست: قیدش **well** است. بعضی مثل **fast** و **hard** تغییر نمی‌کنند.',
    sections: [
      section(
        'forms',
        'ساختن قید',
        table(
          'از صفت به قید.',
          ['صفت', 'قید'],
          [
            ['slow', 'slowly'],
            ['careful', 'carefully'],
            ['quiet', 'quietly'],
            ['happy', 'happily'],
            ['good', 'well'],
            ['fast', 'fast'],
          ],
        ),
        examples(
          ['He speaks quietly.', 'او آرام حرف می‌زند.'],
          ['She plays tennis well.', 'او تنیس را خوب بازی می‌کند.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She sings good.  ✓ She sings well.',
          '✗ He drives careful.  ✓ He drives carefully.',
        ),
      ),
    ],
    related: ['en-relative-clauses'],
    sources: [S.adverb],
  },
  {
    id: 'en-first-conditional',
    title: 'if + حال ساده، will',
    tagline: 'اگر این شود، آن می‌شود',
    level: LEVEL,
    summary:
      'برای چیزی که ممکن است در آینده پیش بیاید می‌گوییم: **if + زمان حال ساده، will + فعل ساده**. بعد از **if** هرگز will نمی‌آید. اگر جمله با if شروع شود، بعد از آن ویرگول می‌گذاریم.',
    sections: [
      section(
        'forms',
        'ساختار',
        examples(
          ['If it rains, we will stay at home.', 'اگر باران ببارد، در خانه می‌مانیم.'],
          ['If you study, you will pass.', 'اگر درس بخوانی، قبول می‌شوی.'],
          ['I won’t come if I am tired.', 'اگر خسته باشم، نمی‌آیم.'],
        ),
        p('ترتیب دو بخش را می‌شود عوض کرد: **I will call you if I have time.**'),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ If it will rain, I stay home.  ✓ If it rains, I will stay home.',
          '✗ If she will come, I will go.  ✓ If she comes, I will go.',
        ),
      ),
    ],
    related: ['en-verb-ing'],
    sources: [S.conditional],
  },
  {
    id: 'en-verb-ing',
    title: 'like / enjoy + -ing',
    tagline: 'از چه کاری لذت می‌بری؟',
    level: LEVEL,
    summary:
      'بعد از فعل‌هایی مثل **enjoy**، **like**، **love**، **hate** و **mind** می‌توانیم فعل را با **-ing** بیاوریم: I enjoy cooking. بعد از **enjoy** و **mind** فقط -ing درست است و **to** نمی‌آید.',
    sections: [
      section(
        'use',
        'کاربرد',
        examples(
          ['I enjoy learning new things.', 'از یاد گرفتن چیزهای تازه لذت می‌برم.'],
          ['She likes swimming.', 'او شنا کردن را دوست دارد.'],
          ['He hates getting up early.', 'او از زود بیدار شدن متنفر است.'],
        ),
        tip(
          'hope و want',
          'بعد از **hope**، **want** و **plan** از **to + فعل** استفاده می‌کنیم: I hope to see you.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I enjoy to swim.  ✓ I enjoy swimming.',
          '✗ Would you mind to wait?  ✓ Would you mind waiting?',
        ),
      ),
    ],
    related: ['en-first-conditional', 'en-could-requests'],
    sources: [S.gerund],
  },
];
