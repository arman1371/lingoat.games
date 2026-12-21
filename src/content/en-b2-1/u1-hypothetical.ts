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

const U = 'en-b2-1-hypothetical';

const decisionList = vocabList(U, 'تصمیم و دوراهی', [
  ['dilemma', 'دوراهی، موقعیت دشوار', '⚖️'],
  ['alternative', 'گزینه‌ی دیگر، جایگزین', '🔀'],
  ['weigh up', 'سبک‌سنگین کردن', '🤔'],
  ['hesitate', 'تردید کردن', '⏳'],
  ['reluctant', 'بی‌میل، مردد', '😬'],
  ['tempting', 'وسوسه‌کننده', '🍰'],
  ['gamble', 'ریسک کردن، قمار', '🎲'],
  ['make up your mind', 'تصمیم نهایی گرفتن', '✅'],
  ['commit', 'متعهد شدن', '🤝'],
  ['sacrifice', 'فدا کردن', '🕯️'],
  ['second thoughts', 'تردید بعد از تصمیم', '🔁'],
  ['in two minds', 'بین دو راه مردد', '↔️'],
]);

const whatIfList = vocabList(U, 'خیال و فرض', [
  ['hypothetical', 'فرضی', '💭'],
  ['envisage', 'تصور کردن', '📌'],
  ['scenario', 'سناریو، حالت پیش‌بینی‌شده', '🎬'],
  ['wishful thinking', 'خیال‌بافی', '☁️'],
  ['pipe dream', 'رؤیای دست‌نیافتنی', '💤'],
  ['turning point', 'نقطه‌ی عطف', '🧭'],
  ['fate', 'سرنوشت', '🧵'],
  ['coincidence', 'تصادف، اتفاق', '🎯'],
  ['in retrospect', 'در نگاه به گذشته', '🪞'],
  ['in an ideal world', 'در دنیای ایده‌آل', '🌈'],
  ['for better or worse', 'چه بهتر چه بدتر', '☯️'],
  ['speculate', 'حدس و گمان زدن', '🔮'],
]);

const all = [...decisionList, ...whatIfList];

