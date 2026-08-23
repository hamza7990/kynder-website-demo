import type { Pillar } from '@/data/questions';

/**
 * The decorative silhouette that resolves in an open question's panel, one per
 * pillar. Purely ornamental — `aria-hidden`, `alt=""`, carries nothing the
 * pillar badge above it doesn't already say.
 *
 * Placement: absolutely positioned in the panel's reading-edge whitespace
 * (logical `end`, so it flips in RTL), inside the accordion's `overflow-hidden`
 * so it is clipped with the panel and never contributes to layout — no CLS, and
 * it can never squeeze the steps. Present only at `md`+ (>=1024px); below that
 * the steps run to their full measure and there is no whitespace to place it in
 * without overlap, so it is deliberately absent on phones/tablets.
 *
 * Motion (reveal brush-in + ambient drift) and the multiply/feather compositing
 * live in globals.css under `.pillar-figure`; both collapse to a static settled
 * figure under prefers-reduced-motion. Mounted only while open, so exactly one
 * figure image is ever fetched and the reveal replays on each open.
 */
export function PillarFigure({ pillar }: { pillar: Pillar }) {
  const slug = pillar.toLowerCase().replace(/[ /]+/g, '-');
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute end-0 top-1/2 z-0 hidden w-[232px] -translate-y-1/2 select-none md:block xl:w-[296px] rtl:-scale-x-100"
    >
      <img
        src={`/art/pillar-${slug}.webp`}
        alt=""
        width={800}
        height={1070}
        decoding="async"
        draggable={false}
        className="pillar-figure h-auto w-full"
      />
    </div>
  );
}
