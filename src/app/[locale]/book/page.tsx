import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container } from '@/components/ui';
import { book, bookAr } from '@/data/book';
import { BookContent } from '@/components/book/book-content';
import { buildPageMetadata, pageSeo } from '@/data/seo';
import { isLocale } from '@/i18n/config';
import { pa } from '@/lib/i18n/pick-ar';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : 'en';
  return buildPageMetadata(pageSeo.book, pa(loc, bookAr.heading, book.heading), loc);
}

import { getBookContent } from '@/lib/content';

export default async function BookPage({
  params,
}: {
  params?: Promise<{ locale: string }>;
} = {}) {
  const resolved = params ? await params : { locale: 'en' };
  const locale = isLocale(resolved.locale) ? resolved.locale : 'en';
  const bookContentData = await getBookContent(locale);
  return (
    <section className="py-section-lg">
      <Container>
        <h1 className="max-w-[18ch] text-balance font-display text-h2 tracking-display text-navy-deep md:text-display-2">
          {pa(locale, bookAr.heading, book.heading)}
        </h1>
        <div className="mt-12">
          {/* useSearchParams needs a Suspense boundary in the static export. */}
          <Suspense fallback={<div aria-hidden="true" className="min-h-[28rem]" />}>
            <BookContent details={bookContentData.details} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
