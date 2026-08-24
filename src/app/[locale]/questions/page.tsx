import type { Metadata } from 'next';
import { TrackLink } from '@/components/analytics/track-link';
import { buttonVariants, Container } from '@/components/ui';
import { closingCta, closingLine, heading, pillars, questionsPageAr } from '@/data/questions';
import { QuestionsExperience } from '@/components/questions/questions-experience';
import { buildPageMetadata, pageSeo } from '@/data/seo';
import { isLocale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';
import { pa } from '@/lib/i18n/pick-ar';
import { FaqJsonLd } from '@/components/seo/faq-json-ld';
import { getQuestionsContent } from '@/lib/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : 'en';
  return buildPageMetadata(pageSeo.questions, pa(loc, questionsPageAr.heading, heading), loc);
}

// Rendered per request so admin edits to questions appear immediately.
export const dynamic = 'force-dynamic';

export default async function QuestionsPage({
  params,
}: {
  params?: Promise<{ locale: string }>;
} = {}) {
  const resolved = params ? await params : { locale: 'en' };
  const locale = isLocale(resolved.locale) ? resolved.locale : 'en';
  const questions = await getQuestionsContent(locale);
  return (
    <section className="py-section-lg">
      {/* Warm the decorative pillar figures at idle priority so the one that
          resolves on open is already cached — it never makes the reader wait.
          prefetch (not preload) keeps it off the critical path. */}
      {pillars.map((p) => (
        <link
          key={p}
          rel="prefetch"
          as="image"
          href={`/art/pillar-${p.toLowerCase().replace(/[ /]+/g, '-')}.webp`}
        />
      ))}
      <FaqJsonLd />
      <Container>
        <h1 className="max-w-[18ch] text-balance font-display text-h2 tracking-display text-navy-deep md:text-display-2">
          {pa(locale, questionsPageAr.heading, heading)}
        </h1>

        <div className="mt-12">
          <QuestionsExperience questions={questions} locale={locale} />
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 border-t border-ink-10 pt-12">
          <p className="max-w-[54ch] text-lead text-ink-80">{pa(locale, questionsPageAr.closingLine, closingLine)}</p>
          <TrackLink
            event="booking_cta_click"
            href={localeHref(locale, '/book')}
            className={buttonVariants({ variant: 'primary', size: 'md' })}
          >
            {pa(locale, questionsPageAr.closingCta, closingCta)}
          </TrackLink>
        </div>
      </Container>
    </section>
  );
}
