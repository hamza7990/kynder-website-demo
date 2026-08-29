import { StateScene } from '@/components/art/state-scene';
import { getPublicT } from '@/i18n/public/server';
import { localeHref } from '@/lib/i18n/locale-path';

/**
 * Public 404. In the static export there are no request headers and not-found
 * components receive no route params, so the copy defaults to English; the
 * destination hrefs are locale-prefixed (English here).
 */
export default function LocaleNotFound() {
  const locale = 'en' as const;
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
