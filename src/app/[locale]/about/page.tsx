import type { Metadata } from 'next';
import { TrackLink } from '@/components/analytics/track-link';
import { buttonVariants, Container } from '@/components/ui';
import { Reveal } from '@/lib/motion';
import { about as staticAbout, aboutAr } from '@/data/about';
import { book, bookAr } from '@/data/book';
import { site } from '@/data/site';
import { buildPageMetadata, pageSeo } from '@/data/seo';
import type { Locale } from '@/i18n/config';
import { isLocale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';
import { pa } from '@/lib/i18n/pick-ar';
import { JsonLd } from '@/components/seo/json-ld';
import { getFoundersContent, type FounderProfile } from '@/lib/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : 'en';
  const heading = loc === 'ar' ? aboutAr.headingMeetFounders : staticAbout.heading;
  return buildPageMetadata(pageSeo.about, heading, loc);
}

// Rendered per request so founder-profile edits appear immediately.
export const dynamic = 'force-dynamic';

const isRenderable = (v: string | null): v is string => !!v && /^(https?:\/\/|\/)/.test(v);

function FounderCard({ founder, locale = 'en' }: { founder: FounderProfile; locale?: Locale }) {
  const paragraphs = (founder.bio ?? '').split(/\n{2,}/).filter((p) => p.trim().length > 0);
  return (
    // `immediate`: founder profiles are above the fold — they must paint at first
    // paint, never wait on the scroll observer (which could leave them blank).
    <Reveal immediate className="w-full max-w-[26rem]">
      <article className="flex h-full flex-col gap-5">
        <div className="relative w-full">
          {isRenderable(founder.portrait) ? (
            <>
              {/* Warm organic shape behind the portrait */}
              <div aria-hidden="true" className="absolute -inset-6 z-0 rounded-full bg-terracotta/10 blur-3xl" />
              <div className="relative z-10">
                <img
                  src={founder.portrait}
                  alt={founder.name}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-2"
                />
              </div>
            </>
          ) : (
            <div className="relative z-10 flex aspect-[4/5] w-full items-center justify-center rounded-2xl border border-ink-20 bg-cream-card p-8 text-center shadow-1">
              <span className="text-small text-ink-70">{founder.portrait ?? pa(locale, aboutAr.pendingPortrait, '[PENDING: portrait]')}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-h3 text-navy-deep">{founder.name}</h2>
          {founder.title ? (
            <p className="text-body font-semibold text-terracotta-text">{founder.title}</p>
          ) : (
            <p className="text-small text-ink-60">{pa(locale, aboutAr.pendingTitle, '[PENDING: title]')}</p>
          )}
          {paragraphs.length > 0 ? (
            <div className="flex flex-col gap-3">
              {paragraphs.map((p, i) => (
                <p key={i} className="max-w-[60ch] text-body text-ink-80">
                  {p}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-small text-ink-60">{pa(locale, aboutAr.pendingBio, '[PENDING: bio]')}</p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default async function AboutPage({
  params,
}: {
  params?: Promise<{ locale: string }>;
} = {}) {
  const resolved = params ? await params : { locale: 'en' };
  const locale = isLocale(resolved.locale) ? resolved.locale : 'en';
  const founders = await getFoundersContent(locale);

  // Count-aware heading — works for two, one, or none. No hardcoded two-column
  // layout: founders flow in a centred wrap, so one card centres and two sit
  // side by side without a collapsed grid.
  const heading =
    locale === 'ar'
      ? founders.length === 1
        ? aboutAr.headingMeetName(founders[0]!.name)
        : aboutAr.headingMeetFounders
      : founders.length === 1
        ? `Meet ${founders[0]!.name}`
        : 'Meet the founders';

  return (
    <section className="py-section-lg">
      {/* Person structured data per PUBLISHED founder — only facts that exist are
          asserted; nothing still [PENDING] is emitted as a claim. */}
      {founders.map((f) => (
        <JsonLd
          key={f.id}
          data={{
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: f.name,
            url: `${site.url}${pageSeo.about.path}`,
            ...(f.title ? { jobTitle: f.title } : {}),
            ...(f.bio && !f.bio.includes('[PENDING') ? { description: f.bio } : {}),
            worksFor: { '@type': 'Organization', name: site.name, url: site.url },
          }}
        />
      ))}

      <Container>
        <div className="flex flex-col gap-16">
          <Reveal immediate>
            <h1 className="max-w-[22ch] text-balance font-display text-h2 tracking-display text-navy-deep md:text-display-2">
              {heading}
            </h1>
          </Reveal>

          {founders.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-16">
              {founders.map((f) => (
                <FounderCard key={f.id} founder={f} locale={locale} />
              ))}
            </div>
          ) : null}

          <Reveal className="flex justify-start">
            <TrackLink
              event="booking_cta_click"
              href={localeHref(locale, '/book')}
              className={buttonVariants({ variant: 'primary', size: 'md' })}
            >
              {pa(locale, bookAr.heading, book.heading)}
            </TrackLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

