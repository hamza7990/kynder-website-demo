'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { Button, Field, Input } from '@/components/ui';
import { useDemoStore } from '@/lib/demo/store';
import { useToast } from '@/components/ui/toast';
import { pillars } from '@/data/questions';
import { useT } from '@/i18n/client';

function collectSteps(fd: FormData, prefix: string): string[] {
  const out: string[] = [];
  for (let i = 1; i <= 5; i += 1) {
    const v = fd.get(`${prefix}${i}`)?.toString().trim() ?? '';
    if (v) out.push(v);
  }
  return out;
}

function parseJsonArray(json: string | null): string[] {
  if (!json) return [];
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.map((s) => String(s)) : [];
  } catch {
    return [];
  }
}

export default function AdminQuestionsPage() {
  const t = useT();
  const { questions, addQuestion, updateQuestion, deleteQuestion } = useDemoStore();
  const { showToast } = useToast();

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    addQuestion({
      no: fd.get('no')?.toString() ?? '',
      question: fd.get('question')?.toString() ?? '',
      pillar: fd.get('pillar')?.toString() ?? 'COURAGE',
      steps: JSON.stringify(collectSteps(fd, 'step')),
    });
    showToast({ type: 'success', title: t('questions.publish'), message: fd.get('question')?.toString() ?? '' });
    e.currentTarget.reset();
  };

  const handleUpdate = (id: string) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const stepsAr = collectSteps(fd, 'stepAr');
    const questionAr = fd.get('questionAr')?.toString().trim() ?? '';
    updateQuestion(id, {
      question: fd.get('question')?.toString() ?? '',
      pillar: fd.get('pillar')?.toString() ?? 'COURAGE',
      steps: JSON.stringify(collectSteps(fd, 'step')),
      questionAr: questionAr || null,
      stepsAr: stepsAr.length > 0 ? JSON.stringify(stepsAr) : null,
    });
    showToast({ type: 'success', title: t('common.save'), message: '' });
  };

  return (
    <div className="space-y-10">
      <PageHeader
        title={t('questions.title')}
        description={t('questions.description')}
        badge={t('questions.badge')}
      />

      {/* Add New Question */}
      <div className="rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-1">
        <h2 className="border-b border-ink-10 pb-3 font-display text-h3 font-bold text-navy-deep">
          + {t('questions.addHeading')}
        </h2>
        <form onSubmit={handleCreate} className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Field label={t('questions.number')} htmlFor="new_no">
              <Input id="new_no" name="no" placeholder={t('questions.numberPlaceholder')} required className="bg-cream" />
            </Field>

            <Field label={t('questions.pillar')} htmlFor="new_pillar">
              <select
                id="new_pillar"
                name="pillar"
                required
                className="w-full rounded-lg border border-ink-20 bg-cream p-3 text-body text-navy-deep focus:outline-none focus:ring-1 focus:ring-terracotta"
              >
                {pillars.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label={t('questions.questionText')} htmlFor="new_question">
            <Input id="new_question" name="question" required placeholder={t('questions.questionTextPlaceholder')} className="bg-cream" />
          </Field>

          <div className="space-y-3">
            <label className="block font-sans text-small font-semibold uppercase tracking-eyebrow text-ink-70">
              {t('questions.stepsLabel')}
            </label>
            {[1, 2, 3, 4, 5].map((stepNum) => (
              <Input key={stepNum} name={`step${stepNum}`} placeholder={t('questions.stepPlaceholder', { n: stepNum })} className="bg-cream" />
            ))}
          </div>

          <Button type="submit" variant="primary" size="md">
            {t('questions.publish')}
          </Button>
        </form>
      </div>

      {/* Existing Questions */}
      <div className="space-y-6">
        <h2 className="font-display text-h3 font-bold text-navy-deep">
          {t('questions.activeHeading', { count: questions.length })}
        </h2>

        <div className="space-y-6">
          {questions.map((q) => {
            const stepsArr = parseJsonArray(q.steps);
            const stepsArArr = parseJsonArray(q.stepsAr);
            const untranslated = !q.questionAr && stepsArArr.length === 0;

            return (
              <div key={q.id} className="rounded-2xl border border-ink-10 bg-cream-card p-6 shadow-1 transition-colors hover:border-ink-20">
                <div className="flex items-center justify-between border-b border-ink-10 pb-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-deep font-display font-bold text-cream text-sm">
                      {q.no}
                    </span>
                    <span className="rounded-full bg-terracotta-soft px-3 py-0.5 text-small font-semibold uppercase tracking-wider text-terracotta-text">
                      {q.pillar}
                    </span>
                    {untranslated ? (
                      <span className="rounded-full border border-ink-20 bg-cream px-3 py-0.5 text-small font-semibold text-ink-70">
                        {t('common.untranslated')}
                      </span>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteQuestion(q.id)}
                    className="rounded-md border border-danger-soft bg-danger-soft px-3 py-1 text-small font-semibold text-danger hover:border-danger transition-colors"
                  >
                    {t('common.delete')}
                  </button>
                </div>

                <form onSubmit={handleUpdate(q.id)} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="md:col-span-3">
                      <Field label={t('questions.question')} htmlFor={`q_${q.id}`}>
                        <Input id={`q_${q.id}`} name="question" defaultValue={q.question} required className="bg-cream font-medium" />
                      </Field>
                    </div>

                    <div>
                      <Field label={t('questions.pillarShort')} htmlFor={`p_${q.id}`}>
                        <select
                          id={`p_${q.id}`}
                          name="pillar"
                          defaultValue={q.pillar}
                          className="w-full rounded-lg border border-ink-20 bg-cream p-3 text-small text-navy-deep focus:outline-none"
                        >
                          {pillars.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="block text-small font-semibold uppercase tracking-eyebrow text-ink-70">
                      {t('questions.stepsShort')}
                    </label>
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Input key={idx} name={`step${idx + 1}`} defaultValue={stepsArr[idx] || ''} placeholder={t('questions.stepShortPlaceholder', { n: idx + 1 })} className="bg-cream text-small" />
                    ))}
                  </div>

                  <div dir="rtl" className="space-y-2 rounded-lg border border-dashed border-ink-20 bg-cream/50 p-3">
                    <label className="block text-small font-semibold uppercase tracking-eyebrow text-ink-70">
                      {t('common.arabic')}
                    </label>
                    <Field label={t('questions.questionArField')} htmlFor={`qar_${q.id}`}>
                      <Input id={`qar_${q.id}`} name="questionAr" lang="ar" defaultValue={q.questionAr ?? ''} placeholder={t('questions.questionArPlaceholder')} className="bg-cream font-arabic-body text-small" />
                    </Field>
                    <label className="block pt-1 text-small font-semibold uppercase tracking-eyebrow text-ink-70">
                      {t('questions.stepsArShort')}
                    </label>
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Input key={idx} name={`stepAr${idx + 1}`} lang="ar" defaultValue={stepsArArr[idx] || ''} placeholder={t('questions.stepArPlaceholder', { n: idx + 1 })} className="bg-cream font-arabic-body text-small" />
                    ))}
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button type="submit" variant="ghost" size="sm">
                      {t('questions.saveTo', { no: q.no })}
                    </Button>
                  </div>
                </form>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
