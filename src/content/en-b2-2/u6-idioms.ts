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

const U = 'en-b2-2-idioms';

const businessList = vocabList(U, 'اصطلاح‌های کار و تجارت', [
  ['cut corners', 'کار را سرسری انجام دادن', '✂️'],
  ['on the same page', 'هم‌نظر، هم‌فکر', '📄'],
  ['back to the drawing board', 'دوباره از اول', '📐'],
  ['ballpark figure', 'رقم تقریبی', '⚾'],
  ['raise the bar', 'سطح انتظار را بالا بردن', '🏋️'],
  ['in the red', 'در زیان، بدهکار', '🔴'],
  ['touch base', 'تماس گرفتن و هماهنگ کردن', '☎️'],
  ['move the goalposts', 'وسط بازی قانون را عوض کردن', '🥅'],
  ['think outside the box', 'خارج از چارچوب فکر کردن', '📦'],
  ['learn the ropes', 'اصول کار را یاد گرفتن', '🪢'],
  ['get the ball rolling', 'کار را شروع کردن', '🎳'],
  ['jump on the bandwagon', 'به موج پیوستن', '🚂'],
]);

const emotionList = vocabList(U, 'اصطلاح‌های احساس و زندگی', [
  ['over the moon', 'بی‌نهایت خوشحال', '🌙'],
  ['under the weather', 'کسل، کمی ناخوش', '🌧️'],
  ['on edge', 'مضطرب، بی‌قرار', '😬'],
  ['at the end of my tether', 'طاقتم تمام شده', '🪢'],
  ['a blessing in disguise', 'نعمت پنهان', '🎁'],
  ['the elephant in the room', 'مسئله‌ی بدیهی که کسی نمی‌گوید', '🐘'],
  ['the tip of the iceberg', 'نوک کوه یخ', '🧊'],
  ['a double-edged sword', 'شمشیر دولبه', '⚔️'],
  ['a drop in the ocean', 'قطره‌ای در دریا', '💧'],
  ['break the ice', 'یخ را شکستن', '🔨'],
  ['a storm in a teacup', 'جنجال برای هیچ', '🫖'],
  ['bite the bullet', 'سختی را به جان خریدن', '💥'],
]);

const all = [...businessList, ...emotionList];

