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

const U = 'en-a2-1-hotel';

const hotel = vocabList(U, 'در هتل', [
  ['room', 'اتاق', '🛏️'],
  ['key', 'کلید', '🔑'],
  ['reception', 'پذیرش', '🛎️'],
  ['single room', 'اتاق یک‌نفره', '1️⃣'],
  ['double room', 'اتاق دو‌نفره', '2️⃣'],
  ['breakfast', 'صبحانه', '🥐'],
  ['bill', 'صورت‌حساب', '🧾'],
  ['towel', 'حوله', '🧖'],
  ['lift', 'آسانسور', '🛗'],
  ['floor', 'طبقه', '🏢'],
  ['Wi-Fi', 'اینترنت بی‌سیم', '📶'],
  ['night', 'شب (اقامت)', '🌙'],
]);

const requests = vocabList(U, 'درخواست مؤدبانه', [
  ['could', 'می‌شود (درخواست مؤدبانه)', '🙏'],
  ['please', 'لطفاً', '😊'],
  ['of course', 'البته', '👌'],
  ['certainly', 'حتماً', '✅'],
  ['I’m sorry', 'متأسفم', '😔'],
  ['reserve', 'رزرو کردن', '📅'],
  ['cancel', 'لغو کردن', '❌'],
  ['stay', 'اقامت کردن', '🏨'],
  ['check out', 'تسویه و خروج', '🚪'],
  ['problem', 'مشکل', '⚠️'],
  ['repeat', 'تکرار کردن', '🔁'],
  ['bring', 'آوردن', '🛒'],
]);

const all = [...hotel, ...requests];

