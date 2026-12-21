import { DEFAULT_LANGUAGE, type LanguageId } from './languages';
import type { LevelMeta } from './schema';

/** French is on its way: A1.1 is the pilot, the other CEFR half-levels are listed without content. */
const FRENCH_COMING_SOON: LevelMeta[] = [];

/** CEFR order of the French levels, so a level that becomes available stays in its place. */
const FRENCH_ORDER = [
  'a1-1',
  'a1-2',
  'a2-1',
  'a2-2',
  'b1-1',
  'b1-2',
  'b2-1',
  'b2-2',
  'c1-1',
  'c1-2',
  'c2-1',
  'c2-2',
].map((id) => `fr-${id}`);

const FRENCH_LEVELS: LevelMeta[] = (
  [
    {
      language: 'fr',
      id: 'fr-a1-1',
      title: 'A1.1',
      subtitle:
        'First steps: greetings, introductions, numbers, family, hobbies, food, town and time',
      status: 'available',
      load: () => import('./fr-a1-1'),
    },
    {
      language: 'fr',
      id: 'fr-a1-2',
      title: 'A1.2',
      subtitle:
        'Everyday life: daily routine, family events, home, holidays, health, work, nature and learning French',
      status: 'available',
      load: () => import('./fr-a1-2'),
    },
    {
      language: 'fr',
      id: 'fr-a2-1',
      title: 'A2.1',
      subtitle:
        'Life stories, outings, memories, housing, portraits, the future, cooking and school',
      status: 'available',
      load: () => import('./fr-a2-1'),
    },
    {
      language: 'fr',
      id: 'fr-a2-2',
      title: 'A2.2',
      subtitle:
        'Health, media, responsible shopping, travel, studies and work, and nature, with pronouns, the subjunctive and the conditional',
      status: 'available',
      load: () => import('./fr-a2-2'),
    },
    {
      language: 'fr',
      id: 'fr-c1-2',
      title: 'C1.2',
      subtitle:
        'Games, family, health, ecology, history and the Francophonie – the subjunctive, conditional, connectors and argumentation',
      status: 'available',
      load: () => import('./fr-c1-2'),
    },
    {
      language: 'fr',
      id: 'fr-b2-2',
      title: 'B2.2',
      subtitle:
        'Press and disinformation, health, solidarity, justice, culture, science, economy, history, cities, society, climate and debate',
      status: 'available',
      load: () => import('./fr-b2-2'),
    },
    {
      language: 'fr',
      id: 'fr-b2-1',
      title: 'B2.1',
      subtitle:
        'Identities, life stories and health, then doubt and feeling with the subjunctive, migration, cause and consequence, narrative past, cities and housing',
      status: 'available',
      load: () => import('./fr-b2-1'),
    },
    {
      language: 'fr',
      id: 'fr-b1-1',
      title: 'B1.1',
      subtitle:
        'Living together, memories, work, consumption, the French-speaking world, the media, time, studies, critical thinking and feelings',
      status: 'available',
      load: () => import('./fr-b1-1'),
    },
    {
      language: 'fr',
      id: 'fr-b1-2',
      title: 'B1.2',
      subtitle:
        'Travel, hypotheses and regrets, the environment, city life, reported speech, studies, sport and culture',
      status: 'available',
      load: () => import('./fr-b1-2'),
    },
    {
      language: 'fr',
      id: 'fr-c2-1',
      title: 'C2.1',
      subtitle:
        'Registers, humour, narrative tenses, cause and concession, the subjunctive, emphasis, institutions and debate at near-native level',
      status: 'available',
      load: () => import('./fr-c2-1'),
    },
    {
      language: 'fr',
      id: 'fr-c1-1',
      title: 'C1.1',
      subtitle: 'Media, society, work and technology, with the grammar of formal argument',
      status: 'available',
      load: () => import('./fr-c1-1'),
    },
    ...FRENCH_COMING_SOON,
    {
      language: 'fr',
      id: 'fr-c2-2',
      title: 'C2.2',
      subtitle:
        'Arts, literature, cinema, heritage, law, media, civic engagement, climate, proverbs and figures of style at near-native level',
      status: 'available',
      load: () => import('./fr-c2-2'),
    },
  ] satisfies LevelMeta[]
).sort((a, b) => FRENCH_ORDER.indexOf(a.id) - FRENCH_ORDER.indexOf(b.id));

