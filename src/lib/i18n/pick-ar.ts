import type { Locale } from '@/i18n/config';

/**
 * The single Arabic-resolution primitive for STATIC client-facing copy.
 *
 * Under the `ar` locale, prefer the Arabic value when it is present and
 * non-blank; otherwise fall back to English (never a blank render). Under `en`,
 * always English. Mirrors `preferAr` in `src/lib/content.ts` (which resolves the
 * DB-backed content) — in fact that function now delegates here, so there is one
 * implementation of the rule across the whole app.
 *
 * Every A3 batch uses this same shape: add a parallel `*Ar` value to the static
 * data, then resolve it with `pa(locale, ar, en)`. No second pattern.
 */
export function pa(locale: Locale, ar: string | null | undefined, en: string): string {
  return locale === 'ar' && ar != null && ar.trim().length > 0 ? ar : en;
}
