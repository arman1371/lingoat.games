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
} from './helpers';

const U = 'en-a1-1-town';

const places = vocabList(U, 'جاهای شهر', [
  ['bank', 'بانک', '🏦'],
  ['bus stop', 'ایستگاه اتوبوس', '🚏'],
  ['café', 'کافه', '☕'],
  ['cinema', 'سینما', '🎬'],
  ['hospital', 'بیمارستان', '🏥'],
  ['hotel', 'هتل', '🏨'],
  ['library', 'کتابخانه', '📚'],
  ['museum', 'موزه', '🖼️'],
  ['park', 'پارک', '🌳'],
  ['pharmacy', 'داروخانه', '💊'],
  ['post office', 'اداره‌ی پست', '📮'],
  ['supermarket', 'سوپرمارکت', '🛒'],
]);

const ways = vocabList(U, 'مسیر و جهت', [
  ['street', 'خیابان', '🛣️'],
  ['station', 'ایستگاه', '🚉'],
  ['turn left', 'به چپ بپیچ', '⬅️'],
  ['turn right', 'به راست بپیچ', '➡️'],
  ['go straight on', 'مستقیم برو', '⬆️'],
  ['near', 'نزدیک', '📍'],
  ['far', 'دور', '🔭'],
  ['next to', 'کنار', '↔️'],
  ['opposite', 'روبه‌روی', '🔁'],
  ['behind', 'پشت', '🔙'],
  ['between', 'بین', '🧩'],
  ['Excuse me, where is …?', 'ببخشید، … کجاست؟', '🙋'],
]);

const all = [...places, ...ways];

