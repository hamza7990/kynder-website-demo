import type { Metadata } from 'next';
import { StateScene } from '@/components/art/state-scene';
import { book, bookAr } from '@/data/book';
import { isLocale } from '@/i18n/config';
import { pa } from '@/lib/i18n/pick-ar';
import { localeHref } from '@/lib/i18n/locale-path';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : 'en';
  return {
    title: pa(loc, bookAr.confirmed.heading, book.confirmed.heading),
    robots: { index: false, follow: false },
  };
}

/**
 * The booking-confirmed arrival — the emotional peak of the site. Rebuilt as a
 * composed moment around the state-arrival artwork (two chairs turned to face
 * each other inside a circle: a seat held for you), with the confirmation as one
 * line and a single clear onward action. The art uses the scale-in "settling
 * into place" reveal.
 */
export default async function BookingConfirmedPage({
  params,
}: {
  params?: Promise<{ locale: string }>;
} = {}) {
  const resolved = params ? await params : { locale: 'en' };
  const locale = isLocale(resolved.locale) ? resolved.locale : 'en';
  return (
    <StateScene
      artSrc="/art/state-arrival.webp"
      artWidth={1600}
      artHeight={1195}
      artClassName="max-w-[460px]"
      arrival
      title={pa(locale, bookAr.confirmed.heading, book.confirmed.heading)}
      line={pa(locale, bookAr.confirmed.body, book.confirmed.body)}
      actions={[
        { label: pa(locale, bookAr.confirmed.cta, book.confirmed.cta), href: localeHref(locale, '/questions'), variant: 'primary' },
      ]}
    />
  );
}
