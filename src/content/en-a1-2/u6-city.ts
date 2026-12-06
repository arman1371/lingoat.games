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

const U = 'en-a1-2-city';

const placesWords = vocabList(U, 'جاهای شهر', [
  ['bank', 'بانک', '🏦'],
  ['post office', 'اداره‌ی پست', '📮'],
  ['bus station', 'ایستگاه اتوبوس', '🚏'],
  ['train station', 'ایستگاه قطار', '🚉'],
  ['supermarket', 'سوپرمارکت', '🛒'],
  ['hospital', 'بیمارستان', '🏥'],
  ['school', 'مدرسه', '🏫'],
  ['museum', 'موزه', '🏛️'],
  ['restaurant', 'رستوران', '🍴'],
  ['park', 'پارک', '🌳'],
  ['hotel', 'هتل', '🏨'],
  ['street', 'خیابان', '🛣️'],
]);

const directions = vocabList(U, 'راه‌یابی', [
  ['turn left', 'به چپ بپیچ', '⬅️'],
  ['turn right', 'به راست بپیچ', '➡️'],
  ['go straight on', 'مستقیم برو', '⬆️'],
  ['cross', 'عبور کردن', '🚶'],
  ['corner', 'نبش', '↗️'],
  ['opposite', 'روبه‌روی', '↔️'],
  ['far', 'دور', '🔭'],
  ['near', 'نزدیک', '📍'],
  ['map', 'نقشه', '🗺️'],
  ['ticket', 'بلیت', '🎫'],
  ['bus', 'اتوبوس', '🚌'],
  ['taxi', 'تاکسی', '🚕'],
]);

const all = [...placesWords, ...directions];

