import type { Dict } from './translate';

/** Persian titles and rules of the French mini lessons (src/content/lessons.ts). Examples stay French. */
const lessonsFr: Dict = {
  'The present participle (-ant)': 'وجه وصفی حال (-ant)',
  'Take the nous form of the present, drop -ons and add -ant: jouons → jouant, finissons → finissant, faisons → faisant. Three verbs are irregular: être → étant, avoir → ayant, savoir → sachant. The participle never agrees; it replaces a qui clause or gives a reason.':
    'شکل nous زمان حال را بگیرید، -ons را بردارید و -ant اضافه کنید: jouons → jouant، finissons → finissant، faisons → faisant. سه فعل بی‌قاعده‌اند: être → étant، avoir → ayant، savoir → sachant. وجه وصفی هرگز مطابقت نمی‌کند؛ جایگزین جملهٔ qui می‌شود یا دلیل می‌آورد.',
  'The gérondif: en + -ant': 'gérondif: ساختار en + -ant',
  'en + the -ant form says how or when something happens: by doing it (means), while doing it (simultaneity), or if you do it (condition). It never agrees, and its subject is the subject of the main verb. tout en … -ant stresses that two things happen together, often in contrast.':
    'en + شکل -ant می‌گوید کاری چگونه یا چه زمانی رخ می‌دهد: با انجام آن (وسیله)، هنگام انجام آن (هم‌زمانی)، یا اگر آن را انجام دهید (شرط). هرگز مطابقت نمی‌کند و فاعلش همان فاعل فعل اصلی است. tout en … -ant تأکید می‌کند که دو کار هم‌زمان و اغلب در تضاد با هم رخ می‌دهند.',
  'Adjectif verbal or participe présent?': 'adjectif verbal یا participe présent؟',
  'The adjectif verbal describes a noun and agrees with it: une partie passionnante, des résultats décevants. The participle is invariable and acts like a verb. Some pairs are spelled differently: fatiguant (participle) / fatigant (adjective), convainquant / convaincant, provoquant / provocant, différant / différent.':
    'adjectif verbal اسمی را توصیف می‌کند و با آن مطابقت دارد: une partie passionnante، des résultats décevants. participe présent تغییرناپذیر است و نقش فعل دارد. برخی جفت‌ها املای متفاوتی دارند: fatiguant (وجه وصفی) / fatigant (صفت)، convainquant / convaincant، provoquant / provocant، différant / différent.',
  'Familier, courant, soutenu': 'سطح‌های زبان: familier, courant, soutenu',
  'The same idea has several registers: familier (casual, among friends), courant (neutral, everyday) and soutenu (formal, written). Adapt to the person you talk to and the medium. Familiar speech often drops ne and uses on; formal French uses inversion and richer words.':
    'یک معنا می‌تواند چند سطح زبانی داشته باشد: familier (محاوره‌ای، بین دوستان)، courant (خنثی و روزمره) و soutenu (رسمی و نوشتاری). لحن را با مخاطب و موقعیت هماهنگ کنید. گفتار محاوره‌ای اغلب ne را حذف می‌کند و از on استفاده می‌کند؛ فرانسوی رسمی از وارونگی و واژگان غنی‌تر بهره می‌برد.',
  'Three ways to ask a question': 'سه روش برای پرسش ساختن',
  'Intonation (Tu viens ?) is casual. Est-ce que + normal word order is neutral (Est-ce que tu viens ?). Inversion is formal and written (Viens-tu ?). With il, elle or on after a vowel add -t-: A-t-elle appelé ? With a noun subject: Tes parents sont-ils venus ?':
    'آهنگ صدا (Tu viens ?) محاوره‌ای است. Est-ce que + ترتیب عادی جمله خنثی است (Est-ce que tu viens ?). وارونگی فاعل و فعل رسمی و نوشتاری است (Viens-tu ?). با il، elle یا on پس از واکه، -t- اضافه می‌شود: A-t-elle appelé ? با فاعل اسمی: Tes parents sont-ils venus ?',
  'Avoiding repetition with pronouns': 'پرهیز از تکرار با ضمیرها',
  'A text picks up what it has said with pronouns: il, elle, ils for subjects, le, la, les, lui, leur for objects, en for de + noun or a quantity, y for à + place or thing, l’un … l’autre to share out two, cela or ça for a whole idea. The pronoun must refer to one clear antecedent.':
    'متن با ضمیرها به آنچه گفته شده برمی‌گردد: il، elle، ils برای فاعل؛ le، la، les، lui، leur برای مفعول؛ en برای de + اسم یا مقدار؛ y برای à + مکان یا چیز؛ l’un … l’autre برای دو مورد؛ cela یا ça برای یک کلّ ایده. مرجع ضمیر باید روشن و بدون ابهام باشد.',
  'Avoiding repetition with noun phrases': 'پرهیز از تکرار با گروه‌های اسمی',
  'A noun phrase can also pick up an earlier word: ce, cet, cette or ces + the same noun, a synonym, a more general word (hyperonym), a description, or a noun that sums up a whole idea (ce phénomène). It adds information and avoids heavy repetition in written French.':
    'گروه اسمی هم می‌تواند به واژهٔ قبلی اشاره کند: ce، cet، cette یا ces + همان اسم، یک مترادف، واژه‌ای کلی‌تر، یک توصیف، یا اسمی که کلّ یک ایده را خلاصه می‌کند (ce phénomène). این کار هم اطلاعات اضافه می‌کند و هم از تکرار سنگین در فرانسوی نوشتاری جلوگیری می‌کند.',
  'Imparfait, passé composé, plus-que-parfait': 'imparfait، passé composé و plus-que-parfait',
  'The imparfait gives the background: states, descriptions, habits. The passé composé gives the events that move the story on. The plus-que-parfait (imparfait of avoir or être + participle) shows what had already happened before another past moment. Together they build a story.':
    'imparfait پس‌زمینه را می‌دهد: حالت‌ها، توصیف‌ها و عادت‌ها. passé composé رویدادهایی را می‌گوید که داستان را پیش می‌برند. plus-que-parfait (imparfait از avoir یا être + اسم مفعول) نشان می‌دهد چه چیزی پیش از لحظهٔ گذشته‌ای دیگر رخ داده بود. این سه با هم داستان می‌سازند.',
  'The passé simple': 'زمان passé simple',
  'The passé simple is the tense of written narration: novels, history, tales. You mostly meet the third person. -er verbs: -a, -èrent. -ir verbs: -it, -irent. Many others: -ut, -urent (il eut, il fut, il mourut), or irregular stems (il fit, il vint, il naquit). Learn to recognise it; you rarely say it.':
    'passé simple زمان روایت نوشتاری در رمان‌ها، تاریخ و قصه‌هاست و بیشتر در سوم‌شخص دیده می‌شود. فعل‌های -er: پایان‌های -a، -èrent. فعل‌های -ir: پایان‌های -it، -irent. بسیاری دیگر: -ut، -urent (il eut, il fut, il mourut) یا ریشه‌های بی‌قاعده (il fit, il vint, il naquit). شناختنش مهم است؛ در گفتار به‌ندرت به کار می‌رود.',
  'Modalisation: how sure are you?': 'وجه‌نمایی: چقدر مطمئن هستید؟',
  'Modalisation shows how sure the speaker is. Certainty: il est évident / certain que, sans aucun doute, assurément (indicative). Possibility: peut-être que, apparemment (indicative); il se peut que (subjunctive). Doubt: je doute que, il est douteux que, je ne suis pas sûr que (subjunctive).':
    'وجه‌نمایی میزان قطعیت گوینده را نشان می‌دهد. قطعیت: il est évident / certain que، sans aucun doute، assurément (وجه اخباری). احتمال: peut-être que، apparemment (اخباری)؛ il se peut que (subjonctif). تردید: je doute que، il est douteux que، je ne suis pas sûr que (subjonctif).',
  'The present subjunctive': 'subjonctif حال',
  'After que, take the ils form of the present, drop -ent and add -e, -es, -e, -ions, -iez, -ent: que je parle, que nous parlions. Être, avoir, aller, faire and pouvoir are irregular. It follows wishes, necessity, feelings and doubt (vouloir que, il faut que, douter que) and conjunctions like bien que and pour que.':
    'بعد از que، شکل ils زمان حال را بگیرید، -ent را حذف کنید و -e، -es، -e، -ions، -iez، -ent اضافه کنید: que je parle، que nous parlions. فعل‌های être، avoir، aller، faire و pouvoir بی‌قاعده‌اند. پس از خواسته، ضرورت، احساس و تردید (vouloir que، il faut que، douter que) و حرف‌های ربطی مثل bien que و pour que می‌آید.',
  'Expressing purpose': 'بیان هدف',
  'Same subject: pour, afin de or de façon à + infinitive. New subject: pour que, afin que or de façon à ce que + subjunctive. De peur que (+ subjunctive) gives a purpose to avoid something.':
    'با فاعل یکسان: pour، afin de یا de façon à + مصدر. با فاعل متفاوت: pour que، afin que یا de façon à ce que + subjonctif. عبارت de peur que (+ subjonctif) هدفی را برای پرهیز از چیزی بیان می‌کند.',
  'Compound relative pronouns': 'ضمیرهای موصولی مرکب',
  'After a preposition, a thing is taken up by lequel, laquelle, lesquels or lesquelles (a person: usually qui). With à and de they contract: auquel, auxquels, auxquelles, duquel, desquels, desquelles. Dont replaces de + noun and needs no further preposition.':
    'بعد از حرف اضافه، برای اشیا از lequel، laquelle، lesquels یا lesquelles استفاده می‌شود (برای اشخاص معمولاً qui). با à و de ادغام می‌شوند: auquel، auxquels، auxquelles، duquel، desquels، desquelles. ضمیر dont جایگزین de + اسم است و به حرف اضافهٔ دیگری نیاز ندارد.',
  'The futur antérieur': 'زمان futur antérieur',
  'Avoir or être in the futur simple + past participle: j’aurai fini, elle sera partie. It shows an action that will be finished before another future action or a future date. It follows quand, lorsque, dès que, aussitôt que, une fois que and après que, and d’ici + date.':
    'avoir یا être در futur simple + اسم مفعول: j’aurai fini، elle sera partie. کاری را نشان می‌دهد که پیش از کار یا تاریخ دیگری در آینده تمام خواهد شد. پس از quand، lorsque، dès que، aussitôt que، une fois que، après que و d’ici + تاریخ می‌آید.',
  'Cause and consequence': 'علت و نتیجه',
  'Cause: parce que, puisque (known to both), car, comme (at the start), grâce à (positive), à cause de (negative), en raison de (formal). Consequence: donc, alors, par conséquent, c’est pourquoi, si bien que, tellement … que, si … que. Put the cause after parce que, the effect after donc.':
    'علت: parce que، puisque (دلیلِ شناخته‌شده برای هر دو)، car، comme (در آغاز جمله)، grâce à (مثبت)، à cause de (منفی)، en raison de (رسمی). نتیجه: donc، alors، par conséquent، c’est pourquoi، si bien que، tellement … que، si … que. علت بعد از parce que و نتیجه بعد از donc می‌آید.',
  'Concordance des temps': 'تطابق زمان‌ها (concordance des temps)',
  'After a reporting verb in the past, the reported clause shifts back: present → imparfait, passé composé → plus-que-parfait, futur → conditionnel. With a reporting verb in the present, nothing shifts. Time words change too: demain → le lendemain, hier → la veille.':
    'پس از فعل نقل‌قول در گذشته، زمان جملهٔ نقلی یک پله عقب می‌رود: حال → imparfait، passé composé → plus-que-parfait، futur → conditionnel. اگر فعل نقل‌قول در حال باشد، چیزی تغییر نمی‌کند. قیدهای زمان هم عوض می‌شوند: demain → le lendemain، hier → la veille.',
  'Time markers': 'نشانگرهای زمانی',
  'Depuis: start of something that continues. Pendant: a finished duration. Il y a: a time ago, counted from now. Dans: a time ahead, counted from now. En: year, month, season, or the time needed to do something. Dès and à partir de: starting point. Jusqu’à: end point.':
    'depuis: شروع کاری که هنوز ادامه دارد. pendant: مدتی که پایان یافته است. il y a: مدتی پیش نسبت به اکنون. dans: مدتی دیگر در آینده نسبت به اکنون. en: سال، ماه، فصل یا زمان لازم برای انجام کار. dès و à partir de: نقطهٔ شروع. jusqu’à: نقطهٔ پایان.',
  Concession: 'امتیاز و تقابل (concession)',
  'Concession admits a fact, then contrasts it. Bien que and quoique + subjunctive; même si + indicative; malgré and en dépit de + noun; avoir beau + infinitive; pourtant, cependant, néanmoins, toutefois between two sentences; certes … mais.':
    'امتیاز واقعیتی را می‌پذیرد و سپس آن را با نکته‌ای متضاد روبه‌رو می‌کند. bien que و quoique + subjonctif؛ même si + اخباری؛ malgré و en dépit de + اسم؛ avoir beau + مصدر؛ pourtant، cependant، néanmoins و toutefois میان دو جمله؛ و ساختار certes … mais.',
  'Indefinite adjectives and pronouns': 'صفت‌ها و ضمیرهای مبهم',
  'Quantity: certains, plusieurs, quelques, la plupart. Totality: tout, tous, toute, chacun, chaque. None: aucun(e), nul, personne, rien (with ne). Quiconque means anyone who. Chacun, aucun and personne are singular; they agree in gender with their noun.':
    'مقدار: certains، plusieurs، quelques، la plupart. کلیت: tout، tous، toute، chacun، chaque. نفی: aucun(e)، nul، personne، rien (با ne). quiconque یعنی هر کسی که. chacun، aucun و personne مفردند و در جنس با اسم خود مطابقت می‌کنند.',
  'Giving an appreciation': 'ارزیابی و نظر دادن',
  'Praise: j’ai adoré, ça m’a plu. Reservation: plutôt réussi, mais …; correct, sans plus. Criticism: ça m’a ennuyé, c’est prévisible. Je trouve que + indicative; in the negative, the subjunctive is common. Feelings take the subjunctive: je suis ravi que tu aies aimé.':
    'تحسین: j’ai adoré، ça m’a plu. نظر محتاطانه: plutôt réussi, mais …؛ correct, sans plus. انتقاد: ça m’a ennuyé، c’est prévisible. عبارت je trouve que + اخباری می‌آید و در شکل منفی، subjonctif رایج است. احساسات subjonctif می‌گیرند: je suis ravi que tu aies aimé.',
  'The conditional': 'وجه شرطی (conditionnel)',
  'Future stem + imparfait endings: je serais, nous irions. Uses: polite request (je voudrais), hypothesis (si + imparfait → conditionnel), unconfirmed news (il sortirait en mai). Past conditional (j’aurais dû) = regret, or after si + plus-que-parfait. Never use it right after si.':
    'ریشهٔ آینده + پایان‌های imparfait: je serais، nous irions. کاربردها: درخواست مؤدبانه (je voudrais)، فرضیه (si + imparfait → conditionnel)، خبر تأییدنشده (il sortirait en mai). شرطی گذشته (j’aurais dû) برای حسرت یا بعد از si + plus-que-parfait به کار می‌رود. هرگز بلافاصله پس از si نمی‌آید.',
  'Prepositions with places': 'حرف‌های اضافه برای مکان‌ها',
  'Cities: à (à Dakar), de/d’ (de Paris). Feminine countries or those starting with a vowel: en / de (en Belgique, de Suisse). Masculine countries: au / du (au Québec, du Maroc). Plural names: aux / des (aux Antilles, des États-Unis).':
    'شهرها: à (à Dakar) و de/d’ (de Paris). کشورهای مؤنث یا کشورهایی که با واکه شروع می‌شوند: en / de (en Belgique، de Suisse). کشورهای مذکر: au / du (au Québec، du Maroc). نام‌های جمع: aux / des (aux Antilles، des États-Unis).',
  'Expressing a hypothesis': 'بیان فرضیه',
  'Si + présent → futur (possible); si + imparfait → conditionnel (unreal now); si + plus-que-parfait → conditionnel passé (unreal past). Never the future or conditional after si. Also: à condition que and à moins que + subjunctive; au cas où + conditional.':
    'si + présent → futur (ممکن)؛ si + imparfait → conditionnel (غیرواقعی در حال)؛ si + plus-que-parfait → conditionnel passé (غیرواقعی در گذشته). هرگز پس از si از آینده یا شرطی استفاده نکنید. همچنین: à condition que و à moins que + subjonctif؛ au cas où + conditionnel.',
  'Logical connectors': 'ربط‌دهنده‌های منطقی',
  'Add: de plus, en outre, d’ailleurs. Oppose: en revanche, pourtant, or, certes … mais. Structure: d’abord, ensuite, enfin. Conclude: ainsi, en somme, en définitive. Use one connector per link and put it at the start of the new idea.':
    'افزودن: de plus، en outre، d’ailleurs. تقابل: en revanche، pourtant، or، certes … mais. ترتیب: d’abord، ensuite، enfin. نتیجه‌گیری: ainsi، en somme، en définitive. برای هر پیوند یک ربط‌دهنده به کار ببرید و آن را در آغاز ایدهٔ جدید بگذارید.',
  'Indicative or subjunctive?': 'اخباری یا subjonctif؟',
  'Indicative: après que, pendant que, tandis que, alors que, parce que, je sais / pense que. Subjunctive: avant que, jusqu’à ce que, sans que, pour que, bien que, il faut que, je doute que. With the same subject use an infinitive: avant de, sans, pour.':
    'اخباری: après que، pendant que، tandis que، alors que، parce que، je sais / pense que. وجه subjonctif: avant que، jusqu’à ce que، sans que، pour que، bien que، il faut que، je doute que. با فاعل یکسان از مصدر استفاده کنید: avant de، sans، pour.',
  'After il faut que, il vaut mieux que, vouloir que and other expressions of necessity, wish or feeling, the verb after que is in the subjunctive: take the ils stem and add -e, -es, -e, -ions, -iez, -ent (que je prenne, que nous prenions). Être, avoir, aller, faire, pouvoir, savoir and vouloir have their own stems.':
    'پس از il faut que، il vaut mieux que، vouloir que و دیگر عبارت‌های ضرورت، خواسته یا احساس، فعلِ بعد از que در subjonctif می‌آید: ریشهٔ ils را بگیرید و -e، -es، -e، -ions، -iez، -ent اضافه کنید (que je prenne، que nous prenions). فعل‌های être، avoir، aller، faire، pouvoir، savoir و vouloir ریشه‌های خاص خود را دارند.',
  'Must, forbidden, allowed': 'الزام، ممنوعیت و اجازه',
  'Obligation: il faut + infinitive (or il faut que + subjunctive), devoir + infinitive. Ban: il est interdit de, il ne faut pas, on ne doit pas. Permission: on a le droit de, il est permis de, on peut. After de or devoir the verb stays in the infinitive.':
    'الزام: il faut + مصدر (یا il faut que + subjonctif)، devoir + مصدر. ممنوعیت: il est interdit de، il ne faut pas، on ne doit pas. اجازه: on a le droit de، il est permis de، on peut. بعد از de یا devoir فعل به صورت مصدر می‌ماند.',
  'Giving advice': 'توصیه کردن',
  'With the same subject use an infinitive: je te conseille de + infinitive, tu devrais + infinitive, il vaut mieux + infinitive. With a new subject after il vaut mieux use que + subjunctive. Never say conseiller que + present: je te conseille de partir.':
    'با فاعل یکسان از مصدر استفاده کنید: je te conseille de + مصدر، tu devrais + مصدر، il vaut mieux + مصدر. با فاعل جدید پس از il vaut mieux از que + subjonctif استفاده کنید. هرگز نگویید conseiller que + حال: بگویید je te conseille de partir.',
  'ne … que, ne … ni … ni, aucun': 'ne … que، ne … ni … ni و aucun',
  'Ne … que means only: Je n’ai qu’une clé (the article stays). Ne … ni … ni … means neither … nor: Je n’ai ni frère ni sœur. Aucun(e) means not one: Je n’ai aucun problème. Rien and personne can be the subject: Personne ne répond. Passé composé: je n’ai rien dit, je n’ai vu personne.':
    'ne … que به معنای «فقط» است: Je n’ai qu’une clé (حرف تعریف می‌ماند). ne … ni … ni … یعنی «نه … نه …»: Je n’ai ni frère ni sœur. aucun(e) یعنی «هیچ»: Je n’ai aucun problème. rien و personne می‌توانند فاعل باشند: Personne ne répond. در passé composé: je n’ai rien dit، je n’ai vu personne.',
  'in-, im-, il-, ir-': 'پیشوندهای in-, im-, il-, ir-',
  'The prefix in- turns a word into its opposite. It becomes im- before b, p and m, il- before l and ir- before r: inutile, impossible, illégal, irréel. The spelling follows the sound, not the meaning.':
    'پیشوند in- واژه را به متضادش تبدیل می‌کند. پیش از b، p و m به im-، پیش از l به il- و پیش از r به ir- تبدیل می‌شود: inutile، impossible، illégal، irréel. املا تابع تلفظ است نه معنا.',
  'Imparfait or passé composé?': 'imparfait یا passé composé؟',
  'The imparfait describes the scene, a state or a habit (il faisait beau, j’avais dix ans, chaque été nous allions …). The passé composé tells the events that move the story on (soudain, le téléphone a sonné). Imparfait: nous stem + -ais, -ais, -ait, -ions, -iez, -aient.':
    'imparfait صحنه، حالت یا عادت را توصیف می‌کند (il faisait beau، j’avais dix ans، chaque été nous allions …). passé composé رویدادهایی را می‌گوید که داستان را پیش می‌برند (soudain, le téléphone a sonné). ساخت imparfait: ریشهٔ nous + پایان‌های -ais، -ais، -ait، -ions، -iez، -aient.',
  'Connectors of a story': 'ربط‌دهنده‌های داستان',
  'Words like autrefois, à l’époque and pendant que set the scene and take the imparfait. Un jour, soudain, tout à coup, au moment où, le lendemain and finalement mark the events and usually take the passé composé.':
    'واژه‌هایی مثل autrefois، à l’époque و pendant que صحنه را می‌چینند و با imparfait می‌آیند. un jour، soudain، tout à coup، au moment où، le lendemain و finalement رویدادها را نشان می‌دهند و معمولاً با passé composé می‌آیند.',
  'Reflexive verbs in the passé composé': 'فعل‌های بازتابی در passé composé',
  'Pronominal verbs take être. The participle agrees with the reflexive pronoun when it is the direct object: elle s’est levée, ils se sont retrouvés. It does not agree when the pronoun is indirect (se parler, s’écrire, se téléphoner) or when a direct object follows: elle s’est lavé les mains.':
    'فعل‌های ضمیری با être صرف می‌شوند. اسم مفعول وقتی با ضمیر بازتابی مطابقت می‌کند که آن ضمیر مفعول مستقیم باشد: elle s’est levée، ils se sont retrouvés. وقتی ضمیر غیرمستقیم باشد (se parler، s’écrire، se téléphoner) یا مفعول مستقیم بعد از فعل بیاید مطابقت نمی‌کند: elle s’est lavé les mains.',
  'qui, que, dont, où': 'qui, que, dont, où',
  'A relative pronoun joins two sentences. qui replaces the subject (la collègue qui m’aide), que the direct object (le poste que je cherche), dont replaces de + noun (l’entreprise dont je rêve), où a place or a time (le bureau où je travaille).':
    'ضمیر موصولی دو جمله را به هم وصل می‌کند. qui جایگزین فاعل است (la collègue qui m’aide)، que جایگزین مفعول مستقیم (le poste que je cherche)، dont جایگزین de + اسم (l’entreprise dont je rêve)، و où جایگزین مکان یا زمان (le bureau où je travaille).',
  'Giving an opinion': 'بیان نظر',
  'Give your view with à mon avis, selon moi, il me semble que, je suis convaincu que. Organise it with d’une part … d’autre part. Contrast with par contre or en revanche, and confirm with en effet.':
    'نظرتان را با à mon avis، selon moi، il me semble que، je suis convaincu que بیان کنید. آن را با d’une part … d’autre part منظم کنید. با par contre یا en revanche تقابل بسازید و با en effet تأیید کنید.',
  'pour, afin de, pour que': 'pour, afin de, pour que',
  'To say why you do something: pour or afin de + infinitive when the subject is the same (je travaille pour gagner ma vie); pour que or afin que + subjunctive when it changes (je travaille pour que ma famille soit heureuse).':
    'برای بیان هدف انجام کار: وقتی فاعل یکسان است از pour یا afin de + مصدر استفاده کنید (je travaille pour gagner ma vie)؛ وقتی فاعل عوض می‌شود از pour que یا afin que + subjonctif (je travaille pour que ma famille soit heureuse).',
  'Certainty: indicative or subjunctive': 'قطعیت: اخباری یا subjonctif',
  'Certainty takes the indicative: je pense que, je suis sûr que, il est évident que. Doubt, denial or possibility takes the subjunctive: je doute que, je ne pense pas que, il est possible que, il se peut que.':
    'قطعیت وجه اخباری می‌گیرد: je pense que، je suis sûr que، il est évident que. تردید، انکار یا احتمال subjonctif می‌گیرد: je doute que، je ne pense pas que، il est possible que، il se peut que.',
  'plus … que, le plus, meilleur': 'plus … que, le plus, meilleur',
  'Compare with plus / moins / aussi + adjective + que, and plus de / moins de / autant de + noun + que. The superlative adds the article: le / la / les plus. Bon becomes meilleur, bien becomes mieux.':
    'مقایسه با plus / moins / aussi + صفت + que، و plus de / moins de / autant de + اسم + que ساخته می‌شود. در صفت عالی حرف تعریف اضافه می‌شود: le / la / les plus. واژهٔ bon به meilleur و bien به mieux تبدیل می‌شود.',
  'Place of the adjective': 'جایگاه صفت',
  'Most adjectives go after the noun (une voiture rouge). A few short, common ones go before it: beau, bon, petit, grand, jeune, vieux, nouveau, joli, gros, mauvais. Before a masculine noun with a vowel: un bel arbre.':
    'بیشتر صفت‌ها بعد از اسم می‌آیند (une voiture rouge). چند صفت کوتاه و پرکاربرد قبل از اسم می‌آیند: beau، bon، petit، grand، jeune، vieux، nouveau، joli، gros، mauvais. پیش از اسم مذکر با واکه: un bel arbre.',
  'Plus-que-parfait': 'زمان plus-que-parfait',
  'The plus-que-parfait says what had already happened before another past moment. Form: imparfait of avoir or être + past participle (j’avais fini, elle était partie). The same verbs take être as in the passé composé.':
    'plus-que-parfait می‌گوید چه چیزی پیش از لحظهٔ گذشته‌ای دیگر رخ داده بود. ساختار: imparfait از avoir یا être + اسم مفعول (j’avais fini، elle était partie). همان فعل‌هایی که در passé composé با être می‌آیند اینجا هم être می‌گیرند.',
  'The pronouns en and y': 'ضمیرهای en و y',
  'En replaces de + noun or a quantity (j’en viens, j’en ai trois). Y replaces à / in / on + a place or a thing (j’y vais, j’y pense). Both go before the verb, or before the infinitive: je veux y aller.':
    'en جایگزین de + اسم یا مقدار است (j’en viens، j’en ai trois). y جایگزین à / dans / sur + مکان یا چیز است (j’y vais، j’y pense). هر دو قبل از فعل یا قبل از مصدر می‌آیند: je veux y aller.',
  'avant de, après avoir, dès que': 'avant de, après avoir, dès que',
  'Avant de + infinitive (same subject); après avoir / être + participle; dès que + verb (future for a coming event). Il y a + period means ago; depuis + period + present means for/since; au bout de means after (a period).':
    'avant de + مصدر (فاعل یکسان)؛ après avoir / être + اسم مفعول؛ dès que + فعل (آینده برای رویداد پیشِ رو). il y a + مدت یعنی «پیش»؛ depuis + مدت + حال یعنی «از … تاکنون»؛ au bout de یعنی «پس از (مدتی)».',
  'The passive voice': 'مجهول (voix passive)',
  'Passive = être (in the tense of the active verb) + past participle, agreeing with the subject; the agent follows par. L’article est publié par le journaliste. La rumeur a été démentie. Les résultats seront annoncés.':
    'مجهول = être (در زمان فعل معلوم) + اسم مفعول که با فاعل مطابقت می‌کند؛ کنندهٔ کار بعد از par می‌آید. L’article est publié par le journaliste. La rumeur a été démentie. Les résultats seront annoncés.',
  'Headlines: verb → noun': 'تیترها: فعل → اسم',
  'Headlines often replace a verb with a noun: les prix augmentent → l’augmentation des prix. Common endings: -ation / -tion / -sion (création, décision), -ée (arrivée), -ure (ouverture), or irregular nouns (la baisse, la découverte).':
    'تیترها اغلب فعل را با اسم جایگزین می‌کنند: les prix augmentent → l’augmentation des prix. پسوندهای رایج: -ation / -tion / -sion (création، décision)، -ée (arrivée)، -ure (ouverture) یا اسم‌های بی‌قاعده (la baisse، la découverte).',
  'Adverbs in -ment': 'قیدهای با پسوند -ment',
  'Most adverbs are the feminine adjective + -ment: lent → lentement, heureux → heureusement. If the adjective ends in a vowel, add -ment: vrai → vraiment. Adjectives in -ent / -ant give -emment / -amment: évident → évidemment.':
    'بیشتر قیدها از صفت مؤنث + -ment ساخته می‌شوند: lent → lentement، heureux → heureusement. اگر صفت به واکه ختم شود، مستقیماً -ment می‌گیرد: vrai → vraiment. صفت‌های -ent / -ant به -emment / -amment تبدیل می‌شوند: évident → évidemment.',
  'le mien, la tienne, les leurs': 'le mien, la tienne, les leurs',
  'A possessive pronoun replaces mon / ton / son + noun and always has an article that agrees with the thing owned: le mien, la mienne, les miens, les miennes (tien, sien, nôtre, vôtre, leur). C’est mon sac. → C’est le mien.':
    'ضمیر ملکی جایگزین mon / ton / son + اسم می‌شود و همیشه حرف تعریفی دارد که با چیزِ مالکیت‌شده مطابقت می‌کند: le mien، la mienne، les miens، les miennes (و tien، sien، nôtre، vôtre، leur). C’est mon sac. → C’est le mien.',
  'Wishes and hopes': 'آرزوها و امیدها',
  'Souhaiter que, vouloir que, aimerais que and pourvu que take the subjunctive. Espérer que takes the indicative (often the future): j’espère que tu viendras. With one subject use the infinitive: je rêve de vivre à la campagne.':
    'souhaiter que، vouloir que، aimerais que و pourvu que با subjonctif می‌آیند. espérer que وجه اخباری (اغلب آینده) می‌گیرد: j’espère que tu viendras. وقتی یک فاعل دارید از مصدر استفاده کنید: je rêve de vivre à la campagne.',
  'en, pendant, dans, pour + time': 'en, pendant, dans, pour + زمان',
  'En + time = how long it takes to finish (en deux heures). Pendant = how long it lasts (pendant trois jours). Dans = a point in the future (dans dix minutes). Pour = planned length after partir or aller (pour une semaine).':
    'en + زمان = مدتی که طول می‌کشد کاری تمام شود (en deux heures). pendant = مدتِ تداوم کار (pendant trois jours). dans = زمانی در آینده (dans dix minutes). pour = مدت برنامه‌ریزی‌شده پس از partir یا aller (pour une semaine).',
  'The gerund (en + -ant)': 'gérondif (en + -ant)',
  'The gerund is en + the nous stem + -ant (en regardant, en finissant, en faisant). It says how (by doing) or at the same time (while doing). Both actions have the same subject. Irregular: en étant, en ayant, en sachant.':
    'gérondif از en + ریشهٔ nous + -ant ساخته می‌شود (en regardant، en finissant، en faisant). روش (با انجامِ) یا هم‌زمانی (هنگام انجامِ) را بیان می‌کند و هر دو کار یک فاعل دارند. بی‌قاعده‌ها: en étant، en ayant، en sachant.',
  'Participle agreement with avoir': 'مطابقت اسم مفعول با avoir',
  'With avoir, the participle agrees in gender and number with a direct object that comes BEFORE the verb (que, l’, les, quel cours). If the object comes after the verb, there is no agreement: la leçon que j’ai apprise, but j’ai appris la leçon.':
    'با avoir، اسم مفعول فقط وقتی در جنس و شمار مطابقت می‌کند که مفعول مستقیم قبل از فعل بیاید (que، l’، les، quel cours). اگر مفعول بعد از فعل باشد مطابقتی نیست: la leçon que j’ai apprise، اما j’ai appris la leçon.',
  'Agree, disagree, nuance': 'موافقت، مخالفت و تعدیل نظر',
  'Agree: tout à fait, je suis d’accord, c’est exact. Disagree: pas du tout, au contraire, je ne suis pas convaincu. Nuance: certes … mais, ça dépend, dans une certaine mesure, d’un côté … de l’autre.':
    'موافقت: tout à fait، je suis d’accord، c’est exact. مخالفت: pas du tout، au contraire، je ne suis pas convaincu. تعدیل نظر: certes … mais، ça dépend، dans une certaine mesure، d’un côté … de l’autre.',
  'Conditional for uncertain news': 'شرطی برای خبرهای تأییدنشده',
  'The conditional presents news as unconfirmed: Le ministre aurait démissionné. Il y aurait trois blessés. Form: the future stem + imparfait endings (je serais, nous aurions, ils pourraient). The past conditional is aurait / serait + participle.':
    'وجه شرطی خبر را به عنوان خبر تأییدنشده بیان می‌کند: Le ministre aurait démissionné. Il y aurait trois blessés. ساختار: ریشهٔ آینده + پایان‌های imparfait (je serais، nous aurions، ils pourraient). شرطی گذشته aurait / serait + اسم مفعول است.',
  'se faire + infinitive': 'ساختار se faire + مصدر',
  'Se faire + infinitive says that something happens to you or that you have it done: je me suis fait voler mon sac, elle s’est fait couper les cheveux, se faire avoir (to be fooled). In the passé composé, fait stays invariable.':
    'se faire + مصدر نشان می‌دهد اتفاقی برایتان می‌افتد یا کاری را می‌دهید برایتان انجام دهند: je me suis fait voler mon sac، elle s’est fait couper les cheveux، se faire avoir (فریب خوردن). در passé composé، واژهٔ fait تغییرناپذیر می‌ماند.',
  'peut-être, sans doute, soi-disant': 'peut-être, sans doute, soi-disant',
  'Show how sure you are: certainement and sûrement (very sure), sans doute and probablement (probable), peut-être (possible; peut-être que + clause), apparemment, soi-disant and prétendument (distance). Il paraît que takes the indicative, il semblerait que the subjunctive.':
    'میزان قطعیت خود را نشان دهید: certainement و sûrement (کاملاً مطمئن)، sans doute و probablement (محتمل)، peut-être (ممکن؛ peut-être que + جمله)، apparemment، soi-disant و prétendument (فاصله‌گذاری). il paraît que اخباری و il semblerait que subjonctif می‌گیرد.',
  'si + présent / imparfait': 'si + présent / imparfait',
  'A real possibility: si + présent, then the future (or the imperative): S’il fait beau, nous irons. An imagined situation: si + imparfait, then the conditional: Si j’avais le temps, je voyagerais. Never the conditional or the future right after si.':
    'احتمال واقعی: si + présent، سپس آینده (یا امری): S’il fait beau, nous irons. موقعیت فرضی: si + imparfait، سپس شرطی: Si j’avais le temps, je voyagerais. هرگز بلافاصله بعد از si از شرطی یا آینده استفاده نکنید.',
  'Feelings: que + subjunctive': 'احساسات: que + subjonctif',
  'Feelings with a new subject take que + subjunctive: je suis content que tu sois venu, j’ai peur qu’il ne puisse pas, dommage que … With the same subject use de + infinitive: je suis soulagé d’avoir fini, je regrette de ne pas pouvoir venir.':
    'احساسات با فاعل جدید que + subjonctif می‌گیرند: je suis content que tu sois venu، j’ai peur qu’il ne puisse pas، dommage que … با فاعل یکسان از de + مصدر استفاده کنید: je suis soulagé d’avoir fini، je regrette de ne pas pouvoir venir.',
  'j’aurais dû, si + plus-que-parfait': 'j’aurais dû و si + plus-que-parfait',
  'Regrets and reproaches use the past conditional: j’aurais dû t’écouter, tu aurais pu me prévenir. An imagined past: si + plus-que-parfait, then the past conditional: Si j’avais su, je ne serais pas venu. Dû has a circumflex.':
    'حسرت و سرزنش از شرطی گذشته استفاده می‌کنند: j’aurais dû t’écouter، tu aurais pu me prévenir. گذشتهٔ فرضی: si + plus-que-parfait، سپس شرطی گذشته: Si j’avais su, je ne serais pas venu. واژهٔ dû علامت هشتک دارد.',
  'tu or vous?': 'tu یا vous؟',
  'Use tu with friends, family, children and people your age you know well. Use vous with strangers, your boss, your teacher and shop staff, and always when you speak to more than one person. Switch to tu only when the other person offers it.':
    'tu را با دوستان، خانواده، بچه‌ها و هم‌سن‌وسال‌هایی که خوب می‌شناسید به کار ببرید. vous را با غریبه‌ها، رئیس، معلم، فروشندگان و همیشه هنگام صحبت با بیش از یک نفر استفاده کنید. فقط وقتی طرف مقابل پیشنهاد داد به tu بروید.',
  'Asking how someone is': 'احوال‌پرسی کردن',
  'Comment asks about the manner. With tu the question is Comment vas-tu ?, with vous it is Comment allez-vous ? (verb first, joined to the pronoun by a hyphen). Among friends the voice is enough: Ça va ? goes up at the end.':
    'comment دربارهٔ چگونگی می‌پرسد. با tu پرسش Comment vas-tu ? و با vous پرسش Comment allez-vous ? است (اول فعل و سپس ضمیر با خط تیره). بین دوستان آهنگ صدا کافی است: Ça va ? در انتها بالا می‌رود.',
  'Subject pronouns': 'ضمیرهای فاعلی',
  'The pronoun decides the verb form: je, tu, il/elle/on, nous, vous, ils/elles. Il, elle and on share one form, and so do ils and elles. In everyday speech on means “we” and takes the il form. Before a vowel je becomes j’.':
    'ضمیر شکل فعل را تعیین می‌کند: je، tu، il/elle/on، nous، vous، ils/elles. ضمیرهای il، elle و on یک شکل دارند و ils و elles نیز همین‌طور. در گفتار روزمره on به معنای «ما» است و شکل فعل il را می‌گیرد. قبل از واکه، je به j’ تبدیل می‌شود.',
  'être and avoir': 'فعل‌های être و avoir',
  'The two most important verbs are irregular, so learn them as they are. être: suis, es, est, sommes, êtes, sont. avoir: ai, as, a, avons, avez, ont. Use être for who you are, where you are from and your job: no article after it.':
    'دو فعل مهم زبان بی‌قاعده‌اند، پس همان‌طور که هستند یادشان بگیرید. être: suis، es، est، sommes، êtes، sont. avoir: ai، as، a، avons، avez، ont. برای هویت، ملیت و شغل از être استفاده کنید و بعد از آن حرف تعریف نیاورید.',
  'Regular -er verbs': 'فعل‌های باقاعدهٔ -er',
  'Drop -er and add -e, -es, -e, -ons, -ez, -ent: parler gives je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Only nous and vous sound different. Before a vowel or a mute h, je becomes j’: j’habite.':
    '-er را بردارید و -e، -es، -e، -ons، -ez، -ent اضافه کنید: parler می‌شود je parle، tu parles، il parle، nous parlons، vous parlez، ils parlent. فقط تلفظ nous و vous متفاوت است. قبل از واکه یا h بی‌صدا، je به j’ تبدیل می‌شود: j’habite.',
  'le, la, l’, les': 'le, la, l’, les',
  'Every noun is masculine (le) or feminine (la), so learn the article with the noun. Before a vowel or a mute h both become l’. The plural is les for both genders. The indefinite articles are un / une, and des in the plural.':
    'هر اسم مذکر (le) یا مؤنث (la) است، پس حرف تعریف را همراه اسم یاد بگیرید. قبل از واکه یا h بی‌صدا هر دو l’ می‌شوند. جمع برای هر دو جنس les است. حرف‌های تعریف نکره un / une و در جمع des هستند.',
  'Masculine and feminine': 'مذکر و مؤنث',
  'Nationalities and jobs have a feminine form, usually with -e added: étudiant, étudiante. The endings -ien and -ier become -ienne and -ière. Some words do not change: suisse, journaliste. After être you use no article.':
    'ملیت‌ها و شغل‌ها شکل مؤنث دارند که معمولاً با افزودن -e ساخته می‌شود: étudiant، étudiante. پایان‌های -ien و -ier به -ienne و -ière تبدیل می‌شوند. برخی واژه‌ها تغییر نمی‌کنند: suisse، journaliste. پس از être حرف تعریف نمی‌آید.',
  'mon, ma, mes': 'mon, ma, mes',
  'The possessive agrees with the thing owned, not with the owner: mon père, ma mère, mes parents. Singular masculine / feminine / plural: mon, ma, mes (my), ton, ta, tes (your), son, sa, ses (his or her). Before a vowel the feminine takes mon: mon amie.':
    'صفت ملکی با چیزِ مالکیت‌شده مطابقت می‌کند نه با مالک: mon père، ma mère، mes parents. مفرد مذکر / مؤنث / جمع: mon، ma، mes (مال من)، ton، ta، tes (مال تو)، son، sa، ses (مال او). پیش از واکه، اسم مؤنث mon می‌گیرد: mon amie.',
  'Adjectives agree': 'مطابقت صفت‌ها',
  'An adjective agrees with the noun: add -e for the feminine and -s for the plural (grand, grande, grands, grandes). Some change more: sportif becomes sportive, gentil becomes gentille. Adjectives ending in -e keep one form for both genders: jeune, sympa.':
    'صفت با اسم مطابقت می‌کند: برای مؤنث -e و برای جمع -s اضافه می‌شود (grand، grande، grands، grandes). برخی تغییر بیشتری دارند: sportif به sportive و gentil به gentille تبدیل می‌شود. صفت‌هایی که به -e ختم می‌شوند برای هر دو جنس یکسان‌اند: jeune، sympa.',
  'C’est or il est?': 'C’est یا il est؟',
  'To say who someone is, use c’est with a noun that has an article or a possessive. To describe them, use il est or elle est with an adjective, or with a job without an article. So: C’est mon frère. Il est grand. Elle est médecin.':
    'برای معرفی کسی از c’est با اسمی که حرف تعریف یا صفت ملکی دارد استفاده کنید. برای توصیف او از il est یا elle est با صفت یا شغل بدون حرف تعریف استفاده کنید: C’est mon frère. Il est grand. Elle est médecin.',
  Plurals: 'شکل‌های جمع',
  'Most nouns add a silent -s in the plural, so you hear the plural only in the article: le, la and l’ become les, and un and une become des. Nouns in -eau and -al change differently: un bateau, des bateaux; un animal, des animaux.':
    'بیشتر اسم‌ها در جمع یک -s بی‌صدا می‌گیرند، پس جمع فقط در حرف تعریف شنیده می‌شود: le، la و l’ به les، و un و une به des تبدیل می‌شوند. اسم‌های -eau و -al متفاوت‌اند: un bateau، des bateaux؛ un animal، des animaux.',
  'Pronominal verbs': 'فعل‌های ضمیری',
  'A pronominal verb has a small pronoun before it that matches the subject: je me lève, tu te laves, il se couche, nous nous reposons, vous vous habillez, elles se promènent. Me, te and se become m’, t’ and s’ before a vowel or h: je m’habille. In the negative ne goes before the pronoun.':
    'فعل ضمیری یک ضمیر کوچک قبل از خود دارد که با فاعل مطابقت می‌کند: je me lève، tu te laves، il se couche، nous nous reposons، vous vous habillez، elles se promènent. me، te و se قبل از واکه یا h به m’، t’ و s’ تبدیل می‌شوند: je m’habille. در نفی، ne قبل از ضمیر می‌آید.',
  'How often?': 'هر چند وقت یک‌بار؟',
  'Short adverbs of frequency (toujours, souvent, rarement, parfois) go right after the verb: il se lève toujours tôt. Tous les jours, d’habitude and parfois can also open the sentence. Never is ne … jamais around the verb, without pas: je ne me couche jamais tard.':
    'قیدهای کوتاه تکرار (toujours، souvent، rarement، parfois) بلافاصله بعد از فعل می‌آیند: il se lève toujours tôt. عبارت‌های tous les jours، d’habitude و parfois در آغاز جمله هم می‌آیند. «هرگز» به صورت ne … jamais دور فعل و بدون pas است: je ne me couche jamais tard.',
  'First, then, finally': 'اول، بعد، در نهایت',
  'Order a day with d’abord, ensuite (or puis) and enfin. Avant and après come before a noun: avant le dîner, après le travail. For times use à (à sept heures), vers for around (vers huit heures) and de … à … for from … to (de neuf heures à midi).':
    'کارهای روز را با d’abord، ensuite (یا puis) و enfin مرتب کنید. avant و après قبل از اسم می‌آیند: avant le dîner، après le travail. برای ساعت از à (à sept heures)، برای «حدود» از vers (vers huit heures) و برای «از … تا …» از de … à … (de neuf heures à midi) استفاده کنید.',
  'The passé composé with avoir': 'passé composé با avoir',
  'To say what happened, use avoir in the present plus the past participle: j’ai mangé, tu as fini, nous avons attendu. Participles: -er → -é, -ir → -i, -re → -u; some are irregular (fait, pris, eu, été). In the negative ne … pas wraps avoir: je n’ai pas mangé.':
    'برای بیان آنچه رخ داد، از avoir در حال + اسم مفعول استفاده کنید: j’ai mangé، tu as fini، nous avons attendu. اسم مفعول‌ها: -er → -é، -ir → -i، -re → -u؛ برخی بی‌قاعده‌اند (fait، pris، eu، été). در نفی، ne … pas دور avoir می‌آید: je n’ai pas mangé.',
  'Past and future time markers': 'نشانگرهای زمان گذشته و آینده',
  'Look back with hier, avant-hier and il y a + a length of time (il y a deux jours). Look ahead with demain, après-demain and dans + a length of time (dans deux jours). Dernier (last) and prochain (next) follow the noun and agree with it: la semaine dernière, le mois prochain.':
    'برای گذشته از hier، avant-hier و il y a + مدت‌زمان (il y a deux jours) استفاده کنید. برای آینده از demain، après-demain و dans + مدت‌زمان (dans deux jours). واژه‌های dernier (گذشته) و prochain (آینده) بعد از اسم می‌آیند و با آن مطابقت می‌کنند: la semaine dernière، le mois prochain.',
  'Replace a known thing with le (masculine), la (feminine), l’ (before a vowel) or les (plural). The pronoun goes right before the verb, or before the infinitive: je la prends, je vais la prendre. In the negative ne comes before it: je ne la prends pas. In the passé composé it goes before avoir: je l’ai pris.':
    'چیز شناخته‌شده را با le (مذکر)، la (مؤنث)، l’ (قبل از واکه) یا les (جمع) جایگزین کنید. ضمیر درست قبل از فعل یا مصدر می‌آید: je la prends، je vais la prendre. در نفی، ne قبل از آن است: je ne la prends pas. در passé composé قبل از avoir می‌آید: je l’ai pris.',
  'The little word y': 'ضمیر کوچک y',
  'Y replaces a place that began with à, dans, chez or en. It goes right before the verb (or before the infinitive), like le, la, les: j’y vais, je n’y vais pas, je vais y aller. It never stays at the end of the sentence.':
    'y جایگزین مکانی است که با à، dans، chez یا en شروع شده باشد. درست قبل از فعل (یا مصدر) می‌آید، مثل le، la، les: j’y vais، je n’y vais pas، je vais y aller. هرگز در انتهای جمله نمی‌ماند.',
  'Rules and orders': 'قوانین و دستورها',
  'Written rules use the infinitive: Ne pas fumer. Ne pas entrer. Il est interdit de + infinitive is the formal way: Il est interdit de fumer. To tell someone directly, use the imperative: Fermez la porte ! Ne laissez pas de clés ! In the negative ne … pas wraps the imperative.':
    'قوانین نوشتاری از مصدر استفاده می‌کنند: Ne pas fumer. Ne pas entrer. شکل رسمی il est interdit de + مصدر است: Il est interdit de fumer. برای دستور مستقیم از امری استفاده کنید: Fermez la porte ! Ne laissez pas de clés ! در نفی، ne … pas دور فعل امری می‌آید.',
  'au-dessus de, au milieu de …': 'au-dessus de, au milieu de …',
  'Many place words end in de: au-dessus de, en dessous de, au milieu de, autour de, à l’intérieur de, au fond de. De combines with the article: de + le = du, de + les = des, but de la and de l’ stay. So: au milieu du salon, autour de la table.':
    'بسیاری از عبارت‌های مکانی به de ختم می‌شوند: au-dessus de، en dessous de، au milieu de، autour de، à l’intérieur de، au fond de. حرف de با حرف تعریف ترکیب می‌شود: de + le = du، de + les = des، اما de la و de l’ ثابت می‌مانند: au milieu du salon، autour de la table.',
  'plus, moins, aussi … que': 'plus, moins, aussi … que',
  'Compare with plus (more), moins (less) or aussi (as) + adjective + que: Le train est plus rapide que le bus. L’hôtel est aussi cher que l’auberge. Bon is special: the comparative is meilleur, never plus bon. It agrees: meilleure, meilleurs.':
    'با plus (بیشتر)، moins (کمتر) یا aussi (به‌اندازهٔ) + صفت + que مقایسه کنید: Le train est plus rapide que le bus. L’hôtel est aussi cher que l’auberge. bon خاص است: تفضیلی آن meilleur است و هرگز plus bon نیست، و مطابقت می‌کند: meilleure، meilleurs.',
  'partir, sortir, dormir': 'partir, sortir, dormir',
  'These -ir verbs do not take -iss-. In the singular they lose the last consonant of the stem and add -s, -s, -t: je pars, tu pars, il part. The plural is regular: nous partons, vous partez, ils partent. Sortir (je sors) and dormir (je dors) work the same way.':
    'این فعل‌های -ir پسوند -iss- نمی‌گیرند. در مفرد آخرین همخوان ریشه را از دست می‌دهند و -s، -s، -t می‌گیرند: je pars، tu pars، il part. جمع باقاعده است: nous partons، vous partez، ils partent. sortir (je sors) و dormir (je dors) هم همین‌طورند.',
  'The passé composé with être': 'passé composé با être',
  'Verbs of movement and change use être, not avoir: aller, arriver, partir, rester, sortir, venir, entrer, tomber. The participle agrees with the subject: elle est allée, nous sommes partis. Ne … pas wraps être: je ne suis pas resté.':
    'فعل‌های حرکت و تغییر از être استفاده می‌کنند نه avoir: aller، arriver، partir، rester، sortir، venir، entrer، tomber. اسم مفعول با فاعل مطابقت می‌کند: elle est allée، nous sommes partis. ne … pas دور être می‌آید: je ne suis pas resté.',
  'c’était, il y avait': 'c’était, il y avait',
  'To describe a past place or situation use c’était (it was) and il y avait (there was, there were). The weather is il faisait beau. They stay the same for singular and plural: il y avait une plage, il y avait des touristes.':
    'برای توصیف مکان یا موقعیتی در گذشته از c’était (بود) و il y avait (وجود داشت) استفاده کنید. برای آب‌وهوا il faisait beau می‌آید. این ساختارها برای مفرد و جمع ثابت‌اند: il y avait une plage، il y avait des touristes.',
  'avoir mal à': 'avoir mal à',
  'To say where it hurts, use avoir mal à + the part of the body. À joins the article: à + le = au, à + les = aux, but à la and à l’ stay. So: j’ai mal à la tête, il a mal au dos, elle a mal aux dents, nous avons mal à l’oreille.':
    'برای گفتن اینکه کجایتان درد می‌کند از avoir mal à + عضو بدن استفاده کنید. à با حرف تعریف ادغام می‌شود: à + le = au، à + les = aux، اما à la و à l’ ثابت می‌مانند: j’ai mal à la tête، il a mal au dos، elle a mal aux dents، nous avons mal à l’oreille.',
  'devoir and il faut': 'devoir و il faut',
  'Devoir (must, have to) is irregular: je dois, tu dois, il doit, nous devons, vous devez, ils doivent. It is followed by an infinitive. Il faut + infinitive says what is needed in general; il ne faut pas means you must not.':
    'devoir (باید) بی‌قاعده است: je dois، tu dois، il doit، nous devons، vous devez، ils doivent، و بعدش مصدر می‌آید. il faut + مصدر ضرورت کلی را می‌گوید؛ il ne faut pas یعنی «نباید».',
  'lui and leur': 'lui و leur',
  'Lui replaces à + one person, leur replaces à + several people. They go before the verb: je lui téléphone, je leur parle. Use them with parler, téléphoner, donner, dire, demander, répondre. Leur never takes an -s as a pronoun.':
    'lui جایگزین à + یک نفر و leur جایگزین à + چند نفر است و قبل از فعل می‌آیند: je lui téléphone، je leur parle. با فعل‌هایی مثل parler، téléphoner، donner، dire، demander، répondre به کار می‌روند. leur در نقش ضمیر هرگز -s نمی‌گیرد.',
  'Pronominal verbs in the past': 'فعل‌های ضمیری در گذشته',
  'Pronominal verbs form the passé composé with être: je me suis blessé, tu t’es reposé, nous nous sommes soignés. The participle agrees with the subject: elle s’est blessée. In the negative ne … pas wraps me suis: je ne me suis pas reposé.':
    'فعل‌های ضمیری passé composé را با être می‌سازند: je me suis blessé، tu t’es reposé، nous nous sommes soignés. اسم مفعول با فاعل مطابقت می‌کند: elle s’est blessée. در نفی، ne … pas دور me suis می‌آید: je ne me suis pas reposé.',
  'pourquoi, parce que, alors': 'pourquoi, parce que, alors',
  'Ask for a reason with pourquoi and answer with parce que (parce qu’ before a vowel): Pourquoi tu restes au lit ? – Parce que je suis malade. Alors introduces the result: Je suis malade, alors je reste au lit.':
    'با pourquoi دلیل بپرسید و با parce que (قبل از واکه parce qu’) پاسخ دهید: Pourquoi tu restes au lit ? – Parce que je suis malade. واژهٔ alors نتیجه را می‌آورد: Je suis malade, alors je reste au lit.',
  'savoir, pouvoir, vouloir': 'savoir, pouvoir, vouloir',
  'Savoir means to know how to do something you have learnt: je sais conduire. Pouvoir means can, to be allowed or able: je peux venir. Vouloir means to want: je veux travailler. All three are irregular and are followed by an infinitive.':
    'savoir یعنی بلد بودنِ مهارتی که یاد گرفته‌اید: je sais conduire. pouvoir یعنی توانستن یا اجازه داشتن: je peux venir. vouloir یعنی خواستن: je veux travailler. هر سه بی‌قاعده‌اند و بعدشان مصدر می‌آید.',
  'si + present': 'si + حال',
  'Si (if) is followed by the present, never the future. The result can be the present, the near future or an order: Si tu as le temps, tu peux venir. Si elle réussit, elle va déménager. Si vous cherchez un emploi, envoyez votre CV. Si + il becomes s’il.':
    'بعد از si (اگر) زمان حال می‌آید، هرگز آینده نه. نتیجه می‌تواند حال، آیندهٔ نزدیک یا امری باشد: Si tu as le temps, tu peux venir. Si elle réussit, elle va déménager. Si vous cherchez un emploi, envoyez votre CV. ترکیب si + il به s’il تبدیل می‌شود.',
  'depuis and pendant': 'depuis و pendant',
  'Depuis + present says how long something has lasted until now: je travaille ici depuis trois ans. Pendant + passé composé says how long something lasted in the past: j’ai travaillé pendant trois ans. Depuis also gives a starting point: depuis janvier.':
    'depuis + حال می‌گوید کاری از چه مدتی تاکنون ادامه داشته است: je travaille ici depuis trois ans. pendant + passé composé می‌گوید کاری در گذشته چقدر طول کشید: j’ai travaillé pendant trois ans. depuis نقطهٔ شروع را هم نشان می‌دهد: depuis janvier.',
  'qui and que': 'qui و que',
  'Qui and que join two sentences and replace a noun that was already named. Qui replaces the subject: un métier qui me plaît. Que replaces the object: un métier que j’aime. Que becomes qu’ before a vowel: le poste qu’il cherche. Qui never changes.':
    'qui و que دو جمله را به هم وصل می‌کنند و جایگزین اسم قبلی می‌شوند. qui جایگزین فاعل است: un métier qui me plaît. que جایگزین مفعول است: un métier que j’aime. que قبل از واکه qu’ می‌شود: le poste qu’il cherche. qui هرگز تغییر نمی‌کند.',
  'très, trop, assez, un peu': 'très, trop, assez, un peu',
  'Très (very), assez (fairly), trop (too) and un peu (a little) go before adjectives and adverbs: très difficile, trop tard. With a verb use beaucoup, trop or un peu after it: il travaille beaucoup, elle parle un peu. Before a noun add de: trop de travail.':
    'très (خیلی)، assez (به‌اندازهٔ کافی/نسبتاً)، trop (بیش از حد) و un peu (کمی) قبل از صفت و قید می‌آیند: très difficile، trop tard. با فعل، beaucoup، trop یا un peu بعد از فعل می‌آید: il travaille beaucoup، elle parle un peu. قبل از اسم de اضافه کنید: trop de travail.',
  'plus de, moins de, autant de': 'plus de, moins de, autant de',
  'To compare quantities of a noun use plus de (more), moins de (less) or autant de (as much, as many), then que: Il y a plus de bruit en ville qu’à la campagne. De becomes d’ before a vowel: autant d’arbres que de maisons.':
    'برای مقایسهٔ مقدار یک اسم از plus de (بیشتر)، moins de (کمتر) یا autant de (به‌همان اندازه) و سپس que استفاده کنید: Il y a plus de bruit en ville qu’à la campagne. حرف de قبل از واکه d’ می‌شود: autant d’arbres que de maisons.',
  'The pronoun en': 'ضمیر en',
  'En replaces du, de la, des or de + a noun that was already mentioned. It goes right before the verb. A number or quantity stays after the verb: J’en ai trois. Il y en a beaucoup. In the negative ne goes before en: je n’en ai pas.':
    'en جایگزین du، de la، des یا de + اسمی است که قبلاً ذکر شده و درست قبل از فعل می‌آید. عدد یا مقدار بعد از فعل می‌ماند: J’en ai trois. Il y en a beaucoup. در نفی، ne قبل از en می‌آید: je n’en ai pas.',
  'Many adverbs end in -ment. Take the feminine adjective and add -ment: lent → lente → lentement, complet → complète → complètement. If the adjective already ends in -e, add -ment: calme → calmement. The adverb goes after the verb.':
    'بسیاری از قیدها به -ment ختم می‌شوند. صفت مؤنث را بگیرید و -ment اضافه کنید: lent → lente → lentement، complet → complète → complètement. اگر صفت از قبل به -e ختم شود، همان -ment اضافه می‌شود: calme → calmement. قید بعد از فعل می‌آید.',
  'me, te, nous, vous as objects': 'me, te, nous, vous در نقش مفعول',
  'Me, te, nous and vous work as direct and indirect objects (me, you, us). They go right before the verb or before the infinitive: il m’aide, je te téléphone, elle va nous expliquer. Me and te become m’ and t’ before a vowel. In the negative ne goes before them.':
    'me، te، nous و vous هم مفعول مستقیم و هم غیرمستقیم‌اند و درست قبل از فعل یا مصدر می‌آیند: il m’aide، je te téléphone، elle va nous expliquer. me و te قبل از واکه m’ و t’ می‌شوند. در نفی، ne قبل از آن‌ها می‌آید.',
  'Give your opinion with à mon avis, je pense que or je trouve que, followed by a full sentence. Agree with je suis d’accord or tu as raison. Disagree with je ne suis pas d’accord or tu as tort. Pas du tout! means not at all.':
    'نظرتان را با à mon avis، je pense que یا je trouve que همراه یک جملهٔ کامل بیان کنید. با je suis d’accord یا tu as raison موافقت و با je ne suis pas d’accord یا tu as tort مخالفت کنید. Pas du tout! یعنی «اصلاً!».',
  'Verbs followed by à or de': 'فعل‌های همراه با à یا de',
  'Many verbs need à or de before an infinitive, and you must learn which. With à: apprendre à, commencer à, continuer à, réussir à, avoir du mal à. With de: essayer de, arrêter de, décider de, oublier de, avoir peur de. Others take the infinitive directly: je veux parler.':
    'بسیاری از فعل‌ها قبل از مصدر به à یا de نیاز دارند و باید یاد بگیرید کدام‌یک است. با à: apprendre à، commencer à، continuer à، réussir à، avoir du mal à. با de: essayer de، arrêter de، décider de، oublier de، avoir peur de. بقیه مستقیماً مصدر می‌گیرند: je veux parler.',
  'Which tense?': 'کدام زمان؟',
  'Choose the tense from what you want to say. Present: habits and now (d’habitude, aujourd’hui). Passé composé: what happened (hier, la semaine dernière). Futur proche, aller + infinitive: plans (demain, bientôt). C’était and il y avait: describing how things were.':
    'زمان را بر اساس منظورتان انتخاب کنید. حال: عادت‌ها و اکنون (d’habitude، aujourd’hui). passé composé: آنچه رخ داد (hier، la semaine dernière). futur proche (aller + مصدر): برنامه‌ها (demain، bientôt). c’était و il y avait: توصیف وضعیت گذشته.',
  'J’aime, je déteste …': 'J’aime, je déteste …',
  'Aimer, adorer and détester are regular -er verbs. Before a noun use the definite article, even for things in general: j’aime le café, elle adore les chats. Before an activity use the infinitive: j’aime danser. Add beaucoup for more: j’aime beaucoup la musique.':
    'aimer، adorer و détester فعل‌های باقاعدهٔ -er هستند. قبل از اسم، حتی به صورت کلی، از حرف تعریف معین استفاده کنید: j’aime le café، elle adore les chats. قبل از فعالیت از مصدر استفاده کنید: j’aime danser. برای تأکید beaucoup اضافه کنید: j’aime beaucoup la musique.',
  'ne … pas': 'ne … pas',
  'Put ne before the verb and pas after it: je ne parle pas. Before a vowel ne becomes n’: je n’aime pas. After pas, un, une and des turn into de: j’ai un frère, but je n’ai pas de frère. Moi non plus answers a negative sentence.':
    'ne را قبل از فعل و pas را بعد از آن بگذارید: je ne parle pas. قبل از واکه، ne به n’ تبدیل می‌شود: je n’aime pas. بعد از pas، حروف un، une و des به de تبدیل می‌شوند: j’ai un frère، اما je n’ai pas de frère. moi non plus پاسخ به جملهٔ منفی است.',
  'jouer à, jouer de, faire de': 'jouer à, jouer de, faire de',
  'Games and sports take jouer à: jouer au football. Instruments take jouer de: jouer du piano. Other activities take faire de: faire du sport, faire de la natation. Faire is irregular: je fais, tu fais, il fait, nous faisons, vous faites, ils font.':
    'بازی‌ها و ورزش‌ها jouer à می‌گیرند: jouer au football. سازها jouer de می‌گیرند: jouer du piano. فعالیت‌های دیگر faire de می‌گیرند: faire du sport، faire de la natation. فعل faire بی‌قاعده است: je fais، tu fais، il fait، nous faisons، vous faites، ils font.',
  'du, de la, des': 'du, de la, des',
  'To say some of something, use the partitive: du (masculine), de la (feminine), de l’ (before a vowel), des (plural). After a negative it becomes de. Compare with le, la, les, which point to a particular thing or to a thing in general.':
    'برای بیان مقداری از چیزی از حرف تعریف جزئی استفاده کنید: du (مذکر)، de la (مؤنث)، de l’ (قبل از واکه)، des (جمع). در جملهٔ منفی به de تبدیل می‌شود. مقایسه کنید با le، la، les که به چیز خاص یا کلی اشاره می‌کنند.',
  'un peu de, beaucoup de': 'un peu de, beaucoup de',
  'After a quantity use de alone, with no article: un peu de fromage, beaucoup de légumes, un kilo de pommes, une bouteille d’eau. De becomes d’ before a vowel. Pas de works the same way: je ne mange pas de viande.':
    'بعد از مقدار فقط de بدون حرف تعریف می‌آید: un peu de fromage، beaucoup de légumes، un kilo de pommes، une bouteille d’eau. de قبل از واکه d’ می‌شود. pas de هم همین‌طور است: je ne mange pas de viande.',
  'prendre, vouloir, boire': 'prendre, vouloir, boire',
  'These verbs are irregular. Prendre: je prends, il prend, nous prenons, ils prennent. Vouloir: je veux, il veut, nous voulons, ils veulent. Boire: je bois, nous buvons, ils boivent. To order politely say je voudrais.':
    'این فعل‌ها بی‌قاعده‌اند. prendre: je prends، il prend، nous prenons، ils prennent. vouloir: je veux، il veut، nous voulons، ils veulent. boire: je bois، nous buvons، ils boivent. برای سفارش مؤدبانه بگویید je voudrais.',
  'Regular -ir verbs': 'فعل‌های باقاعدهٔ -ir',
  'Verbs like choisir and finir take the endings -is, -is, -it, -issons, -issez, -issent. Their stem gets longer in the plural: je choisis, nous choisissons, ils choisissent.':
    'فعل‌هایی مثل choisir و finir پایان‌های -is، -is، -it، -issons، -issez، -issent می‌گیرند. ریشهٔ آن‌ها در جمع بلندتر می‌شود: je choisis، nous choisissons، ils choisissent.',
  'au, aux, du, des': 'au, aux, du, des',
  'The words à and de merge with le and les: à + le = au, à + les = aux, de + le = du, de + les = des. With la and l’ nothing merges: à la gare, à l’école, de la gare, de l’hôtel. So: je vais au musée, mais je vais à la poste.':
    'واژه‌های à و de با le و les ادغام می‌شوند: à + le = au، à + les = aux، de + le = du، de + les = des. با la و l’ ادغامی رخ نمی‌دهد: à la gare، à l’école، de la gare، de l’hôtel. پس: je vais au musée, mais je vais à la poste.',
  'dans, sur, devant, près de …': 'dans, sur, devant, près de …',
  'Some prepositions of place take the noun directly: dans, sur, sous, devant, derrière, entre. Others end in de and merge with the article: près du parc, loin de la gare, à côté de l’école, en face des magasins.':
    'برخی حرف‌های اضافهٔ مکان مستقیماً قبل از اسم می‌آیند: dans، sur، sous، devant، derrière، entre. برخی دیگر به de ختم می‌شوند و با حرف تعریف ادغام می‌شوند: près du parc، loin de la gare، à côté de l’école، en face des magasins.',
  aller: 'فعل aller',
  'Aller is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont. To say where you go use à plus the place: je vais à la gare, nous allons au marché. Ask the way with Pour aller à … ?':
    'aller بی‌قاعده است: je vais، tu vas، il va، nous allons، vous allez، ils vont. برای گفتن مقصد از à + مکان استفاده کنید: je vais à la gare، nous allons au marché. با Pour aller à … ? آدرس بپرسید.',
  'The imperative': 'وجه امری',
  'To give directions, use the verb without a pronoun. The vous form is the same as in the present: tournez, allez, prenez. The tu form of -er verbs loses its -s: tourne, traverse. Aller is va for tu. Add s’il vous plaît to be polite.':
    'برای آدرس دادن، فعل را بدون ضمیر به کار ببرید. شکل vous همان زمان حال است: tournez، allez، prenez. شکل tu فعل‌های -er حرف -s را از دست می‌دهد: tourne، traverse. فعل aller برای tu می‌شود va. برای ادب s’il vous plaît اضافه کنید.',
  'ce, cet, cette, ces': 'ce, cet, cette, ces',
  'Use ce before a masculine noun (ce pull), cet before a masculine noun that starts with a vowel sound (cet hiver), cette before a feminine noun (cette robe) and ces before a plural (ces chaussures). The same word means this and that.':
    'ce قبل از اسم مذکر (ce pull)، cet قبل از اسم مذکر با صدای واکه (cet hiver)، cette قبل از اسم مؤنث (cette robe) و ces قبل از جمع (ces chaussures) می‌آید. همین واژه هم به معنای «این» و هم «آن» است.',
  'The near future: aller + infinitive': 'آیندهٔ نزدیک: aller + مصدر',
  'To say what is going to happen, use aller in the present plus an infinitive: je vais jouer, nous allons voyager, il va pleuvoir. In the negative ne … pas goes around aller: je ne vais pas sortir.':
    'برای بیان آنچه به‌زودی رخ خواهد داد، از aller در حال + مصدر استفاده کنید: je vais jouer، nous allons voyager، il va pleuvoir. در نفی، ne … pas دور aller قرار می‌گیرد: je ne vais pas sortir.',
  'Where does the adjective go?': 'جایگاه صفت کجاست؟',
  'Most adjectives follow the noun: une robe rouge, un pull noir. A few short, common ones go before it: petit, grand, beau, joli, jeune, bon. Colours and nationalities always come after. With both: une petite robe rouge.':
    'بیشتر صفت‌ها بعد از اسم می‌آیند: une robe rouge، un pull noir. چند صفت کوتاه و رایج قبل از اسم می‌آیند: petit، grand، beau، joli، jeune، bon. رنگ‌ها و ملیت‌ها همیشه بعد از اسم می‌آیند. با هر دو: une petite robe rouge.',
  'Reported speech': 'نقل‌قول غیرمستقیم',
  'After a past verb of saying (a dit, a annoncé) tenses shift back: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Time words change too: demain → le lendemain, hier → la veille. After a present verb nothing shifts. A yes/no question uses si.':
    'پس از فعل نقل‌قول در گذشته (a dit، a annoncé)، زمان‌ها عقب می‌روند: présent → imparfait، passé composé → plus-que-parfait، futur → conditionnel. قیدهای زمان هم عوض می‌شوند: demain → le lendemain، hier → la veille. پس از فعل حال چیزی عوض نمی‌شود. پرسش بله/خیر با si می‌آید.',
  'c’est … qui / que': 'c’est … qui / que',
  'To stress one part of a sentence, frame it with c’est … qui (the stressed word is the subject) or c’est … que (an object, a time or a place). To stress a whole clause use ce qui, ce que or ce dont, then c’est.':
    'برای تأکید بر بخشی از جمله، آن را میان c’est … qui (اگر فاعل باشد) یا c’est … que (مفعول، زمان یا مکان) قرار دهید. برای تأکید بر یک جملهٔ کامل از ce qui، ce que یا ce dont و سپس c’est استفاده کنید.',
  'lequel, auquel, duquel': 'lequel, auquel, duquel',
  'After a preposition other than de, a thing is replaced by lequel, laquelle, lesquels or lesquelles, matching the noun. À and de contract with the masculine and plural forms: auquel, auxquels, duquel, desquels. For people, qui is usual: la collègue avec qui je travaille.':
    'بعد از حرف اضافه‌ای غیر از de، اشیا با lequel، laquelle، lesquels یا lesquelles (مطابق با اسم) جایگزین می‌شوند. à و de با شکل‌های مذکر و جمع ادغام می‌شوند: auquel، auxquels، duquel، desquels. برای اشخاص معمولاً qui می‌آید: la collègue avec qui je travaille.',
  'Subjunctive or infinitive?': 'subjonctif یا مصدر؟',
  'Will, necessity, feeling and doubt (vouloir que, il faut que, craindre que, douter que) take the subjunctive. If both verbs have the same subject, use the infinitive instead: je veux partir, not je veux que je parte. Belief and certainty (penser que, savoir que) take the indicative.':
    'خواسته، ضرورت، احساس و تردید (vouloir que، il faut que، craindre que، douter que) با subjonctif می‌آیند. اگر فاعل هر دو فعل یکی باشد از مصدر استفاده کنید: je veux partir (نه je veux que je parte). باور و قطعیت (penser que، savoir que) وجه اخباری می‌گیرند.',
  'The ne explétif': 'ne explétif (ne زائد)',
  'After verbs of fear (craindre que, avoir peur que), avant que, à moins que, de peur que and comparatives, careful French can add a ne that is not a negation: Je crains qu’il ne pleuve means I fear it will rain. Do not translate it as not; a real negation still needs pas.':
    'پس از فعل‌های ترس (craindre que، avoir peur que)، avant que، à moins que، de peur que و مقایسه‌ها، در فرانسوی دقیق می‌توان یک ne افزود که منفی‌ساز نیست: Je crains qu’il ne pleuve یعنی می‌ترسم باران ببارد. آن را منفی ترجمه نکنید؛ نفی واقعی همچنان به pas نیاز دارد.',
  'Passive = être (in the tense of the active verb) + past participle, which agrees with the subject. The agent is introduced by par; de is used for states and feelings (entouré de, aimé de). Les familles ont été aidées par l’association.':
    'مجهول = être (در زمان فعل معلوم) + اسم مفعول که با فاعل مطابقت می‌کند. کنندهٔ کار با par معرفی می‌شود؛ de برای حالت‌ها و احساسات است (entouré de، aimé de). Les familles ont été aidées par l’association.',
  'Se faire + infinitive says that something happens to the subject, usually something unwelcome: Il s’est fait voler son sac. Fait stays invariable and the verb after it is an infinitive. A thing can also be the subject of a pronominal passive: Ce vin se boit frais.':
    'se faire + مصدر نشان می‌دهد اتفاقی (معمولاً ناخوشایند) برای فاعل می‌افتد: Il s’est fait voler son sac. واژهٔ fait تغییرناپذیر است و فعل بعدش مصدر است. یک شیء هم می‌تواند فاعل مجهول ضمیری باشد: Ce vin se boit frais.',
  'Si clauses': 'جمله‌های شرطی با si',
  'Si never takes the conditional. Real possibility: si + présent → futur (Si tu viens, je serai content). Unreal present: si + imparfait → conditionnel (Si j’étais juge, je ferais autrement). Unreal past: si + plus-que-parfait → conditionnel passé (Si j’avais su, je serais venu).':
    'si هرگز شرطی نمی‌گیرد. احتمال واقعی: si + présent → futur (Si tu viens, je serai content). حال غیرواقعی: si + imparfait → conditionnel (Si j’étais juge, je ferais autrement). گذشتهٔ غیرواقعی: si + plus-que-parfait → conditionnel passé (Si j’avais su, je serais venu).',
  'Conditions: à condition que, au cas où': 'شرط‌ها: à condition que, au cas où',
  'À condition que, à moins que, pourvu que and pour peu que take the subjunctive. Au cas où and dans l’hypothèse où take the conditional. Sauf si, même si and si take the indicative. Je signe à condition que vous lisiez le texte.':
    'à condition que، à moins que، pourvu que و pour peu que با subjonctif می‌آیند. au cas où و dans l’hypothèse où با conditionnel می‌آیند. sauf si، même si و si وجه اخباری می‌گیرند. Je signe à condition que vous lisiez le texte.',
  'Subjunctive after superlatives': 'subjonctif پس از صفت عالی',
  'In careful French a relative clause after a superlative (le plus beau…), le seul, l’unique, le premier, le dernier, or after personne, rien, aucun takes the subjunctive: C’est le plus beau film que j’aie vu. A plain certainty (je sais que, il est certain que) keeps the indicative.':
    'در فرانسوی دقیق، جملهٔ موصولی پس از صفت عالی (le plus beau…)، le seul، l’unique، le premier، le dernier یا پس از personne، rien، aucun با subjonctif می‌آید: C’est le plus beau film que j’aie vu. قطعیت ساده (je sais que، il est certain que) اخباری می‌ماند.',
  'Verbs with à / de, y and en': 'فعل‌ها با à / de، y و en',
  'Many verbs need à (s’intéresser à, assister à, participer à, penser à) or de (parler de, rêver de, s’inspirer de, se souvenir de). Other verbs take their object directly (regarder, écouter, critiquer). A thing introduced by à is replaced by y, a thing introduced by de by en.':
    'بسیاری از فعل‌ها به à (s’intéresser à، assister à، participer à، penser à) یا de (parler de، rêver de، s’inspirer de، se souvenir de) نیاز دارند. برخی دیگر مفعول مستقیم می‌گیرند (regarder، écouter، critiquer). چیزی که با à معرفی شود با y و چیزی که با de معرفی شود با en جایگزین می‌شود.',
  'Expressing cause': 'بیان علت',
  'Parce que, puisque (known cause), comme, étant donné que, du fait que and sous prétexte que take the indicative; ce n’est pas que and non que take the subjunctive. Before a noun: grâce à (favourable), à cause de (unwelcome), en raison de (formal). Grâce à ses efforts, il a réussi.':
    'parce que، puisque (علت شناخته‌شده)، comme، étant donné que، du fait que و sous prétexte que وجه اخباری می‌گیرند؛ ce n’est pas que و non que با subjonctif می‌آیند. قبل از اسم: grâce à (مثبت)، à cause de (منفی)، en raison de (رسمی). Grâce à ses efforts, il a réussi.',
  'Consequence and aim': 'نتیجه و هدف',
  'A real result takes the indicative: donc, par conséquent, c’est pourquoi, si bien que, tellement … que, tant de … que. An aim takes the subjunctive: de façon que, de sorte que. Il a tant travaillé qu’il est épuisé. Explique-le de façon que tous comprennent.':
    'نتیجهٔ واقعی وجه اخباری می‌گیرد: donc، par conséquent، c’est pourquoi، si bien que، tellement … que، tant de … que. هدف با subjonctif می‌آید: de façon que، de sorte que. Il a tant travaillé qu’il est épuisé. Explique-le de façon que tous comprennent.',
  'Contrast and concession': 'تقابل و امتیاز',
  'Bien que, quoique, sans que take the subjunctive. Même si, alors que, tandis que take the indicative. Malgré and en dépit de take a noun. Avoir beau takes an infinitive: Il a beau essayer, il échoue. Certes … mais and pourtant also mark a contrast.':
    'bien que، quoique و sans que با subjonctif می‌آیند. même si، alors que و tandis que اخباری می‌گیرند. malgré و en dépit de اسم می‌گیرند. avoir beau با مصدر می‌آید: Il a beau essayer, il échoue. certes … mais و pourtant نیز تقابل را نشان می‌دهند.',
  Comparing: 'مقایسه کردن',
  'Plus / moins / aussi + adjective or adverb + que; plus de / moins de / autant de + noun + que. Bon → meilleur, bien → mieux. Plus … plus (proportion), de plus en plus (progression), d’autant plus … que (all the more as). Plus on dépense, moins on épargne.':
    'plus / moins / aussi + صفت یا قید + que؛ plus de / moins de / autant de + اسم + que. bon → meilleur، bien → mieux. plus … plus (تناسب)، de plus en plus (روند افزایشی)، d’autant plus … que (به‌ویژه از آن رو که). Plus on dépense, moins on épargne.',
  'The passé simple is the tense of written narration (history, novels). Learn to recognise it: -er verbs take -a / -èrent (il arriva, ils arrivèrent); many others take -it / -irent (il prit, ils prirent); irregular: fut, eut, fit, vint, dit, vit. In speech the passé composé replaces it.':
    'passé simple زمان روایت نوشتاری (تاریخ و رمان) است. شناختن آن مهم است: فعل‌های -er پایان‌های -a / -èrent می‌گیرند (il arriva، ils arrivèrent)؛ بسیاری دیگر -it / -irent (il prit، ils prirent)؛ بی‌قاعده‌ها: fut، eut، fit، vint، dit، vit. در گفتار passé composé جای آن را می‌گیرد.',
  'Narrative tenses': 'زمان‌های روایت',
  'In a story the passé simple (or passé composé) gives the events, the imparfait the background and repeated actions, and the plus-que-parfait what had happened before: Il avait plu toute la nuit ; quand le soleil se leva, la ville était silencieuse. Plus-que-parfait = imparfait of avoir / être + participle.':
    'در داستان، passé simple (یا passé composé) رویدادها را، imparfait پس‌زمینه و کارهای تکراری را، و plus-que-parfait آنچه پیش‌تر رخ داده بود را بیان می‌کند: Il avait plu toute la nuit ; quand le soleil se leva, la ville était silencieuse. plus-que-parfait = imparfait از avoir / être + اسم مفعول.',
  'Past participle agreement': 'مطابقت اسم مفعول',
  'With être the participle agrees with the subject (elles sont parties). With avoir it agrees with a direct object placed before the verb (les photos que j’ai prises). Pronominal verbs agree when se is a direct object (elle s’est installée), not an indirect one (ils se sont parlé). Fait + infinitive never agrees.':
    'با être اسم مفعول با فاعل مطابقت می‌کند (elles sont parties). با avoir با مفعول مستقیمی که قبل از فعل بیاید مطابقت می‌کند (les photos que j’ai prises). فعل‌های ضمیری وقتی se مفعول مستقیم باشد مطابقت می‌کنند (elle s’est installée)، نه وقتی غیرمستقیم باشد (ils se sont parlé). fait + مصدر هرگز مطابقت نمی‌کند.',
  'Gérondif and participe présent': 'gérondif و participe présent',
  'Gérondif = en + -ant: it says how or when and is invariable (en marchant). The participe présent (-ant, no en) replaces qui + verb or gives a reason and is invariable (les gens habitant ici). An adjectif verbal agrees and sometimes has its own spelling (une rue passante, des chiffres convaincants).':
    'gérondif = en + -ant: چگونگی یا زمان را می‌گوید و تغییرناپذیر است (en marchant). participe présent (-ant بدون en) جایگزین qui + فعل می‌شود یا دلیل می‌آورد و تغییرناپذیر است (les gens habitant ici). adjectif verbal مطابقت می‌کند و گاهی املای خاص خود را دارد (une rue passante، des chiffres convaincants).',
  'Pour que, afin que, de peur que and de crainte que take the subjunctive. When both verbs share the subject use the infinitive: pour, afin de, de peur de, dans le but de, en vue de. Il milite pour que chacun soit entendu. Elle s’engage afin de défendre les plus faibles.':
    'pour que، afin que، de peur que و de crainte que با subjonctif می‌آیند. وقتی هر دو فعل یک فاعل دارند از مصدر استفاده کنید: pour، afin de، de peur de، dans le but de، en vue de. Il milite pour que chacun soit entendu. Elle s’engage afin de défendre les plus faibles.',
  'The conditionnel passé': 'conditionnel passé (شرطی گذشته)',
  'Conditionnel passé = conditionnel of avoir / être + past participle (j’aurais dû, elle serait venue). It expresses regret or reproach (Tu aurais pu appeler), the result of an unreal past condition (Si j’avais su, je serais venu) and news that is reported but not confirmed (Il aurait démissionné).':
    'conditionnel passé = conditionnel از avoir / être + اسم مفعول (j’aurais dû، elle serait venue). بیانگر حسرت یا سرزنش (Tu aurais pu appeler)، نتیجهٔ شرط غیرواقعی در گذشته (Si j’avais su, je serais venu) و خبر تأییدنشده (Il aurait démissionné) است.',
  'Time connectors': 'ربط‌دهنده‌های زمانی',
  'Avant que, jusqu’à ce que, en attendant que and d’ici à ce que take the subjunctive. Après que, dès que, aussitôt que, pendant que, lorsque, quand, une fois que and au moment où take the indicative. Agissons avant qu’il ne soit trop tard. Dès qu’il arrivera, nous commencerons.':
    'avant que، jusqu’à ce que، en attendant que و d’ici à ce que با subjonctif می‌آیند. après que، dès que، aussitôt que، pendant que، lorsque، quand، une fois que و au moment où اخباری می‌گیرند. Agissons avant qu’il ne soit trop tard. Dès qu’il arrivera, nous commencerons.',
  'Futur antérieur = future of avoir / être + past participle (j’aurai fini, nous serons arrivés). It expresses an action that will be completed before another future moment: Quand j’aurai fini, je t’appellerai. D’ici 2030, nous aurons réduit nos émissions. It also expresses a probable past fact: Il aura oublié.':
    'futur antérieur = آیندهٔ avoir / être + اسم مفعول (j’aurai fini، nous serons arrivés). کاری را نشان می‌دهد که پیش از لحظه‌ای دیگر در آینده کامل خواهد شد: Quand j’aurai fini, je t’appellerai. D’ici 2030, nous aurons réduit nos émissions. همچنین بیانگر حدس دربارهٔ گذشته است: Il aura oublié.',
  'Order: d’abord, ensuite, enfin, en conclusion. Addition: de plus, en outre, par ailleurs. Contrast: en revanche, toutefois, cependant, néanmoins, pourtant. Consequence: donc, ainsi, par conséquent, c’est pourquoi. Concession: certes … mais. Quant à introduces a new subject.':
    'ترتیب: d’abord، ensuite، enfin، en conclusion. افزودن: de plus، en outre، par ailleurs. تقابل: en revanche، toutefois، cependant، néanmoins، pourtant. نتیجه: donc، ainsi، par conséquent، c’est pourquoi. امتیاز: certes … mais. عبارت quant à موضوع تازه‌ای را معرفی می‌کند.',
  'Register: familiar to formal': 'سطح زبان: از محاوره‌ای تا رسمی',
  'The same idea has familiar, standard and formal forms: un bouquin / un livre / un ouvrage; du fric / de l’argent / des fonds; bosser / travailler. In writing keep ne, use vous, inversion and formulas: Auriez-vous l’amabilité de…, Je vous prie de bien vouloir…, Veuillez agréer mes salutations distinguées.':
    'یک معنا شکل‌های محاوره‌ای، معیار و رسمی دارد: un bouquin / un livre / un ouvrage؛ du fric / de l’argent / des fonds؛ bosser / travailler. در نوشتار ne را نگه دارید و از vous، وارونگی و عبارات رسمی استفاده کنید: Auriez-vous l’amabilité de…، Je vous prie de bien vouloir…، Veuillez agréer mes salutations distinguées.',
  'Prefixes and suffixes': 'پیشوندها و پسوندها',
  'A prefix changes the meaning: in-, im-, ir-, il- = not (inlassable), dé-, dés-, mé- = undo or wrongly (déconseiller, méconnaissable), sur- = too much and sous- = too little (surestimer, sous-estimer). Suffixes change the word class: -able / -ible = can be (lisible), -ité and -ation make nouns.':
    'پیشوند معنا را تغییر می‌دهد: in-، im-، ir-، il- به معنای «نه» (inlassable)، dé-، dés-، mé- برای برعکس یا نادرست کردن (déconseiller، méconnaissable)، sur- یعنی بیش از حد و sous- یعنی کمتر از حد (surestimer، sous-estimer). پسوندها نقش دستوری را عوض می‌کنند: -able / -ible یعنی «قابلِ» (lisible)، و -ité و -ation اسم می‌سازند.',
  'Homophones and paronyms': 'هم‌آواها و شبه‌هم‌آواها',
  'Homophones sound the same and are spelt differently (mer, mère, maire). Paronyms look or sound almost alike but mean different things (effraction / infraction, éminent / imminent, conjecture / conjoncture). Puns play on both, so check the meaning, not just the sound.':
    'هم‌آواها تلفظ یکسان ولی املای متفاوت دارند (mer، mère، maire). شبه‌هم‌آواها شکل یا تلفظ نزدیک اما معنای متفاوت دارند (effraction / infraction، éminent / imminent، conjecture / conjoncture). بازی با کلمات از هر دو استفاده می‌کند، پس به معنا دقت کنید نه فقط تلفظ.',
  'Passé simple and passé antérieur': 'passé simple و passé antérieur',
  'The passé simple tells finished events in writing. Verbs in -er take -ai, -as, -a, -âmes, -âtes, -èrent; most others -is, -it, -îmes, -îtes, -irent or -us, -ut. Être (fus), avoir (eus), venir (vins) are irregular. The passé antérieur is eut / fut + participle (il eut fini).':
    'passé simple رویدادهای تمام‌شده را در نوشتار بیان می‌کند. فعل‌های -er پایان‌های -ai، -as، -a، -âmes، -âtes، -èrent می‌گیرند؛ بیشتر بقیه -is، -it، -îmes، -îtes، -irent یا -us، -ut. فعل‌های être (fus)، avoir (eus) و venir (vins) بی‌قاعده‌اند. passé antérieur از eut / fut + اسم مفعول ساخته می‌شود (il eut fini).',
  'Tenses of a story': 'زمان‌های داستان',
  'In a story the passé simple moves events forward, the imparfait gives the background and habits, and the plus-que-parfait or passé antérieur what came earlier. The présent historique makes past events vivid but alternates with past tenses. In conversation use the passé composé instead of the passé simple.':
    'در داستان، passé simple رویدادها را پیش می‌برد، imparfait پس‌زمینه و عادت‌ها را می‌دهد، و plus-que-parfait یا passé antérieur آنچه پیش‌تر رخ داده بود را. présent historique رویدادهای گذشته را زنده می‌کند اما با زمان‌های گذشته جابه‌جا می‌شود. در گفتگو به‌جای passé simple از passé composé استفاده کنید.',
  'Cause: parce que (new reason), puisque (known reason), étant donné que, vu que; before a noun en raison de, faute de, grâce à. Consequence: si bien que, au point que, tellement … que + indicative; de sorte que + indicative for a result, + subjunctive for a purpose.':
    'علت: parce que (دلیل جدید)، puisque (دلیل شناخته‌شده)، étant donné que، vu que؛ قبل از اسم en raison de، faute de، grâce à. نتیجه: si bien que، au point que، tellement … que + اخباری؛ de sorte que + اخباری برای نتیجه و + subjonctif برای هدف.',
  'Concession and hypothesis': 'امتیاز و فرضیه',
  'Concession: bien que, quoique + subjunctive; quand bien même + conditional; en dépit de + noun. Opposition: alors que, tandis que + indicative. Condition: si + present → future, si + imparfait → conditional; au cas où + conditional; à condition que, pourvu que, à moins que + subjunctive.':
    'امتیاز: bien que، quoique + subjonctif؛ quand bien même + conditionnel؛ en dépit de + اسم. تقابل: alors que، tandis que + اخباری. شرط: si + حال → آینده، si + imparfait → شرطی؛ au cas où + شرطی؛ à condition que، pourvu que، à moins que + subjonctif.',
  'Structuring an argument': 'ساختاربندی استدلال',
  'State the thesis, then support it with arguments and examples, and answer the other side. Connectors mark each step: tout d’abord, ensuite, en second lieu (list); cependant, toutefois, en revanche (opposition); donc, en définitive, en conclusion (end). Certes … toutefois grants a point before objecting.':
    'مدعا را بیان کنید، سپس آن را با دلیل و مثال پشتیبانی کنید و به دیدگاه مقابل پاسخ دهید. ربط‌دهنده‌ها هر گام را نشان می‌دهند: tout d’abord، ensuite، en second lieu (فهرست)؛ cependant، toutefois، en revanche (تقابل)؛ donc، en définitive، en conclusion (پایان). ساختار certes … toutefois نکته‌ای را می‌پذیرد و سپس مخالفت می‌کند.',
  'Acronyms and institution names': 'سرواژه‌ها و نام نهادها',
  'A sigle is read letter by letter (SNCF), an acronyme as a word (OTAN). It takes the gender of the core noun of the full name (la SNCF, le CIO, la BCE) and no plural s (des ONG, des BD). Write capitals without full stops: UE, BCE.':
    'sigle حرف‌به‌حرف خوانده می‌شود (SNCF) و acronyme مثل یک واژه (OTAN). جنسیت آن تابع اسم اصلی نام کامل است (la SNCF، le CIO، la BCE) و در جمع s نمی‌گیرد (des ONG، des BD). با حروف بزرگ و بدون نقطه نوشته می‌شود: UE، BCE.',
  Emphasis: 'تأکید در جمله',
  'Stress one element with c’est … qui (subject) or c’est … que (object, adverbial), with ce qui / ce que / ce dont … c’est, or by dislocation: Ce livre, je l’ai lu. / Je l’ai lu, ce livre. The detached noun is taken up by a pronoun. Before a plural noun, careful writing uses ce sont.':
    'با c’est … qui (فاعل) یا c’est … que (مفعول، قید)، با ce qui / ce que / ce dont … c’est، یا با جابه‌جایی (dislocation) بر یک عنصر تأکید کنید: Ce livre, je l’ai lu. / Je l’ai lu, ce livre. اسم جداشده با یک ضمیر تکرار می‌شود. در نوشتار دقیق قبل از اسم جمع ce sont می‌آید.',
  Nominalisation: 'اسم‌سازی (nominalisation)',
  'Written French packs verbs into nouns: Les prix ont flambé → la flambée des prix. The noun often has a suffix (-ation, -ment, -ion, -ée) or is the stem itself (le report, le recul). The result is shorter and denser; not every infinitive becomes a noun.':
    'فرانسوی نوشتاری فعل‌ها را در قالب اسم فشرده می‌کند: Les prix ont flambé → la flambée des prix. اسم اغلب پسوند دارد (-ation، -ment، -ion، -ée) یا همان ریشه است (le report، le recul). نتیجه کوتاه‌تر و فشرده‌تر است؛ البته هر مصدری به اسم تبدیل نمی‌شود.',
  'The subjunctive': 'وجه subjonctif',
  'The subjunctive follows will, necessity, doubt, emotion and possibility: il faut que, exiger que, douter que, regretter que, il se peut que. Facts and certainty take the indicative: je pense que, il est certain que. Irregular: être → sois, avoir → aie, aller → aille, faire → fasse, savoir → sache.':
    'subjonctif پس از خواسته، ضرورت، تردید، احساس و احتمال می‌آید: il faut que، exiger que، douter que، regretter que، il se peut que. واقعیت و قطعیت وجه اخباری می‌گیرند: je pense que، il est certain que. بی‌قاعده‌ها: être → sois، avoir → aie، aller → aille، faire → fasse، savoir → sache.',
  'Reported speech in the past': 'نقل‌قول غیرمستقیم در گذشته',
  'After a past verb of saying, tenses move back: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Time words change: hier → la veille, demain → le lendemain. A yes/no question uses si. A general truth keeps its tense.':
    'پس از فعل نقل‌قول در گذشته، زمان‌ها عقب می‌روند: présent → imparfait، passé composé → plus-que-parfait، futur → conditionnel. قیدهای زمان عوض می‌شوند: hier → la veille، demain → le lendemain. پرسش بله/خیر با si می‌آید. حقیقت کلی زمان خود را حفظ می‌کند.',
  'Passé composé with être': 'passé composé با être',
  'Aller, venir, arriver, partir, entrer, sortir, rester, tomber, naître, mourir and all pronominal verbs form the passé composé with être, not avoir. The participle then agrees with the subject: elle est partie, ils sont partis, nous nous sommes mariés.':
    'فعل‌های aller، venir، arriver، partir، entrer، sortir، rester، tomber، naître، mourir و همهٔ فعل‌های ضمیری passé composé را با être می‌سازند نه avoir. در این حالت اسم مفعول با فاعل مطابقت می‌کند: elle est partie، ils sont partis، nous nous sommes mariés.',
  'Irregular past participles': 'اسم مفعول‌های بی‌قاعده',
  'Regular verbs make the participle from the infinitive: -er → -é (parlé), -ir → -i (fini), -re → -u (vendu). Many common verbs are irregular and must be learned: avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, écrire → écrit, vivre → vécu.':
    'فعل‌های باقاعده اسم مفعول را از مصدر می‌سازند: -er → -é (parlé)، -ir → -i (fini)، -re → -u (vendu). بسیاری از فعل‌های پرکاربرد بی‌قاعده‌اند و باید حفظ شوند: avoir → eu، être → été، faire → fait، prendre → pris، voir → vu، écrire → écrit، vivre → vécu.',
  'ne … rien, personne, plus, pas encore': 'ne … rien, personne, plus, pas encore',
  'Ne goes before the verb. In the passé composé rien, jamais, plus and pas encore stand between the auxiliary and the participle (je n’ai rien dit); personne comes after the participle (je n’ai vu personne). As a subject, rien and personne come first: personne n’est venu.':
    'ne قبل از فعل می‌آید. در passé composé واژه‌های rien، jamais، plus و pas encore میان فعل کمکی و اسم مفعول قرار می‌گیرند (je n’ai rien dit)؛ اما personne بعد از اسم مفعول می‌آید (je n’ai vu personne). در نقش فاعل، rien و personne اول می‌آیند: personne n’est venu.',
  'pendant, depuis, en': 'pendant, depuis, en',
  'Pendant gives how long something lasted and is over (j’ai travaillé pendant trois ans). Depuis says that something started in the past and still goes on, with the present tense (j’habite ici depuis 2020). En + year or month gives the moment (en 1998, en mai). Il y a + duration means ago.':
    'pendant مدت کاری را می‌گوید که تمام شده است (j’ai travaillé pendant trois ans). depuis برای کاری است که در گذشته شروع شده و هنوز ادامه دارد و با حال می‌آید (j’habite ici depuis 2020). en + سال یا ماه زمان را نشان می‌دهد (en 1998، en mai). il y a + مدت یعنی «پیش».',
  'Suggesting, accepting, refusing': 'پیشنهاد، پذیرش و رد کردن',
  'To suggest an outing say Ça te dit de + infinitive? or Tu as envie de + infinitive? (with vous: Ça vous dit …?). Accept with Bonne idée, Avec plaisir or Pourquoi pas. Refuse politely with Désolé, je ne peux pas, Je suis pris(e) or Dommage.':
    'برای پیشنهاد بیرون رفتن بگویید Ça te dit de + مصدر؟ یا Tu as envie de + مصدر؟ (با vous: Ça vous dit …؟). با Bonne idée، Avec plaisir یا Pourquoi pas بپذیرید و با Désolé, je ne peux pas، Je suis pris(e) یا Dommage مؤدبانه رد کنید.',
  'pouvoir, devoir, vouloir': 'pouvoir, devoir, vouloir',
  'Pouvoir (can), devoir (must) and vouloir (want) are irregular and are followed by an infinitive: je peux venir, nous devons partir, ils veulent sortir. In the negative ne … pas goes around the first verb: je ne peux pas venir.':
    'pouvoir (توانستن)، devoir (باید) و vouloir (خواستن) بی‌قاعده‌اند و بعدشان مصدر می‌آید: je peux venir، nous devons partir، ils veulent sortir. در نفی، ne … pas دور فعل اول قرار می‌گیرد: je ne peux pas venir.',
  'The pronoun y': 'ضمیر y',
  'Y replaces à (or dans, chez, sur) + a place, or à + a thing, and means “there”: Tu vas au stade ? – Oui, j’y vais. It goes right before the verb (before the auxiliary in the passé composé: je n’y suis jamais allé) and after the imperative with a hyphen: allons-y, vas-y.':
    'y جایگزین à (یا dans، chez، sur) + مکان یا à + چیز است و معنای «آنجا» می‌دهد: Tu vas au stade ? – Oui, j’y vais. درست قبل از فعل (و در passé composé قبل از فعل کمکی: je n’y suis jamais allé) و بعد از امری با خط تیره می‌آید: allons-y، vas-y.',
  'The imparfait: forms': 'ساختار imparfait',
  'Take the nous form of the present, drop -ons and add -ais, -ais, -ait, -ions, -iez, -aient: nous habitons → j’habitais, nous finissons → je finissais. Only être is irregular (j’étais). Verbs in -ger and -cer keep their sound: nous mangions, je commençais.':
    'شکل nous زمان حال را بگیرید، -ons را حذف کنید و -ais، -ais، -ait، -ions، -iez، -aient اضافه کنید: nous habitons → j’habitais، nous finissons → je finissais. فقط être بی‌قاعده است (j’étais). فعل‌های -ger و -cer صدای خود را حفظ می‌کنند: nous mangions، je commençais.',
  'Imparfait: habits and descriptions': 'imparfait: عادت‌ها و توصیف‌ها',
  'Use the imparfait for habits in the past (chaque été, autrefois, quand j’étais petit), for descriptions and for the weather. It does not say when something started or ended.':
    'از imparfait برای عادت‌های گذشته (chaque été، autrefois، quand j’étais petit)، توصیف‌ها و آب‌وهوا استفاده کنید. این زمان شروع یا پایان کار را مشخص نمی‌کند.',
  'En replaces du, de la, des or de + noun, and a noun after a number or quantity. It goes before the verb and the number stays at the end: Tu as des frères ? J’en ai deux. Negative: Je n’en ai pas.':
    'en جایگزین du، de la، des یا de + اسم و همچنین اسمِ پس از عدد یا مقدار است. قبل از فعل می‌آید و عدد در انتها می‌ماند: Tu as des frères ? J’en ai deux. شکل منفی: Je n’en ai pas.',
  'qui, que, où': 'qui, que, où',
  'Qui is the subject of the next verb, que (qu’) is its object, où gives a place or a time. They join two sentences into one.':
    'qui فاعل فعل بعدی است، que (qu’) مفعول آن است، و où مکان یا زمان را نشان می‌دهد. این ضمیرها دو جمله را به هم وصل می‌کنند.',
  'plus, moins … que': 'plus, moins … que',
  'Compare with plus (more) or moins (less) + adjective + que. Before a noun use plus de / moins de. Bon becomes meilleur and bien becomes mieux in comparisons.':
    'با plus (بیشتر) یا moins (کمتر) + صفت + que مقایسه کنید. قبل از اسم از plus de / moins de استفاده کنید. در مقایسه، bon به meilleur و bien به mieux تبدیل می‌شود.',
  'si + présent': 'si + présent',
  'Si + present gives a condition or advice. The result is in the present or the imperative. Si becomes s’ before il and ils: s’il pleut.':
    'si + présent شرط یا توصیه را بیان می‌کند. نتیجه در حال یا وجه امری می‌آید. si قبل از il و ils به s’ تبدیل می‌شود: s’il pleut.',
  'aussi … que, autant de': 'aussi … que, autant de',
  'Equality: aussi + adjective + que (aussi grand que), autant de + noun + que (autant d’amis que). Le même / la même / les mêmes means “the same”.':
    'برابری: aussi + صفت + que (aussi grand que)، autant de + اسم + que (autant d’amis que). عبارت le même / la même / les mêmes به معنای «همان» است.',
  'chaque, tout, tous': 'chaque, tout, tous',
  'Chaque (each, every) never changes and stands before a singular noun. Tout agrees: tout le monde, toute la famille, tous les jours, toutes les filles.':
    'chaque (هر) هرگز تغییر نمی‌کند و قبل از اسم مفرد می‌آید. tout مطابقت می‌کند: tout le monde، toute la famille، tous les jours، toutes les filles.',
  'le mien, la tienne': 'le mien, la tienne',
  'A possessive pronoun replaces possessive + noun and agrees with the thing owned: le mien, la mienne, les miens, les miennes; le tien, le sien, le nôtre, le vôtre, le leur.':
    'ضمیر ملکی جایگزین صفت ملکی + اسم می‌شود و با چیزِ مالکیت‌شده مطابقت می‌کند: le mien، la mienne، les miens، les miennes؛ le tien، le sien، le nôtre، le vôtre، le leur.',
  'The futur simple': 'زمان futur simple',
  'For most verbs add -ai, -as, -a, -ons, -ez, -ont to the infinitive (dropping the final -e of -re verbs): je parlerai, nous finirons, ils prendront. Use it for predictions and plans.':
    'برای بیشتر فعل‌ها پایان‌های -ai، -as، -a، -ons، -ez، -ont را به مصدر اضافه کنید (و -e پایانی فعل‌های -re را بردارید): je parlerai، nous finirons، ils prendront. برای پیش‌بینی‌ها و برنامه‌ها به کار می‌رود.',
  'Irregular future stems': 'ریشه‌های بی‌قاعدهٔ آینده',
  'Some verbs have an irregular stem but the usual endings: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-, vouloir → voudr-, voir → verr-.':
    'برخی فعل‌ها ریشهٔ بی‌قاعده اما پایان‌های عادی دارند: être → ser-، avoir → aur-، aller → ir-، faire → fer-، venir → viendr-، pouvoir → pourr-، vouloir → voudr-، voir → verr-.',
  'si + présent + futur': 'si + présent + futur',
  'For a real possibility use si + present in the if-part and the futur simple in the result: Si tu travailles, tu réussiras. Si becomes s’ before il and ils.':
    'برای احتمال واقعی در بخش شرط از si + حال و در نتیجه از futur simple استفاده کنید: Si tu travailles, tu réussiras. si قبل از il و ils به s’ تبدیل می‌شود.',
  'il faut, devoir, interdit': 'il faut, devoir, interdit',
  'Il faut + infinitive says what is necessary; il ne faut pas forbids it. Devoir needs a person (tu dois). Il est interdit de + infinitive appears on signs.':
    'il faut + مصدر ضرورت را بیان می‌کند و il ne faut pas منع را. devoir به فاعل شخصی نیاز دارد (tu dois). ساختار il est interdit de + مصدر روی تابلوها دیده می‌شود.',
  'ne … que': 'ne … que',
  'Ne … que means “only”. Ne stands before the verb and que before the word it limits. It is not a negation, so the article stays: je ne mange que du pain.':
    'ne … que به معنای «فقط» است. ne قبل از فعل و que قبل از واژه‌ای که محدود می‌کند می‌آید. این ساختار نفی نیست، پس حرف تعریف باقی می‌ماند: je ne mange que du pain.',
  'Quantities and measures': 'مقدارها و اندازه‌ها',
  'After a quantity or a measure use de (d’) without an article: 200 grammes de sucre, un verre d’eau, assez de sel, trop de beurre. Quelques and plusieurs go straight before the noun.':
    'بعد از مقدار یا اندازه از de (یا d’) بدون حرف تعریف استفاده کنید: 200 grammes de sucre، un verre d’eau، assez de sel، trop de beurre. quelques و plusieurs مستقیماً قبل از اسم می‌آیند.',
  'The imparfait sets the scene (what was going on, habits); the passé composé tells the events that moved the story on. They often meet in one sentence.':
    'imparfait صحنه را می‌چیند (آنچه در جریان بود و عادت‌ها)؛ passé composé رویدادهایی را می‌گوید که داستان را پیش بردند. این دو اغلب در یک جمله کنار هم می‌آیند.',
  'parce que, à cause de, grâce à': 'parce que, à cause de, grâce à',
  'Parce que + clause gives a cause. À cause de + noun gives a negative cause, grâce à + noun a positive one. Comme at the start of a sentence also means “because”.':
    'parce que + جمله علت را بیان می‌کند. à cause de + اسم علت منفی و grâce à + اسم علت مثبت را نشان می‌دهد. comme در آغاز جمله نیز به معنای «چون» است.',
  'donc, alors, du coup': 'donc, alors, du coup',
  'Donc and alors state the result of what was just said. C’est pourquoi also introduces a result; du coup is the spoken form.':
    'donc و alors نتیجهٔ گفتهٔ قبلی را بیان می‌کنند. c’est pourquoi هم نتیجه می‌آورد و du coup شکل گفتاری آن است.',
  'Object pronouns: le, la, les, lui, leur': 'ضمیرهای مفعولی: le, la, les, lui, leur',
  'Le, la, l’ and les replace a direct object (a person or thing with no preposition). Lui (one person) and leur (several) replace à + a person. Me, te, nous and vous work for both. The pronoun stands before the verb, or before the infinitive: je le vois, je vais lui téléphoner.':
    'le، la، l’ و les جایگزین مفعول مستقیم (شخص یا چیز بدون حرف اضافه) هستند. lui (یک نفر) و leur (چند نفر) جایگزین à + شخص‌اند. me، te، nous و vous برای هر دو به کار می‌روند. ضمیر قبل از فعل یا مصدر می‌آید: je le vois، je vais lui téléphoner.',
  'The superlative: le plus, le meilleur': 'صفت عالی: le plus, le meilleur',
  'For adjectives use le / la / les + plus (more) or moins (less) + adjective; the article agrees with the noun. Bon becomes le meilleur, bien becomes le mieux. For adverbs the article is always le: le plus vite.':
    'برای صفت از le / la / les + plus (بیشتر) یا moins (کمتر) + صفت استفاده کنید؛ حرف تعریف با اسم مطابقت دارد. bon به le meilleur و bien به le mieux تبدیل می‌شود. برای قید، حرف تعریف همیشه le است: le plus vite.',
  'Qui, que, quoi, lequel': 'Qui, que, quoi, lequel',
  'Qui asks about a person. For things use qu’est-ce qui (subject) and qu’est-ce que or que (object); after a preposition or at the end of the question use quoi. Lequel, laquelle, lesquels and lesquelles ask “which one(s)?” and agree with the noun.':
    'qui دربارهٔ شخص می‌پرسد. برای اشیا از qu’est-ce qui (فاعل) و qu’est-ce que یا que (مفعول) استفاده کنید؛ پس از حرف اضافه یا در انتهای پرسش از quoi. واژه‌های lequel، laquelle، lesquels و lesquelles یعنی «کدام‌یک؟» و با اسم مطابقت می‌کنند.',
  'Connectors: cause, consequence, addition': 'ربط‌دهنده‌ها: علت، نتیجه، افزودن',
  'Choose the connector for the register and the grammar around it. Cause: car (written), parce que (answers pourquoi), puisque / comme (known reason), then grâce à / à cause de / en raison de + noun. Result: donc, par conséquent, c’est pourquoi. Addition: de plus, en outre, par ailleurs.':
    'ربط‌دهنده را بر اساس سطح زبان و دستور اطرافش انتخاب کنید. علت: car (نوشتاری)، parce que (پاسخ به pourquoi)، puisque / comme (دلیل شناخته‌شده)، و grâce à / à cause de / en raison de + اسم. نتیجه: donc، par conséquent، c’est pourquoi. افزودن: de plus، en outre، par ailleurs.',
  'Hypotheses with si': 'فرضیه‌ها با si',
  'Si never takes the future or the conditional. Real: si + présent → présent / futur / impératif. Imagined: si + imparfait → conditionnel présent. Too late: si + plus-que-parfait → conditionnel passé. After au cas où, the conditional.':
    'si هرگز آینده یا شرطی نمی‌گیرد. واقعی: si + présent → présent / futur / impératif. فرضی: si + imparfait → conditionnel présent. گذشتهٔ ازدست‌رفته: si + plus-que-parfait → conditionnel passé. پس از au cas où وجه شرطی می‌آید.',
  'Learn word families. Opposite: in- (injuste), im- before b/m/p, il- before l, ir- before r, dé(s)-, mé-; anti- means against. Nouns: -ité, -tion, -isme (masculine), -ment (masculine), -ance. Adjectives and verbs: -able, -if, -iser.':
    'خانواده‌های واژگانی را یاد بگیرید. متضاد: in- (injuste)، im- قبل از b/m/p، il- قبل از l، ir- قبل از r، و dé(s)-، mé-؛ anti- یعنی «ضد». اسم‌ها: -ité، -tion، -isme (مذکر)، -ment (مذکر)، -ance. صفت‌ها و فعل‌ها: -able، -if، -iser.',
  'Concession: although, even if, despite': 'امتیاز: با اینکه، حتی اگر، با وجود',
  'Bien que / quoique + subjonctif; même si / alors que + indicatif (never future or conditional after si); malgré / en dépit de + noun. Pourtant, cependant, néanmoins and toutefois are adverbs that mark the contrast between two sentences.':
    'bien que / quoique + subjonctif؛ même si / alors que + indicatif (هرگز آینده یا شرطی بعد از si نه)؛ malgré / en dépit de + اسم. pourtant، cependant، néanmoins و toutefois قیدهایی هستند که تقابل میان دو جمله را نشان می‌دهند.',
  'The pronouns y and en': 'ضمیرهای y و en',
  'En replaces de + noun or a quantity (j’en ai besoin, j’en prends deux); y replaces à / chez / dans + place or thing (j’y vais). Order before the verb: me, te, nous, vous → le, la, les → lui, leur → y → en. After a positive imperative: donnez-le-moi, parlez-en.':
    'en جایگزین de + اسم یا مقدار (j’en ai besoin، j’en prends deux) و y جایگزین à / chez / dans + مکان یا چیز است (j’y vais). ترتیب قبل از فعل: me, te, nous, vous → le, la, les → lui, leur → y → en. بعد از امری مثبت: donnez-le-moi، parlez-en.',
  'Subjunctive: wish, need, feeling, doubt': 'subjonctif: خواسته، نیاز، احساس، تردید',
  'Use the subjonctif after que when the subject changes: il faut que, je veux que, il vaut mieux que (will, need); je regrette que, je suis content que (feeling); je doute que, je ne pense pas que (doubt). Same subject → infinitive (je veux partir). Certainty keeps the indicative: je sais que.':
    'وقتی فاعل عوض می‌شود، بعد از que از subjonctif استفاده کنید: il faut que، je veux que، il vaut mieux que (خواسته، نیاز)؛ je regrette que، je suis content que (احساس)؛ je doute que، je ne pense pas que (تردید). فاعل یکسان → مصدر (je veux partir). قطعیت اخباری می‌ماند: je sais que.',
  'Avoiding repetition: celui, ce qui, dont': 'پرهیز از تکرار: celui, ce qui, dont',
  'Celui / celle / ceux / celles replace a noun and need de, qui, que, où or -ci / -là (celui de mon frère). Ce qui (subject), ce que (object), ce dont (de), ce à quoi (à) sum up an idea. After a preposition: lequel, auquel, duquel; dont replaces de + noun.':
    'celui / celle / ceux / celles جایگزین اسم می‌شوند و به de، qui، que، où یا -ci / -là نیاز دارند (celui de mon frère). ce qui (فاعل)، ce que (مفعول)، ce dont (de) و ce à quoi (à) یک ایده را خلاصه می‌کنند. بعد از حرف اضافه: lequel، auquel، duquel؛ dont جایگزین de + اسم است.',
  'Highlighting with c’est … qui / que': 'برجسته‌سازی با c’est … qui / que',
  'To put a word in the spotlight: c’est … qui (subject), c’est … que (object, place, time), ce sont … qui (plural). To highlight a whole clause: ce qui / ce que / ce dont … c’est. Dislocation repeats the noun with a pronoun: Cette pièce, je l’ai adorée.':
    'برای برجسته کردن یک واژه: c’est … qui (فاعل)، c’est … que (مفعول، مکان، زمان)، ce sont … qui (جمع). برای برجسته کردن یک جملهٔ کامل: ce qui / ce que / ce dont … c’est. در dislocation اسم با یک ضمیر تکرار می‌شود: Cette pièce, je l’ai adorée.',
  'Tell a story with three layers: imparfait for the scene and habits (il pleuvait), passé composé in speech or passé simple in literature for the events (il ouvrit la porte), plus-que-parfait for what had already happened (elle avait oublié son manteau).':
    'داستان را با سه لایه بگویید: imparfait برای صحنه و عادت‌ها (il pleuvait)، passé composé در گفتار یا passé simple در ادبیات برای رویدادها (il ouvrit la porte)، و plus-que-parfait برای آنچه پیش‌تر رخ داده بود (elle avait oublié son manteau).',
  'Registers: familier, courant, soutenu': 'سطح‌های زبان: familier, courant, soutenu',
  'Match the register to the situation. Familier: bosser, le boulot, je sais pas. Courant: travailler, le travail, je ne sais pas. Soutenu: œuvrer, le labeur, pourriez-vous… ? In a formal email use vous, Madame, Monsieur, je vous prie de, veuillez, cordialement.':
    'سطح زبان را با موقعیت هماهنگ کنید. familier: bosser، le boulot، je sais pas. courant: travailler، le travail، je ne sais pas. soutenu: œuvrer، le labeur، pourriez-vous… ? در ایمیل رسمی از vous، Madame, Monsieur، je vous prie de، veuillez و cordialement استفاده کنید.',
  'Certainty, doubt and reported news': 'قطعیت، تردید و خبرهای نقلی',
  'Certainty takes the indicative (il est certain que, sans aucun doute, manifestement). Possibility and doubt take the subjunctive (il se peut que, il est peu probable que); peut-être que takes the indicative. For news you cannot confirm, use the conditional with selon, d’après, à en croire.':
    'قطعیت اخباری می‌گیرد (il est certain que، sans aucun doute، manifestement). احتمال و تردید subjonctif می‌گیرند (il se peut que، il est peu probable que)؛ peut-être que اخباری است. برای خبر تأییدنشده از شرطی همراه با selon، d’après یا à en croire استفاده کنید.',
  'The imparfait sets the scene: how things were, what used to happen, what was going on. The passé composé tells what happened: a single event, a change, something finished. A background action in the imparfait is often interrupted by an event in the passé composé.':
    'imparfait صحنه را می‌سازد: اوضاع چطور بود، چه عادتی وجود داشت، چه کاری در جریان بود. passé composé می‌گوید چه اتفاقی افتاد: یک رویداد، تغییر یا کار تمام‌شده. اغلب کاری در پس‌زمینه (imparfait) با رویدادی در passé composé قطع می‌شود.',
  'The plus-que-parfait': 'زمان plus-que-parfait',
  'Use it for something that had already happened before another past event. Build it with avoir or être in the imparfait plus the past participle. The same verbs as in the passé composé take être (partir, arriver, naître, se lever …), and the participle then agrees with the subject.':
    'برای کاری به کار می‌رود که پیش از رویدادی دیگر در گذشته رخ داده بود. با avoir یا être در imparfait + اسم مفعول ساخته می‌شود. همان فعل‌های passé composé (partir، arriver، naître، se lever …) با être می‌آیند و اسم مفعول با فاعل مطابقت می‌کند.',
  'Agreement of the past participle': 'مطابقت اسم مفعول',
  'With être the participle agrees with the subject (elle est née). With avoir it agrees with a direct object placed before the verb (les photos que j’ai trouvées), never after it. In pronominal verbs it agrees when se is the direct object (elles se sont rencontrées), not when it is indirect (elles se sont parlé).':
    'با être اسم مفعول با فاعل مطابقت می‌کند (elle est née). با avoir فقط با مفعول مستقیمی که قبل از فعل بیاید مطابقت می‌کند (les photos que j’ai trouvées) و نه بعد از آن. در فعل‌های ضمیری وقتی se مفعول مستقیم است مطابقت می‌کند (elles se sont rencontrées)، نه وقتی غیرمستقیم است (elles se sont parlé).',
  'Conjunctions of time and their mood': 'حرف‌های ربط زمانی و وجه فعل آن‌ها',
  'Quand, lorsque, dès que, après que, pendant que and depuis que take the indicative. Avant que, jusqu’à ce que and en attendant que take the subjunctive. When both clauses have the same subject, use avant de, jusqu’à and après + infinitive instead.':
    'quand، lorsque، dès que، après que، pendant que و depuis que اخباری می‌گیرند. avant que، jusqu’à ce que و en attendant que با subjonctif می‌آیند. وقتی فاعل هر دو جمله یکی است از avant de، jusqu’à و après + مصدر استفاده کنید.',
  'The conditional for advice and politeness': 'شرطی برای توصیه و ادب',
  'Future stem plus imparfait endings: devrais, pourrais, ferais, irais. It softens advice and requests (vous devriez, pourriez-vous), states a wish (je voudrais), reports unconfirmed news (il serait malade) and answers si + imparfait (si j’étais toi, je me reposerais).':
    'ریشهٔ آینده + پایان‌های imparfait: devrais، pourrais، ferais، irais. توصیه و درخواست را ملایم می‌کند (vous devriez، pourriez-vous)، خواسته را بیان می‌کند (je voudrais)، خبر تأییدنشده را نقل می‌کند (il serait malade) و پاسخ si + imparfait است (si j’étais toi, je me reposerais).',
  'From gentle to firm: the conditional (vous devriez), conseiller de + infinitive, il est conseillé de + infinitive, the imperative (reposez-vous !), and il faut que / il vaut mieux que + subjunctive. In the tu imperative of -er verbs the final s is dropped (soigne-toi).':
    'از ملایم تا قاطع: شرطی (vous devriez)، conseiller de + مصدر، il est conseillé de + مصدر، وجه امری (reposez-vous !)، و il faut que / il vaut mieux que + subjonctif. در امریِ tu فعل‌های -er حرف s پایانی حذف می‌شود (soigne-toi).',
  'Take the ils form, drop -ent, add -e, -es, -e, -ent; nous and vous end in -ions, -iez (que je prenne, que nous prenions). Irregular: être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache), vouloir (veuille). Used after il faut que, vouloir que, douter que.':
    'شکل ils را بگیرید، -ent را حذف کنید و -e، -es، -e، -ent اضافه کنید؛ nous و vous به -ions و -iez ختم می‌شوند (que je prenne، que nous prenions). بی‌قاعده‌ها: être (sois)، avoir (aie)، aller (aille)، faire (fasse)، pouvoir (puisse)، savoir (sache)، vouloir (veuille). پس از il faut que، vouloir que و douter que به کار می‌رود.',
  'Indicative or subjunctive after opinion verbs': 'اخباری یا subjonctif پس از فعل‌های نظر',
  'Certainty takes the indicative (je pense que, je suis sûr que, il est évident que, il est probable que, j’espère que). Doubt, possibility and denial take the subjunctive (je doute que, il est possible que, il se peut que). Penser, croire and être sûr take the subjunctive when negated or questioned.':
    'قطعیت اخباری می‌گیرد (je pense que، je suis sûr que، il est évident que، il est probable que، j’espère que). تردید، احتمال و انکار subjonctif می‌گیرند (je doute que، il est possible que، il se peut que). فعل‌های penser، croire و être sûr در شکل منفی یا پرسشی subjonctif می‌گیرند.',
  'If both verbs have the same subject, use the infinitive (je suis content d’être ici). If the subject changes, use que + subjunctive (je suis content que tu sois ici). With a general statement and no named person, il faut is followed by the infinitive. Never combine que and de.':
    'اگر هر دو فعل یک فاعل دارند از مصدر استفاده کنید (je suis content d’être ici). اگر فاعل تغییر کند از que + subjonctif (je suis content que tu sois ici). در بیان کلی بدون شخص مشخص، بعد از il faut مصدر می‌آید. هرگز que و de را با هم ترکیب نکنید.',
  'The past subjunctive': 'subjonctif گذشته',
  'Put avoir or être in the present subjunctive and add the past participle (que j’aie fini, qu’elle soit partie). Use it for something that happened before the main verb or is finished: je regrette qu’il soit parti, bien qu’il ait plu.':
    'avoir یا être را در subjonctif حال بگذارید و اسم مفعول را اضافه کنید (que j’aie fini، qu’elle soit partie). برای کاری به کار می‌رود که پیش از فعل اصلی رخ داده یا تمام شده است: je regrette qu’il soit parti، bien qu’il ait plu.',
  'Giving a reason: conjunctions': 'بیان دلیل: حرف‌های ربط',
  'Parce que gives a new reason (and answers pourquoi ?), puisque a reason both people know, comme starts a sentence, car follows a comma and never begins a sentence; étant donné que and du fait que are formal; d’autant que adds a further reason. All take the indicative.':
    'parce que دلیل جدید می‌دهد (و پاسخ pourquoi ? است)، puisque دلیلی است که هر دو می‌دانند، comme در آغاز جمله می‌آید، car پس از ویرگول می‌آید و هرگز جمله را شروع نمی‌کند؛ étant donné que و du fait que رسمی‌اند؛ d’autant que دلیل اضافی می‌آورد. همهٔ این‌ها اخباری می‌گیرند.',
  'Giving a reason: prepositions': 'بیان دلیل: حرف‌های اضافه',
  'With a noun use à cause de (negative or neutral), grâce à (positive), en raison de (formal), faute de (for lack of); à force de takes an infinitive (by dint of). Contract with the article: à cause du, grâce aux, en raison des.':
    'با اسم از à cause de (منفی یا خنثی)، grâce à (مثبت)، en raison de (رسمی) و faute de (به دلیل نبودِ) استفاده کنید؛ à force de مصدر می‌گیرد (از بس که). با حرف تعریف ادغام می‌شوند: à cause du، grâce aux، en raison des.',
  'Expressing a purpose': 'بیان هدف',
  'With the same subject use pour, afin de, de manière à or dans le but de and an infinitive (il vient pour renouveler son visa). With a new subject use pour que, afin que, de peur que and the subjunctive (je vous écris pour que vous examiniez mon dossier).':
    'با فاعل یکسان از pour، afin de، de manière à یا dans le but de + مصدر استفاده کنید (il vient pour renouveler son visa). با فاعل جدید از pour que، afin que، de peur que + subjonctif (je vous écris pour que vous examiniez mon dossier).',
  'Expressing consequence': 'بیان نتیجه',
  'Link a result with donc, alors, c’est pourquoi or (formal) par conséquent. Si bien que and de sorte que (result) take the indicative; tellement, si and tant … que express an effect that follows from a degree; trop / assez … pour (+ infinitive, or pour que + subjunctive) says whether a quality is enough.':
    'نتیجه را با donc، alors، c’est pourquoi یا (رسمی) par conséquent وصل کنید. si bien que و de sorte que (نتیجه) اخباری می‌گیرند؛ tellement، si و tant … que نتیجهٔ ناشی از شدت را بیان می‌کنند؛ trop / assez … pour (+ مصدر یا pour que + subjonctif) کافی بودن یا نبودن یک ویژگی را نشان می‌دهد.',
  'Verbs of cause and effect': 'فعل‌های علت و معلول',
  'Provoquer, causer, entraîner and engendrer have the cause as subject; conduire à and mener à describe a process. Être dû à, résulter de and découler de have the effect as subject. Dû agrees: des retards dus à une grève.':
    'فعل‌های provoquer، causer، entraîner و engendrer علت را فاعل می‌گیرند؛ conduire à و mener à فرایند را توصیف می‌کنند. فعل‌های être dû à، résulter de و découler de معلول را فاعل می‌گیرند. واژهٔ dû مطابقت می‌کند: des retards dus à une grève.',
  'The passé simple (recognition)': 'شناخت passé simple',
  'The passé simple is the past tense of written narrative: single events in sequence, while the imparfait gives the background. Third persons: -a / -èrent (il entra), -it / -irent (il finit), -ut / -urent (il eut), venir: il vint. In speech the passé composé replaces it.':
    'passé simple زمان گذشتهٔ روایت نوشتاری است: رویدادهای پیاپی، در حالی که imparfait پس‌زمینه را می‌دهد. سوم‌شخص‌ها: -a / -èrent (il entra)، -it / -irent (il finit)، -ut / -urent (il eut)، و venir: il vint. در گفتار passé composé جای آن را می‌گیرد.',
  'The passé antérieur (recognition)': 'شناخت passé antérieur',
  'Avoir or être in the passé simple plus the past participle. It marks an event just before another one told in the passé simple, after quand, lorsque, dès que, aussitôt que, après que. In speech it is replaced by the passé composé (a eu fini) or the plus-que-parfait.':
    'avoir یا être در passé simple + اسم مفعول. رویدادی را درست پیش از رویداد دیگری در passé simple نشان می‌دهد، پس از quand، lorsque، dès que، aussitôt que و après que. در گفتار با passé composé (a eu fini) یا plus-que-parfait جایگزین می‌شود.',
  'Relative pronouns: qui, que, où, dont': 'ضمیرهای موصولی: qui, que, où, dont',
  'Qui replaces the subject (une ville qui attire), que the direct object (le quartier que je préfère), où a place or a time (la ville où j’habite, le jour où il est parti) and dont a complement with de, also meaning “whose” (le projet dont on parle, une ville dont le patrimoine est riche).':
    'qui جایگزین فاعل (une ville qui attire)، que مفعول مستقیم (le quartier que je préfère)، où مکان یا زمان (la ville où j’habite، le jour où il est parti) و dont متمم با de و نیز معنای «که … آن» است (le projet dont on parle، une ville dont le patrimoine est riche).',
  'Ce qui, ce que, ce dont': 'Ce qui, ce que, ce dont',
  'Without an antecedent French says ce qui (subject), ce que (object), ce dont (de + idea) and ce à quoi (à + idea), also after tout and rien. Ce qui me plaît, c’est le calme.':
    'بدون مرجع مشخص، در فرانسوی از ce qui (فاعل)، ce que (مفعول)، ce dont (de + ایده) و ce à quoi (à + ایده) استفاده می‌شود، همچنین پس از tout و rien: Ce qui me plaît, c’est le calme.',
  'Compound relatives: lequel, auquel, duquel': 'موصولی‌های مرکب: lequel, auquel, duquel',
  'After a preposition, things take lequel, laquelle, lesquels, lesquelles (agreeing with the noun). With à they become auquel, à laquelle, auxquels, auxquelles; with de they become duquel, de laquelle, desquels, desquelles. Prepositional phrases ending in de (au pied de, près de) take duquel, not dont.':
    'بعد از حرف اضافه، برای اشیا از lequel، laquelle، lesquels، lesquelles (مطابق با اسم) استفاده می‌شود. با à به auquel، à laquelle، auxquels، auxquelles و با de به duquel، de laquelle، desquels، desquelles تبدیل می‌شوند. عبارت‌های حرف اضافه‌ای که به de ختم می‌شوند (au pied de، près de) با duquel می‌آیند نه dont.',
  'Choosing the right relative pronoun': 'انتخاب ضمیر موصولی درست',
  'Subject: qui. Direct object: que. Person after a preposition: preposition + qui (l’ami chez qui j’habite). Thing after a preposition: lequel. De + noun or whose: dont. Place or time: où (simpler than dans lequel).':
    'فاعل: qui. مفعول مستقیم: que. شخص پس از حرف اضافه: حرف اضافه + qui (l’ami chez qui j’habite). شیء پس از حرف اضافه: lequel. ترکیب de + اسم یا مالکیت: dont. مکان یا زمان: où (ساده‌تر از dans lequel).',
  'The passive and the pronominal passive': 'مجهول و مجهول ضمیری',
  'Passive: être (in the tense of the active verb) + past participle, which agrees with the subject, with the doer after par (la loi a été votée par le conseil). Pronominal passive: se + verb for general facts (ce quartier se visite à pied, les vélos se louent à la gare). French often prefers on with an active verb.':
    'مجهول: être (در زمان فعل معلوم) + اسم مفعول که با فاعل مطابقت می‌کند و کنندهٔ کار بعد از par می‌آید (la loi a été votée par le conseil). مجهول ضمیری: se + فعل برای حقایق کلی (ce quartier se visite à pied، les vélos se louent à la gare). فرانسوی اغلب on با فعل معلوم را ترجیح می‌دهد.',
  'Opposition and concession': 'تقابل و امتیاز',
  'Bien que and quoique take the subjunctive; alors que, tandis que and même si take the indicative (no future after si); malgré and en dépit de take a noun; pourtant, cependant and toutefois link two sentences. Avoid malgré que.':
    'bien que و quoique با subjonctif می‌آیند؛ alors que، tandis que و même si اخباری می‌گیرند (بعد از si آینده نمی‌آید)؛ malgré و en dépit de اسم می‌گیرند؛ pourtant، cependant و toutefois دو جمله را به هم وصل می‌کنند. از malgré que پرهیز کنید.',
  'The simple future': 'آیندهٔ ساده (futur simple)',
  'Take the infinitive (drop the e of -re verbs) and add -ai, -as, -a, -ons, -ez, -ont: je voyagerai, nous prendrons. About a dozen verbs have an irregular stem, but the endings never change: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-.':
    'مصدر را بگیرید (e پایانی فعل‌های -re را حذف کنید) و -ai، -as، -a، -ons، -ez، -ont اضافه کنید: je voyagerai، nous prendrons. حدود دوازده فعل ریشهٔ بی‌قاعده دارند اما پایان‌ها ثابت‌اند: être → ser-، avoir → aur-، aller → ir-، faire → fer-، venir → viendr-.',
  'Which future to use': 'کدام آینده را به کار ببریم؟',
  'Use the present for timetables and fixed arrangements (Le train part à huit heures). Use aller + infinitive for what is about to happen or is certain (Il va pleuvoir). Use the simple future for plans, predictions and promises further away, and after quand, lorsque and dès que (Dès qu’il fera beau, je sortirai).':
    'برای جدول زمانی و قرارهای قطعی از حال استفاده کنید (Le train part à huit heures). برای آنچه به‌زودی یا قطعاً رخ می‌دهد از aller + مصدر (Il va pleuvoir). برای برنامه‌ها، پیش‌بینی‌ها و قول‌های دورتر و پس از quand، lorsque و dès que از آیندهٔ ساده (Dès qu’il fera beau, je sortirai).',
  'Si… clauses': 'جمله‌های شرطی با si',
  'Real possibility: si + present, then present, future or imperative (Si tu viens, on sortira). Imaginary or unlikely: si + imparfait, then conditional (Si j’avais le temps, je voyagerais). Never put the future or the conditional right after si.':
    'احتمال واقعی: si + حال، سپس حال، آینده یا امری (Si tu viens, on sortira). فرضی یا بعید: si + imparfait، سپس شرطی (Si j’avais le temps, je voyagerais). هرگز آینده یا شرطی را بلافاصله پس از si نگذارید.',
  'Future stem plus the endings of the imparfait: je voyagerais, nous irions, ils feraient. Use it for imaginary results, polite requests (Je voudrais…, Pourriez-vous… ?), advice (Tu devrais…) and wishes.':
    'ریشهٔ آینده + پایان‌های imparfait: je voyagerais، nous irions، ils feraient. برای نتایج فرضی، درخواست‌های مؤدبانه (Je voudrais…، Pourriez-vous… ?)، توصیه (Tu devrais…) و آرزوها به کار می‌رود.',
  'Regrets and the past': 'حسرت‌ها و گذشته',
  'Plus-que-parfait = imparfait of avoir or être + participle (j’avais su). Past conditional = conditional of avoir or être + participle (je serais venu). Together: si + plus-que-parfait, then past conditional. J’aurais dû = I should have.':
    'plus-que-parfait = imparfait از avoir یا être + اسم مفعول (j’avais su). شرطی گذشته = شرطی از avoir یا être + اسم مفعول (je serais venu). با هم: si + plus-que-parfait، سپس شرطی گذشته. j’aurais dû یعنی «باید … می‌کردم».',
  'Verbs with prepositions': 'فعل‌های همراه با حرف اضافه',
  'Many verbs and adjectives need a fixed preposition before their complement: participer à, s’intéresser à, être sensible à; dépendre de, s’occuper de, être capable de; lutter contre, compter sur. à + le = au, à + les = aux, de + le = du, de + les = des.':
    'بسیاری از فعل‌ها و صفت‌ها قبل از متمم خود حرف اضافهٔ ثابتی می‌خواهند: participer à، s’intéresser à، être sensible à؛ dépendre de، s’occuper de، être capable de؛ lutter contre، compter sur. ادغام‌ها: à + le = au، à + les = aux، de + le = du، de + les = des.',
  'The gérondif': 'وجه gérondif',
  'En + the participe présent (the nous form without -ons, plus -ant) shows two actions at once, the way, or a condition: Il chante en cuisinant. En travaillant, tu réussiras. It never changes. Exceptions: étant, ayant, sachant.':
    'en + participe présent (شکل nous بدون -ons + -ant) دو کار هم‌زمان، روش یا شرط را نشان می‌دهد: Il chante en cuisinant. En travaillant, tu réussiras. هرگز تغییر نمی‌کند. استثناها: étant، ayant، sachant.',
  'Linking words': 'واژه‌های ربط',
  'Connectors structure an argument: d’abord, ensuite, enfin (order); de plus, d’ailleurs (add); cependant, pourtant, en revanche (contrast); certes … mais (concede); par exemple (illustrate); en somme (conclude).':
    'ربط‌دهنده‌ها به استدلال ساختار می‌دهند: d’abord، ensuite، enfin (ترتیب)؛ de plus، d’ailleurs (افزودن)؛ cependant، pourtant، en revanche (تقابل)؛ certes … mais (امتیاز)؛ par exemple (مثال)؛ en somme (نتیجه‌گیری).',
  'Indefinite pronouns': 'ضمیرهای مبهم',
  'People: quelqu’un, personne, tout le monde, chacun. Things: quelque chose, rien, n’importe quoi. Amounts: plusieurs, certains, la plupart (des), aucun. Personne and rien go with ne: Personne n’a rien dit. With en: J’en ai vu plusieurs.':
    'افراد: quelqu’un، personne، tout le monde، chacun. چیزها: quelque chose، rien، n’importe quoi. مقدارها: plusieurs، certains، la plupart (des)، aucun. personne و rien با ne می‌آیند: Personne n’a rien dit. با en: J’en ai vu plusieurs.',
  'After dire que, demander si and ce que, the words are reported without quotation marks. After a past verb of saying, shift the tenses: present → imparfait, passé composé → plus-que-parfait, future → conditional; demain → le lendemain, hier → la veille.':
    'پس از dire que، demander si و ce que، گفته‌ها بدون گیومه نقل می‌شوند. پس از فعل نقل‌قول در گذشته، زمان‌ها عقب می‌روند: حال → imparfait، passé composé → plus-que-parfait، آینده → شرطی؛ demain → le lendemain، hier → la veille.',
  'Formal questions': 'پرسش‌های رسمی',
  'Formal questions invert the verb and the pronoun with a hyphen: Où habitez-vous ? Pourriez-vous m’aider ? A noun subject is repeated by a pronoun (Paul est-il arrivé ?), and -t- separates two vowels (A-t-il répondu ?).':
    'در پرسش‌های رسمی جای فعل و ضمیر با خط تیره عوض می‌شود: Où habitez-vous ? Pourriez-vous m’aider ? فاعل اسمی با یک ضمیر تکرار می‌شود (Paul est-il arrivé ?) و -t- میان دو واکه قرار می‌گیرد (A-t-il répondu ?).',
  'lequel, auquel, dont': 'lequel, auquel, dont',
  'After a preposition use lequel, laquelle, lesquels, lesquelles (avec laquelle). With à they merge: auquel, auxquels, auxquelles. Dont replaces de + noun and also means “whose”: le livre dont j’ai besoin. For people qui is possible after a preposition.':
    'بعد از حرف اضافه از lequel، laquelle، lesquels، lesquelles استفاده کنید (avec laquelle). با à ادغام می‌شوند: auquel، auxquels، auxquelles. dont جایگزین de + اسم است و معنای «که … آن» هم دارد: le livre dont j’ai besoin. برای اشخاص پس از حرف اضافه qui ممکن است.',
  'Cause: parce que, car, puisque, comme; with a noun à cause de (negative), grâce à (positive), en raison de. Consequence: donc, alors, par conséquent, c’est pourquoi, si bien que; tellement / si … que: Il a tellement plu que la route est inondée.':
    'علت: parce que، car، puisque، comme؛ با اسم à cause de (منفی)، grâce à (مثبت)، en raison de. نتیجه: donc، alors، par conséquent، c’est pourquoi، si bien que؛ tellement / si … que: Il a tellement plu que la route est inondée.',
  'The present participle': 'وجه وصفی حال (participe présent)',
  'The participe présent (nous form without -ons + -ant) is invariable and often gives the cause in writing: Étant malade, il est resté au lit. Same subject as the main verb. Unlike the gérondif it has no en. Irregular: étant, ayant, sachant.':
    'participe présent (شکل nous بدون -ons + -ant) تغییرناپذیر است و در نوشتار اغلب علت را بیان می‌کند: Étant malade, il est resté au lit. فاعل آن همان فاعل فعل اصلی است و برخلاف gérondif بدون en می‌آید. بی‌قاعده‌ها: étant، ayant، sachant.',
  'Two pronouns together': 'دو ضمیر کنار هم',
  'Order: me / te / nous / vous come before le / la / les (il me la prête); le / la / les come before lui / leur (je le lui donne); y and en come last (il leur en parle). In the affirmative imperative the order changes: donne-le-moi.':
    'ترتیب: me / te / nous / vous قبل از le / la / les می‌آیند (il me la prête)؛ le / la / les قبل از lui / leur می‌آیند (je le lui donne)؛ y و en در آخر می‌آیند (il leur en parle). در امری مثبت ترتیب عوض می‌شود: donne-le-moi.',
  'C’est … qui / que': 'C’est … qui / que',
  'To stress a word, frame it with c’est … qui (for the subject) or c’est … que (for an object or a circumstance of place or time): C’est Paul qui a marqué. C’est ce match que j’ai préféré. Before a plural use ce sont.':
    'برای تأکید روی یک واژه، آن را میان c’est … qui (برای فاعل) یا c’est … que (برای مفعول یا قید مکان و زمان) بگذارید: C’est Paul qui a marqué. C’est ce match que j’ai préféré. قبل از جمع از ce sont استفاده کنید.',
  'The future perfect': 'آیندهٔ کامل (futur antérieur)',
  'Futur antérieur = futur simple of avoir or être + participle: j’aurai fini, elle sera partie. It names an action that will be finished before another future action or a point in time: Quand j’aurai fini, je t’appellerai.':
    'futur antérieur = futur simple از avoir یا être + اسم مفعول: j’aurai fini، elle sera partie. کاری را بیان می‌کند که پیش از کار یا زمانی دیگر در آینده تمام خواهد شد: Quand j’aurai fini, je t’appellerai.',
  'Contrast: alors que, tandis que, au contraire. Concession: bien que + subjunctive, même si + indicative, malgré / en dépit de + noun, néanmoins, toutefois. Malgré la pluie, on sort. Bien qu’il pleuve, on sort.':
    'تقابل: alors que، tandis que، au contraire. امتیاز: bien que + subjonctif، même si + اخباری، malgré / en dépit de + اسم، néanmoins، toutefois. Malgré la pluie, on sort. Bien qu’il pleuve, on sort.',
  'The passé simple is the past tense of novels and history; you read it, you rarely say it. It is mostly third person: il parla, ils parlèrent, elle finit, il fut, elle eut, il dit, ils allèrent. In speech the passé composé replaces it.':
    'passé simple زمان گذشتهٔ رمان‌ها و متون تاریخی است؛ آن را می‌خوانید اما به‌ندرت می‌گویید. بیشتر سوم‌شخص است: il parla، ils parlèrent، elle finit، il fut، elle eut، il dit، ils allèrent. در گفتار passé composé جای آن را می‌گیرد.',
  'Cause and consequence: parce que, donc': 'علت و نتیجه: parce que, donc',
  'Parce que and car give the cause; parce que can start an answer, car cannot. Grâce à gives a positive cause and à cause de a negative one, both followed by a noun. Donc, alors and du coup give the consequence and come after the first idea.':
    'parce que و car علت را می‌گویند؛ parce que می‌تواند آغازگر پاسخ باشد اما car نه. grâce à علت مثبت و à cause de علت منفی را با یک اسم بیان می‌کنند. donc، alors و du coup نتیجه را می‌گویند و پس از ایدهٔ اول می‌آیند.',
  'The subjunctive after il faut que': 'subjonctif پس از il faut que',
  'After il faut que, vouloir que and bien que the verb goes into the subjunctive. For most verbs the forms are the ils form of the present without -ent, plus -e, -es, -e, -ions, -iez, -ent: que je parle, que nous finissions. Être, avoir, aller and faire are irregular.':
    'پس از il faut que، vouloir que و bien que فعل به subjonctif می‌رود. برای بیشتر فعل‌ها شکل ils زمان حال بدون -ent + پایان‌های -e، -es، -e، -ions، -iez، -ent است: que je parle، que nous finissions. فعل‌های être، avoir، aller و faire بی‌قاعده‌اند.',
  'Two object pronouns: je te le donne': 'دو ضمیر مفعولی: je te le donne',
  'With two pronouns before the verb the order is me / te / nous / vous, then le / la / les, then lui / leur, then y, then en. In the positive imperative the direct pronoun comes first, joined with hyphens: donne-le-moi. In the negative it is back to the normal order.':
    'با دو ضمیر قبل از فعل، ترتیب چنین است: me / te / nous / vous، سپس le / la / les، سپس lui / leur، سپس y و سپس en. در امری مثبت ضمیر مستقیم اول می‌آید و با خط تیره وصل می‌شود: donne-le-moi. در نفی به ترتیب عادی برمی‌گردد.',
  'Take the feminine form of the adjective and add -ment: lent → lentement, heureux → heureusement. If the masculine ends in a vowel, add -ment to it: vrai → vraiment. Adjectives in -ant and -ent give -amment and -emment: constant → constamment. Bon becomes bien, mauvais becomes mal.':
    'شکل مؤنث صفت را بگیرید و -ment اضافه کنید: lent → lentement، heureux → heureusement. اگر مذکر به واکه ختم شود، مستقیماً -ment می‌گیرد: vrai → vraiment. صفت‌های -ant و -ent به -amment و -emment تبدیل می‌شوند: constant → constamment. bon می‌شود bien و mauvais می‌شود mal.',
  'The present conditional: je voudrais': 'شرطی حال: je voudrais',
  'The conditional uses the future stem plus the imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient): je voudrais, tu pourrais, nous serions. Use it for polite requests, wishes and advice. In a si + imparfait sentence the main clause takes the conditional.':
    'شرطی از ریشهٔ آینده + پایان‌های imparfait (-ais، -ais، -ait، -ions، -iez، -aient) ساخته می‌شود: je voudrais، tu pourrais، nous serions. برای درخواست مؤدبانه، آرزو و توصیه به کار می‌رود. در جملهٔ si + imparfait جملهٔ اصلی شرطی می‌گیرد.',
  'The gerund: en réparant': 'gérondif: en réparant',
  'The gerund is en + the nous form of the present without -ons, plus -ant: en achetant, en finissant, en faisant. Only three verbs are irregular: être (en étant), avoir (en ayant) and savoir (en sachant). It says how or while something happens, and the subject is the same as in the main verb.':
    'gérondif از en + شکل nous حال بدون -ons + -ant ساخته می‌شود: en achetant، en finissant، en faisant. فقط سه فعل بی‌قاعده‌اند: être (en étant)، avoir (en ayant) و savoir (en sachant). روش یا هم‌زمانی را نشان می‌دهد و فاعلش همان فاعل فعل اصلی است.',
  'Noun complements: en, à, de': 'متمم‌های اسم: en, à, de',
  'En gives the material (une table en bois). À gives the use (une machine à laver, une tasse à café). De gives the content, the kind or the origin (un verre de lait, un sac de sport). No article follows when the noun is general.':
    'en جنس را نشان می‌دهد (une table en bois). à کاربرد را (une machine à laver، une tasse à café). de محتوا، نوع یا منشأ را (un verre de lait، un sac de sport). وقتی اسم کلی باشد حرف تعریف نمی‌آید.',
  'Telling a story: imparfait and passé composé': 'روایت داستان: imparfait و passé composé',
  'Use the imparfait for the setting: the weather, descriptions, feelings and habits. Use the passé composé for the events that move the story forward. An action in progress (imparfait) is often interrupted by a new event (passé composé): je dormais quand le téléphone a sonné.':
    'از imparfait برای فضاسازی استفاده کنید: آب‌وهوا، توصیف‌ها، احساسات و عادت‌ها. از passé composé برای رویدادهایی که داستان را پیش می‌برند. اغلب کاری در حال انجام (imparfait) با رویداد تازه‌ای (passé composé) قطع می‌شود: je dormais quand le téléphone a sonné.',
  'With être the participle agrees with the subject: elle est allée, ils sont arrivés. With avoir it agrees with a direct object placed before the verb: la valise que j’ai perdue, je l’ai vue. Without such an object it stays unchanged: nous avons visité la ville.':
    'با être اسم مفعول با فاعل مطابقت می‌کند: elle est allée، ils sont arrivés. با avoir با مفعول مستقیمی که قبل از فعل بیاید مطابقت می‌کند: la valise que j’ai perdue، je l’ai vue. بدون چنین مفعولی بدون تغییر می‌ماند: nous avons visité la ville.',
  'Celui, celle, ceux, celles': 'Celui, celle, ceux, celles',
  'Celui (m), celle (f), ceux (m pl) and celles (f pl) replace a noun already mentioned. They are never alone: they are followed by -ci or -là, by de + noun, or by qui / que. Ce is not used alone for a noun.':
    'celui (مذکر)، celle (مؤنث)، ceux (جمع مذکر) و celles (جمع مؤنث) جایگزین اسمی می‌شوند که قبلاً ذکر شده است. هرگز تنها نمی‌آیند و همراه با -ci یا -là، de + اسم، یا qui / que به کار می‌روند. ce به‌تنهایی جایگزین اسم نمی‌شود.',
  'Emphasis: c’est … qui / que': 'تأکید: c’est … qui / que',
  'To stress a word, put it between c’est and qui or que. Qui replaces a subject (c’est Marie qui a téléphoné), que replaces an object or a complement (c’est ce poste que je veux). For a whole idea use ce qui, ce que and ce dont: ce que je cherche, c’est un emploi.':
    'برای تأکید بر یک واژه، آن را میان c’est و qui یا que بگذارید. qui جایگزین فاعل (c’est Marie qui a téléphoné) و que جایگزین مفعول یا متمم است (c’est ce poste que je veux). برای کلّ یک ایده از ce qui، ce que و ce dont استفاده کنید: ce que je cherche, c’est un emploi.',
  'Reported speech in the present': 'نقل‌قول غیرمستقیم در زمان حال',
  'When the reporting verb is in the present, the tense does not change. A statement is introduced by dit que, a yes / no question by demande si, a question word stays (où, quand) or becomes ce que / ce qui, and a command becomes dire de + infinitive. Pronouns change with the speaker and there is no inversion.':
    'وقتی فعل نقل‌قول در حال باشد، زمان تغییر نمی‌کند. جملهٔ خبری با dit que، پرسش بله/خیر با demande si، پرسش‌واژه ثابت می‌ماند (où، quand) یا به ce que / ce qui تبدیل می‌شود، و دستور به dire de + مصدر. ضمیرها با گوینده عوض می‌شوند و وارونگی وجود ندارد.',
  'Y replaces à, dans, en or chez + a place or a thing (not a person): j’y vais, j’y pense. En replaces de + a place or a thing, or a quantity: j’en reviens, j’en ai besoin. Both stand before the verb, or before the auxiliary in the passé composé.':
    'y جایگزین à، dans، en یا chez + مکان یا چیز (نه شخص) است: j’y vais، j’y pense. en جایگزین de + مکان یا چیز یا مقدار است: j’en reviens، j’en ai besoin. هر دو قبل از فعل یا در passé composé قبل از فعل کمکی می‌آیند.',
  'The imperative with pronouns': 'وجه امری با ضمیرها',
  'In a positive command the pronouns follow the verb, joined by hyphens, with the direct pronoun first: donne-le-moi, prends-en, vas-y. Me becomes moi at the end. In a negative command the pronouns stay before the verb in the normal order: ne le touche pas, n’y va pas. Keep the s before y and en: vas-y.':
    'در امری مثبت، ضمیرها بعد از فعل و با خط تیره می‌آیند و ضمیر مستقیم اول است: donne-le-moi، prends-en، vas-y. me در انتها به moi تبدیل می‌شود. در امری منفی، ضمیرها با ترتیب عادی قبل از فعل می‌مانند: ne le touche pas، n’y va pas. قبل از y و en حرف s حفظ می‌شود: vas-y.',
  'Purpose: pour, afin de, pour que': 'هدف: pour, afin de, pour que',
  'To say what something is for, use pour or the more formal afin de + infinitive when the subject does not change: je pars tôt pour éviter la chaleur. When the subject changes use pour que or afin que + subjunctive: je t’explique pour que tu comprennes.':
    'برای بیان هدف، وقتی فاعل تغییر نمی‌کند از pour یا شکل رسمی‌تر afin de + مصدر استفاده کنید: je pars tôt pour éviter la chaleur. وقتی فاعل تغییر می‌کند از pour que یا afin que + subjonctif: je t’explique pour que tu comprennes.',
  'The object of the active sentence becomes the subject: être (in the right tense) + past participle, which agrees with the new subject. The doer is introduced by par (or de after verbs of state). Le garde ferme la porte → La porte est fermée par le garde.':
    'مفعول جملهٔ معلوم به فاعل تبدیل می‌شود: être (در زمان مناسب) + اسم مفعول که با فاعل جدید مطابقت دارد. کنندهٔ کار با par (یا پس از فعل‌های حالت با de) معرفی می‌شود: Le garde ferme la porte → La porte est fermée par le garde.',
  'Participe présent, gérondif or adjectif verbal?':
    'participe présent، gérondif یا adjectif verbal؟',
  'The participe présent (-ant) is a verb: it is invariable and keeps its object (des visiteurs admirant la toile). With en it is the gérondif: how or when, with the subject of the main verb. The adjectif verbal is an adjective and agrees (des couleurs éclatantes); some spell differently: provoquant / provocant.':
    'participe présent (-ant) فعل است: تغییرناپذیر است و مفعولش را نگه می‌دارد (des visiteurs admirant la toile). با en تبدیل به gérondif می‌شود: چگونگی یا زمان، با همان فاعل فعل اصلی. adjectif verbal صفت است و مطابقت می‌کند (des couleurs éclatantes)؛ برخی املای متفاوتی دارند: provoquant / provocant.',
  'Agreeing the past participle': 'مطابقت اسم مفعول',
  'With être the participle agrees with the subject; with avoir only with a direct object placed before it (les pièces que j’ai vues). A reflexive agrees with se only if se is the direct object (elle s’est levée, but elle s’est lavé les mains). Invariable: faire + infinitive, en, price verbs.':
    'با être اسم مفعول با فاعل مطابقت می‌کند؛ با avoir فقط با مفعول مستقیمی که قبلش بیاید (les pièces que j’ai vues). فعل بازتابی فقط وقتی با se مطابقت می‌کند که se مفعول مستقیم باشد (elle s’est levée، اما elle s’est lavé les mains). موارد تغییرناپذیر: faire + مصدر، en و فعل‌های قیمت/مقدار.',
  'The passive and its alternatives': 'مجهول و جایگزین‌های آن',
  'The passive is être + past participle, and the participle agrees with the subject (le film a été primé par un jury). Avoid it with on + active verb, a pronominal verb (les billets se vendent) or se faire + infinitive (il s’est fait applaudir); faire never agrees.':
    'مجهول از être + اسم مفعول ساخته می‌شود و اسم مفعول با فاعل مطابقت دارد (le film a été primé par un jury). می‌توان با on + فعل معلوم، فعل ضمیری (les billets se vendent) یا se faire + مصدر (il s’est fait applaudir) از آن پرهیز کرد؛ faire هرگز مطابقت نمی‌کند.',
  'dont, lequel, ce dont': 'dont, lequel, ce dont',
  'Dont replaces de + noun (la cathédrale dont nous parlons). After any other preposition use lequel, laquelle, lesquels, lesquelles; with à and de they contract: auquel, duquel. Dont cannot follow preposition + noun (au bout de laquelle). Ce dont, ce que, ce qui stand for what; où also means when.':
    'dont جایگزین de + اسم است (la cathédrale dont nous parlons). پس از هر حرف اضافهٔ دیگری از lequel، laquelle، lesquels، lesquelles استفاده کنید؛ با à و de ادغام می‌شوند: auquel، duquel. dont پس از حرف اضافه + اسم نمی‌آید (au bout de laquelle). ce dont، ce que و ce qui یعنی «آنچه»؛ où معنای «زمانی که» هم دارد.',
  'ne … que, ni … ni, ne alone': 'ne … que، ni … ni و ne تنها',
  'Ne … que means only (il n’a que des preuves indirectes). Ni … ni takes no pas and repeats the article rules (ni témoin ni preuve). Personne, rien and aucun can be the subject (personne n’a parlé). After a negation un/des become de. Formal French can drop pas (je ne puis) and add an explétif ne.':
    'ne … que یعنی «فقط» (il n’a que des preuves indirectes). ni … ni بدون pas می‌آید (ni témoin ni preuve). personne، rien و aucun می‌توانند فاعل باشند (personne n’a parlé). پس از نفی، un/des به de تبدیل می‌شوند. فرانسوی رسمی می‌تواند pas را حذف کند (je ne puis) یا ne explétif بیفزاید.',
  'Reserve: conditional and distance markers': 'احتیاط در نقل خبر: شرطی و نشانگرهای فاصله‌گذاری',
  'The conditional of reserve (conditionnel journalistique) presents news as unconfirmed: le ministre aurait démissionné. A confirmed fact takes the indicative. Distance is also shown by selon / d’après, soi-disant, prétendument and il semblerait que + subjunctive. Never put the conditional after si.':
    'شرطی احتیاطی (conditionnel journalistique) خبر را تأییدنشده نشان می‌دهد: le ministre aurait démissionné. خبر قطعی اخباری می‌گیرد. فاصله‌گذاری همچنین با selon / d’après، soi-disant، prétendument و il semblerait que + subjonctif نشان داده می‌شود. هرگز شرطی را بعد از si نگذارید.',
  'The infinitive: past, negative, after prepositions': 'مصدر: گذشته، منفی و پس از حرف اضافه',
  'After après use the past infinitive (avoir/être + participle): après avoir signé, après être arrivés. Avant de, pour, sans, afin de and de peur de take an infinitive when both verbs share the subject. In a negative infinitive ne pas stay together: pour ne pas perdre, ne pas avoir signé.':
    'پس از après از مصدر گذشته (avoir/être + اسم مفعول) استفاده کنید: après avoir signé، après être arrivés. avant de، pour، sans، afin de و de peur de وقتی هر دو فعل یک فاعل دارند مصدر می‌گیرند. در مصدر منفی ne pas کنار هم می‌مانند: pour ne pas perdre، ne pas avoir signé.',
  'Agreement with quantifiers and tout': 'مطابقت با کمّیت‌نماها و tout',
  'The verb agrees with the noun after la plupart des / bon nombre de / un grand nombre de (plural) and la plupart du (singular); la plupart alone is plural. Plus d’un takes a singular verb. Une foule de + plural noun allows both. Tout agrees before a feminine adjective with a consonant: toutes petites.':
    'فعل پس از la plupart des / bon nombre de / un grand nombre de با اسم (جمع) و پس از la plupart du (مفرد) مطابقت می‌کند؛ la plupart به‌تنهایی جمع است. plus d’un فعل مفرد می‌گیرد. une foule de + اسم جمع هر دو را می‌پذیرد. tout پیش از صفت مؤنث با همخوان مطابقت می‌کند: toutes petites.',
  'Figures of style': 'آرایه‌های ادبی',
  'A métaphore has no comparison word (cette ville est une jungle); a comparaison has one (fort comme un lion). A litote says less to suggest more, an hyperbole exaggerates, an euphémisme softens, an oxymore joins two contradictory words and a métonymie replaces a word by a linked one.':
    'métaphore بدون ادات تشبیه است (cette ville est une jungle)؛ comparaison ادات دارد (fort comme un lion). litote کمتر می‌گوید تا بیشتر برساند، hyperbole اغراق می‌کند، euphémisme لحن را ملایم می‌کند، oxymore دو واژهٔ متضاد را کنار هم می‌گذارد و métonymie واژه‌ای را با واژه‌ای مرتبط جایگزین می‌کند.',
};

export default lessonsFr;
