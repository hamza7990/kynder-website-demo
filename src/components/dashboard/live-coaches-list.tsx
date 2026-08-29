'use client';

import { useState } from 'react';
import { useToast } from '@/components/ui/toast';
import { useDemoStore } from '@/lib/demo/store';
import type { DemoCoach } from '@/lib/demo/seed';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { topics } from '@/data/topics';
import { useT } from '@/i18n/client';

type EditorState =
  | { mode: 'closed' }
  | { mode: 'create' }
  | { mode: 'edit'; coach: DemoCoach };

export function LiveCoachesList() {
  const { showToast } = useToast();
  const t = useT();
  const { coaches, addCoach, updateCoach, deleteCoach, toggleCoachStatus } = useDemoStore();
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState<EditorState>({ mode: 'closed' });

  const filtered = coaches.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.title && c.title.toLowerCase().includes(search.toLowerCase())) ||
      (c.specialties && c.specialties.toLowerCase().includes(search.toLowerCase())),
  );

  const handleToggleStatus = (c: DemoCoach) => {
    toggleCoachStatus(c.id);
    showToast({
      type: 'success',
      title: t('toast.statusChanged'),
      message: t('toast.coachNowStatus', {
        name: c.name,
        status: !c.isActive ? t('statuses.active') : t('statuses.inactive'),
      }),
    });
  };

  const handleDelete = (c: DemoCoach) => {
    if (!confirm(t('coaches.confirmDelete', { name: c.name }))) return;
    deleteCoach(c.id);
    showToast({ type: 'info', title: t('toast.coachRemoved'), message: t('toast.coachDeleted', { name: c.name }) });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get('name')?.toString().trim() ?? '',
      email: fd.get('email')?.toString().trim() ?? '',
      title: fd.get('title')?.toString() ?? '',
      avatar: fd.get('avatar')?.toString() ?? '',
      bio: fd.get('bio')?.toString() ?? '',
      specialties: fd.get('specialties')?.toString() ?? '',
    };
    if (editor.mode === 'edit') {
      updateCoach(editor.coach.id, data);
      showToast({ type: 'success', title: t('common.save'), message: data.name });
    } else {
      addCoach({ ...data, role: 'COACH' });
      showToast({ type: 'success', title: t('coachForm.createAccount'), message: data.name });
    }
    setEditor({ mode: 'closed' });
  };

  const editing = editor.mode === 'edit' ? editor.coach : null;

  return (
    <div className="space-y-6">
      {/* Search & Add Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-ink-10 bg-cream-card p-4 shadow-1">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('coaches.searchPlaceholder')}
            className="w-full rounded-lg border border-ink-20 bg-cream py-2 ps-3 pe-8 text-small text-navy-deep focus:outline-none focus:ring-1 focus:ring-terracotta transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute end-2.5 top-2.5 text-small font-bold text-ink-60 hover:text-navy-deep"
            >
              &times;
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-small font-semibold uppercase tracking-eyebrow text-ink-60">
            {t('coaches.showing', { shown: filtered.length, total: coaches.length })}
          </span>
          <Button type="button" variant="primary" size="sm" onClick={() => setEditor({ mode: 'create' })}>
            + {t('coaches.addNew')}
          </Button>
        </div>
      </div>

      {/* Coaches Table */}
      <div className="overflow-hidden rounded-2xl border border-ink-10 bg-cream-card shadow-1">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-body">
            <thead className="border-b border-ink-10 bg-cream/60 font-sans text-small font-semibold uppercase tracking-eyebrow text-ink-70">
              <tr>
                <th className="px-6 py-4 text-start">{t('coaches.thCoach')}</th>
                <th className="px-6 py-4 text-start">{t('coaches.thRoleTitle')}</th>
                <th className="px-6 py-4 text-start">{t('coaches.thSpecialties')}</th>
                <th className="px-6 py-4 text-start">{t('coaches.thSessions')}</th>
                <th className="px-6 py-4 text-start">{t('coaches.thStatus')}</th>
                <th className="px-6 py-4 text-end">{t('coaches.thActions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-10">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-ink-60">
                    {t('coaches.noMatch')}
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-cream/40 transition-colors duration-fast">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {c.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.avatar}
                            alt={c.name}
                            className="h-10 w-10 rounded-full object-cover shadow-1 hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-bold text-cream">
                            {c.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-semibold text-navy-deep">{c.name}</div>
                          <div className="text-small text-ink-60">{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-md px-2.5 py-0.5 text-small font-semibold ${
                          c.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-info-soft text-info'
                        }`}
                      >
                        {t(`roles.${c.role}`)}
                      </span>
                      <div className="mt-1 text-small text-ink-70">{c.title || t('coaches.defaultTitle')}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex max-w-xs flex-wrap gap-1">
                        {c.specialties ? (
                          c.specialties.split(',').map((s) => (
                            <span
                              key={s}
                              className="rounded-full bg-cream px-2 py-0.5 text-[11px] text-navy-deep border border-ink-10 font-medium"
                            >
                              {s.trim()}
                            </span>
                          ))
                        ) : (
                          <span className="text-small text-ink-60">{t('coaches.generalTopics')}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-navy-deep">
                      <span className="rounded-full bg-ink-10 px-2.5 py-0.5 text-small">
                        {t('dashboard.sessionsCount', { count: c.bookingsCount })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-small font-semibold ${
                          c.isActive ? 'bg-success-soft text-success' : 'bg-ink-10 text-ink'
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${c.isActive ? 'bg-success' : 'bg-ink-40'}`} />
                        {c.isActive ? t('statuses.active') : t('statuses.inactive')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-end space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditor({ mode: 'edit', coach: c })}
                        className="inline-block rounded-md border border-ink-20 bg-cream px-3 py-1.5 text-small font-semibold text-navy-deep hover:bg-cream-card btn-press transition-colors"
                      >
                        {t('common.edit')}
                      </button>

                      {c.role !== 'ADMIN' && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(c)}
                            className="rounded-md border border-ink-20 bg-cream px-3 py-1.5 text-small font-semibold text-ink-70 hover:bg-cream-card btn-press transition-colors"
                          >
                            {c.isActive ? t('coaches.deactivate') : t('coaches.activate')}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(c)}
                            className="rounded-md border border-danger-soft bg-danger-soft px-3 py-1.5 text-small font-semibold text-danger hover:border-danger btn-press transition-colors"
                          >
                            {t('common.delete')}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit modal */}
      {editor.mode !== 'closed' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-2">
            <div className="mb-6 flex items-center justify-between border-b border-ink-10 pb-4">
              <h2 className="font-display text-h3 font-bold text-navy-deep">
                {editing ? t('coachForm.editTitle', { name: editing.name }) : t('coachForm.newTitle')}
              </h2>
              <button
                type="button"
                onClick={() => setEditor({ mode: 'closed' })}
                className="text-body font-bold text-ink-60 hover:text-navy-deep"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Field label={t('coachForm.fullName')} htmlFor="name">
                <Input id="name" name="name" required defaultValue={editing?.name ?? ''} className="bg-cream" />
              </Field>
              <Field label={t('coachForm.email')} htmlFor="email">
                <Input id="email" name="email" type="email" required defaultValue={editing?.email ?? ''} className="bg-cream" />
              </Field>
              <Field label={t('coachForm.title')} htmlFor="title">
                <Input id="title" name="title" defaultValue={editing?.title ?? ''} className="bg-cream" />
              </Field>
              <Field label={t('coachForm.avatarUrl')} htmlFor="avatar">
                <Input id="avatar" name="avatar" defaultValue={editing?.avatar ?? ''} className="bg-cream" />
              </Field>
              <Field label={t('coachForm.bio')} htmlFor="bio">
                <Textarea id="bio" name="bio" rows={4} defaultValue={editing?.bio ?? ''} className="bg-cream" />
              </Field>
              <Field label={t('coachForm.specialties')} htmlFor="specialties">
                <Input id="specialties" name="specialties" defaultValue={editing?.specialties ?? ''} className="bg-cream" />
                <p className="mt-2 text-small text-ink-60">
                  {t('coachForm.availableTopics', { slugs: topics.map((tp) => tp.slug).join(', ') })}
                </p>
              </Field>

              <div className="flex justify-end gap-4 border-t border-ink-10 pt-6">
                <button
                  type="button"
                  onClick={() => setEditor({ mode: 'closed' })}
                  className="rounded-lg border border-ink-20 px-6 py-2.5 text-body font-semibold text-ink-70 hover:bg-cream"
                >
                  {t('coachForm.cancel')}
                </button>
                <Button type="submit" variant="primary" size="md">
                  {editing ? t('coachForm.saveChanges') : t('coachForm.createAccount')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
