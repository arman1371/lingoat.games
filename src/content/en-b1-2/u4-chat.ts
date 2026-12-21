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

const U = 'en-b1-2-chat';

const reactList = vocabList(U, 'نظر و واکنش', [
  ['assume', 'فرض کردن', '🤔'],
  ['suppose', 'گمان کردن', '💭'],
  ['obviously', 'واضح است که', '👁️'],
  ['apparently', 'ظاهراً', '🧐'],
  ['honestly', 'راستش', '🫶'],
  ['absolutely', 'کاملاً، قطعاً', '💯'],
  ['frankly', 'صادقانه', '🗣️'],
  ['fair enough', 'حق با توست، قبول', '👌'],
  ['no way', 'محال است', '🙅'],
  ['good point', 'نکته‌ی خوبی است', '💡'],
  ['arrogant', 'مغرور', '😏'],
  ['I guess', 'فکر کنم', '🤷'],
]);

const partyList = vocabList(U, 'معاشرت و مهمانی', [
  ['host', 'میزبان', '🏠'],
  ['introduce', 'معرفی کردن', '🤝'],
  ['small talk', 'گپ تعارفی', '☕'],
  ['awkward', 'معذب‌کننده، ناجور', '😬'],
  ['topic', 'موضوع گفت‌وگو', '🧩'],
  ['joke', 'جوک، شوخی', '😂'],
  ['compliment', 'تعریف', '🌹'],
  ['gathering', 'دورهمی', '🥂'],
  ['polite', 'مؤدب', '🎩'],
  ['impolite', 'بی‌ادب', '😤'],
  ['mood', 'حال و هوا', '🎭'],
  ['get along', 'خوب کنار آمدن', '🫂'],
]);

const all = [...reactList, ...partyList];

