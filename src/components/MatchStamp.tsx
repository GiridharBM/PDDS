interface MatchStampProps {
  score: number;
  size?: number;
}

/**
 * Signature element: the Match Stamp.
 * Circular percentage mark, slightly rotated, perforated (dashed) edge.
 * - 75–100 → pine (strong)
 * - 55–74  → signal (promising)
 * - below  → neutral ink outline (stretch)
 * Numeric text always rendered for screen readers + colour independence.
 */
export default function MatchStamp({ score, size = 76 }: MatchStampProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const tone =
    clamped >= 75
      ? 'text-pine border-pine'
      : clamped >= 55
        ? 'text-signal border-signal'
        : 'text-ink border-ink/40';
  const label =
    clamped >= 75 ? 'Strong match' : clamped >= 55 ? 'Promising match' : 'Stretch match';

  return (
    <div
      className="inline-flex shrink-0 flex-col items-center gap-1"
      style={{ transform: 'rotate(-6deg)' }}
      role="img"
      aria-label={`${clamped} percent match — ${label}`}
    >
      <div
        className={`flex items-center justify-center rounded-full border-2 border-dashed bg-paper ${tone}`}
        style={{ width: size, height: size }}
      >
        <div
          className="flex items-center justify-center rounded-full border border-current"
          style={{ width: size - 12, height: size - 12 }}
        >
          <span className="font-mono text-lg font-bold tabular-nums" aria-hidden="true">
            {clamped}
          </span>
        </div>
      </div>
      <span className="font-mono text-[11px] font-medium tracking-wide" aria-hidden="true">
        MATCH
      </span>
    </div>
  );
}
