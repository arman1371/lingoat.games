import { vocabList } from '../builders';
import {
  activity,
  cards,
  g,
  meta,
  q,
  qs,
  say,
  sent,
  tf,
  unitEn,
  vocabGames,
  you,
  type UnitContent,
} from '../en-a1-1/helpers';

const U = 'en-c1-1-reporting';

const tradeList = vocabList(U, 'تجارت بین‌الملل و شرکت‌های چندملیتی', [
  ['conglomerate', 'شرکت خوشه‌ای بزرگ', '🏢'],
  ['merger', 'ادغام دو شرکت', '🤝'],
  ['compliance', 'انطباق با مقررات', '📋'],
  ['arbitration', 'داوری حقوقی بین‌المللی', '⚖️'],
  ['customs', 'گمرک', '🛃'],
  ['subsidiary', 'شرکت زیرمجموعه', '🌿'],
  ['auditor', 'حسابرس', '🔍'],
  ['shareholder', 'سهام‌دار', '💼'],
  ['bottleneck', 'گلوگاه و مانع در زنجیره‌ی تأمین', '🚧'],
  ['venture', 'سرمایه‌گذاری مشترک یا مخاطره‌آمیز', '🚀'],
  ['streamline', 'روان‌تر و ساده‌تر کردن فرایند', '⚡'],
  ['executive', 'مدیر اجرایی ارشد', '👔'],
]);

const stanceList = vocabList(U, 'گزارش، ادعا و موضع‌گیری رسمی', [
  ['allege', 'ادعای اثبات‌نشده مطرح کردن', '🗣️'],
  ['concede', 'ناچار پذیرفتن، اذعان کردن', '🏳️'],
  ['refute', 'با دلیل رد و ابطال کردن', '🛑'],
  ['urge', 'اکیداً خواستن، ترغیب کردن', '📣'],
  ['boast', 'لاف زدن، به رخ کشیدن', '🦚'],
  ['vow', 'عهد و تعهد قاطع کردن', '✋'],
  ['pledge', 'وعده‌ی رسمی دادن', '📜'],
  ['allegation', 'اتهام یا ادعای اثبات‌نشده', '⚠️'],
  ['disclose', 'افشا و اعلام رسمی کردن', '📂'],
  ['overhaul', 'بازنگری و اصلاح اساسی', '🔧'],
  ['distort', 'تحریف کردن (آمار یا تصویر)', '🪞'],
  ['cross-border', 'فرامرزی، بین‌المللی', '🌐'],
]);

const all = [...tradeList, ...stanceList];

