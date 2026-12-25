import { useState } from 'react';
import type { useSequence } from './useSequence';

/** One pick per question (quiz, listen): the pick is graded at once; Continue or Skip clears it. */
export function useChoiceAnswer(
  seq: Pick<ReturnType<typeof useSequence>, 'phase' | 'answer' | 'advance' | 'skip'>,
  answer: string,
) {
  const [picked, setPicked] = useState<string | null>(null);

  const select = (option: string) => {
    if (picked !== null) return;
    setPicked(option);
    seq.answer(option === answer);
  };
  const next = () => {
    setPicked(null);
    seq.advance();
  };
  const skip = () => {
    seq.skip();
    next();
  };

  return {
    picked,
    correct: picked === answer,
    select,
    next,
    onSkip: seq.phase === 'answering' ? skip : undefined,
  };
}
