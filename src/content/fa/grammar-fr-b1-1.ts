import type { Dict } from './translate';

/** Persian text of the FR-B1-1 grammar lessons, keyed by hashText(English); the comments show the English. */
const FR_B11_GRAMMAR_FA: Dict = {
  // The present subjunctive
  '059ny7q': 'وجه التزامی حال (subjonctif présent)',
  // What follows il faut que?
  gqjrsp2: 'بعد از il faut que چه می‌آید؟',
  // After il faut que, il vaut mieux que, vouloir que and expressions of feeling or doubt, the verb after que is i
  z5vxdku:
    'پس از il faut que، il vaut mieux que، vouloir que و عبارت‌های احساس یا تردید، فعل بعد از que در وجه التزامی (subjonctif) می‌آید. ریشهٔ صیغهٔ ils را بردارید و شناسه‌های -e, -es, -e, -ions, -iez, -ent را اضافه کنید. چند فعل ریشهٔ بی‌قاعده دارند.',
  // How the subjunctive is formed
  lyck8hv: 'نحوهٔ ساخت وجه التزامی (subjonctif)',
  // Take the **ils form** of the present and drop **-ent**: *ils parlent* → **parl-**, *ils prennent* → **prenn-**
  pf0cq6y:
    '**صیغهٔ ils** زمان حال را بردارید و **-ent** را حذف کنید: *ils parlent* → **parl-**، *ils prennent* → **prenn-**. سپس **-e, -es, -e, -ions, -iez, -ent** را اضافه کنید. برای **nous** و **vous** به جای آن از ریشهٔ *nous* استفاده می‌شود (*nous prenons* → **que nous prenions**)، بنابراین شناسه‌های -ions و -iez مانند imparfait تلفظ می‌شوند.',
  // Regular and stem-changing verbs after “que”.
  '3wafonb': 'فعل‌های باقاعده و با تغییر ریشه پس از «que».',
  // Same as the present
  '058u60h': 'یکسان با زمان حال',
  // For -er verbs the je, tu, il and ils forms look like the present: il faut que tu parles. Only nous and vous (p
  '0hjmcog':
    'در فعل‌های با پسوند -er، صیغه‌های je، tu، il و ils شبیه زمان حال هستند: il faut que tu parles. فقط nous و vous (parlions، parliez) و فعل‌های بی‌قاعده وجه التزامی را به‌روشنی نشان می‌دهند.',
  // Irregular verbs
  v3brxmd: 'فعل‌های بی‌قاعده',
  // Seven common verbs do not follow the ils-stem rule. Learn them as sets: **être, avoir, aller, faire, pouvoir,
  zjbk2fi:
    'هفت فعل پرکاربرد از قاعدهٔ ریشهٔ ils پیروی نمی‌کنند. آن‌ها را یکجا یاد بگیرید: **être, avoir, aller, faire, pouvoir, savoir, vouloir**.',
  // Irregular subjunctive stems.
  q73v5be: 'ریشه‌های بی‌قاعدهٔ وجه التزامی (subjonctif).',
  // When it is used
  '56g8ji9': 'چه زمانی به کار می‌رود',
  // The subjunctive follows **que** after expressions of necessity (*il faut que, il est important que*), advice (
  fydianv:
    'وجه التزامی پس از **que** و بعد از عبارت‌های ضرورت (*il faut que, il est important que*)، توصیه (*il vaut mieux que*)، خواست یا آرزو (*vouloir que, souhaiter que*)، احساس (*être content que*) و تردید (*douter que*) می‌آید. فاعل جملهٔ **que** باید فاعلی جدید باشد؛ با فاعل یکسان از مصدر استفاده کنید: *Je veux partir* اما *Je veux que tu partes*.',
  // You have to come to the meeting.
  wtbu2xh: 'باید به جلسه بیایی.',
  // It is better if we leave early.
  '7rn28h4': 'بهتر است زود برویم.',
  // I want you to be happy.
  l7d944b: 'می‌خواهم خوشحال باشی.',
  // Must, forbidden, allowed
  rwifpl8: 'الزام، ممنوعیت، اجازه',
  // How do I say what you have to do, must not do or may do?
  s6g32ns: 'چطور بگویم چه کاری باید انجام دهید، نباید انجام دهید یا اجازه دارید انجام دهید؟',
  // Il faut + infinitive and devoir say what you have to do, il est interdit de and il ne faut pas say what is not
  q5yy0ek:
    'ساختارهای il faut + مصدر و devoir می‌گویند چه کاری باید انجام دهید؛ il est interdit de و il ne faut pas می‌گویند چه کاری مجاز نیست؛ on a le droit de و on peut می‌گویند چه کاری مجاز است. اگر پس از il faut فاعل جدیدی بیاید، به que + وجه التزامی نیاز است.',
  // Three meanings, three groups of phrases
  bmk06lx: 'سه معنا، سه گروه عبارت',
  // Obligation, ban and permission.
  '4wzmmvq': 'الزام، ممنوعیت و اجازه.',
  // obligation
  '6bn28qy': 'الزام',
  // permission
  '66c4fce': 'اجازه',
  // After **de** and after **devoir** or **pouvoir** the verb is an **infinitive**. *Il est interdit de fumer*, *V
  ryjrpnw:
    'پس از **de** و پس از **devoir** یا **pouvoir**، فعل به‌صورت **مصدر** می‌آید: *Il est interdit de fumer*، *Vous devez payer*، *On peut utiliser la cour*.',
  // il faut: infinitive or que + subjunctive
  kq3pd9m: 'il faut: مصدر یا que + وجه التزامی',
  // **Il faut** + infinitive speaks of a general rule: *Il faut respecter le règlement.* To say who must do it, us
  f0zbfsn:
    '**Il faut** + مصدر دربارهٔ یک قانون کلی صحبت می‌کند: *Il faut respecter le règlement.* برای گفتن اینکه چه کسی باید آن کار را انجام دهد، از **il faut que** + وجه التزامی استفاده کنید: *Il faut que tu respectes le règlement.* عبارت **Il ne faut pas** به معنای ممنوعیت است، نه «لازم نیست»: *Il ne faut pas faire de bruit.* برای گفتن اینکه کاری لازم نیست از **il n’est pas nécessaire de** یا **tu n’as pas besoin de** استفاده کنید.',
  // il faut + infinitive
  jn6nux7: 'il faut + مصدر',
  // A rule for everybody
  om5xupe: 'قانونی برای همه',
  // il faut que + subjunctive
  wwthv56: 'il faut que + وجه التزامی',
  // A rule for one person
  '5ya0le9': 'قانونی برای یک شخص مشخص',
  // ✗ Il ne faut pas payer (you must not pay).  ✓ Il n’est pas nécessaire de payer (you need not pay).
  zyg0g2i:
    '✗ Il ne faut pas payer (نباید پرداخت کنی).  ✓ Il n’est pas nécessaire de payer (لازم نیست پرداخت کنی).',
  // Giving advice
  wx9tc9r: 'نصیحت و توصیه کردن',
  // How do I tell someone what to do without being rude?
  adjkjfj: 'چطور بدون بی‌ادبی به کسی بگویم چه کار کند؟',
  // Use je te conseille de + infinitive, tu devrais + infinitive or pourquoi ne pas + infinitive. After il vaut mi
  '7ila2n5':
    'از je te conseille de + مصدر، tu devrais + مصدر یا pourquoi ne pas + مصدر استفاده کنید. پس از il vaut mieux، برای توصیهٔ کلی از مصدر و هنگامی که شخص را مشخص می‌کنید از que + وجه التزامی استفاده کنید.',
  // The usual patterns
  '3r59384': 'الگوهای رایج',
  // Ways to give advice.
  cg87xtq: 'روش‌های توصیه کردن.',
  // Verb form
  kt0wyn6: 'شکل فعل',
  // subjunctive
  au4vmxn: 'وجه التزامی',
  // **Conseiller** takes the person with **à** (or as a pronoun) and then **de** + infinitive: *Je conseille à Léa
  '44svuh6':
    '**Conseiller** شخص را با **à** (یا به‌صورت ضمیر) می‌گیرد و سپس **de** + مصدر می‌آید: *Je conseille à Léa de partir*، *Je te conseille de partir*. برای توصیه به انجام ندادن کاری، از **déconseiller** استفاده کنید: *Je te déconseille d’y aller.*',
  // Typical mistakes
  '784kdz6': 'اشتباه‌های رایج',
  // Soften the advice
  opn1w0t: 'ملایم‌تر کردن توصیه',
  // Devrais is the conditional of devoir. It sounds gentler than the plain tu dois (you must): Tu devrais lire le
  '8mxxh6u':
    'Devrais وجه شرطی (conditionnel) فعل devoir است و لحن ملایم‌تری نسبت به tu dois ساده (تو باید) دارد: Tu devrais lire le règlement.',
  // I advise you to tell the caretaker.
  aaqydtz: 'به تو توصیه می‌کنم به سرایدار بگویی.',
  // It is better if we clean the landing.
  s9htah8: 'بهتر است پاگرد را تمیز کنیم.',
  // How do I say “only”, “neither … nor” and “not one”?
  ebtpim8: 'چطور بگویم «فقط»، «نه … نه …» و «هیچ‌یک»؟',
  // Ne … que means “only” and is not a real negation. Ne … ni … ni … means “neither … nor”, aucun(e) means “not on
  '3sslyo6':
    'ساختار Ne … que به معنای «فقط» است و نفی واقعی نیست. Ne … ni … ni … به معنای «نه … نه …» و aucun(e) به معنای «هیچ / هیچ‌یک» است. Rien و personne می‌توانند فاعل جمله هم باشند.',
  // Restriction and the other negative words
  vxmo5vh: 'محدودسازی و دیگر واژه‌های منفی',
  // Forms and meanings.
  hqpetpw: 'شکل‌ها و معناها.',
  // only
  r0d9lw0: 'فقط',
  // neither … nor
  do8ogmp: 'نه … نه …',
  // not one, no
  qncxfek: 'هیچ‌یک، هیچ',
  // **Ne … que** limits the quantity but does not deny it, so the article stays: *Il n’y a que des voisins calmes.
  zrt3hph:
    '**Ne … que** مقدار را محدود می‌کند اما آن را نفی نمی‌کند، بنابراین حرف تعریف باقی می‌ماند: *Il n’y a que des voisins calmes.* این ساختار هم‌معنی **seulement** است. **Ne … ni … ni …** حرف‌های تعریف **un, une, du, des** را حذف می‌کند: *Je n’ai ni frère ni sœur.* حرف تعریف معین باقی می‌ماند: *Il n’aime ni le bruit ni la foule.* واژهٔ **Aucun** همیشه مفرد است و در جنس مطابقت می‌کند: *aucun voisin, aucune clé.* شما پیش‌تر **ne … pas, plus** و **jamais** را می‌شناختید: این‌ها نیز به همین شکل در اطراف فعل قرار می‌گیرند.',
  // Position and subject
  '984oku0': 'جایگاه و فاعل',
  // In the **passé composé** **ne** goes before the auxiliary. **Rien** comes before the participle, **personne**,
  fttba7d:
    'در **passé composé**، واژهٔ **ne** پیش از فعل کمکی می‌آید. **Rien** پیش از صفت مفعولی قرار می‌گیرد و **personne**، **que**، **aucun** و **ni** دوم پس از آن می‌آیند: *Je n’ai rien dit. Je n’ai vu personne. Je n’ai payé que le loyer.* واژه‌های **Rien**، **personne**، **aucun** و **ni … ni** می‌توانند جمله را آغاز کنند. در این حالت **ne** پیش از فعل می‌آید و دیگر **pas** به کار نمی‌رود: *Personne ne répond. Rien n’est cassé. Aucun voisin ne se plaint.*',
  // A plain no
  aspnrrn: 'یک نفی ساده',
  // Only that much, but not zero
  yftjsiv: 'فقط همین مقدار، نه صفر',
  // In casual speech ne is often dropped (il y a que deux chambres, j’ai rien dit). Write and learn the full pair.
  ifl4y8t:
    'در گفتار محاوره‌ای، ne اغلب حذف می‌شود (il y a que deux chambres، j’ai rien dit). اما جفت کامل را بنویسید و یاد بگیرید.',
  // How do I make the opposite of a word?
  ku8o52t: 'چطور متضاد یک واژه را بسازم؟',
  // The prefix in- gives the opposite of an adjective: utile → inutile. Before b, p and m it is written im-, befor
  cca8xfs:
    'پیشوند in- متضاد یک صفت را می‌سازد: utile → inutile. پیش از b، p و m به‌صورت im-، پیش از l به‌صورت il- و پیش از r به‌صورت ir- نوشته می‌شود.',
  // One prefix, four spellings
  d40kzof: 'یک پیشوند، چهار املا',
  // The spelling follows the next letter.
  l6rng5u: 'املا از حرف بعدی پیروی می‌کند.',
  // Prefix
  '4z8db5g': 'پیشوند',
  // Before
  '4v94buh': 'پیش از',
  // most letters
  '806cop3': 'بیشتر حروف',
  // Before **l**, **m** and **r** the consonant is doubled. Not every opposite is made with this prefix: *content
  kcq4m4s:
    'پیش از **l**، **m** و **r** حرف همخوان تکرار می‌شود. هر متضادی با این پیشوند ساخته نمی‌شود: *content → mécontent*، *heureux → malheureux*، *poli → impoli*. متضاد هر واژه را همراه با خودش یاد بگیرید.',
  // Other ways to say the opposite
  jr9caxb: 'راه‌های دیگر برای بیان متضاد',
  // He is impatient.
  '1ee9838': 'او بی‌صبر است.',
  // This rule is illogical.
  sp3vvai: 'این قانون غیرمنطقی است.',
  // It is an unrealistic plan.
  ca8tfxy: 'این یک طرح غیرواقع‌بینانه است.',
  // Stress and meaning
  pjvu8qo: 'تأکید و معنا',
  // In- also exists with another meaning (“in, into”): un invité is a guest, not “not invited”. The negative prefi
  i0140bf:
    'پیشوند In- با معنای دیگری («در، به درون») هم وجود دارد: un invité یعنی مهمان، نه «دعوت‌نشده». پیشوند منفی‌ساز بیشتر روی صفت‌ها دیده می‌شود.',
  // The imparfait sets the scene: states, habits and actions in progress. The passé composé tells the events that
  '3s53gfk':
    'زمان imparfait صحنه را می‌چیند: وضعیت‌ها، عادت‌ها و کارهای در حال انجام. زمان passé composé رویدادهایی را بازگو می‌کند که داستان را پیش می‌برند. بیشتر داستان‌ها از هر دو استفاده می‌کنند.',
  // Take the **nous** form of the present, drop **-ons** and add **-ais, -ais, -ait, -ions, -iez, -aient**: *nous
  tdg6bmw:
    'صیغهٔ **nous** زمان حال را بردارید، **-ons** را حذف کنید و **-ais, -ais, -ait, -ions, -iez, -aient** را اضافه کنید: *nous habitons* → **j’habitais**. تنها استثنا فعل **être** است: **j’étais**.',
  // The imparfait of five verbs.
  n2be6q9: 'زمان imparfait پنج فعل.',
  // Spelling
  p6wdrw6: 'املا',
  // Verbs in -ger and -cer keep the sound before -ais (je mangeais, je commençais) but not before -ions (nous mang
  ixkk722:
    'فعل‌های با پسوند -ger و -cer برای حفظ تلفظ پیش از -ais تغییر املا می‌دهند (je mangeais، je commençais)، اما پیش از -ions نیازی به آن نیست (nous mangions، nous commencions).',
  // Scene or event?
  '592vr25': 'صحنه یا رویداد؟',
  // What was the situation? What did you do regularly?
  x7y2fqr: 'وضعیت چگونه بود؟ چه کاری را به‌طور منظم انجام می‌دادید؟',
  // What happened, once, and finished?
  u8cunvd: 'چه اتفاقی یک بار افتاد و تمام شد؟',
  // The two tenses often meet in one sentence: the **imparfait** is the action in progress and the **passé composé
  d4jv1x9:
    'این دو زمان اغلب در یک جمله کنار هم می‌آیند: **imparfait** کارِ در حال انجام است و **passé composé** اتفاقی که آن را قطع می‌کند: *Nous regardions un film quand la lumière s’est éteinte.* یک کار **تکراری** عادت است و با imparfait می‌آید (*chaque été, nous allions …*)؛ یک کار **تک‌باره و تاریخ‌دار** با passé composé می‌آید (*en 1995, mes parents ont déménagé*).',
  // Connectors of a story
  ywpmgjg: 'ربط‌دهنده‌های داستان',
  // How do I put the events of a story in order?
  y47l1nm: 'چطور رویدادهای یک داستان را به ترتیب بچینم؟',
  // Time words tell the listener whether you are setting the scene or reporting an event. Scene words go with the
  xvi02bv:
    'واژه‌های زمانی به شنونده نشان می‌دهند که آیا در حال فضاسازی هستید یا گزارشی از یک رویداد می‌دهید. واژه‌های صحنه با imparfait می‌آیند و واژه‌های رویداد با passé composé.',
  // Scene words and event words
  hagn7mk: 'واژه‌های صحنه و واژه‌های رویداد',
  // Connectors and the tense that usually follows.
  mvyolyp: 'ربط‌دهنده‌ها و زمانی که معمولاً پس از آن‌ها می‌آید.',
  // Usual tense
  '7toqc4t': 'زمان معمول',
  // in the past, at that time
  d2kytrm: 'در گذشته، در آن زمان',
  // while
  zt2nzs2: 'در حالی که',
  // one day, that day
  qsu9kbn: 'یک روز، آن روز',
  // at the moment when
  ldgleyl: 'در لحظه‌ای که',
  // the day before, the next day
  pxojdnc: 'روز قبل، روز بعد',
  // either
  uq9cmno: 'هر دو',
  // in the end
  t05vhvk: 'در پایان، سرانجام',
  // Use **la veille** and **le lendemain** (not *hier* and *demain*) in a story about the past: they are measured
  sviht44:
    'در داستانی دربارهٔ گذشته از **la veille** و **le lendemain** (نه *hier* و *demain*) استفاده کنید: این‌ها نسبت به روزی سنجیده می‌شوند که دربارهٔ آن صحبت می‌کنید. *Il est parti la veille de mon anniversaire.*',
  // A short story
  xeunqfp: 'یک داستان کوتاه',
  // I was cooking while my brother watched TV.
  '1it4y11': 'داشتم آشپزی می‌کردم در حالی که برادرم تلویزیون تماشا می‌کرد.',
  // Suddenly someone knocked at the door.
  p1a8mc3: 'ناگهان کسی در زد.',
  // The next day we visited the town.
  r61uj9w: 'روز بعد از شهر دیدن کردیم.',
  // ✗ Pendant que je cuisine, mon frère a regardé la télé (mixed tenses).  ✓ Pendant que je cuisinais, mon frère r
  '55zmi1h':
    '✗ Pendant que je cuisine, mon frère a regardé la télé (زمان‌های ناهماهنگ).  ✓ Pendant que je cuisinais, mon frère regardait la télé.',
  // ✗ Hier est la veille de mon départ (in a story).  ✓ La veille de mon départ …
  imhowhq: '✗ Hier est la veille de mon départ (در یک داستان).  ✓ La veille de mon départ …',
  // Reflexive verbs in the passé composé
  '8eu2wi3': 'فعل‌های انعکاسی در passé composé',
  // When does the participle of a pronominal verb agree?
  '6fflj9w': 'صفت مفعولی یک فعل ضمیری چه زمانی مطابقت می‌کند؟',
  // Pronominal verbs take être. The participle agrees with the reflexive pronoun if it is the direct object, and s
  hqg0yg6:
    'فعل‌های ضمیری با être صرف می‌شوند. صفت مفعولی در صورتی با ضمیر انعکاسی مطابقت می‌کند که آن ضمیر مفعول مستقیم باشد، و اگر مفعول غیرمستقیم باشد یا مفعول مستقیمی پس از فعل بیاید، بدون تغییر می‌ماند.',
  // Agree or not?
  ixy7st4: 'مطابقت بکند یا نه؟',
  // Agreement with se.
  r3spabv: 'مطابقت با se.',
  // Agreement
  zj9xjqb: 'مطابقت',
  // se = direct object
  '3c4kj58': 'se = مفعول مستقیم',
  // se = indirect object (à quelqu’un)
  '2rkfh2q': 'se = مفعول غیرمستقیم (à quelqu’un)',
  // no agreement
  '1pmr0tg': 'بدون مطابقت',
  // direct object after the verb
  mm3klzp: 'مفعول مستقیم پس از فعل',
  // Ask: does the verb take **à** + person? *Parler à, écrire à, téléphoner à, sourire à* → **no agreement**. If n
  io736wk:
    'بپرسید: آیا فعل **à** + شخص می‌گیرد؟ *Parler à, écrire à, téléphoner à, sourire à* → **بدون مطابقت**. اگر نه، ضمیر همان مفعول مستقیم است و صفت مفعولی در جنس و شمار با فاعل مطابقت می‌کند: *Les deux sœurs se sont réconciliées.*',
  // Check with être
  '7p8zv4n': 'بررسی با être',
  // The auxiliary is always être: nous nous sommes disputés. Never avoir: ✗ nous nous avons disputés.
  '8jneamc':
    'فعل کمکی همیشه être است: nous nous sommes disputés. هرگز avoir نیست: ✗ nous nous avons disputés.',
  // Join two sentences with one relative pronoun
  yaiet2j: 'پیوند دو جمله با یک ضمیر موصولی',
  // A relative pronoun replaces a noun and links two clauses. Its form depends on its function: qui is the subject
  gwlki4f:
    'ضمیر موصولی جایگزین یک اسم می‌شود و دو بند را به هم پیوند می‌دهد. شکل آن به نقش دستوری‌اش بستگی دارد: qui فاعل است، que مفعول مستقیم، dont جایگزین de + اسم و où بیانگر مکان یا زمان است.',
  // Relative pronouns.
  bczdf0a: 'ضمیرهای موصولی.',
  // direct object
  ef1t123: 'مفعول مستقیم',
  // replaces de + noun
  n51h8ha: 'جایگزین de + اسم',
  // place or time
  '5zc6p40': 'مکان یا زمان',
  // Ask what the pronoun does in its own clause. If a **verb follows directly** (*qui travaille*), it is the subje
  fowj18c:
    'بپرسید ضمیر در بند خودش چه نقشی دارد. اگر **فعل بلافاصله بعد از آن بیاید** (*qui travaille*)، فاعل است: **qui**. اگر **فاعل بعد از آن بیاید** (*que je cherche*)، مفعول است: **que**. اگر فعل به **de** نیاز داشته باشد (*parler de, rêver de, avoir besoin de*)، از **dont** استفاده کنید.',
  // I have a colleague who speaks five languages.
  '77v9z38': 'همکاری دارم که به پنج زبان صحبت می‌کند.',
  // The project I am in charge of is important.
  hkv2hmc: 'پروژه‌ای که مسئول آن هستم مهم است.',
  // The day I resigned, it was raining.
  sru0bkz: 'روزی که استعفا دادم، باران می‌بارید.',
  // Not translated like in English
  b99l04v: 'مانند انگلیسی حذف نمی‌شود',
  // English can drop the pronoun (“the job I want”). French never can: le poste **que** je veux.
  p7l2jlj:
    'در انگلیسی می‌توان ضمیر را حذف کرد (“the job I want”)، اما در فرانسوی هرگز نمی‌شود: le poste **que** je veux.',
  // Say what you think, contrast ideas and confirm them
  eivybq8: 'نظر خود را بگویید، ایده‌ها را مقایسه و متضاد کنید و آن‌ها را تأیید نمایید',
  // Introduce your opinion with à mon avis, selon moi, il me semble que or je suis convaincu que. Structure an arg
  ftkt0p4:
    'نظر خود را با à mon avis، selon moi، il me semble que یا je suis convaincu que بیان کنید. استدلال را با d’une part … d’autre part سامان دهید، با par contre یا en revanche تقابل ایجاد کنید و با en effet تأیید نمایید.',
  // Phrases for an argument
  '2ufyjhy': 'عبارت‌هایی برای استدلال',
  // Opinion, contrast and reason.
  xd0227i: 'نظر، تقابل و دلیل.',
  // give your opinion
  '2puip8t': 'بیان نظر',
  // be sure
  '059cy63': 'اطمینان داشتن',
  // contrast
  ibnf5xb: 'تقابل',
  // **À mon avis** and **selon moi** are followed by a full sentence without *que*. **Il me semble que** and **je
  '0a4us3e':
    'پس از **À mon avis** و **selon moi** یک جملهٔ کامل بدون *que* می‌آید. **Il me semble que** و **je suis convaincu que** به **que** و وجه اخباری نیاز دارند: *Je suis convaincu que le télétravail est l’avenir.*',
  // In my opinion, working from home saves time.
  fdtfola: 'به نظر من، دورکاری در وقت صرفه‌جویی می‌کند.',
  // He earns less; on the other hand, he is free.
  sscgync: 'درآمدش کمتر است؛ در عوض، آزاد است.',
  // Indeed, it is quieter at home.
  c44tbmi: 'در واقع، خانه ساکت‌تر است.',
  // par contre or en revanche?
  '4gg7sin': 'par contre یا en revanche؟',
  // Both mean “on the other hand”. En revanche is a little more formal, so prefer it in writing.
  oxoe1p2:
    'هر دو به معنای «در عوض / از سوی دیگر» هستند. En revanche کمی رسمی‌تر است، پس در نوشتار آن را ترجیح دهید.',
  // Say what you do something for
  '5un1a85': 'بگویید کاری را به چه هدفی انجام می‌دهید',
  // To express a purpose, use pour or afin de + infinitive when both verbs have the same subject. When the subject
  rh8mpv1:
    'برای بیان هدف، وقتی فاعل هر دو فعل یکسان است از pour یا afin de + مصدر استفاده کنید. وقتی فاعل تغییر می‌کند، از pour que یا afin que + وجه التزامی استفاده کنید.',
  // Same subject or new subject?
  l08k43y: 'فاعل یکسان یا فاعل جدید؟',
  // Expressing a purpose.
  os1ezpt: 'بیان هدف.',
  // same subject
  '5cs7ls9': 'فاعل یکسان',
  // different subject
  xzaklco: 'فاعل متفاوت',
  // Verbs you need after pour que.
  h0ewxjr: 'فعل‌هایی که پس از pour que نیاز دارید.',
  // **Afin de / afin que** are slightly more formal than **pour / pour que**. The subjunctive forms are the ones f
  ljhkspl:
    '**Afin de / afin que** کمی رسمی‌تر از **pour / pour que** هستند. شکل‌های وجه التزامی همان‌هایی است که در درس ۱ دیدید.',
  // She learns English in order to find a better job.
  '2x3g5hy': 'او انگلیسی یاد می‌گیرد تا شغل بهتری پیدا کند.',
  // He explains the project so that everybody understands.
  kqj2ufg: 'او پروژه را توضیح می‌دهد تا همه متوجه شوند.',
  // Certainty: indicative or subjunctive
  aqdpmax: 'قطعیت: وجه اخباری یا وجه التزامی',
  // How sure are you? The mood tells it
  xn647fb: 'چقدر مطمئن هستید؟ وجه فعل آن را نشان می‌دهد',
  // Expressions of certainty (je pense que, je suis sûr que, il est évident que) take the indicative. Expressions
  yoa8xvu:
    'عبارت‌های قطعیت (je pense que، je suis sûr que، il est évident que) وجه اخباری می‌گیرند. عبارت‌های تردید، انکار یا احتمال (je doute que، je ne pense pas que، il est possible que، il se peut que) وجه التزامی (subjonctif) می‌گیرند.',
  // Which mood?
  yogp35d: 'کدام وجه؟',
  // Certainty and doubt.
  q2pru9g: 'قطعیت و تردید.',
  // Mood
  hve0upd: 'وجه فعل',
  // doubt, denial, possibility
  wj73sox: 'تردید، انکار، احتمال',
  // The negative flips the mood: *Je pense que c’est utile* (indicative) but *Je ne pense pas que ce **soit** util
  ldna15c:
    'منفی کردن، وجه فعل را تغییر می‌دهد: *Je pense que c’est utile* (اخباری) اما *Je ne pense pas que ce **soit** utile* (التزامی). پرکاربردترین فعل‌های بی‌قاعدهٔ وجه التزامی عبارت‌اند از **être** (que ce soit)، **avoir** (que j’aie)، **aller** (que j’aille) و **savoir** (que je sache).',
  // Irregular verbs after doubt.
  xwdd8ag: 'فعل‌های بی‌قاعده پس از تردید.',
  // I am sure you are right.
  d33mmg4: 'مطمئنم حق با توست.',
  // I doubt this brand is really local.
  ecgfe0u: 'شک دارم این برند واقعاً محلی باشد.',
  // Same subject, no que
  kxtdnw0: 'فاعل یکسان، بدون que',
  // If the subject does not change, use the infinitive: je doute de pouvoir venir, not ✗ je doute que je puisse ve
  uhxc62y:
    'اگر فاعل تغییر نکند، از مصدر استفاده کنید: je doute de pouvoir venir، نه ✗ je doute que je puisse venir.',
  // Compare things and say which is the best
  '8z09x7s': 'چیزها را مقایسه کنید و بگویید کدام بهترین است',
  // Compare adjectives with plus / moins / aussi + adjective + que, and amounts with plus de / moins de / autant d
  yfcu1e5:
    'صفت‌ها را با plus / moins / aussi + صفت + que و مقدارها را با plus de / moins de / autant de + اسم + que مقایسه کنید. در صفت عالی، حرف تعریف اضافه می‌شود: le plus، la plus، les plus. صفت bon به meilleur و قید bien به mieux تبدیل می‌شود.',
  // Comparative and superlative
  ykvmvag: 'تفضیلی و عالی',
  // Degrees of comparison.
  '5yr929a': 'درجات مقایسه.',
  // Adjective / adverb
  sqmgo3g: 'صفت / قید',
  // Irregular forms.
  jnv5ikm: 'شکل‌های بی‌قاعده.',
  // Superlative
  bf0hhfc: 'عالی',
  // The article of the superlative agrees with the noun: *le marché le plus animé*, *la plateforme la plus pratiqu
  x5t44bf:
    'حرف تعریف صفت عالی با اسم مطابقت می‌کند: *le marché le plus animé*، *la plateforme la plus pratique*. پس از صفت عالی، **de** به معنای «در» است: *le plus beau de la ville*.',
  // This shop is cheaper than the other one.
  '9zk16su': 'این مغازه از آن یکی ارزان‌تر است.',
  // She cooks better than me.
  ougevut: 'او بهتر از من آشپزی می‌کند.',
  // Place of the adjective
  zqmcnk7: 'جایگاه صفت',
  // Before or after the noun?
  girfsck: 'پیش از اسم یا پس از آن؟',
  // Most French adjectives follow the noun. A few short and very common ones come before it: beau, bon, petit, gra
  '2w448kj':
    'بیشتر صفت‌های فرانسوی پس از اسم می‌آیند. چند صفت کوتاه و بسیار پرکاربرد پیش از اسم قرار می‌گیرند: beau, bon, petit, grand, jeune, vieux, nouveau, joli, gros, mauvais. وقتی دو صفت به کار می‌رود، هر کدام در جایگاه خودش قرار می‌گیرد.',
  // Before or after?
  n184xmk: 'قبل یا بعد؟',
  // Position of the adjective.
  '636trrq': 'جایگاه صفت.',
  // before the noun
  zx9ln9v: 'پیش از اسم',
  // after the noun
  eexgvhu: 'پس از اسم',
  // colours, shapes, nationalities, most other adjectives
  mcpvn8q: 'رنگ‌ها، شکل‌ها، ملیت‌ها، بیشتر صفت‌های دیگر',
  // both
  '8al7gvq': 'هر دو',
  // one before and one after
  td84jhv: 'یکی قبل و یکی بعد',
  // Before a masculine noun that starts with a vowel, **beau, nouveau, vieux** become **bel, nouvel, vieil**: *un
  a2qfg5e:
    'پیش از اسم مذکری که با حرف صدادار شروع می‌شود، **beau, nouveau, vieux** به **bel, nouvel, vieil** تبدیل می‌شوند: *un bel appartement, un nouvel emploi*. برخی صفت‌ها با تغییر جایگاه، معنای متفاوتی می‌گیرند: *un ancien élève* (دانش‌آموز سابق)، *une maison ancienne* (خانه‌ای قدیمی).',
  // She has an old red bike.
  u3ziyjy: 'او یک دوچرخهٔ قرمز قدیمی دارد.',
  // We are looking for a big, bright flat.
  mi389p1: 'دنبال یک آپارتمان بزرگ و نورگیر هستیم.',
  // What had already happened?
  rlenuco: 'چه اتفاقی پیش‌تر افتاده بود؟',
  // The plus-que-parfait expresses an action that was finished before another past moment. It is the imparfait of
  yc6m1f7:
    'زمان plus-que-parfait کاری را بیان می‌کند که پیش از لحظهٔ دیگری در گذشته تمام شده بود. این زمان از imparfait فعل avoir یا être به اضافهٔ صفت مفعولی ساخته می‌شود. انتخاب فعل کمکی دقیقاً مانند passé composé است.',
  // How it is formed
  b58rjra: 'نحوهٔ ساخت',
  // avoir or être in the imparfait + participle.
  vtuhcos: 'avoir یا être در زمان imparfait + صفت مفعولی.',
  // With **être** the participle agrees with the subject: *elles étaient parties*. Pronominal verbs also take être
  '6x4n5dz':
    'با **être** صفت مفعولی با فاعل مطابقت می‌کند: *elles étaient parties*. فعل‌های ضمیری نیز être می‌گیرند: *je m’étais levé tôt*.',
  // Use it for the earlier of two past events: *Quand je suis arrivé, le film **avait** déjà **commencé**.* It is
  '9oh5tvx':
    'از آن برای رویداد قدیمی‌تر از میان دو رویداد گذشته استفاده کنید: *Quand je suis arrivé, le film **avait** déjà **commencé**.* همچنین پس از فعل‌های گفتن و فکر کردن در گذشته به کار می‌رود: *Il m’a dit qu’il **avait** déjà **mangé**.*',
  // She had already visited Morocco before living there.
  n5wlh5y: 'او پیش از زندگی در مراکش، قبلاً به آنجا سفر کرده بود.',
  // We had left early.
  y4qymnl: 'زود رفته بودیم.',
  // The pronouns en and y
  '4osgyu1': 'ضمیرهای en و y',
  // Replace a place, a thing or a quantity
  '4pcvpie': 'جایگزین کردن یک مکان، یک چیز یا یک مقدار',
  // En replaces de + noun or a quantity; y replaces à / dans / sur + a place or a thing. Both stand before the ver
  zjlje7r:
    'ضمیر en جایگزین de + اسم یا یک مقدار می‌شود؛ y جایگزین à / dans / sur + مکان یا چیز می‌شود. هر دو پیش از فعل می‌آیند (در passé composé پیش از فعل کمکی، و در غیر این صورت پیش از مصدر).',
  // Two small pronouns.
  f3rftix: 'دو ضمیر کوچک.',
  // de + noun (from, about)
  '23tz15u': 'de + اسم (از، دربارهٔ)',
  // a quantity or du / de la / des + noun
  g0ksokx: 'یک مقدار یا du / de la / des + اسم',
  // à / au / dans / chez + a place
  g1vbdp1: 'à / au / dans / chez + یک مکان',
  // à + a thing (penser à, répondre à)
  q5kaz6b: 'à + یک چیز (penser à، répondre à)',
  // Position: *J’y suis allé. Je veux y aller. Je n’en ai pas.* In the affirmative imperative they follow the verb
  '1akhj26':
    'جایگاه: *J’y suis allé. Je veux y aller. Je n’en ai pas.* در جملهٔ امری مثبت، پس از فعل می‌آیند: *Vas-y ! Prends-en !* (حرف -s در va و prends پیش از y و en دوباره ظاهر می‌شود). برای **اشخاص**، به جای y از ضمیر تأکیدی استفاده کنید: *Je pense à elle.*',
  // He has never been there.
  ja44lnr: 'او هرگز آنجا نرفته است.',
  // We discussed it yesterday.
  '17nrvr2': 'دیروز درباره‌اش بحث کردیم.',
  // ✗ Je pense à lui → j’y pense (for a person).  ✓ Je pense à lui.
  yoimvw4: '✗ Je pense à lui → j’y pense (برای یک شخص).  ✓ Je pense à lui.',
  // Put events in order
  hj55w4b: 'مرتب کردن رویدادها',
  // Avant de + infinitive and après avoir / être + participle link two actions of the same subject. Dès que + verb
  ircbc4e:
    'ساختارهای Avant de + مصدر و après avoir / être + صفت مفعولی دو کار از یک فاعل واحد را به هم پیوند می‌دهند. Dès que + فعل به معنای «به محض اینکه» است. Il y a، depuis و au bout de جایگاه رویداد را در زمان مشخص می‌کنند.',
  // Words for order and time
  i37p8nr: 'واژه‌های ترتیب و زمان',
  // Chronology.
  zqq3fal: 'ترتیب زمانی.',
  // before (doing)
  t8m3m5c: 'پیش از (انجام دادن)',
  // after (having)
  th6bz64: 'پس از (انجام دادن)',
  // dès que + verb
  z6j97pc: 'dès que + فعل',
  // for, since (still true)
  fc9n2qh: 'از … تاکنون (هنوز برقرار است)',
  // after a period
  mswxx7u: 'پس از مدتی',
  // After **dès que**, use the **future** (not the present) for a coming event, as in *quand*. For reflexive verbs
  ke76df6:
    'پس از **dès que**، برای رویدادی در آینده مانند *quand* از **زمان آینده** (نه زمان حال) استفاده کنید. برای فعل‌های انعکاسی: *Après m’être installé, j’ai cherché un travail.*',
  // The article is published by the journalist
  '4lt77b5': 'مقاله توسط روزنامه‌نگار منتشر می‌شود',
  // The passive puts the object of the action first. It is formed with être (in the tense of the active verb) plus
  j4o6hq3:
    'ساختار مجهول، مفعولِ کار را در ابتدا می‌آورد. با être (در همان زمانِ فعل معلوم) به اضافهٔ صفت مفعولی ساخته می‌شود که با فاعل مطابقت می‌کند. انجام‌دهندهٔ کار، در صورت ذکر شدن، پس از par می‌آید.',
  // From active to passive.
  '3ojvch3': 'از معلوم به مجهول.',
  // Active
  '3d7ezri': 'معلوم',
  // Passive
  xemzdnh: 'مجهول',
  // future
  lb14o1s: 'آینده',
  // The participle always agrees with the **new subject**: *la rumeur a été démentie, les photos sont partagées*.
  hjsh2qh:
    'صفت مفعولی همیشه با **فاعل جدید** مطابقت می‌کند: *la rumeur a été démentie, les photos sont partagées*. در passé composé، واژهٔ **été** هرگز تغییر نمی‌کند. برای انجام‌دهندهٔ کار از **par** استفاده کنید؛ **de** در کنار احساسات می‌آید (*aimé de tous*).',
  // On instead of the passive
  oefmu5x: 'استفاده از on به جای مجهول',
  // French often avoids the passive: *On annonce les résultats demain* or *Les résultats s’annoncent demain* are m
  wx1hz93:
    'زبان فرانسوی اغلب از مجهول پرهیز می‌کند: *On annonce les résultats demain* یا *Les résultats s’annoncent demain* در گفتار طبیعی‌ترند.',
  // Headlines: verb → noun
  p2pvttg: 'تیترها: فعل ← اسم',
  // Press headlines often use a noun phrase instead of a sentence. Many nouns come from a verb: -er → -ation, -ir
  '82hw8bh':
    'تیترهای مطبوعاتی اغلب به جای جمله از گروه اسمی استفاده می‌کنند. بسیاری از اسم‌ها از فعل ساخته می‌شوند: -er → -ation، -ir → -ssement، -ir → -ure، یا اسمی بی‌قاعده مانند la baisse. اسم را همراه با فعلش یاد بگیرید.',
  // From verb to noun
  esjh3jr: 'از فعل به اسم',
  // Common patterns.
  qmng7cu: 'الگوهای رایج.',
  // The subject of the verb becomes **de + noun**: *le chômage baisse → la baisse du chômage*. The gender of the n
  t8ioetd:
    'فاعل فعل به **de + اسم** تبدیل می‌شود: *le chômage baisse → la baisse du chômage*. جنس اسم از پسوندش پیروی می‌کند: اسم‌های با پسوند **-tion, -sion, -ure, -ée** مؤنث و اسم‌های با پسوند **-ment** مذکر هستند (*un changement*).',
  // Add -ment to the feminine adjective
  z14u48m: 'افزودن -ment به صفت مؤنث',
  // Most French adverbs of manner end in -ment. Take the feminine form of the adjective and add -ment (lent → lent
  '5y4cyxr':
    'بیشتر قیدهای حالت در فرانسوی به -ment ختم می‌شوند. شکل مؤنث صفت را بردارید و -ment اضافه کنید (lent → lentement). پس از حرف صدادار، -ment به شکل مذکر اضافه می‌شود (vrai → vraiment). صفت‌های با پسوند -ent و -ant به -emment و -amment تبدیل می‌شوند.',
  // How to form them
  znqv0ru: 'نحوهٔ ساخت آن‌ها',
  // Adverbs in -ment.
  '25hxg7n': 'قیدهای با پسوند -ment.',
  // feminine + -ment
  vkbsrhp: 'شکل مؤنث + -ment',
  // ends in a vowel: + -ment
  nkpff4q: 'ختم به حرف صدادار: + -ment',
  // The adverb goes after the verb (*Il répond rapidement*), before an adjective (*vraiment intéressant*) or at th
  bh5aa09:
    'قید پس از فعل (*Il répond rapidement*)، پیش از صفت (*vraiment intéressant*) یا در آغاز جمله (*Heureusement, personne n’a été blessé*) می‌آید. برخی قیدهای پرکاربرد به این روش ساخته نمی‌شوند: **bien, mal, vite, mieux**.',
  // Mine, yours, theirs
  bthpx39: 'مالِ من، مالِ تو، مالِ آن‌ها',
  // A possessive pronoun replaces a possessive adjective plus noun. It always has an article, which agrees with th
  xpp0e4v:
    'ضمیر ملکی جایگزین صفت ملکی + اسم می‌شود. همیشه یک حرف تعریف دارد که با چیزِ متعلق مطابقت می‌کند، نه با مالک: le mien، la mienne، les miens، les miennes.',
  // Compare: *C’est mon livre.* (adjective + noun) → *C’est le mien.* (pronoun). With **à** and **de** the article
  '0vy5hel':
    'مقایسه کنید: *C’est mon livre.* (صفت + اسم) → *C’est le mien.* (ضمیر). با **à** و **de** حرف تعریف ادغام می‌شود: *Je pense aux miens. Je parle du tien.*',
  // Your bag is green, mine is black.
  upwxcuq: 'کیف تو سبز است، مال من مشکی است.',
  // Our garden is big, theirs is small.
  awjvrni: 'باغ ما بزرگ است، مال آن‌ها کوچک است.',
  // ✗ le notre  ✓ le nôtre (with a circumflex)
  ytcww4r: '✗ le notre  ✓ le nôtre (با علامت هشتک ^)',
  // Wishes and hopes
  '2behl2u': 'آرزوها و امیدها',
  // souhaiter que + subjunctive, espérer que + indicative
  '19acqjj': 'souhaiter que + وجه التزامی، espérer que + وجه اخباری',
  // Verbs of wishing (souhaiter que, vouloir que, j’aimerais que) and pourvu que take the subjunctive. Espérer que
  '4fm2znu':
    'فعل‌های آرزو و خواست (souhaiter que، vouloir que، j’aimerais que) و pourvu que وجه التزامی می‌گیرند. Espérer que وجه اخباری، معمولاً زمان آینده می‌گیرد. با یک فاعل واحد از مصدر استفاده کنید.',
  // Which verb, which mood?
  lvv33wp: 'کدام فعل، کدام وجه؟',
  // Wishes and hopes.
  ekrjeeb: 'آرزوها و امیدها.',
  // one subject
  cynyox2: 'یک فاعل',
  // Verbs you need after these wishes.
  a4kxn31: 'فعل‌هایی که پس از این آرزوها نیاز دارید.',
  // **Espérer** is the exception: although it is a wish, it takes the **indicative**. Do not mix it up with *souha
  '1nwfjjf':
    '**Espérer** استثنا است: هرچند بیانگر آرزوست، اما **وجه اخباری** می‌گیرد. آن را با *souhaiter que* اشتباه نگیرید.',
  // en, pendant, dans, pour + time
  akesmdd: 'en, pendant, dans, pour + زمان',
  // How long? When?
  k3y46dt: 'چه مدت؟ کی؟',
  // En says how long something took to finish; pendant says how long it lasts; dans names a point in the future; p
  c771zti:
    'En می‌گوید انجام و پایان یافتن کاری چقدر طول کشید؛ pendant می‌گوید کاری چه مدت ادامه دارد؛ dans نقطه‌ای در آینده را مشخص می‌کند؛ pour مدت برنامه‌ریزی‌شده را پس از partir یا aller بیان می‌کند.',
  // Four small words
  ory2hzh: 'چهار واژهٔ کوچک',
  // Duration and time.
  sriugag: 'مدت‌زمان و وقت.',
  // it took … to finish
  '5wlgrch': '… طول کشید تا تمام شود',
  // for … (it lasted)
  zaqiblm: 'به مدت … (ادامه داشت)',
  // in … from now
  gofqcy9: '… دیگر (از الان)',
  // planned stay (after partir, aller)
  ulzs4d6: 'اقامت برنامه‌ریزی‌شده (پس از partir، aller)',
  // Useful phrases: *prendre le temps de + infinitive* (to take the time to), *gagner du temps* (to save time), *p
  sd1kuln:
    'عبارت‌های کاربردی: *prendre le temps de + مصدر* (وقت گذاشتن برای)، *gagner du temps* (صرفه‌جویی در وقت)، *perdre son temps* (تلف کردن وقت؛ صفت ملکی با فاعل مطابقت می‌کند: *je perds mon temps*).',
  // ✗ J’ai lu ce livre pendant une soirée (in the sense of finishing it).  ✓ … en une soirée.
  fih62bh: '✗ J’ai lu ce livre pendant une soirée (به معنای تمام کردن آن).  ✓ … en une soirée.',
  // The gerund (en + -ant)
  wf6wby3: 'قید فعلی یا gérondif (en + -ant)',
  // Do two things at once, or say how
  '7ziwj86': 'انجام دو کار هم‌زمان، یا بیان چگونگی',
  // The gerund is en + the present participle (the nous stem + -ant). It says how something is done or what happen
  syjmoqa:
    'قید فعلی (gérondif) از en + صفت فاعلی (ریشهٔ nous + -ant) ساخته می‌شود. بیان می‌کند کاری چطور انجام می‌شود یا چه اتفاقی هم‌زمان می‌افتد. فاعل هر دو فعل یکسان است.',
  // Form and use
  mio5psn: 'ساختار و کاربرد',
  // The gerund.
  qzqz0dn: 'قید فعلی (gérondif).',
  // by / while watching
  lafyc9i: 'با / هنگام تماشا کردن',
  // by / while finishing
  cva2erp: 'با / هنگام تمام کردن',
  // by / while doing
  rccohzh: 'با / هنگام انجام دادن',
  // keep the e: mangeant
  ox65oab: 'حفظ حرف e: mangeant',
  // Take the **nous** form of the present, drop **-ons**, add **-ant**. The gerund never changes (no agreement). I
  '1kidwad':
    'صیغهٔ **nous** زمان حال را بردارید، **-ons** را حذف کنید و **-ant** اضافه کنید. قید فعلی هرگز تغییر نمی‌کند (بدون مطابقت). به پرسش *comment ?* پاسخ می‌دهد (*Elle apprend en regardant des films*) یا هم‌زمانی دو کار را نشان می‌دهد (*Je révise en écoutant de la musique*).',
  // He hurt himself while playing football.
  '4hx3d06': 'او هنگام فوتبال بازی کردن آسیب دید.',
  // You learn to swim by swimming.
  '9z04bij': 'شنا کردن را با شنا کردن یاد می‌گیری.',
  // Participle agreement with avoir
  pe3vqb8: 'مطابقت صفت مفعولی با avoir',
  // With avoir, the past participle agrees with the direct object only if the object stands before the verb (que,
  u0j8x4p:
    'با avoir، صفت مفعولی تنها در صورتی با مفعول مستقیم مطابقت می‌کند که مفعول پیش از فعل قرار گرفته باشد (que، l’، les، یا واژهٔ پرسشی). اگر پس از فعل بیاید، صفت مفعولی تغییر نمی‌کند.',
  // Direct object and participle.
  kb1fxfh: 'مفعول مستقیم و صفت مفعولی.',
  // Object
  ammh8qw: 'مفعول',
  // before the verb (que)
  plg1nha: 'پیش از فعل (que)',
  // yes
  erd9rpv: 'بله',
  // before the verb (pronoun)
  o4tu8n7: 'پیش از فعل (ضمیر)',
  // before the verb (question)
  t6osoh6: 'پیش از فعل (پرسشی)',
  // after the verb
  k7zs2ca: 'پس از فعل',
  // no
  m3x6p6i: 'خیر',
  // To check: ask **qui ?** or **quoi ?** after the participle. If the answer stands before the verb, make the par
  shzd03v:
    'برای بررسی، پس از صفت مفعولی بپرسید **qui ?** یا **quoi ?**. اگر پاسخ پیش از فعل آمده باشد، صفت مفعولی را در جنس و شمار با آن مطابقت دهید. با **être** صفت مفعولی با فاعل مطابقت می‌کند، همان‌طور که در درس ۲ دیدید.',
  // Agree, disagree, nuance
  '1pvx75v': 'موافقت، مخالفت، تعدیل نظر',
  // Take part in a discussion
  w6uz150: 'شرکت در یک گفت‌وگو',
  // Use tout à fait or je suis d’accord to agree, pas du tout or au contraire to disagree, and certes … mais or ça
  lzp6v61:
    'برای موافقت از tout à fait یا je suis d’accord، برای مخالفت از pas du tout یا au contraire و برای تعدیل نظر از certes … mais یا ça dépend استفاده کنید. آن‌ها را ترکیب کنید تا استدلالی متعادل بسازید.',
  // Phrases for a discussion
  va1b0gg: 'عبارت‌هایی برای بحث و گفت‌وگو',
  // Taking a position.
  b2gu787: 'موضع‌گیری.',
  // nuance
  xp1tdrm: 'تعدیل نظر',
  // Admittedly it is practical, but it depends on the people.
  klxz9c8: 'درست است که کاربردی است، اما به افراد بستگی دارد.',
  // On the contrary, you learn better in class.
  nj8cxdo: 'برعکس، در کلاس بهتر یاد می‌گیری.',
  // Polite disagreement
  zdz1pd8: 'مخالفت مؤدبانه',
  // Soften with certes or dans une certaine mesure before you say mais.
  '2u6nlyz': 'پیش از گفتن mais، لحن را با certes یا dans une certaine mesure ملایم کنید.',
  // Conditional for uncertain news
  f97jepf: 'وجه شرطی (conditionnel) برای خبرهای تأییدنشده',
  // The conditional is also used to present information that is not confirmed: rumours, first reports, claims. It
  '1glindp':
    'وجه شرطی (conditionnel) برای بیان اطلاعات تأییدنشده نیز به کار می‌رود: شایعه‌ها، گزارش‌های اولیه، ادعاها. با ریشهٔ آینده و شناسه‌های imparfait ساخته می‌شود؛ شرطی گذشته از aurait یا serait + صفت مفعولی تشکیل می‌شود.',
  // The **past conditional** (*aurait démissionné, serait arrivé, aurait été signé*) reports a past event that is
  qukf6fj:
    '**شرطی گذشته** (*aurait démissionné, serait arrivé, aurait été signé*) رویدادی در گذشته را گزارش می‌دهد که تأیید نشده است. همین شناسه‌ها برای درخواست‌های مؤدبانه (*je voudrais*، *pourriez-vous ?*) و توصیه (*tu devrais*) نیز به کار می‌روند.',
  // Use in the news
  o3argly: 'کاربرد در خبرها',
  // Reporting with the conditional.
  i8781ku: 'گزارش دادن با وجه شرطی.',
  // Not confirmed
  qa6la1a: 'تأییدنشده',
  // It often comes with *selon* or *d’après* (*Selon la radio, …*) or *dit-on*. Do not use it when you are sure.
  joz2z77:
    'اغلب همراه با *selon* یا *d’après* (*Selon la radio, …*) یا *dit-on* می‌آید. وقتی مطمئن هستید از آن استفاده نکنید.',
  // ✗ Selon la radio, le ministre démissionnerait (past event).  ✓ … aurait démissionné.
  i8n9zxn: '✗ Selon la radio, le ministre démissionnerait (رویداد گذشته).  ✓ … aurait démissionné.',
  // se faire + infinitive
  smptlgj: 'se faire + مصدر',
  // Things that happen to you
  degq8r4: 'اتفاق‌هایی که برایتان می‌افتد',
  // Se faire + infinitive says that something is done to the subject, often something unpleasant or something done
  zy7apso:
    'ساختار Se faire + مصدر بیان می‌کند کاری بر روی فاعل انجام می‌شود، اغلب چیزی ناخوشایند یا کاری که شخص دیگری انجام می‌دهد. صفت مفعولی fait پیش از مصدر بدون تغییر می‌ماند.',
  // Se faire + infinitive.
  yu6devs: 'Se faire + مصدر.',
  // I had my bag stolen.
  v009wao: 'کیفم را دزدیدند.',
  // She had her hair cut.
  r56tyah: 'موهایش را کوتاه کرد (داد کوتاه کنند).',
  // He was fooled.
  '74gapmh': 'فریب خورد.',
  // She does not let herself be influenced.
  '794t3hm': 'اجازه نمی‌دهد تحت تأثیر قرار بگیرد.',
  // It is an alternative to the passive. **Se faire** is for what happens to you; **se laisser** for what you let
  xkvd3ot:
    'این ساختار جایگزینی برای مجهول است. **Se faire** برای چیزی است که برایتان اتفاق می‌افتد؛ **se laisser** برای چیزی که اجازه می‌دهید اتفاق بیفتد. فعل کمکی همیشه **être** است، اما **fait** (و **laissé** پیش از مصدر) مطابقت **نمی‌کند**: *Elle s’est fait voler son sac.*',
  // How sure are you?
  '5cc98vy': 'چقدر مطمئن هستید؟',
  // Adverbs and phrases show how sure you are: certainement, sûrement; sans doute, probablement; peut-être; and ap
  sip8g3z:
    'قیدها و عبارت‌ها میزان اطمینان شما را نشان می‌دهند: certainement، sûrement؛ sans doute، probablement؛ peut-être؛ و apparemment، soi-disant، prétendument برای فاصله گرفتن از ادعا. Il paraît que وجه اخباری می‌گیرد و il semblerait que وجه التزامی.',
  // From sure to doubtful
  '1h7qqib': 'از مطمئن تا مردد',
  // Degrees of certainty.
  z4un43t: 'درجات اطمینان.',
  // Words
  sdatb1k: 'واژه‌ها',
  // **Peut-être** at the start is followed by **que** (*Peut-être qu’il pleuvra*) or by inversion (*Peut-être pleu
  '8pw8r77':
    '**Peut-être** در آغاز جمله با **que** (*Peut-être qu’il pleuvra*) یا با وارونگی فاعل و فعل (*Peut-être pleuvra-t-il*) همراه می‌شود. **Sans doute** نیز وارونگی را می‌پذیرد: *Sans doute est-il parti.* عبارت **Il semblerait que** وجه التزامی می‌گیرد: *Il semblerait que ce soit faux.*',
  // If I had time, I would travel
  z7ppfqs: 'اگر وقت داشتم، سفر می‌کردم',
  // Si + présent introduces a real possibility and is followed by the future. Si + imparfait introduces an imagine
  kpis7wd:
    'ساختار Si + présent احتمالی واقعی را مطرح می‌کند و پس از آن زمان آینده می‌آید. Si + imparfait موقعیتی فرضی را مطرح می‌کند و پس از آن وجه شرطی (conditionnel) می‌آید. وجه شرطی و زمان آینده هرگز بلافاصله پس از si نمی‌آیند.',
  // Two patterns
  hkwza90: 'دو الگو',
  // Hypotheses with si.
  '0ohox7q': 'فرضیه‌ها با si.',
  // After si
  og5jecx: 'پس از si',
  // future or imperative
  eu16tr8: 'آینده یا امری',
  // conditional
  uih369m: 'وجه شرطی',
  // Conditional forms you need.
  vzfhda3: 'شکل‌های شرطی که نیاز دارید.',
  // If I were you, I would accept.
  '9mghto2': 'اگر جای تو بودم، قبول می‌کردم.',
  // If the weather is fine tomorrow, we will go hiking.
  rb6mnr5: 'اگر فردا هوا خوب باشد، به کوه‌پیمایی می‌رویم.',
  // ✗ Si il pleut  ✓ S’il pleut (si elides before il, but not before elle).
  iy5uvn6: '✗ Si il pleut  ✓ S’il pleut (واژهٔ si پیش از il ادغام می‌شود، اما پیش از elle نه).',
  // Feelings: que + subjunctive
  '8519pl6': 'احساسات: que + وجه التزامی',
  // Expressions of feeling (être content / déçu / fier / ravi que, avoir peur que, regretter que, dommage que) tak
  '8aualyk':
    'عبارت‌های احساسی (être content / déçu / fier / ravi que، avoir peur que، regretter que، dommage que) وقتی فاعل تغییر کند وجه التزامی می‌گیرند. با یک فاعل واحد از de + مصدر استفاده کنید.',
  // Two subjects or one?
  wegvob9: 'دو فاعل یا یکی؟',
  // Expressing feelings.
  ipw9wz4: 'بیان احساسات.',
  // que + subjunctive
  kgc4bn8: 'que + وجه التزامی',
  // Verbs you need after feelings.
  cqpigz7: 'فعل‌هایی که پس از عبارت‌های احساسی نیاز دارید.',
  // The **past subjunctive** (*que tu sois venu, qu’il ait réussi*) says that the feeling is about something that
  vynxd7y:
    '**وجه التزامی گذشته** (*que tu sois venu, qu’il ait réussi*) نشان می‌دهد احساس دربارهٔ چیزی است که پیش‌تر اتفاق افتاده است. پس از *avoir peur que* اغلب یک *ne* ادبی اضافه می‌شود: *J’ai peur qu’il ne vienne pas.*',
  // Regrets and reproaches
  u5gtel9: 'حسرت‌ها و سرزنش‌ها',
  // The past conditional (aurais + participle, serais + participle) expresses regrets and reproaches: j’aurais dû
  rf9gzwp:
    'شرطی گذشته (aurais + صفت مفعولی، serais + صفت مفعولی) حسرت‌ها و سرزنش‌ها را بیان می‌کند: j’aurais dû t’écouter، tu aurais pu me prévenir. گذشتهٔ فرضی با si + plus-que-parfait و به دنبال آن شرطی گذشته ساخته می‌شود.',
  // The past conditional
  '1rkjh4z': 'شرطی گذشته (conditionnel passé)',
  // Regrets, reproaches and imagined pasts.
  '1slariq': 'حسرت‌ها، سرزنش‌ها و گذشته‌های فرضی.',
  // regret
  yiwzf56: 'حسرت',
  // imagined past
  flcndzl: 'گذشتهٔ فرضی',
  // si + plus-que-parfait, conditional past
  wkpusk7: 'si + plus-que-parfait، شرطی گذشته',
  // The participle of **devoir** is **dû** (with a circumflex in the masculine singular): *j’aurais dû*, but *elle
  ssu7yux:
    'صفت مفعولی فعل **devoir** واژهٔ **dû** است (با علامت هشتک در مذکر مفرد): *j’aurais dû*، اما برای *elle aurait dû* نیز همین است. فعل‌های ضمیری و حرکتی **être** می‌گیرند: *je ne serais pas venu, elle se serait trompée.*',
};

export default FR_B11_GRAMMAR_FA;
