import type { Metadata, Viewport } from 'next';
import { Inter, Lora, IBM_Plex_Sans_Arabic, Markazi_Text, Noto_Sans_Arabic } from 'next/font/google';
import '@/styles/globals.css';
import { Analytics } from '@/components/analytics/analytics';
import { AppShell } from '@/components/layout/app-shell';
import { ViewTransitions } from '@/components/layout/view-transitions';
import { LocaleHtmlSync } from '@/components/layout/locale-html-sync';
import { site } from '@/data/site';
import { pageSeo, ogImage } from '@/data/seo';
import { getSiteContent } from '@/lib/content';
import { getPublicDictionary } from '@/i18n/public/config';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

// Arabic UI face for the admin/coach dashboard in RTL mode. Lora and Inter have
// no Arabic coverage, so this provides proper, legible Arabic at small sizes in
// tables. Self-hosted by next/font (no runtime Google requests).
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-plex',
  display: 'swap',
});

// PUBLIC BRAND Arabic pairing (Workstream A / A2): a warm editorial Naskh for
// headings (Markazi Text) + a clean quiet sans for body (Noto Sans Arabic) —
// the Arabic analogue of Lora + Inter. Distinct from the admin's Plex face.
//
// preload:false is deliberate: these are only applied on the /ar public locale.
// Not preloading means /en pages never fetch the Arabic woff2 (next/font still
// downloads a face when its glyphs are actually rendered, so /ar gets them).
const markazi = Markazi_Text({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-markazi',
  display: 'swap',
  preload: false,
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-arabic',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageSeo.home.absoluteTitle ?? site.name,
    template: `%s | ${site.name}`,
  },
  description: pageSeo.home.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_GB',
    title: pageSeo.home.absoluteTitle ?? site.name,
    description: pageSeo.home.description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageSeo.home.absoluteTitle ?? site.name,
    description: pageSeo.home.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Static export: no request headers, so <html> renders with the English/LTR
  // default at build time. `LocaleHtmlSync` (client) corrects lang/dir from the
  // URL locale on the public site — /ar/… becomes RTL after hydration. The
  // dashboard manages its own dir on an inner wrapper.
  const locale = 'en' as const;

  // Header/Footer copy comes from the shipped seed data (src/data) — no database.
  const siteContent = await getSiteContent();
  const publicDict = getPublicDictionary(locale);
  return (
    <html
      lang={locale}
      dir="ltr"
      className={`${lora.variable} ${inter.variable} ${plexArabic.variable} ${markazi.variable} ${notoArabic.variable}`}
    >
      <body>
        <LocaleHtmlSync />
        <Analytics />
        <ViewTransitions />
        <AppShell site={siteContent} dict={publicDict}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
