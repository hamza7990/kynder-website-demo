'use client';

import { PageHeader } from '@/components/dashboard/page-header';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { ImageUpload } from '@/components/dashboard/image-upload';
import { useDemoStore } from '@/lib/demo/store';
import { useToast } from '@/components/ui/toast';
import { useT } from '@/i18n/client';

export default function AdminAboutPage() {
  const t = useT();
  const { founders, updateFounder, settings, updateSettings } = useDemoStore();
  const { showToast } = useToast();

  const getSetting = (key: string, fallback = '') => settings[key] ?? fallback;

  const handleFounder = (id: string) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    updateFounder(id, {
      name: fd.get('name')?.toString() ?? '',
      title: fd.get('title')?.toString() || null,
      titleAr: fd.get('titleAr')?.toString() || null,
      bio: fd.get('bio')?.toString() || null,
      bioAr: fd.get('bioAr')?.toString() || null,
      avatar: fd.get('avatar')?.toString() || null,
      published: fd.get('published') === 'on',
      displayOrder: Number(fd.get('displayOrder') ?? 0) || 0,
    });
    showToast({ type: 'success', title: t('founders.save'), message: fd.get('name')?.toString() ?? '' });
  };

  const handleHome = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const patch: Record<string, string> = {};
    fd.forEach((value, key) => {
      patch[key] = value.toString();
    });
    updateSettings(patch);
    showToast({ type: 'success', title: t('founders.saveHome'), message: '' });
  };

  return (
    <div className="space-y-10">
      <PageHeader
        title={t('founders.title')}
        description={t('founders.description')}
        badge={t('founders.badge')}
      />

      {/* Founder profiles */}
      <div className="space-y-8">
        {founders.map((f) => (
          <div key={f.id} className="space-y-6 rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-1">
            <div className="flex items-center justify-between gap-4 border-b border-ink-10 pb-3">
              <h2 className="font-display text-h3 font-bold text-navy-deep">{f.name}</h2>
              <span
                className={
                  f.published
                    ? 'rounded-full bg-success-soft px-2.5 py-0.5 text-small font-semibold text-success'
                    : 'rounded-full border border-ink-20 bg-cream px-2.5 py-0.5 text-small font-semibold text-ink-70'
                }
              >
                {f.published ? t('founders.published') : t('founders.unpublished')}
              </span>
            </div>

            <form onSubmit={handleFounder(f.id)} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-[220px_1fr]">
                <Field label={t('founders.portrait')} htmlFor={`avatar_${f.id}`}>
                  <ImageUpload name="avatar" defaultValue={f.avatar ?? ''} aspectClass="aspect-[4/5]" />
                </Field>

                <div className="space-y-6">
                  <Field label={t('founders.nameLabel')} htmlFor={`name_${f.id}`}>
                    <Input id={`name_${f.id}`} name="name" defaultValue={f.name} required className="bg-cream" />
                  </Field>

                  <div className="grid gap-6 md:grid-cols-2">
                    <Field label={t('founders.titleEn')} htmlFor={`title_${f.id}`}>
                      <Input id={`title_${f.id}`} name="title" defaultValue={f.title ?? ''} className="bg-cream" />
                    </Field>
                    <Field label={t('founders.titleAr')} htmlFor={`titleAr_${f.id}`}>
                      <Input id={`titleAr_${f.id}`} name="titleAr" dir="rtl" lang="ar" defaultValue={f.titleAr ?? ''} className="bg-cream font-arabic-body" />
                    </Field>
                  </div>

                  <Field label={t('founders.bioEn')} htmlFor={`bio_${f.id}`}>
                    <Textarea id={`bio_${f.id}`} name="bio" rows={5} defaultValue={f.bio ?? ''} className="bg-cream" />
                  </Field>

                  <div dir="rtl" className="space-y-3 rounded-lg border border-dashed border-ink-20 bg-cream/50 p-3">
                    <span className="block text-small font-semibold uppercase tracking-eyebrow text-ink-70">
                      {t('founders.arabicNote')}
                    </span>
                    <Field label={t('founders.bioAr')} htmlFor={`bioAr_${f.id}`}>
                      <Textarea id={`bioAr_${f.id}`} name="bioAr" lang="ar" rows={5} defaultValue={f.bioAr ?? ''} className="bg-cream font-arabic-body" />
                    </Field>
                  </div>

                  <div className="flex flex-wrap items-end gap-6">
                    <label className="flex items-center gap-2 text-small font-semibold text-navy-deep">
                      <input type="checkbox" name="published" defaultChecked={f.published} className="h-4 w-4 accent-navy-deep" />
                      {t('founders.published')}
                    </label>
                    <Field label={t('founders.displayOrder')} htmlFor={`order_${f.id}`}>
                      <Input id={`order_${f.id}`} name="displayOrder" type="number" defaultValue={String(f.displayOrder)} className="w-24 bg-cream" />
                    </Field>
                    <Button type="submit" variant="primary" size="sm">
                      {t('founders.save')}
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        ))}
      </div>

      {/* Home-page highlights */}
      <form onSubmit={handleHome} className="space-y-6 rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-1">
        <div className="border-b border-ink-10 pb-3">
          <h2 className="font-display text-h3 font-bold text-navy-deep">{t('founders.homeSection')}</h2>
          <p className="mt-1 text-small text-ink-60">{t('founders.homeHint')}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Field label={t('founders.homeAboutHeading')} htmlFor="about_heading">
            <Input id="about_heading" name="about_heading" defaultValue={getSetting('about_heading', 'Meet Dr Shereen Williams')} className="bg-cream" />
          </Field>
          <Field label={t('founders.homeAboutPortrait')} htmlFor="about_portrait">
            <ImageUpload name="about_portrait" defaultValue={getSetting('about_portrait', '/shereen-williams.jpg')} aspectClass="aspect-[4/5]" />
          </Field>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Field label={t('about.stat1')} htmlFor="stat_1_val">
            <Input id="stat_1_val" name="stat_1_val" defaultValue={getSetting('stat_1_val', 'DProf')} className="bg-cream" />
          </Field>
          <Field label={t('about.stat2')} htmlFor="stat_2_val">
            <Input id="stat_2_val" name="stat_2_val" defaultValue={getSetting('stat_2_val', '25+')} className="bg-cream" />
          </Field>
          <Field label={t('about.stat3')} htmlFor="stat_3_val">
            <Input id="stat_3_val" name="stat_3_val" defaultValue={getSetting('stat_3_val', '17+')} className="bg-cream" />
          </Field>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="md">
            {t('founders.saveHome')}
          </Button>
        </div>
      </form>
    </div>
  );
}
