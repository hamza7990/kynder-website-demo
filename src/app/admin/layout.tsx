'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { I18nProvider } from '@/i18n/client';
import { cn } from '@/lib/cn';
import { Sidebar } from '@/components/dashboard/sidebar';
import { DemoStoreProvider } from '@/lib/demo/store';
import { getAdminLocale, getDemoSession, type DemoSession } from '@/lib/demo/auth';
import { dirFor, type Locale } from '@/i18n/config';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<DemoSession | null>(null);
  const [locale, setLocale] = useState<Locale>('en');

  // Static build has no middleware, so the auth guard runs on the client. Until
  // the session is verified we render nothing — this prevents the dashboard from
  // flashing before an unauthenticated visitor is bounced to /login.
  useEffect(() => {
    const s = getDemoSession();
    if (!s || s.role !== 'ADMIN') {
      router.replace('/login?redirect=/admin');
      return;
    }
    setSession(s);
    setLocale(getAdminLocale());
  }, [router]);

  if (!session) return null;

  const dir = dirFor(locale);

  // dir/lang are set HERE (on the dashboard subtree), never on <html> — the
  // public site stays lang="en" dir="ltr". Logical CSS properties mirror the
  // layout from this single attribute.
  return (
    <I18nProvider locale={locale}>
      <DemoStoreProvider>
        <div
          dir={dir}
          lang={locale}
          className={cn('flex min-h-screen bg-cream text-ink', locale === 'ar' && 'font-arabic')}
        >
          <Sidebar user={session} />
          <main className="flex-1 overflow-y-auto p-8 lg:p-12">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </DemoStoreProvider>
    </I18nProvider>
  );
}
