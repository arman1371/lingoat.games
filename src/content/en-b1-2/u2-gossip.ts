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

const U = 'en-b1-2-gossip';

const verbList = vocabList(U, 'فعل‌های گزارش', [
  ['announce', 'اعلام کردن', '📣'],
  ['admit', 'پذیرفتن، اعتراف به اشتباه', '🙋'],
  ['claim', 'ادعا کردن', '☝️'],
  ['deny', 'انکار کردن', '🙅'],
  ['insist', 'اصرار کردن', '✊'],
  ['warn', 'هشدار دادن', '⚠️'],
  ['mention', 'اشاره کردن', '💬'],
  ['reply', 'پاسخ دادن', '↩️'],
  ['reveal', 'فاش کردن', '🔓'],
  ['confess', 'اقرار کردن', '😰'],
  ['predict', 'پیش‌بینی کردن', '🔮'],
  ['add', 'اضافه کردن (به حرف)', '➕'],
]);

const gossipList = vocabList(U, 'خبر و شایعه', [
  ['gossip', 'شایعه‌پراکنی، سخن‌چینی', '🗣️'],
  ['secret', 'راز', '🤐'],
  ['truth', 'حقیقت', '✔️'],
  ['lie', 'دروغ', '🤥'],
  ['statement', 'بیانیه', '📄'],
  ['source', 'منبع', '🔗'],
  ['spokesperson', 'سخنگو', '🎙️'],
  ['quote', 'نقل‌قول', '❝'],
  ['editor', 'سردبیر', '✍️'],
  ['confirm', 'تأیید کردن', '✅'],
  ['scandal', 'رسوایی', '😱'],
  ['witness', 'شاهد', '👀'],
]);

const all = [...verbList, ...gossipList];

