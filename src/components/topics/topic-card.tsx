import { TrackLink } from '@/components/analytics/track-link';
import { cn } from '@/lib/cn';
import type { Topic, Cluster } from '@/data/topics';
import type { Locale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';

function ClusterVisual({ cluster }: { cluster: Cluster }) {
  // Soft, abstract shapes that convey the meaning of the cluster without being literal icons.
  // Using the brand palette (terracotta, gold, navy) with opacity (currentColor).
  switch (cluster) {
    case 'conversations':
      // Two overlapping forms (connection)
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-terracotta/40" aria-hidden="true">
          <circle cx="9" cy="12" r="6" fill="currentColor" />
          <circle cx="15" cy="12" r="6" fill="currentColor" className="opacity-60 mix-blend-multiply" />
        </svg>
      );
    case 'team-trust':
      // Wide containing form (foundation/support)
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-navy-deep/20" aria-hidden="true">
          <path d="M4 16 C 4 10, 20 10, 20 16" fill="currentColor" />
          <circle cx="12" cy="12" r="3" fill="currentColor" className="opacity-60" />
        </svg>
      );
    case 'self':
      // Singular centered form (focus/awareness)
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-gold/40" aria-hidden="true">
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="3" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'growth':
      // Upward expanding form
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-terracotta/30" aria-hidden="true">
          <path d="M6 18 C 10 18, 14 14, 18 6 L 18 18 Z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * A topic card: a real <a> to /book?topic={slug}, its accessible name the topic
 * title. Hover = 2px lift + shadow + background change.
 */
export function TopicCard({ topic, locale = 'en' }: { topic: Topic; locale?: Locale }) {
  return (
    <TrackLink
      event="topic_selected"
      eventProps={{ topic: topic.slug }}
      href={localeHref(locale, `/book?topic=${topic.slug}`)}
      aria-label={topic.title}
      // Shared-element continuity: this card morphs into the booking page's
      // selected-topic header (same view-transition-name for this slug).
      style={{ viewTransitionName: `topic-${topic.slug}` }}
      className={cn(
        'group focus-ring flex h-full flex-col gap-3 rounded-lg border border-cream-card bg-cream p-6',
        'transition-[transform,border-color,box-shadow,background-color] duration-base ease-out',
        'hover:border-terracotta/20 hover:shadow-1 hover:bg-white motion-safe:hover:-translate-y-0.5',
      )}
    >
      <ClusterVisual cluster={topic.cluster} />
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-h4 text-navy-deep">
          {topic.title}
        </h3>
        <p className="text-body text-ink-70">{topic.blurb}</p>
      </div>
    </TrackLink>
  );
}