export const town: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 7,
    title: 'In town',
    subtitle: 'جاهای شهر، پرسیدن آدرس، there is / there are',
    emoji: '🏙️',
    goals: ['بگویم در شهر چه چیزی هست', 'آدرس بپرسم', 'مسیر را بفهمم'],
    grammar: ['there is / there are', 'حرف‌های اضافه‌ی مکان'],
    vocabFields: ['جاهای شهر', 'مسیر و جهت'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'city-directions', {
      a: { title: 'جاهای شهر', description: 'بانک، پارک، کتابخانه و ...', words: places },
      b: { title: 'مسیر و جهت', description: 'کلمه‌های مسیر و مکان.', words: ways },
      listen: ['bank', 'hospital', 'museum', 'pharmacy', 'street', 'near', 'between', 'opposite'],
      spell: [
        ['unscramble', 'bank', 'بانک', '🏦'],
        ['unscramble', 'park', 'پارک', '🌳'],
        ['type', 'hotel', 'هتل', '🏨'],
        ['type', 'street', 'خیابان', '🛣️'],
        ['type', 'cinema', 'سینما', '🎬'],
        ['type', 'museum', 'موزه', '🖼️'],
      ],
    }),

    activity(
      U,
      'sort-is-are',
      'sortit',
      meta('there is یا there are؟', 'مفرد یا جمع؟', ['grammar', 'en-there-is'], 2, 3),
      {
        instruction: 'کدام فعل پس از there می‌آید؟',
        buckets: [
          { id: 'is', label: 'there is', emoji: '1️⃣' },
          { id: 'are', label: 'there are', emoji: '👥' },
        ],
        items: cards('c', [
          ['a park', 'is', 'یک پارک'],
          ['a bank', 'is', 'یک بانک'],
          ['one museum', 'is', 'یک موزه'],
          ['two banks', 'are', 'دو بانک'],
          ['three cafés', 'are', 'سه کافه'],
          ['many shops', 'are', 'مغازه‌های زیاد'],
          ['a hotel', 'is', 'یک هتل'],
          ['some parks', 'are', 'چند پارک'],
        ]),
      },
    ),

    activity(
      U,
      'gap-there-is',
      'gapfill',
      meta('در شهر چه هست؟', 'there is یا there are را کامل کن.', ['grammar', 'en-there-is'], 2, 4),
      {
        items: [
          g(
            'g1',
            'There ___ a bank near here.',
            'is',
            [
              ['are', 'a bank مفرد است، پس is.'],
              ['am', 'am فقط با I است.'],
            ],
            'یک بانک نزدیک اینجاست.',
          ),
          g(
            'g2',
            'There ___ two cafés in the street.',
            'are',
            [
              ['is', 'two cafés جمع است، پس are.'],
              ['be', 'there be در حال ساده نداریم.'],
            ],
            'در خیابان دو کافه هست.',
          ),
          g(
            'g3',
            '___ there a pharmacy here?',
            'Is',
            [
              ['Are', 'a pharmacy مفرد است.'],
              ['Do', 'سؤال with there با is/are ساخته می‌شود.'],
            ],
            'اینجا داروخانه هست؟',
          ),
          g(
            'g4',
            'There ___ any shops.',
            'aren’t',
            [
              ['isn’t', 'shops جمع است، پس aren’t.'],
              ['don’t', 'با there از do استفاده نمی‌کنیم.'],
            ],
            'هیچ مغازه‌ای نیست.',
          ),
          g(
            'g5',
            'Are there ___ hotels?',
            'any',
            [
              ['a', 'hotels جمع است، پس a نمی‌آید.'],
              ['an', 'hotels جمع است، پس an نمی‌آید.'],
            ],
            'هتلی هست؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('پرسیدن آدرس', 'جمله‌های آدرس را بساز.', ['grammar', 'en-there-is'], 2, 4),
      {
        items: [
          sent('s1', 'ببخشید، بانک کجاست؟', ['Excuse', 'me,', 'where', 'is', 'the', 'bank?']),
          sent('s2', 'در شهر یک پارک بزرگ هست.', ['There', 'is', 'a', 'big', 'park.'], {
            extra: ['are'],
          }),
          sent('s3', 'به چپ بپیچ.', ['Turn', 'left.'], { extra: ['right.'] }),
          sent('s4', 'مستقیم برو.', ['Go', 'straight', 'on.']),
          sent('s5', 'کافه کنار بانک است.', ['The', 'café', 'is', 'next', 'to', 'the', 'bank.']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز شهر', 'درست یا غلط؟', ['grammar', 'en-there-is'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «There is a park.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «There is two parks.» درست است.',
            false,
            'two parks جمع است: There are two parks.',
          ),
          tf('b3', 'جمله‌ی «Are there any cafés?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «Is a bank near here.» درست است.',
            false,
            'باید there بگذاری: There is a bank near here.',
          ),
          tf('b5', '«Turn left» یعنی به چپ بپیچ.', true),
          tf('b6', '«Behind» یعنی روبه‌رو.', false, 'behind یعنی پشت؛ opposite یعنی روبه‌روی.'),
          tf('b7', '«Pharmacy» یعنی داروخانه.', true),
          tf('b8', '«Far» یعنی نزدیک.', false, 'far یعنی دور؛ near یعنی نزدیک.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('آدرس بپرس', 'راه را از یک رهگذر بپرس.', ['communication', 'city-directions'], 2, 4),
      {
        scenes: [
          {
            id: 'street',
            title: 'در خیابان',
            emoji: '🛣️',
            setting: 'دنبال داروخانه می‌گردی.',
            turns: [
              you(
                'Excuse me, where is the pharmacy?',
                ['Good night, where is the pharmacy?', 'برای جلب توجه Excuse me مناسب است.'],
                ['The pharmacy is fine.', 'این جمله سؤال نیست.'],
              ),
              say('Woman', 'Go straight on and turn left.', 'مستقیم برو و به چپ بپیچ.'),
              you('Is it far?', ['It is far?', 'در سؤال فعل be اول می‌آید: Is it far?']),
              say(
                'Woman',
                'No, it’s near. It’s next to the bank.',
                'نه، نزدیک است. کنار بانک است.',
              ),
              you('Thank you very much!', ['See you tomorrow!', 'تازه راه را پرسیده‌ای.']),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta('چالش: شهر', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'city-directions'], 3, 3),
      {
        questions: [
          qs('c1', 'opposite', 'روبه‌روی', ['پشت', 'بین', 'کنار']),
          q('c2', 'There ___ a hospital near the park.', 'is', ['are', 'am', 'be']),
          q('c3', 'There ___ two hotels in this street.', 'are', ['is', 'am', 'be']),
          q('c4', 'You need money. Where do you go?', 'the bank', [
            'the library',
            'the museum',
            'the cinema',
          ]),
          q('c5', 'Which is correct?', 'Turn right at the station.', [
            'Turn rights at the station.',
            'Turns right at the station.',
            'Turning right at the station.',
          ]),
          q('c6', 'You want to buy medicine.', 'the pharmacy', [
            'the post office',
            'the park',
            'the hotel',
          ]),
        ],
      },
    ),
  ],
};
