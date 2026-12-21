import { vocabList } from '../builders';
import {
  activity,
  cards,
  enForms,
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

const U = 'en-b1-1-news';

const lifeList = vocabList(U, 'رویدادهای زندگی', [
  ['graduate', 'فارغ‌التحصیل شدن', '🎓'],
  ['get married', 'ازدواج کردن', '💍'],
  ['get engaged', 'نامزد کردن', '💑'],
  ['move abroad', 'به خارج از کشور رفتن', '✈️'],
  ['have a baby', 'بچه‌دار شدن', '👶'],
  ['retire', 'بازنشسته شدن', '🏖️'],
  ['win a prize', 'جایزه بردن', '🏆'],
  ['pass an exam', 'در آزمون قبول شدن', '✅'],
  ['fail an exam', 'در آزمون رد شدن', '❌'],
  ['lose weight', 'وزن کم کردن', '⚖️'],
  ['quit smoking', 'سیگار را ترک کردن', '🚭'],
  ['celebrate', 'جشن گرفتن', '🥳'],
]);

const newsList = vocabList(U, 'خبر و رسانه', [
  ['news', 'خبر', '📰'],
  ['headline', 'تیتر خبر', '🗞️'],
  ['newspaper', 'روزنامه', '📃'],
  ['journalist', 'خبرنگار', '🎤'],
  ['announcement', 'اطلاعیه', '📢'],
  ['rumour', 'شایعه', '🤫'],
  ['accident', 'تصادف / حادثه', '🚑'],
  ['discovery', 'کشف', '🔭'],
  ['election', 'انتخابات', '🗳️'],
  ['result', 'نتیجه', '📊'],
  ['surprise', 'غافلگیری', '🎁'],
  ['lately', 'اخیراً', '🕑'],
]);

const all = [...lifeList, ...newsList];

export const news: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-1',
    order: 1,
    title: 'Life and news',
    subtitle: 'خبرها و رویدادهای زندگی: گذشته‌ی ساده یا حال کامل، for و since',
    emoji: '📰',
    goals: [
      'درباره‌ی رویدادهای زندگی و خبرها حرف بزنم',
      'بین گذشته‌ی ساده و حال کامل فرق بگذارم',
      'از for، since، already، yet و just درست استفاده کنم',
    ],
    grammar: ['past simple', 'present perfect', 'for / since', 'already / yet / just'],
    vocabFields: ['رویدادهای زندگی', 'خبر و رسانه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'media-news', {
      a: { title: 'رویدادهای زندگی', description: 'ازدواج، بازنشستگی و جشن.', words: lifeList },
      b: { title: 'خبر و رسانه', description: 'تیتر، شایعه و انتخابات.', words: newsList },
      listen: [
        'graduate',
        'get married',
        'retire',
        'headline',
        'journalist',
        'rumour',
        'election',
        'celebrate',
      ],
      spell: [
        ['unscramble', 'graduate', 'فارغ‌التحصیل شدن', '🎓'],
        ['unscramble', 'retire', 'بازنشسته شدن', '🏖️'],
        ['type', 'news', 'خبر', '📰'],
        ['type', 'rumour', 'شایعه', '🤫'],
        ['type', 'election', 'انتخابات', '🗳️'],
        ['type', 'accident', 'تصادف / حادثه', '🚑'],
      ],
    }),

    activity(
      U,
      'sort-tense',
      'sortit',
      meta(
        'گذشته‌ی ساده یا حال کامل؟',
        'جمله را با زمانش دسته‌بندی کن.',
        ['grammar', 'en-b11-pp-vs-past'],
        1,
        3,
      ),
      {
        instruction: 'این جمله گذشته‌ی ساده است یا حال کامل؟',
        buckets: [
          { id: 'past', label: 'گذشته‌ی ساده', emoji: '⏪' },
          { id: 'perfect', label: 'حال کامل', emoji: '🔗' },
        ],
        items: cards('c', [
          ['I graduated in 2019.', 'past', 'من سال ۲۰۱۹ فارغ‌التحصیل شدم.'],
          ['She has moved abroad.', 'perfect', 'او به خارج از کشور رفته است.'],
          ['We got married last year.', 'past', 'ما پارسال ازدواج کردیم.'],
          ['He has just retired.', 'perfect', 'او تازه بازنشسته شده است.'],
          ['They won a prize yesterday.', 'past', 'آن‌ها دیروز جایزه بردند.'],
          ['I have never failed an exam.', 'perfect', 'من هرگز در آزمونی رد نشده‌ام.'],
          ['When did you quit smoking?', 'past', 'کی سیگار را ترک کردی؟'],
          ['Have you seen the news today?', 'perfect', 'امروز اخبار را دیده‌ای؟'],
        ]),
      },
    ),

    activity(
      U,
      'gap-tense',
      'gapfill',
      meta(
        'کدام زمان؟',
        'گذشته‌ی ساده یا حال کامل را انتخاب کن.',
        ['grammar', 'en-b11-pp-vs-past'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'I ___ my driving test last week.',
            'passed',
            [
              ['have passed', 'با last week زمان مشخص و تمام‌شده داریم؛ گذشته‌ی ساده می‌گوییم.'],
              ['pass', 'برای کاری که تمام شده، شکل گذشته لازم است.'],
            ],
            'هفته‌ی پیش در آزمون رانندگی قبول شدم.',
          ),
          g(
            'g2',
            'She ___ in London since 2020.',
            'has lived',
            [
              ['lived', 'با since برای وضعیتی که هنوز ادامه دارد، حال کامل می‌آید.'],
              ['is living', 'با since حال کامل لازم است، نه حال استمراری.'],
            ],
            'او از سال ۲۰۲۰ در لندن زندگی می‌کند.',
          ),
          g(
            'g3',
            'Have you ___ the news today?',
            'heard',
            [
              ['hear', 'بعد از have باید اسم مفعول بیاید.'],
              ['heared', 'hear بی‌قاعده است: hear → heard → heard.'],
            ],
            'امروز خبر را شنیده‌ای؟',
          ),
          g(
            'g4',
            'When ___ you move abroad?',
            'did',
            [
              ['have', 'با When درباره‌ی زمان مشخص در گذشته می‌پرسیم؛ گذشته‌ی ساده با did.'],
              ['do', 'برای سؤال گذشته did لازم است، نه do.'],
            ],
            'کی به خارج از کشور رفتی؟',
          ),
          g(
            'g5',
            'They ___ married in 2015.',
            'got',
            [
              ['have got', 'با سال مشخص (2015) گذشته‌ی ساده می‌گوییم.'],
              ['get', 'برای کار تمام‌شده شکل گذشته لازم است: got.'],
            ],
            'آن‌ها سال ۲۰۱۵ ازدواج کردند.',
          ),
          g(
            'g6',
            'She ___ three prizes so far.',
            'has won',
            [
              ['won', 'با so far (تا همین حالا) حال کامل می‌آید.'],
              ['wins', 'برای نتیجه‌ی تا امروز، حال کامل لازم است.'],
            ],
            'او تا الان سه جایزه برده است.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-for-since',
      'gapfill',
      meta(
        'for، since، yet، just',
        'کلمه‌ی درست را انتخاب کن.',
        ['grammar', 'en-b11-for-since'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'We have known each other ___ 2015.',
            'since',
            [
              ['for', '2015 نقطه‌ی شروع است، نه مدت. با نقطه‌ی شروع since می‌گوییم.'],
              ['during', 'با حال کامل برای شروع زمان since به کار می‌رود.'],
            ],
            'ما از سال ۲۰۱۵ همدیگر را می‌شناسیم.',
          ),
          g(
            'g2',
            'He has been here ___ two hours.',
            'for',
            [
              ['since', 'two hours یک مدت است. با مدت زمان for می‌گوییم.'],
              ['ago', 'ago با گذشته‌ی ساده می‌آید و قبل از آن مدت می‌آید.'],
            ],
            'او دو ساعت است که اینجاست.',
          ),
          g(
            'g3',
            'I haven’t seen that film ___.',
            'yet',
            [
              ['already', 'already در جمله‌ی منفی معمولاً نمی‌آید؛ آخر جمله‌ی منفی yet می‌گوییم.'],
              ['just', 'just یعنی «همین الان» و در این جمله معنی نمی‌دهد.'],
            ],
            'هنوز آن فیلم را ندیده‌ام.',
          ),
          g(
            'g4',
            'She has ___ arrived. She is still taking off her coat.',
            'just',
            [
              ['yet', 'yet در جمله‌ی مثبت معمولاً نمی‌آید.'],
              ['since', 'since بعدش نقطه‌ی شروع می‌خواهد.'],
            ],
            'او همین الان رسیده است. هنوز دارد کتش را درمی‌آورد.',
          ),
          g(
            'g5',
            'It’s only eight o’clock and he has ___ gone to bed!',
            'already',
            [
              ['yet', 'در جمله‌ی مثبت برای تعجب از زود بودن already می‌گوییم.'],
              ['for', 'for بعدش مدت زمان می‌خواهد.'],
            ],
            'تازه ساعت هشت است و او همین حالا خوابیده است!',
          ),
          g(
            'g6',
            'They have lived in Berlin ___ ten years.',
            'for',
            [
              ['since', 'ten years مدت است، نه نقطه‌ی شروع.'],
              ['yet', 'yet آخر جمله‌ی منفی یا سؤال می‌آید، نه پیش از مدت زمان.'],
            ],
            'آن‌ها ده سال است که در برلین زندگی می‌کنند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'conj-perfect',
      'conjugation',
      meta(
        'حال کامل با have و has',
        'اسم مفعول را با have یا has کامل کن.',
        ['grammar', 'en-b11-pp-vs-past'],
        2,
        4,
      ),
      {
        tables: [
          enForms(
            'see',
            'see',
            'دیدن',
            ['have seen', 'have seen', 'has seen', 'have seen', 'have seen', 'have seen'],
            ['I', 'he/she/it', 'they'],
          ),
          enForms(
            'go',
            'go',
            'رفتن',
            ['have gone', 'have gone', 'has gone', 'have gone', 'have gone', 'have gone'],
            ['you', 'he/she/it', 'we'],
          ),
          enForms(
            'write',
            'write',
            'نوشتن',
            [
              'have written',
              'have written',
              'has written',
              'have written',
              'have written',
              'have written',
            ],
            ['I', 'he/she/it', 'they'],
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های خبری', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-b11-pp-vs-past'], 2, 4),
      {
        items: [
          sent('s1', 'من ده سال است که اینجا زندگی می‌کنم.', [
            'I',
            'have',
            'lived',
            'here',
            'for',
            'ten',
            'years.',
          ]),
          sent('s2', 'او هنوز خبر را نشنیده است.', [
            'She',
            'hasn’t',
            'heard',
            'the',
            'news',
            'yet.',
          ]),
          sent(
            's3',
            'ما پارسال به خارج از کشور رفتیم.',
            ['We', 'moved', 'abroad', 'last', 'year.'],
            { extra: ['have'] },
          ),
          sent('s4', 'آیا تا حالا جایزه برده‌ای؟', ['Have', 'you', 'ever', 'won', 'a', 'prize?']),
          sent('s5', 'ما از سال ۲۰۱۰ دوست هستیم.', [
            'We',
            'have',
            'been',
            'friends',
            'since',
            '2010.',
          ]),
          sent(
            's6',
            'من دیروز خبر را در روزنامه خواندم.',
            ['I', 'read', 'the', 'news', 'in', 'the', 'newspaper', 'yesterday.'],
            { extra: ['have'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز زمان‌ها', 'درست یا غلط؟', ['grammar', 'en-b11-pp-vs-past'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «I have seen him yesterday.» درست است.',
            false,
            'با yesterday گذشته‌ی ساده می‌گوییم: I saw him yesterday.',
          ),
          tf('b2', 'جمله‌ی «She has lived here since 2018.» درست است.', true),
          tf(
            'b3',
            'جمله‌ی «We have lived here since five years.» درست است.',
            false,
            'با مدت زمان for می‌گوییم: for five years.',
          ),
          tf(
            'b4',
            'جمله‌ی «I lived here since 2018.» درست است.',
            false,
            'با since برای کاری که هنوز ادامه دارد حال کامل می‌آید: I have lived here since 2018.',
          ),
          tf('b5', 'جمله‌ی «I haven’t finished yet.» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «When have you met her?» درست است.',
            false,
            'با When گذشته‌ی ساده می‌آید: When did you meet her?',
          ),
          tf('b7', '«Headline» یعنی تیتر خبر.', true),
          tf('b8', '«Rumour» یعنی روزنامه.', false, 'rumour یعنی شایعه.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('خبر تازه', 'درباره‌ی یک خبر خوب حرف بزن.', ['communication', 'media-news'], 2, 4),
      {
        scenes: [
          {
            id: 'good-news',
            title: 'خبر خوب',
            emoji: '📰',
            setting: 'دوستت یک خبر تازه دارد.',
            turns: [
              say(
                'Sara',
                'Have you heard the news? Tom has got a new job!',
                'خبر را شنیده‌ای؟ تام کار تازه‌ای پیدا کرده!',
              ),
              you(
                'Really? When did he start?',
                [
                  'Really? When has he started?',
                  'با When درباره‌ی زمان مشخص، گذشته‌ی ساده با did می‌گوییم.',
                ],
                [
                  'Really? When does he started?',
                  'بعد از does فعل ساده می‌آید؛ برای گذشته did لازم است.',
                ],
              ),
              say(
                'Sara',
                'He started last Monday. He has already met all his colleagues.',
                'دوشنبه‌ی پیش شروع کرد. تا حالا با همه‌ی همکارها آشنا شده است.',
              ),
              you(
                'That’s great! Has he told his parents yet?',
                [
                  'That’s great! Did he told his parents yet?',
                  'بعد از did فعل ساده می‌آید، و با yet معمولاً حال کامل می‌گوییم.',
                ],
                [
                  'That’s great! Has he tell his parents yet?',
                  'بعد از has باید اسم مفعول بیاید: told.',
                ],
              ),
              say(
                'Sara',
                'Not yet. He wants to tell them tonight.',
                'هنوز نه. می‌خواهد امشب به آن‌ها بگوید.',
              ),
              you(
                'I’m so happy for him. I haven’t seen him since last year.',
                [
                  'I’m so happy for him. I haven’t seen him for last year.',
                  'last year نقطه‌ی شروع است، پس since می‌گوییم نه for.',
                ],
                [
                  'I’m so happy for him. I didn’t see him since last year.',
                  'با since حال کامل می‌آید، نه گذشته‌ی ساده.',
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
        'چالش: خبر و رویداد',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'media-news'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'rumour', 'شایعه', ['خبرنگار', 'تیتر خبر', 'انتخابات']),
          qs('c2', 'graduate', 'فارغ‌التحصیل شدن', ['بازنشسته شدن', 'نامزد کردن', 'جشن گرفتن']),
          q('c3', 'She ___ in this city for six years.', 'has lived', [
            'lived',
            'is living',
            'lives',
          ]),
          q('c4', 'Which sentence is correct?', 'I saw him last week.', [
            'I have seen him last week.',
            'I have saw him last week.',
            'I seen him last week.',
          ]),
          q('c5', 'We have known her ___ 2012.', 'since', ['for', 'ago', 'during']),
          q('c6', 'He hasn’t called me ___.', 'yet', ['already', 'since', 'ago']),
          q('c7', 'Which question is correct?', 'When did she retire?', [
            'When has she retired?',
            'When did she retired?',
            'When does she retired?',
          ]),
          q('c8', 'Tom ___ to the shop ten minutes ago.', 'went', ['has gone', 'has went', 'goes']),
        ],
      },
    ),
  ],
};