export const idioms: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-2',
    order: 6,
    title: 'Break the ice',
    subtitle: 'اصطلاح‌ها و ترکیب‌های ثابت: کار و تجارت، احساس و جامعه، collocation پیشرفته',
    emoji: '🧊',
    goals: [
      'اصطلاح‌های رایج کار و تجارت را بفهمم',
      'اصطلاح‌های احساس و زندگی را درست به کار ببرم',
      'ترکیب‌های ثابت فعل + اسم را بشناسم (reach a consensus)',
      'ترکیب قید + صفت را درست انتخاب کنم (bitterly disappointed)',
    ],
    grammar: ['idioms and fixed expressions', 'advanced collocations'],
    vocabFields: ['اصطلاح‌های کار و تجارت', 'اصطلاح‌های احساس و زندگی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'feelings-judgements', {
      a: {
        title: 'اصطلاح‌های کار و تجارت',
        description: 'عبارت‌هایی که در محل کار زیاد می‌شنوی.',
        words: businessList,
      },
      b: {
        title: 'اصطلاح‌های احساس و زندگی',
        description: 'اصطلاح‌هایی برای حال و روز و موقعیت‌ها.',
        words: emotionList,
      },
      listen: [
        'cut corners',
        'on the same page',
        'ballpark figure',
        'in the red',
        'over the moon',
        'on edge',
        'break the ice',
        'bite the bullet',
      ],
      spell: [
        ['unscramble', 'bandwagon', 'گاری موج؛ به موج پیوستن', '🚂'],
        ['unscramble', 'goalposts', 'تیرهای دروازه', '🥅'],
        ['type', 'tether', 'بند، طناب (در at the end of my tether)', '🪢'],
        ['type', 'iceberg', 'کوه یخ', '🧊'],
        ['type', 'teacup', 'فنجان چای', '🫖'],
        ['type', 'ballpark', 'تقریبی؛ میدان بیسبال', '⚾'],
      ],
    }),

    activity(
      U,
      'sort-idioms',
      'sortit',
      meta(
        'کار یا احساس؟',
        'اصطلاح درباره‌ی محل کار است یا احساس و زندگی؟',
        ['grammar', 'en-b22-idioms'],
        1,
        3,
      ),
      {
        instruction: 'این اصطلاح در کدام حوزه به کار می‌رود؟',
        buckets: [
          { id: 'business', label: 'کار و تجارت', emoji: '💼' },
          { id: 'life', label: 'احساس و زندگی', emoji: '💭' },
        ],
        items: cards('c', [
          [
            'We need to touch base before the launch.',
            'business',
            'قبل از راه‌اندازی باید هماهنگ کنیم.',
          ],
          ['I’m over the moon about the news!', 'life', 'از این خبر بی‌نهایت خوشحالم!'],
          [
            'The firm has been in the red for two years.',
            'business',
            'شرکت دو سال است در زیان است.',
          ],
          ['He was on edge all day.', 'life', 'او تمام روز مضطرب بود.'],
          [
            'It’s back to the drawing board for the design team.',
            'business',
            'تیم طراحی باید از نو شروع کند.',
          ],
          ['I’m at the end of my tether with this noise.', 'life', 'از این سروصدا طاقتم تمام شده.'],
          [
            'She cut corners to finish early.',
            'business',
            'او برای زودتر تمام کردن کار را سرسری انجام داد.',
          ],
          ['I’ve been under the weather all week.', 'life', 'تمام هفته کسل بوده‌ام.'],
          ['Let’s get the ball rolling.', 'business', 'بیایید کار را شروع کنیم.'],
          [
            'Losing that job was a blessing in disguise.',
            'life',
            'از دست دادن آن کار نعمتی پنهان بود.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-idiom',
      'gapfill',
      meta(
        'اصطلاح را کامل کن',
        'کلمه‌ی جاافتاده‌ی اصطلاح را انتخاب کن.',
        ['grammar', 'en-b22-idioms'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'We need to think outside the ___ to solve this problem.',
            'box',
            [
              ['frame', 'اصطلاح ثابت think outside the box است.'],
              ['square', 'اصطلاح ثابت think outside the box است.'],
              ['window', 'اصطلاح ثابت think outside the box است.'],
            ],
            'برای حل این مسئله باید خارج از چارچوب فکر کنیم.',
          ),
          g(
            'g2',
            'Nobody mentions his salary, but it’s the elephant in the ___.',
            'room',
            [
              ['house', 'اصطلاح ثابت the elephant in the room است.'],
              ['hall', 'اصطلاح ثابت the elephant in the room است.'],
              ['corner', 'اصطلاح ثابت the elephant in the room است.'],
            ],
            'کسی از حقوقش حرف نمی‌زند، ولی مسئله‌ی بدیهیِ ناگفته همین است.',
          ),
          g(
            'g3',
            'These complaints are just the tip of the ___.',
            'iceberg',
            [
              ['mountain', 'اصطلاح ثابت the tip of the iceberg است.'],
              ['glacier', 'اصطلاح ثابت the tip of the iceberg است.'],
              ['snow', 'اصطلاح ثابت the tip of the iceberg است.'],
            ],
            'این شکایت‌ها فقط نوک کوه یخ است.',
          ),
          g(
            'g4',
            'Fame is a double-edged ___: you gain influence but lose privacy.',
            'sword',
            [
              ['knife', 'اصطلاح ثابت a double-edged sword است.'],
              ['blade', 'اصطلاح ثابت a double-edged sword است.'],
              ['axe', 'اصطلاح ثابت a double-edged sword است.'],
            ],
            'شهرت شمشیر دولبه است: نفوذ می‌گیری ولی حریم خصوصی را از دست می‌دهی.',
          ),
          g(
            'g5',
            'Don’t make a fuss; it’s only a storm in a ___.',
            'teacup',
            [
              ['bucket', 'اصطلاح ثابت a storm in a teacup است.'],
              ['glass', 'اصطلاح ثابت a storm in a teacup است.'],
              ['kettle', 'اصطلاح ثابت a storm in a teacup است.'],
            ],
            'جنجال نکن؛ فقط یک بحث بی‌اهمیت است.',
          ),
          g(
            'g6',
            'I hate speaking in public, but I’ll just have to bite the ___.',
            'bullet',
            [
              ['pill', 'اصطلاح ثابت bite the bullet است.'],
              ['bomb', 'اصطلاح ثابت bite the bullet است.'],
              ['bone', 'اصطلاح ثابت bite the bullet است.'],
            ],
            'از سخنرانی متنفرم، ولی باید سختی‌اش را به جان بخرم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-collocation',
      'gapfill',
      meta(
        'همنشینی واژه‌ها',
        'کلمه‌ای را انتخاب کن که با آن هم‌نشین می‌شود.',
        ['grammar', 'en-b22-advanced-collocations'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She was ___ disappointed by the result.',
            'bitterly',
            [
              ['strongly', 'با disappointed قید bitterly یا deeply می‌آید، نه strongly.'],
              ['heavily', 'heavily با disappointed هم‌نشین نیست.'],
              ['highly', 'highly با صفت‌هایی مثل recommended می‌آید.'],
            ],
            'او از نتیجه به‌شدت ناامید شد.',
          ),
          g(
            'g2',
            'After long talks, the two sides finally ___ a consensus.',
            'reached',
            [
              ['arrived', 'با consensus فعل reach / come to می‌آید، نه arrive.'],
              ['made', 'make با consensus هم‌نشین نیست.'],
              ['took', 'take با consensus هم‌نشین نیست.'],
            ],
            'بعد از مذاکره‌ی طولانی، دو طرف سرانجام به اجماع رسیدند.',
          ),
          g(
            'g3',
            'The new law will ___ about major changes in the industry.',
            'bring',
            [
              ['make', 'برای این ترکیب فعل bring about می‌گوییم.'],
              ['give', 'give about ترکیب نیست؛ bring about.'],
              ['take', 'take about ترکیب نیست؛ bring about.'],
            ],
            'قانون جدید تغییرات بزرگی در صنعت ایجاد خواهد کرد.',
          ),
          g(
            'g4',
            'Rising sea levels ___ a serious threat to coastal towns.',
            'pose',
            [
              ['make', 'با threat به معنی «خطر» فعل pose می‌آید.'],
              ['put', 'put a threat این معنی را نمی‌دهد؛ pose a threat.'],
              ['do', 'do با threat هم‌نشین نیست.'],
            ],
            'بالا آمدن سطح دریا خطر جدی برای شهرهای ساحلی ایجاد می‌کند.',
          ),
          g(
            'g5',
            'The company is ___ competitive in the global market.',
            'fiercely',
            [
              ['strongly', 'با competitive قید fiercely می‌آید.'],
              ['hardly', 'hardly یعنی «به‌ندرت» و معنی را عوض می‌کند.'],
              ['heavily', 'heavily با competitive هم‌نشین نیست.'],
            ],
            'شرکت در بازار جهانی به‌شدت رقابتی است.',
          ),
          g(
            'g6',
            'Experts ___ a clear conclusion from the data.',
            'drew',
            [
              ['made', 'با conclusion فعل draw یا reach می‌آید، نه make.'],
              ['took', 'take با conclusion هم‌نشین نیست.'],
              ['did', 'do با conclusion هم‌نشین نیست.'],
            ],
            'کارشناسان از داده‌ها نتیجه‌ی روشنی گرفتند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('اصطلاح‌ها در جمله', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b22-idioms'], 2, 4),
      {
        items: [
          sent('s1', 'قبل از راه‌اندازی باید هماهنگ کنیم.', [
            'We',
            'should',
            'touch',
            'base',
            'before',
            'the',
            'launch.',
          ]),
          sent('s2', 'ما همه هم‌نظر هستیم.', ['We', 'are', 'all', 'on', 'the', 'same', 'page.']),
          sent('s3', 'شغل جدید در عمل نعمتی پنهان بود.', [
            'The',
            'new',
            'job',
            'turned',
            'out',
            'to',
            'be',
            'a',
            'blessing',
            'in',
            'disguise.',
          ]),
          sent('s4', 'این شکایت‌ها فقط نوک کوه یخ است.', [
            'These',
            'complaints',
            'are',
            'just',
            'the',
            'tip',
            'of',
            'the',
            'iceberg.',
          ]),
          sent('s5', 'او از نتیجه عمیقاً ناامید شد.', [
            'She',
            'was',
            'deeply',
            'disappointed',
            'by',
            'the',
            'result.',
          ]),
          sent('s6', 'قانون جدید تغییرات بزرگی ایجاد می‌کند.', [
            'The',
            'new',
            'law',
            'will',
            'bring',
            'about',
            'major',
            'changes.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز اصطلاح', 'درست یا غلط؟', ['grammar', 'en-b22-idioms'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf('b1', 'اصطلاح over the moon یعنی «بی‌نهایت خوشحال».', true),
          tf(
            'b2',
            'اصطلاح under the weather یعنی «بسیار خوشحال».',
            false,
            'under the weather یعنی «کسل و کمی بیمار».',
          ),
          tf('b3', 'اصطلاح back to the drawing board یعنی «دوباره از اول شروع کردن».', true),
          tf(
            'b4',
            'اصطلاح in the red یعنی «سودآور».',
            false,
            'in the red یعنی «در زیان یا بدهکار».',
          ),
          tf(
            'b5',
            'ترکیب «strongly disappointed» همنشینی طبیعی است.',
            false,
            'با disappointed قیدهای bitterly و deeply هم‌نشین‌اند.',
          ),
          tf('b6', 'ترکیب «pose a threat» همنشینی طبیعی است.', true),
          tf(
            'b7',
            'در انگلیسی می‌گوییم «make a conclusion».',
            false,
            'عبارت طبیعی draw a conclusion یا reach a conclusion است.',
          ),
          tf('b8', 'اصطلاح a storm in a teacup یعنی «جنجال بزرگ برای چیز کوچک».', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'بعد از رد شدن پیشنهاد',
        'با اصطلاح‌ها حرف بزن.',
        ['communication', 'feelings-judgements'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'rejected-pitch',
            title: 'رد شدن پیشنهاد',
            emoji: '📉',
            setting: 'مشتری پیشنهاد تیم را رد کرده و با همکارت حرف می‌زنی.',
            turns: [
              say('Maya', 'The client rejected our proposal.', 'مشتری پیشنهاد ما را رد کرد.'),
              you(
                'Back to the drawing board, then.',
                ['Back to the drawing table, then.', 'اصطلاح ثابت back to the drawing board است.'],
                ['Back at the drawing board, then.', 'اصطلاح ثابت back to the drawing board است.'],
              ),
              say('Maya', 'Honestly, I’m at the end of my tether.', 'راستش طاقتم تمام شده.'),
              you(
                'Take a break. We can touch base tomorrow.',
                [
                  'Take a break. We can touch the base tomorrow.',
                  'عبارت ثابت touch base بدون the است.',
                ],
                [
                  'Take a break. We can touch bases of tomorrow.',
                  'عبارت ثابت touch base است و of اضافه است.',
                ],
              ),
              say(
                'Maya',
                'Maybe losing this client is a blessing in disguise.',
                'شاید از دست دادن این مشتری نعمتی پنهان باشد.',
              ),
              you(
                'It might be. Let’s think outside the box next time.',
                [
                  'It might be. Let’s think outside the room next time.',
                  'اصطلاح ثابت think outside the box است.',
                ],
                [
                  'It might be. Let’s think inside the box next time.',
                  'برای خلاقیت outside the box می‌گوییم، نه inside.',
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
        'چالش: اصطلاح‌ها',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'feelings-judgements'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'on edge', 'مضطرب', ['خوشحال', 'ناخوش', 'همفکر']),
          qs('c2', 'ballpark figure', 'رقم تقریبی', ['رقم دقیق', 'سود خالص', 'قیمت نهایی']),
          q('c3', 'The company is ___ the red and needs urgent investment.', 'in', [
            'on',
            'at',
            'under',
          ]),
          q('c4', 'It’s only a ___ in the ocean compared to what we need.', 'drop', [
            'bit',
            'wave',
            'piece',
          ]),
          q('c5', 'They managed to ___ an agreement after weeks of talks.', 'reach', [
            'arrive',
            'do',
            'become',
          ]),
          qs('c6', 'learn the ropes', 'اصول کار را یاد گرفتن', [
            'طناب‌بازی کردن',
            'دور زدن',
            'کار را رها کردن',
          ]),
          q('c7', 'She was ___ delighted with her results.', 'absolutely', [
            'strongly',
            'heavily',
            'hardly',
          ]),
          q('c8', 'To ___ the ice at a party, ask a simple question.', 'break', [
            'crack',
            'cut',
            'melt',
          ]),
        ],
      },
    ),
  ],
};
