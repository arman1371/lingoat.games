import { examples, mistake, p, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-a1-2';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  do: wp('Do-support', 'Do-support'),
  adverbs: wp('Adverbs_of_frequency', 'Adverbs of frequency'),
  prepositions: wp('English_prepositions', 'English prepositions'),
  demonstratives: wp('Demonstrative', 'Demonstrative'),
  quantifiers: wp('Quantifier_(linguistics)', 'Quantifier'),
  progressive: wp('Present_continuous', 'Present continuous'),
  have: wp('English_auxiliary_verbs', 'English auxiliary verbs'),
  pronouns: wp('English_personal_pronouns', 'English personal pronouns'),
  imperative: wp('Imperative_mood', 'Imperative mood'),
  past: wp('English_verbs', 'English verbs'),
  irregular: wp('List_of_English_irregular_verbs', 'English irregular verbs'),
  future: wp('Going-to_future', 'Going-to future'),
};

/**
 * English A1.2 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const EN12_TOPICS: GrammarTopic[] = [
  {
    id: 'en-do-does',
    title: 'do / does',
    tagline: 'منفی و سؤال در حال ساده',
    level: LEVEL,
    summary:
      'در حال ساده برای منفی و سؤال از **do / does** کمک می‌گیریم: **I don’t work. Does she work?** بعد از do/does فعل اصلی همیشه ساده است، بدون s.',
    sections: [
      section(
        'forms',
        'ساختن منفی و سؤال',
        table(
          'منفی و سؤال حال ساده.',
          ['ضمیر', 'منفی', 'سؤال'],
          [
            ['I / you / we / they', 'don’t work', 'Do you work?'],
            ['he / she / it', 'doesn’t work', 'Does she work?'],
          ],
          1,
        ),
        examples(
          ['I don’t like coffee.', 'قهوه دوست ندارم.'],
          ['Does he live in Tehran?', 'او در تهران زندگی می‌کند؟'],
          ['Yes, he does. / No, he doesn’t.', 'بله. / نه.'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ She doesn’t likes tea.  ✓ She doesn’t like tea.',
          '✗ Do she work?  ✓ Does she work?',
          '✗ You like tea?  ✓ Do you like tea? (در گفت‌وگو ممکن است، اما در نوشتار do بگذار)',
        ),
        tip(
          's فقط یک بار',
          'در جمله‌ی مثبت s روی فعل می‌آید (she works)، اما با does دیگر نمی‌آید.',
        ),
      ),
    ],
    related: ['en-present-simple', 'en-frequency-adverbs'],
    sources: [S.do],
  },
  {
    id: 'en-frequency-adverbs',
    title: 'always, often, never',
    tagline: 'قید تکرار کجای جمله می‌نشیند؟',
    level: LEVEL,
    summary:
      'قیدهای تکرار **پیش از فعل اصلی** و **بعد از be** می‌آیند: **I often walk. She is never late.**',
    sections: [
      section(
        'scale',
        'از همیشه تا هرگز',
        table(
          'قیدهای تکرار از زیاد به کم.',
          ['قید', 'معنی', 'مثال'],
          [
            ['always', 'همیشه', 'I always drink tea.'],
            ['usually', 'معمولاً', 'We usually eat at one.'],
            ['often', 'اغلب', 'He often walks.'],
            ['sometimes', 'گاهی', 'I sometimes cook.'],
            ['never', 'هرگز', 'She never smokes.'],
          ],
        ),
      ),
      section(
        'order',
        'جای قید در جمله',
        p(
          'بعد از **be** می‌آید و پیش از فعل‌های دیگر. در فارسی قید جای ثابتی ندارد، اما در انگلیسی دارد.',
        ),
        examples(
          ['He is always happy.', 'او همیشه خوشحال است.'],
          ['They never watch TV.', 'آن‌ها هرگز تلویزیون تماشا نمی‌کنند.'],
        ),
        mistake(
          'مراقب باش',
          '✗ I go always to school.  ✓ I always go to school.',
          '✗ She never is late.  ✓ She is never late.',
          '✗ I don’t never eat fish.  ✓ I never eat fish. (never خودش منفی است)',
        ),
      ),
    ],
    related: ['en-do-does', 'en-present-simple'],
    sources: [S.adverbs],
  },
  {
    id: 'en-place-prepositions',
    title: 'in, on, under, next to',
    tagline: 'چیزی کجاست؟',
    level: LEVEL,
    summary:
      'حرف‌های اضافه‌ی مکان می‌گویند چیزی کجاست: **in** (داخل)، **on** (روی)، **under** (زیر)، **next to** (کنار)، **between** (بین)، **behind** (پشت).',
    sections: [
      section(
        'list',
        'حرف‌های اضافه‌ی مکان',
        table(
          'حرف‌های اضافه‌ی مکان.',
          ['حرف اضافه', 'معنی', 'مثال'],
          [
            ['in', 'داخل', 'The keys are in the bag.'],
            ['on', 'روی (با تماس)', 'The book is on the table.'],
            ['under', 'زیر', 'The cat is under the chair.'],
            ['next to', 'کنار', 'The lamp is next to the bed.'],
            ['between', 'بین', 'The bank is between two shops.'],
            ['behind', 'پشت', 'The garden is behind the house.'],
          ],
        ),
      ),
      section(
        'persian',
        'تفاوت با فارسی',
        p(
          'فارسی برای «روی» و «در» حرف اضافه‌ی کمتری دارد؛ انگلیسی میان **in** و **on** فرق می‌گذارد: چیزی که داخل ظرف است in، چیزی که بالای سطح است on.',
        ),
        examples(
          ['The milk is in the fridge.', 'شیر در یخچال است.'],
          ['The phone is on the sofa.', 'گوشی روی مبل است.'],
        ),
        mistake('مراقب باش', '✗ The book is in the table.  ✓ The book is on the table.'),
      ),
    ],
    related: ['en-there-is', 'en-time-prepositions'],
    sources: [S.prepositions],
  },
  {
    id: 'en-demonstratives',
    title: 'this, that, these, those',
    tagline: 'این، آن، این‌ها، آن‌ها',
    level: LEVEL,
    summary:
      '**this / these** برای نزدیک و **that / those** برای دور؛ **this / that** مفرد و **these / those** جمع هستند.',
    sections: [
      section(
        'grid',
        'چهار واژه',
        table(
          'اشاره‌ی نزدیک و دور.',
          ['فاصله', 'مفرد', 'جمع'],
          [
            ['نزدیک', 'this', 'these'],
            ['دور', 'that', 'those'],
          ],
        ),
        examples(
          ['This is my coat.', 'این کت من است.'],
          ['Those shoes are expensive.', 'آن کفش‌ها گران‌اند.'],
        ),
      ),
      section(
        'agree',
        'مطابقت با اسم',
        p('اسم جمع، اشاره‌ی جمع می‌خواهد و فعل are می‌آید.'),
        mistake(
          'مراقب باش',
          '✗ This shoes are nice.  ✓ These shoes are nice.',
          '✗ That is my friends.  ✓ Those are my friends.',
        ),
      ),
    ],
    related: ['en-plurals', 'en-how-much-many'],
    sources: [S.demonstratives],
  },
  {
    id: 'en-how-much-many',
    title: 'How much / How many',
    tagline: 'قیمت و تعداد را چطور بپرسم؟',
    level: LEVEL,
    summary:
      '**How much** برای قیمت و چیزهای نشمردنی (**How much is it?**) و **How many** برای چیزهای شمردنی جمع (**How many apples?**).',
    sections: [
      section(
        'price',
        'پرسیدن قیمت',
        examples(
          ['How much is this shirt?', 'این پیراهن چند است؟'],
          ['How much are these shoes?', 'این کفش‌ها چند است؟'],
          ['It’s twenty euros.', 'بیست یورو است.'],
        ),
        p('برای مفرد **is** و برای جمع **are** می‌آید.'),
      ),
      section(
        'amount',
        'مقدار و تعداد',
        table(
          'much یا many؟',
          ['پرسش', 'برای', 'مثال'],
          [
            ['How much', 'نشمردنی', 'How much milk do you need?'],
            ['How many', 'شمردنی جمع', 'How many bags do you want?'],
          ],
        ),
        mistake('مراقب باش', '✗ How much apples?  ✓ How many apples?'),
      ),
    ],
    related: ['en-plurals', 'en-demonstratives'],
    sources: [S.quantifiers],
  },
  {
    id: 'en-present-continuous',
    title: 'am / is / are + -ing',
    tagline: 'کاری که همین الان انجام می‌شود',
    level: LEVEL,
    summary:
      'برای کاری که **الان** انجام می‌شود: **be + فعل-ing** (**I am reading. It is raining.**). حال ساده برای عادت است، حال استمراری برای همین لحظه.',
    sections: [
      section(
        'form',
        'ساخت جمله',
        table(
          'حال استمراری.',
          ['نوع', 'جمله'],
          [
            ['مثبت', 'She is cooking.'],
            ['منفی', 'She isn’t cooking.'],
            ['سؤال', 'Is she cooking?'],
          ],
        ),
        p(
          'املای -ing: بعد از e حذف می‌شود (make → making)، فعل‌های کوتاه صامت دوبار می‌گیرند (run → running).',
        ),
      ),
      section(
        'vs',
        'ساده یا استمراری؟',
        examples(
          ['I work every day.', 'من هر روز کار می‌کنم. (عادت)'],
          ['I am working now.', 'الان دارم کار می‌کنم.'],
        ),
        mistake(
          'مراقب باش',
          '✗ I reading a book.  ✓ I am reading a book.',
          '✗ It rains now.  ✓ It is raining now.',
        ),
      ),
    ],
    related: ['en-be', 'en-present-simple'],
    sources: [S.progressive],
  },
  {
    id: 'en-have-got',
    title: 'have got / has got',
    tagline: 'داشتن و دردها',
    level: LEVEL,
    summary:
      '**have got** (با I/you/we/they) و **has got** (با he/she/it) یعنی «دارم». شکل کوتاه: **I’ve got, she’s got**.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'have got.',
          ['نوع', 'جمله'],
          [
            ['مثبت', 'I’ve got a brother. / She’s got a car.'],
            ['منفی', 'I haven’t got a pen. / He hasn’t got a bike.'],
            ['سؤال', 'Have you got a pen? / Has she got a car?'],
          ],
        ),
      ),
      section(
        'body',
        'درد و بیماری',
        p('برای حال بد هم **have got** می‌آید: **I’ve got a headache.** (سردرد دارم.)'),
        examples(['He’s got a cold.', 'او سرما خورده است.'], ['Have you got a fever?', 'تب داری؟']),
        mistake('مراقب باش', '✗ She have got a cold.  ✓ She has got a cold.'),
      ),
    ],
    related: ['en-possessives', 'en-be'],
    sources: [S.have],
  },
  {
    id: 'en-object-pronouns',
    title: 'me, you, him, her …',
    tagline: 'ضمیر بعد از فعل',
    level: LEVEL,
    summary: 'بعد از فعل و حرف اضافه ضمیر **مفعولی** می‌آید: **me, you, him, her, it, us, them**.',
    sections: [
      section(
        'table',
        'فاعلی و مفعولی',
        table(
          'ضمیرهای فاعلی و مفعولی.',
          ['فاعلی', 'مفعولی'],
          [
            ['I', 'me'],
            ['you', 'you'],
            ['he', 'him'],
            ['she', 'her'],
            ['it', 'it'],
            ['we', 'us'],
            ['they', 'them'],
          ],
        ),
      ),
      section(
        'use',
        'کاربرد',
        examples(
          ['Please help me.', 'لطفاً کمکم کن.'],
          ['I like her.', 'او را دوست دارم.'],
          ['Come with us.', 'با ما بیا.'],
        ),
        mistake('مراقب باش', '✗ Call I.  ✓ Call me.', '✗ I see he.  ✓ I see him.'),
      ),
    ],
    related: ['en-pronouns', 'en-possessives'],
    sources: [S.pronouns],
  },
  {
    id: 'en-imperatives',
    title: 'امر: Turn left!',
    tagline: 'راه را بپرس و راه را نشان بده',
    level: LEVEL,
    summary:
      'امر همان **فعل ساده** است و فاعل ندارد: **Turn left. Go straight on.** منفی با **Don’t**: **Don’t run!** با **please** مؤدبانه می‌شود.',
    sections: [
      section(
        'form',
        'ساختن امر',
        examples(
          ['Turn right at the bank.', 'سر بانک به راست بپیچ.'],
          ['Don’t turn left.', 'به چپ نپیچ.'],
          ['Please come in.', 'لطفاً بیا تو.'],
        ),
      ),
      section(
        'directions',
        'راهنمایی کردن',
        table(
          'عبارت‌های راهنمایی.',
          ['عبارت', 'معنی'],
          [
            ['Go straight on', 'مستقیم برو'],
            ['Turn left / right', 'به چپ / راست بپیچ'],
            ['It’s on the corner', 'سر نبش است'],
            ['It’s opposite the park', 'روبه‌روی پارک است'],
          ],
        ),
        mistake('مراقب باش', '✗ You turn left.  ✓ Turn left.', '✗ No run!  ✓ Don’t run!'),
      ),
    ],
    related: ['en-place-prepositions', 'en-there-is'],
    sources: [S.imperative],
  },
  {
    id: 'en-was-were',
    title: 'was / were',
    tagline: 'گذشته‌ی «بودن»',
    level: LEVEL,
    summary:
      'گذشته‌ی be: **was** با I/he/she/it و **were** با you/we/they. منفی: **wasn’t / weren’t**؛ سؤال: **Was he …? Were you …?**',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'گذشته‌ی be.',
          ['ضمیر', 'گذشته'],
          [
            ['I / he / she / it', 'was'],
            ['you / we / they', 'were'],
          ],
        ),
        examples(
          ['I was at home yesterday.', 'دیروز خانه بودم.'],
          ['They weren’t tired.', 'آن‌ها خسته نبودند.'],
          ['Were you at the party?', 'در مهمانی بودی؟'],
        ),
      ),
      section(
        'time',
        'نشانه‌های زمان گذشته',
        p('**yesterday, last week, two days ago** نشانه‌ی گذشته‌اند. **ago** بعد از مدت می‌آید.'),
        mistake(
          'مراقب باش',
          '✗ I were tired.  ✓ I was tired.',
          '✗ We was at home.  ✓ We were at home.',
        ),
      ),
    ],
    related: ['en-be', 'en-past-simple'],
    sources: [S.past],
  },
  {
    id: 'en-past-simple',
    title: 'گذشته‌ی ساده',
    tagline: 'باقاعده و بی‌قاعده',
    level: LEVEL,
    summary:
      'فعل‌های باقاعده **-ed** می‌گیرند (**played**) و فعل‌های بی‌قاعده شکل خاص خودشان را دارند (**went, saw, ate**). منفی و سؤال با **did** و فعل ساده.',
    sections: [
      section(
        'regular',
        'باقاعده و بی‌قاعده',
        table(
          'چند فعل پرکاربرد.',
          ['ساده', 'گذشته'],
          [
            ['play', 'played'],
            ['watch', 'watched'],
            ['go', 'went'],
            ['see', 'saw'],
            ['eat', 'ate'],
            ['have', 'had'],
          ],
        ),
      ),
      section(
        'did',
        'منفی و سؤال',
        examples(
          ['I didn’t go to work.', 'سر کار نرفتم.'],
          ['Did you see the film?', 'فیلم را دیدی؟'],
          ['Yes, I did. / No, I didn’t.', 'بله. / نه.'],
        ),
        mistake(
          'مراقب باش',
          '✗ I didn’t went.  ✓ I didn’t go. (بعد از did فعل ساده است)',
          '✗ Did you saw him?  ✓ Did you see him?',
        ),
      ),
    ],
    related: ['en-was-were', 'en-do-does'],
    sources: [S.past, S.irregular],
  },
  {
    id: 'en-going-to',
    title: 'going to',
    tagline: 'برنامه‌ها و قصدها',
    level: LEVEL,
    summary:
      'برای برنامه‌ی آینده: **be + going to + فعل ساده** (**I’m going to cook tonight.**). منفی: **I’m not going to …**؛ سؤال: **Are you going to …?**',
    sections: [
      section(
        'form',
        'ساخت جمله',
        table(
          'going to.',
          ['نوع', 'جمله'],
          [
            ['مثبت', 'She is going to travel.'],
            ['منفی', 'We aren’t going to stay.'],
            ['سؤال', 'Are you going to come?'],
          ],
        ),
        examples(
          ['I’m going to visit my aunt.', 'می‌خواهم به دیدن خاله‌ام بروم.'],
          ['What are you going to do tomorrow?', 'فردا چه کار می‌کنی؟'],
        ),
      ),
      section(
        'invite',
        'دعوت و پاسخ',
        p(
          'برای دعوت **Would you like to …?** یا **Let’s …** به کار می‌رود. پذیرش: **Yes, I’d love to.** رد کردن: **Sorry, I can’t.**',
        ),
        mistake(
          'مراقب باش',
          '✗ I going to cook.  ✓ I am going to cook.',
          '✗ She is going to cooks.  ✓ She is going to cook.',
        ),
      ),
    ],
    related: ['en-would-like', 'en-present-continuous'],
    sources: [S.future],
  },
];
