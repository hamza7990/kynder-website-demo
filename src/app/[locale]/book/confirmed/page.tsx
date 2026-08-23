import type { Metadata } from 'next';
import { StateScene } from '@/components/art/state-scene';
import { book } from '@/data/book';
import { isLocale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';

export const metadata: Metadata = {
  title: book.confirmed.heading,
  robots: { index: false, follow: false },
};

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
      title={book.confirmed.heading}
      line={book.confirmed.body}
      actions={[
        { label: book.confirmed.cta, href: localeHref(locale, '/questions'), variant: 'primary' },
      ]}
    />
  );
}
