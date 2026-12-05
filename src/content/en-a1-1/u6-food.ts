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

const U = 'en-a1-1-food';

const food = vocabList(U, 'غذا و نوشیدنی', [
  ['bread', 'نان', '🍞'],
  ['rice', 'برنج', '🍚'],
  ['egg', 'تخم‌مرغ', '🥚'],
  ['cheese', 'پنیر', '🧀'],
  ['chicken', 'مرغ', '🍗'],
  ['fish', 'ماهی', '🐟'],
  ['apple', 'سیب', '🍎'],
  ['banana', 'موز', '🍌'],
  ['milk', 'شیر', '🥛'],
  ['water', 'آب', '💧'],
  ['tea', 'چای', '🍵'],
  ['coffee', 'قهوه', '☕'],
]);

const meals = vocabList(U, 'وعده‌ها و رستوران', [
  ['breakfast', 'صبحانه', '🥐'],
  ['lunch', 'ناهار', '🥪'],
  ['dinner', 'شام', '🍽️'],
  ['hungry', 'گرسنه', '🤤'],
  ['thirsty', 'تشنه', '🥵'],
  ['menu', 'منو', '📋'],
  ['bill', 'صورت‌حساب', '🧾'],
  ['cheap', 'ارزان', '🏷️'],
  ['expensive', 'گران', '💎'],
  ['I’d like …', 'من … می‌خواهم (مؤدبانه)', '🙏'],
  ['Would you like …?', 'آیا … می‌خواهید؟', '🤲'],
  ['How much is it?', 'قیمتش چقدر است؟', '💶'],
]);

const all = [...food, ...meals];

