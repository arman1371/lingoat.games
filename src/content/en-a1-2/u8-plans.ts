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

const U = 'en-a1-2-plans';

const plansWords = vocabList(U, 'برنامه‌ها', [
  ['plan', 'برنامه', '📋'],
  ['party', 'مهمانی', '🎉'],
  ['birthday', 'تولد', '🎂'],
  ['invitation', 'دعوت‌نامه', '✉️'],
  ['present', 'هدیه', '🎁'],
  ['cinema', 'سینما', '🎬'],
  ['concert', 'کنسرت', '🎤'],
  ['trip', 'سفر کوتاه', '🧳'],
  ['picnic', 'پیک‌نیک', '🧺'],
  ['guest', 'مهمان', '🧑‍🤝‍🧑'],
  ['next week', 'هفته‌ی بعد', '⏭️'],
  ['tonight', 'امشب', '🌃'],
]);

const talk = vocabList(U, 'دعوت و پاسخ', [
  ['invite', 'دعوت کردن', '📨'],
  ['come', 'آمدن', '🚶'],
  ['stay', 'ماندن', '🏠'],
  ['would like', 'دوست داشتن (مؤدبانه)', '🙏'],
  ['Let’s', 'بیا … (پیشنهاد)', '🤝'],
  ['I’d love to', 'خیلی دوست دارم', '😍'],
  ['I’m sorry, I can’t', 'متأسفم، نمی‌توانم', '🙁'],
  ['maybe', 'شاید', '🤔'],
  ['of course', 'البته', '👍'],
  ['at what time', 'ساعت چند', '🕒'],
  ['where', 'کجا', '📍'],
  ['bring', 'آوردن', '🎒'],
]);

const all = [...plansWords, ...talk];

