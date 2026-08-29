'use client';

import { useState } from 'react';
import { useToast } from '@/components/ui/toast';
import { useT } from '@/i18n/client';
import { Button } from '@/components/ui';
import { setAdminLocale } from '@/lib/demo/auth';
import type { Locale } from '@/i18n/config';

/**
 * Per-admin interface-language control (static demo). Persists the choice to
 * localStorage and reloads so the dashboard layout re-reads it and applies
 * dir/lang + the Arabic font across the dashboard.
 */
export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const t = useT();
  const { showToast } = useToast();
  const [selected, setSelected] = useState<Locale>(currentLocale);
  const isPending = false;

  const save = () => {
    setAdminLocale(selected);
    showToast({ type: 'success', title: t('toast.success'), message: t('profile.languageSaved') });
    if (typeof window !== 'undefined') window.location.reload();
  };

  return (
    <div className="rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-1 space-y-6">
      <div>
        <h2 className="border-b border-ink-10 pb-3 font-display text-h3 font-bold text-navy-deep">
          {t('profile.languageHeading')}
        </h2>
        <p className="mt-3 text-small text-ink-70">{t('profile.languageDescription')}</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="block flex-1">
          <span className="mb-1 block font-sans text-small font-semibold uppercase tracking-eyebrow text-ink-70">
            {t('profile.languageLabel')}
          </span>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value === 'ar' ? 'ar' : 'en')}
            className="w-full rounded-lg border border-ink-20 bg-cream p-3 text-body text-navy-deep focus:outline-none focus:ring-1 focus:ring-terracotta"
          >
            <option value="en">{t('profile.english')}</option>
            <option value="ar">{t('profile.arabic')}</option>
          </select>
        </label>

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={save}
          isLoading={isPending}
          disabled={selected === currentLocale || isPending}
        >
          {t('profile.saveLanguage')}
        </Button>
      </div>
    </div>
  );
}
