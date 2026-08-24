import { cn } from '@/lib/cn';

/**
 * Restrained line icons for the admin interface — the brand's replacement for
 * the emoji that used to sit in the nav, stat cards, CMS shortcuts and toasts.
 * Single-weight strokes, `currentColor` so they inherit the brand palette from
 * their context. Decorative: always paired with a text label, so aria-hidden.
 */
export type DashIconName =
  | 'overview'
  | 'coaches'
  | 'bookings'
  | 'messages'
  | 'content'
  | 'questions'
  | 'topics'
  | 'founders'
  | 'settings'
  | 'profile'
  | 'website'
  | 'signout'
  | 'pending'
  | 'completed'
  | 'success'
  | 'error'
  | 'info';

const P: Record<DashIconName, React.ReactNode> = {
  overview: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  coaches: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5" />
      <path d="M17 20a5.5 5.5 0 0 0-3-4.9" />
    </>
  ),
  bookings: (
    <>
      <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
      <path d="M3.5 9h17M8 3v3m8-3v3" />
      <path d="M7.5 13h3m3 0h3M7.5 16.5h3" />
    </>
  ),
  messages: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  content: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 10v9h12v-9" />
    </>
  ),
  questions: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.2 9.3a2.8 2.8 0 0 1 5.4 1c0 1.8-2.6 2.2-2.6 3.9" />
      <circle cx="12" cy="17.2" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  topics: (
    <>
      <path d="M4 12.5V5a1 1 0 0 1 1-1h7.5L20 11.5a1.6 1.6 0 0 1 0 2.3l-6.2 6.2a1.6 1.6 0 0 1-2.3 0L4 12.5Z" />
      <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  founders: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h10m3 0h3M4 12h3m3 0h10M4 17h10m3 0h3" />
      <circle cx="15.5" cy="7" r="2" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="17" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  website: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.4 3.8 5.6 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.6-3.8-9S9.5 5.4 12 3Z" />
    </>
  ),
  signout: (
    <>
      <path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" />
      <path d="M17 8l4 4-4 4M9 12h12" />
    </>
  ),
  pending: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  completed: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6m0-6-6 6" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
};

export function DashIcon({ name, className }: { name: DashIconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-[1.15em] w-[1.15em]', className)}
    >
      {P[name]}
    </svg>
  );
}
