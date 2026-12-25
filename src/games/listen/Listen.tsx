import { useMemo } from 'react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { ttsSupported } from '@/lib/tts';
import { t } from '@/i18n';
import { ChoiceList } from '../shared/ChoiceList';
import { FeedbackFooter, GameFrame, verdictTitle } from '../shared/GameFrame';
import { shuffledOptions } from '../shared/choices';
import { useAutoSpeak } from '../shared/useAutoSpeak';
import { MistakeHint } from '../shared/MistakeHint';
import { mistakeWhy } from '../shared/hints';
import { useChoiceAnswer } from '../shared/useChoiceAnswer';
import { useSequence } from '../shared/useSequence';
import type { GameProps } from '../types';

export function Listen({ config, seed, onFinish }: GameProps<'listen'>) {
  const seq = useSequence(config.items, seed, onFinish);
  const q = seq.item;
  const options = useMemo(() => shuffledOptions(q.options, seed, q.id), [q, seed]);
  useAutoSpeak(q.speak);
  const canSpeak = ttsSupported();

  const { picked, correct, select, next, onSkip } = useChoiceAnswer(seq, q.answer);

  return (
    <GameFrame
      index={seq.index}
      total={seq.total}
      title={t('gameTypes.listen')}
      onSkip={onSkip}
      footer={
        seq.phase === 'feedback' ? (
          <FeedbackFooter
            kind={correct ? 'correct' : 'wrong'}
            title={verdictTitle(correct ? 'correct' : 'wrong')}
            detail={
              <>
                <p>
                  You heard: <strong>{q.transcript ?? q.speak}</strong>
                </p>
                {!correct ? (
                  <p>
                    Answer: <strong>{q.answer}</strong>
                  </p>
                ) : null}
                {q.explanation ? <p>{q.explanation}</p> : null}
                {!correct && picked !== null ? (
                  <MistakeHint why={mistakeWhy(q, picked)} lesson={q.lesson} />
                ) : null}
              </>
            }
            isLast={seq.isLast}
            onNext={next}
          />
        ) : null
      }
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="text-2xl font-extrabold text-ink">{t('game.listen.prompt')}</h2>
        <SpeakButton text={q.speak} size="lg" label={t('game.playAgain')} />
        {!canSpeak ? (
          <p className="rounded-xl bg-warning-soft p-3 text-ink" data-testid="tts-fallback">
            {t('common.audioUnavailable')} <strong>{q.speak}</strong>
          </p>
        ) : null}
      </div>
      <ChoiceList
        options={options}
        picked={picked}
        answer={q.answer}
        onSelect={select}
        columns={2}
      />
    </GameFrame>
  );
}

export default Listen;
