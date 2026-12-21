import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-b2-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  conditional: wp('Conditional_sentence', 'Conditional sentence'),
  counterfactual: wp('Counterfactual_conditional', 'Counterfactual conditional'),
  subjunctive: wp('English_subjunctive', 'English subjunctive'),
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  epistemic: wp('Epistemic_modality', 'Epistemic modality'),
  passive: wp('English_passive_voice', 'English passive voice'),
  reported: wp('Reported_speech', 'Reported speech'),
  causative: wp('Causative', 'Causative'),
  futurePerfect: wp('Future_perfect', 'Future perfect'),
  future: wp('Future_tense', 'Future tense'),
  aspect: wp('Grammatical_aspect', 'Grammatical aspect'),
  conjunction: wp('Conjunction_(grammar)', 'Conjunction'),
  adverbial: wp('Adverbial_clause', 'Adverbial clause'),
  purpose: wp('Purpose_clause', 'Purpose clause'),
  participle: wp('Participle', 'Participle'),
  participial: wp('Participial_phrase', 'Participial phrase'),
  dangling: wp('Dangling_modifier', 'Dangling modifier'),
  relative: wp('Relative_clause', 'Relative clause'),
  determiner: wp('English_determiners', 'English determiners'),
  adjOrder: wp('Adjective_order', 'Adjective order'),
  articles: wp('English_articles', 'English articles'),
  phrasal: wp('Phrasal_verb', 'Phrasal verb'),
  collocation: wp('Collocation', 'Collocation'),
};

