import Link from 'next/link';
import { buttonVariants, Container, SectionHeader } from '@/components/ui';
import { Reveal, staggerDelay } from '@/lib/motion';
import { topicsPreview as staticTopicsPreview } from '@/data/home';
import { topics as staticTopics, type Topic } from '@/data/topics';
import { TopicCard } from '@/components/topics/topic-card';
import type { Locale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';
import { Section } from './section';

// Six topic cards, each routing to /book pre-filled with that topic's slug.
// No coach names, photos or bios — visitors choose a topic, not a face. Topics
// come from the DB (falling back to topics.ts) so admin edits appear here too.
type TopicsPreviewContent = { heading: string; lead: string; count: number; linkLabel: string; href: string };

export function TopicsPreview({
  topics = staticTopics,
  topicsPreview = staticTopicsPreview,
  locale = 'en',
}: {
  topics?: Topic[];
  topicsPreview?: TopicsPreviewContent;
  locale?: Locale;
}) {
  const preview = topics.slice(0, topicsPreview.count);
  return (
    // 120 padding; cream-card surface — a deliberate shift that groups the six
    // topic cards into one "browse" zone, set apart from the narrative sections.
    <Section space="md" surface="white">
      <Container>
        <Reveal>
          <SectionHeader as="h2" title={topicsPreview.heading} lead={topicsPreview.lead} />
        </Reveal>

        <ul className="mt-12 grid gap-6 xs:grid-cols-2 md:grid-cols-3">
          {preview.map((t, i) => (
            <li key={t.slug}>
              <Reveal delay={staggerDelay(i)} className="h-full">
                <TopicCard topic={t} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <Link
            href={localeHref(locale, topicsPreview.href)}
            className={buttonVariants({ variant: 'ghost', size: 'md' })}
          >
            {topicsPreview.linkLabel}
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