export const hotelUnit: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a2-1',
    order: 6,
    title: 'At the hotel',
    subtitle: 'درخواست مؤدبانه با Could',
    emoji: '🏨',
    goals: ['اتاق رزرو کنم', 'مؤدبانه چیزی بخواهم', 'به درخواست دیگران جواب بدهم'],
    grammar: ['Could I …?', 'Could you …?', 'of course / certainly'],
    vocabFields: ['در هتل', 'درخواست مؤدبانه'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'customer-service', {
      a: { title: 'در هتل', description: 'چیزهایی که در هتل لازم داریم.', words: hotel },
      b: {
        title: 'درخواست مؤدبانه',
        description: 'عبارت‌هایی برای خواستن و جواب دادن.',
        words: requests,
      },
      listen: [
        'reception',
        'towel',
        'breakfast',
        'certainly',
        'reserve',
        'cancel',
        'problem',
        'repeat',
      ],
      spell: [
        ['unscramble', 'room', 'اتاق', '🛏️'],
        ['unscramble', 'towel', 'حوله', '🧖'],
        ['type', 'breakfast', 'صبحانه', '🥐'],
        ['type', 'reception', 'پذیرش', '🛎️'],
        ['type', 'certainly', 'حتماً', '✅'],
        ['type', 'problem', 'مشکل', '⚠️'],
      ],
    }),

    activity(
      U,
      'gap-could',
      'gapfill',
      meta('Could I / Could you', 'جمله‌ی مؤدبانه را کامل کن.', ['grammar', 'en-a21-could'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ I have the key, please?',
            'Could',
            [
              ['Do', 'برای درخواست مؤدبانه Could I …؟ می‌گوییم.'],
              ['Am', 'این فعل در این سؤال جا نمی‌افتد؛ Could لازم است.'],
            ],
            'می‌شود کلید را بگیرم؟',
          ),
          g(
            'g2',
            'Could you ___ me, please?',
            'help',
            [
              ['helping', 'بعد از could فعل ساده می‌آید.'],
              ['to help', 'بعد از could، to نمی‌آید.'],
            ],
            'می‌توانید کمکم کنید؟',
          ),
          g(
            'g3',
            'Could you ___ that, please?',
            'repeat',
            [
              ['repeating', 'بعد از could فعل ساده می‌آید.'],
              ['to repeat', 'بعد از could، to نمی‌آید.'],
            ],
            'لطفاً تکرار می‌کنید؟',
          ),
          g(
            'g4',
            '___ I have a room for two nights?',
            'Could',
            [
              ['Are', 'برای درخواست Could I have …؟ می‌گوییم.'],
              ['Does', 'با I نمی‌آید و درخواست نیست.'],
            ],
            'می‌شود یک اتاق برای دو شب داشته باشم؟',
          ),
          g(
            'g5',
            'Could I ___ breakfast in my room?',
            'have',
            [
              ['having', 'بعد از could فعل ساده می‌آید.'],
              ['to have', 'بعد از could، to نمی‌آید.'],
            ],
            'می‌شود صبحانه را در اتاقم بخورم؟',
          ),
          g(
            'g6',
            'Sorry, ___ you speak more slowly?',
            'could',
            [
              ['do', 'Do you speak یعنی «حرف می‌زنی؟»؛ درخواست نیست.'],
              ['are', 'Are you speak غلط است.'],
            ],
            'ببخشید، می‌شود آرام‌تر صحبت کنید؟',
          ),
        ],
      },
    ),

    activity(
      U,
      'sort-ask-answer',
      'sortit',
      meta('درخواست یا جواب؟', 'هر جمله را دسته‌بندی کن.', ['grammar', 'en-a21-could'], 2, 3),
      {
        instruction: 'جمله درخواست است یا پاسخ به درخواست؟',
        buckets: [
          { id: 'ask', label: 'درخواست', emoji: '🙋' },
          { id: 'answer', label: 'پاسخ', emoji: '💬' },
        ],
        items: cards('c', [
          ['Could you help me?', 'ask', 'می‌توانید کمکم کنید؟'],
          ['Could I have the bill?', 'ask', 'می‌شود صورت‌حساب را بگیرم؟'],
          ['Could you repeat that?', 'ask', 'می‌شود تکرار کنید؟'],
          ['Of course!', 'answer', 'البته!'],
          ['Certainly, sir.', 'answer', 'حتماً، آقا.'],
          ['I’m sorry, but we are full.', 'answer', 'متأسفم، اما جا نداریم.'],
        ]),
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های مؤدبانه', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-a21-could'], 2, 4),
      {
        items: [
          sent('s1', 'می‌شود کلید را بگیرم؟', ['Could', 'I', 'have', 'the', 'key?'], {
            extra: ['to'],
          }),
          sent('s2', 'می‌توانید کمکم کنید؟', ['Could', 'you', 'help', 'me?']),
          sent('s3', 'می‌شود یک اتاق دو‌نفره داشته باشم؟', [
            'Could',
            'I',
            'have',
            'a',
            'double',
            'room?',
          ]),
          sent('s4', 'لطفاً تکرار می‌کنید؟', ['Could', 'you', 'repeat', 'that,', 'please?']),
          sent('s5', 'می‌شود صبحانه را به اتاقم بیاورید؟', [
            'Could',
            'you',
            'bring',
            'breakfast',
            'to',
            'my',
            'room?',
          ]),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز درخواست', 'درست یا غلط؟', ['grammar', 'en-a21-could'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «Could you help me?» یک درخواست مؤدبانه است.', true),
          tf('b2', 'جمله‌ی «Could you to help me?» درست است.', false, 'بعد از could، to نمی‌آید.'),
          tf(
            'b3',
            'جمله‌ی «I want a room.» مؤدبانه‌ترین راه خواستن اتاق است.',
            false,
            'مؤدبانه: Could I have a room?',
          ),
          tf('b4', '«Certainly» یعنی حتماً.', true),
          tf('b5', 'جمله‌ی «Could I have the bill?» درست است.', true),
          tf(
            'b6',
            'جمله‌ی «Could I to have the bill?» درست است.',
            false,
            'بعد از could، to نمی‌آید.',
          ),
          tf('b7', 'ثبت ورود را در reception انجام می‌دهیم.', true),
          tf('b8', '«Of course» جواب مثبت به یک درخواست است.', true),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در پذیرش هتل', 'مؤدبانه اتاق بگیر.', ['communication', 'tourism'], 2, 4),
      {
        scenes: [
          {
            id: 'reception',
            title: 'ثبت ورود',
            emoji: '🛎️',
            setting: 'عصر به هتل می‌رسی.',
            turns: [
              say(
                'Receptionist',
                'Good evening. How can I help you?',
                'عصر بخیر. چه کمکی از من برمی‌آید؟',
              ),
              you('Good evening. Could I have a double room for two nights?', [
                'Good evening. I want a double room.',
                'برای درخواست مؤدبانه: Could I have …؟',
              ]),
              say('Receptionist', 'Certainly. Here is your key.', 'حتماً. این هم کلیدتان.'),
              you('Thank you. Could you tell me the Wi-Fi password?', [
                'Thank you. Could you to tell me the Wi-Fi password?',
                'بعد از could، to نمی‌آید.',
              ]),
              say(
                'Receptionist',
                'Of course. It is on the card.',
                'البته. روی کارت نوشته شده است.',
              ),
              you('Great. Could I have breakfast in my room?', [
                'Great. Could I having breakfast in my room?',
                'بعد از could فعل ساده می‌آید: have.',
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
      meta('چالش: هتل', 'همه‌ی آموخته‌ها را آزمایش کن.', ['vocabulary', 'customer-service'], 3, 3),
      {
        questions: [
          qs('c1', 'towel', 'حوله', ['کلید', 'آسانسور', 'طبقه']),
          q('c2', '___ you help me, please?', 'Could', ['Do', 'Are', 'Am']),
          q('c3', 'Which is polite?', 'Could I have the bill, please?', [
            'Give me the bill.',
            'I want the bill.',
            'Bill, now!',
          ]),
          q('c4', 'Could you ___ the door?', 'open', ['opening', 'to open', 'opens']),
          qs('c5', 'certainly', 'حتماً', ['متأسفم', 'لطفاً', 'مشکل']),
          q('c6', 'The place where guests get their keys is the …', 'reception', [
            'floor',
            'lift',
            'towel',
          ]),
        ],
      },
    ),
  ],
};
