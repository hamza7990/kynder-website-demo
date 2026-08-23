import { StateScene } from '@/components/art/state-scene';
import { getPublicT } from '@/i18n/public/server';
import { localeHref } from '@/lib/i18n/locale-path';

// Global fallback 404 for non-localized contexts (English). Public routes under
// /[locale] use src/app/[locale]/not-found.tsx, which is locale-aware. Both draw
// their chrome from the public interface dictionary and the same illustrated
// state moment (state-not-found).
export default function NotFound() {
  const t = getPublicT('en');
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
        href: localeHref('en', link.href),
        variant: i === 0 ? 'primary' : 'ghost',
      }))}
    />
  );
}
