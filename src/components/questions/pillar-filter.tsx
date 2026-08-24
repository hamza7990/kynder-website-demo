import { cn } from '@/lib/cn';
import { pillarLabel, questionsPageAr, type Pillar } from '@/data/questions';
import type { Locale } from '@/i18n/config';
import { pa } from '@/lib/i18n/pick-ar';

export type PillarFilterValue = 'ALL' | Pillar;

export interface PillarFilterProps {
  pillars: readonly Pillar[];
  active: PillarFilterValue;
  onChange: (next: PillarFilterValue) => void;
  locale?: Locale;
}

/**
 * Filter row: "All" plus the six pillars. Real <button>s with aria-pressed;
 * keyboard-operable natively. The active-state announcement to screen readers
 * (result count) lives in the parent's aria-live region.
 */
export function PillarFilter({ pillars, active, onChange, locale = 'en' }: PillarFilterProps) {
  const options: { value: PillarFilterValue; label: string }[] = [
    { value: 'ALL', label: pa(locale, questionsPageAr.filterAll, 'All') },
    ...pillars.map((p) => ({ value: p, label: pillarLabel(locale, p) })),
  ];

  return (
    <div role="group" aria-label={pa(locale, questionsPageAr.filterAria, 'Filter questions by pillar')} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={cn(
              // min-h-11 keeps the chip a >=44px touch target on mobile/tablet.
              'focus-ring inline-flex min-h-11 items-center rounded-full border px-4 py-2 font-sans text-small font-semibold uppercase tracking-eyebrow',
              'transition-colors duration-fast ease-out',
              isActive
                ? 'border-navy-deep bg-navy-deep text-cream'
                : 'border-ink-20 bg-transparent text-navy-deep hover:border-terracotta',
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