export const hypothetical: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b2-1',
    order: 1,
    title: 'What if …?',
    subtitle: 'زبان فرضی: شرطی مختلط، wish و If only، I’d rather و It’s time',
    emoji: '🌀',
    goals: [
      'درباره‌ی تصمیم‌ها و دوراهی‌های زندگی حرف بزنم',
      'جمله‌ی شرطی مختلط بسازم (If I had …, I would … now)',
      'با wish و If only آرزو و گلایه را بیان کنم',
      'با I’d rather و It’s time ترجیح و «وقتش است» را بگویم',
    ],
    grammar: ['mixed conditionals', 'wish / if only + would', 'I’d rather, it’s time + past'],
    vocabFields: ['تصمیم و دوراهی', 'خیال و فرض'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'stress-decisions', {
      a: { title: 'تصمیم و دوراهی', description: 'تردید، وسوسه و انتخاب.', words: decisionList },
      b: { title: 'خیال و فرض', description: 'سناریو، سرنوشت و فرض.', words: whatIfList },
      listen: [
        'dilemma',
        'hesitate',
        'reluctant',
        'tempting',
        'hypothetical',
        'scenario',
        'fate',
        'coincidence',
      ],
      spell: [
        ['unscramble', 'dilemma', 'دوراهی', '⚖️'],
        ['unscramble', 'scenario', 'سناریو', '🎬'],
        ['type', 'hesitate', 'تردید کردن', '⏳'],
        ['type', 'sacrifice', 'فدا کردن', '🕯️'],
        ['type', 'envisage', 'تصور کردن', '📌'],
        ['type', 'fate', 'سرنوشت', '🧵'],
      ],
    }),

    activity(
      U,
      'sort-mixed',
      'sortit',
      meta(
        'علت در گذشته یا در حال؟',
        'کدام شرطی مختلط است: علتِ گذشته با نتیجه‌ی حال، یا برعکس؟',
        ['grammar', 'en-b21-mixed-conditionals'],
        1,
        3,
      ),
      {
        instruction: 'علت (بخش if) در گذشته بوده یا در حال است؟',
        buckets: [
          { id: 'pastpresent', label: 'علت گذشته، نتیجه حال', emoji: '⏮️' },
          { id: 'presentpast', label: 'حالت دائمی، نتیجه گذشته', emoji: '⏭️' },
        ],
        items: cards('c', [
          [
            'If I had taken that job, I would be rich now.',
            'pastpresent',
            'اگر آن شغل را قبول کرده بودم، الان پولدار بودم.',
          ],
          [
            'If she weren’t so shy, she would have spoken up.',
            'presentpast',
            'اگر این‌قدر کم‌رو نبود، حرفش را زده بود.',
          ],
          [
            'If we had saved more, we wouldn’t be worrying about money now.',
            'pastpresent',
            'اگر بیشتر پس‌انداز کرده بودیم، الان نگران پول نبودیم.',
          ],
          [
            'If he were more careful, he wouldn’t have broken the vase.',
            'presentpast',
            'اگر محتاط‌تر بود، گلدان را نمی‌شکست.',
          ],
          [
            'I wouldn’t be here if you hadn’t invited me.',
            'pastpresent',
            'اگر دعوتم نکرده بودی، الان اینجا نبودم.',
          ],
          [
            'If I spoke Spanish, I would have got the job in Madrid.',
            'presentpast',
            'اگر اسپانیایی بلد بودم، کار مادرید را گرفته بودم.',
          ],
          [
            'If they had listened to the advice, they would still have a business.',
            'pastpresent',
            'اگر به نصیحت گوش داده بودند، هنوز کسب‌وکار داشتند.',
          ],
          [
            'If she were a better driver, she wouldn’t have crashed.',
            'presentpast',
            'اگر راننده‌ی بهتری بود، تصادف نمی‌کرد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-mixed',
      'gapfill',
      meta(
        'شرطی مختلط',
        'شکل درست فعل را برای زمانِ علت و نتیجه انتخاب کن.',
        ['grammar', 'en-b21-mixed-conditionals'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'If I ___ harder at school, I would have a better job now.',
            'had studied',
            [
              [
                'studied',
                'علت مربوط به گذشته است (at school)؛ پس بعد از if باید had + اسم مفعول بیاید.',
              ],
              ['would study', 'بعد از if هرگز would نمی‌آید.'],
            ],
            'اگر در مدرسه بیشتر درس خوانده بودم، الان شغل بهتری داشتم.',
          ),
          g(
            'g2',
            'I would be rich now if I ___ that shop in 2010.',
            'had bought',
            [
              ['bought', 'سال ۲۰۱۰ گذشته است؛ برای شرط خیالی درباره‌ی گذشته had bought لازم است.'],
              ['would have bought', 'would have فقط در بخش نتیجه می‌آید، نه بعد از if.'],
            ],
            'اگر آن مغازه را در ۲۰۱۰ خریده بودم، الان پولدار بودم.',
          ),
          g(
            'g3',
            'She is impatient by nature. If she ___ more patient, she would have waited for us.',
            'were',
            [
              ['would be', 'بعد از if would نمی‌آید.'],
              ['will be', 'شرط خیالی است؛ بعد از if برای حالتِ فعلی past (were) می‌آید.'],
              ['is', 'برای شرط خیالی درباره‌ی حال باید were بگویی، نه is.'],
            ],
            'او ذاتاً بی‌حوصله است. اگر صبورتر بود، منتظر ما می‌ماند.',
          ),
          g(
            'g4',
            'If we hadn’t missed the flight, we ___ on the beach right now.',
            'would be lying',
            [
              [
                'would have been lying',
                'right now یعنی همین الان؛ نتیجه درباره‌ی حال است: would be lying.',
              ],
              ['will be lying', 'این شرط خیالی است؛ would لازم است، نه will.'],
            ],
            'اگر پرواز را از دست نداده بودیم، همین الان روی ساحل دراز کشیده بودیم.',
          ),
          g(
            'g5',
            'You ___ so tired today if you had gone to bed earlier.',
            'wouldn’t be',
            [
              ['wouldn’t have been', 'today یعنی حالا؛ نتیجه درباره‌ی حال است: wouldn’t be.'],
              ['won’t be', 'شرط خیالی است؛ would لازم است، نه will.'],
            ],
            'اگر زودتر خوابیده بودی، امروز این‌قدر خسته نبودی.',
          ),
          g(
            'g6',
            'If he were a better goalkeeper, we ___ that match yesterday.',
            'wouldn’t have lost',
            [
              ['wouldn’t lose', 'yesterday گذشته است؛ نتیجه باید would have + اسم مفعول باشد.'],
              ['hadn’t lost', 'had + اسم مفعول در بخش if می‌آید، نه در نتیجه.'],
            ],
            'اگر دروازه‌بان بهتری بود، دیروز آن بازی را نمی‌باختیم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-wish',
      'gapfill',
      meta(
        'wish و If only',
        'گلایه و آرزو درباره‌ی حال و آینده.',
        ['grammar', 'en-b21-wish-if-only'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I wish you ___ so loudly. I’m trying to concentrate.',
            'wouldn’t talk',
            [
              [
                'don’t talk',
                'بعد از wish حال ساده نمی‌آید؛ برای گلایه از رفتار کسی would می‌گوییم.',
              ],
              [
                'hadn’t talked',
                'had + اسم مفعول برای پشیمانی از گذشته است؛ اینجا گلایه از رفتار فعلی است.',
              ],
            ],
            'کاش این‌قدر بلند حرف نمی‌زدی. دارم سعی می‌کنم تمرکز کنم.',
          ),
          g(
            'g2',
            'If only it ___ raining! We want to go out.',
            'would stop',
            [
              ['stops', 'بعد از If only حال ساده نمی‌آید؛ برای آرزوی تغییر would می‌گوییم.'],
              ['will stop', 'will بعد از wish و If only نمی‌آید؛ شکل would است.'],
              [
                'had stopped',
                'had stopped یعنی کاش در گذشته بند آمده بود؛ اینجا آرزو درباره‌ی حال است.',
              ],
            ],
            'ای کاش باران بند می‌آمد! می‌خواهیم بیرون برویم.',
          ),
          g(
            'g3',
            'I wish I ___ a car. Then I could drive to work.',
            'had',
            [
              ['have', 'برای آرزوی خلاف واقعیتِ حال، بعد از wish گذشته می‌آید: had.'],
              [
                'would have',
                'would برای آرزوی تغییر رفتار دیگران است؛ برای داشتن چیزی had می‌گوییم.',
              ],
              ['had had', 'had had برای پشیمانی گذشته است؛ اینجا درباره‌ی حال حرف می‌زنیم.'],
            ],
            'کاش ماشین داشتم. آن‌وقت می‌توانستم با آن سر کار بروم.',
          ),
          g(
            'g4',
            'I wish I ___ that email. Now my boss is furious.',
            'hadn’t sent',
            [
              ['didn’t send', 'کار انجام شده است؛ برای پشیمانی از گذشته had + اسم مفعول لازم است.'],
              ['wouldn’t send', 'would برای آرزوی تغییر در آینده است؛ ایمیل فرستاده شده است.'],
              ['don’t send', 'بعد از wish حال ساده نمی‌آید.'],
            ],
            'کاش آن ایمیل را نفرستاده بودم. حالا رئیسم عصبانی است.',
          ),
          g(
            'g5',
            'If only I ___ the answer! I can’t remember it.',
            'knew',
            [
              ['know', 'بعد از If only برای حالِ خیالی past می‌آید: knew.'],
              ['would know', 'know فعل حالتی است؛ would برای آرزوی تغییر رفتار است.'],
              [
                'had known',
                'had known برای پشیمانی گذشته است؛ اینجا درباره‌ی همین لحظه حرف می‌زنیم.',
              ],
            ],
            'ای کاش جواب را می‌دانستم! یادم نمی‌آید.',
          ),
          g(
            'g6',
            'I wish I ___ speak French. Everyone here does.',
            'could',
            [
              ['can', 'بعد از wish شکل can نمی‌آید؛ برای توانایی could می‌گوییم.'],
              ['would', 'would توانایی نشان نمی‌دهد؛ could لازم است.'],
              ['will', 'will بعد از wish نمی‌آید.'],
            ],
            'کاش می‌توانستم فرانسوی حرف بزنم. همه‌ی اینجا بلدند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-rather',
      'gapfill',
      meta(
        'I’d rather و It’s time',
        'بعد از این عبارت‌ها گذشته‌ی ساده یا فعل ساده می‌آید.',
        ['grammar', 'en-b21-would-rather'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'It’s time we ___ home. It’s very late.',
            'went',
            [
              ['go', 'بعد از It’s time + فاعل، گذشته‌ی ساده می‌آید: It’s time we went.'],
              ['will go', 'بعد از It’s time + فاعل will نمی‌آید؛ گذشته‌ی ساده لازم است.'],
              ['had gone', 'had gone لازم نیست؛ معنی حال دارد و گذشته‌ی ساده کافی است.'],
            ],
            'وقتش است برویم خانه. خیلی دیر شده.',
          ),
          g(
            'g2',
            'Please, I’d rather you ___ smoke in here.',
            'didn’t',
            [
              [
                'don’t',
                'بعد از I’d rather + فاعل دوم، گذشته‌ی ساده می‌آید: I’d rather you didn’t.',
              ],
              ['won’t', 'بعد از I’d rather + فاعل دوم will نمی‌آید.'],
              ['hadn’t', 'hadn’t باید بعد از آن اسم مفعول بیاید؛ اینجا فعل ساده (smoke) داریم.'],
            ],
            'لطفاً، ترجیح می‌دهم اینجا سیگار نکشید.',
          ),
          g(
            'g3',
            'Would you rather ___ at home or go out tonight?',
            'stay',
            [
              ['to stay', 'بعد از would rather فعل ساده می‌آید، بدون to.'],
              ['staying', 'بعد از would rather -ing نمی‌آید؛ فعل ساده لازم است.'],
              ['stayed', 'وقتی فاعل یکی است بعد از would rather فعل ساده می‌آید.'],
            ],
            'ترجیح می‌دهی امشب خانه بمانی یا بیرون بروی؟',
          ),
          g(
            'g4',
            'I’d rather ___ than wait in a queue.',
            'walk',
            [
              ['to walk', 'بعد از would rather فعل ساده می‌آید، بدون to.'],
              ['walking', 'بعد از would rather فعل ساده می‌آید، نه -ing.'],
              ['walked', 'وقتی فاعل یکی است بعد از would rather فعل ساده می‌آید.'],
            ],
            'ترجیح می‌دهم پیاده بروم تا در صف بایستم.',
          ),
          g(
            'g5',
            'She’d rather her son ___ medicine, but he wants to be an actor.',
            'studied',
            [
              ['study', 'وقتی فاعل جمله‌ی دوم فرق دارد، بعد از would rather گذشته‌ی ساده می‌آید.'],
              ['studying', 'بعد از would rather + فاعل جدید گذشته‌ی ساده لازم است.'],
              ['to study', 'بعد از would rather نه to، بلکه گذشته‌ی ساده (با فاعل جدید) می‌آید.'],
            ],
            'ترجیح می‌دهد پسرش پزشکی بخواند، ولی او می‌خواهد بازیگر شود.',
          ),
          g(
            'g6',
            'It’s about time you ___ your room!',
            'tidied',
            [
              ['tidy', 'بعد از It’s about time + فاعل گذشته‌ی ساده می‌آید.'],
              ['will tidy', 'بعد از It’s about time + فاعل will نمی‌آید.'],
              [
                'to tidy',
                'اگر فاعل را بگویی گذشته‌ی ساده می‌آید؛ to فقط در It’s time to tidy می‌آید.',
              ],
            ],
            'دیگر وقتش است اتاقت را مرتب کنی!',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های فرضی',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b21-mixed-conditionals'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'اگر آن شغل را قبول کرده بودم، الان در لندن زندگی می‌کردم.', [
            'If',
            'I',
            'had',
            'accepted',
            'that',
            'job,',
            'I',
            'would',
            'be',
            'living',
            'in',
            'London',
            'now.',
          ]),
          sent('s2', 'اگر او این‌قدر کم‌رو نبود، دوستان بیشتری پیدا کرده بود.', [
            'If',
            'she',
            'weren’t',
            'so',
            'shy,',
            'she',
            'would',
            'have',
            'made',
            'more',
            'friends.',
          ]),
          sent(
            's3',
            'کاش چتر آورده بودم.',
            ['I', 'wish', 'I', 'had', 'brought', 'an', 'umbrella.'],
            {
              extra: ['would'],
            },
          ),
          sent('s4', 'کاش همسایه‌ها این‌قدر سروصدا نمی‌کردند.', [
            'I',
            'wish',
            'the',
            'neighbours',
            'wouldn’t',
            'make',
            'so',
            'much',
            'noise.',
          ]),
          sent(
            's5',
            'ترجیح می‌دهم امروز بیرون نرویم.',
            ['I’d', 'rather', 'we', 'didn’t', 'go', 'out', 'today.'],
            {
              extra: ['don’t'],
            },
          ),
          sent(
            's6',
            'وقتش است که تصمیم بگیری.',
            ['It’s', 'time', 'you', 'made', 'a', 'decision.'],
            {
              extra: ['make'],
            },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زبان فرضی', 'درست یا غلط؟', ['grammar', 'en-b21-wish-if-only'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «If I had left earlier, I would be at the station now.» درست است.',
            true,
          ),
          tf(
            'b2',
            'جمله‌ی «If I would have left earlier, I would be at the station now.» درست است.',
            false,
            'بعد از if would نمی‌آید: If I had left earlier.',
          ),
          tf('b3', 'جمله‌ی «I wish I knew the answer.» یعنی الان جواب را نمی‌دانم.', true),
          tf(
            'b4',
            'جمله‌ی «I wish I would know the answer.» درست است.',
            false,
            'would برای تغییر رفتار دیگران است؛ برای دانستن می‌گوییم I wish I knew.',
          ),
          tf('b5', 'جمله‌ی «It’s time we left.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «It’s time we will leave.» درست است.',
            false,
            'بعد از It’s time + فاعل گذشته‌ی ساده می‌آید: It’s time we left.',
          ),
          tf('b7', 'جمله‌ی «I’d rather you stayed.» یعنی ترجیح می‌دهم تو بمانی.', true),
          tf('b8', 'جمله‌ی «I wish it would stop raining.» گلایه از باران را نشان می‌دهد.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'اگر آن موقع …',
        'درباره‌ی انتخاب‌های زندگی‌ات حرف بزن.',
        ['communication', 'stress-decisions'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'career-what-if',
            title: 'اگر آن پیشنهاد را قبول کرده بودم',
            emoji: '🌀',
            setting: 'دوستت می‌پرسد اگر زندگی‌ات جور دیگری بود چه می‌شد.',
            turns: [
              say(
                'Maya',
                'Do you ever wonder what your life would be like if you had moved abroad?',
                'گاهی فکر می‌کنی اگر به خارج می‌رفتی زندگی‌ات چه شکلی می‌شد؟',
              ),
              you(
                'All the time. If I had accepted that offer in Dubai, I would be living there now.',
                [
                  'All the time. If I accepted that offer in Dubai, I would be living there now.',
                  'علت در گذشته بوده، پس باید If I had accepted بگویی.',
                ],
                [
                  'All the time. If I had accepted that offer in Dubai, I would have lived there now.',
                  'now یعنی حال: نتیجه would be living است، نه would have lived.',
                ],
              ),
              say('Maya', 'Do you regret it?', 'پشیمانی؟'),
              you(
                'Not really. I wish I had more free time, though.',
                [
                  'Not really. I wish I would have more free time, though.',
                  'برای داشتن چیزی بعد از wish گذشته می‌آید: I wish I had.',
                ],
                [
                  'Not really. I wish I have more free time, though.',
                  'بعد از wish حال ساده نمی‌آید؛ I wish I had.',
                ],
              ),
              say(
                'Maya',
                'It’s time you took a proper holiday!',
                'وقتش است یک مرخصی درست‌وحسابی بگیری!',
              ),
              you(
                'You’re right. I’d rather go somewhere warm.',
                [
                  'You’re right. I’d rather to go somewhere warm.',
                  'بعد از would rather فعل ساده می‌آید، بدون to.',
                ],
                [
                  'You’re right. I’d rather going somewhere warm.',
                  'بعد از would rather فعل ساده می‌آید، نه -ing.',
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
        'چالش: زبان فرضی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'stress-decisions'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'dilemma', 'دوراهی', ['فرصت دوباره', 'سرنوشت', 'سناریو']),
          qs('c2', 'hesitate', 'تردید کردن', ['فدا کردن', 'فرض کردن', 'حدس زدن']),
          q('c3', 'If I had taken the job, I ___ rich now.', 'would be', [
            'would have been',
            'will be',
            'had been',
          ]),
          q('c4', 'I wish my neighbours ___ their music down. It’s too loud.', 'would turn', [
            'will turn',
            'turn',
            'are turning',
          ]),
          q('c5', 'Which sentence is correct?', 'It’s time we started.', [
            'It’s time we will start.',
            'It’s time we to start.',
            'It’s time we starting.',
          ]),
          q('c6', 'I’d rather you ___ me the truth from now on.', 'told', [
            'tell',
            'would tell',
            'had told',
          ]),
          qs('c7', 'turning point', 'نقطه‌ی عطف', ['تصادف', 'خیال‌بافی', 'تردید بعد از تصمیم']),
          q('c8', 'If I were braver, I ___ that speech yesterday.', 'would have given', [
            'would give',
            'had given',
            'will give',
          ]),
        ],
      },
    ),
  ],
};