export const reporting: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-1',
    order: 8,
    title: 'Reporting & Stance',
    subtitle:
      'افعال گزارشی دقیق (allege / concede / refute / urge / vow) و موضع‌گیری غیرشخصی (It stands to reason / Suffice it to say)',
    emoji: '🌐',
    goals: [
      'با allege، concede، refute، urge، boast و vow نگرش و نیت گوینده را دقیق گزارش کنم',
      'الگوی دستوری هر فعل گزارشی (that-clause، مفعول + to، اسم، حرف اضافه + -ing) را درست به کار ببرم',
      'با It stands to reason، There is little doubt و It remains to be seen موضع تحلیلی عینی بگیرم',
      'عبارت ثابت Suffice it to say و It is worth bearing in mind را در گزارش‌های رسمی استفاده کنم',
    ],
    grammar: ['reporting verbs & patterns (C1)', 'impersonal stance expressions'],
    vocabFields: ['تجارت بین‌الملل و شرکت‌های چندملیتی', 'گزارش، ادعا و موضع‌گیری رسمی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'international-business', {
      a: {
        title: 'تجارت بین‌الملل و شرکت‌های چندملیتی',
        description: 'واژه‌های کلیدی برای ادغام، گمرک، داوری و زنجیره‌ی تأمین.',
        words: tradeList,
      },
      b: {
        title: 'گزارش، ادعا و موضع‌گیری رسمی',
        description: 'افعال و واژه‌هایی برای نقل‌قول دقیق و بیان موضع.',
        words: stanceList,
      },
      listen: [
        'conglomerate',
        'compliance',
        'arbitration',
        'subsidiary',
        'bottleneck',
        'allege',
        'concede',
        'refute',
      ],
      spell: [
        ['unscramble', 'merger', 'ادغام دو شرکت', '🤝'],
        ['unscramble', 'refute', 'با دلیل رد و ابطال کردن', '🛑'],
        ['type', 'compliance', 'انطباق با مقررات', '📋'],
        ['type', 'arbitration', 'داوری حقوقی بین‌المللی', '⚖️'],
        ['type', 'concede', 'ناچار پذیرفتن، اذعان کردن', '🏳️'],
        ['type', 'auditor', 'حسابرس', '🔍'],
      ],
    }),

    activity(
      U,
      'sort-reporting-patterns',
      'sortit',
      meta(
        'الگوی دستوری فعل گزارشی چیست؟',
        'تشخیص بده هر عبارت از الگوی مصدر (to + verb) پیروی می‌کند یا از الگوی that / حرف اضافه + -ing.',
        ['grammar', 'en-c11-reporting-verbs-c1'],
        1,
        3,
      ),
      {
        instruction: 'این فعل گزارشی با مصدر (to + verb) ساخته شده یا با that / حرف اضافه + -ing؟',
        buckets: [
          { id: 'infinitive', label: '(مفعول +) to + فعل ساده', emoji: '➡️' },
          { id: 'clause-gerund', label: 'that-clause یا حرف اضافه + -ing', emoji: '🧩' },
        ],
        items: cards('c', [
          [
            'urge the ministry to streamline checks',
            'infinitive',
            'از وزارتخانه اکیداً خواستن که بررسی‌ها را ساده کند',
          ],
          [
            'allege that expenses were misclassified',
            'clause-gerund',
            'ادعا کردن که هزینه‌ها نادرست طبقه‌بندی شده‌اند',
          ],
          [
            'vow to cut supply-chain emissions',
            'infinitive',
            'عهد کردن برای کاهش آلایندگی زنجیره‌ی تأمین',
          ],
          [
            'concede that the forecast was optimistic',
            'clause-gerund',
            'اذعان کردن که پیش‌بینی خوش‌بینانه بود',
          ],
          [
            'pledge to overhaul compliance rules',
            'infinitive',
            'وعده‌ی رسمی دادن برای بازنگری مقررات انطباق',
          ],
          ['boast of turning a profit in Q1', 'clause-gerund', 'لاف زدن از سودآوری در فصل اول'],
          [
            'advise subsidiaries not to sign yet',
            'infinitive',
            'توصیه کردن به زیرمجموعه‌ها که هنوز امضا نکنند',
          ],
          [
            'hint at relaxing visa rules',
            'clause-gerund',
            'اشاره و کنایه زدن به تسهیل مقررات ویزا',
          ],
          [
            'decline to comment on the merger',
            'infinitive',
            'خودداری کردن از اظهار نظر درباره‌ی ادغام',
          ],
          ['accuse rivals of dumping goods', 'clause-gerund', 'متهم کردن رقبا به دامپینگ کالا'],
        ]),
      },
    ),

    activity(
      U,
      'gap-reporting-verbs',
      'gapfill',
      meta(
        'allege، concede، refute، urge، boast، vow',
        'فعل گزارشی و ساختار دستوری مناسب را انتخاب کن.',
        ['grammar', 'en-c11-reporting-verbs-c1'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Exporters ___ the customs authority to streamline cross-border inspections.',
            'urged',
            [
              [
                'vowed',
                'vow بدون مفعولِ شخص می‌آید (vow to do)؛ اینجا مفعول the customs authority داریم.',
              ],
              ['conceded', 'concede با that-clause یا اسم می‌آید، نه مفعول + to.'],
              ['refuted', 'refute با اسمِ ادعا می‌آید (refute an allegation)، نه مفعول + to.'],
            ],
            'صادرکنندگان از اداره‌ی گمرک اکیداً خواستند بازرسی‌های فرامرزی را روان‌تر کند.',
          ),
          g(
            'g2',
            'The conglomerate swiftly ___ the allegation of price-fixing with audited records.',
            'refuted',
            [
              ['urged', 'urge به معنی «اکیداً خواستن» با مفعول + to می‌آید.'],
              ['vowed', 'vow با مصدر to می‌آید، نه با allegation.'],
              ['boasted', 'boast با that یا about/of می‌آید و معنی «لاف زدن» می‌دهد.'],
            ],
            'شرکت خوشه‌ای با اسناد حسابرسی‌شده به‌سرعت اتهام تبانی قیمتی را رد و ابطال کرد.',
          ),
          g(
            'g3',
            'The finance director ___ that the initial merger forecast had been overly optimistic.',
            'conceded',
            [
              [
                'refuted',
                'مدیر مالی اینجا اشتباه را می‌پذیرد (concede)، نه اینکه آن را با دلیل رد کند.',
              ],
              ['urged', 'بعد از urge مفعول + to می‌آید، نه that به تنهایی.'],
              ['vowed', 'vow برای تعهد آینده است (vow to do)، نه پذیرش اشتباه گذشته.'],
            ],
            'مدیر مالی اذعان کرد که پیش‌بینی اولیه‌ی ادغام بیش‌ازحد خوش‌بینانه بوده است.',
          ),
          g(
            'g4',
            'The new CEO ___ to overhaul compliance standards across every subsidiary.',
            'vowed',
            [
              ['urged', 'urge به مفعول نیاز دارد (urge sb to do)، اما اینجا مفعول نداریم.'],
              ['alleged', 'allege با that-clause می‌آید، نه با مصدر to.'],
              ['boasted', 'boast با that یا of/about + -ing می‌آید، نه با to + فعل.'],
            ],
            'مدیرعامل جدید عهد کرد استانداردهای انطباق را در همه‌ی شرکت‌های زیرمجموعه بازنگری اساسی کند.',
          ),
          g(
            'g5',
            'The founder ___ of turning a profit in the joint venture’s very first quarter.',
            'boasted',
            [
              ['alleged', 'allege با of + -ing نمی‌آید.'],
              ['refuted', 'refute مستقیم اسم می‌گیرد، نه of + -ing.'],
              ['vowed', 'vow با to + فعل ساده می‌آید، نه of + -ing.'],
            ],
            'بنیان‌گذار از سودآوری در همان فصل اول سرمایه‌گذاری مشترک لاف می‌زد.',
          ),
          g(
            'g6',
            'The leaked audit ___ that several regional offices had concealed compliance breaches.',
            'alleges',
            [
              ['accuses', 'accuse ساختار accuse sb of -ing دارد، نه accuse that.'],
              ['urges', 'urge با مفعول + to می‌آید، نه that برای بیان اتهام.'],
              [
                'refutes',
                'گزارش حسابرسی اینجا اتهام را مطرح می‌کند (allege)، نه اینکه آن را رد کند.',
              ],
            ],
            'گزارش حسابرسی افشاشده مدعی است چند دفتر منطقه‌ای تخلفات انطباقی را پنهان کرده‌اند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-impersonal-stance',
      'gapfill',
      meta(
        'It stands to reason، It remains to be seen، Suffice it to say',
        'عبارت موضع‌گیری غیرشخصی درست را در جای خالی بگذار.',
        ['grammar', 'en-c11-impersonal-stance'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ that supply bottlenecks will push cross-border shipping costs up.',
            'It stands to reason',
            [
              ['It stands to a reason', 'در این عبارت ثابت، reason بدون حرف تعریف a می‌آید.'],
              [
                'It remains to be seen',
                'بعد از It remains to be seen معمولاً whether/how می‌آید، نه that.',
              ],
              ['Suffices it to say', 'شکل درست Suffice it to say (بدون s) است.'],
            ],
            'کاملاً منطقی است که گلوگاه‌های تأمین، هزینه‌های حمل‌ونقل فرامرزی را بالا ببرد.',
          ),
          g(
            'g2',
            'It remains to be seen ___ the revised treaty will attract foreign investors.',
            'whether',
            [
              [
                'that',
                'بعد از It remains to be seen برای تردید درباره آینده whether/how می‌آید، نه that.',
              ],
              ['what', 'اینجا جمله‌ی بعد کامل است و پرسش «آیا» مطرح است؛ پس whether.'],
              ['which', 'which برای انتخاب از میان گزینه‌هاست، نه «آیا».'],
            ],
            'هنوز باید دید آیا پیمان اصلاح‌شده سرمایه‌گذاران خارجی را جذب خواهد کرد یا نه.',
          ),
          g(
            'g3',
            '___, the joint venture fell well short of every target.',
            'Suffice it to say',
            [
              ['Suffices it to say', 'فعل suffice در این عبارت التزامی و ثابت است و s نمی‌گیرد.'],
              [
                'It suffices to say that',
                'در جای خالی پیش از ویرگول، عبارت ثابت Suffice it to say دقیق است.',
              ],
              [
                'There is little doubt',
                'There is little doubt با that به جمله‌ی بعد وصل می‌شود، نه با ویرگول.',
              ],
            ],
            'همین بس که سرمایه‌گذاری مشترک بسیار کمتر از همه‌ی اهداف ظاهر شد.',
          ),
          g(
            'g4',
            '___ that compliance costs hit smaller exporters hardest.',
            'There is little doubt',
            [
              [
                'It remains to be seen',
                'It remains to be seen با whether/how می‌آید و بیانگر تردید است، نه اطمینان.',
              ],
              [
                'There are little doubt',
                'doubt غیرقابل‌شمارش و مفرد است؛ پس There is، نه There are.',
              ],
              [
                'Suffice it to say whether',
                'Suffice it to say با that می‌آید و معنای خلاصه‌سازی دارد.',
              ],
            ],
            'تردید کمی وجود دارد که هزینه‌های انطباق بیشتر از همه به صادرکنندگان کوچک ضربه می‌زند.',
          ),
          g(
            'g5',
            'It is worth ___ that currency swings distorted the quarterly figures.',
            'bearing in mind',
            [
              [
                'to bear in mind',
                'بعد از It is worth همیشه فعل-ing می‌آید: worth bearing in mind.',
              ],
              ['bear in mind', 'بعد از worth شکل -ing لازم است، نه فعل ساده.'],
              ['borne in mind', 'اینجا ساختار معلوم با -ing است: worth bearing in mind.'],
            ],
            'باید در نظر داشت که نوسانات ارزی ارقام فصلی را تحریف کرد.',
          ),
          g(
            'g6',
            'It remains to be seen ___ emerging markets will absorb the new customs fees.',
            'how',
            [
              ['that', 'بعد از It remains to be seen، حرف ربط that نمی‌آید.'],
              [
                'about',
                'پیش از جمله‌ی کامل emerging markets will absorb، کلمه‌ی پرسشی how لازم است.',
              ],
              ['because', 'جمله به دنبال پاسخ «چگونه» است، نه بیان علت.'],
            ],
            'هنوز باید دید بازارهای نوظهور چگونه هزینه‌های گمرکی جدید را جذب خواهند کرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های گزارش و موضع‌گیری',
        'کلمه‌ها را مرتب کن تا جمله‌ی دقیق بسازی.',
        ['grammar', 'en-c11-impersonal-stance'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'سهام‌داران از هیئت‌مدیره اکیداً خواستند حسابرس مستقل منصوب کند.',
            [
              'Shareholders',
              'urged',
              'the',
              'board',
              'to',
              'appoint',
              'an',
              'independent',
              'auditor.',
            ],
            { extra: ['that'] },
          ),
          sent(
            's2',
            'هیئت‌مدیره به‌سرعت اتهام را رد و ابطال کرد.',
            ['The', 'board', 'swiftly', 'refuted', 'the', 'allegation.'],
            { extra: ['to'] },
          ),
          sent(
            's3',
            'هنوز باید دید آیا ادغام مؤثر خواهد بود یا نه.',
            ['It', 'remains', 'to', 'be', 'seen', 'whether', 'the', 'merger', 'will', 'work.'],
            { extra: ['that'] },
          ),
          sent(
            's4',
            'کاملاً منطقی است که هزینه‌ها بالا برود.',
            ['It', 'stands', 'to', 'reason', 'that', 'costs', 'will', 'rise.'],
            { extra: ['a'] },
          ),
          sent('s5', 'همین بس که داوری سه سال به درازا کشید.', [
            'Suffice',
            'it',
            'to',
            'say,',
            'the',
            'arbitration',
            'dragged',
            'on',
            'for',
            'three',
            'years.',
          ]),
          sent('s6', 'باید در نظر داشت که نوسانات ارزی ارقام را تحریف کرد.', [
            'It',
            'is',
            'worth',
            'bearing',
            'in',
            'mind',
            'that',
            'currency',
            'swings',
            'distorted',
            'the',
            'figures.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز گزارش و موضع‌گیری رسمی',
        'درست یا غلط؟',
        ['grammar', 'en-c11-reporting-verbs-c1'],
        2,
        2,
      ),
      {
        seconds: 55,
        statements: [
          tf('b1', 'جمله‌ی «Exporters urged the ministry to cut red tape.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «Exporters urged to cut red tape.» درست است.',
            false,
            'فعل urge به مفعول نیاز دارد: urged the ministry to cut.',
          ),
          tf(
            'b3',
            'جمله‌ی «It remains to be seen that the joint venture will succeed.» درست است.',
            false,
            'بعد از It remains to be seen باید whether یا کلمه‌ی پرسشی بیاید، نه that.',
          ),
          tf('b4', 'جمله‌ی «Suffice it to say, the talks broke down.» درست است.', true),
          tf(
            'b5',
            'جمله‌ی «The rivals alleged them of dumping goods.» درست است.',
            false,
            'می‌گوییم accused them of dumping یا alleged that they were dumping.',
          ),
          tf(
            'b6',
            'فعل «refute» یعنی با دلیل و مدرک ادعایی را رد و باطل کردن، نه صرفاً انکار کردن.',
            true,
          ),
          tf(
            'b7',
            'جمله‌ی «It stands to a reason that delays raise costs.» درست است.',
            false,
            'عبارت ثابت بدون a است: It stands to reason that …',
          ),
          tf('b8', 'جمله‌ی «Officials hinted at relaxing customs rules.» درست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'نشست مدیران درباره‌ی ادغام بین‌المللی',
        'با مشاور حقوقی درباره‌ی گزارش حسابرسی و بیانیه‌ی رسمی شرکت گفت‌وگو کن.',
        ['communication', 'international-business'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'boardroom',
            title: 'تنظیم بیانیه‌ی هیئت‌مدیره',
            emoji: '🌐',
            setting: 'پیش از نشست سهام‌داران با مشاور حقوقی درباره‌ی گزارش حسابرسی صحبت می‌کنی.',
            turns: [
              say(
                'Elena',
                'A rival conglomerate has accused our subsidiary of bypassing customs checks.',
                'یک شرکت خوشه‌ای رقیب، زیرمجموعه‌ی ما را به دور زدن بازرسی‌های گمرکی متهم کرده است.',
              ),
              you(
                'We have the signed clearances, so we can refute the allegation immediately.',
                [
                  'We have the signed clearances, so we can refute to comment immediately.',
                  'فعل refute با اسمِ ادعا می‌آید (refute an allegation)، نه با to + فعل.',
                ],
                [
                  'We have the signed clearances, so we can allege the allegation immediately.',
                  'allege یعنی ادعا مطرح کردن، نه رد و ابطال کردن اتهام.',
                ],
              ),
              say(
                'Elena',
                'Good. What about the slower turnaround at the port? Should we mention it?',
                'خوب است. درباره‌ی کندی ترخیص در بندر چطور؟ آیا باید اشاره‌ای به آن بکنیم؟',
              ),
              you(
                'We should concede that bottlenecks delayed shipments, while vowing to streamline compliance.',
                [
                  'We should concede bottlenecks to delay shipments, while urging to streamline compliance.',
                  'concede با that-clause می‌آید و urge بدون مفعول به کار نمی‌رود.',
                ],
                [
                  'We should boast that bottlenecks delayed shipments, while vowing streamlining compliance.',
                  'boast یعنی لاف زدن و بعد از vow مصدر با to می‌آید (vowing to streamline).',
                ],
              ),
              say(
                'Elena',
                'Do you think shareholders will back the cross-border merger next month?',
                'فکر می‌کنی سهام‌داران ماه آینده از ادغام فرامرزی حمایت کنند؟',
              ),
              you(
                'It remains to be seen whether the arbitration ruling arrives before the vote.',
                [
                  'It remains to be seen that the arbitration ruling arrives before the vote.',
                  'بعد از It remains to be seen باید whether بیاید، نه that.',
                ],
                [
                  'Suffices it to say whether the arbitration ruling arrives before the vote.',
                  'هم فعل suffice بدون s است و هم برای بیان تردید درباره آینده It remains to be seen whether درست است.',
                ],
              ),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta(
        'چالش: گزارش و موضع‌گیری رسمی',
        'واژه‌های تجارت بین‌الملل و ساختارهای گزارشی این درس را بسنج.',
        ['vocabulary', 'international-business'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'arbitration', 'داوری حقوقی بین‌المللی', [
            'انطباق با مقررات',
            'گمرک',
            'ادغام دو شرکت',
          ]),
          qs('c2', 'concede', 'ناچار پذیرفتن، اذعان کردن', ['لاف زدن', 'عهد کردن', 'تحریف کردن']),
          q('c3', 'Shareholders ___ the executive team to disclose the full audit.', 'urged', [
            'vowed',
            'conceded',
            'boasted',
          ]),
          q('c4', 'It remains to be seen ___ the merger will clear regulators.', 'whether', [
            'that',
            'which',
            'because',
          ]),
          q(
            'c5',
            '___, the joint venture never recovered from the tariff hike.',
            'Suffice it to say',
            ['Suffices it to say', 'It stands to a reason', 'It remains to be seen'],
          ),
          qs('c6', 'bottleneck', 'گلوگاه و مانع در زنجیره‌ی تأمین', [
            'شرکت زیرمجموعه',
            'حسابرس',
            'سهام‌دار',
          ]),
          q(
            'c7',
            'It is worth ___ that exchange-rate shifts distorted Q4 revenue.',
            'bearing in mind',
            ['to bear in mind', 'bear in mind', 'borne in mind'],
          ),
          q('c8', 'The firm ___ to cut customs turnaround times by thirty per cent.', 'vowed', [
            'urged',
            'alleged',
            'refuted',
          ]),
        ],
      },
    ),
  ],
};
