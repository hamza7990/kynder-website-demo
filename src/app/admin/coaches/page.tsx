'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { LiveCoachesList } from '@/components/dashboard/live-coaches-list';
import { useT } from '@/i18n/client';

export default function AdminCoachesPage() {
  const t = useT();

  return (
    <div className="space-y-8">
      <PageHeader
        title={t('coaches.title')}
        description={t('coaches.description')}
        badge={t('coaches.badge')}
      />

      <LiveCoachesList />
    </div>
  );
}
