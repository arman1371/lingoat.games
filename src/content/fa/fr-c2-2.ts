import type { Dict } from './translate';

/** Persian meanings and explanations for the French C2.2 pack (English → Persian, see translate.ts). */
const frC22: Dict = {
  // fromRef
  'The art world': 'دنیای هنر',
  'Judging a work': 'قضاوت دربارهٔ یک اثر',
  'In court': 'در دادگاه',
  Proverbs: 'ضرب‌المثل‌ها',
  timeless: 'جاودانه',
  rhyme: 'قافیه',
  'building site': 'کارگاه ساختمانی',
  'public prosecutor': 'دادستان',
  acquittal: 'تبرئه',
  compensation: 'غرامت، جبران خسارت',
  copyright: 'حق نشر (کپی‌رایت)',
  crowdfunding: 'تأمین مالی جمعی',
  'civil society': 'جامعهٔ مدنی',
  'election campaign': 'مبارزهٔ انتخاباتی',
  coalition: 'ائتلاف',
  'Behind the exhibition': 'پشت نمایشگاه',
  'Hear the critics': 'حرف منتقدان را بشنوید',
  'Critic’s memory': 'حافظهٔ منتقد',
  'Match each judgement with its meaning.': 'هر قضاوت را با معنایش جور کنید.',
  'Spell it': 'هجی کنید',
  retrospective: 'نمایشگاه گذشته‌نگر',
  plot: 'داستان، خط داستانی',
  'Match each legal term with its meaning.': 'هر اصطلاح حقوقی را با معنایش جور کنید.',
  'Hear the debate': 'بحث را بشنوید',
  'membership fee': 'حق عضویت',
  'At the office': 'در دفتر',

  // units & grammar overviews
  'Talk about exhibitions, judge a work and describe it with present participles':
    'دربارهٔ نمایشگاه‌ها صحبت کنید، اثری را نقد کنید و آن را با وجه وصفی حال توصیف کنید',
  'Talk and write about exhibitions, collections and the art market':
    'دربارهٔ نمایشگاه‌ها، مجموعه‌ها و بازار هنر صحبت کنید و بنویسید',
  'Judge a work with precise, nuanced adjectives and verbs':
    'اثری را با صفت‌ها و فعل‌های دقیق و ظریف نقد کنید',
  'Tell the participe présent, the gérondif and the adjectif verbal apart':
    'تفاوت participe présent، gérondif و adjectif verbal را تشخیص دهید',
  'Participe présent (-ant): invariable, keeps its object: des visiteurs admirant la toile.':
    'Participe présent (-ant): تغییرناپذیر است و مفعول خود را حفظ می‌کند: des visiteurs admirant la toile.',
  'Gérondif (en + -ant): how or when, same subject as the main verb: en copiant les maîtres.':
    'Gérondif (en + -ant): چگونگی یا زمان را بیان می‌کند و فاعل آن با فعل اصلی یکی است: en copiant les maîtres.',
  'Adjectif verbal: agrees like an adjective: des couleurs éclatantes.':
    'Adjectif verbal: مانند صفت مطابقت می‌کند: des couleurs éclatantes.',
  'Spelling pairs: provoquant / provocant, fatiguant / fatigant, différant / différent.':
    'جفت‌های املایی: provoquant / provocant، fatiguant / fatigant، différant / différent.',
  'Talk about books and the stage, and get the past participle agreement right':
    'دربارهٔ کتاب‌ها و صحنهٔ تئاتر صحبت کنید و مطابقت صفت مفعولی را درست به کار ببرید',
  'Talk about publishing, plots and narrators': 'دربارهٔ نشر، پیرنگ‌ها و راویان صحبت کنید',
  'Describe a play, its cast and what happens behind the scenes':
    'یک نمایشنامه، بازیگران آن و اتفاقات پشت صحنه را توصیف کنید',
  'Agree the past participle correctly in the hard cases':
    'مطابقت صفت مفعولی را در موارد دشوار درست انجام دهید',
  'With être the participle agrees with the subject; with avoir only with a direct object before it.':
    'با être صفت مفعولی با فاعل مطابقت می‌کند؛ با avoir فقط زمانی که مفعول مستقیم پیش از آن بیاید.',
  'Reflexive verbs: elle s’est levée, but elle s’est lavé les mains.':
    'فعل‌های انعکاسی: elle s’est levée، اما elle s’est lavé les mains.',
  'Invariable: faire + infinitive, en (quantity), dû/pu before an infinitive, measure verbs.':
    'تغییرناپذیر: faire + مصدر، en (مقدار)، dû/pu پیش از مصدر، و فعل‌های اندازه‌گیری.',
  'The book world': 'دنیای کتاب',
  'On and behind the stage': 'روی صحنه و پشت صحنه',
  'Talk about films and live shows, and use the passive and its alternatives':
    'دربارهٔ فیلم‌ها و اجراهای زنده صحبت کنید و مجهول و جایگزین‌های آن را به کار ببرید',
  'Talk about making a film, its language and a night at the cinema or the theatre':
    'دربارهٔ ساخت فیلم، زبان سینما و شبی در سینما یا تئاتر صحبت کنید',
  'Form the passive in every tense and choose between par and de':
    'ساختار مجهول را در همهٔ زمان‌ها بسازید و میان par و de انتخاب کنید',
  'Avoid the passive with on, a pronominal verb or se faire + infinitive':
    'با on، فعل ضمیری یا se faire + مصدر از مجهول پرهیز کنید',
  'The passive: être + past participle, the participle agrees with the subject.':
    'مجهول: être + صفت مفعولی، و صفت مفعولی با فاعل مطابقت می‌کند.',
  'The agent: par (an action) or de (feelings, description).':
    'کنندهٔ کار: par (برای عمل) یا de (برای احساسات و توصیف).',
  'Alternatives: on + active verb, se vendre (pronominal passive), se faire + infinitive, the impersonal il a été décidé de.':
    'جایگزین‌ها: on + فعل معلوم، se vendre (مجهول ضمیری)، se faire + مصدر، و ساختار غیرشخصی il a été décidé de.',
  'Making a film': 'ساخت فیلم',
  'Film language and live performance': 'زبان سینما و اجرای زنده',
  'Talk about heritage, history and the French-speaking world with complex relatives':
    'دربارهٔ میراث فرهنگی، تاریخ و جهان فرانسوی‌زبان با ضمیرهای موصولی مرکب صحبت کنید',
  'Talk about monuments, excavations and how a country protects its heritage':
    'دربارهٔ بناهای تاریخی، کاوش‌های باستان‌شناسی و شیوهٔ حفاظت کشور از میراثش صحبت کنید',
  'Discuss history, memory and the French-speaking world':
    'دربارهٔ تاریخ، حافظهٔ جمعی و جهان فرانسوی‌زبان گفت‌وگو کنید',
  'Choose between dont, où, lequel (and its contractions) and ce dont':
    'میان dont، où، lequel (و شکل‌های ادغام‌شدهٔ آن) و ce dont انتخاب کنید',
  'dont replaces de + noun: la cathédrale dont nous parlons.':
    'dont جایگزین de + اسم می‌شود: la cathédrale dont nous parlons.',
  'Preposition + lequel/laquelle/lesquels, with auquel and duquel: le château dans lequel il habite.':
    'حرف اضافه + lequel/laquelle/lesquels، همراه با auquel و duquel: le château dans lequel il habite.',
  'where dont is impossible: au bout de laquelle, au pied desquels.':
    'جاهایی که dont ممکن نیست: au bout de laquelle، au pied desquels.',
  'ce dont, ce que, ce qui and où for time and place.':
    'ce dont، ce que، ce qui و همچنین où برای زمان و مکان.',
  'Heritage sites': 'محوطه‌های میراث فرهنگی',
  'History and the French-speaking world': 'تاریخ و جهان فرانسوی‌زبان',
  'Talk about courts, rights and contracts, and master the finer points of negation':
    'دربارهٔ دادگاه‌ها، حقوق و قراردادها صحبت کنید و بر نکته‌های ظریف نفی مسلط شوید',
  'Follow and describe a trial, from the investigation to the appeal':
    'روند دادرسی را از تحقیقات تا تجدیدنظر دنبال و توصیف کنید',
  'Talk about contracts, disputes and claims':
    'دربارهٔ قراردادها، اختلاف‌های حقوقی و مطالبات صحبت کنید',
  'Use ne … que, ni … ni, the negative pronouns and ne on its own':
    'از ne … que، ni … ni، ضمیرهای منفی و ne به‌تنهایی استفاده کنید',
  'ne … que (only) and ne … ni … ni (neither … nor).': 'ne … que (فقط) و ne … ni … ni (نه … نه).',
  'personne, rien and aucun as subjects: personne n’a parlé.':
    'personne، rien و aucun در نقش فاعل: personne n’a parlé.',
  'ne alone in formal French (je ne puis, il ne cesse de) and the explétif ne (plus grave que je ne pensais).':
    'ne به‌تنهایی در فرانسوی رسمی (je ne puis، il ne cesse de) و ne زینتی (plus grave que je ne pensais).',
  'pas de after a negation: je n’ai pas de preuve.': 'pas de پس از نفی: je n’ai pas de preuve.',
  'Rights, disputes and contracts': 'حقوق، اختلاف‌ها و قراردادها',
  'Read the press, question sources and report news with the right distance':
    'مطبوعات را بخوانید، منابع را به چالش بکشید و خبرها را با فاصله‌گذاری مناسب گزارش دهید',
  'Talk about newspapers, journalists and how news is made':
    'دربارهٔ روزنامه‌ها، روزنامه‌نگاران و چگونگی تهیهٔ خبر صحبت کنید',
  'Discuss freedom of expression, rumours and misinformation':
    'دربارهٔ آزادی بیان، شایعه‌ها و اطلاعات نادرست گفت‌وگو کنید',
  'Report unconfirmed news with the conditional of reserve and markers of distance':
    'خبرهای تأییدنشده را با شرطیِ احتیاط و نشانگرهای فاصله‌گذاری گزارش دهید',
  'The conditional of reserve (conditionnel journalistique): le ministre aurait démissionné.':
    'شرطیِ احتیاط (conditionnel journalistique): le ministre aurait démissionné.',
  'Source markers: selon, d’après, à en croire.': 'نشانگرهای منبع: selon، d’après، à en croire.',
  'Distance markers: soi-disant, prétendument, apparemment.':
    'نشانگرهای فاصله‌گذاری: soi-disant، prétendument، apparemment.',
  'Press and news': 'مطبوعات و خبرها',
  'Freedom, opinion and misinformation': 'آزادی، عقیده و اطلاعات نادرست',
  'Talk about associations and civic life, and use the infinitive with precision':
    'دربارهٔ انجمن‌ها و زندگی مدنی صحبت کنید و مصدر را با دقت به کار ببرید',
  'Describe how an association works and what volunteers do':
    'توصیف کنید یک انجمن چگونه کار می‌کند و داوطلبان چه می‌کنند',
  'Discuss petitions, consultations and civic participation':
    'دربارهٔ کارزارهای امضا، مشورت‌های مردمی و مشارکت مدنی گفت‌وگو کنید',
  'Use the past infinitive and the infinitive after avant de, après, pour, sans and de peur de':
    'از مصدر ماضی و مصدر پس از avant de، après، pour، sans و de peur de استفاده کنید',
  'The past infinitive: après avoir signé, après être arrivés.':
    'مصدر ماضی: après avoir signé، après être arrivés.',
  'Prepositions with the infinitive: avant de, pour, sans, afin de, de peur de.':
    'حروف اضافه با مصدر: avant de، pour، sans، afin de، de peur de.',
  'The negative infinitive: ne pas avoir signé, pour ne pas perdre.':
    'مصدر منفی: ne pas avoir signé، pour ne pas perdre.',
  'Same subject in both clauses: otherwise use a conjunction.':
    'فاعل یکسان در هر دو بند: در غیر این صورت از حرف ربط استفاده کنید.',
  'Associations and volunteering': 'انجمن‌ها و کار داوطلبانه',
  'Civil society and democratic life': 'جامعهٔ مدنی و حیات دموکراتیک',
  'Discuss climate, energy and nature, and make verbs agree after quantifiers':
    'دربارهٔ اقلیم، انرژی و طبیعت گفت‌وگو کنید و مطابقت فعل را پس از کمیت‌سنج‌ها رعایت کنید',
  'Explain climate change, energy choices and their effects':
    'تغییرات اقلیمی، انتخاب‌های انرژی و پیامدهای آن‌ها را توضیح دهید',
  'Describe biodiversity, resources and protection measures':
    'تنوع زیستی، منابع طبیعی و اقدام‌های حفاظتی را توصیف کنید',
  'Make the verb agree after la plupart, un grand nombre de, plus d’un and with tout':
    'فعل را پس از la plupart، un grand nombre de، plus d’un و همراه با tout درست مطابقت دهید',
  'La plupart des / bon nombre de / un grand nombre de + plural noun: plural verb.':
    'La plupart des / bon nombre de / un grand nombre de + اسم جمع: فعل جمع.',
  'La plupart du + singular noun: singular verb; la plupart alone: plural.':
    'La plupart du + اسم مفرد: فعل مفرد؛ la plupart به‌تنهایی: جمع.',
  'Plus d’un: singular verb. Collectives (une foule de…): singular or plural.':
    'Plus d’un: فعل مفرد. اسم‌های جمع (une foule de…): مفرد یا جمع.',
  'Tout as adjective, pronoun and adverb: tout petit, toutes petites.':
    'Tout در نقش صفت، ضمیر و قید: tout petit، toutes petites.',
  'Biodiversity and resources': 'تنوع زیستی و منابع',
  'Understand idioms and proverbs, and name the figures of style in a text':
    'اصطلاح‌ها و ضرب‌المثل‌ها را بفهمید و آرایه‌های ادبی را در یک متن نام ببرید',
  'Understand and use common idioms and proverbs':
    'اصطلاح‌ها و ضرب‌المثل‌های رایج را بفهمید و به کار ببرید',
  'Recognise the main figures of style in literary and everyday texts':
    'آرایه‌های ادبی اصلی را در متن‌های ادبی و روزمره تشخیص دهید',
  'Tell a métaphore from a comparaison and a litote from an hyperbole':
    'تفاوت métaphore با comparaison و litote با hyperbole را تشخیص دهید',
  'Métaphore (no comparison word) and comparaison (comme).':
    'Métaphore (بدون ادات تشبیه) و comparaison (با comme).',
  'Litote, hyperbole and euphémisme: saying less, more or softer.':
    'Litote، hyperbole و euphémisme: کمتر گفتن، اغراق کردن یا ملایم‌تر گفتن.',
  'Antithèse and oxymore: contrast between parts or inside a phrase.':
    'Antithèse و oxymore: تقابل میان بخش‌ها یا در دل یک ترکیب.',
  'Métonymie, synecdoque, personnification and anaphore.':
    'Métonymie، synecdoque، personnification و anaphore.',
  'Idioms of daily life': 'اصطلاح‌های زندگی روزمره',

  // vocabulary
  'hanging of an exhibition': 'چیدمان و نصب آثار نمایشگاه',
  'still life': 'طبیعت بی‌جان',
  'self-portrait': 'خودنگاره',
  charcoal: 'زغال طراحی',
  collector: 'مجموعه‌دار',
  'glass roof': 'سقف شیشه‌ای',
  'museum label next to a work': 'برچسب توضیحی کنار اثر در موزه',
  'auction room': 'سالن حراج',
  forger: 'جاعل آثار هنری',
  'forgery, counterfeit': 'اثر جعلی، تقلبی',
  easel: 'سه‌پایهٔ نقاشی',
  plinth: 'پایهٔ مجسمه',
  'stained-glass window': 'پنجرهٔ شیشه‌رنگی (ویترای)',
  'bas-relief': 'نقش‌برجسته',
  spellbinding: 'مسحورکننده',
  'teeming, richly detailed': 'پرجزئیات، سرشار از نقش‌ونگار',
  'pared-down, clean-lined': 'مینیمال، ساده و پیراسته',
  'flashy, showy': 'پرزرق‌وبرق، زننده',
  'unusual, out of the ordinary': 'نامتعارف، خارج از عرف',
  'bare, stripped-back': 'برهنه، بی‌پیرایه',
  'to give off (an atmosphere)': 'القا کردن، ساطع کردن (فضا یا حس)',
  'to stage': 'به صحنه بردن، صحنه‌آرایی کردن',
  'to hail, to salute': 'ستودن، تحسین کردن',
  chiaroscuro: 'سایه‌روشن (کیاروسکورو)',
  'message, subject matter (of a work)': 'پیام، درون‌مایه (یک اثر)',
  essayist: 'جستارنویس، مقاله‌نویس',
  epic: 'حماسه',
  fable: 'حکایت، تمثیل',
  'rough draft': 'چرک‌نویس، پیش‌نویس اولیه',
  'book fair': 'نمایشگاه کتاب',
  proofreader: 'ویراستار نمونه‌خوان، مصحح',
  'publication, release': 'انتشار، چاپ',
  'preface, foreword': 'پیشگفتار، دیباچه',
  pamphlet: 'جزوهٔ انتقادی، رسالهٔ تند',
  sonnet: 'سونت (شعر چهارده‌سطری)',
  'alexandrine (12-syllable line)': 'مصرع الکساندرین (دوازده‌هجایی)',
  'supporting character': 'شخصیت فرعی',
  'crime novel': 'رمان پلیسی',
  'lighting designer': 'طراح نور',
  'stage manager': 'مدیر صحنه',
  'dressing room': 'اتاق گریم و رختکن بازیگر',
  'set, scenery': 'دکور، صحنه‌آرایی',
  'long speech (on stage)': 'سخنرانی طولانی (روی صحنه)',
  monologue: 'تک‌گویی (مونولوگ)',
  prompter: 'سوفلور (یادآور دیالوگ)',
  'dress rehearsal': 'تمرین نهایی با لباس و گریم',
  interval: 'آنتراکت، تنفس میان پرده‌ها',
  'full house': 'سالن پر، بلیت‌های کاملاً فروخته‌شده',
  'standing ovation': 'تشویق ایستاده',
  'stage fright': 'اضطراب صحنه',
  'director of photography': 'مدیر فیلم‌برداری',
  'shot–reverse shot': 'نما و نمای معکوس',
  'film stock': 'نگاتیو، نوار فیلم',
  'film noir': 'فیلم نوآر',
  dissolve: 'دیزالو، محو شدن تدریجی در نمای بعد',
  'tracking shot': 'نمای تعقیبی (تراولینگ)',
  subtitling: 'زیرنویس‌گذاری',
  extra: 'سیاهی‌لشکر',
  'sound effects': 'جلوه‌های صوتی',
  'stand-in': 'جایگزین بازیگر (در تنظیم نور و صحنه)',
  stuntman: 'بدل‌کار',
  'red carpet': 'فرش قرمز',
  'official selection': 'بخش مسابقه رسمی جشنواره',
  'story set in one closed place': 'داستان در یک مکان بسته',
  'ensemble film': 'فیلم گروهی (با چند شخصیت هم‌وزن)',
  clapperboard: 'کلاکت',
  'musical score': 'موسیقی متن',
  'what is outside the frame': 'خارج از قاب',
  'close-up': 'نمای نزدیک (کلوزآپ)',
  'colour grading': 'اصلاح رنگ',
  flashback: 'بازگشت به گذشته (فلاش‌بک)',
  'story within the story': 'داستان در دل داستان',
  choreography: 'طراحی رقص (کرئوگرافی)',
  choreographer: 'طراح رقص',
  'big top, circus tent': 'چادر بزرگ سیرک',
  'film buff': 'سینمادوست، خورهٔ سینما',
  keep: 'برج اصلی قلعه',
  citadel: 'ارگ، دژ',
  chapel: 'نمازخانهٔ کوچک، کلیسای کوچک',
  restoration: 'مرمت، بازسازی',
  safeguarding: 'پاسداری، حفاظت',
  'timber frame': 'اسکلت چوبی سقف',
  vault: 'طاق، گنبد قوسی',
  belfry: 'برج ناقوس',
  'flying buttress': 'پشت‌بند معلق',
  'rampart, defensive wall': 'بارو، دیوار دفاعی',
  'Heritage Days': 'روزهای میراث فرهنگی',
  gargoyle: 'ناودان سنگی مجسمه‌شکل (گارگویل)',
  cloister: 'رواق سرپوشیدهٔ صومعه',
  abbey: 'دیر، صومعهٔ بزرگ',
  drawbridge: 'پل متحرک قلعه',
  'coat of arms': 'نشان خانوادگی یا شهری',
  crusade: 'جنگ صلیبی',
  'mainland France': 'فرانسهٔ قاره‌ای (متروپل)',
  monastery: 'صومعه',
  nave: 'شبستان اصلی کلیسا',
  crown: 'تاج',
  parchment: 'پوست‌نوشته، کاغذ پوستی',
  tomb: 'آرامگاه، مقبره',
  reliquary: 'صندوقچهٔ یادگارهای مقدس',
  'investigating judge': 'بازپرس قضایی',
  'person accused of an offence': 'متهم (در دادگاه کیفری)',
  'person who uses the courts': 'دادخواه، مراجعه‌کننده به دستگاه قضایی',
  'court clerk': 'منشی دادگاه، دفتردار قضایی',
  'formal investigation (charge)': 'تفهیم اتهام رسمی',
  'appearance in court': 'حضور در دادگاه',
  'sentence, penalty': 'مجازات، حکم',
  'suspended sentence': 'حکم تعلیقی',
  'appeal to the Court of Cassation': 'فرجام‌خواهی در دیوان عالی کشور',
  'decision not to prosecute': 'قرار منع تعقیب',
  'police custody': 'بازداشت موقت در کلانتری',
  'legal dispute, litigation': 'اختلاف حقوقی، دعوای قضایی',
  clause: 'بند قرارداد',
  'termination (of a contract)': 'فسخ (قرارداد)',
  'harm, damage suffered': 'زیان، خسارت واردشده',
  'formal notice': 'اخطار رسمی (اظهارنامه)',
  'acquittal (correctional court)': 'برائت (در دادگاه جنحه‌ای)',
  summons: 'احضاریه، ابلاغیهٔ دادگاه',
  'limitation period': 'مرور زمان',
  'court, jurisdiction': 'مرجع قضایی، صلاحیت دادگاه',
  bailiff: 'مأمور ابلاغ و اجرای احکام',
  'invasion of privacy': 'نقض حریم خصوصی',
  'editorial writer': 'سرمقاله‌نویس',
  'section editor': 'دبیر سرویس خبری',
  'minor news item': 'خبر کوتاه حاشیه‌ای',
  'copy editor': 'دبیر تحریریه، ویراستار خبر',
  'going to press': 'بستن شماره، رفتن به چاپخانه',
  'standfirst, lead-in': 'لید، چکیدهٔ آغازین مقاله',
  'news agency': 'خبرگزاری',
  'editorial meeting': 'جلسهٔ شورای تحریریه',
  'audience ratings': 'میزان مخاطب، ریتینگ',
  'press photographer': 'عکاس خبری',
  'opinion column': 'ستون یادداشت و تحلیل',
  'box (in an article)': 'کادر فرعی (در مقاله)',
  'investigative journalism': 'روزنامه‌نگاری تحقیقی',
  'morning show': 'برنامهٔ صبحگاهی',
  'live broadcast': 'پخش زنده',
  'catch-up TV': 'پخش مجدد آنلاین (بازپخش)',
  clarification: 'توضیح و شفاف‌سازی',
  'published correction': 'اصلاحیهٔ منتشرشده',
  'right to be forgotten': 'حق فراموش شدن',
  'protection of journalists’ sources': 'محرمانگی منابع روزنامه‌نگاران',
  defamation: 'افترا، تهمت',
  deepfake: 'جعل عمیق (دیپ‌فیک)',
  'cross-checking of sources': 'راستی‌آزمایی و تطبیق منابع',
  clickbait: 'تیتر زرد (کلیک‌بیت)',
  'report (flagging)': 'گزارش تخلف (ریپورت کردن)',
  'right of reply': 'حق پاسخ‌گویی',
  mentoring: 'همراهی و راهنمایی (منتورینگ)',
  activism: 'کنشگری، فعالیت اجتماعی',
  governance: 'حکمرانی، شیوهٔ اداره',
  'general meeting': 'مجمع عمومی',
  'grant, public funding': 'کمک‌هزینهٔ دولتی، یارانه',
  'night outreach to homeless people': 'گشت شبانه برای کمک به بی‌خانمان‌ها',
  'food aid': 'کمک غذایی',
  'civic service (voluntary national service)': 'خدمت مدنی (خدمت داوطلبانهٔ ملی)',
  'local network coverage': 'پوشش شبکه‌ای در سطح محلی',
  lobbying: 'لابی‌گری',
  'drop-in office hours': 'ساعات پاسخ‌گویی حضوری بدون وقت قبلی',
  'town council': 'شورای شهر',
  deliberation: 'شور و تصمیم‌گیری شورا',
  'citizens’ consultation': 'مشورت با شهروندان',
  'local councillor': 'عضو شورای محلی',
  'neighbourhood council': 'شورای محله',
  turnout: 'میزان مشارکت در رأی‌گیری',
  'blank ballot': 'رأی سفید',
  'lobby, pressure group': 'گروه فشار، لابی',
  'civil disobedience': 'نافرمانی مدنی',
  'gathering, rally': 'تجمع، گردهمایی',
  cyclone: 'توفند (چرخند)',
  'climate refugee': 'پناهندهٔ اقلیمی',
  methane: 'گاز متان',
  'Paris Agreement': 'توافقنامهٔ پاریس',
  'carbon market': 'بازار کربن',
  'carbon tax': 'مالیات کربن',
  'poorly insulated home': 'خانهٔ کم‌عایق (با هدررفت بالای انرژی)',
  'fossil energy': 'انرژی فسیلی',
  wildfire: 'آتش‌سوزی جنگل',
  'carbon sink': 'چاهک کربن (جذب‌کنندهٔ کربن)',
  'pack ice': 'یخ‌بند دریایی قطبی',
  coal: 'زغال‌سنگ',
  'green hydrogen': 'هیدروژن سبز',
  biomass: 'زیست‌توده',
  'geothermal energy': 'انرژی زمین‌گرمایی',
  overfishing: 'صید بی‌رویه',
  'self-consumption (of power)': 'خودمصرفی (برق تولیدی)',
  microplastic: 'میکروپلاستیک',
  pesticides: 'آفت‌کش‌ها',
  'groundwater table': 'سفرهٔ آب زیرزمینی',
  'short supply chains': 'زنجیرهٔ تأمین کوتاه (مستقیم از تولیدکننده)',
  poaching: 'شکار غیرمجاز',
  'reintroduction (of a species)': 'معرفی مجدد (یک گونه به زیستگاهش)',
  'protected area': 'منطقهٔ حفاظت‌شده',
  pollination: 'گرده‌افشانی',
  'to stand someone up': 'کسی را سر قرار کاشتن',
  'to feel down': 'دل‌مرده و گرفته بودن',
  'to cost a fortune': 'خیلی گران تمام شدن',
  'to take more food than one can eat': 'بیش از توان خوردن غذا کشیدن',
  'to annoy someone': 'روی اعصاب کسی رفتن',
  'to have a frog in one’s throat': 'صدا گرفتن، گلو خشک شدن',
  'to butt in': 'توی حرف یا کار دیگران پریدن',
  'to have influence': 'نفوذ و پارتی داشتن',
  'to take offence': 'به خود گرفتن، دلخور شدن',
  'to tell tall tales': 'قصه‌های شاخ‌دار و اغراق‌آمیز گفتن',
  'to be lazy': 'تنبلی کردن',
  'Little by little, one gets there': 'قطره‌قطره جمع گردد وانگهی دریا شود',
  'You reap what you sow (trouble)': 'هرچه بکاری همان را درو می‌کنی (دردسر)',
  'Do not judge by appearances': 'از روی ظاهر قضاوت نکن',
  'Once bitten, twice shy': 'مارگزیده از ریسمان سیاه و سفید می‌ترسد',
  'Slow and steady wins': 'آهسته و پیوسته رفتن نتیجه می‌دهد',
  'A rolling stone gathers no moss': 'سنگِ غلتان خزه نمی‌گیرد',
  'There is no smoke without fire': 'تا نباشد چیزکی مردم نگویند چیزها',
  'A bird in the hand is worth two in the bush': 'سرکهٔ نقد به از حلوای نسیه',
  'Sleep on it': 'شب بخواب و فردا با فکر باز تصمیم بگیر',
  'Time will tell': 'گذر زمان همه چیز را روشن می‌کند',
  'A word to the wise': 'در خانه اگر کس است یک حرف بس است',
  'Small things add up': 'قطره‌قطره دریا می‌شود',
  'Heaven helps those who help themselves': 'از تو حرکت از خدا برکت',

  // exercises — Art, participe présent, gérondif, adjectif verbal
  'Vernissage, cartel, faussaire: who and what is behind an exhibition.':
    'Vernissage، cartel، faussaire: چه کسانی و چه چیزهایی پشت یک نمایشگاه هستند.',
  'Saisissant, épuré, évoquer: words for criticism.':
    'Saisissant، épuré، évoquer: واژه‌هایی برای نقد هنری.',
  'Name the word for the picture.': 'واژهٔ مناسب تصویر را نام ببرید.',
  'opening night of an exhibition': 'شب افتتاحیهٔ نمایشگاه',
  'Participe, gérondif or adjectif?': 'Participe، gérondif یا adjectif؟',
  'Choose the form that fits the sentence.': 'شکلی را انتخاب کنید که با جمله جور باشد.',
  'The visitors leave the museum admiring the sculptures.':
    'بازدیدکنندگان در حالی که مجسمه‌ها را تحسین می‌کنند موزه را ترک می‌کنند.',
  'En + participe présent is the gérondif: it says how the action happens and never changes.':
    'En + participe présent همان gérondif است: چگونگی انجام عمل را بیان می‌کند و هرگز تغییر نمی‌کند.',
  'After en the form is invariable: there is no -s.':
    'پس از en شکل فعل تغییرناپذیر است: پسوند -s ندارد.',
  'The gérondif needs the -ant form, not the past participle.':
    'gérondif به شکل -ant نیاز دارد، نه به صفت مفعولی.',
  'A conjugated verb cannot follow en.': 'فعل صرف‌شده نمی‌تواند پس از en بیاید.',
  'This exhibition is truly fascinating.': 'این نمایشگاه واقعاً مجذوب‌کننده است.',
  'After est, passionnant is an adjectif verbal: it agrees with exposition (feminine, singular).':
    'پس از est، واژهٔ passionnant یک adjectif verbal است و با exposition (مؤنث مفرد) مطابقت می‌کند.',
  'The adjectif verbal agrees: exposition is feminine, so add -e.':
    'adjectif verbal مطابقت می‌کند: exposition مؤنث است، پس -e اضافه کنید.',
  'Exposition is singular: no -s.': 'Exposition مفرد است: -s نمی‌گیرد.',
  'That is a verb form (they thrill); after est you need an adjective.':
    'این شکل فعلی است (آن‌ها به وجد می‌آورند)؛ پس از est به صفت نیاز دارید.',
  'Dazzling colours light up the canvas.': 'رنگ‌های خیره‌کننده بوم را روشن می‌کنند.',
  'Éclatant is an adjectif verbal here, so it agrees with couleurs: feminine plural.':
    'Éclatant در اینجا adjectif verbal است، بنابراین با couleurs مطابقت می‌کند: مؤنث جمع.',
  'It describes the noun like an adjective, so it must agree.':
    'مانند یک صفت اسم را توصیف می‌کند، پس باید مطابقت کند.',
  'Couleur is feminine: -es, not -s alone.': 'Couleur مؤنث است: پسوند -es می‌گیرد، نه فقط -s.',
  'Couleurs is plural: add the -s.': 'Couleurs جمع است: -s اضافه کنید.',
  'I saw visitors chatting in front of the fresco.':
    'بازدیدکنندگانی را دیدم که روبه‌روی نقاشی دیواری گپ می‌زدند.',
  'The participe présent follows the noun and stays invariable: it replaces “qui discutaient”.':
    'participe présent پس از اسم می‌آید و تغییرناپذیر می‌ماند: جایگزین «qui discutaient» می‌شود.',
  'As a verb the participe présent never takes an -s.':
    'participe présent در نقش فعلی هرگز -s نمی‌گیرد.',
  'The gérondif would make “I” the one chatting; here the visitors chat, so the participle follows the noun.':
    'gérondif باعث می‌شود «من» گپ‌زننده باشم؛ اینجا بازدیدکنندگان گپ می‌زنند، پس وجه وصفی پس از اسم می‌آید.',
  'The past participle would say they were discussed.':
    'صفت مفعولی این معنا را می‌داد که دربارهٔ آن‌ها بحث شده است.',
  'She learned to paint by copying the masters.': 'او نقاشی را با الگوبرداری از استادان آموخت.',
  'To say how something is done, use the gérondif: en + -ant.':
    'برای بیان چگونگی انجام کار از gérondif استفاده کنید: en + -ant.',
  'Without en the form would qualify a noun; for the manner you need en copiant.':
    'بدون en این شکل اسم را توصیف می‌کند؛ برای بیان شیوهٔ انجام کار به en copiant نیاز دارید.',
  'There is no agreement in a gérondif.': 'در gérondif هیچ مطابقتی وجود ندارد.',
  'After en the -ant form is needed.': 'پس از en شکل -ant لازم است.',
  'These paintings are provocative: they shock the public.':
    'این تابلوها تحریک‌آمیزند: مخاطبان را شوکه می‌کنند.',
  'As an adjectif verbal the stem is provoc- (provocant), and it agrees: feminine plural.':
    'به‌عنوان adjectif verbal ریشهٔ آن provoc- (provocant) است و مطابقت می‌کند: مؤنث جمع.',
  'By neglecting the restoration, the town lost its fresco.':
    'شهر با بی‌توجهی به مرمت، نقاشی دیواری خود را از دست داد.',
  'The gérondif keeps the verb spelling and the e after g: négligeant. The adjective is négligent.':
    'gérondif املای فعل و حرف e پس از g را حفظ می‌کند: négligeant. شکل صفتی آن négligent است.',
  'This guided tour is tiring.': 'این بازدید با راهنما خسته‌کننده است.',
  'The adjectif verbal drops the u: fatigant, and agrees: fatigante. The participle is fatiguant.':
    'adjectif verbal حرف u را حذف می‌کند: fatigant، و مطابقت می‌کند: fatigante. وجه وصفی آن fatiguant است.',
  'The two museums present different styles.': 'این دو موزه سبک‌های متفاوتی ارائه می‌دهند.',
  'The adjectif verbal is spelled différent (with -ent) and agrees: différents. The participle is différant.':
    'adjectif verbal به صورت différent (با -ent) نوشته می‌شود و مطابقت می‌کند: différents. وجه وصفی آن différant است.',
  'Participe présent, gérondif or adjectif verbal?':
    'Participe présent، gérondif یا adjectif verbal؟',
  'pupils visiting the museum': 'دانش‌آموزانی که از موزه بازدید می‌کنند',
  'a canvas depicting a harbour': 'بومی که بندری را به تصویر می‌کشد',
  'patrons funding the restoration': 'حامیانی که هزینهٔ مرمت را می‌پردازند',
  'a guide speaking three languages': 'راهنمایی که به سه زبان صحبت می‌کند',
  'while visiting the museum': 'هنگام بازدید از موزه',
  'by painting in oils': 'با نقاشی رنگ روغن',
  'while restoring the fresco': 'در حین مرمت نقاشی دیواری',
  'on leaving the room': 'هنگام خروج از تالار',
  'a striking work': 'اثری تکان‌دهنده و چشمگیر',
  'dazzling colours': 'رنگ‌های خیره‌کننده',
  'a deeply moving story': 'داستانی عمیقاً تکان‌دهنده',
  'stimulating ideas': 'ایده‌های برانگیزنده',
  'Say it with -ant': 'با -ant بگویید',
  'Rewrite the clause with a participle or a gérondif.':
    'بند را با یک وجه وصفی یا gérondif بازنویسی کنید.',
  'A relative clause with qui becomes an invariable participe présent.':
    'بند موصولی با qui به یک participe présent تغییرناپذیر تبدیل می‌شود.',
  'The participle keeps its object and does not agree.':
    'وجه وصفی مفعول خود را حفظ می‌کند و مطابقت نمی‌کند.',
  'A participe présent can give the reason; ne and the auxiliary join into n’ayant.':
    'participe présent می‌تواند دلیل را بیان کند؛ ne و فعل کمکی به صورت n’ayant ترکیب می‌شوند.',
  'Same subject, two actions at the same time: the gérondif.':
    'فاعل یکسان و دو عمل هم‌زمان: از gérondif استفاده کنید.',
  'Tout en + gérondif stresses that the two actions go on together.':
    'Tout en + gérondif تأکید می‌کند که دو عمل هم‌زمان با هم ادامه دارند.',
  'He learned by copying the old masters.': 'او با الگوبرداری از استادان قدیم آموخت.',
  'The curator, noticing the mistake, closed the room.':
    'نمایشگاه‌گردان با متوجه شدن اشتباه، تالار را بست.',
  'These dazzling colours are striking.': 'این رنگ‌های خیره‌کننده چشم‌نوازند.',
  'Not knowing the painter, I bought nothing.': 'چون نقاش را نمی‌شناختم، چیزی نخریدم.',
  'The audience left the room applauding.': 'تماشاگران در حالی که دست می‌زدند تالار را ترک کردند.',
  'Vernissage, visit and auction': 'افتتاحیه، بازدید و حراج',
  'Chat at an opening, follow a guide and discuss a doubtful painting.':
    'در یک افتتاحیه گپ بزنید، راهنما را دنبال کنید و دربارهٔ تابلویی مشکوک گفت‌وگو کنید.',
  'At the opening': 'در افتتاحیه',
  'You meet the curator of an exhibition at the vernissage. Use vous.':
    'در vernissage با نمایشگاه‌گردان دیدار می‌کنید. از vous استفاده کنید.',
  'Good evening! What do you think of the hanging?': 'عصر بخیر! نظرتان دربارهٔ چیدمان آثار چیست؟',
  'Too casual for a conversation with the curator; keep a measured, polite register.':
    'برای گفت‌وگو با نمایشگاه‌گردان بیش از حد خودمانی است؛ لحنی سنجیده و مؤدبانه حفظ کنید.',
  'Épuré (clean-lined) and tape-à-l’œil (showy) contradict each other.':
    'Épuré (ساده و پیراسته) و tape-à-l’œil (پرزرق‌وبرق و زننده) با هم تناقض دارند.',
  'The deliberate choice was exactly to let the canvases speak.':
    'انتخاب آگاهانه دقیقاً این بود که بوم‌ها خودشان سخن بگویند.',
  'A participe présent cannot be the main verb of a sentence; use the present: ressort.':
    'participe présent نمی‌تواند فعل اصلی جمله باشد؛ از زمان حال استفاده کنید: ressort.',
  'Ressorte is not a form of ressortir in the indicative: the present is ressort.':
    'Ressorte شکل اخباری ressortir نیست: زمان حال آن ressort است.',
  'With the guide': 'همراه با راهنما',
  'A museum guide shows a group a large war painting. Use vous.':
    'راهنمای موزه تابلوی بزرگی از جنگ را به گروه نشان می‌دهد. از vous استفاده کنید.',
  'This canvas evokes the war. What strikes you?':
    'این بوم یادآور جنگ است. چه چیزی توجه شما را جلب می‌کند؟',
  'The participe présent alone does not make a sentence; use the conjugated verb dégagent.':
    'participe présent به‌تنهایی جمله نمی‌سازد؛ از فعل صرف‌شدهٔ dégagent استفاده کنید.',
  'Couleurs is plural, so the adjective agrees: sombres.':
    'Couleurs جمع است، پس صفت مطابقت می‌کند: sombres.',
  'The painter worked respecting the composition of the old masters.':
    'نقاش با رعایت ترکیب‌بندی استادان قدیم کار کرده است.',
  'After tout the gérondif needs en: tout en la bousculant.':
    'پس از tout، ساختار gérondif به en نیاز دارد: tout en la bousculant.',
  'Rendre hommage takes à: rendre hommage à.':
    'Rendre hommage حرف اضافهٔ à می‌گیرد: rendre hommage à.',
  'At the auction': 'در حراج',
  'At the salle des ventes you talk to an expert about a doubtful painting.':
    'در salle des ventes با یک کارشناس دربارهٔ تابلویی مشکوک صحبت می‌کنید.',
  'This painting may be a forgery.': 'این تابلو ممکن است جعلی باشد.',
  'The gérondif is invariable: en imitant, never imitants.':
    'gérondif تغییرناپذیر است: en imitant، هرگز imitants نیست.',
  'En comes before the participle: en imitant.': 'En پیش از وجه وصفی می‌آید: en imitant.',
  'Perhaps. The experts, examining the signature, have doubts.':
    'شاید. کارشناسان با بررسی امضا دچار تردید شده‌اند.',
  'Risqué (past participle used as an adjective) means “risky”; risquant would be a verb form.':
    'Risqué (صفت مفعولی در نقش صفت) به معنای «پرخطر» است؛ risquant شکل فعلی است.',
  'Renoncer takes à before an infinitive: je renonce à enchérir.':
    'Renoncer پیش از مصدر حرف اضافهٔ à می‌گیرد: je renonce à enchérir.',
  'Art and -ant blitz': 'مرور سریع هنر و شکل‌های -ant',
  'Couleurs is feminine plural, so the adjectif verbal agrees: éclatantes.':
    'Couleurs مؤنث جمع است، پس adjectif verbal مطابقت می‌کند: éclatantes.',
  'As a verb it is invariable: des visiteurs admirant la toile.':
    'در نقش فعلی تغییرناپذیر است: des visiteurs admirant la toile.',
  'The participle is provoquant; provocant is the adjective.':
    'وجه وصفی provoquant است؛ provocant شکل صفتی است.',
  'A faussaire is a forger.': 'faussaire یعنی جاعل آثار هنری.',
  'Fatiguant is the participle, fatigant the adjective.': 'Fatiguant وجه وصفی و fatigant صفت است.',
  'It describes something flashy and cheap-looking.': 'چیزی پرزرق‌وبرق و سطحی را توصیف می‌کند.',
  'Art critic challenge': 'چالش منتقد هنری',
  'Vocabulary and the three -ant forms in one round.': 'واژگان و سه شکل -ant در یک دور.',
  'Intemporel is a plain adjective: here feminine singular.':
    'Intemporel یک صفت ساده است: اینجا مؤنث مفرد.',
  'The gérondif is invariable and starts with en.': 'gérondif تغییرناپذیر است و با en آغاز می‌شود.',
  'Étonnant is an adjectif verbal: feminine plural after sculptures.':
    'Étonnant یک adjectif verbal است: پس از sculptures به صورت مؤنث جمع می‌آید.',
  'The adjective convaincant has c; the participle is convainquant.':
    'صفت convaincant با c نوشته می‌شود؛ وجه وصفی آن convainquant است.',
  'A participe présent with an object is invariable.':
    'participe présent همراه با مفعول تغییرناپذیر است.',
  'En + -ant says how: by constantly experimenting.':
    'En + -ant چگونگی را بیان می‌کند: با آزمایش پیوسته.',

  // exercises — Books, stage & past participle agreement
  'Romancier, tirage, dénouement: the words of publishing and plots.':
    'Romancier، tirage، dénouement: واژه‌های دنیای نشر و پیرنگ.',
  'Coulisses, tirade, trac: the words of the theatre.':
    'Coulisses، tirade، trac: واژه‌های دنیای تئاتر.',
  'Books and stage': 'کتاب و صحنه',
  'Hear the theatre': 'صدای تئاتر را بشنوید',
  'Publisher’s memory': 'حافظهٔ ناشر',
  'Match each word of the book world with its meaning.':
    'هر واژه از دنیای کتاب را با معنایش جور کنید.',
  'ending, resolution of the plot': 'پایان‌بندی، گره‌گشایی داستان',
  'Agree it or leave it': 'مطابقت بدهید یا تغییر ندهید',
  'Choose the right form of the past participle.': 'شکل درست صفت مفعولی را انتخاب کنید.',
  'The plays we saw at the festival were superb.':
    'نمایش‌هایی که در جشنواره دیدیم فوق‌العاده بودند.',
  'With avoir the participle agrees with the direct object placed before it: que = les pièces (feminine plural).':
    'با avoir صفت مفعولی با مفعول مستقیمی که پیش از آن آمده مطابقت می‌کند: que = les pièces (مؤنث جمع).',
  'The direct object que comes before the verb, so the participle agrees.':
    'مفعول مستقیم que پیش از فعل آمده است، پس صفت مفعولی مطابقت می‌کند.',
  'Pièces is plural: add the -s.': 'Pièces جمع است: -s اضافه کنید.',
  'Pièces is feminine: add the -e.': 'Pièces مؤنث است: -e اضافه کنید.',
  'She hid in the wings.': 'او در پشت صحنه پنهان شد.',
  'In se cacher the pronoun se is the direct object, so the participle agrees with it: elle → cachée.':
    'در se cacher ضمیر se مفعول مستقیم است، پس صفت مفعولی با آن مطابقت می‌کند: elle ← cachée.',
  'Se is the direct object and it is feminine: agree it.':
    'Se مفعول مستقیم و مؤنث است: مطابقت بدهید.',
  'Elle is singular.': 'Elle مفرد است.',
  'The actresses washed their hands before the scene.':
    'بازیگران زن پیش از صحنه دست‌هایشان را شستند.',
  'The direct object is les mains, and it comes after the participle: no agreement. Se is only an indirect object here.':
    'مفعول مستقیم les mains است و پس از صفت مفعولی آمده: مطابقت ندارد. Se در اینجا فقط مفعول غیرمستقیم است.',
  'Agreement would need the direct object before the participle; les mains follows it.':
    'برای مطابقت باید مفعول مستقیم پیش از صفت مفعولی بیاید؛ les mains پس از آن است.',
  'Les mains follows the participle: it stays invariable.':
    'Les mains پس از صفت مفعولی آمده است: تغییرناپذیر می‌ماند.',
  'The actresses sent each other text messages during the rehearsal.':
    'بازیگران زن در حین تمرین به یکدیگر پیامک دادند.',
  'Se is an indirect object (to each other); des textos follows the participle: invariable.':
    'Se مفعول غیرمستقیم (به یکدیگر) است و des textos پس از صفت مفعولی می‌آید: تغییرناپذیر.',
  'Se is “to each other”, an indirect object: it never triggers agreement.':
    'Se به معنای «به یکدیگر» و مفعول غیرمستقیم است: هرگز باعث مطابقت نمی‌شود.',
  'Se is an indirect object and the actresses are feminine anyway.':
    'Se مفعول غیرمستقیم است و به‌علاوه بازیگران زن مؤنث هستند.',
  'Se is an indirect object: no agreement.': 'Se مفعول غیرمستقیم است: مطابقت ندارد.',
  'The play that the director had staged caused a scandal.':
    'نمایشی که کارگردان به صحنه برده بود جنجال به پا کرد.',
  'Faire followed by an infinitive is always invariable.':
    'Faire پیش از مصدر همیشه تغییرناپذیر است.',
  'Faire + infinitive never agrees, even with a direct object before it.':
    'Faire + مصدر هرگز مطابقت نمی‌کند، حتی اگر مفعول مستقیم پیش از آن بیاید.',
  'Faire + infinitive never agrees.': 'Faire + مصدر هرگز مطابقت نمی‌کند.',
  'Here are the lines she had to learn.': 'این‌ها دیالوگ‌هایی هستند که مجبور بود حفظ کند.',
  'Devoir before an infinitive stays invariable: the direct object belongs to apprendre.':
    'Devoir پیش از مصدر تغییرناپذیر می‌ماند: مفعول مستقیم متعلق به apprendre است.',
  'The direct object is the object of apprendre, not of devoir: no agreement.':
    'مفعول مستقیم مربوط به apprendre است، نه devoir: مطابقت ندارد.',
  'Devoir before an infinitive stays invariable.': 'Devoir پیش از مصدر تغییرناپذیر می‌ماند.',
  'These speeches, the actress rehearsed them a hundred times.':
    'این مونولوگ‌ها را بازیگر زن صد بار تمرین کرده است.',
  'The direct object les (tirades, feminine plural) comes before a ; the participle agrees.':
    'مفعول مستقیم les (tirades، مؤنث جمع) پیش از a آمده است؛ صفت مفعولی مطابقت می‌کند.',
  'The forty euros this novel cost me were worth it.':
    'چهل یورویی که این رمان برایم آب خورد ارزشش را داشت.',
  'With a price the verb coûter stays invariable: the complement is an amount, not an object.':
    'در بیان قیمت، فعل coûter تغییرناپذیر می‌ماند: متمم یک مبلغ است، نه مفعول.',
  'Of Molière’s plays, we have seen several.': 'از نمایشنامه‌های مولیر، چندتایی را دیده‌ایم.',
  'En stands for a quantity: the participle stays invariable.':
    'En بیانگر مقدار است: صفت مفعولی تغییرناپذیر می‌ماند.',
  'She went to the theatre with her sister.': 'او با خواهرش به تئاتر رفت.',
  'Agreement or not?': 'مطابقت دارد یا نه؟',
  'Does the participle agree in this phrase, or stay invariable?':
    'آیا صفت مفعولی در این عبارت مطابقت می‌کند یا تغییرناپذیر می‌ماند؟',
  'Is the past participle in this phrase written with an agreement?':
    'آیا صفت مفعولی در این عبارت با مطابقت نوشته می‌شود؟',
  'the plays I saw': 'نمایش‌هایی که دیدم',
  'she got up early': 'او زود بیدار شد',
  'they left together': 'آن‌ها با هم رفتند',
  'the letters he wrote': 'نامه‌هایی که او نوشت',
  'these actresses, I applauded them': 'این بازیگران زن را تشویق کردم',
  'the actress I saw acting': 'بازیگر زنی که در حال بازی دیدم',
  'she read these plays': 'او این نمایشنامه‌ها را خواند',
  'they wrote to each other for years': 'سال‌ها برای هم نامه نوشتند',
  'the play he had staged': 'نمایشی که او به صحنه برد',
  'novels, I have read many': 'رمان، زیاد خوانده‌ام',
  'the parts she had to learn': 'نقش‌هایی که مجبور بود حفظ کند',
  'Pick the participle': 'صفت مفعولی را انتخاب کنید',
  'Choose the correct written form.': 'شکل نوشتاری درست را انتخاب کنید.',
  'The direct object que (la préface) comes first: feminine singular.':
    'مفعول مستقیم que (la préface) پیش از فعل آمده است: مؤنث مفرد.',
  'Parler takes à: se is an indirect object, so no agreement.':
    'Parler حرف اضافهٔ à می‌گیرد: se مفعول غیرمستقیم است، پس مطابقت ندارد.',
  'The direct object is compte, which follows: invariable.':
    'مفعول مستقیم compte است که پس از فعل می‌آید: تغییرناپذیر.',
  'The actress performs the action of the infinitive: the participle agrees.':
    'بازیگر زن انجام‌دهندهٔ فعل مصدر است: صفت مفعولی مطابقت می‌کند.',
  'Faire + infinitive is always invariable.': 'Faire + مصدر همیشه تغییرناپذیر است.',
  'With être the participle agrees with the subject.': 'با être صفت مفعولی با فاعل مطابقت می‌کند.',
  'The plays that we saw were superb.': 'نمایش‌هایی که دیدیم فوق‌العاده بودند.',
  'She got up early.': 'او زود بیدار شد.',
  'The actresses wrote to each other for years.': 'بازیگران زن سال‌ها برای یکدیگر نامه نوشتند.',
  'These speeches, she has rehearsed them a hundred times.':
    'این مونولوگ‌ها را صد بار تمرین کرده است.',
  'The director had the play translated.': 'کارگردان نمایشنامه را به ترجمه سپرد.',
  'Bookshop, backstage and interview': 'کتاب‌فروشی، پشت صحنه و مصاحبه',
  'Talk about books, a play and an author, with the right agreement.':
    'دربارهٔ کتاب‌ها، یک نمایش و یک نویسنده با مطابقت درست صحبت کنید.',
  'In the bookshop': 'در کتاب‌فروشی',
  'You talk to a bookseller about the new autumn novels. Use vous.':
    'با کتاب‌فروش دربارهٔ رمان‌های جدید فصل پاییز صحبت می‌کنید. از vous استفاده کنید.',
  'Have you read the new novels of the autumn season?':
    'آیا رمان‌های جدید فصل پاییز را خوانده‌اید؟',
  'En stands for a quantity, so lu stays invariable.':
    'En بیانگر مقدار است، پس lu تغییرناپذیر می‌ماند.',
  'Les (the novels) comes before the verb: trouvés agrees with it.':
    'Les (رمان‌ها) پیش از فعل آمده است: trouvés با آن مطابقت می‌کند.',
  'And the publisher’s preface? Did you read it?': 'و پیشگفتار ناشر چطور؟ آیا آن را خواندید؟',
  'L’ stands for la préface (feminine): the participle agrees, lue.':
    'L’ به la préface (مؤنث) برمی‌گردد: صفت مفعولی مطابقت می‌کند، lue.',
  'La préface is singular: lue, without the -s.': 'La préface مفرد است: lue، بدون -s.',
  Backstage: 'پشت صحنه',
  'You are a young actor and talk to a colleague before the show. Use tu.':
    'شما بازیگر جوانی هستید و پیش از اجرا با همکارتان صحبت می‌کنید. از tu استفاده کنید.',
  'Have you seen my co-star? She hid in the wings.':
    'هم‌بازی مرا دیده‌ای؟ در پشت صحنه پنهان شده است.',
  'L’ is your female co-star: vue.': 'L’ هم‌بازی زن شماست: vue.',
  'Se is the direct object and feminine: enfermée.': 'Se مفعول مستقیم و مؤنث است: enfermée.',
  'She rehearsed her speeches all night.': 'او تمام شب مونولوگ‌هایش را تمرین کرد.',
  'Faire followed by an infinitive never agrees.': 'Faire پیش از مصدر هرگز مطابقت نمی‌کند.',
  'With the author': 'با نویسنده',
  'At a book signing you talk to a novelist. Use vous.':
    'در یک جلسهٔ امضای کتاب با رمان‌نویسی صحبت می‌کنید. از vous استفاده کنید.',
  'The characters I invented still surprise me.':
    'شخصیت‌هایی که آفریده‌ام هنوز مرا شگفت‌زده می‌کنند.',
  'Faire + infinitive is invariable, whatever comes before.':
    'Faire + مصدر تغییرناپذیر است، هرچه پیش از آن بیاید.',
  'Vivre stays in the infinitive after faire.': 'Vivre پس از faire به صورت مصدر باقی می‌ماند.',
  'You seem to know my books well.': 'به نظر می‌رسد کتاب‌های مرا خوب می‌شناسید.',
  'Les (your books) comes before the verb: lus and relus agree.':
    'Les (کتاب‌های شما) پیش از فعل آمده است: lus و relus مطابقت می‌کنند.',
  'Both participles follow the same rule: relus agrees with les too.':
    'هر دو صفت مفعولی از همین قاعده پیروی می‌کنند: relus نیز با les مطابقت می‌کند.',
  'Theatre and agreement blitz': 'مرور سریع تئاتر و مطابقت صفت مفعولی',
  'The direct object is les mains, after the participle: elle s’est lavé les mains.':
    'مفعول مستقیم les mains پس از صفت مفعولی آمده است: elle s’est lavé les mains.',
  'It is always invariable: fait.': 'همیشه تغییرناپذیر است: fait.',
  'With être the participle agrees with the subject: elle est partie.':
    'با être صفت مفعولی با فاعل مطابقت می‌کند: elle est partie.',
  'A souffleur is the prompter, who whispers forgotten lines.':
    'souffleur همان سوفلور است که دیالوگ‌های فراموش‌شده را زمزمه می‌کند.',
  'Parler takes à, so se is an indirect object: ils se sont parlé.':
    'Parler حرف اضافهٔ à می‌گیرد، پس se مفعول غیرمستقیم است: ils se sont parlé.',
  'Here the direct object is que (les lettres), placed before the verb.':
    'در اینجا مفعول مستقیم que (les lettres) پیش از فعل قرار گرفته است.',
  'A tirage is a print run. The long speech is a tirade.':
    'tirage به معنای شمارگان چاپ است. سخنرانی طولانی روی صحنه tirade نام دارد.',
  'Stage and page challenge': 'چالش صحنه و کتاب',
  'Vocabulary and agreement in one round.': 'واژگان و مطابقت صفت مفعولی در یک دور.',
  'Téléphoner takes à: se is indirect, so the participle is invariable.':
    'Téléphoner حرف اضافهٔ à می‌گیرد: se غیرمستقیم است، پس صفت مفعولی تغییرناپذیر است.',
  'The actress sings, so the participle agrees with que.':
    'بازیگر زن آواز می‌خواند، پس صفت مفعولی با que مطابقت می‌کند.',
  'Se is the direct object here, so the participle agrees with ils.':
    'Se در اینجا مفعول مستقیم است، پس صفت مفعولی با ils مطابقت می‌کند.',
  'A price complement does not trigger agreement.': 'متمم قیمت باعث مطابقت نمی‌شود.',

  // exercises — Cinema & passive
  'Réalisateur, tournage, doublage: the words of film-making.':
    'Réalisateur، tournage، doublage: واژه‌های فیلم‌سازی.',
  'Gros plan, hors-champ, mise en abyme: how critics talk.':
    'Gros plan، hors-champ، mise en abyme: زبان منتقدان سینما.',
  'Behind the camera': 'پشت دوربین',
  'Film critic’s memory': 'حافظهٔ منتقد سینما',
  'Match each film term with its meaning.': 'هر اصطلاح سینمایی را با معنایش جور کنید.',
  shooting: 'فیلم‌برداری',
  credits: 'تیتراژ',
  'list of award winners': 'فهرست برندگان جوایز',
  'Passive or not?': 'مجهول یا نه؟',
  'The trailer was broadcast last night.': 'تیزر فیلم دیشب پخش شد.',
  'Passive in the past: a été + participle, which agrees with bande-annonce (feminine).':
    'مجهول در زمان گذشته: a été + صفت مفعولی که با bande-annonce (مؤنث) مطابقت می‌کند.',
  'That is active: the trailer would be broadcasting something.':
    'این معلوم است: به این معنا که تیزر چیزی را پخش می‌کرده است.',
  'The participle agrees with the subject: bande-annonce is feminine.':
    'صفت مفعولی با فاعل مطابقت می‌کند: bande-annonce مؤنث است.',
  'Hier needs a past tense: a été, not est.': 'Hier به زمان گذشته نیاز دارد: a été، نه est.',
  'The shooting was interrupted by the rain.': 'فیلم‌برداری به دلیل باران متوقف شد.',
  'The rain is the agent: a passive with par. Tournage is masculine, so the participle is interrompu.':
    'باران عامل عمل است: مجهول با par. واژهٔ tournage مذکر است، پس صفت مفعولی interrompu است.',
  'That is active, with the shooting as the one that interrupts.':
    'این معلوم است و فیلم‌برداری را کنندهٔ عمل نشان می‌دهد.',
  'Tournage is masculine: no -e.': 'Tournage مذکر است: -e نمی‌گیرد.',
  'A reflexive verb would say the shooting stopped itself.':
    'فعل انعکاسی به این معنا می‌شد که فیلم‌برداری خودش را متوقف کرده است.',
  'The film was awarded a prize by an international jury.':
    'این فیلم از سوی هیئت داوران بین‌المللی جایزه گرفت.',
  'Par introduces the agent of a concrete action; de is rather used with feelings or description (aimé de tous, couvert de gloire).':
    'Par عامل یک عمل عینی را معرفی می‌کند؛ de بیشتر با احساسات یا توصیف می‌آید (aimé de tous، couvert de gloire).',
  'De is rare with a concrete action such as awarding a prize.':
    'De با عمل عینی مانند اهدای جایزه به‌ندرت به کار می‌رود.',
  'Avec would mean “together with”, not the agent.': 'Avec به معنای «همراه با» است، نه عامل عمل.',
  'Pour does not introduce an agent.': 'Pour عامل عمل را معرفی نمی‌کند.',
  'Tickets are sold online.': 'بلیت‌ها به‌صورت آنلاین فروخته می‌شوند.',
  'The pronominal passive says that something is usually done, without naming who does it: se + verb agreeing with billets.':
    'مجهول ضمیری بیان می‌کند کاری معمولاً انجام می‌شود، بی‌آنکه کننده را نام ببرد: se + فعل مطابق با billets.',
  'Billets is plural: se vendent.': 'Billets جمع است: se vendent.',
  'Without se the tickets would be doing the selling.':
    'بدون se به این معنا می‌شد که بلیت‌ها خودشان فروشنده‌اند.',
  'The passive needs the participle vendus, not vend.':
    'مجهول به صفت مفعولی vendus نیاز دارد، نه vend.',
  'The director was applauded at the end of the screening.': 'کارگردان در پایان اکران تشویق شد.',
  'Se faire + infinitive turns the subject into the one who undergoes the action. Faire stays invariable.':
    'Se faire + مصدر فاعل را به دریافت‌کنندهٔ عمل تبدیل می‌کند. Faire تغییرناپذیر می‌ماند.',
  'Without se the director would be making others applaud.':
    'بدون se به این معنا می‌شد که کارگردان دیگران را به تشویق وادار می‌کند.',
  'Faire before an infinitive never agrees.': 'Faire پیش از مصدر هرگز مطابقت نمی‌کند.',
  'The auxiliary of a reflexive verb is être, with the pronoun s’.':
    'فعل کمکیِ فعل انعکاسی être است، همراه با ضمیر s’.',
  'It was decided to extend the festival.': 'تصمیم گرفته شد جشنواره تمدید شود.',
  'The impersonal passive il a été décidé is followed by de + infinitive, or by que + a clause.':
    'مجهول غیرشخصی il a été décidé با de + مصدر یا با que + بند همراه می‌شود.',
  'Que needs a clause with its own subject; here an infinitive follows.':
    'Que به بندی با فاعل مستقل نیاز دارد؛ اینجا مصدر آمده است.',
  'Par would introduce an agent, which is not named here.':
    'Par عامل عمل را معرفی می‌کند که در اینجا ذکر نشده است.',
  'Décider takes de before an infinitive.': 'Décider پیش از مصدر حرف اضافهٔ de می‌گیرد.',
  'The actors were applauded for a long time.': 'بازیگران مدت طولانی تشویق شدند.',
  'Passive: ont été + participle, which agrees with acteurs: masculine plural.':
    'مجهول: ont été + صفت مفعولی که با acteurs مطابقت می‌کند: مذکر جمع.',
  'The film was dubbed into three languages.': 'فیلم به سه زبان دوبله شد.',
  'Film is masculine singular: doublé.': 'Film مذکر مفرد است: doublé.',
  'The Palme d’or was awarded to a woman director.': 'نخل طلا به یک کارگردان زن اهدا شد.',
  'The participle agrees with the subject, la Palme d’or: feminine singular.':
    'صفت مفعولی با فاعل la Palme d’or مطابقت می‌کند: مؤنث مفرد.',
  'Seats are no longer sold at the box office.': 'بلیت‌ها دیگر در گیشه فروخته نمی‌شوند.',
  'Pronominal passive: se + verb agreeing with places (plural).':
    'مجهول ضمیری: se + فعل مطابق با places (جمع).',
  'Which way to say it?': 'کدام شیوهٔ بیان؟',
  'Passive, on, pronominal or se faire?': 'مجهول، on، ضمیری یا se faire؟',
  'How is the idea of “being acted on” expressed?': 'مفهوم «مجهول بودن» چگونه بیان شده است؟',
  'the film was awarded a prize': 'فیلم جایزه گرفت',
  'the parts will be given out tomorrow': 'نقش‌ها فردا توزیع خواهند شد',
  'the scene is shot at night': 'صحنه در شب فیلم‌برداری می‌شود',
  'three short films were shown': 'سه فیلم کوتاه نمایش داده شد',
  'the film is said to be excellent': 'می‌گویند فیلم عالی است',
  'there is long applause': 'مدت طولانی تشویق می‌شود',
  'this film is watched with the family': 'این فیلم در کنار خانواده دیده می‌شود',
  'tickets sell fast': 'بلیت‌ها سریع فروش می‌روند',
  'this line is often quoted': 'این دیالوگ اغلب نقل قول می‌شود',
  'he was booed': 'او هو شد',
  'she gets noticed': 'توجه همه به او جلب می‌شود',
  'the film is awarded a prize': 'فیلم موفق به دریافت جایزه می‌شود',
  'Change the voice': 'جهت فعل را تغییر دهید',
  'Rewrite the sentence as asked.': 'جمله را طبق خواسته بازنویسی کنید.',
  'Keep the tense of the auxiliary (a été) and agree the participle with the new subject.':
    'زمان فعل کمکی (a été) را حفظ کنید و صفت مفعولی را با فاعل جدید مطابقت دهید.',
  'A future active becomes a future passive: seront + participle agreeing with films.':
    'آیندهٔ معلوم به آیندهٔ مجهول تبدیل می‌شود: seront + صفت مفعولی مطابق با films.',
  'On disappears and the object becomes the subject: a été doublé.':
    'On حذف می‌شود و مفعول جای فاعل می‌نشیند: a été doublé.',
  'The pronominal passive keeps the present tense and agrees with billets.':
    'مجهول ضمیری زمان حال را حفظ می‌کند و با billets مطابقت دارد.',
  'Se faire is followed by the infinitive, and faire does not agree.':
    'پس از se faire مصدر می‌آید و faire مطابقت نمی‌کند.',
  'The film was shot in Marseille.': 'فیلم در مارسی فیلم‌برداری شد.',
  'Tickets sell quickly.': 'بلیت‌ها سریع به فروش می‌رسند.',
  'The director got himself booed.': 'کارگردان هو شد.',
  'The audience applauded for a long time.': 'تماشاگران مدت طولانی دست زدند.',
  'After the film, at the box office, at the festival': 'پس از فیلم، در گیشه، در جشنواره',
  'Talk about a film with the right voice.':
    'دربارهٔ یک فیلم با جهت درست فعل (معلوم یا مجهول) صحبت کنید.',
  'Leaving the cinema': 'هنگام خروج از سینما',
  'You leave a screening with a friend. Use tu.':
    'پس از اکران با دوستی از سینما بیرون می‌آیید. از tu استفاده کنید.',
  'So, did you like this film?': 'خب، از این فیلم خوشت آمد؟',
  'The passive needs été: a été écrit.': 'مجهول به été نیاز دارد: a été écrit.',
  'Scénario is masculine: écrit.': 'Scénario مذکر است: écrit.',
  'And the music?': 'و موسیقی‌اش چطور؟',
  'La bande originale is feminine: composée.': 'La bande originale مؤنث است: composée.',
  'The passive needs été: a été composée.': 'مجهول به été نیاز دارد: a été composée.',
  'You want tickets for the evening screening. Use vous.':
    'برای سانس شب بلیت می‌خواهید. از vous استفاده کنید.',
  'Good evening. We have no seats left for the eight o’clock screening.':
    'عصر بخیر. برای سانس ساعت هشت دیگر صندلی نداریم.',
  'The passive would need the participle vendus; the pronominal form is simpler: se vendent.':
    'مجهول به صفت مفعولی vendus نیاز دارد؛ شکل ضمیری ساده‌تر است: se vendent.',
  'Yes. But it was decided to add a screening at ten o’clock.':
    'بله، اما تصمیم گرفته شد یک سانس در ساعت ده اضافه شود.',
  'The future passive needs the participle: projeté.':
    'آیندهٔ مجهول به صفت مفعولی نیاز دارد: projeté.',
  'Film is masculine: projeté.': 'Film مذکر است: projeté.',
  'At the festival': 'در جشنواره',
  'A journalist interviews you, a young director, at a festival. Use vous.':
    'خبرنگاری با شما، به‌عنوان یک کارگردان جوان، در جشنواره مصاحبه می‌کند. از vous استفاده کنید.',
  'Your film has just been awarded an important prize.':
    'فیلم شما به‌تازگی برندهٔ جایزهٔ مهمی شده است.',
  'After se faire the verb stays in the infinitive: féliciter.':
    'پس از se faire فعل به صورت مصدر می‌ماند: féliciter.',
  'Reflexive verbs take être: je me suis fait.':
    'فعل‌های انعکاسی با être صرف می‌شوند: je me suis fait.',
  'Was the shooting difficult?': 'آیا فیلم‌برداری دشوار بود؟',
  'The passive needs été: a été interrompu.': 'مجهول به été نیاز دارد: a été interrompu.',
  'Il stands for le tournage, masculine: interrompu.':
    'Il به le tournage (مذکر) برمی‌گردد: interrompu.',
  'Cinema and passive blitz': 'مرور سریع سینما و مجهول',
  'Film is masculine: le film a été tourné.': 'Film مذکر است: le film a été tourné.',
  'It means that he was applauded.': 'به این معناست که او تشویق شد.',
  'Only transitive verbs with a direct object have a passive.':
    'فقط فعل‌های متعدی با مفعول مستقیم شکل مجهول دارند.',
  'It is a feature film. The short film is un court-métrage.':
    'فیلم بلند است. فیلم کوتاه un court-métrage نام دارد.',
  'It is what lies outside the frame.': 'آنچه بیرون از قاب تصویر قرار دارد.',
  'Cinema critic challenge': 'چالش منتقد سینما',
  'Vocabulary and the passive in one round.': 'واژگان و مجهول در یک دور.',
  'The participle agrees with the subject, film: masculine singular.':
    'صفت مفعولی با فاعل film مطابقت می‌کند: مذکر مفرد.',
  'Pronominal passive: se + verb agreeing with billets.': 'مجهول ضمیری: se + فعل مطابق با billets.',
  'The participle agrees with the feminine singular subject.':
    'صفت مفعولی با فاعل مؤنث مفرد مطابقت می‌کند.',
  'Se faire is followed by an infinitive.': 'پس از se faire مصدر می‌آید.',
  'On + active verb avoids the passive.': 'ساختار on + فعل معلوم از مجهول پرهیز می‌کند.',

  // exercises — Heritage, history & complex relatives
  'Vestige, beffroi, rempart: the words of monuments and excavations.':
    'Vestige، beffroi، rempart: واژه‌های بناهای تاریخی و کاوش‌ها.',
  'Règne, métissage, mémoire collective: words for discussing the past.':
    'Règne، métissage، mémoire collective: واژه‌هایی برای گفت‌وگو دربارهٔ گذشته.',
  'Sites and ruins': 'محوطه‌ها و ویرانه‌های تاریخی',
  'Hear the historians': 'حرف تاریخ‌نگاران را بشنوید',
  'Historian’s memory': 'حافظهٔ تاریخ‌نگار',
  'relic, remnant': 'یادگار باستانی، بقایای تاریخی',
  'dont, lequel, où or ce dont?': 'dont، lequel، où یا ce dont؟',
  'Choose the relative pronoun that fits.': 'ضمیر موصولی مناسب را انتخاب کنید.',
  'The cathedral we are talking about dates from the twelfth century.':
    'کلیسای جامعی که دربارهٔ آن صحبت می‌کنیم به قرن دوازدهم بازمی‌گردد.',
  'Parler de takes de, and dont stands for de + noun.':
    'Parler de حرف اضافهٔ de می‌گیرد و dont جایگزین de + اسم می‌شود.',
  'Que is the direct object; parler needs de, so you need dont.':
    'Que مفعول مستقیم است؛ parler به de نیاز دارد، پس dont لازم است.',
  'Laquelle needs a preposition in front of it (de laquelle).':
    'Laquelle به حرف اضافه در پیش از خود نیاز دارد (de laquelle).',
  'Où is for a place or a time, not for what is talked about.':
    'Où برای مکان یا زمان است، نه برای موضوع گفت‌وگو.',
  'The castle he inherited is listed.':
    'قلعه‌ای که به او به ارث رسیده در فهرست آثار تاریخی ثبت شده است.',
  'Hériter de: dont replaces de + le château.':
    'Hériter de: ضمیر dont جایگزین de + le château می‌شود.',
  'Hériter is followed by de, so que (direct object) does not fit.':
    'Hériter با de می‌آید، پس que (مفعول مستقیم) مناسب نیست.',
  'Duquel is used after a preposition + noun, not for a verb’s own de.':
    'Duquel پس از حرف اضافه + اسم به کار می‌رود، نه برای deِ خود فعل.',
  'Hériter takes de, not à.': 'Hériter حرف اضافهٔ de می‌گیرد، نه à.',
  'The street at the end of which the belfry stands is closed.':
    'خیابانی که برج ناقوس در انتهای آن قرار دارد بسته است.',
  'After au bout de, dont is impossible: use de + lequel, here de laquelle for rue.':
    'پس از au bout de استفاده از dont ممکن نیست: از de + lequel استفاده کنید، در اینجا de laquelle برای rue.',
  'Dont cannot follow a noun introduced by a preposition (au bout de).':
    'Dont نمی‌تواند پس از اسمی با حرف اضافه (au bout de) بیاید.',
  'De qui is for people, and rue is a thing.': 'De qui برای اشخاص است و rue یک مکان/شیء است.',
  'Rue is feminine: de laquelle.': 'Rue مؤنث است: de laquelle.',
  'The monument we became interested in is protected.':
    'بنای تاریخی‌ای که به آن علاقه‌مند شدیم تحت حفاظت است.',
  'S’intéresser à: à + lequel contracts to auquel.':
    'S’intéresser à: ترکیب à + lequel به auquel ادغام می‌شود.',
  'Que is a direct object, but the verb needs à.': 'Que مفعول مستقیم است، اما فعل به à نیاز دارد.',
  'À + lequel contracts: auquel.': 'À + lequel ادغام می‌شود: auquel.',
  'The excavations during which this relic was found lasted ten years.':
    'کاوش‌هایی که این یادگار باستانی در جریان آن‌ها پیدا شد ده سال طول کشید.',
  'Pendant is a preposition, so it needs lesquelles, agreeing with fouilles.':
    'Pendant حرف اضافه است، پس به lesquelles نیاز دارد که با fouilles مطابقت می‌کند.',
  'Pendant is not de, so dont does not fit.': 'Pendant معادل de نیست، پس dont مناسب نیست.',
  'Que cannot follow a preposition.': 'Que نمی‌تواند پس از حرف اضافه بیاید.',
  'Pendant que is a conjunction and needs a clause with its own subject.':
    'Pendant que حرف ربط است و به بندی با فاعل مستقل نیاز دارد.',
  'I know what you dream of: visiting the citadel.':
    'می‌دانم رویای چه چیزی را در سر داری: بازدید از ارگ.',
  'Rêver de + no antecedent noun: ce dont.': 'Rêver de + بدون اسم مرجع: ce dont.',
  'Rêver takes de: ce dont.': 'Rêver حرف اضافهٔ de می‌گیرد: ce dont.',
  'Ce qui is a subject, but tu is already the subject.':
    'Ce qui نقش فاعل دارد، اما tu خود فاعل است.',
  'Without an antecedent you need ce dont.': 'بدون اسم مرجع به ce dont نیاز دارید.',
  'The ramparts, whose construction dates from the seventeenth century, protected the town.':
    'باروهایی که ساختشان به قرن هفدهم برمی‌گردد از شهر محافظت می‌کردند.',
  'Dont links a noun to its owner: dont la construction.':
    'Dont یک اسم را به صاحب آن پیوند می‌دهد: dont la construction.',
  'The archives in which this testimony was found are open.':
    'بایگانی‌هایی که این شهادتنامه در آن‌ها یافت شد باز هستند.',
  'Preposition + lequel, agreeing with archives (feminine plural). Où is also possible.':
    'حرف اضافه + lequel، مطابق با archives (مؤنث جمع). Où نیز ممکن است.',
  'That is exactly what we need.': 'این دقیقاً همان چیزی است که به آن نیاز داریم.',
  'The historians I worked with are renowned.': 'تاریخ‌نگارانی که با آن‌ها کار کردم سرشناس‌اند.',
  'Lesquels for people after a preposition; qui is also possible.':
    'Lesquels برای اشخاص پس از حرف اضافه؛ qui نیز ممکن است.',
  'Which relative?': 'کدام ضمیر موصولی؟',
  'dont, preposition + lequel, où or ce + pronoun?': 'dont، حرف اضافه + lequel، où یا ce + ضمیر؟',
  'Which relative pronoun is used in this phrase?':
    'در این عبارت از کدام ضمیر موصولی استفاده شده است؟',
  'the town he comes from': 'شهری که او اهل آنجاست',
  'the site people are talking about': 'محوطه‌ای که مردم دربارهٔ آن صحبت می‌کنند',
  'the book whose author is unknown': 'کتابی که نویسنده‌اش ناشناس است',
  'the castle in which he lives': 'قلعه‌ای که او در آن زندگی می‌کند',
  'the excavations during which': 'کاوش‌هایی که در جریان آن‌ها',
  'the sites I am thinking of': 'محوطه‌هایی که به آن‌ها فکر می‌کنم',
  'the town where I was born': 'شهری که در آن به دنیا آمدم',
  'the year the belfry burned down': 'سالی که برج ناقوس سوخت',
  'the day they opened': 'روزی که بازگشایی شدند',
  'what I dream of': 'آنچه رویایش را دارم',
  'what surprises me': 'آنچه مرا شگفت‌زده می‌کند',
  'what we are looking for': 'آنچه دنبالش هستیم',
  'Join the sentences': 'جمله‌ها را به هم وصل کنید',
  'Combine two sentences with the right relative pronoun.':
    'دو جمله را با ضمیر موصولی درست به هم پیوند دهید.',
  'Parler de: dont replaces de ce beffroi.': 'Parler de: ضمیر dont جایگزین de ce beffroi می‌شود.',
  'Où replaces a place. (Dans laquelle is also correct.)':
    'Où جایگزین مکان می‌شود. (Dans laquelle نیز درست است.)',
  'Preposition + lesquels, agreeing with remparts (masculine plural).':
    'حرف اضافه + lesquels، مطابق با remparts (مذکر جمع).',
  'Dont expresses possession (whose) directly before the noun, with the article.':
    'Dont مالکیت را دقیقاً پیش از اسم و همراه با حرف تعریف بیان می‌کند.',
  'Dans + lesquelles, feminine plural.': 'Dans + lesquelles، مؤنث جمع.',
  'The cathedral we are talking about is listed.':
    'کلیسای جامعی که دربارهٔ آن صحبت می‌کنیم ثبت تاریخی شده است.',
  'The town where he was born has a belfry.': 'شهری که او در آن به دنیا آمده برج ناقوس دارد.',
  'The excavations during which we found this relic lasted ten years.':
    'کاوش‌هایی که این یادگار باستانی را در جریان آن‌ها یافتیم ده سال طول کشید.',
  'I know what you dream of.': 'می‌دانم رویای چه چیزی را در سر داری.',
  'The historian whose book won a prize is famous.': 'تاریخ‌نگاری که کتابش جایزه برد مشهور است.',
  'Citadel, archives and French in the world': 'ارگ، بایگانی و زبان فرانسوی در جهان',
  'Visit a monument, search the archives and talk about languages.':
    'از یک بنای تاریخی بازدید کنید، در بایگانی جست‌وجو کنید و دربارهٔ زبان‌ها صحبت کنید.',
  'At the citadel': 'در ارگ',
  'A guide shows your group a citadel. Use vous.':
    'راهنمایی ارگی را به گروه شما نشان می‌دهد. از vous استفاده کنید.',
  'Here is the citadel we were talking about yesterday.':
    'این همان ارگی است که دیروز دربارهٔ آن صحبت می‌کردیم.',
  'S’intéresser takes à, so you need auquel.':
    'S’intéresser حرف اضافهٔ à می‌گیرد، پس به auquel نیاز دارید.',
  'Que cannot replace à + monument.': 'Que نمی‌تواند جایگزین à + monument شود.',
  'The ramparts were built in the seventeenth century.': 'باروها در قرن هفدهم ساخته شده‌اند.',
  'Dont cannot follow a preposition + noun (au pied de).':
    'Dont نمی‌تواند پس از حرف اضافه + اسم (au pied de) بیاید.',
  'The preposition de must be kept: au pied desquels.':
    'حرف اضافهٔ de باید حفظ شود: au pied desquels.',
  'In the archives': 'در بایگانی',
  'You are researching the Occupation and talk to an archivist. Use vous.':
    'دربارهٔ دوران اشغال پژوهش می‌کنید و با یک بایگان صحبت می‌کنید. از vous استفاده کنید.',
  'Parler de: you need ce dont.': 'Parler de: به ce dont نیاز دارید.',
  'Ce qui is a subject, but mon grand-père is already the subject.':
    'Ce qui نقش فاعل دارد، اما mon grand-père خود فاعل است.',
  'There is a register for which I have the key.': 'دفتر ثبتی وجود دارد که کلیدش دست من است.',
  'Avoir la clé de: dont replaces de + le registre.':
    'Avoir la clé de: ضمیر dont جایگزین de + le registre می‌شود.',
  'Où is for a place or a time.': 'Où برای مکان یا زمان است.',
  'French around the world': 'فرانسوی در سراسر جهان',
  'Two friends talk about the history of French in North America. Use tu.':
    'دو دوست دربارهٔ تاریخچهٔ زبان فرانسوی در آمریکای شمالی صحبت می‌کنند. از tu استفاده کنید.',
  'Do you know why French is spoken in Quebec?': 'می‌دانی چرا در کبک به زبان فرانسوی صحبت می‌کنند؟',
  'Dont is needed: la langue de cette colonie.': 'Dont لازم است: la langue de cette colonie.',
  'Laquelle needs a preposition.': 'Laquelle به حرف اضافه نیاز دارد.',
  'What surprises me is the mixing of languages.': 'آنچه مرا شگفت‌زده می‌کند آمیختگی زبان‌هاست.',
  'Parler de: you need ce dont, not ce que.': 'Parler de: به ce dont نیاز دارید، نه ce que.',
  'Ce qui is a subject, but on is already the subject.':
    'Ce qui نقش فاعل دارد، اما on خود فاعل است.',
  'Heritage and relatives blitz': 'مرور سریع میراث فرهنگی و ضمیرهای موصولی',
  'Use où (la ville où j’habite) or dans laquelle.':
    'از où (la ville où j’habite) یا dans laquelle استفاده کنید.',
  'After a preposition + noun use de laquelle: au bout de laquelle.':
    'پس از حرف اضافه + اسم از de laquelle استفاده کنید: au bout de laquelle.',
  'Rêver takes de: le château dont je rêve.':
    'Rêver حرف اضافهٔ de می‌گیرد: le château dont je rêve.',
  'It is a belfry, a bell tower.': 'برج ناقوس است.',
  'It is the end of colonial rule.': 'پایان سلطهٔ استعماری است.',
  'Heritage guide challenge': 'چالش راهنمای میراث فرهنگی',
  'Vocabulary and relative pronouns in one round.': 'واژگان و ضمیرهای موصولی در یک دور.',
  'S’occuper de: dont.': 'S’occuper de: ضمیر dont.',
  'Preposition + lesquels, agreeing with murs (masculine plural).':
    'حرف اضافه + lesquels، مطابق با murs (مذکر جمع).',
  'Reprocher quelque chose à quelqu’un: the thing is a direct object, so ce que.':
    'Reprocher quelque chose à quelqu’un: آن چیز مفعول مستقیم است، پس ce que.',
  'Où also stands for a period of time.': 'Où برای یک دورهٔ زمانی نیز به کار می‌رود.',
  'Avoir besoin de: dont.': 'Avoir besoin de: ضمیر dont.',

  // exercises — Courts, law & negation
  'Prévenu, plaidoirie, sursis: who and what you meet in a trial.':
    'Prévenu، plaidoirie، sursis: چه کسانی و چه چیزهایی را در یک دادگاه می‌بینید.',
  'Litige, préjudice, mise en demeure: the words of a legal conflict.':
    'Litige، préjudice، mise en demeure: واژه‌های یک اختلاف حقوقی.',
  'Inside the courtroom': 'درون تالار دادگاه',
  'Hear the lawyers': 'حرف وکلا را بشنوید',
  'Lawyer’s memory': 'حافظهٔ وکیل',
  'counsel’s speech, plea': 'دفاعیهٔ وکیل',
  'Which negation?': 'کدام نوع نفی؟',
  'Choose the word that completes the negation.':
    'واژه‌ای را انتخاب کنید که ساختار نفی را کامل می‌کند.',
  'The accused has only ten euros on him.': 'متهم فقط ده یورو همراه دارد.',
  'Ne … que means “only”: it denies everything but the amount.':
    'Ne … que به معنای «فقط» است: همه چیز جز آن مقدار را نفی می‌کند.',
  'Ne … pas would say that he has no ten euros.': 'Ne … pas به این معنا می‌شد که او ده یورو ندارد.',
  'Ne … plus means “no longer”.': 'Ne … plus به معنای «دیگر نه» است.',
  'Ni needs a second ni.': 'Ni به یک ni دوم نیاز دارد.',
  'Nobody contested the judgment.': 'هیچ‌کس به حکم اعتراض نکرد.',
  'Personne as a subject goes with ne, which becomes n’ before a vowel. There is no pas.':
    'Personne در نقش فاعل با ne می‌آید که پیش از مصوت به n’ تبدیل می‌شود. نیازی به pas نیست.',
  'Personne already makes the sentence negative: no pas.':
    'Personne خود جمله را منفی می‌کند: pas لازم نیست.',
  'Before a vowel ne becomes n’.': 'پیش از مصوت، ne به n’ تبدیل می‌شود.',
  'Ne is required, and pas is not.': 'Ne الزامی است، اما pas نه.',
  'The sentence is heavier than I thought.': 'حکم سنگین‌تر از آن است که فکر می‌کردم.',
  'After a comparative, a literary ne (the ne explétif) is often added. It is not a negation.':
    'پس از صفت تفضیلی اغلب یک ne ادبی (ne explétif) افزوده می‌شود که نفی نیست.',
  'The sentence is not negative: no pas.': 'جمله منفی نیست: pas نمی‌آید.',
  'Pensais is already conjugated: only ne is needed.':
    'Pensais از پیش صرف شده است: فقط ne لازم است.',
  'The ne explétif stands alone.': 'ne explétif به‌تنهایی می‌آید.',
  'The accused has no lawyer.': 'متهم هیچ وکیلی ندارد.',
  'After a plain negation, un/une/des become de (d’ before a vowel).':
    'پس از نفی ساده، un/une/des به de (و پیش از مصوت به d’) تبدیل می‌شوند.',
  'After ne … pas the indefinite article becomes de.':
    'پس از ne … pas حرف تعریف نکره به de تبدیل می‌شود.',
  'That is a partitive, which does not fit a countable avocat.':
    'این حرف تعریف جزئی است که برای اسم شمارش‌پذیر avocat مناسب نیست.',
  'Avocat is a countable noun: d’avocat.': 'Avocat اسمی شمارش‌پذیر است: d’avocat.',
  'She has neither the time nor the money to appeal.':
    'او نه وقت دارد و نه پول که درخواست تجدیدنظر بدهد.',
  'Ni … ni joins two negated items; the first ni follows n’a directly.':
    'Ni … ni دو مورد منفی را به هم پیوند می‌دهد؛ نخستین ni بلافاصله پس از n’a می‌آید.',
  'Ni … ni replaces pas.': 'Ni … ni جایگزین pas می‌شود.',
  'Ne is already there as n’.': 'Ne از پیش به صورت n’ آمده است.',
  'Et does not combine with ni.': 'Et با ni ترکیب نمی‌شود.',
  'The case has hardly progressed for a year.': 'پرونده یک سال است که به‌ندرت پیش رفته است.',
  'Guère is a negative adverb meaning “hardly”; it stands where pas would.':
    'Guère قید منفی به معنای «به‌ندرت» است و در جایگاه pas قرار می‌گیرد.',
  'Rien replaces a thing, and progresser has no object here.':
    'Rien جایگزین شیء می‌شود، و progresser در اینجا مفعول ندارد.',
  'Personne replaces a person.': 'Personne جایگزین شخص می‌شود.',
  'Aucun needs a noun after it.': 'Aucun به اسمی پس از خود نیاز دارد.',
  'There is neither proof nor confession in this file.': 'در این پرونده نه مدرکی هست و نه اعترافی.',
  'Ni … ni: each item has its own ni.': 'Ni … ni: هر مورد niِ مخصوص به خود را دارد.',
  'I cannot tell you the date of the trial.': 'نمی‌توانم تاریخ دادگاه را به شما بگویم.',
  'In formal French ne alone is enough with pouvoir (je ne puis).':
    'در فرانسوی رسمی ne به‌تنهایی با pouvoir کافی است (je ne puis).',
  'The prosecutor has only two witnesses to call.': 'دادستان فقط دو شاهد برای احضار دارد.',
  'Ne … que restricts: only two.': 'Ne … que محدود می‌کند: فقط دو نفر.',
  'Nothing proves his guilt.': 'هیچ چیز گناهکاری او را ثابت نمی‌کند.',
  'Rien as a subject takes ne before the verb, without pas.':
    'Rien در نقش فاعل پیش از فعل ne می‌گیرد، بدون pas.',
  'Which kind of negation?': 'کدام نوع نفی؟',
  'Plain negation, ne … que, ni … ni, or ne on its own?':
    'نفی ساده، ne … que، ni … ni یا ne به‌تنهایی؟',
  'What kind of negation is it?': 'این چه نوع نفی‌ای است؟',
  'the accused did not speak': 'متهم صحبت نکرد',
  'I see no witness': 'هیچ شاهدی نمی‌بینم',
  'she never appealed': 'او هرگز درخواست تجدیدنظر نداد',
  'he has only two days to appeal': 'او فقط دو روز برای تجدیدنظر وقت دارد',
  'I only did my duty': 'من فقط وظیفه‌ام را انجام دادم',
  'she asks for one thing only: the truth': 'او فقط یک چیز می‌خواهد: حقیقت',
  'neither the prosecutor nor the lawyer spoke': 'نه دادستان صحبت کرد و نه وکیل',
  'he neither denied nor confessed': 'او نه انکار کرد و نه اعتراف',
  'she has neither witness nor proof': 'او نه شاهدی دارد و نه مدرکی',
  'I could not answer you': 'نمی‌توانستم به شما پاسخ دهم',
  'he keeps protesting': 'او دست از اعتراض برنمی‌دارد',
  'the sentence is heavier than I thought': 'حکم سنگین‌تر از آن است که فکر می‌کردم',
  'Say it with ne': 'با ne بگویید',
  'Rewrite the sentence with the negation asked for.':
    'جمله را با نوع نفی خواسته‌شده بازنویسی کنید.',
  'Ne goes before the verb and que before the element that remains.':
    'Ne پیش از فعل می‌آید و que پیش از عنصر باقی‌مانده.',
  'Ni … ni replaces pas, with one ni before each element.':
    'Ni … ni جایگزین pas می‌شود، با یک ni پیش از هر عنصر.',
  'Personne is the subject, followed by ne and no pas.':
    'Personne فاعل است و پس از آن ne می‌آید، بدون pas.',
  'In formal French, pouvoir (je puis) can take ne alone.':
    'در فرانسوی رسمی، pouvoir (je puis) می‌تواند به‌تنهایی ne بگیرد.',
  'The ne explétif goes before the pronoun and the verb of the comparison.':
    'ne explétif پیش از ضمیر و فعلِ جملهٔ مقایسه قرار می‌گیرد.',
  'The accused has only ten euros.': 'متهم فقط ده یورو دارد.',
  'Neither the prosecutor nor the lawyer spoke.': 'نه دادستان صحبت کرد و نه وکیل.',
  'He keeps claiming his innocence.': 'او پیوسته بر بی‌گناهی خود پافشاری می‌کند.',
  'Lawyer, clerk and interview': 'وکیل، منشی دادگاه و مصاحبه',
  'Talk about a case with the right negation.': 'دربارهٔ یک پرونده با ساختار نفی درست صحبت کنید.',
  'With your lawyer': 'با وکیلتان',
  'You are the accused and talk to your lawyer. Use vous.':
    'شما متهم هستید و با وکیلتان صحبت می‌کنید. از vous استفاده کنید.',
  'The prosecutor has neither proof nor a direct witness.':
    'دادستان نه مدرکی دارد و نه شاهد مستقیمی.',
  'Personne needs ne before the verb.': 'Personne پیش از فعل به ne نیاز دارد.',
  'Personne already carries the negation: no pas.': 'Personne خود بار منفی دارد: pas لازم نیست.',
  'Not so fast: the investigation is not over.': 'نه به این زودی: تحقیقات تمام نشده است.',
  'Ne goes before the verb, not after it.': 'Ne پیش از فعل می‌آید، نه پس از آن.',
  'Pas has no place here: in formal French ne alone is enough.':
    'Pas در اینجا جایی ندارد: در فرانسوی رسمی ne به‌تنهایی کافی است.',
  'At the clerk’s office': 'در دفتر دادگاه',
  'You have received a formal notice and talk to a clerk. Use vous.':
    'اخطار رسمی (اظهارنامه) دریافت کرده‌اید و با منشی دادگاه صحبت می‌کنید. از vous استفاده کنید.',
  'Have you received a formal notice?': 'آیا اخطار رسمی دریافت کرده‌اید؟',
  'Ni … ni replaces pas: never combine them.':
    'Ni … ni جایگزین pas می‌شود: هرگز آن‌ها را با هم ترکیب نکنید.',
  'The second element needs its own ni.': 'عنصر دوم به niِ مخصوص به خود نیاز دارد.',
  'You can make a free appeal.': 'می‌توانید درخواست تجدیدنظر رایگان ثبت کنید.',
  'In a compound tense, ne goes before the auxiliary and pas after it.':
    'در زمان‌های مرکب، ne پیش از فعل کمکی و pas پس از آن می‌آید.',
  'Pas follows the auxiliary, not the participle.':
    'Pas پس از فعل کمکی می‌آید، نه پس از صفت مفعولی.',
  'Interview with a jurist': 'مصاحبه با یک حقوقدان',
  'You are a journalist and interview a jurist. Use vous.':
    'شما خبرنگار هستید و با یک حقوقدان مصاحبه می‌کنید. از vous استفاده کنید.',
  'People say justice is slow. That is true, but not always.':
    'می‌گویند دستگاه قضایی کند است. درست است، اما نه همیشه.',
  'The ne explétif is not followed by pas.': 'پس از ne explétif واژهٔ pas نمی‌آید.',
  'Pas would turn it into a real negation, and ne would be missing.':
    'Pas آن را به نفی واقعی تبدیل می‌کند و ne هم جا می‌افتد.',
  'A person using the courts must know the deadlines.':
    'کسی که به دادگاه مراجعه می‌کند باید مهلت‌های قانونی را بداند.',
  'Pas goes before the infinitive-dependent verb: il ne doit pas attendre.':
    'Pas پیش از فعل مصدری می‌آید: il ne doit pas attendre.',
  'For people use personne: n’épargne personne.':
    'برای اشخاص از personne استفاده کنید: n’épargne personne.',
  'Law and negation blitz': 'مرور سریع حقوق و نفی',
  'That says he has more than ten euros. “Only” is je n’ai que dix euros.':
    'آن جمله می‌گوید بیش از ده یورو دارد. «فقط» به صورت je n’ai que dix euros گفته می‌شود.',
  'Personne already negates the sentence: personne n’a parlé.':
    'Personne خود جمله را منفی می‌کند: personne n’a parlé.',
  'It adds nothing negative.': 'هیچ معنای منفی اضافه نمی‌کند.',
  'It is an acquittal.': 'تبرئه است.',
  'He is a bailiff.': 'مأمور ابلاغ و اجرای احکام است.',
  'Court clerk challenge': 'چالش منشی دادگاه',
  'Vocabulary and negation in one round.': 'واژگان و نفی در یک دور.',
  'Ne … que: only two days remain.': 'Ne … que: فقط دو روز باقی مانده است.',
  'Ni … ni: each element has its own ni.': 'Ni … ni: هر عنصر niِ خود را دارد.',
  'Personne goes with ne alone.': 'Personne تنها با ne می‌آید.',
  'The ne explétif follows a comparative.': 'ne explétif پس از صفت تفضیلی می‌آید.',
  'After a plain negation, un/une become de.': 'پس از نفی ساده، un/une به de تبدیل می‌شوند.',

  // exercises — Press, news & conditional of reserve
  'Manchette, dépêche, pigiste: how a newspaper works.':
    'Manchette، dépêche، pigiste: یک روزنامه چگونه کار می‌کند.',
  'Démenti, canular, lanceur d’alerte: the words of the information debate.':
    'Démenti، canular، lanceur d’alerte: واژه‌های بحث دربارهٔ خبر و اطلاعات.',
  'Information memory': 'حافظهٔ خبری',
  'Match each media term with its meaning.': 'هر اصطلاح رسانه‌ای را با معنایش جور کنید.',
  denial: 'تکذیبیه',
  hoax: 'خبر جعلی ساختگی، شایعهٔ جعلی',
  'Fact or reserve?': 'واقعیت یا احتیاط؟',
  'Choose the form that fits what the journalist knows.':
    'شکلی را انتخاب کنید که با میزان اطمینان خبرنگار همخوانی دارد.',
  'Unconfirmed: the minister has reportedly resigned.':
    'تأییدنشده: گفته می‌شود وزیر استعفا داده است.',
  'The conditional of reserve (aurait + participle) presents the news as not yet confirmed.':
    'شرطیِ احتیاط (aurait + صفت مفعولی) خبر را به‌عنوان خبری هنوز تأییدنشده ارائه می‌دهد.',
  'The indicative states a fact; here the news is not confirmed.':
    'وجه اخباری واقعیتی قطعی را بیان می‌کند؛ اینجا خبر تأیید نشده است.',
  'The subjunctive does not mark reserve in a main clause.':
    'وجه التزامی در بند اصلی نشانهٔ احتیاط نیست.',
  'The Élysée confirmed it: the agreement was signed yesterday.':
    'کاخ الیزه آن را تأیید کرد: توافق دیروز امضا شد.',
  'Once a fact is confirmed, the indicative is used.':
    'وقتی واقعیتی تأیید شد، از وجه اخباری استفاده می‌شود.',
  'The conditional would suggest doubt, but the news is confirmed.':
    'شرطی نشانهٔ تردید است، اما این خبر تأیید شده است.',
  'The conditional suggests doubt, and the participle is missing.':
    'شرطی نشانهٔ تردید است و صفت مفعولی هم جا افتاده است.',
  'The future does not fit “yesterday”.': 'زمان آینده با «دیروز» جور نیست.',
  'There are said to be about ten injured, but the toll is not confirmed.':
    'گفته می‌شود حدود ده نفر زخمی شده‌اند، اما آمار تأیید نشده است.',
  'Il y aurait signals that the figure is an unconfirmed report.':
    'Il y aurait نشان می‌دهد که این رقم گزارشی تأییدنشده است.',
  'The indicative would present the figure as certain.': 'وجه اخباری این رقم را قطعی جلوه می‌دهد.',
  'The imperfect describes the past, not an unconfirmed report.':
    'گذشتهٔ استمراری گذشته را توصیف می‌کند، نه گزارش تأییدنشده را.',
  'The future does not fit a toll that already exists.':
    'زمان آینده برای آماری که هم‌اکنون وجود دارد مناسب نیست.',
  'This “exclusive” turned out to be false: it was supposedly exclusive.':
    'این «خبر اختصاصی» نادرست از آب درآمد: به‌اصطلاح اختصاصی بود.',
  'Soi-disant (like prétendument) tells the reader the speaker doubts the claim.':
    'Soi-disant (مانند prétendument) به خواننده نشان می‌دهد گوینده در این ادعا تردید دارد.',
  'Certainement expresses certainty, the opposite of doubt.':
    'Certainement بیانگر قطعیت است، درست برخلاف تردید.',
  'Évidemment means “obviously”.': 'Évidemment به معنای «بدیهی است» می‌باشد.',
  'Heureusement means “luckily”.': 'Heureusement به معنای «خوشبختانه» است.',
  'It seems that the paper wanted to hide the case.':
    'به نظر می‌رسد روزنامه می‌خواسته ماجرا را پنهان کند.',
  'Il semblerait que expresses caution and is followed by the subjunctive (ait voulu).':
    'Il semblerait que بیانگر احتیاط است و پس از آن وجه التزامی (ait voulu) می‌آید.',
  'Il est certain que takes the indicative, not ait voulu.':
    'Il est certain que وجه اخباری می‌گیرد، نه ait voulu.',
  'Il est évident que takes the indicative, not ait voulu.':
    'Il est évident que وجه اخباری می‌گیرد، نه ait voulu.',
  'Il est vrai que takes the indicative, not ait voulu.':
    'Il est vrai que وجه اخباری می‌گیرد، نه ait voulu.',
  'According to the editor-in-chief, the article will be withdrawn.':
    'به گفتهٔ سردبیر، مقاله پس گرفته خواهد شد.',
  'D’après (like selon) names the source of the claim.':
    'D’après (مانند selon) منبع ادعا را نام می‌برد.',
  'Pendant means “during”.': 'Pendant به معنای «در طول» است.',
  'Parce que introduces a clause with a verb, not a person.':
    'Parce que بندی با فعل را معرفی می‌کند، نه یک شخص را.',
  'Pourtant means “yet”.': 'Pourtant به معنای «با این حال» است.',
  'According to the rumour, the prime minister has left Paris.':
    'طبق شایعه، نخست‌وزیر پاریس را ترک کرده است.',
  'The conditional of reserve: aurait + past participle.': 'شرطیِ احتیاط: aurait + صفت مفعولی.',
  'It seems that the article contains errors.': 'به نظر می‌رسد مقاله حاوی خطاهایی است.',
  'According to a source, three elected officials are involved.':
    'به گفتهٔ یک منبع، سه مقام منتخب درگیر ماجرا هستند.',
  'Être in the conditional: ils seraient.': 'Être در وجه شرطی: ils seraient.',
  'The culprit is said to be a former employee.': 'گفته می‌شود مقصر یکی از کارمندان سابق است.',
  'The conditional of reserve: il serait.': 'شرطیِ احتیاط: il serait.',
  'Fact, reserve or distance?': 'واقعیت، احتیاط یا فاصله‌گذاری؟',
  'Is the news stated as a fact, reported with reserve, or marked with a distance word?':
    'آیا خبر به‌عنوان واقعیت بیان شده، با احتیاط گزارش شده یا با واژهٔ فاصله‌گذار آمده است؟',
  'How is the information presented?': 'اطلاعات چگونه ارائه شده است؟',
  'the minister resigned yesterday, the Élysée confirmed':
    'وزیر دیروز استعفا داد، کاخ الیزه تأیید کرد',
  'the court gave its verdict this morning': 'دادگاه امروز صبح حکم خود را صادر کرد',
  'the channel broadcast a denial': 'شبکه یک تکذیبیه پخش کرد',
  'the president signed the decree': 'رئیس‌جمهور فرمان را امضا کرد',
  'the minister has reportedly resigned': 'گفته می‌شود وزیر استعفا داده است',
  'there are said to be about ten injured': 'گفته می‌شود حدود ده زخمی وجود دارد',
  'the agreement is said to be about to be signed': 'گفته می‌شود توافق در آستانهٔ امضاست',
  'the negotiations have reportedly failed': 'گفته می‌شود مذاکرات شکست خورده است',
  'this so-called exclusive was false': 'این خبر به‌اصطلاح اختصاصی نادرست بود',
  'the alleged scandal never existed': 'رسوایی ادعایی هرگز وجود نداشته است',
  'according to sources close to the case': 'به گفتهٔ منابع نزدیک به پرونده',
  'according to the witness, he was alone': 'به گفتهٔ شاهد، او تنها بوده است',
  'Take a distance': 'فاصله‌گذاری کنید',
  'Rewrite the sentence with the right reserve.': 'جمله را با احتیاط مناسب بازنویسی کنید.',
  'Avoir in the conditional + participle: the resignation is only reported.':
    'Avoir در وجه شرطی + صفت مفعولی: استعفا صرفاً گزارش شده است.',
  'Il y a becomes il y aurait; y stays before the verb.':
    'Il y a به il y aurait تبدیل می‌شود؛ y پیش از فعل می‌ماند.',
  'The conditional presents the forecast as a rumour.':
    'وجه شرطی پیش‌بینی را به‌عنوان یک شایعه ارائه می‌دهد.',
  'Être in the conditional: il serait.': 'Être در وجه شرطی: il serait.',
  'The source marker goes with the conditional perfect: aurait menti.':
    'نشانگر منبع با شرطیِ گذشته می‌آید: aurait menti.',
  'The so-called exclusive was a hoax.': 'خبر به‌اصطلاح اختصاصی یک شایعهٔ جعلی بود.',
  'The newspaper published a correction.': 'روزنامه یک اصلاحیه منتشر کرد.',
  'Newsroom, press office and phone': 'تحریریه، دفتر مطبوعاتی و تلفن',
  'Report news with the right distance.': 'خبرها را با فاصله‌گذاری درست گزارش دهید.',
  'You are a journalist and report to your editor-in-chief. Use vous.':
    'شما خبرنگار هستید و به سردبیرتان گزارش می‌دهید. از vous استفاده کنید.',
  'What do we know about the resignation?': 'دربارهٔ استعفا چه می‌دانیم؟',
  'The indicative states it as a fact; for an unconfirmed item use the conditional.':
    'وجه اخباری آن را قطعی بیان می‌کند؛ برای خبر تأییدنشده از شرطی استفاده کنید.',
  'Rien needs ne: rien n’est confirmé.': 'Rien به ne نیاز دارد: rien n’est confirmé.',
  'What is your source?': 'منبع شما چیست؟',
  'Il y a is built on avoir: il y aurait.': 'Il y a با avoir ساخته می‌شود: il y aurait.',
  'The pronoun y stays before the verb: il y aurait.': 'ضمیر y پیش از فعل می‌ماند: il y aurait.',
  'At the press office': 'در دفتر مطبوعاتی',
  'You are a journalist and question a spokesperson. Use vous.':
    'شما خبرنگار هستید و از یک سخنگو پرس‌وجو می‌کنید. از vous استفاده کنید.',
  'I am not confirming anything for now.': 'فعلاً هیچ چیز را تأیید نمی‌کنم.',
  'The future announces a fact, not a reserve.':
    'زمان آینده واقعیتی را اعلام می‌کند، نه احتیاط را.',
  'De becomes d’ before a vowel: d’être.': 'De پیش از مصوت به d’ تبدیل می‌شود: d’être.',
  'That is a groundless rumour.': 'این شایعه‌ای بی‌اساس است.',
  'After si, never use the conditional: si vous le demandez.':
    'پس از si هرگز از شرطی استفاده نکنید: si vous le demandez.',
  'Si + imperfect needs a conditional in the main clause.':
    'Si + گذشتهٔ استمراری در بند اصلی به شرطی نیاز دارد.',
  'On social media': 'در شبکه‌های اجتماعی',
  'You talk with a friend about a photo that is circulating. Use tu.':
    'با دوستی دربارهٔ عکسی که در حال دست‌به‌دست شدن است صحبت می‌کنید. از tu استفاده کنید.',
  'Have you seen this photo? It is said to be from this morning.':
    'این عکس را دیده‌ای؟ می‌گویند مال امروز صبح است.',
  'At the start of a clause peut-être needs que or inversion.':
    'در ابتدای بند، peut-être به que یا وارونگی فاعل و فعل نیاز دارد.',
  'Tu goes with méfie-toi, not méfiez-toi.': 'با tu باید méfie-toi به کار برد، نه méfiez-toi.',
  'How can we check?': 'چطور می‌توانیم بررسی کنیم؟',
  'Avant takes de before an infinitive: avant de partager.':
    'Avant پیش از مصدر حرف اضافهٔ de می‌گیرد: avant de partager.',
  'After a preposition the verb is an infinitive: partager.':
    'پس از حرف اضافه، فعل به صورت مصدر می‌آید: partager.',
  'Media and reserve blitz': 'مرور سریع رسانه و شرطیِ احتیاط',
  'It signals that the news is not confirmed.': 'نشان می‌دهد که خبر تأیید نشده است.',
  'It means “supposedly”: the speaker doubts the claim.':
    'به معنای «به‌ادعا / به‌اصطلاح» است: گوینده به ادعا تردید دارد.',
  'It is a daily newspaper.': 'روزنامهٔ روزانه است.',
  'It is defamation; the protection of sources is le secret des sources.':
    'افتراست؛ محرمانگی منابع le secret des sources نام دارد.',
  'Editor-in-chief challenge': 'چالش سردبیر',
  'Vocabulary and reserve in one round.': 'واژگان و شرطیِ احتیاط در یک دور.',
  'The conditional of reserve marks an unchecked rumour.':
    'شرطیِ احتیاط نشانهٔ شایعهٔ راستی‌آزمایی‌نشده است.',
  'Aurait + participle: reported, not confirmed.': 'Aurait + صفت مفعولی: گزارش‌شده، نه تأییدشده.',
  'Prétendument marks the speaker’s doubt.': 'Prétendument تردید گوینده را نشان می‌دهد.',
  'Il semblerait que takes the subjunctive; the others take the indicative.':
    'Il semblerait que وجه التزامی می‌گیرد؛ بقیه وجه اخباری می‌گیرند.',

  // exercises — Associations, civic life & infinitives
  'Bénévolat, cotisation, maraude: how civil society works.':
    'Bénévolat، cotisation، maraude: جامعهٔ مدنی چگونه کار می‌کند.',
  'Pétition, concertation, abstention: the words of civic life.':
    'Pétition، concertation، abstention: واژه‌های زندگی مدنی.',
  'Civic life in pictures': 'زندگی مدنی در تصویر',
  'Hear the meeting': 'جلسه را بشنوید',
  'Citizen memory': 'حافظهٔ شهروندی',
  'Match each civic term with its meaning.': 'هر اصطلاح مدنی را با معنایش جور کنید.',
  'Which infinitive?': 'کدام مصدر؟',
  'Choose the form that completes the sentence.': 'شکلی را انتخاب کنید که جمله را کامل می‌کند.',
  'After signing the petition, they went to the town hall.':
    'پس از امضای طومار، آن‌ها به شهرداری رفتند.',
  'Après is followed by the past infinitive: avoir + participle.':
    'پس از après مصدر ماضی می‌آید: avoir + صفت مفعولی.',
  'After après the action must be marked as completed: avoir signé.':
    'پس از après باید کامل شدن عمل نشان داده شود: avoir signé.',
  'The participle alone needs avoir in front of it.':
    'صفت مفعولی به‌تنهایی پیش از خود به avoir نیاز دارد.',
  'After avoir you need the participle (signé), not the infinitive.':
    'پس از avoir به صفت مفعولی (signé) نیاز دارید، نه مصدر.',
  'Before distributing the meals, the volunteers wash their hands.':
    'پیش از توزیع غذاها، داوطلبان دست‌هایشان را می‌شویند.',
  'Avant de + infinitive, when both verbs have the same subject.':
    'Avant de + مصدر، هنگامی که فاعل هر دو فعل یکی باشد.',
  'Avant que needs a subject and a subjunctive.': 'Avant que به فاعل و وجه التزامی نیاز دارد.',
  'Avant takes de, not à, before an infinitive.': 'Avant پیش از مصدر حرف اضافهٔ de می‌گیرد، نه à.',
  'Pour means “in order to”.': 'Pour به معنای «برایِ / به‌منظورِ» است.',
  'After getting back, they wrote the report.': 'پس از بازگشت، گزارش را نوشتند.',
  'Rentrer is conjugated with être, so the past infinitive is être rentré(s).':
    'Rentrer با être صرف می‌شود، پس مصدر ماضی آن être rentré(s) است.',
  'Rentrer takes être in the compound tenses.': 'Rentrer در زمان‌های مرکب با être صرف می‌شود.',
  'Étant is a participle, which does not follow après.':
    'Étant وجه وصفی است و پس از après نمی‌آید.',
  'After après an infinitive is needed, not a conjugated verb.':
    'پس از après به مصدر نیاز است، نه فعل صرف‌شده.',
  'They kept quiet for fear of being noticed.': 'از ترس اینکه دیده شوند ساکت ماندند.',
  'De peur de takes an infinitive; the passive infinitive is être remarqué(s).':
    'De peur de با مصدر می‌آید؛ مصدر مجهول آن être remarqué(s) است.',
  'Remarquer is passive here: être remarqués.': 'Remarquer در اینجا مجهول است: être remarqués.',
  'After de peur de a conjugated verb is not possible.': 'پس از de peur de فعل صرف‌شده ممکن نیست.',
  'The subjunctive goes with de peur que, not with de peur de.':
    'وجه التزامی با de peur que می‌آید، نه با de peur de.',
  'I regret not having signed the petition.': 'پشیمانم که طومار را امضا نکرده‌ام.',
  'In an infinitive, ne pas stay together in front of the verb or auxiliary.':
    'در ساختار مصدری، ne pas کنار هم پیش از فعل یا فعل کمکی قرار می‌گیرند.',
  'Ne comes before pas.': 'Ne پیش از pas می‌آید.',
  'The negation needs ne as well.': 'ساختار نفی به ne هم نیاز دارد.',
  'Pas is missing.': 'Pas جا افتاده است.',
  'To vote in the elections, you must be registered.':
    'برای رأی دادن در انتخابات، باید ثبت‌نام کرده باشید.',
  'Pour is followed by an infinitive.': 'پس از pour مصدر می‌آید.',
  'This is a conjugated form or a noun.': 'این شکل صرف‌شده یا اسم است.',
  'The present participle does not follow pour.': 'وجه وصفی حال پس از pour نمی‌آید.',
  'The participle would need avoir: pour avoir voté.':
    'صفت مفعولی به avoir نیاز دارد: pour avoir voté.',
  'After finishing their rounds, they had dinner.': 'پس از پایان گشت شبانه‌شان، شام خوردند.',
  'Before speaking, she greeted the meeting.': 'پیش از سخن گفتن، به حاضران جلسه سلام کرد.',
  'After arriving at the town hall, they handed in the file.':
    'پس از رسیدن به شهرداری، پرونده را تحویل دادند.',
  'With être the participle agrees with the subject: ils, so arrivés.':
    'با être صفت مفعولی با فاعل مطابقت می‌کند: ils، پس arrivés.',
  'He regrets not having helped the neighbours.': 'او پشیمان است که به همسایه‌ها کمک نکرده است.',
  'Negative past infinitive: ne pas avoir aidé.': 'مصدر ماضی منفی: ne pas avoir aidé.',
  'Which kind of infinitive?': 'کدام نوع مصدر؟',
  'Present infinitive, past infinitive, or negative infinitive?':
    'مصدر حال، مصدر ماضی یا مصدر منفی؟',
  'Which infinitive is it?': 'این کدام نوع مصدر است؟',
  'before voting, he read the programme': 'پیش از رأی دادن، برنامه را خواند',
  'to get involved takes time': 'مشارکت کردن زمان می‌برد',
  'they left without speaking': 'بدون حرف زدن رفتند',
  'to convince them, she spoke up': 'برای قانع کردنشان، به سخن درآمد',
  'after signing the petition': 'پس از امضای طومار',
  'after arriving at the town hall': 'پس از رسیدن به شهرداری',
  'he regrets missing the meeting': 'از اینکه جلسه را از دست داده پشیمان است',
  'without having told anyone': 'بی‌آنکه به کسی گفته باشد',
  'he decided not to vote': 'تصمیم گرفت رأی ندهد',
  'he promised not to lie any more': 'قول داد دیگر دروغ نگوید',
  'to avoid losing time, they shared out the tasks':
    'برای اینکه وقت تلف نشود، کارها را تقسیم کردند',
  'she decided not to stand': 'تصمیم گرفت نامزد نشود',
  'Join with an infinitive': 'با یک مصدر به هم وصل کنید',
  'Combine the two sentences with a preposition and an infinitive.':
    'دو جمله را با یک حرف اضافه و مصدر به هم پیوند دهید.',
  'Après takes the past infinitive: avoir + participle.':
    'Après مصدر ماضی می‌گیرد: avoir + صفت مفعولی.',
  'Rentrer takes être and the participle agrees with elle.':
    'Rentrer با être صرف می‌شود و صفت مفعولی با elle مطابقت می‌کند.',
  'Avant de + infinitive when both verbs share the subject.':
    'وقتی فاعل هر دو فعل یکی است، از avant de + مصدر استفاده کنید.',
  'Same subject: de peur de + infinitive; de becomes d’ before être.':
    'فاعل یکسان: de peur de + مصدر؛ de پیش از être به d’ تبدیل می‌شود.',
  'Ne pas stay together before the auxiliary of the past infinitive.':
    'Ne pas کنار هم پیش از فعل کمکیِ مصدر ماضی قرار می‌گیرند.',
  'Before voting, read the programme.': 'پیش از رأی دادن، برنامه را بخوانید.',
  'She regrets not having helped.': 'او پشیمان است که کمک نکرده است.',
  'After arriving late, he missed the vote.': 'چون دیر رسید، رأی‌گیری را از دست داد.',
  'Volunteer, meeting and mayor': 'داوطلب، جلسه و شهردار',
  'Talk about civic life with the right infinitive.': 'دربارهٔ زندگی مدنی با مصدر درست صحبت کنید.',
  'Joining an association': 'عضویت در یک انجمن',
  'You want to become a volunteer and talk to the coordinator. Use vous.':
    'می‌خواهید داوطلب شوید و با هماهنگ‌کننده صحبت می‌کنید. از vous استفاده کنید.',
  'Why do you want to become a volunteer?': 'چرا می‌خواهید داوطلب شوید؟',
  'Après needs the past infinitive: avoir lu.': 'Après به مصدر ماضی نیاز دارد: avoir lu.',
  'After vouloir the verb stays in the infinitive: m’engager.':
    'پس از vouloir فعل به صورت مصدر می‌ماند: m’engager.',
  'Have you already done night outreach?':
    'آیا قبلاً در گشت شبانه برای بی‌خانمان‌ها شرکت کرده‌اید؟',
  'De comes right after regretter: de ne pas l’avoir fait.':
    'De بلافاصله پس از regretter می‌آید: de ne pas l’avoir fait.',
  'After the general meeting': 'پس از مجمع عمومی',
  'You talk to a fellow member after a meeting. Use tu.':
    'پس از جلسه با یکی از هم‌عضوها صحبت می‌کنید. از tu استفاده کنید.',
  'Did you vote for the participatory budget?': 'آیا به بودجهٔ مشارکتی رأی دادی؟',
  'Après needs avoir in front of the participle.': 'Après پیش از صفت مفعولی به avoir نیاز دارد.',
  'After avoir the participle is needed: lu.': 'پس از avoir به صفت مفعولی نیاز است: lu.',
  'Why did you say nothing in the meeting?': 'چرا در جلسه هیچ چیز نگفتی؟',
  'De peur must be followed by de before an infinitive.':
    'De peur پیش از مصدر باید با de همراه شود.',
  'With the same subject, use de peur de + infinitive instead of que.':
    'با فاعل یکسان، به‌جای que از de peur de + مصدر استفاده کنید.',
  'With the mayor': 'با شهردار',
  'You represent a neighbourhood council and talk to the mayor. Use vous.':
    'نمایندهٔ شورای محله هستید و با شهردار صحبت می‌کنید. از vous استفاده کنید.',
  'What do you suggest for the neighbourhood?': 'برای محله چه پیشنهادی دارید؟',
  'Avant takes de before an infinitive.': 'Avant پیش از مصدر حرف اضافهٔ de می‌گیرد.',
  'After de the verb is an infinitive: décider.': 'پس از de فعل به صورت مصدر می‌آید: décider.',
  'We have already decided everything.': 'ما از پیش همه چیز را تصمیم گرفته‌ایم.',
  'The negative infinitive uses ne pas, in that order.':
    'مصدر منفی از ne pas به همین ترتیب استفاده می‌کند.',
  'In an infinitive ne and pas stay together before the verb.':
    'در مصدر، ne و pas کنار هم پیش از فعل می‌آیند.',
  'Civic life and infinitive blitz': 'مرور سریع زندگی مدنی و مصدر',
  'Say après avoir signé.': 'بگویید après avoir signé.',
  'A volunteer works without pay.': 'داوطلب بدون دستمزد کار می‌کند.',
  'It means staying away from the vote.': 'به معنای خودداری از رأی دادن است.',
  'Citizen challenge': 'چالش شهروندی',
  'Vocabulary and the infinitive in one round.': 'واژگان و مصدر در یک دور.',
  'Après + past infinitive.': 'Après + مصدر ماضی.',
  'Sans avoir + participle: without having told anyone.':
    'Sans avoir + صفت مفعولی: بی‌آنکه به کسی گفته باشد.',
  'The negative infinitive: ne pas + verb.': 'مصدر منفی: ne pas + فعل.',
  'Same subject: de peur de + infinitive.': 'فاعل یکسان: de peur de + مصدر.',

  // exercises — Climate, nature & quantifier agreement
  'Empreinte carbone, sobriété, canicule: the language of the climate debate.':
    'Empreinte carbone، sobriété، canicule: زبان بحث‌های اقلیمی.',
  'Surpêche, braconnage, pollinisation: the words of nature protection.':
    'Surpêche، braconnage، pollinisation: واژه‌های حفاظت از طبیعت.',
  'Climate in pictures': 'اقلیم در تصویر',
  'Hear the ecologist': 'حرف بوم‌شناس را بشنوید',
  'Match each environment term with its meaning.': 'هر اصطلاح زیست‌محیطی را با معنایش جور کنید.',
  'Choose the form that agrees.': 'شکلی را انتخاب کنید که مطابقت دارد.',
  'Most species are threatened.': 'بیشتر گونه‌ها در معرض تهدیدند.',
  'After la plupart des + plural noun, the verb is plural.':
    'پس از la plupart des + اسم جمع، فعل جمع می‌آید.',
  'The verb agrees with the plural noun espèces, not with la plupart.':
    'فعل با اسم جمع espèces مطابقت می‌کند، نه با la plupart.',
  'Singular and in the imperfect: it does not fit.': 'مفرد و گذشتهٔ استمراری است: مناسب نیست.',
  'This is a subjunctive form and singular.': 'این شکل التزامی و مفرد است.',
  'Most of the country is on red alert.': 'بخش عمده‌ای از کشور در وضعیت هشدار قرمز است.',
  'After la plupart du + singular noun, the verb is singular.':
    'پس از la plupart du + اسم مفرد، فعل مفرد می‌آید.',
  'Pays is singular here (du pays), so the verb is singular.':
    'Pays در اینجا مفرد است (du pays)، پس فعل مفرد است.',
  'This is a subjunctive form.': 'این شکل وجه التزامی است.',
  'A large number of species are in danger.': 'شمار زیادی از گونه‌ها در خطرند.',
  'Un grand nombre de + plural noun takes a plural verb.':
    'Un grand nombre de + اسم جمع، فعل جمع می‌گیرد.',
  'The verb agrees with the plural noun espèces.': 'فعل با اسم جمع espèces مطابقت می‌کند.',
  'Singular future: it does not agree with espèces.': 'آیندهٔ مفرد است: با espèces مطابقت ندارد.',
  'More than one farmer has already changed method.':
    'بیش از یک کشاورز از هم‌اکنون روش خود را تغییر داده است.',
  'Plus d’un takes a singular verb.': 'Plus d’un فعل مفرد می‌گیرد.',
  'Plus d’un is followed by a singular verb in standard French.':
    'در فرانسوی معیار پس از plus d’un فعل مفرد می‌آید.',
  'This is a first person plural form.': 'این شکل اول‌شخص جمع است.',
  'A plural subjunctive does not fit.': 'وجه التزامی جمع مناسب نیست.',
  'She was quite pleased with the outcome of the conference.':
    'او از نتیجهٔ کنفرانس کاملاً خشنود بود.',
  'Before a feminine adjective that starts with a consonant, tout agrees: toute contente.':
    'پیش از صفت مؤنثی که با همخوان شروع می‌شود، tout مطابقت می‌کند: toute contente.',
  'Tout stays invariable before a masculine adjective, not before a feminine one with a consonant.':
    'Tout پیش از صفت مذکر تغییرناپذیر است، نه پیش از صفت مؤنث با همخوان.',
  'Tous is masculine plural.': 'Tous مذکر جمع است.',
  'Elle is singular: toute, not toutes.': 'Elle مفرد است: toute، نه toutes.',
  'These glaciers, once immense, are quite small today.':
    'این یخچال‌های طبیعی که روزگاری عظیم بودند، امروز کاملاً کوچک شده‌اند.',
  'Before a masculine adjective, the adverb tout does not change.':
    'پیش از صفت مذکر، قید tout تغییر نمی‌کند.',
  'Tous would mean “all of them are small”, a different idea.':
    'Tous به معنای «همه‌شان کوچک‌اند» می‌شود که مفهومی متفاوت است.',
  'Toute is feminine singular.': 'Toute مؤنث مفرد است.',
  'Toutes is feminine plural.': 'Toutes مؤنث جمع است.',
  'Most inhabitants are ready to change their habits.':
    'بیشتر ساکنان آماده‌اند عادت‌هایشان را تغییر دهند.',
  'La plupart des + plural noun: plural verb.': 'La plupart des + اسم جمع: فعل جمع.',
  'Many towns have already adopted a climate plan.':
    'شهرهای زیادی از هم‌اکنون برنامهٔ اقلیمی تصویب کرده‌اند.',
  'Bon nombre de + plural noun: plural verb.': 'Bon nombre de + اسم جمع: فعل جمع.',
  'More than one town has signed the charter.': 'بیش از یک شهر منشور را امضا کرده است.',
  'Plus d’un(e) takes a singular verb.': 'Plus d’un(e) فعل مفرد می‌گیرد.',
  'The waves were very big that evening.': 'موج‌ها آن شب بسیار بزرگ بودند.',
  'Before a feminine plural adjective with a consonant, tout agrees: toutes grandes.':
    'پیش از صفت مؤنث جمع با همخوان، tout مطابقت می‌کند: toutes grandes.',
  'Singular, plural or both?': 'مفرد، جمع یا هر دو؟',
  'Which verb form follows the quantifier?': 'پس از این کمیت‌سنج کدام شکل فعل می‌آید؟',
  'Which verb number is used?': 'شمار فعل (مفرد یا جمع) چیست؟',
  'most species are threatened': 'بیشتر گونه‌ها در معرض تهدیدند',
  'many towns reacted': 'شهرهای زیادی واکنش نشان دادند',
  'most will not go on holiday': 'بیشترشان به تعطیلات نخواهند رفت',
  'many countries signed': 'کشورهای زیادی امضا کردند',
  'most of the staff went on strike': 'بخش عمدهٔ کارکنان اعتصاب کردند',
  'most of the country is on alert': 'بخش عمدهٔ کشور در حالت آماده‌باش است',
  'more than one mayor protested': 'بیش از یک شهردار اعتراض کرد',
  'everybody is concerned': 'همه نگران‌اند',
  'a crowd of activists blocked the road': 'انبوهی از کنشگران جاده را بستند',
  'about ten volunteers cleaned the beach': 'حدود ده داوطلب ساحل را پاک‌سازی کردند',
  'about a hundred pupils visited the reserve':
    'حدود صد دانش‌آموز از منطقهٔ حفاظت‌شده بازدید کردند',
  'a multitude of projects exist': 'انبوهی از پروژه‌ها وجود دارد',
  'Pick the sentence with the right agreement.': 'جمله‌ای را انتخاب کنید که مطابقت درستی دارد.',
  'The verb and the adjective agree with the plural noun.': 'فعل و صفت با اسم جمع مطابقت می‌کنند.',
  'Du pays is singular, so the verb is singular.': 'Du pays مفرد است، پس فعل مفرد است.',
  'Plural noun after de: plural verb, and the participle with avoir stays invariable here.':
    'اسم جمع پس از de: فعل جمع، و صفت مفعولی با avoir اینجا تغییرناپذیر می‌ماند.',
  'Plus d’un: singular noun and singular verb.': 'Plus d’un: اسم مفرد و فعل مفرد.',
  'Before a feminine adjective starting with a consonant, tout agrees.':
    'پیش از صفت مؤنثی که با همخوان آغاز می‌شود، tout مطابقت می‌کند.',
  'More than one farmer has changed method.': 'بیش از یک کشاورز روش خود را تغییر داده است.',
  'Many towns have adopted a climate plan.': 'شهرهای زیادی برنامهٔ اقلیمی تصویب کرده‌اند.',
  'Most of the time, summers are hot.': 'بیشتر اوقات، تابستان‌ها گرم است.',
  'These islands are very small.': 'این جزیره‌ها بسیار کوچک‌اند.',
  'Expert, friend and beach': 'کارشناس، دوست و ساحل',
  'Talk about the planet with the right agreement.': 'دربارهٔ سیاره با مطابقت درست فعل صحبت کنید.',
  'Interview with an expert': 'مصاحبه با یک کارشناس',
  'You are a journalist and interview an ecologist. Use vous.':
    'شما خبرنگار هستید و با یک بوم‌شناس مصاحبه می‌کنید. از vous استفاده کنید.',
  'The situation of wildlife is worrying.': 'وضعیت حیات وحش نگران‌کننده است.',
  'La plupart takes des or du, not de.': 'La plupart با des یا du می‌آید، نه با de.',
  'Yes, and more than one researcher is sounding the alarm.':
    'بله، و بیش از یک پژوهشگر زنگ خطر را به صدا درآورده است.',
  'The participle after avoir does not agree with the subject.':
    'صفت مفعولی پس از avoir با فاعل مطابقت نمی‌کند.',
  'Signer takes avoir: ont signé.': 'Signer با avoir صرف می‌شود: ont signé.',
  'The city climate plan': 'برنامهٔ اقلیمی شهر',
  'You talk to a friend about the new climate plan of your city. Use tu.':
    'با دوستی دربارهٔ برنامهٔ اقلیمی جدید شهرتان صحبت می‌کنید. از tu استفاده کنید.',
  'Did you see the city’s climate plan?': 'برنامهٔ اقلیمی شهر را دیدی؟',
  'Plus d’un is followed by a singular noun.': 'پس از plus d’un اسم مفرد می‌آید.',
  'And what do the residents think?': 'و ساکنان چه فکری می‌کنند؟',
  'Used alone, la plupart takes a plural verb.':
    'la plupart وقتی به‌تنهایی به کار می‌رود، فعل جمع می‌گیرد.',
  'Certains is plural: restent.': 'Certains جمع است: restent.',
  'Cleaning the beach': 'پاک‌سازی ساحل',
  'You talk to the organiser of a beach clean-up. Use vous.':
    'با برگزارکنندهٔ پاک‌سازی ساحل صحبت می‌کنید. از vous استفاده کنید.',
  'What are the waves like today?': 'موج‌ها امروز چطورند؟',
  'Before a feminine adjective that starts with a consonant, tout agrees: toutes petites.':
    'پیش از صفت مؤنثی که با همخوان شروع می‌شود، tout مطابقت می‌کند: toutes petites.',
  'Tous is masculine.': 'Tous مذکر است.',
  'And the sand?': 'و شن‌ها چطور؟',
  'Tout le monde takes a singular verb.': 'Tout le monde فعل مفرد می‌گیرد.',
  'Tout le monde is a fixed expression.': 'Tout le monde یک عبارت ثابت است.',
  'Climate and agreement blitz': 'مرور سریع اقلیم و مطابقت فعل',
  'Plus d’un usually takes a singular verb: plus d’un maire a protesté.':
    'Plus d’un معمولاً فعل مفرد می‌گیرد: plus d’un maire a protesté.',
  'It takes a singular verb: tout le monde est là.': 'فعل مفرد می‌گیرد: tout le monde est là.',
  'Ecologist challenge': 'چالش بوم‌شناس',
  'The plural noun glaciers gives a plural verb.': 'اسم جمع glaciers فعل جمع می‌طلبد.',
  'Plus d’un: singular verb.': 'Plus d’un: فعل مفرد.',
  'Feminine plural with a consonant: toutes petites.': 'مؤنث جمع با همخوان: toutes petites.',

  // exercises — Idioms, proverbs & figures of style
  'Poser un lapin, avoir le cafard: sayings you hear every day.':
    'Poser un lapin، avoir le cafard: اصطلاح‌هایی که هر روز می‌شنوید.',
  'Thirteen classic French proverbs and what they mean.':
    'سیزده ضرب‌المثل کلاسیک فرانسوی و معنای آن‌ها.',
  'Idioms in pictures': 'اصطلاح‌ها در تصویر',
  'Which idiom does the picture suggest?': 'تصویر به کدام اصطلاح اشاره دارد؟',
  'Hear the proverbs': 'ضرب‌المثل‌ها را بشنوید',
  'Proverb memory': 'حافظهٔ ضرب‌المثل‌ها',
  'Match each proverb with its meaning.': 'هر ضرب‌المثل را با معنایش جور کنید.',
  'image without a comparison word': 'تصویرسازی بدون ادات تشبیه',
  'deliberate exaggeration': 'اغراق آگاهانه',
  'saying less to suggest more': 'کمتر گفتن برای رساندن معنای بیشتر',
  'two contradictory words together': 'دو واژهٔ متضاد در کنار هم',
  'Name the figure': 'آرایهٔ ادبی را نام ببرید',
  'Choose the figure of style that fits the sentence.':
    'آرایهٔ ادبی متناسب با جمله را انتخاب کنید.',
  'In “This city is a jungle” there is a metaphor: no comparison word.':
    'در «این شهر یک جنگل است» استعاره (métaphore) داریم: هیچ ادات تشبیهی نیست.',
  'A métaphore replaces one thing by another without a comparison word.':
    'métaphore چیزی را بدون ادات تشبیه جایگزین چیز دیگری می‌کند.',
  'A comparaison needs a word such as comme.': 'comparaison به واژه‌ای مانند comme نیاز دارد.',
  'A litote says less to suggest more.': 'litote کمتر می‌گوید تا معنای بیشتری برساند.',
  'An antithèse opposes two ideas in parallel.':
    'antithèse دو اندیشهٔ متضاد را به‌موازات هم قرار می‌دهد.',
  'In “He is as strong as a lion” there is a comparison.':
    'در «او مثل شیر نیرومند است» تشبیه (comparaison) وجود دارد.',
  'The word comme links the two things: this is a comparaison.':
    'واژهٔ comme دو چیز را به هم پیوند می‌دهد: این یک comparaison است.',
  'A métaphore has no comparison word, and here comme is present.':
    'métaphore ادات تشبیه ندارد، در حالی که اینجا comme وجود دارد.',
  'An hyperbole exaggerates; this phrase only compares.':
    'hyperbole اغراق می‌کند؛ این عبارت فقط مقایسه می‌کند.',
  'An oxymore joins two contradictory words.': 'oxymore دو واژهٔ متضاد را در کنار هم می‌آورد.',
  '“Go, I do not hate you at all” is a litotes: saying less to suggest more.':
    '«برو، اصلاً از تو متنفر نیستم» یک litote است: کمتر گفتن برای رساندن معنای قوی‌تر.',
  'A litote denies the opposite to affirm strongly (ne te hais point = je t’aime).':
    'litote نقطهٔ مقابل را نفی می‌کند تا تأکید قوی بسازد (ne te hais point = je t’aime).',
  'An hyperbole says more, not less.': 'hyperbole بیش از اندازه می‌گوید، نه کمتر.',
  'An antithèse sets two opposites side by side.':
    'antithèse دو مفهوم متضاد را روبه‌روی هم می‌گذارد.',
  'An euphémisme softens something harsh instead of affirming by denying.':
    'euphémisme به‌جای تأکید از طریق نفی، بیان تلخ را ملایم می‌کند.',
  '“I waited an eternity” is a hyperbole.': '«یک ابدیت منتظر ماندم» یک اغراق (hyperbole) است.',
  'An hyperbole is a deliberate exaggeration.': 'hyperbole اغراق آگاهانه است.',
  'A litote understates.': 'litote کمتر از حد بیان می‌کند.',
  'An oxymore pairs two contradictory words.': 'oxymore دو واژهٔ متناقض را جفت می‌کند.',
  'An antithèse opposes two terms.': 'antithèse دو مفهوم را در تقابل می‌گذارد.',
  '“An obscure clarity” joins two opposite words: an oxymoron.':
    '«روشناییِ تیره» دو واژهٔ متضاد را کنار هم می‌آورد: پارادوکس واژگانی (oxymore).',
  'An oxymore puts two contradictory words together in one phrase.':
    'oxymore دو واژهٔ متضاد را در یک ترکیب کنار هم قرار می‌دهد.',
  'An antithèse opposes two parts in parallel, not inside a single phrase.':
    'antithèse دو بخش را به‌موازات هم در تقابل می‌گذارد، نه در دل یک ترکیب واحد.',
  'An euphémisme softens a harsh word.': 'euphémisme واژه‌ای تلخ را ملایم می‌کند.',
  'A synecdoque takes a part for the whole.': 'synecdoque جزء را به جای کل به کار می‌برد.',
  '“Drinking a glass” names the content by its container: a metonymy.':
    '«نوشیدن یک لیوان» مظروف را با نام ظرف بیان می‌کند: مجاز مرسل (métonymie).',
  'A métonymie replaces a word by another to which it is logically linked.':
    'métonymie واژه‌ای را جایگزین واژه‌ای می‌کند که با آن پیوند منطقی دارد.',
  'A métaphore relies on a resemblance, not on a logical link.':
    'métaphore بر شباهت تکیه دارد، نه بر پیوند منطقی.',
  'A personnification gives human traits to a thing.':
    'personnification ویژگی‌های انسانی به اشیا می‌بخشد.',
  'An anaphore repeats a word at the start of clauses.':
    'anaphore واژه‌ای را در آغاز بندهای پیاپی تکرار می‌کند.',
  'Saying “he has left us” for “he is dead” is a euphemism.':
    'گفتن «از میان ما رفت» به جای «مُرد» حسن تعبیر (euphémisme) است.',
  'Repeating the same word at the start of successive sentences is an anaphora.':
    'تکرار یک واژه در آغاز جمله‌های پیاپی تکرار آغازین (anaphore) است.',
  'The anaphore builds rhythm.': 'anaphore آهنگ و ریتم می‌سازد.',
  'Giving human traits to a thing is a personification.':
    'دادن ویژگی‌های انسانی به اشیا تشخیص (personnification) است.',
  'Personnification: the sea laughs.': 'Personnification: دریا می‌خندد.',
  'Saying “a hundred sails” for “a hundred boats” is a synecdoche.':
    'گفتن «صد بادبان» به جای «صد کشتی» مجاز جزء به کل (synecdoque) است.',
  'A synecdoque takes the part for the whole.': 'synecdoque جزء را به جای کل می‌آورد.',
  'Which figure?': 'کدام آرایهٔ ادبی؟',
  'Métaphore, comparaison, hyperbole or litote?': 'Métaphore، comparaison، hyperbole یا litote؟',
  'Which figure of style is it?': 'این کدام آرایهٔ ادبی است؟',
  'this city is a jungle': 'این شهر یک جنگل است',
  'her laughter of fresh rain': 'خندهٔ او همچون باران تازه',
  'time is a thief': 'زمان دزد است',
  'strong as a lion': 'نیرومند همچون شیر',
  'music takes me like a sea': 'موسیقی مرا چون دریایی با خود می‌برد',
  'quick as lightning': 'تند همچون آذرخش',
  'I am dying of hunger': 'از گرسنگی دارم می‌میرم',
  'I waited an eternity': 'یک ابدیت منتظر ماندم',
  'a noise to wake the dead': 'سروصدایی که مرده را بیدار می‌کند',
  'go, I do not hate you at all': 'برو، اصلاً از تو متنفر نیستم',
  'it is not bad at all': 'اصلاً بد نیست',
  'he is not stupid': 'آدم نادانی نیست',
  'Spot the figure': 'آرایه را تشخیص دهید',
  'Which figure of style is in the quotation?': 'در این نقل‌قول کدام آرایهٔ ادبی به کار رفته است؟',
  'Opposed terms set against each other in parallel: an antithèse.':
    'واژه‌های متضاد در تقابل موازی با یکدیگر: antithèse.',
  'Two contradictory words together in one phrase: an oxymore.':
    'دو واژهٔ متضاد در یک ترکیب: oxymore.',
  'Bruxelles stands for its inhabitants: a métonymie.':
    'Bruxelles به جای ساکنانش به کار رفته: métonymie.',
  'Trees are given human arms and feelings: a personnification.':
    'به درختان بازو و احساس انسانی داده شده: personnification.',
  'The arm stands for the whole person: a synecdoque.': 'بازو به جای کل شخص آمده است: synecdoque.',
  'Build the proverb': 'ضرب‌المثل را بسازید',
  'Little by little, the bird builds its nest.': 'کم‌کم پرنده لانه‌اش را می‌سازد.',
  'There is no smoke without fire.': 'تا نباشد چیزکی مردم نگویند چیزها.',
  'Clothes do not make the man.': 'ظاهر آدم‌ها معیار نیست (لباس راهب کسی را راهب نمی‌کند).',
  'Sleep on it.': 'شب بخواب و فردا با ذهن باز تصمیم بگیر.',
  'Whoever sows the wind reaps the storm.': 'هر که باد بکارد توفان درو می‌کند.',
  'Café, office and classroom': 'کافه، دفتر کار و کلاس درس',
  'Use idioms, proverbs and figures of style.':
    'از اصطلاح‌ها، ضرب‌المثل‌ها و آرایه‌های ادبی استفاده کنید.',
  'At the café': 'در کافه',
  'You talk to a friend about your week. Use tu.':
    'با دوستی دربارهٔ هفته‌تان صحبت می‌کنید. از tu استفاده کنید.',
  'You look tired…': 'خسته به نظر می‌رسی…',
  'Cafard is masculine: avoir le cafard.': 'Cafard مذکر است: avoir le cafard.',
  'The idiom uses avoir, not être.': 'این اصطلاح با avoir می‌آید، نه با être.',
  'And your date with Marc?': 'و قرارت با مارک چطور شد؟',
  'The expression is fixed: poser un lapin.': 'این اصطلاح ثابت است: poser un lapin.',
  'Me becomes m’ before a vowel: m’a.': 'Me پیش از مصوت به m’ تبدیل می‌شود: m’a.',
  'You talk to a colleague about a slow project. Use vous.':
    'با همکاری دربارهٔ پروژه‌ای کند صحبت می‌کنید. از vous استفاده کنید.',
  'The project is moving slowly.': 'پروژه به‌کندی پیش می‌رود.',
  'The proverb ends with nid (nest).': 'ضرب‌المثل با nid (لانه) پایان می‌یابد.',
  'Third person singular: fait.': 'سوم‌شخص مفرد: fait.',
  'Some say it will not work.': 'بعضی‌ها می‌گویند جواب نمی‌دهد.',
  'In the proverb the scalded cat fears cold water.':
    'در این ضرب‌المثل، گربهٔ آب‌داغ‌دیده از آب سرد هم می‌ترسد.',
  'Chat is singular, so échaudé.': 'Chat مفرد است، پس échaudé.',
  'In the classroom': 'در کلاس درس',
  'You discuss a poem with your teacher. Use vous.':
    'با استادتان دربارهٔ شعری گفت‌وگو می‌کنید. از vous استفاده کنید.',
  'What do you think of this text?': 'نظرتان دربارهٔ این متن چیست؟',
  'Métaphore is feminine: une métaphore.': 'Métaphore مؤنث است: une métaphore.',
  'There is no comparison word such as comme, so it is a métaphore.':
    'ادات تشبیهی مانند comme وجود ندارد، پس métaphore است.',
  'And the end of the poem?': 'و پایان شعر چطور؟',
  'Litote is feminine: une litote.': 'Litote مؤنث است: une litote.',
  'An hyperbole exaggerates; here the speaker says less.':
    'hyperbole اغراق می‌کند؛ اینجا گوینده کمتر می‌گوید.',
  'Figures and sayings blitz': 'مرور سریع آرایه‌ها و ضرب‌المثل‌ها',
  'It contains comme: it is a comparaison.': 'واژهٔ comme دارد: comparaison است.',
  'Proverbs are anonymous popular wisdom.': 'ضرب‌المثل‌ها حکمت عامیانه و بی‌نام‌ونشان‌اند.',
  'It means to take more food than one can eat.': 'به معنای بیش از توان خوردن غذا کشیدن است.',
  'Rhetoric challenge': 'چالش بلاغت',
  'Sayings and figures of style in one round.': 'ضرب‌المثل‌ها و آرایه‌های ادبی در یک دور.',
  'The word comme makes it a comparaison.': 'واژهٔ comme آن را به comparaison تبدیل می‌کند.',
  'It exaggerates deliberately.': 'آگاهانه اغراق می‌کند.',
  'It says less to suggest more.': 'کمتر می‌گوید تا معنای بیشتری برساند.',
  'Two contradictory words in one phrase.': 'دو واژهٔ متضاد در یک ترکیب.',

  // quiz options & labels
  'Participe présent (verb)': 'Participe présent (فعل)',
  'the label next to a work': 'برچسب کنار یک اثر',
  'the person who buys the works': 'کسی که آثار را می‌خرد',
  'the room for temporary shows': 'تالار نمایشگاه‌های موقت',
  'the insurance policy': 'بیمه‌نامه',
  'a bad habit': 'عادت بد',
  'a joint decision by two people': 'تصمیم مشترک دو نفر',
  'It agrees (-e, -s)': 'مطابقت می‌کند (-e، -s)',
  'It stays invariable': 'تغییرناپذیر می‌ماند',
  'a long speech on stage': 'سخنرانی طولانی روی صحنه',
  'the stage curtain': 'پردهٔ صحنه',
  'the cast list': 'فهرست بازیگران',
  'the ending where the plot is resolved': 'پایانی که گرهٔ داستان گشوده می‌شود',
  'the first chapter': 'فصل اول',
  'the narrator’s voice': 'صدای راوی',
  'the publisher’s name': 'نام ناشر',
  'se + verb': 'se + فعل',
  'the trailer': 'تیزر فیلم',
  'the close-up': 'نمای نزدیک',
  'the long take': 'برداشت بلند',
  'the editing': 'تدوین',
  'the flashback': 'بازگشت به گذشته (فلاش‌بک)',
  'dont (de + noun)': 'dont (de + اسم)',
  'où (place or time)': 'où (مکان یا زمان)',
  'a remnant of the past': 'بقایای به‌جامانده از گذشته',
  'a type of vault': 'نوعی طاق',
  'the guardian of a site': 'نگهبان محوطهٔ تاریخی',
  'the end of colonial rule': 'پایان سلطهٔ استعماری',
  'the start of an occupation': 'آغاز یک اشغال',
  'the founding of a dynasty': 'بنیان‌گذاری یک سلسله',
  'the restoration of a monument': 'مرمت یک بنای تاریخی',
  'Quelqu’un a contesté le jugement. (negative)': 'Quelqu’un a contesté le jugement. (منفی)',
  'Je ne peux pas vous le dire. (formal register)': 'Je ne peux pas vous le dire. (سبک رسمی)',
  'a decision not to prosecute': 'قرار منع تعقیب',
  'a place of detention': 'بازداشتگاه',
  'a court of appeal': 'دادگاه تجدیدنظر',
  'the limitation period': 'مرور زمان',
  'the final sentence': 'حکم نهایی',
  'a person who uses the courts': 'دادخواه (مراجعه‌کننده به دادگاه)',
  'a type of judge': 'نوعی قاضی',
  'Reserve (conditional)': 'احتیاط (وجه شرطی)',
  'Source or distance word': 'نشانگر منبع یا فاصله‌گذاری',
  'a news anchor': 'گویندهٔ خبر',
  'a letter to the editor': 'نامه به سردبیر',
  'a journalist’s right not to name informants': 'حق روزنامه‌نگار برای فاش نکردن نام منابعش',
  'a secret agreement between papers': 'توافق محرمانه میان روزنامه‌ها',
  'Comment dit-on « supposedly » avec un doute ?':
    '«به‌ادعا / به‌اصطلاح» را با لحن تردید به فرانسوی چگونه می‌گویند؟',
  'Present infinitive': 'مصدر حال',
  'Past infinitive': 'مصدر ماضی',
  'Negative infinitive': 'مصدر منفی',
  'a blank ballot': 'رأی سفید',
  'Plural verb': 'فعل جمع',
  'Singular verb': 'فعل مفرد',
  'Singular or plural': 'مفرد یا جمع',
  'A large number of towns have reacted.': 'شمار زیادی از شهرها واکنش نشان داده‌اند.',
  'More than one mayor has protested.': 'بیش از یک شهردار اعتراض کرده است.',
  'The islands are very small. (tout as an adverb)': 'جزیره‌ها بسیار کوچک‌اند. (tout در نقش قید)',
  'a power station': 'نیروگاه برق',
  'the groundwater table': 'سفرهٔ آب زیرزمینی',
  'using less energy overall': 'مصرف کمتر انرژی به‌طور کلی',
  'switching to nuclear power': 'روی آوردن به انرژی هسته‌ای',
  'a new tax on fuel': 'مالیات جدید بر سوخت',
  'bringing a species back to its habitat': 'بازگرداندن یک گونه به زیستگاهش',
  'a ban on hunting': 'ممنوعیت شکار',
  'a new form of farming': 'شیوهٔ جدیدی از کشاورزی',
  'to be very beautiful': 'بسیار زیبا بودن',
  'to be hard to see': 'به‌سختی دیده شدن',
  'to make one cry': 'کسی را به گریه انداختن',
  'time will tell': 'گذر زمان همه چیز را روشن می‌کند',
  'live and let live': 'زندگی کن و بگذار دیگران هم زندگی کنند',
  'seeing is believing': 'شنیدن کی بود مانند دیدن',
  'he who laughs last': 'خندهٔ آخر از آنِ کسی است که دیرتر می‌خندد',
  'to add seasoning': 'ادویه و چاشنی اضافه کردن',
  'to save money': 'پس‌انداز کردن',
  'to be stubborn': 'لجبازی کردن',
  'sleep on it': 'شب بخواب و فردا با فکر باز تصمیم بگیر',
  'the night is dangerous': 'شب خطرناک است',
  'work at night': 'شب‌کاری کردن',
  // French terms / cognates kept intact
  poignant: 'poignant',
};

export default frC22;