/** English is only offered to Persian speakers (see `uiLangs` in languages.ts); A1 to C2 (A1.1 to C2.2). */
const ENGLISH_LEVELS: LevelMeta[] = [
  {
    language: 'en',
    id: 'en-a1-1',
    title: 'A1.1',
    subtitle: 'اولین قدم‌ها: سلام و احوال‌پرسی، معرفی، عدد، خانواده، سرگرمی، غذا، شهر و ساعت',
    status: 'available',
    load: () => import('./en-a1-1'),
  },
  {
    language: 'en',
    id: 'en-a1-2',
    title: 'A1.2',
    subtitle: 'زندگی روزمره: برنامه‌ی روز، خانه، خرید، هوا، سلامت، شهر، گذشته و برنامه‌ها',
    status: 'available',
    load: () => import('./en-a1-2'),
  },
  {
    language: 'en',
    id: 'en-a2-1',
    title: 'A2.1',
    subtitle: 'سفر، مقایسه، تجربه‌ها، توصیه‌ها و پیش‌بینی',
    status: 'available',
    load: () => import('./en-a2-1'),
  },
  {
    language: 'en',
    id: 'en-a2-2',
    title: 'A2.2',
    subtitle: 'کار، تلفن، سلامت، مقایسه، شخصیت و برنامه‌ی آینده',
    status: 'available',
    load: () => import('./en-a2-2'),
  },
  {
    language: 'en',
    id: 'en-b1-1',
    title: 'B1.1',
    subtitle: 'خبر و تجربه، کودکی، قصه‌گویی، مجهول، خرید و شکایت، قانون و حدس، رؤیا و توصیه',
    status: 'available',
    load: () => import('./en-b1-1'),
  },
  {
    language: 'en',
    id: 'en-b1-2',
    title: 'B1.2',
    subtitle:
      'پشیمانی، نقل‌قول، سؤال غیرمستقیم، question tag، فعل + ing یا to، جمله‌ی موصولی، آینده، تعمیر و خدمات',
    status: 'available',
    load: () => import('./en-b1-2'),
  },
  {
    language: 'en',
    id: 'en-b2-1',
    title: 'B2.1',
    subtitle:
      'زبان فرضی، حدس درباره‌ی گذشته، مجهول گزارشی، آینده و پیش‌بینی، پیوندها، جمله‌ی وصفی، تعیین‌کننده‌ها، افعال عبارتی',
    status: 'available',
    load: () => import('./en-b2-1'),
  },
  {
    language: 'en',
    id: 'en-b2-2',
    title: 'B2.2',
    subtitle:
      'وارونگی، جمله‌ی شکافته، احتیاط در بیان، اسم‌سازی و لحن رسمی، جمله‌واره‌ها و حذف، اصطلاح‌ها، ساخت واژه، ساختارهای رسمی',
    status: 'available',
    load: () => import('./en-b2-2'),
  },
  {
    language: 'en',
    id: 'en-c1-1',
    title: 'C1.1',
    subtitle:
      'بازبینی ظریف زمان‌ها، افعال عبارتی سه‌بخشی، جمله‌واره‌های پیشرفته، پیوندهای رسمی، الگوهای پیچیده‌ی فعل، مقایسه‌ی دقیق و گزارش آکادمیک',
    status: 'available',
    load: () => import('./en-c1-1'),
  },
  {
    language: 'en',
    id: 'en-c1-2',
    title: 'C1.2',
    subtitle:
      'انسجام متن، وارونگی مکانی و سبکی، مجهول پیشرفته، شرطی فراتر از if، ساختارهای مقدماتی it و there، صفت‌های مرکب، حروف اضافه‌ی پیچیده و زبان نقد',
    status: 'available',
    load: () => import('./en-c1-2'),
  },
  {
    language: 'en',
    id: 'en-c2-1',
    title: 'C2.1',
    subtitle:
      'تسلط بر سطوح زبان، بلاغت و اقناع، استعاره‌های مفهومی، معماری نحو، کنایه و معناشناسی ضمنی، وجه التزامی ثابت، زبان تیترها و ظرافت واژگانی',
    status: 'available',
    load: () => import('./en-c2-1'),
  },
  {
    language: 'en',
    id: 'en-c2-2',
    title: 'C2.2',
    subtitle:
      'سبک ادبی، زبان حقوق و سیاست، گونه‌های جهانی انگلیسی، ضرب‌المثل و اشارات فرهنگی، فلسفه و اخلاق، هنر، سیاست‌گذاری اقلیمی و جمع‌بندی سطح استادی',
    status: 'available',
    load: () => import('./en-c2-2'),
  },
];

