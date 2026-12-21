import { examples, mistake, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-b1-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  conditional: wp('Conditional_sentence', 'Conditional sentence'),
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  reported: wp('Reported_speech', 'Reported speech'),
  tags: wp('Question_tag', 'Question tag'),
  gerund: wp('Gerund', 'Gerund'),
  infinitive: wp('Infinitive', 'Infinitive'),
  relative: wp('Relative_clause', 'Relative clause'),
  future: wp('Future_tense', 'Future tense'),
  passive: wp('Passive_voice', 'Passive voice'),
  causative: wp('Causative', 'Causative'),
};

/**
 * English B1.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const ENB12_TOPICS: GrammarTopic[] = [
  {
    id: 'en-b12-third-conditional',
    title: 'شرطی نوع سوم (If I had known …)',
    tagline: 'اگر آن موقع … می‌کردم، … می‌شد',
    level: LEVEL,
    summary:
      'شرطی نوع سوم درباره‌ی **گذشته‌ی خیالی** است: چیزی که اتفاق نیفتاد و نتیجه‌اش را هم نمی‌توان عوض کرد. ساختار: **If + had + اسم مفعول، would have + اسم مفعول**. بعد از if هرگز would نمی‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'دو بخش جمله',
          ['بخش', 'ساختار', 'مثال'],
          [
            ['شرط (if)', 'had + اسم مفعول', 'If I had studied,'],
            ['نتیجه', 'would have + اسم مفعول', 'I would have passed.'],
            ['منفی', 'hadn’t / wouldn’t have', 'If she hadn’t left, we wouldn’t have met.'],
          ],
        ),
        examples(
          [
            'If I had known, I would have helped you.',
            'اگر می‌دانستم (آن موقع)، به تو کمک می‌کردم.',
          ],
          [
            'She wouldn’t have missed the train if she had left earlier.',
            'اگر زودتر رفته بود، قطار را از دست نمی‌داد.',
          ],
          ['What would you have done?', 'تو چه می‌کردی؟'],
        ),
        tip(
          'ترتیب بخش‌ها',
          'می‌توانی جای دو بخش را عوض کنی: **I would have passed if I had studied.** ویرگول فقط وقتی لازم است که if اول بیاید.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ If I would have known, I would have helped.  ✓ If I had known, I would have helped.',
          '✗ If I had known, I would help.  ✓ If I had known, I would have helped. (درباره‌ی گذشته)',
          '✗ If I had went.  ✓ If I had gone. (اسم مفعول)',
        ),
      ),
    ],
    related: ['en-b12-should-have', 'en-b11-second-conditional'],
    sources: [S.conditional],
  },
  {
    id: 'en-b12-should-have',
    title: 'should have و shouldn’t have',
    tagline: 'باید می‌کردی، ولی نکردی',
    level: LEVEL,
    summary:
      '**should have + اسم مفعول** یعنی «باید می‌کردی (ولی نکردی)» و **shouldn’t have + اسم مفعول** یعنی «نباید می‌کردی (ولی کردی)». برای پشیمانی از گذشته هم **I wish / If only + had + اسم مفعول** می‌گوییم.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'سرزنش و پشیمانی',
          ['معنی', 'ساختار', 'مثال'],
          [
            ['باید می‌کردی', 'should have + اسم مفعول', 'You should have called me.'],
            ['نباید می‌کردی', 'shouldn’t have + اسم مفعول', 'I shouldn’t have said that.'],
            ['کاش …', 'I wish / If only + had + اسم مفعول', 'If only I had listened!'],
          ],
        ),
        examples(
          ['We should have left earlier.', 'باید زودتر راه می‌افتادیم.'],
          ['He shouldn’t have driven so fast.', 'نباید این‌قدر تند رانندگی می‌کرد.'],
          ['I wish I hadn’t said that.', 'کاش آن حرف را نزده بودم.'],
        ),
        tip(
          'در گفتار',
          'در گفتار **should’ve** و **shouldn’t’ve** می‌شنوی. این صدا شبیه should of است، ولی می‌نویسیم **should have**.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ You should of told me.  ✓ You should have told me.',
          '✗ You should told me.  ✓ You should have told me.',
          '✗ I wish I studied harder. (برای گذشته)  ✓ I wish I had studied harder.',
        ),
      ),
    ],
    related: ['en-b12-third-conditional', 'en-b11-wish'],
    sources: [S.modals],
  },
  {
    id: 'en-b12-reported-statements',
    title: 'نقل‌قول غیرمستقیم: یک قدم به عقب',
    tagline: 'او گفت که …',
    level: LEVEL,
    summary:
      'وقتی حرف کسی را بعداً نقل می‌کنیم و فعل گزارش **گذشته** است (said، told me)، زمان فعل معمولاً **یک قدم به عقب** می‌رود. ضمیرها و قیدهای زمان هم با دیدگاه تازه عوض می‌شوند.',
    sections: [
      section(
        'backshift',
        'تغییر زمان فعل',
        table(
          'یک قدم به عقب',
          ['حرف اصلی', 'نقل غیرمستقیم', 'مثال'],
          [
            ['am / is / are', 'was / were', '“I am tired.” → She said she was tired.'],
            ['حال ساده', 'گذشته‌ی ساده', '“I like it.” → He said he liked it.'],
            ['will / can', 'would / could', '“I will call.” → He said he would call.'],
            [
              'گذشته‌ی ساده / حال کامل',
              'had + اسم مفعول',
              '“I have finished.” → She said she had finished.',
            ],
          ],
        ),
        examples(
          ['She said that she was tired.', 'او گفت که خسته است.'],
          ['They said that they had finished.', 'آن‌ها گفتند که تمام کرده‌اند.'],
          ['He told me that he would call me.', 'او به من گفت که به من زنگ می‌زند.'],
        ),
        tip(
          'که that اختیاری است',
          'بعد از said و told me کلمه‌ی **that** را می‌توان حذف کرد: She said she was tired.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She said that she is tired yesterday.  ✓ She said that she was tired.',
          '✗ He said me that he would come.  ✓ He told me that he would come.',
          '✗ She said that I love my job. (حرف او)  ✓ She said that she loved her job.',
        ),
      ),
    ],
    related: ['en-b12-say-tell', 'en-b12-reported-questions'],
    sources: [S.reported],
  },
  {
    id: 'en-b12-say-tell',
    title: 'say یا tell؟ و تغییر قیدهای زمان',
    tagline: 'به چه کسی گفتی؟ چه وقت؟',
    level: LEVEL,
    summary:
      '**tell** همیشه مفعول شخصی می‌گیرد (told me)، **say** نه (said that …، said to me). در نقل غیرمستقیم قیدهای زمان و مکان هم عوض می‌شوند: **today → that day**، **tomorrow → the next day**، **yesterday → the day before**.',
    sections: [
      section(
        'say-tell',
        'say و tell',
        table(
          'فرق دو فعل',
          ['فعل', 'ساختار', 'مثال'],
          [
            ['say', 'say + that … / say to + کسی', 'He said that he was late. / He said to me …'],
            ['tell', 'tell + کسی + that …', 'He told me that he was late.'],
          ],
        ),
        examples(
          ['She told me she was busy.', 'او به من گفت که سرش شلوغ است.'],
          [
            'He said to the manager that the printer was broken.',
            'او به مدیر گفت که چاپگر خراب است.',
          ],
          ['Tell the truth!', 'حقیقت را بگو!'],
        ),
        tip(
          'عبارت‌های ثابت',
          'با **tell** این‌ها را می‌گوییم: tell the truth، tell a lie، tell a story، tell a secret. با **say**: say hello، say sorry.',
        ),
      ),
      section(
        'time',
        'تغییر قیدها',
        table(
          'قیدهای زمان و مکان',
          ['حرف اصلی', 'نقل غیرمستقیم'],
          [
            ['today', 'that day'],
            ['tomorrow', 'the next day / the following day'],
            ['yesterday', 'the day before / the previous day'],
            ['now', 'then'],
            ['here', 'there'],
          ],
        ),
        examples(
          [
            '“I’ll come tomorrow.” → She said she would come the next day.',
            'او گفت که روز بعد می‌آید.',
          ],
          [
            '“I saw him yesterday.” → He said he had seen him the day before.',
            'او گفت که روز قبل او را دیده بود.',
          ],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She said me that she was busy.  ✓ She told me that she was busy.',
          '✗ She told that she was busy.  ✓ She told me / She said that she was busy.',
        ),
      ),
    ],
    related: ['en-b12-reported-statements', 'en-b12-reported-commands'],
    sources: [S.reported],
  },
  {
    id: 'en-b12-reported-questions',
    title: 'سؤال نقل‌شده و سؤال غیرمستقیم',
    tagline: 'او پرسید که … / می‌توانید بگویید …؟',
    level: LEVEL,
    summary:
      'در سؤال نقل‌شده و در سؤال مؤدبانه (Could you tell me …؟) ترتیب جمله **خبری** است: **بدون do / does / did** و بدون جابه‌جایی فاعل. سؤال بله / نه با **if** یا **whether** می‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'از سؤال به نقل',
          ['سؤال مستقیم', 'نقل غیرمستقیم'],
          [
            ['Where do you live?', 'She asked where I lived.'],
            ['Are you ready?', 'He asked if / whether I was ready.'],
            ['Why did you leave?', 'They asked why I had left.'],
          ],
        ),
        examples(
          ['She asked me where I lived.', 'او از من پرسید کجا زندگی می‌کنم.'],
          ['He asked if I was ready.', 'او پرسید که آیا آماده‌ام.'],
          ['Could you tell me where the station is?', 'می‌توانید بگویید ایستگاه کجاست؟'],
        ),
        tip(
          'سؤال مؤدبانه',
          'بعد از **Could you tell me**، **Do you know**، **I wonder** و **Can you tell me** هم ترتیب خبری می‌آید: Do you know what time it opens؟ علامت سؤال فقط وقتی آخر جمله می‌آید که کل جمله سؤال باشد.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She asked me where did I live.  ✓ She asked me where I lived.',
          '✗ Could you tell me where is the bank?  ✓ Could you tell me where the bank is?',
          '✗ He asked that I was ready.  ✓ He asked if I was ready.',
        ),
      ),
    ],
    related: ['en-b12-reported-statements', 'en-b12-reported-commands'],
    sources: [S.reported],
  },
  {
    id: 'en-b12-reported-commands',
    title: 'دستور و درخواست نقل‌شده',
    tagline: 'او گفت که … را انجام بده',
    level: LEVEL,
    summary:
      'دستور و درخواست با **tell / ask / order / remind / warn / beg + مفعول + to + فعل ساده** نقل می‌شود. منفی: **not to + فعل**. بعد از مفعول -ing یا فعل ساده نمی‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'از دستور به نقل',
          ['حرف اصلی', 'نقل غیرمستقیم'],
          [
            ['“Close the window.”', 'She told me to close the window.'],
            ['“Please help me.”', 'He asked me to help him.'],
            ['“Don’t be late.”', 'He told us not to be late.'],
          ],
        ),
        examples(
          ['The doctor told me to drink more water.', 'دکتر به من گفت آب بیشتری بنوشم.'],
          [
            'The sign warned people not to touch the water.',
            'تابلو به مردم هشدار داد به آب دست نزنند.',
          ],
          ['My boss reminded me to send the report.', 'رئیسم یادآوری کرد گزارش را بفرستم.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ He told me don’t be late.  ✓ He told me not to be late.',
          '✗ She asked me closing the door.  ✓ She asked me to close the door.',
          '✗ They ordered to stop the car.  ✓ They ordered the driver to stop the car.',
        ),
      ),
    ],
    related: ['en-b12-say-tell', 'en-b12-reported-questions'],
    sources: [S.reported],
  },
  {
    id: 'en-b12-question-tags',
    title: 'Question tag',
    tagline: 'مگه نه؟ درسته؟',
    level: LEVEL,
    summary:
      'تگ سؤالی را آخر جمله می‌آوریم تا **تأیید بگیریم**. جمله‌ی **مثبت** تگ **منفی** می‌گیرد و جمله‌ی **منفی** تگ **مثبت**. تگ با همان فعل کمکی ساخته می‌شود؛ اگر فعل کمکی نبود، با do / does / did.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'چند نمونه',
          ['جمله', 'تگ', 'مثال'],
          [
            ['مثبت + be', 'منفی', 'It’s cold, isn’t it?'],
            ['منفی + فعل کمکی', 'مثبت', 'You haven’t eaten, have you?'],
            ['فعل عادی (حال)', 'do / does', 'She likes tea, doesn’t she?'],
            ['فعل عادی (گذشته)', 'did', 'He went home, didn’t he?'],
          ],
        ),
        examples(
          ['You can swim, can’t you?', 'شنا بلدی، مگه نه؟'],
          ['They don’t know, do they?', 'آن‌ها نمی‌دانند، می‌دانند؟'],
          ['Let’s go, shall we?', 'برویم، خب؟'],
        ),
        tip(
          'استثناها',
          '**I’m right, aren’t I?** (نه amn’t I). بعد از **Let’s** می‌گوییم **shall we**. بعد از دستور معمولاً **will you**: Open the window, will you؟',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ You are tired, are you?  ✓ You are tired, aren’t you?',
          '✗ She likes tea, isn’t she?  ✓ She likes tea, doesn’t she?',
          '✗ I’m late, amn’t I?  ✓ I’m late, aren’t I?',
        ),
      ),
    ],
    related: ['en-b12-so-neither'],
    sources: [S.tags],
  },
  {
    id: 'en-b12-so-neither',
    title: 'So do I و Neither do I',
    tagline: 'من هم! من هم نه!',
    level: LEVEL,
    summary:
      'برای **موافقت با جمله‌ی مثبت**: **So + فعل کمکی + فاعل** (So do I). برای **موافقت با جمله‌ی منفی**: **Neither + فعل کمکی + فاعل** (Neither can I). فعل کمکی همان فعل جمله‌ی اول است؛ برای مخالفت پاسخ کوتاه می‌دهیم.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'موافقت و مخالفت',
          ['حرف اول', 'موافقت', 'مخالفت'],
          [
            ['I love jazz.', 'So do I.', 'I don’t.'],
            ['I’ve been to Rome.', 'So have I.', 'I haven’t.'],
            ['She can’t swim.', 'Neither can I.', 'I can.'],
            ['I wasn’t tired.', 'Neither was I.', 'I was.'],
          ],
        ),
        examples(
          ['A: I was tired. B: So was I.', 'الف: من خسته بودم. ب: من هم.'],
          ['A: I don’t like spiders. B: Neither do I.', 'الف: از عنکبوت بدم می‌آید. ب: من هم.'],
          ['A: I like sushi. B: I don’t.', 'الف: سوشی دوست دارم. ب: من ندارم.'],
        ),
        tip(
          'روش کوتاه',
          'در گفتار روزمره «Me too» و «Me neither» هم می‌گویند، ولی ساختار با So / Neither در نوشتار و امتحان مهم‌تر است.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I love jazz. — Neither do I.  ✓ So do I.',
          '✗ I don’t like it. — So do I.  ✓ Neither do I.',
          '✗ I was tired. — So did I.  ✓ So was I.',
        ),
      ),
    ],
    related: ['en-b12-question-tags'],
    sources: [S.tags],
  },
  {
    id: 'en-b12-gerund-infinitive',
    title: 'فعل + -ing یا to + فعل ساده',
    tagline: 'enjoy swimming یا decide to go؟',
    level: LEVEL,
    summary:
      'بعد از بعضی فعل‌ها **-ing** می‌آید (enjoy، avoid، finish، mind، suggest، keep)، بعد از بعضی **to + فعل ساده** (decide، want، hope، plan، manage، afford، promise). بعد از **حرف اضافه** همیشه -ing می‌آید. با مفعول: **want / tell / advise / allow + مفعول + to**، ولی **make / let + مفعول + فعل ساده**.',
    sections: [
      section(
        'lists',
        'فهرست‌های مفید',
        table(
          'کدام شکل؟',
          ['بعد از فعل', 'فعل‌ها', 'مثال'],
          [
            ['-ing', 'enjoy، avoid، finish، mind، suggest، keep، consider', 'I enjoy swimming.'],
            [
              'to + ساده',
              'decide، want، hope، plan، manage، afford، promise، refuse',
              'She decided to leave.',
            ],
            [
              'حرف اضافه + -ing',
              'look forward to، interested in، good at',
              'I’m looking forward to seeing you.',
            ],
          ],
        ),
        examples(
          ['He avoids eating junk food.', 'او از خوردن خوراکی ناسالم پرهیز می‌کند.'],
          ['They managed to pass the exam.', 'آن‌ها موفق شدند امتحان را قبول شوند.'],
          [
            'The teacher made us read the text again.',
            'معلم ما را مجبور کرد متن را دوباره بخوانیم.',
          ],
          ['My parents want me to become a doctor.', 'پدر و مادرم می‌خواهند من دکتر شوم.'],
        ),
        tip(
          'to حرف اضافه یا نشانه‌ی مصدر؟',
          'در **look forward to**، **be used to** و **object to** کلمه‌ی to **حرف اضافه** است، پس بعدش -ing می‌آید: I look forward to meeting you.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I enjoy to read.  ✓ I enjoy reading.',
          '✗ She decided going home.  ✓ She decided to go home.',
          '✗ He made me to laugh.  ✓ He made me laugh.',
        ),
      ),
    ],
    related: ['en-b12-stop-remember'],
    sources: [S.gerund, S.infinitive],
  },
  {
    id: 'en-b12-stop-remember',
    title: 'stop، remember و try',
    tagline: 'با -ing یا to معنی فرق می‌کند',
    level: LEVEL,
    summary:
      'چند فعل هم -ing و هم to می‌گیرند ولی **معنی متفاوت** دارند. **stop + -ing** یعنی «دست کشیدن»، **stop + to** یعنی «ایستادن تا کاری بکنیم». **remember + to** یعنی «یادت باشد انجام بدهی»، **remember + -ing** یعنی «خاطره‌ی کاری که کردی». **try + to** یعنی «تلاش کردن»، **try + -ing** یعنی «امتحان کردن».',
    sections: [
      section(
        'meaning',
        'تفاوت معنی',
        table(
          'دو شکل، دو معنی',
          ['فعل', '+ -ing', '+ to'],
          [
            [
              'stop',
              'I stopped smoking. (ترک کردم)',
              'I stopped to smoke. (ایستادم تا سیگار بکشم)',
            ],
            [
              'remember',
              'I remember meeting him. (یادم است دیدمش)',
              'Remember to lock the door. (یادت باشد قفل کنی)',
            ],
            ['forget', 'I’ll never forget seeing it.', 'I forgot to call her. (زنگ نزدم)'],
            ['try', 'Try adding some salt. (امتحان کن)', 'I tried to lift it. (تلاش کردم)'],
          ],
        ),
        examples(
          ['We stopped to have a coffee.', 'ایستادیم تا قهوه‌ای بخوریم.'],
          ['I remember seeing him at the party.', 'یادم است او را در مهمانی دیدم.'],
          ['Why don’t you try doing yoga?', 'چرا یوگا را امتحان نمی‌کنی؟'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I stopped to smoke last year. (می‌خواهی بگویی ترک کردی)  ✓ I stopped smoking last year.',
          '✗ Remember locking the door when you leave.  ✓ Remember to lock the door when you leave.',
          '✗ I’m trying finishing the report.  ✓ I’m trying to finish the report.',
        ),
      ),
    ],
    related: ['en-b12-gerund-infinitive'],
    sources: [S.gerund, S.infinitive],
  },
  {
    id: 'en-b12-relative-defining',
    title: 'جمله‌ی موصولی محدودکننده',
    tagline: 'مردی که …، جایی که …',
    level: LEVEL,
    summary:
      'جمله‌ی موصولی یعنی توضیح درباره‌ی یک اسم. **who / that** برای آدم، **which / that** برای چیز، **whose** برای مالکیت، **where** برای مکان و **when** برای زمان. جمله‌ی محدودکننده **بدون ویرگول** است و برای مشخص کردن اسم لازم است.',
    sections: [
      section(
        'forms',
        'کلمه‌های ربط',
        table(
          'چه کسی یا چه چیزی؟',
          ['کلمه', 'برای', 'مثال'],
          [
            ['who / that', 'آدم', 'The man who lives next door is an architect.'],
            ['which / that', 'چیز', 'The castle which was built in 1200 is beautiful.'],
            ['whose', 'مالکیت', 'That’s the woman whose car was stolen.'],
            ['where', 'مکان', 'I love the village where my grandparents live.'],
            ['when', 'زمان', 'I remember the day when we met.'],
          ],
        ),
        examples(
          [
            'The guide who showed us the castle was funny.',
            'راهنمایی که قلعه را نشانمان داد بامزه بود.',
          ],
          ['The photos which I took in Rome are great.', 'عکس‌هایی که در رم گرفتم عالی‌اند.'],
        ),
        tip(
          'حذف ضمیر',
          'اگر ضمیر موصولی **مفعول** جمله‌ی موصولی باشد، می‌توان حذفش کرد: The book (which) I bought is great. اگر **فاعل** باشد، نمی‌توان: The man who lives here is rich.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ The girl which sits next to me is Maria.  ✓ The girl who sits next to me is Maria.',
          '✗ That’s the man who car was stolen.  ✓ That’s the man whose car was stolen.',
          '✗ The village who I grew up is small.  ✓ The village where I grew up is small.',
        ),
      ),
    ],
    related: ['en-b12-relative-nondefining'],
    sources: [S.relative],
  },
  {
    id: 'en-b12-relative-nondefining',
    title: 'جمله‌ی موصولی توضیحی (با ویرگول)',
    tagline: 'اطلاعات اضافه بین دو ویرگول',
    level: LEVEL,
    summary:
      'جمله‌ی موصولی توضیحی **اطلاعات اضافه** می‌دهد و اسم بدون آن هم مشخص است. آن را **بین دو ویرگول** می‌نویسیم و فقط با **who، which، whose، where** می‌سازیم: **that نمی‌آید** و ضمیر را نمی‌توان حذف کرد.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'محدودکننده یا توضیحی؟',
          ['نوع', 'ویرگول', 'مثال'],
          [
            [
              'محدودکننده',
              'ندارد',
              'The brother who lives in Berlin is a teacher. (چند برادر دارم)',
            ],
            ['توضیحی', 'دارد', 'My brother, who lives in Berlin, is a teacher. (یک برادر دارم)'],
          ],
        ),
        examples(
          [
            'The Eiffel Tower, which is in Paris, is famous.',
            'برج ایفل که در پاریس است معروف است.',
          ],
          [
            'We visited Rome, where we saw the Colosseum.',
            'به رم رفتیم، جایی که کولوسئوم را دیدیم.',
          ],
          [
            'He passed the test, which surprised everyone.',
            'او در آزمون قبول شد، که همه را غافلگیر کرد.',
          ],
        ),
        tip(
          'which برای کل جمله',
          'در جمله‌ی توضیحی **which** می‌تواند کل جمله‌ی قبل را توضیح بدهد: She won the prize, **which** made her family proud.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ My sister, that lives in Rome, is a nurse.  ✓ My sister, who lives in Rome, is a nurse.',
          '✗ The tower, I visited last year, is old.  ✓ The tower, which I visited last year, is old.',
          '✗ My uncle who, lives in Rome, is a chef.  ✓ My uncle, who lives in Rome, is a chef.',
        ),
      ),
    ],
    related: ['en-b12-relative-defining'],
    sources: [S.relative],
  },
  {
    id: 'en-b12-future-forms',
    title: 'will، going to و حال استمراری برای آینده',
    tagline: 'تصمیم لحظه‌ای، قصد یا قرار؟',
    level: LEVEL,
    summary:
      '**will** برای تصمیم لحظه‌ای، قول و پیش‌بینی نظری. **be going to** برای قصدی که از قبل داری و برای پیش‌بینی بر پایه‌ی نشانه‌ی فعلی. **حال استمراری** برای قرار قطعی با زمان و مکان معین.',
    sections: [
      section(
        'compare',
        'مقایسه',
        table(
          'سه شکل آینده',
          ['شکل', 'کاربرد', 'مثال'],
          [
            ['will', 'تصمیم همین لحظه، قول، نظر', 'It’s hot. I’ll open the window.'],
            ['be going to', 'قصد از پیش، نشانه', 'Look at the clouds! It’s going to rain.'],
            ['am / is / are + -ing', 'قرار قطعی', 'I’m meeting Sara at six tomorrow.'],
          ],
        ),
        examples(
          [
            'I’ve saved some money. I’m going to buy a laptop.',
            'مقداری پول پس‌انداز کرده‌ام. می‌خواهم لپ‌تاپ بخرم.',
          ],
          ['I think she’ll pass the exam.', 'فکر می‌کنم او در آزمون قبول می‌شود.'],
          ['They’re flying to Rome on Friday.', 'آن‌ها جمعه به رم پرواز می‌کنند.'],
        ),
        tip(
          'اگر شک داری',
          'برای قرارهایی که بلیت، رزرو یا ساعت دقیق دارند **حال استمراری** بگو. برای برنامه‌ی ثابت (قطار، کلاس) هم حال ساده مجاز است: The train leaves at nine.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I will meet him tomorrow at six. (قرار قطعی)  ✓ I’m meeting him tomorrow at six.',
          '✗ It will rain! (نشانه‌ی ابر سیاه)  ✓ It’s going to rain!',
          '✗ I’m going buy a car.  ✓ I’m going to buy a car.',
        ),
      ),
    ],
    related: ['en-b12-future-continuous', 'en-b12-time-clauses'],
    sources: [S.future],
  },
  {
    id: 'en-b12-future-continuous',
    title: 'آینده‌ی استمراری و آینده‌ی کامل',
    tagline: 'این موقع فردا … / تا آن وقت …',
    level: LEVEL,
    summary:
      '**will be + فعل-ing** کاری را می‌گوید که در لحظه‌ی معینی از آینده **در جریان** است. **will have + اسم مفعول** کاری را می‌گوید که **تا زمان معینی** در آینده **تمام شده** است (با **by** + زمان).',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'دو زمان آینده',
          ['زمان', 'ساختار', 'مثال'],
          [
            ['آینده‌ی استمراری', 'will be + -ing', 'This time tomorrow I’ll be lying on a beach.'],
            ['آینده‌ی کامل', 'will have + اسم مفعول', 'By June she will have finished her degree.'],
          ],
        ),
        examples(
          ['Don’t call at eight. I’ll be having dinner.', 'ساعت هشت زنگ نزن. دارم شام می‌خورم.'],
          ['In ten years I’ll be living by the sea.', 'ده سال دیگر کنار دریا زندگی می‌کنم.'],
          ['By the time you arrive, we’ll have cooked.', 'تا شما برسید، ما پخته‌ایم.'],
        ),
        tip(
          'نشانه‌ها',
          'با **this time tomorrow / next week / at eight** معمولاً **will be -ing**. با **by + زمان / by the time** معمولاً **will have + اسم مفعول**.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ By June she will finish her degree. (تا آن وقت تمام شده)  ✓ By June she will have finished her degree.',
          '✗ This time tomorrow I will lying on a beach.  ✓ This time tomorrow I will be lying on a beach.',
          '✗ She will has finished.  ✓ She will have finished.',
        ),
      ),
    ],
    related: ['en-b12-future-forms', 'en-b12-time-clauses'],
    sources: [S.future],
  },
  {
    id: 'en-b12-time-clauses',
    title: 'جمله‌ی زمانی آینده',
    tagline: 'وقتی برسم، همین‌که تمام شد',
    level: LEVEL,
    summary:
      'بعد از **when، as soon as، until، before، after، while** و **if**، برای آینده **حال ساده** می‌آید، نه will. will فقط در **جمله‌ی اصلی** می‌آید.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'جمله‌ی اصلی و جمله‌ی زمانی',
          ['جمله‌ی اصلی', 'کلمه‌ی ربط + حال ساده'],
          [
            ['I’ll call you', 'as soon as I get home.'],
            ['We won’t start', 'until everyone arrives.'],
            ['She’ll be thrilled', 'when she hears the news.'],
            ['We’ll stay at home', 'if it rains.'],
          ],
        ),
        examples(
          ['Before you finish, check your answers.', 'پیش از آن‌که تمام کنی، جواب‌ها را بررسی کن.'],
          ['I’ll text you when I arrive.', 'وقتی برسم برایت پیام می‌دهم.'],
        ),
        tip(
          'حال کامل',
          'اگر کار باید **پیش از** کار دیگر **تمام شده باشد**، حال کامل هم می‌گوییم: I’ll call you when I have finished.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I’ll call you when I will arrive.  ✓ I’ll call you when I arrive.',
          '✗ If it will rain, we’ll stay in.  ✓ If it rains, we’ll stay in.',
          '✗ We’ll wait until he will come.  ✓ We’ll wait until he comes.',
        ),
      ),
    ],
    related: ['en-b12-future-forms', 'en-b12-future-continuous'],
    sources: [S.future],
  },
  {
    id: 'en-b12-passive-modals',
    title: 'مجهول با فعل‌های کمکی و مجهول استمراری',
    tagline: 'باید تعمیر شود، دارد تعمیر می‌شود',
    level: LEVEL,
    summary:
      'مجهول با فعل کمکی: **modal + be + اسم مفعول** (must be repaired). برای گذشته: **modal + have been + اسم مفعول** (should have been sent). برای کاری که **همین الان در جریان** است: **am / is / are being + اسم مفعول**.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'مجهول در سه حالت',
          ['حالت', 'ساختار', 'مثال'],
          [
            ['حال / آینده', 'modal + be + اسم مفعول', 'The screen must be repaired.'],
            ['گذشته', 'modal + have been + اسم مفعول', 'The invoice should have been sent.'],
            ['در حال انجام', 'am / is / are being + اسم مفعول', 'My car is being repaired.'],
          ],
        ),
        examples(
          [
            'This machine can only be fixed by an expert.',
            'این دستگاه را فقط یک متخصص می‌تواند تعمیر کند.',
          ],
          ['The leak has to be stopped immediately.', 'نشتی باید فوراً بسته شود.'],
          ['Your order is being prepared.', 'سفارش شما در حال آماده شدن است.'],
        ),
        tip(
          'فاعل را بگو یا نه؟',
          'مجهول را وقتی می‌گوییم که **انجام‌دهنده مهم نیست** یا معلوم است. اگر مهم باشد، با **by** می‌آید: fixed by an expert.',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ The window can fixed.  ✓ The window can be fixed.',
          '✗ The invoice should be sent yesterday.  ✓ The invoice should have been sent yesterday.',
          '✗ My car is repairing now.  ✓ My car is being repaired now.',
        ),
      ),
    ],
    related: ['en-b12-have-something-done', 'en-b11-passive'],
    sources: [S.passive, S.modals],
  },
  {
    id: 'en-b12-have-something-done',
    title: 'have / get something done',
    tagline: 'کارم را دیگری انجام می‌دهد',
    level: LEVEL,
    summary:
      '**have (یا get) + مفعول + اسم مفعول** یعنی کاری را **کس دیگری برای ما** انجام می‌دهد: I’m having my car repaired. همین ساختار گاهی **تجربه‌ی بد** را هم می‌گوید: She had her phone stolen.',
    sections: [
      section(
        'forms',
        'ساختار',
        table(
          'خودم یا دیگری؟',
          ['معنی', 'جمله'],
          [
            ['خودم انجام می‌دهم', 'I cut my hair.'],
            ['دیگری انجام می‌دهد', 'I had my hair cut.'],
            ['تجربه‌ی بد', 'He had his wallet stolen.'],
          ],
        ),
        examples(
          ['I’m going to have my car repaired tomorrow.', 'فردا ماشینم را تعمیر می‌دهم.'],
          ['We’re getting the roof repaired.', 'داریم بام را تعمیر می‌دهیم.'],
          ['He has his suit dry-cleaned every month.', 'او هر ماه کتش را خشک‌شویی می‌دهد.'],
        ),
        tip(
          'have یا get؟',
          '**get** غیررسمی‌تر است: I got my phone fixed. در پرسش و منفی با **do / did** ساخته می‌شود: Where do you have your hair cut؟',
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ I had cut my hair at the salon.  ✓ I had my hair cut at the salon.',
          '✗ I’m having my car repair.  ✓ I’m having my car repaired.',
          '✗ She makes her hair cut.  ✓ She has her hair cut.',
        ),
      ),
    ],
    related: ['en-b12-passive-modals', 'en-b11-passive'],
    sources: [S.causative],
  },
];
