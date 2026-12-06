import { examples, mistake, p, section, table, tip } from './build';
import type { GrammarTopic } from './schema';
import type { Source } from './sources';

const LEVEL = 'en-a1-1';

const wp = (page: string, title: string): Source => ({
  title: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${page}`,
});
const S = {
  grammar: wp('English_grammar', 'English grammar'),
  copula: wp('Copula_(linguistics)', 'Copula'),
  pronouns: wp('English_personal_pronouns', 'English personal pronouns'),
  articles: wp('English_articles', 'English articles'),
  plurals: wp('English_plurals', 'English plurals'),
  possessives: wp('English_possessive', 'English possessive'),
  simple: wp('Simple_present', 'Simple present'),
  modals: wp('English_modal_auxiliary_verbs', 'English modal auxiliary verbs'),
  interrogative: wp('Interrogative', 'Interrogative'),
  existential: wp('Existential_clause', 'Existential clause'),
  prepositions: wp('English_prepositions', 'English prepositions'),
};

/**
 * English A1.1 grammar, written in Persian for Persian speakers. The English examples are the `de`
 * field of an example (the language being learned), the Persian translation is `en`.
 */
export const EN11_TOPICS: GrammarTopic[] = [
  {
    id: 'en-be',
    title: 'am, is, are',
    tagline: 'چطور بگویم «هستم، هستی، است»؟',
    level: LEVEL,
    summary:
      'فعل **be** در انگلیسی سه شکل در زمان حال دارد: **am** (با I)، **is** (با he/she/it) و **are** (با you/we/they). جمله‌ی انگلیسی همیشه فعل می‌خواهد، حتی وقتی در فارسی فعل را می‌اندازیم.',
    sections: [
      section(
        'forms',
        'شکل‌های فعل be',
        table(
          'حال فعل be و شکل کوتاه آن.',
          ['ضمیر', 'be', 'شکل کوتاه'],
          [
            ['I', 'am', 'I’m'],
            ['you', 'are', 'you’re'],
            ['he / she / it', 'is', 'he’s, she’s, it’s'],
            ['we', 'are', 'we’re'],
            ['they', 'are', 'they’re'],
          ],
        ),
        examples(
          ['I am a student.', 'من دانشجو هستم.'],
          ['She is from Iran.', 'او (زن) اهل ایران است.'],
          ['We are happy.', 'ما خوشحالیم.'],
        ),
      ),
      section(
        'negative',
        'منفی و اشتباه‌های رایج',
        p(
          'برای منفی کردن، **not** بعد از be می‌گذاریم: I am not, he is not (isn’t), they are not (aren’t).',
        ),
        mistake(
          'مراقب باش',
          '✗ I student.  ✓ I am a student.',
          '✗ She not is tired.  ✓ She is not tired.',
          '✗ I am agree.  ✓ I agree. (agree خودش فعل است)',
        ),
        tip(
          'سن را با be می‌گویند',
          'در فارسی «بیست سال دارم» می‌گوییم، در انگلیسی I am twenty. فعل have برای سن نیست.',
        ),
      ),
    ],
    related: ['en-pronouns', 'en-questions'],
    sources: [S.copula, S.grammar],
  },
  {
    id: 'en-pronouns',
    title: 'ضمیرهای فاعلی',
    tagline: 'چرا نمی‌شود ضمیر را انداخت؟',
    level: LEVEL,
    summary:
      'ضمیرهای فاعلی انگلیسی: **I, you, he, she, it, we, they**. در فارسی شناسه‌ی فعل کار ضمیر را می‌کند، اما در انگلیسی ضمیر باید بیاید.',
    sections: [
      section(
        'list',
        'ضمیرها',
        table(
          'ضمیرهای فاعلی.',
          ['ضمیر', 'معنی', 'برای'],
          [
            ['I', 'من', 'خودم'],
            ['you', 'تو / شما', 'یک نفر یا چند نفر'],
            ['he', 'او', 'مرد'],
            ['she', 'او', 'زن'],
            ['it', 'آن', 'چیز یا حیوان'],
            ['we', 'ما', 'من و دیگران'],
            ['they', 'آن‌ها', 'چند نفر یا چند چیز'],
          ],
        ),
      ),
      section(
        'persian',
        'تفاوت با فارسی',
        p(
          'فارسی ضمیر ندارد یا کم به کار می‌برد، و «او» برای زن و مرد یکی است. انگلیسی میان **he** و **she** فرق می‌گذارد و ضمیر را همیشه می‌آورد.',
        ),
        examples(
          ['I live in Shiraz.', 'در شیراز زندگی می‌کنم.'],
          ['He is my brother. She is my sister.', 'او برادرم است. او خواهرم است.'],
          ['It is a book.', 'این یک کتاب است.'],
        ),
        mistake(
          'مراقب باش',
          '✗ Am a teacher.  ✓ I am a teacher.',
          '✗ Is my sister.  ✓ She is my sister.',
        ),
      ),
    ],
    related: ['en-be'],
    sources: [S.pronouns],
  },
  {
    id: 'en-questions',
    title: 'سؤال کردن',
    tagline: 'پرسش‌واژه‌ها و جابه‌جایی فعل',
    level: LEVEL,
    summary:
      'سؤال بله/نه با جابه‌جایی فاعل و فعل ساخته می‌شود (**Are you …?**) و پرسش‌واژه‌ها (**What, Where, Who, How old**) اول جمله می‌آیند.',
    sections: [
      section(
        'yes-no',
        'سؤال بله / نه',
        p('جمله‌ی خبری را بگیر و جای ضمیر و be را عوض کن: **You are** Sara. → **Are you** Sara?'),
        examples(
          ['Are you a student?', 'آیا دانشجو هستی؟'],
          ['Is he your brother?', 'آیا او برادر توست؟'],
        ),
      ),
      section(
        'wh',
        'پرسش‌واژه‌ها',
        table(
          'پرسش‌واژه‌های اول.',
          ['پرسش‌واژه', 'معنی', 'مثال'],
          [
            ['What', 'چه / چی', 'What’s your name?'],
            ['Where', 'کجا', 'Where are you from?'],
            ['Who', 'چه کسی', 'Who is she?'],
            ['How old', 'چند ساله', 'How old are you?'],
            ['How', 'چطور', 'How are you?'],
          ],
        ),
        mistake(
          'مراقب باش',
          '✗ You are from where?  ✓ Where are you from?',
          '✗ What your name is?  ✓ What is your name?',
        ),
      ),
    ],
    related: ['en-be', 'en-present-simple'],
    sources: [S.interrogative],
  },
  {
    id: 'en-articles',
    title: 'a, an, the',
    tagline: 'یک، آن، یا هیچ‌کدام؟',
    level: LEVEL,
    summary:
      '**a / an** یعنی «یک» و پیش از اسم مفرد شمردنی می‌آید؛ **the** برای چیز مشخص است. فارسی حرف تعریف ندارد، برای همین این بخش به تمرین نیاز دارد.',
    sections: [
      section(
        'a-an',
        'a یا an؟',
        p(
          'انتخاب به **صدای** اولِ کلمه بستگی دارد، نه به نوشتار: پیش از صدای صامت **a**، پیش از صدای مصوت **an**.',
        ),
        table(
          'a و an.',
          ['a (صامت)', 'an (مصوت)'],
          [
            ['a book', 'an apple'],
            ['a teacher', 'an engineer'],
            ['a university (صدای y)', 'an hour (h خوانده نمی‌شود)'],
          ],
        ),
      ),
      section(
        'the',
        'the و ناشناخته',
        p(
          'وقتی چیزی را اولین بار می‌گویی **a**، وقتی هر دو طرف می‌دانند کدام است **the**. با جمع و ناشمردنی‌ها a نمی‌گذاریم.',
        ),
        examples(
          ['I have a car. The car is red.', 'من یک ماشین دارم. ماشین قرمز است.'],
          ['She is a doctor.', 'او پزشک است. (شغل با a)'],
        ),
        mistake(
          'مراقب باش',
          '✗ I am student.  ✓ I am a student.',
          '✗ She has a two brothers.  ✓ She has two brothers.',
        ),
      ),
    ],
    related: ['en-plurals'],
    sources: [S.articles],
  },
  {
    id: 'en-plurals',
    title: 'جمع بستن',
    tagline: 'books، buses، children',
    level: LEVEL,
    summary:
      'جمع معمولاً با **-s** ساخته می‌شود. چند قاعده‌ی املایی و چند جمع بی‌قاعده را باید یاد گرفت. پس از عدد دو به بالا اسم همیشه جمع است.',
    sections: [
      section(
        'rules',
        'قاعده‌ها',
        table(
          'ساختن جمع.',
          ['قاعده', 'مفرد', 'جمع'],
          [
            ['معمولاً + s', 'book', 'books'],
            ['s, x, ch, sh + es', 'bus', 'buses'],
            ['صامت + y → ies', 'city', 'cities'],
            ['بی‌قاعده', 'man', 'men'],
            ['بی‌قاعده', 'child', 'children'],
            ['بی‌قاعده', 'person', 'people'],
          ],
        ),
      ),
      section(
        'numbers',
        'بعد از عدد',
        p(
          'در فارسی می‌گوییم «دو کتاب»، اما در انگلیسی باید جمع ببندی: **two books**. با one مفرد می‌ماند: one book.',
        ),
        mistake('مراقب باش', '✗ two book  ✓ two books', '✗ three child  ✓ three children'),
      ),
    ],
    related: ['en-articles'],
    sources: [S.plurals],
  },
  {
    id: 'en-possessives',
    title: 'my, your, Sara’s',
    tagline: 'مال چه کسی؟',
    level: LEVEL,
    summary:
      'صفت‌های ملکی (**my, your, his, her, its, our, their**) پیش از اسم می‌آیند. برای نام‌ها **’s** اضافه می‌کنیم. در فارسی «کتابِ من» می‌گوییم؛ در انگلیسی ترتیب برعکس است: my book.',
    sections: [
      section(
        'list',
        'صفت‌های ملکی',
        table(
          'ضمیر و صفت ملکی.',
          ['ضمیر', 'صفت ملکی', 'مثال'],
          [
            ['I', 'my', 'my mother'],
            ['you', 'your', 'your brother'],
            ['he', 'his', 'his sister'],
            ['she', 'her', 'her father'],
            ['we', 'our', 'our house'],
            ['they', 'their', 'their children'],
          ],
        ),
      ),
      section(
        'apostrophe',
        'نام‌ها و ’s',
        p(
          'برای مالکیت اسم، ’s را به صاحب اضافه کن: **Ali’s** brother، **my mother’s** name. his مال یک مرد و her مال یک زن است.',
        ),
        mistake(
          'مراقب باش',
          '✗ the brother of Ali  ✓ Ali’s brother',
          '✗ She is her mother.  ✓ She is her mother’s friend.',
        ),
        tip(
          'his / her',
          'his و her به صاحب اشاره می‌کنند، نه به چیزی که مال اوست: Sara loves her brother.',
        ),
      ),
    ],
    related: ['en-pronouns'],
    sources: [S.possessives],
  },
  {
    id: 'en-present-simple',
    title: 'زمان حال ساده',
    tagline: 'عادت‌ها و واقعیت‌ها',
    level: LEVEL,
    summary:
      'حال ساده را برای کارهای همیشگی به کار می‌بریم. فعل با **he / she / it** یک **-s** می‌گیرد. سؤال و منفی با **do / does** ساخته می‌شود.',
    sections: [
      section(
        'forms',
        'شکل فعل',
        table(
          'حال ساده‌ی فعل play.',
          ['ضمیر', 'مثبت', 'منفی', 'سؤال'],
          [
            ['I', 'play', 'don’t play', 'Do I play?'],
            ['you', 'play', 'don’t play', 'Do you play?'],
            ['he / she / it', 'plays', 'doesn’t play', 'Does she play?'],
            ['we / they', 'play', 'don’t play', 'Do they play?'],
          ],
          2,
        ),
      ),
      section(
        'spelling',
        'نکته‌های املایی',
        p(
          'بعد از s, sh, ch, o: **-es** (go → goes, watch → watches). y بعد از صامت: **-ies** (study → studies). فعل have می‌شود **has**.',
        ),
        mistake(
          'مراقب باش',
          '✗ She play tennis.  ✓ She plays tennis.',
          '✗ Does she plays?  ✓ Does she play?',
          '✗ He don’t like tea.  ✓ He doesn’t like tea.',
        ),
      ),
    ],
    related: ['en-be', 'en-can'],
    sources: [S.simple],
  },
  {
    id: 'en-can',
    title: 'can / can’t',
    tagline: 'چه کاری بلدم؟',
    level: LEVEL,
    summary:
      '**can** یعنی «می‌توانم / بلدم». پس از آن فعل ساده می‌آید، برای همه‌ی ضمیرها یک شکل دارد و سؤالش do نمی‌خواهد.',
    sections: [
      section(
        'use',
        'ساختار',
        examples(
          ['I can swim.', 'شنا بلدم.'],
          ['She can’t drive.', 'او رانندگی بلد نیست.'],
          ['Can you help me?', 'می‌توانی کمکم کنی؟'],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ He cans swim.  ✓ He can swim.',
          '✗ I can to swim.  ✓ I can swim.',
          '✗ Do you can swim?  ✓ Can you swim?',
        ),
        tip(
          'درخواست مؤدبانه',
          'Can I have a coffee, please؟ برای خواهش و اجازه هم can به کار می‌رود.',
        ),
      ),
    ],
    related: ['en-present-simple'],
    sources: [S.modals],
  },
  {
    id: 'en-would-like',
    title: 'I’d like …',
    tagline: 'مؤدبانه سفارش بده',
    level: LEVEL,
    summary:
      'برای سفارش و درخواست از **I’d like** استفاده کن، نه **I want**. برای پیشنهاد دادن **Would you like …?** می‌پرسیم.',
    sections: [
      section(
        'order',
        'سفارش دادن',
        examples(
          ['I’d like a coffee, please.', 'یک قهوه می‌خواهم، لطفاً.'],
          ['Would you like some tea?', 'کمی چای می‌خواهید؟'],
          ['Yes, please. / No, thanks.', 'بله، لطفاً. / نه، ممنون.'],
        ),
      ),
      section(
        'polite',
        'مؤدب بودن',
        p(
          '**I want** در انگلیسی مستقیم و گاهی بی‌ادبانه است. **I’d like** همان «می‌خواستم / می‌خواهم» مؤدبانه‌ی فارسی است. **please** را فراموش نکن.',
        ),
        mistake(
          'مراقب باش',
          '✗ I want a coffee.  ✓ I’d like a coffee, please.',
          '✗ Would you like to a tea?  ✓ Would you like a tea?',
        ),
      ),
    ],
    related: ['en-can'],
    sources: [S.grammar],
  },
  {
    id: 'en-there-is',
    title: 'there is / there are',
    tagline: 'در شهر چه چیزی هست؟',
    level: LEVEL,
    summary:
      'برای گفتن اینکه چیزی «وجود دارد»: **there is** با مفرد و **there are** با جمع. در فارسی «هست» می‌گوییم؛ در انگلیسی there لازم است.',
    sections: [
      section(
        'forms',
        'شکل‌ها',
        table(
          'there is و there are.',
          ['شکل', 'مفرد', 'جمع'],
          [
            ['مثبت', 'There is a park.', 'There are two banks.'],
            ['منفی', 'There isn’t a bank.', 'There aren’t any shops.'],
            ['سؤال', 'Is there a bank?', 'Are there any shops?'],
          ],
        ),
      ),
      section(
        'mistakes',
        'اشتباه‌های رایج',
        mistake(
          'مراقب باش',
          '✗ Is a park near here.  ✓ There is a park near here.',
          '✗ There is two cafés.  ✓ There are two cafés.',
        ),
        tip('any', 'در منفی و سؤال با جمع از any استفاده می‌کنیم: Are there any cafés?'),
      ),
    ],
    related: ['en-be', 'en-plurals'],
    sources: [S.existential],
  },
  {
    id: 'en-time-prepositions',
    title: 'at, on, in',
    tagline: 'حرف اضافه‌ی زمان',
    level: LEVEL,
    summary:
      'برای زمان سه حرف اضافه داریم: **at** برای ساعت، **on** برای روز و تاریخ، **in** برای ماه، فصل، سال و بخش‌های روز.',
    sections: [
      section(
        'table',
        'کدام حرف اضافه؟',
        table(
          'حرف‌های اضافه‌ی زمان.',
          ['حرف اضافه', 'برای', 'مثال'],
          [
            ['at', 'ساعت', 'at 8:00, at noon'],
            ['on', 'روز و تاریخ', 'on Monday, on 5 May'],
            ['in', 'ماه، فصل، سال، بخش‌های روز', 'in July, in winter, in the morning'],
          ],
        ),
      ),
      section(
        'exceptions',
        'استثناها',
        p(
          'چند عبارت ثابت را باید حفظ کرد: **at night**، **at the weekend** (در انگلیسی بریتانیایی)، **in the morning / afternoon / evening**.',
        ),
        mistake('مراقب باش', '✗ in Monday  ✓ on Monday', '✗ at the morning  ✓ in the morning'),
      ),
    ],
    related: ['en-present-simple'],
    sources: [S.prepositions],
  },
];
