import { MASCOT_MOODS, MASCOT_PARTS, MASCOT_SHAPES, type MascotMood } from './mascotData';

export type { MascotMood };

interface Props {
  mood?: MascotMood;
  size?: number;
  /** Accessible name; the mascot is decorative when omitted. */
  title?: string;
  className?: string;
  /** Idle animation (blink, bob, mood extras); off for repeated small avatars. */
  animated?: boolean;
}

/** Goaty, the Lingoat mascot, as inline SVG. */
export function Mascot({ mood = 'happy', size = 96, title, className, animated = true }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
      data-mood={mood}
    >
      {title ? <title>{title}</title> : null}
      <g className={animated ? 'goaty' : undefined}>
        {MASCOT_MOODS[mood].map((i) => {
          const s = MASCOT_SHAPES[i]!;
          const part = animated ? MASCOT_PARTS[i] : undefined;
          return (
            <path
              key={i}
              className={part && `goaty-${part}`}
              d={s.d}
              fill={s.fill ?? 'none'}
              fillOpacity={s.opacity}
              stroke={s.stroke}
              strokeWidth={s.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
    </svg>
  );
}
