'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { EmptyState } from '@/components/art/empty-state';
import { useDemoStore } from '@/lib/demo/store';
import { useT } from '@/i18n/client';
import { formatDateTime } from '@/lib/format';

export default function AdminMessagesPage() {
  const t = useT();
  const { messages, setMessageHandled } = useDemoStore();

  return (
    <div className="space-y-8">
      <PageHeader
        title={t('messages.title')}
        description={t('messages.description')}
        badge={t('messages.badge')}
      />

      {messages.length === 0 ? (
        <EmptyState
          artSrc="/art/state-quiet.webp"
          artWidth={1200}
          artHeight={670}
          title={t('messages.empty')}
        />
      ) : (
        <ul className="space-y-4">
          {messages.map((m) => (
            <li key={m.id} className="rounded-2xl border border-ink-10 bg-cream-card p-6 shadow-1">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-navy-deep">{m.name}</span>
                    <a href={`mailto:${m.email}`} className="text-small text-terracotta-text hover:underline">
                      {m.email}
                    </a>
                    {m.handled && (
                      <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-small font-semibold text-success">
                        {t('messages.handled')}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-small text-ink-60">{formatDateTime(m.createdAt)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setMessageHandled(m.id, !m.handled)}
                  className="rounded-md border border-ink-20 bg-cream px-3 py-1.5 text-small font-semibold text-navy-deep transition-colors hover:bg-cream-card"
                >
                  {m.handled ? t('messages.markUnhandled') : t('messages.markHandled')}
                </button>
              </div>

              <p className="mt-4 whitespace-pre-wrap border-t border-ink-10 pt-4 text-body text-ink-80">
                {m.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
