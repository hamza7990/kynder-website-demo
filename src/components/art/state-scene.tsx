import Link from 'next/link';
import { buttonVariants, Container } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface StateSceneAction {
  label: string;
  href: string;
  variant?: 'primary' | 'ghost';
}

export interface StateSceneProps {
  /** Decorative artwork (state-*.webp). Rendered aria-hidden — the heading carries the meaning. */
  artSrc: string;
  artWidth: number;
  artHeight: number;
  /** Display-size cap for the art, e.g. 'max-w-[600px]'. */
  artClassName?: string;
  /** Use the scale-in "settling into place" reveal (booking-confirmed peak). */
  arrival?: boolean;
  eyebrow?: string;
  title: string;
  line?: string;
  actions: StateSceneAction[];
}

/**
 * A full-page state moment: artwork, one line of type, one clear action —
 * composed as a single centred moment that fills most of the viewport, not a
 * paragraph with a picture pasted on top. Used for the 404 and the
 * booking-confirmed arrival. The art composites via `.state-figure`
 * (multiply + feather) and reveals once on mount; reduced motion → static.
 */
export function StateScene({
  artSrc,
  artWidth,
  artHeight,
  artClassName,
  arrival = false,
  eyebrow,
  title,
  line,
  actions,
}: StateSceneProps) {
  return (
    <section className="grid min-h-[68vh] place-items-center py-section-md">
      <Container>
        <div className="mx-auto flex max-w-[54rem] flex-col items-center gap-8 text-center">
          <img
            src={artSrc}
            alt=""
            aria-hidden="true"
            width={artWidth}
            height={artHeight}
            decoding="async"
            className={cn('state-figure w-full', arrival && 'state-figure--arrival', artClassName)}
          />
          <div className="flex flex-col items-center gap-5">
            {eyebrow ? (
              <span className="font-sans text-small font-semibold uppercase tracking-eyebrow text-navy">
                {eyebrow}
              </span>
            ) : null}
            <h1 className="font-display text-h2 tracking-display text-navy-deep md:text-display-2">
              {title}
            </h1>
            {line ? <p className="max-w-[48ch] text-lead text-ink-80">{line}</p> : null}
            {actions.length > 0 ? (
              <div className="mt-2 flex w-full flex-col gap-3 xs:w-auto xs:flex-row xs:justify-center">
                {actions.map((a, i) => (
                  <Link
                    key={a.href}
                    href={a.href}
                    className={buttonVariants({
                      variant: a.variant ?? (i === 0 ? 'primary' : 'ghost'),
                      size: 'md',
                    })}
                  >
                    {a.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