export const city: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 6,
    title: 'Getting around',
    subtitle: 'جاهای شهر، پرسیدن راه و امر',
    emoji: '🗺️',
    goals: ['راه را بپرسم', 'راه را توضیح بدهم', 'با امر جمله‌ی دستوری بسازم'],
    grammar: ['امر و Don’t', 'there is / there are'],
    vocabFields: ['جاهای شهر', 'راه‌یابی'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'city-directions', {
      a: { title: 'جاهای شهر', description: 'جاهایی که در شهر می‌بینیم.', words: placesWords },
      b: { title: 'راه‌یابی', description: 'راه پرسیدن و نشان دادن.', words: directions },
      listen: ['bank', 'museum', 'park', 'hotel', 'turn left', 'go straight on', 'far', 'ticket'],
      spell: [
        ['unscramble', 'museum', 'موزه', '🏛️'],
        ['unscramble', 'hotel', 'هتل', '🏨'],
        ['type', 'bank', 'بانک', '🏦'],
        ['type', 'park', 'پارک', '🌳'],
        ['type', 'map', 'نقشه', '🗺️'],
        ['type', 'taxi', 'تاکسی', '🚕'],
      ],
    }),

    activity(
      U,
      'sort-directions',
      'sortit',
      meta('کدام جهت؟', 'راهنمایی را دسته‌بندی کن.', ['vocabulary', 'city-directions'], 1, 3),
      {
        instruction: 'این راهنمایی به کدام سمت می‌گوید برو؟',
        buckets: [
          { id: 'left', label: 'چپ', emoji: '⬅️' },
          { id: 'right', label: 'راست', emoji: '➡️' },
          { id: 'straight', label: 'مستقیم', emoji: '⬆️' },
        ],
        items: cards('c', [
          ['Turn left at the bank.', 'left', 'سر بانک به چپ بپیچ.'],
          ['It’s on the left.', 'left', 'سمت چپ است.'],
          ['Turn right at the park.', 'right', 'سر پارک به راست بپیچ.'],
          ['It’s on the right.', 'right', 'سمت راست است.'],
          ['Go straight on.', 'straight', 'مستقیم برو.'],
          ['Keep going for two minutes.', 'straight', 'دو دقیقه برو.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-imperatives',
      'gapfill',
      meta('امر', 'جمله‌ی دستوری را کامل کن.', ['grammar', 'en-imperatives'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ left at the bank.',
            'Turn',
            [
              ['You turn', 'امر فاعل ندارد.'],
              ['Turns', 'در امر فعل s نمی‌گیرد.'],
            ],
            'سر بانک به چپ بپیچ.',
          ),
          g(
            'g2',
            '___ run in the museum!',
            'Don’t',
            [
              ['Not', 'منفی امر با Don’t ساخته می‌شود.'],
              ['No', 'منفی امر با Don’t ساخته می‌شود.'],
            ],
            'در موزه ندو!',
          ),
          g(
            'g3',
            'Go ___ on for two streets.',
            'straight',
            [
              ['right', 'right یعنی راست.'],
              ['corner', 'corner اسم است.'],
            ],
            'دو خیابان مستقیم برو.',
          ),
          g(
            'g4',
            'The post office is ___ the park.',
            'opposite',
            [
              ['straight', 'straight برای حرکت است.'],
              ['turn', 'turn فعل است.'],
            ],
            'اداره‌ی پست روبه‌روی پارک است.',
          ),
          g(
            'g5',
            '___ is a bank near here?',
            'Is there',
            [
              ['Are there', 'bank مفرد است: Is there.'],
              ['There is', 'سؤال با Is there شروع می‌شود.'],
            ],
            'اینجا نزدیک بانکی هست؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های راه', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-imperatives'], 2, 4),
      {
        items: [
          sent('s1', 'ببخشید، ایستگاه کجاست؟', ['Excuse', 'me,', 'where', 'is', 'the', 'station?']),
          sent('s2', 'مستقیم برو و به چپ بپیچ.', ['Go', 'straight', 'on', 'and', 'turn', 'left.']),
          sent('s3', 'دور نیست.', ['It', 'isn’t', 'far.']),
          sent('s4', 'خیابان را رد نکن!', ['Don’t', 'cross', 'the', 'street!'], { extra: ['not'] }),
          sent('s5', 'بانک نبش است.', ['The', 'bank', 'is', 'on', 'the', 'corner.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز راه', 'درست یا غلط؟', ['grammar', 'en-imperatives'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «Turn left.» یک امر است.', true),
          tf('b2', 'جمله‌ی «You turn left.» امر درست است.', false, 'امر فاعل ندارد: Turn left.'),
          tf('b3', 'جمله‌ی «Don’t run!» درست است.', true),
          tf('b4', 'جمله‌ی «No run!» درست است.', false, 'منفی امر: Don’t run!'),
          tf('b5', '«Opposite» یعنی روبه‌روی.', true),
          tf('b6', '«Far» یعنی نزدیک.', false, 'far یعنی دور؛ near یعنی نزدیک.'),
          tf('b7', 'جمله‌ی «Go straight on.» درست است.', true),
          tf('b8', 'جمله‌ی «Goes straight on.» امر درست است.', false, 'در امر فعل s نمی‌گیرد.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'راه را بپرس',
        'در خیابان از یک رهگذر راه می‌پرسی.',
        ['communication', 'city-directions'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'way',
            title: 'ایستگاه کجاست؟',
            emoji: '🚉',
            setting: 'می‌خواهی به ایستگاه قطار بروی.',
            turns: [
              you(
                'Excuse me. Where is the train station?',
                ['Excuse me. Where the train station is?', 'در سؤال، فعل پیش از فاعل می‌آید.'],
                ['Excuse me. Where are the train station?', 'station مفرد است: is.'],
              ),
              say(
                'Woman',
                'Go straight on and turn left at the bank.',
                'مستقیم برو و سر بانک به چپ بپیچ.',
              ),
              you('Is it far?', ['It is far?', 'در سؤال، is پیش از it می‌آید.']),
              say(
                'Woman',
                'No, it isn’t. It’s opposite the park.',
                'نه، دور نیست. روبه‌روی پارک است.',
              ),
              you('Thank you very much!', ['Thanks you very much!', 'درست: Thank you.']),
              say(
                'Woman',
                'You’re welcome. Don’t cross the road here.',
                'خواهش می‌کنم. اینجا از خیابان رد نشو.',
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
        'چالش: شهر و راه',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'city-directions'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'post office', 'اداره‌ی پست', ['بانک', 'مدرسه', 'هتل']),
          q('c2', '___ right at the corner.', 'Turn', ['Turns', 'You turn', 'Turning']),
          q('c3', '___ walk on the grass!', 'Don’t', ['No', 'Not', 'Doesn’t']),
          q('c4', 'Which instruction is correct?', 'Go straight on.', [
            'You go straight on.',
            'Goes straight on.',
            'Straight go on.',
          ]),
          q('c5', 'The hotel is ___ the museum. (روبه‌رو)', 'opposite', ['behind', 'under', 'far']),
          q('c6', 'Which sentence about a bank is correct?', 'There is a bank near here.', [
            'There are a bank near here.',
            'Is a bank near here.',
            'It is a bank near here.',
          ]),
        ],
      },
    ),
  ],
};