export const plans: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-2',
    order: 8,
    title: 'Plans & invitations',
    subtitle: 'برنامه‌ریزی، going to و دعوت',
    emoji: '🎉',
    goals: [
      'درباره‌ی برنامه‌ی آینده حرف بزنم',
      'کسی را دعوت کنم',
      'دعوت را مؤدبانه بپذیرم یا رد کنم',
    ],
    grammar: ['going to', 'would like / Let’s'],
    vocabFields: ['برنامه‌ها', 'دعوت و پاسخ'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'plans-wishes', {
      a: { title: 'برنامه‌ها', description: 'مهمانی، سفر و سرگرمی.', words: plansWords },
      b: { title: 'دعوت و پاسخ', description: 'دعوت کردن و جواب دادن.', words: talk },
      listen: ['party', 'birthday', 'cinema', 'concert', 'invite', 'maybe', 'bring', 'tonight'],
      spell: [
        ['unscramble', 'party', 'مهمانی', '🎉'],
        ['unscramble', 'present', 'هدیه', '🎁'],
        ['type', 'plan', 'برنامه', '📋'],
        ['type', 'trip', 'سفر کوتاه', '🧳'],
        ['type', 'guest', 'مهمان', '🧑‍🤝‍🧑'],
        ['type', 'maybe', 'شاید', '🤔'],
      ],
    }),

    activity(
      U,
      'sort-reply',
      'sortit',
      meta(
        'بپذیر یا رد کن',
        'پاسخ به دعوت را دسته‌بندی کن.',
        ['communication', 'plans-wishes'],
        1,
        3,
      ),
      {
        instruction: 'این پاسخ دعوت را می‌پذیرد یا رد می‌کند؟',
        buckets: [
          { id: 'yes', label: 'می‌پذیرد', emoji: '✅' },
          { id: 'no', label: 'رد می‌کند', emoji: '🚫' },
        ],
        items: cards('c', [
          ['Yes, I’d love to.', 'yes', 'بله، خیلی دوست دارم.'],
          ['Of course!', 'yes', 'البته!'],
          ['Great idea!', 'yes', 'فکر عالی‌ای است!'],
          ['Sorry, I can’t.', 'no', 'متأسفم، نمی‌توانم.'],
          ['I’m busy tonight.', 'no', 'امشب گرفتارم.'],
          ['No, thanks.', 'no', 'نه، ممنون.'],
        ]),
      },
    ),

    activity(
      U,
      'gap-going-to',
      'gapfill',
      meta('going to', 'برنامه‌ی آینده را کامل کن.', ['grammar', 'en-going-to'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I ___ going to cook dinner tonight.',
            'am',
            [
              ['is', 'با I باید am بگذاری.'],
              ['are', 'با I باید am بگذاری.'],
            ],
            'امشب می‌خواهم شام بپزم.',
          ),
          g(
            'g2',
            'She is going ___ visit her aunt.',
            'to',
            [
              ['for', 'بعد از going باید to بیاید.'],
              ['at', 'بعد از going باید to بیاید.'],
            ],
            'او می‌خواهد به دیدن خاله‌اش برود.',
          ),
          g(
            'g3',
            '___ you going to come to the party?',
            'Are',
            [
              ['Do', 'با going to سؤال با be ساخته می‌شود.'],
              ['Is', 'با you باید are بگذاری.'],
            ],
            'می‌خواهی به مهمانی بیایی؟',
          ),
          g(
            'g4',
            'We ___ going to stay at home.',
            'aren’t',
            [
              ['don’t', 'با going to منفی با be ساخته می‌شود.'],
              ['isn’t', 'با we باید aren’t بگذاری.'],
            ],
            'ما نمی‌خواهیم در خانه بمانیم.',
          ),
          g(
            'g5',
            'He’s going to ___ a present.',
            'buy',
            [
              ['buys', 'بعد از going to فعل ساده است.'],
              ['buying', 'بعد از going to فعل ساده است.'],
            ],
            'او می‌خواهد هدیه بخرد.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-invite',
      'gapfill',
      meta('دعوت مؤدبانه', 'عبارت مناسب را انتخاب کن.', ['grammar', 'en-would-like'], 2, 4),
      {
        items: [
          g(
            'g1',
            '___ you like to come to my party?',
            'Would',
            [
              ['Do', 'پیشنهاد مؤدبانه با Would you like to ساخته می‌شود.'],
              ['Are', 'پیشنهاد مؤدبانه با Would you like to ساخته می‌شود.'],
            ],
            'دوست داری به مهمانی‌ام بیایی؟',
          ),
          g(
            'g2',
            '___ go to the cinema!',
            'Let’s',
            [
              ['We', 'برای پیشنهاد Let’s می‌گوییم.'],
              ['Go', 'برای پیشنهاد Let’s می‌گوییم.'],
            ],
            'بیا سینما برویم!',
          ),
          g(
            'g3',
            'Yes, I’d ___ to.',
            'love',
            [
              ['loving', 'عبارت ثابت است: I’d love to.'],
              ['loves', 'عبارت ثابت است: I’d love to.'],
            ],
            'بله، خیلی دوست دارم.',
          ),
          g(
            'g4',
            'Sorry, I ___ come. I’m busy.',
            'can’t',
            [
              ['am', 'برای نمی‌توانم: can’t.'],
              ['don’t', 'برای نمی‌توانم: can’t.'],
            ],
            'متأسفم، نمی‌توانم بیایم. گرفتارم.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('جمله‌های برنامه', 'ترتیب کلمه‌ها را درست کن.', ['grammar', 'en-going-to'], 2, 4),
      {
        items: [
          sent(
            's1',
            'فردا می‌خواهم به سینما بروم.',
            ['I', 'am', 'going', 'to', 'go', 'to', 'the', 'cinema', 'tomorrow.'],
            { extra: ['goes'] },
          ),
          sent('s2', 'می‌خواهی چه کار کنی؟', ['What', 'are', 'you', 'going', 'to', 'do?']),
          sent('s3', 'ما نمی‌خواهیم دیر بمانیم.', ['We', 'aren’t', 'going', 'to', 'stay', 'late.']),
          sent('s4', 'دوست داری امشب بیایی؟', ['Would', 'you', 'like', 'to', 'come', 'tonight?']),
          sent('s5', 'ساعت چند شروع می‌شود؟', ['What', 'time', 'does', 'it', 'start?']),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز برنامه', 'درست یا غلط؟', ['grammar', 'en-going-to'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I am going to cook.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «I going to cook.» درست است.',
            false,
            'فعل be لازم است: I am going to cook.',
          ),
          tf('b3', 'جمله‌ی «Are you going to come?» درست است.', true),
          tf(
            'b4',
            'جمله‌ی «She is going to cooks.» درست است.',
            false,
            'بعد از going to فعل ساده است.',
          ),
          tf('b5', 'جمله‌ی «Would you like some tea?» مؤدبانه است.', true),
          tf(
            'b6',
            'جمله‌ی «Let’s to go.» درست است.',
            false,
            'بعد از Let’s فعل ساده می‌آید: Let’s go.',
          ),
          tf('b7', '«Tonight» یعنی امشب.', true),
          tf('b8', '«I’d love to.» یعنی «نمی‌توانم».', false, 'یعنی خیلی دوست دارم.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('دعوت به مهمانی', 'دوستت تو را دعوت می‌کند.', ['communication', 'plans-wishes'], 2, 4),
      {
        scenes: [
          {
            id: 'party',
            title: 'جشن تولد',
            emoji: '🎂',
            setting: 'دوستت می‌خواهد تو را به تولدش دعوت کند.',
            turns: [
              say(
                'Maya',
                'I’m going to have a party on Saturday. Would you like to come?',
                'شنبه مهمانی می‌گیرم. دوست داری بیایی؟',
              ),
              you(
                'Yes, I’d love to! What time does it start?',
                ['Yes, I love to!', 'عبارت درست: I’d love to.'],
                ['Yes, I’d love to! What time it starts?', 'سؤال با does ساخته می‌شود.'],
              ),
              say(
                'Maya',
                'It starts at seven. Please bring a friend.',
                'ساعت هفت شروع می‌شود. لطفاً یک دوست بیاور.',
              ),
              you('Great! I’m going to bring my brother.', [
                'Great! I going to bring my brother.',
                'فعل be لازم است: I’m going to.',
              ]),
              say('Maya', 'Perfect. What are you going to buy?', 'عالی. چه چیزی می‌خواهی بخری؟'),
              you('I’m going to buy a present.', [
                'I’m going to buys a present.',
                'بعد از going to فعل ساده است.',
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
        'چالش: برنامه‌ها',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'plans-wishes'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'invitation', 'دعوت‌نامه', ['هدیه', 'مهمان', 'برنامه']),
          q('c2', 'She ___ going to travel next week.', 'is', ['are', 'am', 'does']),
          q('c3', 'We aren’t going ___ stay.', 'to', ['for', 'at', 'in']),
          q('c4', 'Which is correct?', 'Are they going to come?', [
            'Do they going to come?',
            'Are they going come?',
            'They are going to comes?',
          ]),
          q('c5', '___ you like some tea?', 'Would', ['Do', 'Are', 'Did']),
          q('c6', 'Choose a polite refusal.', 'Sorry, I can’t come.', [
            'No!',
            'I don’t want.',
            'Go away.',
          ]),
        ],
      },
    ),
  ],
};
