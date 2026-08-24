import { poolLine, topicsPageAr } from '@/data/topics';
import type { Locale } from '@/i18n/config';
import { pa } from '@/lib/i18n/pick-ar';

// Temporary placeholder photos for the coach pool, as requested by the client.
const COACH_FACES = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/8.jpg',
];

export function CoachPool({ locale = 'en' }: { locale?: Locale }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div aria-hidden="true" className="flex items-center">
        {COACH_FACES.map((src, i) => (
          <span
            key={i}
            style={{
              animationDelay: `${i * 700}ms`,
              marginInlineStart: i === 0 ? undefined : '-0.75rem',
              zIndex: COACH_FACES.length - i,
            }}
            className="animate-float inline-flex h-14 w-14 overflow-hidden rounded-full border-2 border-cream bg-cream-card shadow-1"
          >
            <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
          </span>
        ))}
      </div>
      <p className="text-small font-medium text-ink-70">{pa(locale, topicsPageAr.poolLine, poolLine)}</p>
    </div>
  );
}
