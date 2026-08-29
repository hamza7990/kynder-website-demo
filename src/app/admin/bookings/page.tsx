'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { LiveBookingsList } from '@/components/dashboard/live-bookings-list';
import { useToast } from '@/components/ui/toast';
import { useDemoStore } from '@/lib/demo/store';
import { topics } from '@/data/topics';
import { useT } from '@/i18n/client';

export default function AdminBookingsPage() {
  const t = useT();
  const toast = useToast();
  const { coaches, addBooking } = useDemoStore();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().slice(0, 16);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const topicSlug = fd.get('topicSlug')?.toString() ?? '';
    const coachId = fd.get('coachId')?.toString() || '';
    const coach = coaches.find((c) => c.id === coachId) || null;
    addBooking({
      clientName: fd.get('clientName')?.toString() ?? '',
      clientEmail: fd.get('clientEmail')?.toString() ?? '',
      clientPhone: fd.get('clientPhone')?.toString() || null,
      topicSlug,
      topicTitle: topics.find((tp) => tp.slug === topicSlug)?.title ?? null,
      coachId: coachId || null,
      coach: coach ? { id: coach.id, name: coach.name, email: coach.email } : null,
      date: fd.get('date')?.toString() || new Date().toISOString(),
      notes: fd.get('notes')?.toString() || null,
      status: 'PENDING',
    });
    toast.showToast({ type: 'success', title: t('bookings.scheduleSession'), message: fd.get('clientName')?.toString() ?? '' });
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10">
      <PageHeader
        title={t('bookings.title')}
        description={t('bookings.description')}
        badge={t('bookings.badge')}
      />

      {/* Manual Booking Card */}
      <div className="rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-1 hover-lift transition-colors">
        <h2 className="border-b border-ink-10 pb-3 font-display text-h3 font-bold text-navy-deep">
          + {t('bookings.manualHeading')}
        </h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Field label={t('bookings.clientName')} htmlFor="clientName">
              <Input id="clientName" name="clientName" placeholder={t('bookings.clientNamePlaceholder')} required className="bg-cream" />
            </Field>

            <Field label={t('bookings.clientEmail')} htmlFor="clientEmail">
              <Input id="clientEmail" name="clientEmail" type="email" placeholder={t('bookings.clientEmailPlaceholder')} required className="bg-cream" />
            </Field>

            <Field label={t('bookings.clientPhone')} htmlFor="clientPhone">
              <Input id="clientPhone" name="clientPhone" placeholder={t('bookings.clientPhonePlaceholder')} className="bg-cream" />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Field label={t('bookings.topic')} htmlFor="topicSlug">
              <select
                id="topicSlug"
                name="topicSlug"
                required
                className="w-full rounded-lg border border-ink-20 bg-cream p-3 text-body text-navy-deep focus:outline-none"
              >
                {topics.map((tp) => (
                  <option key={tp.slug} value={tp.slug}>
                    {tp.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('bookings.assignCoach')} htmlFor="coachId">
              <select
                id="coachId"
                name="coachId"
                className="w-full rounded-lg border border-ink-20 bg-cream p-3 text-body text-navy-deep focus:outline-none"
              >
                <option value="">{t('bookings.autoMatch')}</option>
                {coaches.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({t(`roles.${c.role}`)})
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('bookings.dateTime')} htmlFor="date">
              <Input id="date" name="date" type="datetime-local" min={minDate} required className="bg-cream" />
            </Field>
          </div>

          <Field label={t('bookings.notes')} htmlFor="notes">
            <Textarea id="notes" name="notes" rows={2} placeholder={t('bookings.notesPlaceholder')} className="bg-cream" />
          </Field>

          <Button type="submit" variant="primary" size="md">
            {t('bookings.scheduleSession')}
          </Button>
        </form>
      </div>

      {/* Live Interactive List */}
      <LiveBookingsList userRole="ADMIN" />
    </div>
  );
}