/**
 * English B2.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENB21_TOPICS: GrammarTopic[] = [
  // ---- unit 1: What if …? --------------------------------------------------------------------
  {
    id: 'en-b21-mixed-conditionals',
    title: 'شرطی مختلط',
    tagline: 'علت در گذشته، نتیجه در حال (یا برعکس)',
    level: LEVEL,
    summary:
      'در شرطی مختلط زمان بخش if و زمان بخش نتیجه یکی نیست. **If + had + اسم مفعول، would + فعل ساده** یعنی علتِ گذشته، نتیجه‌ی حال. **If + گذشته‌ی ساده، would have + اسم مفعول** یعنی حالتِ دائمی، نتیجه‌ی گذشته.',
    sections: [
      section(
        'forms',
        'دو نوع',
        table(
          'شرطی مختلط',
          ['نوع', 'ساختار', 'مثال'],
          [
            [
              'علت گذشته → نتیجه حال',
              'If + had + اسم مفعول, would + فعل ساده',
              'If I had studied, I would have a better job now.',
            ],
            [
              'حالت دائمی → نتیجه گذشته',
              'If + گذشته‌ی ساده, would have + اسم مفعول',
              'If she were more careful, she wouldn’t have broken it.',
            ],
          ],
        ),
        examples(
          [
            'If we had saved more, we wouldn’t be worrying about money now.',
            'اگر بیشتر پس‌انداز کرده بودیم، الان نگران پول نبودیم.',
          ],
          [
            'I wouldn’t be here if you hadn’t invited me.',
            'اگر دعوتم نکرده بودی، الان اینجا نبودم.',
          ],
          [
            'If I spoke Spanish, I would have got the job in Madrid.',
            'اگر اسپانیایی بلد بودم، کار مادرید را گرفته بودم.',
          ],
        ),
        tip(
          'نشانه‌های زمان',
          'کلمه‌هایی مثل **now، today، these days** نتیجه را به حال می‌برند و **yesterday، last year، in 2010** علت یا نتیجه را به گذشته.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ If I would have studied, I would be rich.  ✓ If I had studied, I would be rich.',
          '✗ If I had studied, I would have been rich now.  ✓ If I had studied, I would be rich now.',
          '✗ If I was braver, I would have spoken.  ✓ If I were braver, I would have spoken. (در متن رسمی were)',
        ),
      ),
    ],
    related: ['en-b12-third-conditional', 'en-b11-second-conditional'],
    sources: [S.conditional],
  },
  {
    id: 'en-b21-wish-if-only',
    title: 'wish و If only: گلایه و آرزو',
    tagline: 'کاش … (حال، آینده و گذشته)',
    level: LEVEL,
    summary:
      'برای حال و آینده‌ی خیالی بعد از wish و If only **گذشته‌ی ساده** می‌آید (I wish I had a car). برای گلایه از رفتار کسی یا آرزوی تغییر **would + فعل ساده** (I wish you would stop). برای پشیمانی از گذشته **had + اسم مفعول**.',
    sections: [
      section(
        'forms',
        'سه کاربرد',
        table(
          'wish / If only',
          ['معنی', 'ساختار', 'مثال'],
          [
            ['آرزو درباره‌ی حال', 'wish + گذشته‌ی ساده (could)', 'I wish I could speak French.'],
            ['گلایه یا آرزوی تغییر', 'wish + فاعل + would', 'I wish you would stop talking.'],
            ['پشیمانی از گذشته', 'wish + had + اسم مفعول', 'I wish I hadn’t sent that email.'],
          ],
        ),
        examples(
          ['If only it would stop raining!', 'ای کاش باران بند می‌آمد!'],
          ['I wish I knew the answer.', 'کاش جواب را می‌دانستم.'],
          ['If only I had listened to her!', 'ای کاش به او گوش داده بودم!'],
        ),
        tip(
          'would برای خودمان نه',
          'برای کاری که خودمان می‌کنیم **I wish I would** نمی‌گوییم؛ می‌گوییم **I wish I could / I wish I had …**. would فقط برای رفتار دیگران یا اتفاق‌هایی است که از ما مستقل است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I wish I have a car.  ✓ I wish I had a car.',
          '✗ I wish I would have more time.  ✓ I wish I had more time.',
          '✗ I wish it will stop.  ✓ I wish it would stop.',
        ),
      ),
    ],
    related: ['en-b11-wish', 'en-b12-should-have'],
    sources: [S.counterfactual, S.subjunctive],
  },
  {
    id: 'en-b21-would-rather',
    title: 'I’d rather و It’s time',
    tagline: 'ترجیح می‌دهم، وقتش است',
    level: LEVEL,
    summary:
      'بعد از **I’d rather** (وقتی فاعل یکی است) فعل ساده می‌آید: I’d rather stay. وقتی دو فاعل داریم، **گذشته‌ی ساده**: I’d rather you stayed. بعد از **It’s time + فاعل** هم گذشته‌ی ساده می‌آید و معنی حال دارد: It’s time we left.',
    sections: [
      section(
        'forms',
        'ساختارها',
        table(
          'ترجیح و زمانِ مناسب',
          ['ساختار', 'مثال', 'معنی'],
          [
            ['I’d rather + فعل ساده', 'I’d rather walk.', 'ترجیح می‌دهم پیاده بروم.'],
            [
              'I’d rather + فاعل + گذشته',
              'I’d rather you didn’t smoke.',
              'ترجیح می‌دهم سیگار نکشی.',
            ],
            ['It’s time + to + فعل', 'It’s time to go.', 'وقت رفتن است.'],
            ['It’s (about) time + فاعل + گذشته', 'It’s time we went.', 'وقتش است برویم.'],
          ],
        ),
        examples(
          ['Would you rather stay or go out?', 'ترجیح می‌دهی بمانی یا بیرون بروی؟'],
          ['It’s about time you tidied your room!', 'دیگر وقتش است اتاقت را مرتب کنی!'],
          ['I’d rather you hadn’t told her.', 'ترجیح می‌دادم به او نگفته بودی.'],
        ),
        tip(
          'گذشته، معنی حال',
          'گذشته‌ی ساده بعد از **would rather + فاعل دوم** و **It’s time + فاعل** درباره‌ی **حال یا آینده** است، نه گذشته. **about / high** معنی انتقاد را قوی‌تر می‌کند.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I’d rather to go.  ✓ I’d rather go.',
          '✗ It’s time we go.  ✓ It’s time we went. / It’s time to go.',
          '✗ I’d rather you don’t smoke.  ✓ I’d rather you didn’t smoke.',
        ),
      ),
    ],
    related: ['en-b21-wish-if-only', 'en-b11-second-conditional'],
    sources: [S.subjunctive],
  },
  // ---- unit 2: Who did it? -------------------------------------------------------------------
  {
    id: 'en-b21-past-deduction',
    title: 'حدس درباره‌ی گذشته: must have، can’t have، might have',
    tagline: 'چقدر مطمئنی که آن موقع چه شده؟',
    level: LEVEL,
    summary:
      'با **modal + have + اسم مفعول** درباره‌ی گذشته حدس می‌زنیم: **must have** (تقریباً مطمئن که شده)، **can’t / couldn’t have** (تقریباً مطمئن که نشده)، **might / may / could have** (شاید شده). برای کار در جریان: **must have been doing**.',
    sections: [
      section(
        'forms',
        'درجه‌ی اطمینان',
        table(
          'حدس درباره‌ی گذشته',
          ['اطمینان', 'ساختار', 'مثال'],
          [
            ['تقریباً قطعی (شده)', 'must have + pp', 'She must have forgotten her keys.'],
            ['تقریباً قطعی (نشده)', 'can’t / couldn’t have + pp', 'He can’t have stolen it.'],
            ['شاید (شده)', 'might / may / could have + pp', 'They might have missed the train.'],
            ['شاید (نشده)', 'might / may not have + pp', 'She may not have heard us.'],
            ['کار در جریان', 'must have been + -ing', 'He must have been sleeping.'],
          ],
        ),
        examples(
          ['The ground is wet. It must have rained.', 'زمین خیس است. حتماً باران آمده.'],
          [
            'He was in Paris that night. He can’t have done it.',
            'آن شب در پاریس بود. نمی‌تواند او این کار را کرده باشد.',
          ],
          [
            'She looks exhausted. She must have been working all night.',
            'خیلی خسته است. حتماً تمام شب کار می‌کرده.',
          ],
        ),
        tip(
          'mustn’t have؟',
          'برای «مطمئنم نشده» معمولاً **can’t have** یا **couldn’t have** می‌گوییم. **mustn’t** برای منع است، نه حدس.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She must forgot her keys.  ✓ She must have forgotten her keys.',
          '✗ He can’t be stolen it.  ✓ He can’t have stolen it.',
          '✗ They must of left.  ✓ They must have left. (در گفتار must’ve)',
        ),
      ),
    ],
    related: ['en-b11-deduction', 'en-b21-could-needn-have'],
    sources: [S.modals, S.epistemic],
  },
  {
    id: 'en-b21-could-needn-have',
    title: 'could have، ought to have و needn’t have',
    tagline: 'فرصت از دست رفته، انتقاد و کار غیرضروری',
    level: LEVEL,
    summary:
      '**could have + pp**: می‌توانست بشود (ولی نشد). **ought to have + pp**: باید می‌شد (مثل should have). **needn’t have + pp**: انجام دادی و لازم نبود. **didn’t need to + فعل**: لازم نبود و (احتمالاً) انجام ندادی.',
    sections: [
      section(
        'forms',
        'معنی‌ها',
        table(
          'کارهایی که در گذشته می‌شد یا نمی‌شد',
          ['ساختار', 'معنی', 'مثال'],
          [
            ['could have + pp', 'فرصت از دست رفته', 'I could have gone to university.'],
            ['ought to have + pp', 'باید می‌کردی', 'You ought to have apologised.'],
            ['shouldn’t have + pp', 'نباید می‌کردی', 'I shouldn’t have eaten so much.'],
            ['needn’t have + pp', 'کردی ولی لازم نبود', 'I needn’t have bought a ticket.'],
            ['didn’t need to + فعل', 'لازم نبود (و نکردی)', 'I didn’t need to wait.'],
          ],
        ),
        examples(
          ['You could have been killed!', 'می‌توانستی کشته شوی!'],
          [
            'I needn’t have studied so hard; the test was cancelled.',
            'لازم نبود این‌قدر درس بخوانم؛ امتحان لغو شد.',
          ],
          ['I went straight in. I didn’t need to wait.', 'مستقیم رفتم داخل. لازم نبود صبر کنم.'],
        ),
        tip(
          'ought',
          'بعد از **ought** همیشه **to** می‌آید: **ought to have done**. شکل «ought have» غلط است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ You ought have told me.  ✓ You ought to have told me.',
          '✗ I needn’t have went.  ✓ I needn’t have gone.',
          '✗ I could of passed.  ✓ I could have passed.',
        ),
      ),
    ],
    related: ['en-b12-should-have', 'en-b21-past-deduction'],
    sources: [S.modals],
  },
  // ---- unit 3: They say … --------------------------------------------------------------------
  {
    id: 'en-b21-passive-reporting',
    title: 'مجهولِ گزارشی: It is said that … / He is said to …',
    tagline: 'گفته می‌شود، اعتقاد بر این است',
    level: LEVEL,
    summary:
      'برای خبر و باور عمومی از فعل‌های گزارشی در مجهول استفاده می‌کنیم: **It is said / believed / thought / reported / expected that + جمله** یا **فاعل + is said / believed … + to + مصدر**. برای زمان قبلی **to have + اسم مفعول**، برای کار در جریان **to be + -ing**.',
    sections: [
      section(
        'forms',
        'دو ساختار',
        table(
          'مجهول گزارشی',
          ['ساختار', 'مثال', 'زمان'],
          [
            ['It is said that + جمله', 'It is said that he is rich.', 'هر زمانی'],
            ['فاعل + is said to + فعل', 'He is said to be rich.', 'همزمان با گزارش'],
            ['فاعل + is said to have + pp', 'He is said to have lost a fortune.', 'قبل از گزارش'],
            ['فاعل + is said to be + -ing', 'The firm is said to be losing money.', 'در جریان'],
          ],
        ),
        examples(
          [
            'It is believed that the painting is a fake.',
            'اعتقاد بر این است که این نقاشی تقلبی است.',
          ],
          ['The minister is reported to have resigned.', 'گزارش شده که وزیر استعفا داده است.'],
          [
            'The castle is believed to have been built in the twelfth century.',
            'اعتقاد بر این است که قلعه در قرن دوازدهم ساخته شده است.',
          ],
        ),
        tip(
          'کدام فعل‌ها؟',
          'say، believe، think, know, report, claim, expect, understand, consider. در متن خبری و رسمی بسیار رایج است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She is believed that she is innocent.  ✓ It is believed that she is innocent. / She is believed to be innocent.',
          '✗ He is said to had left.  ✓ He is said to have left.',
          '✗ It is said him to be rich.  ✓ He is said to be rich.',
        ),
      ),
    ],
    related: ['en-b12-reported-statements', 'en-b12-passive-modals'],
    sources: [S.passive, S.reported],
  },
  {
    id: 'en-b21-causatives',
    title: 'ساختارهای سببی: make، let، have، get، allow',
    tagline: 'چه کسی باعث می‌شود کاری انجام شود؟',
    level: LEVEL,
    summary:
      '**make / let / have + مفعول + فعل ساده** (بدون to). **get / force / allow / persuade + مفعول + to + فعل**. در مجهول make با to می‌آید (was made to wait) و let مجهول ندارد؛ به جای آن **be allowed to** می‌گوییم.',
    sections: [
      section(
        'forms',
        'کدام شکل؟',
        table(
          'ساختارهای سببی',
          ['فعل', 'ساختار', 'مثال'],
          [
            ['make', 'make + مفعول + فعل ساده', 'The teacher made us rewrite it.'],
            ['let', 'let + مفعول + فعل ساده', 'They let me stay up late.'],
            ['have', 'have + شخص + فعل ساده', 'I had the mechanic check the car.'],
            ['get', 'get + شخص + to + فعل', 'I got him to lend me his car.'],
            [
              'allow / force',
              'allow / force + مفعول + to + فعل',
              'He forced her to tell the truth.',
            ],
            [
              'مجهول',
              'be made to / be allowed to',
              'We were made to wait. / We weren’t allowed to leave.',
            ],
          ],
        ),
        examples(
          [
            'My parents never let me stay out after ten.',
            'پدر و مادرم هیچ‌وقت اجازه نمی‌دهند بعد از ده بیرون بمانم.',
          ],
          [
            'She got her brother to lend her his car.',
            'او برادرش را راضی کرد ماشینش را به او قرض بدهد.',
          ],
          [
            'Children aren’t allowed to enter without an adult.',
            'کودکان اجازه‌ی ورود بدون بزرگ‌تر را ندارند.',
          ],
        ),
        tip(
          'make و get',
          '**make** معمولاً اجبار است (مجبور کرد)، **get** معمولاً راضی کردن (کاری کرد که انجام بدهد). **have** در محل کار و خدمات رسمی‌تر است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She made me to cry.  ✓ She made me cry.',
          '✗ They let us to go.  ✓ They let us go.',
          '✗ We were let to leave.  ✓ We were allowed to leave.',
        ),
      ),
    ],
    related: ['en-b12-have-something-done', 'en-b12-reported-commands'],
    sources: [S.causative],
  },
  // ---- unit 4: What lies ahead ---------------------------------------------------------------
  {
    id: 'en-b21-future-perfect-continuous',
    title: 'آینده‌ی کامل استمراری (will have been doing)',
    tagline: 'تا آن زمان چقدر ادامه داشته؟',
    level: LEVEL,
    summary:
      '**will have been + فعل-ing** مدتِ کاری را نشان می‌دهد که تا زمانی در آینده ادامه داشته. معمولاً با **by + زمان** و **for + مدت** می‌آید. برای نتیجه‌ی تمام‌شده **will have + اسم مفعول** می‌گوییم. با فعل‌های حالتی (know، be، have) صورت ساده می‌آید.',
    sections: [
      section(
        'forms',
        'مدت یا نتیجه',
        table(
          'دو آینده‌ی کامل',
          ['شکل', 'تأکید', 'مثال'],
          [
            [
              'will have been + -ing',
              'مدت ادامه‌دار',
              'By June I will have been working here for ten years.',
            ],
            ['will have + pp', 'نتیجه‌ی تمام‌شده', 'By June I will have finished the report.'],
            [
              'will have + pp (حالتی)',
              'مدت با فعل حالتی',
              'By May we will have known each other for ten years.',
            ],
          ],
        ),
        examples(
          [
            'By the time you wake up, I will have been driving for three hours.',
            'تا تو بیدار شوی، سه ساعت است که رانندگی می‌کنم.',
          ],
          [
            'Next month they will have been married for twenty years.',
            'ماه آینده بیست سال است که ازدواج کرده‌اند.',
          ],
          ['By midnight the shop will have closed.', 'تا نیمه‌شب مغازه بسته شده است.'],
        ),
        tip(
          'be و know',
          'فعل‌های حالتی استمراری نمی‌شوند: **will have known**، **will have been** (نه will have been knowing / being).',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ By June I will be working here for ten years.  ✓ By June I will have been working here for ten years.',
          '✗ She will have been work.  ✓ She will have been working.',
          '✗ I will have been knowing him for ten years.  ✓ I will have known him for ten years.',
        ),
      ),
    ],
    related: ['en-b12-future-continuous', 'en-b21-be-to-about-to'],
    sources: [S.futurePerfect, S.aspect],
  },
  {
    id: 'en-b21-be-to-about-to',
    title: 'be to، be about to، be due to، be bound to',
    tagline: 'برنامه‌ی رسمی، فوریت، زمان‌بندی و اطمینان',
    level: LEVEL,
    summary:
      '**be to** برنامه‌ی رسمی یا دستور (The PM is to visit Rome). **be about to** چند لحظه‌ی دیگر. **be due to** طبق جدول یا برنامه. **be bound to / likely to / sure to** احتمال و اطمینان. **was to / was about to** برای آینده در گذشته.',
    sections: [
      section(
        'forms',
        'معنی‌ها',
        table(
          'آینده با be',
          ['ساختار', 'معنی', 'مثال'],
          [
            ['be to', 'برنامه‌ی رسمی، دستور', 'The president is to open the bridge.'],
            ['be about to', 'همین الان', 'The film is about to start.'],
            ['be due to', 'طبق برنامه', 'The train is due to arrive at six.'],
            ['be bound to', 'حتماً', 'She is bound to pass.'],
            ['be likely to', 'احتمالاً', 'We are likely to be late.'],
            ['was to / was about to', 'آینده در گذشته', 'I was about to say yes when it rang.'],
          ],
        ),
        examples(
          ['You are not to leave before the manager arrives.', 'قبل از آمدن مدیر نباید بروی.'],
          ['The new app is due to launch in March.', 'قرار است اپلیکیشن جدید در مارس عرضه شود.'],
          [
            'She was to become a famous doctor, but nobody knew it then.',
            'قرار بود پزشک مشهوری شود، ولی آن موقع کسی نمی‌دانست.',
          ],
        ),
        tip(
          'about to و زمان',
          '**be about to** با زمان مشخص (at six) نمی‌آید؛ برای ساعت مشخص **be due to** یا **be to** بگو.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ The film is about to start at eight.  ✓ The film is due to start at eight.',
          '✗ She is probable to win.  ✓ She is likely to win.',
          '✗ I am about leave.  ✓ I am about to leave.',
        ),
      ),
    ],
    related: ['en-b12-future-forms', 'en-b21-forecast-verbs'],
    sources: [S.future],
  },
  {
    id: 'en-b21-forecast-verbs',
    title: 'hope، expect، predict، anticipate',
    tagline: 'پیش‌بینی و انتظار؛ ساختار هر فعل',
    level: LEVEL,
    summary:
      '**hope + to / that**؛ بعد از hope مفعول + to نمی‌آید. **expect + (مفعول +) to** یا **that**. **predict + that + will** (بدون to). **anticipate + اسم یا -ing**. **look forward to + -ing**. جواب کوتاه: **I hope so / I hope not**.',
    sections: [
      section(
        'forms',
        'ساختار هر فعل',
        table(
          'فعل‌های پیش‌بینی',
          ['فعل', 'ساختار', 'مثال'],
          [
            ['hope', 'hope to + فعل / hope that + جمله', 'I’m hoping to get a promotion.'],
            ['expect', 'expect + مفعول + to + فعل', 'We expect her to arrive tomorrow.'],
            ['predict', 'predict that + will', 'Experts predict that prices will rise.'],
            [
              'anticipate',
              'anticipate + -ing / اسم',
              'We didn’t anticipate receiving so many orders.',
            ],
            ['look forward', 'look forward to + -ing', 'I’m looking forward to seeing you.'],
          ],
        ),
        examples(
          ['“Will it rain?” “I hope not.”', '«باران می‌آید؟» «امیدوارم نیاید.»'],
          [
            'We expect the new model to be available in March.',
            'انتظار داریم مدل جدید در مارس موجود باشد.',
          ],
          [
            'Analysts predict that the economy will grow next year.',
            'تحلیلگران پیش‌بینی می‌کنند اقتصاد سال آینده رشد کند.',
          ],
        ),
        tip(
          'to حرف اضافه',
          'در **look forward to** و **be used to** کلمه‌ی to حرف اضافه است، پس بعدش اسم یا -ing می‌آید.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I hope you to come.  ✓ I hope you can come. / I expect you to come.',
          '✗ I look forward to see you.  ✓ I look forward to seeing you.',
          '✗ They predict to grow.  ✓ They predict that it will grow.',
        ),
      ),
    ],
    related: ['en-b12-gerund-infinitive', 'en-b21-be-to-about-to'],
    sources: [S.future],
  },
  // ---- unit 5: On the other hand -------------------------------------------------------------
  {
    id: 'en-b21-concession',
    title: 'تضاد: although، despite، whereas، however',
    tagline: 'با اینکه …، با وجود …، در حالی که …',
    level: LEVEL,
    summary:
      '**although / even though / though + جمله**، **despite / in spite of + اسم یا -ing**، **whereas / while** برای مقایسه‌ی دو چیز متضاد، و **however / nevertheless / nonetheless** در ابتدای جمله‌ی جدید (با ویرگول بعدش). با although نمی‌شود but گفت.',
    sections: [
      section(
        'forms',
        'بعد از هر پیوند چه می‌آید؟',
        table(
          'پیوندهای تضاد',
          ['پیوند', 'بعد از آن', 'مثال'],
          [
            ['although / even though', 'جمله‌ی کامل', 'Although it was raining, we went out.'],
            ['despite / in spite of', 'اسم یا -ing', 'Despite the rain, we went out.'],
            [
              'despite the fact that',
              'جمله‌ی کامل',
              'Despite the fact that it was raining, we went out.',
            ],
            ['whereas / while', 'مقایسه‌ی دو چیز', 'Tom likes jazz, whereas Ann prefers rock.'],
            ['however / nevertheless', 'جمله‌ی جدید', 'It was raining. However, we went out.'],
          ],
        ),
        examples(
          [
            'He passed the exam despite not studying much.',
            'با وجود اینکه زیاد درس نخوانده بود، امتحان را قبول شد.',
          ],
          [
            'The tickets were expensive. Nevertheless, we decided to go.',
            'بلیت‌ها گران بودند. با این حال تصمیم گرفتیم برویم.',
          ],
          [
            'However hard she tried, she couldn’t open the door.',
            'هر قدر هم تلاش کرد، نتوانست در را باز کند.',
          ],
        ),
        tip(
          'However + صفت',
          '**However + صفت / قید + فاعل + فعل** یعنی «هر قدر هم …»: However tired he was, he kept going.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Despite it was raining, we went out.  ✓ Despite the rain, we went out. / Although it was raining, …',
          '✗ Although she was ill, but she went to work.  ✓ Although she was ill, she went to work.',
          '✗ In despite of the traffic.  ✓ In spite of the traffic. / Despite the traffic.',
        ),
      ),
    ],
    related: ['en-b21-cause-result', 'en-b21-purpose'],
    sources: [S.conjunction, S.adverbial],
  },
  {
    id: 'en-b21-cause-result',
    title: 'علت و نتیجه: because of، so … that، as a result',
    tagline: 'چون …، آن‌قدر … که …، در نتیجه …',
    level: LEVEL,
    summary:
      '**because / since / as + جمله**، **because of / due to / owing to + اسم**. نتیجه: **so + صفت + that**، **such + (a) + صفت + اسم + that**، و در شروع جمله‌ی جدید **as a result / therefore / consequently**.',
    sections: [
      section(
        'forms',
        'علت و نتیجه',
        table(
          'پیوندهای علت و نتیجه',
          ['پیوند', 'بعد از آن', 'مثال'],
          [
            ['because / since / as', 'جمله‌ی کامل', 'He stayed home because he was ill.'],
            ['because of / due to', 'اسم', 'The match was cancelled because of the snow.'],
            ['so + صفت + that', 'نتیجه', 'The soup was so hot that I couldn’t eat it.'],
            [
              'such + a + صفت + اسم + that',
              'نتیجه',
              'It was such a good film that we watched it twice.',
            ],
            [
              'as a result / consequently',
              'جمله‌ی جدید',
              'Our flight was cancelled. As a result, we stayed.',
            ],
          ],
        ),
        examples(
          [
            'She forgot her password; consequently, she couldn’t log in.',
            'رمزش را فراموش کرد؛ در نتیجه نتوانست وارد شود.',
          ],
          ['Due to a technical fault, the show was cancelled.', 'به دلیل نقص فنی، نمایش لغو شد.'],
        ),
        tip(
          'so یا such؟',
          'قبل از **صفت تنها** (بدون اسم) **so** می‌آید، قبل از **a + صفت + اسم** یا **صفت + اسم جمع / ناشمارا** می‌آید **such**.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Because the traffic, I was late.  ✓ Because of the traffic, I was late.',
          '✗ Because of he was ill.  ✓ Because he was ill.',
          '✗ It was so a nice day.  ✓ It was such a nice day.',
        ),
      ),
    ],
    related: ['en-b21-concession', 'en-b21-purpose'],
    sources: [S.adverbial, S.conjunction],
  },
  {
    id: 'en-b21-purpose',
    title: 'هدف: in order to، so that، so as not to',
    tagline: 'برای اینکه …',
    level: LEVEL,
    summary:
      '**to / in order to / so as to + فعل ساده** وقتی فاعل یکی است؛ منفی: **in order not to / so as not to**. **so that + فاعل + can / could / will / would + فعل** وقتی فاعل فرق دارد. **for + -ing** برای کاربرد یک شیء. **in case** برای احتیاط.',
    sections: [
      section(
        'forms',
        'کدام ساختار؟',
        table(
          'بیان هدف',
          ['ساختار', 'مثال', 'نکته'],
          [
            [
              '(in order / so as) to + فعل',
              'I’m learning English to get a better job.',
              'فاعل یکی است',
            ],
            ['so as not to + فعل', 'I wrote it down so as not to forget.', 'هدف منفی'],
            [
              'so that + فاعل + modal',
              'Speak slowly so that everyone can understand.',
              'فاعل جدید',
            ],
            ['for + -ing', 'A knife is a tool for cutting things.', 'کاربرد شیء'],
            ['in case + جمله', 'Take an umbrella in case it rains.', 'احتیاط'],
          ],
        ),
        examples(
          [
            'She left early so that she wouldn’t miss the train.',
            'زود رفت تا قطار را از دست ندهد.',
          ],
          [
            'We use this app for booking tickets.',
            'ما از این اپلیکیشن برای رزرو بلیت استفاده می‌کنیم.',
          ],
        ),
        tip(
          'in case ≠ if',
          '**in case** یعنی «محض احتیاط، شاید لازم شود»؛ **if** یعنی «اگر واقعاً اتفاق بیفتد».',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I called for ask the price.  ✓ I called to ask the price.',
          '✗ I left early so that I miss the bus.  ✓ I left early so that I wouldn’t miss the bus.',
          '✗ in order not forget  ✓ in order not to forget',
        ),
      ),
    ],
    related: ['en-b21-cause-result', 'en-b21-concession'],
    sources: [S.purpose],
  },
  // ---- unit 6: Walking home, I saw … ---------------------------------------------------------
  {
    id: 'en-b21-participle-clauses',
    title: 'جمله‌ی وصفی: Walking …, Having done …, Built in …',
    tagline: 'دو جمله را با یک فاعل کوتاه و روان کن',
    level: LEVEL,
    summary:
      'جمله‌ی وصفی دو کار با **یک فاعل** را فشرده می‌کند. **-ing** برای کار همزمان یا علت (Walking home, I met Tom). **Having + اسم مفعول** برای کار قبلی (Having finished, she left). **اسم مفعول** برای معنی مجهول (Built in 1880, the hotel is a museum). منفی: **Not + -ing**.',
    sections: [
      section(
        'forms',
        'سه شکل',
        table(
          'جمله‌ی وصفی',
          ['شکل', 'معنی', 'مثال'],
          [
            ['-ing', 'همزمان یا علت', 'Walking along the beach, I found a shell.'],
            ['Having + pp', 'قبل از کار اصلی', 'Having lost his keys, he waited outside.'],
            ['pp (مجهول)', 'مجهول', 'Surrounded by mountains, the village is quiet.'],
            ['Not + -ing', 'منفی', 'Not knowing the answer, I kept silent.'],
          ],
        ),
        examples(
          [
            'Having already seen the film, I didn’t want to go again.',
            'چون فیلم را قبلاً دیده بودم، نمی‌خواستم دوباره بروم.',
          ],
          [
            'After reading the instructions, he started the machine.',
            'بعد از خواندن دستورالعمل، دستگاه را روشن کرد.',
          ],
          [
            'While waiting for the bus, I met an old friend.',
            'در حالی که منتظر اتوبوس بودم، یک دوست قدیمی را دیدم.',
          ],
        ),
        tip(
          'همان فاعل',
          'فاعلِ جمله‌ی وصفی همان فاعل جمله‌ی اصلی است. «Walking home, my teacher called me» یعنی معلم پیاده می‌رفته؛ بگو **Walking home, I got a call from my teacher.**',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Having ate, we left.  ✓ Having eaten, we left.',
          '✗ Knowing not the answer, I kept silent.  ✓ Not knowing the answer, I kept silent.',
          '✗ Walking home, a dog bit me.  ✓ Walking home, I was bitten by a dog.',
        ),
      ),
    ],
    related: ['en-b21-reduced-relative', 'en-b12-gerund-infinitive'],
    sources: [S.participle, S.participial, S.dangling],
  },
  {
    id: 'en-b21-reduced-relative',
    title: 'جمله‌ی موصولی کوتاه‌شده',
    tagline: 'the man sitting there، the report written by Ann',
    level: LEVEL,
    summary:
      'جمله‌ی موصولی را می‌توان کوتاه کرد. **who / which + فعل معلوم → -ing** (the man who sits → the man sitting). **who / which + مجهول → اسم مفعول** (the cars which are made → the cars made). بعد از **the first / last / only** و after something / nothing می‌توان **to + فعل** گذاشت.',
    sections: [
      section(
        'forms',
        'سه کوتاه‌سازی',
        table(
          'جمله‌ی موصولی کوتاه‌شده',
          ['کامل', 'کوتاه‌شده', 'نکته'],
          [
            ['the man who is sitting there', 'the man sitting there', 'معلوم → -ing'],
            ['the cars that are made in Germany', 'the cars made in Germany', 'مجهول → اسم مفعول'],
            [
              'the first woman who won the prize',
              'the first woman to win the prize',
              'first / last / only → to',
            ],
            ['something that you can eat', 'something to eat', 'کاربرد → to'],
          ],
        ),
        examples(
          [
            'The students studying law must pass an exam.',
            'دانشجویانی که حقوق می‌خوانند باید امتحان بدهند.',
          ],
          ['The book lying on the table is mine.', 'کتابی که روی میز است مال من است.'],
          [
            'He was the last person to leave the building.',
            'او آخرین نفری بود که ساختمان را ترک کرد.',
          ],
        ),
        tip(
          'فعل حالتی',
          'با بعضی فعل‌های حالتی (know، like) معمولاً کوتاه نمی‌کنیم؛ می‌گوییم **people who know me**، نه people knowing me.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ The man sits there is my uncle.  ✓ The man sitting there is my uncle.',
          '✗ The cars making in Germany.  ✓ The cars made in Germany.',
          '✗ the first woman winning the prize  ✓ the first woman to win the prize',
        ),
      ),
    ],
    related: ['en-b21-participle-clauses', 'en-b12-relative-defining'],
    sources: [S.relative],
  },
  // ---- unit 7: Both, each, whole -------------------------------------------------------------
  {
    id: 'en-b21-both-either-neither',
    title: 'both، either، neither',
    tagline: 'وقتی درباره‌ی دو چیز حرف می‌زنیم',
    level: LEVEL,
    summary:
      'برای **دو** چیز: **both** (هر دو؛ فعل جمع)، **either** (هر کدام از دو؛ فعل مفرد) و **neither** (هیچ‌کدام؛ فعل مفرد). **both … and**، **either … or**، **neither … nor**. در جمله‌ی منفی بعد از not از **either** استفاده می‌کنیم، نه neither. برای بیش از دو چیز **all / any / none**.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'دو چیز',
          ['کلمه', 'معنی', 'مثال'],
          [
            ['both … and', 'هم … هم …', 'Both my parents are teachers.'],
            ['either … or', 'یا … یا …', 'You can have either the soup or the salad.'],
            ['neither … nor', 'نه … نه …', 'She speaks neither French nor Spanish.'],
            ['either of + جمع', 'هر کدام از دو', 'I don’t like either of the films.'],
            ['neither of + جمع', 'هیچ‌کدام از دو', 'Neither of the twins plays the piano.'],
          ],
        ),
        examples(
          ['“Tea or coffee?” “Either is fine.”', '«چای یا قهوه؟» «هر کدام باشد خوب است.»'],
          ['Neither of my parents is a teacher.', 'هیچ‌کدام از والدینم معلم نیستند.'],
        ),
        tip(
          'منفی دوگانه نه',
          '**Neither** خودش منفی است؛ پس **neither of them isn’t** نمی‌گوییم. در جمله‌ی منفی: **I don’t like either of them**.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I don’t know neither of them.  ✓ I don’t know either of them. / I know neither of them.',
          '✗ either … nor  ✓ either … or / neither … nor',
          '✗ Both of the answer is wrong.  ✓ Both of the answers are wrong.',
        ),
      ),
    ],
    related: ['en-b11-quantifiers', 'en-b21-each-every-whole'],
    sources: [S.determiner],
  },
  {
    id: 'en-b21-each-every-whole',
    title: 'each، every، all، whole، none',
    tagline: 'یک‌به‌یک، همگی، تمام یک چیز',
    level: LEVEL,
    summary:
      '**every + اسم مفرد** (همه به‌عنوان یک گروه)، **each (of) + اسم** (یک‌به‌یک)، **all + اسم جمع / ناشمارا** (all the guests)، **the whole + اسم مفرد** (the whole day)، **none of + جمع** (هیچ‌کدام). فاصله‌ی منظم: **every two hours**.',
    sections: [
      section(
        'forms',
        'مقایسه',
        table(
          'تعیین‌کننده‌ها',
          ['کلمه', 'بعد از آن', 'مثال'],
          [
            ['every', 'اسم مفرد', 'Every room has a sea view.'],
            ['each (of)', 'اسم مفرد / of + جمع', 'Each of the children got a present.'],
            ['all (the)', 'جمع یا ناشمارا', 'All the guests enjoyed the party.'],
            ['the whole', 'اسم مفرد', 'I spent the whole day cleaning.'],
            ['none of', 'جمع', 'None of the answers was correct.'],
            ['every + عدد', 'فاصله', 'There is a bus every two hours.'],
          ],
        ),
        examples(
          ['All the cake was eaten. / The whole cake was eaten.', 'تمام کیک خورده شد.'],
          ['None of the students was late.', 'هیچ‌یک از دانش‌آموزان دیر نکرد.'],
        ),
        tip(
          'all day و the whole day',
          'می‌گوییم **all day** یا **the whole day**، ولی نه the all day. با **of**: **the whole of the day** رسمی است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Every students have a book.  ✓ Every student has a book.',
          '✗ I spent the all day.  ✓ I spent the whole day. / I spent all day.',
          '✗ Every of the answers.  ✓ Each of the answers.',
        ),
      ),
    ],
    related: ['en-b21-both-either-neither', 'en-b11-quantifiers'],
    sources: [S.determiner],
  },
  {
    id: 'en-b21-adjective-order',
    title: 'ترتیب صفت‌ها و گروه اسمی',
    tagline: 'a lovely old Italian leather bag',
    level: LEVEL,
    summary:
      'وقتی چند صفت پشت هم می‌آیند ترتیب معمول این است: **نظر، اندازه، سن، شکل، رنگ، منشأ، جنس، کاربرد + اسم**. اسم‌هایی که صفت می‌شوند مفردند: **a twelve-hour flight**، **a winter coat**.',
    sections: [
      section(
        'forms',
        'ترتیب',
        table(
          'ترتیب صفت‌ها',
          ['جایگاه', 'نوع', 'مثال'],
          [
            ['۱', 'نظر', 'lovely، comfortable'],
            ['۲', 'اندازه', 'big، small'],
            ['۳', 'سن', 'old، new'],
            ['۴', 'شکل', 'round، square'],
            ['۵', 'رنگ', 'red، white'],
            ['۶', 'منشأ', 'Italian، German'],
            ['۷', 'جنس', 'wooden، leather'],
            ['۸', 'کاربرد', 'winter (coat)، sleeping (bag)'],
          ],
        ),
        examples(
          [
            'She bought a lovely old Italian leather bag.',
            'او یک کیف چرمی ایتالیایی قدیمی و زیبا خرید.',
          ],
          [
            'They live in a big white wooden house.',
            'آن‌ها در یک خانه‌ی چوبی سفید و بزرگ زندگی می‌کنند.',
          ],
          ['We had a twelve-hour flight.', 'ما یک پرواز دوازده‌ساعته داشتیم.'],
        ),
        tip(
          'ویرگول',
          'بین صفت‌های هم‌رده می‌توان ویرگول گذاشت (a big, heavy box)، ولی بین صفت‌هایی از رده‌های مختلف معمولاً نه (a big red box).',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ a leather black jacket  ✓ a black leather jacket',
          '✗ a three-hours flight  ✓ a three-hour flight',
          '✗ an Italian old bag  ✓ an old Italian bag',
        ),
      ),
    ],
    related: ['en-b21-articles-advanced', 'en-b21-each-every-whole'],
    sources: [S.adjOrder],
  },
  {
    id: 'en-b21-articles-advanced',
    title: 'حرف تعریف: موارد پیشرفته',
    tagline: 'the rich، the Netherlands، half an hour، What a …!',
    level: LEVEL,
    summary:
      '**the + صفت** برای گروهی از آدم‌ها (the rich، the elderly). **the** با نام کشورهای جمع و مجموعه‌ای (the Netherlands، the UK، the Alps). **a / an** از روی **صدا** انتخاب می‌شود (an hour، a university). تعجب: **What a lovely surprise!** و **such a**. در **the more …, the better …** هر دو بخش با the می‌آیند.',
    sections: [
      section(
        'forms',
        'نمونه‌ها',
        table(
          'حرف تعریف',
          ['موقعیت', 'قاعده', 'مثال'],
          [
            ['گروه آدم‌ها', 'the + صفت', 'the rich، the elderly'],
            ['کشور جمع و کوه‌های مجموعه', 'the + نام', 'the Netherlands، the Alps'],
            ['نیم و کسر', 'half an / a', 'half an hour، half a kilo'],
            ['تعجب', 'What + a/an + صفت + اسم', 'What a lovely surprise!'],
            [
              'هر چه بیشتر …',
              'the + مقایسه‌ای, the + مقایسه‌ای',
              'The more you practise, the better you get.',
            ],
          ],
        ),
        examples(
          ['We’re flying to the Netherlands.', 'به هلند پرواز می‌کنیم.'],
          ['The rich should pay more tax.', 'ثروتمندان باید مالیات بیشتری بدهند.'],
          ['He studies at a small university.', 'او در یک دانشگاه کوچک درس می‌خواند.'],
        ),
        tip(
          'a یا an؟',
          'به **صدای** کلمه‌ی بعدی نگاه کن، نه به حرف: **an hour** (h خوانده نمی‌شود)، **a university** (صدای y).',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ half a hour  ✓ half an hour',
          '✗ We’re going to Netherlands.  ✓ We’re going to the Netherlands.',
          '✗ What lovely surprise!  ✓ What a lovely surprise!',
        ),
      ),
    ],
    related: ['en-b11-articles', 'en-b21-adjective-order'],
    sources: [S.articles],
  },
  // ---- unit 8: Sort it out -------------------------------------------------------------------
  {
    id: 'en-b21-phrasal-verbs',
    title: 'افعال عبارتی: جداشدنی و جدانشدنی',
    tagline: 'turn it off، look after her، put up with it',
    level: LEVEL,
    summary:
      'فعل عبارتی = فعل + ذره. **جداشدنی**: مفعول اسم می‌تواند وسط یا آخر بیاید (turn the light off / turn off the light)، ولی **مفعول ضمیر حتماً وسط** (turn it off). **جدانشدنی**: ذره بلافاصله بعد از فعل می‌ماند (look after her). **سه‌قسمتی** هم جدانشدنی‌اند (put up with، run out of).',
    sections: [
      section(
        'forms',
        'سه گروه',
        table(
          'افعال عبارتی',
          ['گروه', 'مثال', 'ضمیر'],
          [
            ['بدون مفعول', 'The system shut down.', '—'],
            ['جداشدنی', 'back up the files / back the files up', 'back them up'],
            ['جدانشدنی', 'look into the problem', 'look into it'],
            ['سه‌قسمتی', 'put up with the noise', 'put up with it'],
          ],
        ),
        examples(
          ['Please back them up.', 'لطفاً از آن‌ها پشتیبان بگیر.'],
          ['She turned down the job offer.', 'او پیشنهاد کار را رد کرد.'],
          ['We’ve run out of paper.', 'کاغذمان تمام شده است.'],
        ),
        tip(
          'معنی تحت‌اللفظی نیست',
          'معنی فعل عبارتی را معمولاً باید حفظ کرد: **take after** (شبیه بودن) با **take off** (بلند شدن / درآوردن) فرق دارد.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Please turn off it.  ✓ Please turn it off.',
          '✗ She looks her grandmother after.  ✓ She looks after her grandmother.',
          '✗ We ran out the milk.  ✓ We ran out of the milk.',
        ),
      ),
    ],
    related: ['en-b21-collocations'],
    sources: [S.phrasal],
  },
  {
    id: 'en-b21-collocations',
    title: 'هم‌نشینی‌ها: make، do، take، get',
    tagline: 'make a decision، do research، take a break',
    level: LEVEL,
    summary:
      'بعضی فعل‌ها با بعضی اسم‌ها «هم‌نشین» هستند و جای‌گزین‌کردنشان غلط به نظر می‌رسد. **make**: ساختن و نتیجه (a decision، a mistake، a profit، progress). **do**: کار و فعالیت (research، homework، damage). **take**: گرفتن و تجربه (a break، responsibility، a risk). **get**: رسیدن و دریافت (the hang of، a promotion).',
    sections: [
      section(
        'forms',
        'نمونه‌ها',
        table(
          'هم‌نشینی‌های رایج',
          ['فعل', 'هم‌نشین‌ها', 'مثال'],
          [
            [
              'make',
              'a decision، a mistake، a profit، an effort',
              'The company made a huge profit.',
            ],
            [
              'do',
              'research، homework، business، damage',
              'She is doing research on climate change.',
            ],
            ['take', 'a break، responsibility، a risk، part in', 'We need to take responsibility.'],
            [
              'get',
              'the hang of، a promotion، in touch',
              'I finally got the hang of the software.',
            ],
            [
              'meet / keep / draw',
              'a deadline، a record، a conclusion',
              'Did you meet the deadline?',
            ],
          ],
        ),
        examples(
          ['You should take a break.', 'باید استراحت کنی.'],
          ['It’s a big decision. Make the right choice.', 'تصمیم مهمی است. انتخاب درست را بکن.'],
        ),
        tip(
          'همراه با اسم یاد بگیر',
          'هم‌نشین‌ها را همراه با اسمشان یاد بگیر (**do research**، **make progress**)، نه جدا؛ منطق ثابتی ندارند.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ He did a mistake.  ✓ He made a mistake.',
          '✗ I need to make some research.  ✓ I need to do some research.',
          '✗ You should do a break.  ✓ You should take a break.',
        ),
      ),
    ],
    related: ['en-b21-phrasal-verbs', 'en-b12-gerund-infinitive'],
    sources: [S.collocation],
  },
];
