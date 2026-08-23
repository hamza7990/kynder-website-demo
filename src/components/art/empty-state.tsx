import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  /** Decorative artwork (state-*.webp), aria-hidden. */
  artSrc: string;
  artWidth: number;
  artHeight: number;
  title: string;
  hint?: string;
  className?: string;
}

/**
 * An admin empty-state moment: artwork, one line, an optional quiet hint —
 * inside the dashboard's card surface. Presentational and hook-free, so it
 * renders in both server (messages) and client (bookings list) trees. The art
 * composites via `.state-figure` and reveals once on mount; reduced motion →
 * static.
 */
export function EmptyState({ artSrc, artWidth, artHeight, title, hint, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-ink-10 bg-cream-card p-10 text-center sm:p-12',
        className,
      )}
    >
      <img
        src={artSrc}
        alt=""
        aria-hidden="true"
        width={artWidth}
        height={artHeight}
        decoding="async"
        className="state-figure mx-auto w-full max-w-[240px]"
      />
      <p className="mt-6 text-lead font-semibold text-navy-deep">{title}</p>
      {hint ? <p className="mx-auto mt-1.5 max-w-[40ch] text-small text-ink-60">{hint}</p> : null}
    </div>
  );
}
