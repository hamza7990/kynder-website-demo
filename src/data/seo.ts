/**
 * Per-page SEO copy: unique <title> and meta description for each route.
 *
 * Descriptions are AUTHORED for search/social (the brief supplies none) and are
 * composed only from facts already in the brief — the positioning paragraph, the
 * page names, the confirmed proof points — with no added claims or hype. They are
 * flagged in docs/PENDING.md for client review, since they are the one class of
 * on-page text not lifted verbatim from the brief.
 *
 * Titles keep the "%s | KYNDER" template from the root layout; `home` overrides
 * the template with the brand's own line.
 */

import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { pa } from '@/lib/i18n/pick-ar';
import { site } from './site';

/** Prefix a canonical page path with a locale: '/' → '/en', '/about/' → '/en/about/'. */
function localizePath(locale: Locale, path: string): string {
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

export interface PageSeo {
  /** Absolute path, used for the canonical URL and Open Graph URL. */
  path: string;
  /** Full <title> when the route needs to override the template (home only). */
  absoluteTitle?: string;
  /** Arabic override for `absoluteTitle` (A3 DRAFT). */
  absoluteTitleAr?: string;
  description: string;
  /** Arabic meta/OG description (A3 DRAFT — awaiting owner approval). */
  descriptionAr: string;
}

export const pageSeo = {
  home: {
    path: '/',
    absoluteTitle: 'KYNDER — Kind leadership is strong leadership',
    absoluteTitleAr: 'KYNDER — القيادة اللطيفة قيادة قوية',
    description:
      'Human-led leadership coaching with Dr. Shereen Williams, grounded in doctoral research into what makes leaders effective across cultures.',
    descriptionAr:
      'تدريب قيادي إنساني الطابع مع د. شيرين ويليامز، يستند إلى أبحاث دكتوراه في ما يجعل القادة فاعلين عبر الثقافات.',
  },
  questions: {
    path: '/questions/',
    description:
      'The 10 Leadership Questions — each with five small, practical steps to work through at your own pace.',
    descriptionAr:
      'أسئلة القيادة العشرة — لكلٍّ منها خمس خطوات عمليّة صغيرة تخوضها على وتيرتك الخاصّة.',
  },
  topics: {
    path: '/topics/',
    description:
      'Choose a coaching topic, not a face. Kynder matches you to the right accredited coach for the area you want to work on.',
    descriptionAr:
      'اختَر موضوعًا للتدريب، لا وجهًا. تطابقك KYNDER مع المدرِّب المعتمَد المناسب للمجال الذي تريد العمل عليه.',
  },
  book: {
    path: '/book/',
    description:
      'Book a 1-on-1 leadership coaching session. Pick your topic and Kynder matches you to the right coach.',
    descriptionAr:
      'احجز جلسة تدريب قيادي فرديّة. اختَر موضوعك وتطابقك KYNDER مع المدرِّب المناسب.',
  },
  about: {
    path: '/about/',
    description:
      'Dr. Shereen Williams — leadership coach with 25+ years of experience and doctoral research across 17+ countries.',
    descriptionAr:
      'د. شيرين ويليامز — مدرِّبة قيادة بخبرة تتجاوز 25 عامًا وأبحاث دكتوراه في أكثر من 17 دولة.',
  },
  contact: {
    path: '/contact/',
    description: 'Get in touch with Kynder about leadership coaching and 1-on-1 sessions.',
    descriptionAr: 'تواصَل مع KYNDER بشأن التدريب القيادي والجلسات الفرديّة.',
  },
} satisfies Record<string, PageSeo>;

/** Open Graph image (generated at build by src/app/opengraph-image.tsx). */
export const ogImageAlt = 'KYNDER — kind leadership is strong leadership';
/** Arabic OG image alt (A3 DRAFT). */
export const ogImageAltAr = 'KYNDER — القيادة اللطيفة قيادة قوية';

/**
 * Absolute-relative ref to the generated OG image. Set explicitly on every page:
 * a page-level `openGraph` object replaces the one from the file convention, so
 * the image must be re-declared or it drops off sub-pages. metadataBase resolves
 * it to an absolute URL; the route serves the PNG regardless of query string.
 */
export const ogImage = { url: '/opengraph-image', width: 1200, height: 630, alt: ogImageAlt };

/**
 * Build a page's Metadata for a given locale: unique title + description, a
 * locale-correct canonical URL, hreflang alternates (en/ar + x-default), and
 * matching Open Graph / Twitter fields. The OG/Twitter image is injected for
 * every route by the opengraph-image file convention, so it is not set here.
 *
 * A3: descriptions, the home absolute title and the OG image alt are resolved to
 * Arabic under /ar via `pa` (DRAFT). `title` is passed in already-localized by the
 * caller (page name from the localized data). The hreflang wiring is unchanged.
 */
export function buildPageMetadata(seo: PageSeo, title: string, locale: Locale = 'en'): Metadata {
  const absoluteTitle = pa(locale, seo.absoluteTitleAr, seo.absoluteTitle ?? '') || undefined;
  const description = pa(locale, seo.descriptionAr, seo.description);
  const fullTitle = absoluteTitle ?? `${title} | ${site.name}`;
  const canonical = localizePath(locale, seo.path);
  const languages = {
    en: localizePath('en', seo.path),
    ar: localizePath('ar', seo.path),
    'x-default': localizePath('en', seo.path),
  };
  const image = { ...ogImage, alt: pa(locale, ogImageAltAr, ogImageAlt) };
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      locale: locale === 'ar' ? 'ar_AR' : 'en_GB',
      images: [image],
    },
    // card + image must be repeated here: a page-level `twitter` object replaces
    // the root one rather than deep-merging, so it would otherwise fall back to
    // 'summary' and drop the image.
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
