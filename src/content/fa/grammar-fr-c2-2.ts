import type { Dict } from './translate';

/** Persian text of the FR-C2-2 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_C22_GRAMMAR_FA: Dict = {
  // Participe présent, gérondif or adjectif verbal?
  lkus3uy: 'Participe présent، gérondif یا adjectif verbal؟',
  // Three forms in -ant, three jobs
  ohxps88: 'سه شکل با -ant، سه نقش',
  // The participe présent is a verb form: invariable, and it keeps its object. With en it becomes the gérondif, wh
  n205fum:
    'Participe présent یک شکل فعلی است: تغییرناپذیر است و مفعول خود را حفظ می‌کند. با en به gérondif تبدیل می‌شود که چگونگی یا زمان را بیان می‌کند و فاعل مشترک با فعل اصلی دارد. Adjectif verbal یک صفت است: مطابقت می‌کند و در چند فعل املای متفاوتی دارد.',
  // Three forms that look alike
  mzd78td: 'سه شکل هم‌قیافه',
  // All three end in **-ant**, but they behave differently. The test is simple: does the word have an object or co
  jfprpld:
    'هر سه به **-ant** ختم می‌شوند، اما رفتار متفاوتی دارند. آزمون ساده است: آیا واژه مانند فعل مفعول یا متمم دارد، یا مانند صفت یک اسم را توصیف می‌کند؟',
  // The three -ant forms compared.
  s3i52mr: 'مقایسهٔ سه شکل -ant.',
  // verb: replaces “qui + verb” or gives a reason
  '32k02yz': 'فعل: جایگزین «qui + فعل» می‌شود یا دلیل می‌آورد',
  // adverb: how, when, why, even if
  gd3ptol: 'قید: چگونه، چه وقت، چرا، حتی اگر',
  // adjective: describes a noun, can follow être, accepts très
  w1fh12n: 'صفت: اسم را توصیف می‌کند، می‌تواند پس از être بیاید، très می‌پذیرد',
  // Form them all the same way: take the **nous** form of the present, drop **-ons** and add **-ant** (nous parlon
  faw7mmu:
    'همهٔ آن‌ها به یک شکل ساخته می‌شوند: شکل **nous** زمان حال را بگیرید، **-ons** را بردارید و **-ant** اضافه کنید (nous parlons → parlant). سه فعل بی‌قاعده‌اند: **être → étant**، **avoir → ayant**، **savoir → sachant**.',
  // Does it have an object and no agreement?
  dpd4fs9: 'آیا مفعول دارد و مطابقت نمی‌کند؟',
  // Does it only describe the noun?
  ngsr6i0: 'آیا فقط اسم را توصیف می‌کند؟',
  // The gérondif: en + -ant
  zqys4xi: 'Gérondif: en + -ant',
  // The gérondif is an invariable adverbial phrase. It always has **the same subject as the main verb** and often
  begbpi7:
    'Gérondif یک گروه قیدی تغییرناپذیر است. همیشه **همان فاعل فعل اصلی** را دارد و اغلب همزمانی دو عمل یا روش انجام کاری را بیان می‌کند: *En sortant, elle a salué le guide.* با **tout en** دو عمل در تقابل یا به موازات هم جریان دارند: *Il admire l’artiste tout en critiquant son style.*',
  // On leaving the room, she greeted the curator.
  svwf7eq: 'هنگام خروج از سالن، به متصدی موزه سلام کرد.',
  // He found his style by constantly experimenting.
  tl7ra7w: 'او سبکش را با آزمایش کردن مداوم پیدا کرد.',
  // He restores the fresco while singing.
  gb7szix: 'او در حالی که آواز می‌خواند، نقاشی دیواری را مرمت می‌کند.',
  // ✗ J’ai vu des visiteurs en discutant devant la fresque.  ✓ J’ai vu des visiteurs discutant devant la fresque.
  zig5lwx:
    '✗ J’ai vu des visiteurs en discutant devant la fresque.  ✓ J’ai vu des visiteurs discutant devant la fresque. (بازدیدکنندگان گفت‌وگو می‌کنند، نه «من»)',
  // The participe présent in writing
  b4f7aqf: 'Participe présent در نوشتار',
  // Without **en** the participle belongs to a noun or to the sentence: it replaces a relative clause (*des mécène
  hk47kbw:
    'بدون **en**، وجه وصفی به یک اسم یا به کل جمله تعلق دارد: جایگزین یک بند موصولی می‌شود (*des mécènes finançant la restauration*) یا دلیلی بیان می‌کند (*N’ayant plus d’argent, il a vendu son atelier*). ویژگی فرانسوی نوشتاری و رسمی است. نفی در اطراف آن قرار می‌گیرد: **ne … pas** (*ne connaissant pas le peintre*) یا n’ayant.',
  // A guide who speaks three languages.
  f07zodr: 'راهنمایی که به سه زبان صحبت می‌کند.',
  // Not knowing the painter, I bought nothing.
  '23i6idd': 'چون نقاش را نمی‌شناختم، چیزی نخریدم.',
  // Spelling: when participle and adjective differ
  gedg7t2: 'املا: وقتی وجه وصفی و صفت تفاوت دارند',
  // For a few verbs the adjectif verbal is spelled differently from the participe présent, even though both sound
  advlj9e:
    'در چند فعل، املای adjectif verbal با participe présent فرق دارد، هرچند هر دو یکسان تلفظ می‌شوند. این جفت‌ها را بر اساس پایانشان یاد بگیرید.',
  // Participe présent and adjectif verbal spelled differently.
  n4b19lq: 'Participe présent و adjectif verbal با املای متفاوت.',
  // A quick check
  '3xulm1n': 'یک بررسی سریع',
  // If you can put très before the word or use it after être, it is an adjective and it agrees: *Cette visite est
  zoqzmuh:
    'اگر بتوانید پیش از واژه très بگذارید یا آن را پس از être به کار ببرید، صفت است و مطابقت می‌کند: *Cette visite est très fatigante.*',
  // Agreeing the past participle
  u9gglin: 'مطابقت اسم مفعول (participe passé)',
  // When does the participle take -e or -s?
  '28wyf2j': 'اسم مفعول چه زمانی -e یا -s می‌گیرد؟',
  // With être the participle agrees with the subject. With avoir it agrees only with a direct object placed before
  ot9cf26:
    'با être، اسم مفعول با فاعل مطابقت می‌کند. با avoir، فقط با مفعول مستقیمی که پیش از آن آمده باشد مطابقت می‌کند. فعل‌های انعکاسی وقتی se مفعول مستقیم باشد با se مطابقت می‌کنند. برخی موارد تغییرناپذیر می‌مانند: faire + مصدر، en برای مقدار، و فعل‌های بیانگر قیمت یا مدت.',
  // Agreement of the past participle.
  n1n1v7e: 'مطابقت اسم مفعول.',
  // Agrees with
  '2gbgwyr': 'مطابقت می‌کند با',
  // avoir, object after
  '0ar2en2': 'avoir، مفعول پس از آن',
  // avoir, object before
  yu0n11j: 'avoir، مفعول پیش از آن',
  // the object
  qqmwqgc: 'مفعول',
  // The direct object can come before the verb as **que**, as a pronoun (**le, la, l’, les**) or in a question (*Q
  '7rv20mx':
    'مفعول مستقیم می‌تواند پیش از فعل به صورت **que**، ضمیر (**le, la, l’, les**) یا در پرسش (*Quelles pièces avez-vous vues ?*) بیاید. از خود بپرسید: *چه چیزی دیدم؟* اگر پاسخ پیش از اسم مفعول قرار دارد، آن را مطابقت دهید.',
  // Reflexive verbs
  '0l5zf1z': 'فعل‌های انعکاسی',
  // In *elle s’est levée*, **se** is the direct object (she raised herself), so the participle agrees. In *elle s’
  g00xe1f:
    'در *elle s’est levée*، **se** مفعول مستقیم است، پس اسم مفعول مطابقت می‌کند. در *elle s’est lavé les mains* مفعول مستقیم **les mains** است که پس از فعل آمده، پس مطابقت ندارد. فعل‌هایی که **à** می‌گیرند (*se parler, se téléphoner, s’écrire, se plaire*) دارای **se** غیرمستقیم‌اند: اسم مفعول هرگز مطابقت نمی‌کند.',
  // Reflexive verbs and agreement.
  at3dgwt: 'فعل‌های انعکاسی و مطابقت.',
  // direct object after
  '9njklfe': 'مفعول مستقیم پس از آن',
  // se = indirect (à)
  jezl7mz: 'se = غیرمستقیم (à)',
  // direct object before
  '0emkh9s': 'مفعول مستقیم پیش از آن',
  // Cases that stay invariable
  urk01dc: 'مواردی که تغییرناپذیر می‌مانند',
  // **Faire + infinitive** never agrees. After **devoir, pouvoir, vouloir** the participle stays invariable becaus
  '23bbxfp':
    '**Faire + مصدر** هرگز مطابقت نمی‌کند. پس از **devoir, pouvoir, vouloir** اسم مفعول تغییرناپذیر می‌ماند زیرا مفعول به مصدر تعلق دارد. با **en** به معنای مقدار مطابقتی در کار نیست. قیمت یا مدت، مقدار است نه مفعول: *les quarante euros que ce roman m’a coûté*.',
  // The play the director had staged.
  '5dcmq4l': 'نمایشی که کارگردان روی صحنه برده بود.',
  // Here are the lines she had to learn.
  vzvfixy: 'این‌ها دیالوگ‌هایی هستند که او باید یاد می‌گرفت.',
  // Novels, I have read many.
  uqluzty: 'رمان، زیاد خوانده‌ام.',
  // After voir, entendre or laisser, agree only if the object does the action of the infinitive: *la comédienne qu
  '4ng8pks':
    'پس از voir، entendre یا laisser، تنها در صورتی مطابقت دهید که مفعول خود انجام‌دهندهٔ عمل مصدر باشد: *la comédienne que j’ai vue jouer* (او بازی می‌کند)، اما *les répliques qu’il a entendu chuchoter* (دیالوگ‌ها زمزمه می‌شوند).',
  // The passive and its alternatives
  '57uf1e1': 'مجهول و جایگزین‌های آن',
  // Who does what, and who do we leave out?
  '16hbuo6': 'چه کسی چه کاری می‌کند و چه کسی را حذف می‌کنیم؟',
  // The passive is être + past participle, and the participle agrees with the subject. The agent comes after par (
  sztwf1s:
    'مجهول از être + اسم مفعول ساخته می‌شود و اسم مفعول با فاعل مطابقت می‌کند. کنشگر پس از par (یا de) می‌آید. فرانسوی اغلب on + فعل معلوم، فعل ضمیری (se vendre) یا se faire + مصدر را ترجیح می‌دهد.',
  // Building the passive
  cbio2os: 'ساختن مجهول',
  // Only verbs with a direct object have a passive. The object becomes the subject, **être** takes the tense of th
  v37uvl3:
    'فقط فعل‌هایی که مفعول مستقیم دارند مجهول می‌شوند. مفعول به فاعل تبدیل می‌شود، **être** زمان فعل معلوم را می‌گیرد و اسم مفعول با فاعل جدید مطابقت می‌کند.',
  // Active and passive in several tenses.
  j2vrtht: 'معلوم و مجهول در چند زمان.',
  // The agent is introduced by **par** for a concrete action (*primé par un jury*) and by **de** with feelings or
  zse2oiu:
    'کنشگر برای عمل عینی با **par** (*primé par un jury*) و برای احساسات یا توصیف با **de** (*aimé de tous, couvert de gloire*) معرفی می‌شود. اغلب نیز حذف می‌شود: *Le voleur a été arrêté.*',
  // Avoiding the passive
  k9fvul0: 'پرهیز از مجهول',
  // French uses the passive less than English. Four common alternatives keep the agent out of sight or put the foc
  jc4zce9:
    'فرانسوی کمتر از انگلیسی از مجهول استفاده می‌کند. چهار جایگزین رایج کنشگر را از دید پنهان می‌کنند یا تمرکز را به جایی که می‌خواهید می‌برند.',
  // Ways to avoid the passive.
  pcv4aww: 'روش‌های پرهیز از مجهول.',
  // on + active verb
  n79wgcl: 'on + فعل معلوم',
  // pronominal passive
  '15t3jea': 'مجهول ضمیری',
  // a general fact about things
  wremvqr: 'واقعیتی کلی دربارهٔ چیزها',
  // a person who undergoes something
  ko2k89x: 'شخصی که کاری بر او واقع می‌شود',
  // impersonal passive
  xrttc76: 'مجهول غیرشخصی',
  // formal, administrative
  xeg4iy0: 'رسمی، اداری',
  // ✗ Il s’est fait applaudi.  ✓ Il s’est fait applaudir. (the infinitive follows, and faire does not agree)
  kp5x5yo:
    '✗ Il s’est fait applaudi.  ✓ Il s’est fait applaudir. (مصدر پس از آن می‌آید و faire مطابقت نمی‌کند)',
  // se voir + infinitive
  kr7p5u6: 'se voir + مصدر',
  // Se voir is used for something received: *Le film se voit décerner un prix.* It is formal and fits news writing
  irml6rw:
    'Se voir برای چیزی که دریافت می‌شود به کار می‌رود: *Le film se voit décerner un prix.* رسمی است و برای نگارش خبری مناسب است.',
  // Joining sentences with the right relative pronoun
  fo1ywcv: 'پیوند دادن جمله‌ها با ضمیر موصولی درست',
  // Dont replaces de + a noun. After every other preposition a thing takes lequel, laquelle, lesquels or lesquelle
  fkccacx:
    'Dont جایگزین de + اسم می‌شود. پس از هر حرف اضافهٔ دیگری، یک شیء lequel، laquelle، lesquels یا lesquelles می‌گیرد که با à و de ادغام می‌شوند (auquel، duquel). Ce dont، ce que و ce qui به معنای «آنچه» هستند و où مکان و زمان را پوشش می‌دهد.',
  // dont: replacing de + noun
  '55o6xw7': 'dont: جایگزینی de + اسم',
  // Many verbs, adjectives and nouns take **de**: *parler de, avoir besoin de, rêver de, hériter de*. When the nou
  '4glfg34':
    'بسیاری از فعل‌ها، صفت‌ها و اسم‌ها **de** می‌گیرند: *parler de, avoir besoin de, rêver de, hériter de*. وقتی اسم پس از de موصولی می‌شود، از **dont** استفاده کنید: *La cathédrale dont nous parlons.* Dont همچنین به معنای «که … آن» (مالکیت) است، همراه با حرف تعریف پیش از اسم: *L’historien dont le livre a reçu un prix.*',
  // The castle he inherited is listed.
  ns4058t: 'قلعه‌ای که به او ارث رسیده در فهرست آثار تاریخی ثبت شده است.',
  // The archives I need are closed.
  wijjvj8: 'بایگانی‌هایی که به آن‌ها نیاز دارم بسته‌اند.',
  // The ramparts, whose construction dates from the 17th century.
  hr9uc3s: 'باروهایی که ساخت آن‌ها به قرن هفدهم بازمی‌گردد.',
  // Preposition + lequel
  unvabmp: 'حرف اضافه + lequel',
  // After a preposition (**dans, pendant, sur, derrière, avec** …) a thing is introduced by **lequel**, which agre
  gb7seli:
    'پس از حرف اضافه (**dans, pendant, sur, derrière, avec** …) یک شیء با **lequel** معرفی می‌شود که با اسم مطابقت می‌کند. با **à** و **de** ادغام می‌شود. برای اشخاص، **qui** نیز پس از حرف اضافه ممکن است.',
  // lequel and its contractions.
  rudbua9: 'lequel و شکل‌های ادغام‌شدهٔ آن.',
  // masc. plural
  ostrx22: 'مذکر جمع',
  // fem. plural
  '101wwlw': 'مؤنث جمع',
  // Use the **de + lequel** forms when dont is not possible: after a noun with its own preposition (*au pied desqu
  '0s75gsq':
    'وقتی dont ممکن نیست از شکل‌های **de + lequel** استفاده کنید: پس از اسمی که حرف اضافهٔ خودش را دارد (*au pied desquels, au bout de laquelle*).',
  // ce dont, ce que, ce qui and où
  ks7i3mj: 'ce dont، ce que، ce qui و où',
  // When there is no noun in front, **ce** is added: **ce qui** (subject), **ce que** (direct object) and **ce don
  djo3luj:
    'وقتی اسمی در جلو وجود ندارد، **ce** اضافه می‌شود: **ce qui** (فاعل)، **ce que** (مفعول مستقیم) و **ce dont** (با de): *Je sais ce dont tu rêves.* **Où** جایگزین مکان یا زمان می‌شود: *la ville où je suis né, l’année où le beffroi a brûlé.*',
  // Is it the subject?
  fc1bc7r: 'آیا فاعل است؟',
  // Is it the direct object?
  uqhrtvp: 'آیا مفعول مستقیم است؟',
  // Look at the verb in the relative clause: is the thing its subject (qui), its object (que), or linked by de (do
  cmm0z5w:
    'به فعل در بند موصولی نگاه کنید: آیا آن چیز فاعلش است (qui)، مفعولش است (que)، با de پیوند خورده (dont) یا با حرف اضافهٔ دیگری (lequel)؟',
  // ne … que, ni … ni, ne alone
  '9y43kh3': 'ne … que، ni … ni، ne به‌تنهایی',
  // The finer points of French negation
  ikvk3kt: 'ظرایف نفی در فرانسوی',
  // Beyond ne … pas: ne … que means “only”, ni … ni means “neither … nor”, personne, rien and aucun can be subject
  '0sol6am':
    'فراتر از ne … pas: ne … que به معنای «فقط» است، ni … ni به معنای «نه … نه»، personne و rien و aucun می‌توانند فاعل باشند، و فرانسوی رسمی می‌تواند ne را به‌تنهایی به کار ببرد یا یک ne explétif اضافه کند که نفی نیست.',
  // ne … que and ni … ni
  '58wp247': 'ne … que و ni … ni',
  // **Ne … que** is not a real negation: it means “only” and keeps the article. **Ni … ni** links two negated item
  fb0vk61:
    '**Ne … que** یک نفی واقعی نیست: به معنای «فقط» است و حرف تعریف را حفظ می‌کند. **Ni … ni** دو مورد منفی را به هم وصل می‌کند و با فعل به **ne** نیاز دارد اما نه **pas**: *Elle n’a ni témoin ni preuve.* Un، une و des معمولاً پس از ni حذف می‌شوند.',
  // He has only circumstantial evidence.
  xhxesk7: 'او فقط شواهد غیرمستقیم دارد.',
  // She has neither a witness nor proof.
  '3th8rq9': 'او نه شاهدی دارد و نه مدرکی.',
  // He neither denied nor confessed.
  '115t6bo': 'او نه انکار کرد و نه اعتراف.',
  // personne, rien, aucun and pas de
  vbn0qpx: 'personne، rien، aucun و pas de',
  // **Personne**, **rien** and **aucun** can be the subject; they come first and **ne** stays before the verb, wit
  goxwsun:
    '**Personne**، **rien** و **aucun** می‌توانند فاعل باشند؛ در ابتدا می‌آیند و **ne** بدون pas پیش از فعل می‌ماند: *Personne n’a parlé. Rien ne prouve cette version.* پس از نفی، **un, une, des** به **de** (و پیش از واکه به **d’**) تبدیل می‌شوند: *Je n’ai pas de preuve.*',
  // Negative words and where they go.
  '0hwzfy1': 'واژه‌های منفی و جایگاه آن‌ها.',
  // As subject
  '4pigloh': 'به‌عنوان فاعل',
  // As object
  ah3wv5m: 'به‌عنوان مفعول',
  // ne alone and the ne explétif
  pfypwq4: 'ne به‌تنهایی و ne explétif',
  // In formal or literary French, **ne** can stand alone with a few verbs: *je ne puis, je ne sais, il ne cesse de
  '7vr422m':
    'در فرانسوی رسمی یا ادبی، **ne** می‌تواند با چند فعل به‌تنهایی بیاید: *je ne puis, je ne sais, il ne cesse de, elle n’ose.* آن را با **ne explétif** اشتباه نگیرید که هیچ معنای منفی اضافه نمی‌کند: *Elle est plus habile qu’on ne le pensait. Je crains qu’il ne vienne.*',
  // Does the sentence deny something?
  d16zqtz: 'آیا جمله چیزی را انکار می‌کند؟',
  // Formal verb with a negative meaning?
  gji79mk: 'فعل رسمی با معنای منفی؟',
  // After a comparative or craindre?
  '0ne2p9p': 'پس از صفت تفضیلی یا craindre؟',
  // If you can remove the ne without changing the meaning, it is an explétif ne, not a negation.
  rhgghxz: 'اگر بتوانید ne را بدون تغییر معنا حذف کنید، یک ne explétif است، نه نفی.',
  // Reserve: conditional and distance markers
  xrv4d6x: 'احتیاط در نقل: وجه شرطی و نشانگرهای فاصله‌گذاری',
  // Reporting news without vouching for it
  jvhy31w: 'گزارش خبر بدون تضمین صحت آن',
  // The conditional of reserve (conditionnel journalistique) presents a piece of information as unconfirmed. Sourc
  '0ecx7xl':
    'وجه شرطیِ احتیاط (conditionnel journalistique) اطلاعاتی را به‌عنوان تأییدنشده ارائه می‌دهد. نشانگرهای منبع و فاصله‌گذاری (selon, d’après, soi-disant, prétendument, il semblerait que) در همین جهت عمل می‌کنند. واقعیت تأییدشده در indicatif می‌ماند.',
  // The conditional of reserve
  gafjxu5: 'وجه شرطیِ احتیاط',
  // The press uses the conditional to report information it cannot guarantee: *Le ministre aurait démissionné.* Th
  hw8rip8:
    'مطبوعات از conditionnel برای گزارش اطلاعاتی که نمی‌توانند تضمین کنند استفاده می‌کنند: *Le ministre aurait démissionné.* گوینده مسئولیت ادعا را بر عهده نمی‌گیرد. زبان‌شناسان به این کارکرد نام‌های مختلفی می‌دهند (conditionnel journalistique, d’emprunt, de rumeur) و بر سر تحلیل آن اختلاف دارند؛ برای زبان‌آموزان اثر آن مهم است: **تردید یا فاصله‌گذاری**.',
  // Same news, two degrees of certainty.
  olmq6sb: 'یک خبر، دو درجهٔ اطمینان.',
  // Unconfirmed (conditional)
  k5p3mx1: 'تأییدنشده (conditionnel)',
  // The conditional of reserve is for reports. It never follows si in a condition.
  '1m8fu8n': 'وجه شرطی احتیاط برای گزارش‌هاست. در یک شرط هرگز پس از si نمی‌آید.',
  // Naming the source and marking doubt
  sinpgyt: 'ذکر منبع و نشانه‌گذاری تردید',
  // A named source can be added with **selon**, **d’après** or **à en croire**: *Selon la police, le suspect serai
  '7oblhg0':
    'منبع مشخص را می‌توان با **selon**، **d’après** یا **à en croire** افزود: *Selon la police, le suspect serait en fuite.* قیدها و صفت‌ها فاصلهٔ گوینده را نشان می‌دهند: **soi-disant**، **prétendument**، **prétendu**، **apparemment**. عبارت **il semblerait que** محتاطانه است و با subjonctif می‌آید: *Il semblerait que le chiffre soit exagéré.*',
  // According to a witness, he was alone.
  f31mgr4: 'به گفتهٔ یک شاهد، او تنها بوده است.',
  // This so-called exclusive was false.
  '3n68v5w': 'این خبر به‌اصطلاح اختصاصی نادرست بود.',
  // It seems that the paper lied.
  skq0vmk: 'به نظر می‌رسد روزنامه دروغ گفته است.',
  // Choosing the right degree
  b100lvl: 'انتخاب درجهٔ مناسب',
  // Before writing, ask how sure you are: if an official source confirmed the fact, use the indicative; if you onl
  '0k6y6a2':
    'پیش از نوشتن، بپرسید چقدر مطمئنید: اگر منبع رسمی واقعیت را تأیید کرده، از indicatif استفاده کنید؛ اگر فقط یک شایعه یا یک منبع منفرد دارید، از conditionnel یا نشانگر فاصله‌گذاری استفاده کنید.',
  // Is the fact confirmed?
  '9r4eqd1': 'آیا واقعیت تأیید شده است؟',
  // Distance marker
  otfs3b7: 'نشانگر فاصله‌گذاری',
  // Do you doubt the claim?
  '9ivc4lm': 'آیا به این ادعا شک دارید؟',
  // Add “paraît-il” in your head: if the sentence still sounds right, the conditional of reserve fits.
  bz8rshy:
    'در ذهنتان «paraît-il» را اضافه کنید: اگر جمله هنوز درست به نظر برسد، وجه شرطی احتیاط مناسب است.',
  // The infinitive: past, negative, after prepositions
  epfhlpb: 'مصدر: گذشته، منفی، پس از حروف اضافه',
  // Saying what comes before, after and without
  '7zo9e3t': 'بیان آنچه پیش از، پس از و بدونِ چیزی رخ می‌دهد',
  // The past infinitive (avoir or être + participle) shows an action that is completed before another one, and apr
  kb3u35q:
    'مصدر گذشته (avoir یا être + اسم مفعول) عملی را نشان می‌دهد که پیش از عمل دیگری تمام شده است و پس از après همیشه همین شکل می‌آید. Avant de، pour، sans، afin de و de peur de وقتی هر دو فعل فاعل مشترک دارند با مصدر می‌آیند. در مصدر منفی، ne و pas کنار هم می‌مانند.',
  // The past infinitive
  '8zy7i3i': 'مصدر گذشته',
  // It is built with **avoir** or **être** in the infinitive and the past participle, with the same choice of auxi
  chosa79:
    'با مصدر **avoir** یا **être** و اسم مفعول ساخته می‌شود، با همان انتخاب فعل کمکی و همان مطابقتِ passé composé. عملی را نشان می‌دهد که پیش از عمل دیگری کامل شده است. پس از **après** همیشه به کار می‌رود: *Après avoir signé la pétition, ils sont allés à la mairie.* با être، اسم مفعول با فاعل مطابقت می‌کند: *Après être arrivés…*',
  // Present and past infinitive.
  '29b3lyf': 'مصدر حال و گذشته.',
  // Past
  '7bq7xxo': 'گذشته',
  // These prepositions take an infinitive when the two verbs have the **same subject**: *Avant de voter, lisez le
  '6wpbxe7':
    'این حروف اضافه وقتی دو فعل **فاعل یکسان** دارند با مصدر می‌آیند: *Avant de voter, lisez le programme. Ils se sont tus de peur d’être remarqués.* با فاعل متفاوت، از حرف ربط استفاده کنید: *avant que, de peur que* (با subjonctif). **Sans** و **pour** نیز می‌توانند مصدر گذشته بگیرند: *sans avoir prévenu personne.*',
  // Before deciding, you must consult.
  zxlzu7q: 'پیش از تصمیم‌گیری، باید مشورت کنید.',
  // She left without telling anyone.
  dqvapj5: 'او بدون خبر دادن به کسی رفت.',
  // He keeps quiet for fear of being wrong.
  '89eto93': 'از ترس اشتباه کردن سکوت می‌کند.',
  // The negative infinitive
  '223mpp2': 'مصدر منفی',
  // Put **ne pas** (or *ne plus, ne jamais, ne rien*) together before the infinitive. In the past infinitive they
  '7fp2gsw':
    '**ne pas** (یا *ne plus, ne jamais, ne rien*) را کنار هم پیش از مصدر بگذارید. در مصدر گذشته، پیش از فعل کمکی می‌آیند: *Je regrette de ne pas avoir signé.* ضمیر مفعولی میان pas و فعل قرار می‌گیرد: *de ne pas l’avoir fait.*',
  // Same time as the main verb?
  sz0jbja: 'همزمان با فعل اصلی؟',
  // Done before the main verb?
  '6xplel2': 'پیش از فعل اصلی انجام شده؟',
  // Other subject
  c2r67ct: 'فاعل دیگر',
  // Two different subjects?
  gqgk2r8: 'دو فاعل متفاوت؟',
  // Ask who does both actions. If it is the same person, an infinitive works; if not, use que and the subjunctive.
  '5fk9aas':
    'بپرسید چه کسی هر دو عمل را انجام می‌دهد. اگر یک نفر است، مصدر جواب می‌دهد؛ اگر نه، از que و subjonctif استفاده کنید.',
  // Agreement with quantifiers and tout
  hrw21gi: 'مطابقت با کمیت‌نماها و tout',
  // Which verb after la plupart, un grand nombre, plus d’un?
  '5lnpne9': 'پس از la plupart، un grand nombre و plus d’un چه فعلی می‌آید؟',
  // After a quantifier the verb usually agrees with the noun that follows: plural after la plupart des, bon nombre
  nj3yiw9:
    'پس از یک کمیت‌نما، فعل معمولاً با اسمی که پس از آن می‌آید مطابقت می‌کند: جمع پس از la plupart des، bon nombre de و un grand nombre de، مفرد پس از la plupart du. Plus d’un فعل مفرد می‌گیرد، اسم‌های جمعی مانند une foule de هر دو را می‌پذیرند، و tout بسته به نقش خود مطابقت می‌کند یا تغییرناپذیر می‌ماند.',
  // With **la plupart de** the verb agrees with the noun after *de*: *La plupart des espèces sont menacées* (plura
  s49seti:
    'با **la plupart de** فعل با اسم پس از *de* مطابقت می‌کند: *La plupart des espèces sont menacées* (جمع)، *La plupart du personnel a fait grève* (مفرد). وقتی به‌تنهایی به کار رود، **la plupart** فعل جمع می‌گیرد: *La plupart n’iront pas en vacances.* **Bon nombre de** و **un grand nombre de** + اسم جمع نیز فعل جمع می‌گیرند.',
  // Most inhabitants are in favour.
  tt8rnjk: 'بیشتر ساکنان موافق‌اند.',
  // Most of the country is on alert.
  fumkd5g: 'بخش عمدهٔ کشور در حالت آماده‌باش است.',
  // Many towns have reacted.
  eiuuuh4: 'شهرهای بسیاری واکنش نشان داده‌اند.',
  // plus d’un and collective nouns
  '8rtab1q': 'plus d’un و اسم‌های جمعی',
  // **Plus d’un** is followed by a singular noun and a singular verb: *Plus d’un maire a protesté.* A **collective
  wzyr7hu:
    'پس از **plus d’un** اسم مفرد و فعل مفرد می‌آید: *Plus d’un maire a protesté.* یک **اسم جمعی** به‌تنهایی فعل مفرد می‌گیرد (*La foule est unanime*). وقتی اسم جمعی پس از آن بیاید، فعل می‌تواند مفرد یا جمع باشد: *Une foule de militants a / ont bloqué la route.* هر دو مطابقت یافت می‌شوند، پس آن را انتخاب نویسنده بدانید.',
  // Quantifier and verb.
  v2a9gg8: 'کمیت‌نما و فعل.',
  // la plupart des + plural
  jze2i9o: 'la plupart des + جمع',
  // la plupart du + singular
  qwbtbx2: 'la plupart du + مفرد',
  // plus d’un + singular
  fgzfdt6: 'plus d’un + مفرد',
  // une foule de + plural
  lh0bwwt: 'une foule de + جمع',
  // singular or plural
  e20hen3: 'مفرد یا جمع',
  // tout: adjective, pronoun, adverb
  '1kyhcyg': 'tout: صفت، ضمیر، قید',
  // As an **adjective** tout agrees with the noun (*tout le monde, toute la ville, tous les jours, toutes les îles
  fu8jmyz:
    'به‌عنوان **صفت**، tout با اسم مطابقت می‌کند (*tout le monde, toute la ville, tous les jours, toutes les îles*). به‌عنوان **قید** به معنای «کاملاً»، پیش از صفت مذکر تغییرناپذیر می‌ماند (*tout petit*) اما پیش از صفت مؤنثی که با همخوان شروع می‌شود مطابقت می‌کند (*toutes petites*). پیش از صفت مؤنث آغازشده با واکه، کاربرد متفاوت است: قاعدهٔ سنتی *tout* را نگه می‌دارد، اما امروزه بیشتر افراد همه‌جا *toute* می‌نویسند.',
  // Does it stand before a noun?
  yvaky68: 'آیا پیش از یک اسم قرار دارد؟',
  // adverb, masculine
  ec8g3k6: 'قید، مذکر',
  // Does it stand before a masculine adjective?
  ja78xxf: 'آیا پیش از یک صفت مذکر قرار دارد؟',
  // adverb, feminine
  '4ke6qfg': 'قید، مؤنث',
  // Before a feminine adjective with a consonant?
  zgb9kxg: 'پیش از یک صفت مؤنث آغازشده با همخوان؟',
  // Replace tout by “complètement”. If that works, it is an adverb: it varies only before a feminine adjective tha
  domhoth:
    '«complètement» را جایگزین tout کنید. اگر درست درآمد، قید است: تنها پیش از صفت مؤنثی که با همخوان شروع شود تغییر می‌کند.',
  // Figures of style
  dfgkx1w: 'آرایه‌های ادبی (Figures de style)',
  // Naming the images, contrasts and exaggerations in a text
  '1bn0wqx': 'نام‌گذاری تصویرها، تضادها و اغراق‌ها در یک متن',
  // Figures of style are ways of saying something that go beyond the plain meaning. A métaphore replaces a thing b
  w7cwora:
    'آرایه‌های ادبی روش‌هایی برای بیان هستند که فراتر از معنای ساده می‌روند. Métaphore (استعاره) چیزی را بدون ادات تشبیه جایگزین چیز دیگری می‌کند، comparaison (تشبیه) از comme استفاده می‌کند، litote کمتر می‌گوید، hyperbole (اغراق) بیشتر می‌گوید و oxymore (متناقض‌نما) دو واژهٔ متضاد را کنار هم می‌گذارد.',
  // Images: métaphore and comparaison
  '75ywul2': 'تصویرها: métaphore و comparaison',
  // Both put two things side by side. In a **comparaison** a word links them (**comme**, **tel**, **semblable à**)
  jm8i3a0:
    'هر دو، دو چیز را کنار هم می‌گذارند. در **comparaison** واژه‌ای آن‌ها را پیوند می‌دهد (**comme**، **tel**، **semblable à**): *La musique souvent me prend comme une mer* (بودلر). در **métaphore** چنین واژه‌ای وجود ندارد: *Son rire de pluie fraîche* (گراک)، *Cette ville est une jungle.* آرایه‌های مرتبط، **personnification** (تشخیص: دادن ویژگی‌های انسانی به یک شیء) و **périphrase** (عبارت توصیفی به‌جای یک واژه: *le Roi des Astres* برای خورشید) هستند.',
  // He is as strong as a lion. (comparaison)
  cxwj5eq: 'او به نیرومندی شیر است. (comparaison)',
  // This city is a jungle. (métaphore)
  zgx9a8q: 'این شهر یک جنگل است. (métaphore)',
  // Their despairing arms. (personnification of trees)
  ds7ktim: 'بازوان ناامیدشان. (personnification درختان)',
  // More, less, softer: hyperbole, litote, euphémisme
  '62bbdql': 'بیشتر، کمتر، نرم‌تر: hyperbole، litote، euphémisme',
  // An **hyperbole** exaggerates on purpose: *J’ai attendu une éternité.* A **litote** says less to suggest more,
  rcw5v29:
    '**Hyperbole** (اغراق) عمداً بزرگ‌نمایی می‌کند: *J’ai attendu une éternité.* **Litote** (کم‌گویی برای رساندن معنای بیشتر) اغلب با نفی متضاد عمل می‌کند: *Va, je ne te hais point* (کورنی). **Euphémisme** (به‌گویی) ایده‌ای تلخ را نرم می‌کند: *Il nous a quittés.* از خود بپرسید آیا گوینده بزرگ‌نمایی می‌کند، با نفی کم‌گویی می‌کند، یا از واژه‌ای تند پرهیز می‌کند.',
  // Does it say much more than the facts?
  r57pl4q: 'آیا بسیار بیش از واقعیت می‌گوید؟',
  // Does it deny the opposite to affirm?
  '364tzlg': 'آیا متضاد را نفی می‌کند تا تأیید کند؟',
  // Does it soften a hard word?
  a0aphog: 'آیا واژه‌ای تند را نرم می‌کند؟',
  // Contrast and substitution
  '9pn4h2b': 'تضاد و جایگزینی',
  // An **antithèse** puts opposed ideas in a parallel structure: *Je vis, je meurs ; je me brûle et me noie* (Labé
  '095sajw':
    '**Antithèse** (تضاد) ایده‌های متقابل را در ساختاری موازی قرار می‌دهد: *Je vis, je meurs ; je me brûle et me noie* (لابه). **Oxymore** (متناقض‌نما) دو واژهٔ متضاد را در یک عبارت می‌آورد: *Éphémère immortel* (والری). **Métonymie** (مجاز) واژه‌ای را با واژه‌ای دارای پیوند منطقی جایگزین می‌کند (ظرف به جای مظروف، نویسنده به جای اثر، مکان به جای مردم: *Bruxelles chantait*)؛ **synecdoque** نوعی métonymie است که در آن جزء به‌جای کل می‌آید (*Mon bras…* برای شخص). **Anaphore** (تکرار آغازین) واژه‌ای را در آغاز بندهای موازی تکرار می‌کند.',
  // One word standing for another? Think métonymie. Two opposites inside one phrase? Oxymore. Two opposites in par
  lgebtu4:
    'واژه‌ای به‌جای واژه‌ای دیگر؟ به métonymie فکر کنید. دو متضاد درون یک عبارت؟ Oxymore. دو متضاد در بندهای موازی؟ Antithèse.',
};

export default FR_C22_GRAMMAR_FA;
