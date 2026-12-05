import { useEffect, useState } from 'react';
import { LESSONS, type Lesson, type LessonId } from '@/content/lessons';
import { currentUiLang } from '@/i18n';

type Dict = Readonly<Record<string, string>>;
let persian: Promise<Dict> | undefined;

/** The mini lessons in the app language: titles and rules switch to Persian, German examples stay. */
export function useLessons(): (id: LessonId) => Lesson {
  const fa = currentUiLang() === 'fa';
  const [dict, setDict] = useState<Dict>();
  useEffect(() => {
    if (!fa) return;
    let live = true;
    persian ??= import('@/content/fa').then((m) => m.LESSON_DICT()).then((m) => m.default);
    void persian.then((d) => live && setDict(d));
    return () => {
      live = false;
    };
  }, [fa]);
  return (id) => {
    const l = LESSONS[id];
    return fa && dict ? { ...l, title: dict[l.title] ?? l.title, rule: dict[l.rule] ?? l.rule } : l;
  };
}