/**
 * Level catalogue. To add a level: create `src/content/<level-id>/index.ts` that default-exports a
 * `LevelContent`, then flip the entry below to `available` and point `load` at it.
 */
export const LEVELS: LevelMeta[] = [
  {
    language: 'de',
    id: 'a1-1',
    title: 'A1.1',
    subtitle: 'First steps: greetings, family, hobbies, time and shopping',
    status: 'available',
    load: () => import('./a1-1'),
  },
  {
    language: 'de',
    id: 'a1-2',
    title: 'A1.2',
    subtitle: 'Everyday life: town, home, work, health, travel and services',
    status: 'available',
    load: () => import('./a1-2'),
  },
  {
    language: 'de',
    id: 'a2-1',
    title: 'A2.1',
    subtitle: 'Online life, plans, travel, flat hunting, offices, school and job search',
    status: 'available',
    load: () => import('./a2-1'),
  },
  {
    language: 'de',
    id: 'a2-2',
    title: 'A2.2',
    subtitle:
      'Learning, sport, neighbours, music, wishes, post, travel, banking and the world of work',
    status: 'available',
    load: () => import('./a2-2'),
  },
  {
    language: 'de',
    id: 'b1-1',
    title: 'B1.1',
    subtitle:
      'Luck, entertainment, health, languages, work, services, living together, friendship, future, celebrations, environment and mishaps',
    status: 'available',
    load: () => import('./b1-1'),
  },
  {
    language: 'de',
    id: 'b1-2',
    title: 'B1.2',
    subtitle:
      'Colleagues, digital life, consumer rights, courses, customs, volunteering, politics, history, city and country, home and Europe, theatre and the B1 exam',
    status: 'available',
    load: () => import('./b1-2'),
  },
  {
    language: 'de',
    id: 'b2-1',
    title: 'B2.1',
    subtitle:
      'Relationships, minimalism, well-being, body language, teamwork, life paths, society, housing, media, science, travel and climate at upper-intermediate level',
    status: 'available',
    load: () => import('./b2-1'),
  },
  {
    language: 'de',
    id: 'b2-2',
    title: 'B2.2',
    subtitle:
      'Relationships, nutrition, university, complaints, fitness, regional languages, economy and tourism, art, recent history, sustainable cities, stress and decisions, media and law',
    status: 'available',
    load: () => import('./b2-2'),
  },
  {
    language: 'de',
    id: 'c1-1',
    title: 'C1.1',
    subtitle:
      'Time and pace, media, language, manners, tourism, work, career paths, study, consumption, economy and society',
    status: 'available',
    load: () => import('./c1-1'),
  },
  {
    language: 'de',
    id: 'c1-2',
    title: 'C1.2',
    subtitle:
      'Finance, medicine and food, law, psychology, city and village, literature, film and art, international business, research, teamwork, sustainability and talks',
    status: 'available',
    load: () => import('./c1-2'),
  },
  {
    language: 'de',
    id: 'c2-1',
    title: 'C2.1',
    subtitle:
      'Nuance and style, working life, economy, digitalisation, AI and research, medicine, mind and wellbeing, media and debate',
    status: 'available',
    load: () => import('./c2-1'),
  },
  {
    language: 'de',
    id: 'c2-2',
    title: 'C2.2',
    subtitle:
      'Art, literature, heritage, law, politics, civil society, climate, idioms and arguing at near-native level',
    status: 'available',
    load: () => import('./c2-2'),
  },
  ...FRENCH_LEVELS,
  ...ENGLISH_LEVELS,
];

const levelsByLanguage = new Map<LanguageId, LevelMeta[]>();

/** Levels of one language. The array is stable per language, so it is safe as a hook dependency. */
export function levelsOf(language: LanguageId = DEFAULT_LANGUAGE): LevelMeta[] {
  let levels = levelsByLanguage.get(language);
  if (!levels) {
    levels = LEVELS.filter((l) => l.language === language);
    levelsByLanguage.set(language, levels);
  }
  return levels;
}

/**
 * The level an activity belongs to. Activity ids start with their level id (`a1-2-…`, `fr-a1-1-…`), so
 * this works for languages whose content is not loaded.
 */
export function levelOfActivityId(activityId: string): LevelMeta | undefined {
  return LEVELS.find((l) => activityId.startsWith(`${l.id}-`));
}

export function getLevelMeta(id: string): LevelMeta | undefined {
  return LEVELS.find((l) => l.id === id);
}
