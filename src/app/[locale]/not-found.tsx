import { headers } from 'next/headers';
import { StateScene } from '@/components/art/state-scene';
import { getPublicT } from '@/i18n/public/server';
import { isLocale } from '@/i18n/config';
import { localeHref } from '@/lib/i18n/locale-path';

/**
 * Locale-aware 404 for the public site (A2 Slice 4, C2 illustrated moment).
 * not-found components do NOT receive route params, so the locale is read from
 * the `x-locale` header the middleware sets from the URL prefix (absent →
 * English). Chrome comes from the public interface dictionary; the destination
 * hrefs are locale-prefixed. Rebuilt around the state-not-found artwork (a
 * figure at a fork where the paths diverge) — the two path choices mirror the
 * two ways out.
 */
export default async function LocaleNotFound() {
  const raw = (await headers()).get('x-locale');
  const locale = isLocale(raw) ? raw : 'en';
  const t = getPublicT(locale);

  const links = [
    { label: t('notFound.questionsLabel'), href: '/questions' },
    { label: t('notFound.bookLabel'), href: '/book' },
  ];

  return (
    <StateScene
      artSrc="/art/state-not-found.webp"
      artWidth={1600}
      artHeight={893}
      artClassName="max-w-[600px]"
      eyebrow={t('notFound.code')}
      title={t('notFound.heading')}
      line={t('notFound.body')}
      actions={links.map((link, i) => ({
        label: link.label,
        href: localeHref(locale, link.href),
        variant: i === 0 ? 'primary' : 'ghost',
      }))}
    />
  );
}