export const foodUnit: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-a1-1',
    order: 6,
    title: 'Food and drink',
    subtitle: 'غذا، نوشیدنی، رستوران و سفارش مؤدبانه با I’d like',
    emoji: '🍽️',
    goals: ['غذا و نوشیدنی را نام ببرم', 'مؤدبانه سفارش بدهم', 'قیمت را بپرسم و بفهمم'],
    grammar: ['I’d like …', 'Would you like …?'],
    vocabFields: ['غذا و نوشیدنی', 'وعده‌ها و رستوران'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'food-drinks', {
      a: { title: 'غذا و نوشیدنی', description: 'چیزهایی که می‌خوریم و می‌نوشیم.', words: food },
      b: {
        title: 'وعده‌ها و رستوران',
        description: 'وعده‌ها، صفت‌ها و عبارت‌های رستوران.',
        words: meals,
      },
      listen: ['bread', 'rice', 'chicken', 'coffee', 'lunch', 'hungry', 'menu', 'cheap'],
      spell: [
        ['unscramble', 'bread', 'نان', '🍞'],
        ['unscramble', 'apple', 'سیب', '🍎'],
        ['type', 'water', 'آب', '💧'],
        ['type', 'coffee', 'قهوه', '☕'],
        ['type', 'dinner', 'شام', '🍽️'],
        ['type', 'cheese', 'پنیر', '🧀'],
      ],
    }),

    activity(
      U,
      'sort-food-drink',
      'sortit',
      meta(
        'غذا یا نوشیدنی؟',
        'هر کدام را در دسته‌ی درست بگذار.',
        ['vocabulary', 'food-drinks'],
        1,
        3,
      ),
      {
        instruction: 'این را می‌خوریم یا می‌نوشیم؟',
        buckets: [
          { id: 'eat', label: 'می‌خوریم (eat)', emoji: '🍴' },
          { id: 'drink', label: 'می‌نوشیم (drink)', emoji: '🥤' },
        ],
        items: cards('c', [
          ['bread', 'eat', 'نان'],
          ['rice', 'eat', 'برنج'],
          ['cheese', 'eat', 'پنیر'],
          ['apple', 'eat', 'سیب'],
          ['milk', 'drink', 'شیر'],
          ['water', 'drink', 'آب'],
          ['tea', 'drink', 'چای'],
          ['coffee', 'drink', 'قهوه'],
        ]),
      },
    ),

    activity(
      U,
      'gap-would-like',
      'gapfill',
      meta('I’d like …', 'سفارش و پیشنهاد مؤدبانه.', ['grammar', 'en-would-like'], 2, 4),
      {
        items: [
          g(
            'g1',
            'I’d ___ a coffee, please.',
            'like',
            [
              ['want', 'I’d want درست نیست؛ I’d like یا I want.'],
              ['likes', 'بعد از I’d فعل ساده می‌آید.'],
            ],
            'یک قهوه می‌خواهم، لطفاً.',
          ),
          g(
            'g2',
            '___ you like some tea?',
            'Would',
            [
              ['Do', 'برای پیشنهاد مؤدبانه Would you like …?'],
              ['Are', 'Are you like معنی ندارد.'],
            ],
            'کمی چای می‌خواهید؟',
          ),
          g(
            'g3',
            'Yes, ___.',
            'please',
            [
              ['thanks', 'جواب مثبت به پیشنهاد: Yes, please.'],
              ['sorry', 'sorry برای عذرخواهی است.'],
            ],
            'بله، لطفاً.',
          ),
          g(
            'g4',
            'No, ___. I’m not hungry.',
            'thanks',
            [
              ['please', 'برای رد کردن: No, thanks.'],
              ['sorry me', 'این عبارت درست نیست.'],
            ],
            'نه، ممنون. گرسنه نیستم.',
          ),
          g(
            'g5',
            'I’d like ___ apple, please.',
            'an',
            [
              ['a', 'apple با مصوت شروع می‌شود، پس an.'],
              ['the', 'اینجا هنوز چیز مشخصی نیست.'],
            ],
            'یک سیب می‌خواهم، لطفاً.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta('در رستوران', 'جمله‌های رستوران را بساز.', ['grammar', 'en-would-like'], 2, 4),
      {
        items: [
          sent('s1', 'یک قهوه می‌خواهم، لطفاً.', ['I’d', 'like', 'a', 'coffee,', 'please.']),
          sent('s2', 'کمی چای می‌خواهید؟', ['Would', 'you', 'like', 'some', 'tea?']),
          sent('s3', 'قیمتش چقدر است؟', ['How', 'much', 'is', 'it?']),
          sent('s4', 'صورت‌حساب را می‌خواهم، لطفاً.', ['The', 'bill,', 'please.']),
          sent('s5', 'من گرسنه‌ام.', ['I', 'am', 'hungry.'], { extra: ['have'] }),
        ],
      },
    ),

    activity(
      U,
      'market',
      'market',
      meta(
        'در بقالی',
        'سفارش مشتری‌ها را آماده کن و قیمتش را بگو.',
        ['communication', 'shopping', 'food-drinks'],
        2,
        5,
      ),
      {
        products: [
          { id: 'bread', name: 'bread', emoji: '🍞', priceCents: 120 },
          { id: 'milk', name: 'milk', emoji: '🥛', priceCents: 95 },
          { id: 'cheese', name: 'cheese', emoji: '🧀', priceCents: 350 },
          { id: 'apples', name: 'apples (1 kg)', emoji: '🍎', priceCents: 280 },
          { id: 'eggs', name: 'eggs', emoji: '🥚', priceCents: 220 },
          { id: 'coffee', name: 'coffee', emoji: '☕', priceCents: 450 },
        ],
        orders: [
          {
            id: 'o1',
            request: 'I’d like two breads and a milk, please.',
            translation: 'دو نان و یک شیر می‌خواهم، لطفاً.',
            items: [
              { product: 'bread', qty: 2 },
              { product: 'milk', qty: 1 },
            ],
          },
          {
            id: 'o2',
            request: 'A cheese and a coffee, please.',
            translation: 'یک پنیر و یک قهوه، لطفاً.',
            items: [
              { product: 'cheese', qty: 1 },
              { product: 'coffee', qty: 1 },
            ],
          },
          {
            id: 'o3',
            request: 'I’d like two eggs and a kilo of apples.',
            translation: 'دو بسته تخم‌مرغ و یک کیلو سیب می‌خواهم.',
            items: [
              { product: 'eggs', qty: 2 },
              { product: 'apples', qty: 1 },
            ],
          },
          {
            id: 'o4',
            request: 'Three milks and a bread, please.',
            translation: 'سه شیر و یک نان، لطفاً.',
            items: [
              { product: 'milk', qty: 3 },
              { product: 'bread', qty: 1 },
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta('بلیتز سفارش', 'درست یا غلط؟', ['grammar', 'en-would-like'], 2, 2),
      {
        seconds: 45,
        statements: [
          tf('b1', 'جمله‌ی «I’d like a tea, please.» مؤدبانه است.', true),
          tf(
            'b2',
            'جمله‌ی «I want a tea.» مؤدبانه‌ترین راه سفارش است.',
            false,
            'I’d like مؤدبانه‌تر است.',
          ),
          tf('b3', 'جمله‌ی «Would you like some water?» یک پیشنهاد است.', true),
          tf(
            'b4',
            'جمله‌ی «Would you likes some water?» درست است.',
            false,
            'بعد از would فعل ساده است: like.',
          ),
          tf('b5', '«Breakfast» یعنی صبحانه.', true),
          tf('b6', '«Cheap» یعنی گران.', false, 'cheap یعنی ارزان؛ expensive یعنی گران.'),
          tf('b7', 'برای رد کردن مؤدبانه می‌گوییم «No, thanks.»', true),
          tf('b8', '«Dinner» یعنی ناهار.', false, 'dinner شام است و lunch ناهار.'),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta('در کافه', 'مؤدبانه سفارش بده.', ['communication', 'food-drinks'], 2, 4),
      {
        scenes: [
          {
            id: 'cafe',
            title: 'سفارش در کافه',
            emoji: '☕',
            setting: 'وارد یک کافه می‌شوی.',
            turns: [
              say('Waiter', 'Good morning! What would you like?', 'صبح بخیر! چه می‌خواهید؟'),
              you(
                'I’d like a coffee, please.',
                ['I want coffee.', 'درست است ولی تند است؛ I’d like مؤدبانه‌تر است.'],
                ['I’m fine, thanks.', 'سؤال درباره‌ی سفارش بود.'],
              ),
              say('Waiter', 'Would you like some bread too?', 'کمی نان هم می‌خواهید؟'),
              you('No, thanks.', ['Yes, I’m.', 'جواب به Would you like …? این نیست.']),
              say('Waiter', 'That’s two euros fifty.', 'می‌شود دو یورو و پنجاه.'),
              you('Here you are. Thank you!', [
                'You’re welcome.',
                'این جواب thank you است، نه قیمت.',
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
        'چالش: غذا و سفارش',
        'همه‌ی آموخته‌ها را آزمایش کن.',
        ['vocabulary', 'food-drinks'],
        3,
        3,
      ),
      {
        questions: [
          qs('c1', 'expensive', 'گران', ['ارزان', 'گرسنه', 'تشنه']),
          q('c2', 'You order a tea politely.', 'I’d like a tea, please.', [
            'I want tea.',
            'Give me tea.',
            'Tea!',
          ]),
          q('c3', 'Someone says “Would you like some coffee?” You don’t want it.', 'No, thanks.', [
            'Yes, please.',
            'You’re welcome.',
            'Sorry, I’d like.',
          ]),
          q('c4', 'I’d like ___ egg, please.', 'an', ['a', 'the', 'two']),
          q('c5', 'You are thirsty. You say:', 'I’d like some water.', [
            'I’d like some bread.',
            'I’m hungry.',
            'I’d like a menu.',
          ]),
          q('c6', 'How much is it? – It’s ___.', 'two euros', [
            'two years',
            'two people',
            'two hours',
          ]),
        ],
      },
    ),
  ],
};