export const gossip: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 2,
    title: 'He said that …',
    subtitle: 'خبر و شایعه: نقل‌قول غیرمستقیم، say و tell',
    emoji: '🗣️',
    goals: [
      'حرف دیگران را غیرمستقیم نقل کنم',
      'زمان فعل، ضمیر و قید زمان را در نقل‌قول درست تغییر بدهم',
      'بین say و tell فرق بگذارم',
    ],
    grammar: ['reported statements', 'tense backshift', 'say / tell', 'time and place words'],
    vocabFields: ['فعل‌های گزارش', 'خبر و شایعه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'language-communication', {
      a: { title: 'فعل‌های گزارش', description: 'اعلام، انکار و هشدار.', words: verbList },
      b: { title: 'خبر و شایعه', description: 'راز، منبع و رسوایی.', words: gossipList },
      listen: ['announce', 'admit', 'deny', 'warn', 'gossip', 'secret', 'truth', 'scandal'],
      spell: [
        ['unscramble', 'announce', 'اعلام کردن', '📣'],
        ['unscramble', 'witness', 'شاهد', '👀'],
        ['type', 'secret', 'راز', '🤐'],
        ['type', 'truth', 'حقیقت', '✔️'],
        ['type', 'deny', 'انکار کردن', '🙅'],
        ['type', 'reply', 'پاسخ دادن', '↩️'],
      ],
    }),

    activity(
      U,
      'sort-reported',
      'sortit',
      meta(
        'مستقیم یا غیرمستقیم؟',
        'جمله حرف اصلی است یا نقل غیرمستقیم؟',
        ['grammar', 'en-b12-reported-statements'],
        1,
        3,
      ),
      {
        instruction: 'این جمله نقل‌قول مستقیم است یا غیرمستقیم؟',
        buckets: [
          { id: 'direct', label: 'مستقیم', emoji: '❝' },
          { id: 'reported', label: 'غیرمستقیم', emoji: '📝' },
        ],
        items: cards('c', [
          ['She said, “I am tired.”', 'direct', 'او گفت: «من خسته‌ام.»'],
          ['She said that she was tired.', 'reported', 'او گفت که خسته است.'],
          ['He told me, “I will call you.”', 'direct', 'او به من گفت: «به تو زنگ می‌زنم.»'],
          ['He told me that he would call me.', 'reported', 'او به من گفت که به من زنگ می‌زند.'],
          ['They said, “We have finished.”', 'direct', 'آن‌ها گفتند: «تمام کرده‌ایم.»'],
          ['They said that they had finished.', 'reported', 'آن‌ها گفتند که تمام کرده‌اند.'],
          ['Tom said, “I lost my keys.”', 'direct', 'تام گفت: «کلیدهایم را گم کردم.»'],
          [
            'Tom said that he had lost his keys.',
            'reported',
            'تام گفت که کلیدهایش را گم کرده بود.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-backshift',
      'gapfill',
      meta(
        'یک قدم به عقب',
        'زمان و ضمیر را در نقل غیرمستقیم کامل کن.',
        ['grammar', 'en-b12-reported-statements'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'Anna said, “I’m tired today.” → Anna said that she ___ tired that day.',
            'was',
            [
              ['is', 'با that day (همان روز) زمان گذشته لازم است: am → was.'],
              ['were', 'فاعل she است؛ برای او was می‌آید، نه were.'],
            ],
            'آنا گفت که آن روز خسته بود.',
          ),
          g(
            'g2',
            'Tom said, “I will call you tomorrow.” → Tom said that he ___ call me the next day.',
            'would',
            [
              ['will', 'در نقل غیرمستقیم بعد از said، will به would تبدیل می‌شود.'],
              ['was', 'was نمی‌تواند پیش از call بیاید؛ آینده در گذشته با would ساخته می‌شود.'],
            ],
            'تام گفت که روز بعد به من زنگ می‌زند.',
          ),
          g(
            'g3',
            'Kate said, “I’ve lost my phone.” → Kate said that she ___ her phone.',
            'had lost',
            [
              [
                'would lose',
                'would lose یعنی «گم خواهد کرد»؛ حال کامل در نقل غیرمستقیم به had + اسم مفعول می‌رود.',
              ],
              ['was losing', 'was losing یعنی «داشت گم می‌کرد»؛ I’ve lost → she had lost.'],
            ],
            'کیت گفت که گوشی‌اش را گم کرده بود.',
          ),
          g(
            'g4',
            'Sam said, “I can’t come tomorrow.” → Sam said that he ___ come the next day.',
            'couldn’t',
            [
              ['can’t', 'با the next day زمان گذشته لازم است: can’t → couldn’t.'],
              ['didn’t can', 'can فعل کمکی است و با didn’t نمی‌آید؛ شکل گذشته‌اش could است.'],
            ],
            'سام گفت که روز بعد نمی‌تواند بیاید.',
          ),
          g(
            'g5',
            'Ana said, “I love my job.” → Ana said that ___ loved her job.',
            'she',
            [
              ['I', 'گوینده را گزارش می‌کنی، پس I به she تبدیل می‌شود.'],
              ['you', 'you به شنونده اشاره می‌کند؛ گوینده‌ی جمله Ana است، پس she.'],
            ],
            'آنا گفت که عاشق کارش است.',
          ),
          g(
            'g6',
            'Ben said to Carl, “I will help you.” → Ben told Carl that he would help ___.',
            'him',
            [
              ['you', 'you شنونده را نشان می‌دهد؛ در نقل غیرمستقیم درباره‌ی Carl می‌گوییم him.'],
              ['me', 'me گوینده را نشان می‌دهد؛ اینجا مفعول Carl است، پس him.'],
            ],
            'بن به کارل گفت که به او کمک می‌کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-say-tell',
      'gapfill',
      meta(
        'say یا tell؟',
        'فعل و قید زمان درست را انتخاب کن.',
        ['grammar', 'en-b12-say-tell'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'She ___ me that she was busy.',
            'told',
            [
              ['said', 'وقتی بلافاصله بعد از فعل مفعول (me) می‌آید، tell لازم است: told me.'],
              ['spoke', 'speak برای نقل غیرمستقیم نمی‌آید؛ told me بگو.'],
            ],
            'او به من گفت که سرش شلوغ است.',
          ),
          g(
            'g2',
            'He ___ that he would be late.',
            'said',
            [
              ['told', 'tell باید مفعول داشته باشد (told me)؛ بدون مفعول said می‌گوییم.'],
              ['spoke', 'speak برای نقل غیرمستقیم نمی‌آید؛ said that بگو.'],
            ],
            'او گفت که دیر می‌رسد.',
          ),
          g(
            'g3',
            'The teacher ___ us to open our books.',
            'told',
            [
              ['said', 'برای دستور دادن به کسی tell + مفعول + to می‌گوییم.'],
              ['spoke', 'speak با «مفعول + to + فعل» نمی‌آید؛ told us to open.'],
            ],
            'معلم به ما گفت کتاب‌هایمان را باز کنیم.',
          ),
          g(
            'g4',
            'They ___ to the manager that the printer was broken.',
            'said',
            [
              ['told', 'بعد از tell بدون to مفعول می‌آید؛ با to می‌گوییم said to the manager.'],
              ['spoke', 'speak با that نمی‌آید؛ said to the manager that …'],
            ],
            'آن‌ها به مدیر گفتند که چاپگر خراب است.',
          ),
          g(
            'g5',
            'Last Monday Jo said, “I’ll come tomorrow.” → Jo said she would come ___.',
            'the next day',
            [
              [
                'tomorrow',
                'در نقل غیرمستقیمِ گذشته tomorrow به the next day (the following day) تبدیل می‌شود.',
              ],
              [
                'the day before',
                'the day before یعنی «روز قبل»؛ tomorrow در نقل می‌شود the next day.',
              ],
            ],
            'جو گفت که روز بعد می‌آید.',
          ),
          g(
            'g6',
            'Last week he said, “I saw her yesterday.” → He said he had seen her ___.',
            'the day before',
            [
              ['tomorrow', 'tomorrow آینده است؛ yesterday در نقل می‌شود the day before.'],
              ['the next day', 'the next day یعنی «روز بعد»؛ yesterday → the day before.'],
            ],
            'او گفت که روز قبل او را دیده بود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'نقل‌قول غیرمستقیم',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-reported-statements'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'او گفت که خسته بود.', ['She', 'said', 'that', 'she', 'was', 'tired.'], {
            extra: ['is'],
          }),
          sent('s2', 'تام به من گفت که فردایش زنگ می‌زند.', [
            'Tom',
            'told',
            'me',
            'that',
            'he',
            'would',
            'call',
            'the',
            'next',
            'day.',
          ]),
          sent('s3', 'آن‌ها گفتند که کلیدها را گم کرده بودند.', [
            'They',
            'said',
            'that',
            'they',
            'had',
            'lost',
            'the',
            'keys.',
          ]),
          sent('s4', 'مدیر گفت که جلسه لغو شده است.', [
            'The',
            'manager',
            'said',
            'that',
            'the',
            'meeting',
            'had',
            'been',
            'cancelled.',
          ]),
          sent('s5', 'او اعتراف کرد که دروغ گفته بود.', [
            'He',
            'admitted',
            'that',
            'he',
            'had',
            'lied.',
          ]),
          sent('s6', 'سخنگو گفت که نمی‌توانند آن را تأیید کنند.', [
            'The',
            'spokesperson',
            'said',
            'that',
            'they',
            'couldn’t',
            'confirm',
            'it.',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز نقل‌قول', 'درست یا غلط؟', ['grammar', 'en-b12-reported-statements'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «She told that she was ill.» درست است.',
            false,
            'بعد از told باید مفعول بیاید: She told me that she was ill. یا She said that she was ill.',
          ),
          tf(
            'b2',
            'جمله‌ی «He said me that he was late.» درست است.',
            false,
            'say با مفعول مستقیم نمی‌آید؛ He told me یا He said to me.',
          ),
          tf('b3', 'جمله‌ی «They said that they had finished.» نقل «We have finished.» است.', true),
          tf('b4', 'در نقل غیرمستقیم «will» معمولاً به «would» تبدیل می‌شود.', true),
          tf('b5', 'جمله‌ی «She said she was tired that day.» نقل «I am tired today.» است.', true),
          tf('b6', 'در نقل غیرمستقیم «yesterday» به «the day before» تبدیل می‌شود.', true),
          tf(
            'b7',
            '«Deny» یعنی تأیید کردن.',
            false,
            'deny یعنی انکار کردن؛ تأیید کردن confirm است.',
          ),
          tf('b8', '«Spokesperson» یعنی سخنگو.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'شایعه در دفتر',
        'درباره‌ی یک خبر داغ با همکارت حرف بزن.',
        ['communication', 'language-communication'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'office-rumour',
            title: 'شایعه‌ی دفتر',
            emoji: '🤫',
            setting: 'سر قهوه با همکارت درباره‌ی یک شایعه حرف می‌زنی.',
            turns: [
              say(
                'Kim',
                'Guess what? Sara told me that she was leaving the company.',
                'حدس بزن! سارا به من گفت که شرکت را ترک می‌کند.',
              ),
              you(
                'Really? She said last week that she loved her job.',
                [
                  'Really? She told last week that she loved her job.',
                  'told باید مفعول داشته باشد؛ بدون مفعول said می‌گوییم.',
                ],
                [
                  'Really? She said me last week that she loved her job.',
                  'بعد از said مفعول نمی‌آید؛ said to me یا told me.',
                ],
              ),
              say(
                'Kim',
                'Maybe it’s only a rumour. Tom said that he had heard it from the boss.',
                'شاید فقط یک شایعه باشد. تام گفت که آن را از رئیس شنیده بود.',
              ),
              you(
                'I don’t believe it. Tom told me yesterday that he knew nothing.',
                [
                  'I don’t believe it. Tom told yesterday that he knew nothing.',
                  'بعد از told مفعول لازم است: told me.',
                ],
                [
                  'I don’t believe it. Tom told me yesterday that he would know nothing.',
                  'would know یعنی «نخواهد دانست»؛ I know nothing → he knew nothing.',
                ],
              ),
              say(
                'Kim',
                'Then let’s ask the spokesperson. She said she would give a statement.',
                'پس از سخنگو بپرسیم. او گفت که بیانیه می‌دهد.',
              ),
              you(
                'Good idea. I hope she will tell the truth.',
                [
                  'Good idea. I hope she will say the truth.',
                  'با truth فعل tell می‌آید: tell the truth.',
                ],
                [
                  'Good idea. I hope she will speak me the truth.',
                  'speak مفعول شخصی نمی‌گیرد؛ tell the truth.',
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
        'چالش: خبر و شایعه',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'language-communication'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'witness', 'شاهد', ['منبع', 'سخنگو', 'رسوایی']),
          qs('c2', 'reveal', 'فاش کردن', ['اشاره کردن', 'اصرار کردن', 'پیش‌بینی کردن']),
          q('c3', 'He said, “I am hungry.” → He said that he ___ hungry.', 'was', [
            'will be',
            'has been',
            'were',
          ]),
          q('c4', 'She ___ me that the shop was closed.', 'told', ['said', 'spoke', 'talked']),
          q('c5', 'Which sentence is correct?', 'They said that they would help us the next day.', [
            'They said me that they would help us the next day.',
            'They told that they would help us the next day.',
            'They said that they will help us the next day.',
          ]),
          q('c6', '“We have finished,” they said. → They said that they ___.', 'had finished', [
            'would finish',
            'were finishing',
            'will have finished',
          ]),
          q(
            'c7',
            '“I saw him yesterday,” she said. → She said she had seen him ___.',
            'the day before',
            ['tomorrow', 'the next day', 'the day after'],
          ),
          q('c8', 'Which verb needs a person right after it?', 'tell', ['say', 'admit', 'reply']),
        ],
      },
    ),
  ],
};
