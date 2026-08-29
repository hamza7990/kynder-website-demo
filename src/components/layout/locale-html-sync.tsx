'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { dirFor } from '@/i18n/config';
import { localeFromPathname } from '@/lib/i18n/locale-path';

/**
 * Static-export replacement for the old middleware `x-locale` header.
 *
 * The root layout renders `<html lang="en" dir="ltr">` statically (a static
 * export can't read request headers). This client component then corrects the
 * document's `lang`/`dir` from the URL locale on the PUBLIC site so `/ar/…`
 * renders RTL. The dashboard/auth subtrees manage their own `dir` on an inner
 * wrapper, so we leave `<html>` as English there.
 */
export function LocaleHtmlSync() {
  const pathname = usePathname() ?? '';

  useEffect(() => {
    const isDashboardOrAuth =
      pathname.startsWith('/admin') ||
      pathname.startsWith('/coach') ||
      pathname === '/login';

    const root = document.documentElement;
    if (isDashboardOrAuth) {
      root.lang = 'en';
      root.dir = 'ltr';
      return;
    }
    const locale = localeFromPathname(pathname);
    root.lang = locale;
    root.dir = dirFor(locale);
  }, [pathname]);

  return null;
}
