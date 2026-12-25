import { useContext, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { FEEDBACK_TINT, FeedbackBanner, type FeedbackKind } from '@/components/ui/FeedbackBanner';
import { t } from '@/i18n';
import { useFocusOnMount } from './useFocusOnMount';
import { ProgressSlotContext } from './progressSlot';

interface FrameProps {
  index: number;
  total: number;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Offers a Skip button; leave it out once the question is answered. */
  onSkip?: () => void;
}

/**
 * Common chrome for sequential games: progress bar (in the page's top row when it has a slot),
 * content that fills the screen, and a footer under it. The footer is sticky: it sits on the bottom
 * edge while the round fits the screen and stays in thumb reach while a long round (a conversation,
 * a table) scrolls behind it. The "3 / 8" counter
 * is only for screen readers; sighted learners see the bar.
 */
export function GameFrame({ index, total, title, children, footer, onSkip }: Readonly<FrameProps>) {
  const slot = useContext(ProgressSlotContext);
  const bar = (
    <>
      <ProgressBar value={index / total} label={t('game.progress')} />
      <span className="sr-only" data-testid="counter">
        {Math.min(index + 1, total)} / {total}
      </span>
    </>
  );
  return (
    <section
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col"
      aria-label={title ?? t('game.fallbackTitle')}
    >
      {slot ? createPortal(bar, slot) : <div className="pb-2">{bar}</div>}
      <div className="flex flex-1 flex-col gap-4 pb-4 pt-2">{children}</div>
      {/* a feedback panel in here pulls this padding back so its tint reaches the screen edges */}
      {footer || onSkip ? (
        <div className="sticky bottom-0 z-10 bg-bg pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
          {/* at the end and above the main button, so a double tap on Continue cannot hit it */}
          {onSkip ? (
            <div className="flex justify-end">
              <Button variant="ghost" onClick={onSkip} data-testid="skip">
                {t('common.skip')}
              </Button>
            </div>
          ) : null}
          {footer}
        </div>
      ) : null}
    </section>
  );
}

interface FooterProps {
  kind: FeedbackKind;
  title: string;
  detail?: ReactNode;
  isLast: boolean;
  onNext: () => void;
}

/**
 * Feedback panel + Continue button, one tinted surface across the bottom of the screen. The button
 * grabs focus so Enter continues.
 */
export function FeedbackFooter({ kind, title, detail, isLast, onNext }: FooterProps) {
  const nextRef = useFocusOnMount<HTMLButtonElement>();
  return (
    <div
      className={`-mx-4 -mb-[max(1rem,env(safe-area-inset-bottom))] -mt-3 flex flex-col gap-3 rounded-t-3xl px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 ${FEEDBACK_TINT[kind]}`}
    >
      <FeedbackBanner flat kind={kind} title={title}>
        {detail}
      </FeedbackBanner>
      <Button
        ref={nextRef}
        size="lg"
        block
        variant={kind === 'correct' ? 'success' : kind === 'wrong' ? 'danger' : 'primary'}
        onClick={onNext}
        data-testid="continue"
      >
        {isLast ? t('result.title') : t('common.continue')}
      </Button>
    </div>
  );
}

export function verdictTitle(kind: FeedbackKind): string {
  return kind === 'correct'
    ? t('common.correct')
    : kind === 'almost'
      ? t('common.almost')
      : t('common.notQuite');
}