export const chat: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-b1-2',
    order: 4,
    title: 'Isn’t it?',
    subtitle: 'گفت‌وگوی روزمره: question tag، پاسخ کوتاه، so do I و neither do I',
    emoji: '🥂',
    goals: [
      'با question tag تأیید بگیرم (It’s cold, isn’t it?)',
      'با So do I و Neither do I واکنش نشان بدهم',
      'در مهمانی و دورهمی مؤدبانه گپ بزنم',
    ],
    grammar: ['question tags', 'short answers', 'so do I / neither do I'],
    vocabFields: ['نظر و واکنش', 'معاشرت و مهمانی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'friendship', {
      a: { title: 'نظر و واکنش', description: 'ظاهراً، راستش و حتماً.', words: reactList },
      b: { title: 'معاشرت و مهمانی', description: 'میزبان، شوخی و تعریف.', words: partyList },
      listen: [
        'assume',
        'obviously',
        'apparently',
        'honestly',
        'host',
        'awkward',
        'compliment',
        'polite',
      ],
      spell: [
        ['unscramble', 'apparently', 'ظاهراً', '🧐'],
        ['unscramble', 'compliment', 'تعریف', '🌹'],
        ['type', 'host', 'میزبان', '🏠'],
        ['type', 'topic', 'موضوع گفت‌وگو', '🧩'],
        ['type', 'joke', 'جوک', '😂'],
        ['type', 'impolite', 'بی‌ادب', '😤'],
      ],
    }),

    activity(
      U,
      'sort-tags',
      'sortit',
      meta(
        'تگ مثبت یا منفی؟',
        'تگ آخر جمله مثبت است یا منفی؟',
        ['grammar', 'en-b12-question-tags'],
        1,
        3,
      ),
      {
        instruction: 'تگ آخر این جمله مثبت است یا منفی؟',
        buckets: [
          { id: 'neg', label: 'تگ منفی (isn’t it?)', emoji: '➖' },
          { id: 'pos', label: 'تگ مثبت (is it?)', emoji: '➕' },
        ],
        items: cards('c', [
          ['It’s cold today, isn’t it?', 'neg', 'امروز هوا سرد است، مگه نه؟'],
          ['You aren’t tired, are you?', 'pos', 'تو خسته نیستی، هستی؟'],
          ['She lives here, doesn’t she?', 'neg', 'او اینجا زندگی می‌کند، مگه نه؟'],
          ['They don’t know, do they?', 'pos', 'آن‌ها نمی‌دانند، می‌دانند؟'],
          ['We can go, can’t we?', 'neg', 'ما می‌توانیم برویم، مگه نه؟'],
          ['He hasn’t called, has he?', 'pos', 'او زنگ نزده، زده؟'],
          ['You’ve met her, haven’t you?', 'neg', 'او را دیده‌ای، مگه نه؟'],
          ['It wasn’t funny, was it?', 'pos', 'خنده‌دار نبود، بود؟'],
        ]),
      },
    ),

    activity(
      U,
      'gap-tags',
      'gapfill',
      meta('question tag', 'تگ درست را انتخاب کن.', ['grammar', 'en-b12-question-tags'], 2, 4),
      {
        items: [
          g(
            'g1',
            'You like pizza, ___?',
            'don’t you',
            [
              ['do you', 'جمله‌ی اصلی مثبت است، پس تگ منفی لازم است: don’t you.'],
              ['aren’t you', 'فعل اصلی like است، پس تگ با do ساخته می‌شود: don’t you.'],
            ],
            'تو پیتزا دوست داری، مگه نه؟',
          ),
          g(
            'g2',
            'She isn’t at home, ___?',
            'is she',
            [
              ['isn’t she', 'جمله‌ی اصلی منفی است، پس تگ مثبت می‌شود: is she.'],
              ['does she', 'فعل اصلی is است، پس تگ هم با is ساخته می‌شود.'],
            ],
            'او خانه نیست، هست؟',
          ),
          g(
            'g3',
            'They have finished, ___?',
            'haven’t they',
            [
              ['don’t they', 'فعل کمکی جمله have است، پس تگ هم با have ساخته می‌شود.'],
              ['have they', 'جمله‌ی اصلی مثبت است، پس تگ منفی لازم است: haven’t they.'],
            ],
            'آن‌ها تمام کرده‌اند، مگه نه؟',
          ),
          g(
            'g4',
            'He went to Paris last year, ___?',
            'didn’t he',
            [
              ['wasn’t he', 'went گذشته‌ی ساده است و فعل کمکی تگ did می‌شود: didn’t he.'],
              ['doesn’t he', 'جمله درباره‌ی گذشته است، پس didn’t he.'],
            ],
            'او پارسال به پاریس رفت، مگه نه؟',
          ),
          g(
            'g5',
            'I’m right, ___?',
            'aren’t I',
            [
              ['amn’t I', 'amn’t در انگلیسی استاندارد به کار نمی‌رود؛ aren’t I می‌گوییم.'],
              ['am I', 'جمله‌ی اصلی مثبت است، پس تگ منفی لازم است: aren’t I.'],
            ],
            'من درست می‌گویم، مگه نه؟',
          ),
          g(
            'g6',
            'Let’s go out tonight, ___?',
            'shall we',
            [
              ['will we', 'بعد از Let’s تگ shall we می‌آید.'],
              ['don’t we', 'بعد از Let’s تگ shall we می‌آید.'],
            ],
            'امشب برویم بیرون، خب؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-so-neither',
      'gapfill',
      meta(
        'So do I / Neither do I',
        'واکنش یا پاسخ کوتاه را کامل کن.',
        ['grammar', 'en-b12-so-neither'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'A: I love jazz.  B: ___ do I.',
            'So',
            [
              ['Neither', 'neither برای جمله‌ی منفی است؛ جمله‌ی A مثبت است: So do I.'],
              ['Either', 'Either با do I ساخته نمی‌شود؛ برای موافقت مثبت So بگو.'],
            ],
            'الف: من عاشق جاز هستم. ب: من هم.',
          ),
          g(
            'g2',
            'A: I don’t like spiders.  B: ___ do I.',
            'Neither',
            [
              ['So', 'جمله‌ی A منفی است، پس Neither لازم است: Neither do I.'],
              ['Also', 'Also با این ساختار نمی‌آید؛ برای موافقت منفی Neither do I بگو.'],
            ],
            'الف: من از عنکبوت خوشم نمی‌آید. ب: من هم.',
          ),
          g(
            'g3',
            'A: I’ve been to Rome.  B: ___ have I.',
            'So',
            [
              ['Neither', 'جمله‌ی A مثبت است، پس So have I.'],
              ['Too', 'Too آخر جمله می‌آید (Me too)؛ با have I از So استفاده کن.'],
            ],
            'الف: من به رم رفته‌ام. ب: من هم.',
          ),
          g(
            'g4',
            'A: She can’t swim.  B: ___ can I.',
            'Neither',
            [
              ['So', 'جمله‌ی A منفی است، پس Neither can I.'],
              ['Also', 'Also با این ساختار نمی‌آید؛ Neither can I بگو.'],
            ],
            'الف: او شنا بلد نیست. ب: من هم بلد نیستم.',
          ),
          g(
            'g5',
            'A: I was tired.  B: So ___ I.',
            'was',
            [
              ['did', 'فعل کمکی باید مثل جمله‌ی اول باشد: was → So was I.'],
              ['am', 'جمله‌ی A گذشته است، پس So was I.'],
            ],
            'الف: من خسته بودم. ب: من هم.',
          ),
          g(
            'g6',
            'A: I like sushi.  B: I ___. I hate fish.',
            'don’t',
            [
              ['do', 'ب مخالف است؛ با do موافقت می‌کرد. برای مخالفت I don’t می‌گوییم.'],
              ['am', 'فعل جمله‌ی A like است، پس پاسخ کوتاه با do ساخته می‌شود: I don’t.'],
            ],
            'الف: من سوشی دوست دارم. ب: من ندارم. از ماهی متنفرم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌های گفت‌وگو',
        'ترتیب کلمه‌ها را درست کن.',
        ['grammar', 'en-b12-question-tags'],
        2,
        4,
      ),
      {
        items: [
          sent('s1', 'امروز هوا سرد است، مگه نه؟', ['It’s', 'cold', 'today,', 'isn’t', 'it?'], {
            extra: ['is'],
          }),
          sent('s2', 'تو بستنی دوست داری، درست نیست؟', [
            'You',
            'like',
            'ice',
            'cream,',
            'don’t',
            'you?',
          ]),
          sent('s3', 'او دیروز نیامد، آمد؟', [
            'She',
            'didn’t',
            'come',
            'yesterday,',
            'did',
            'she?',
          ]),
          sent('s4', 'من هم همین‌طور.', ['So', 'do', 'I.'], { extra: ['Neither'] }),
          sent('s5', 'من هم نه.', ['Neither', 'do', 'I.'], { extra: ['So'] }),
          sent('s6', 'بیا برویم بیرون، خب؟', ['Let’s', 'go', 'out,', 'shall', 'we?']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز question tag', 'درست یا غلط؟', ['grammar', 'en-b12-question-tags'], 2, 2),
      {
        seconds: 50,
        statements: [
          tf(
            'b1',
            'جمله‌ی «You are tired, are you?» درست است.',
            false,
            'جمله‌ی مثبت تگ منفی می‌خواهد: You are tired, aren’t you?',
          ),
          tf('b2', 'جمله‌ی «She doesn’t smoke, does she?» درست است.', true),
          tf('b3', 'جمله‌ی «Open the window, will you?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «I’m late, amn’t I?» درست است.',
            false,
            'در انگلیسی استاندارد aren’t I می‌گوییم.',
          ),
          tf('b5', 'جمله‌ی «Let’s start, shall we?» درست است.', true),
          tf('b6', 'پاسخ «Neither do I» به «I don’t like coffee» درست است.', true),
          tf(
            'b7',
            '«Apparently» یعنی قطعاً.',
            false,
            'apparently یعنی ظاهراً؛ قطعاً definitely است.',
          ),
          tf('b8', '«Impolite» یعنی مؤدب.', false, 'impolite یعنی بی‌ادب؛ مؤدب polite است.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در مهمانی', 'در یک دورهمی با دیگران گپ بزن.', ['communication', 'friendship'], 2, 4),
      {
        scenes: [
          {
            id: 'party',
            title: 'گپ در مهمانی',
            emoji: '🥂',
            setting: 'در یک مهمانی با کسی که نمی‌شناسی گپ می‌زنی.',
            turns: [
              say('Jo', 'Nice party, isn’t it?', 'مهمانی خوبی است، مگه نه؟'),
              you(
                'Yes, it is. The host is very friendly, isn’t she?',
                [
                  'Yes, it is. The host is very friendly, is she?',
                  'جمله‌ی اصلی مثبت است، پس تگ منفی لازم است: isn’t she.',
                ],
                [
                  'Yes, it is. The host is very friendly, doesn’t she?',
                  'فعل اصلی is است، پس تگ هم با is ساخته می‌شود.',
                ],
              ),
              say(
                'Jo',
                'She is. You haven’t met my brother, have you?',
                'همین‌طور است. برادرم را ندیده‌ای، دیده‌ای؟',
              ),
              you(
                'No, I haven’t. Nice to meet you!',
                [
                  'No, I don’t. Nice to meet you!',
                  'پاسخ کوتاه با همان فعل کمکی ساخته می‌شود: have → haven’t.',
                ],
                [
                  'No, I didn’t. Nice to meet you!',
                  'سؤال با have بود؛ پاسخ کوتاه هم با have: No, I haven’t.',
                ],
              ),
              say('Jo', 'I love this music. It’s great.', 'من این موسیقی را دوست دارم. عالی است.'),
              you(
                'So do I. I could listen to it all night.',
                [
                  'So am I. I could listen to it all night.',
                  'فعل جمله‌ی Jo love است، پس با do ساخته می‌شود: So do I.',
                ],
                [
                  'Neither do I. I could listen to it all night.',
                  'Neither برای جمله‌ی منفی است؛ اینجا So do I.',
                ],
              ),
              say(
                'Jo',
                'You don’t mind if I sit here, do you?',
                'اشکالی ندارد اینجا بنشینم، دارد؟',
              ),
              you('No, not at all. Please sit down.', [
                'Yes, I do. Please sit down.',
                'Yes, I do یعنی «بله، اشکال دارد»؛ برای رضایت No, not at all بگو.',
              ]),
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
        'چالش: گپ و مهمانی',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'friendship'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'awkward', 'معذب‌کننده، ناجور', ['مؤدب', 'میزبان', 'حال و هوا']),
          qs('c2', 'fair enough', 'حق با توست، قبول', ['محال است', 'ظاهراً', 'راستش']),
          q('c3', 'It’s a lovely day, ___?', 'isn’t it', ['is it', 'doesn’t it', 'it isn’t']),
          q('c4', 'They didn’t come, ___?', 'did they', ['didn’t they', 'do they', 'were they']),
          q('c5', 'Which tag is correct?', 'You can swim, can’t you?', [
            'You can swim, don’t you?',
            'You can swim, can you?',
            'You can swim, aren’t you?',
          ]),
          q('c6', 'A: I’ve never been to Spain. B: ___.', 'Neither have I', [
            'So have I',
            'So do I',
            'Neither do I',
          ]),
          q('c7', 'A: I work in a hospital. B: ___.', 'So do I', [
            'So am I',
            'Neither do I',
            'So work I',
          ]),
          q('c8', 'Which tag follows “Let’s”?', 'shall we?', ['will we?', 'do we?', 'let we?']),
        ],
      },
    ),
  ],
};
