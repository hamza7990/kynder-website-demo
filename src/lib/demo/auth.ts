'use client';

/**
 * Client-side demo authentication for the static build.
 *
 * There is no server, so "login" is a hard-coded credential check and the
 * "session" is a flag in sessionStorage (cleared when the tab closes). This is a
 * design-review demo, NOT real security — anyone can read these constants.
 */
import type { Locale } from '@/i18n/config';

export const DEMO_EMAIL = 'admin@kynder.com';
export const DEMO_PASSWORD = 'kynder2025';

const SESSION_KEY = 'kynder_demo_session';
const LOCALE_KEY = 'kynder_admin_locale';

export interface DemoSession {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'COACH';
  title: string | null;
  avatar: string | null;
}

const DEMO_ADMIN: DemoSession = {
  id: 'u-shereen',
  name: 'Dr Shereen Williams',
  email: DEMO_EMAIL,
  role: 'ADMIN',
  title: 'Founder & Lead Coach',
  avatar: '/shereen-williams.jpg',
};

export function signInDemo(email: string, password: string): { ok: boolean; error?: string } {
  const e = email.trim().toLowerCase();
  if (e !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return { ok: false, error: 'Invalid credentials. Use the demo login shown below the form.' };
  }
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(DEMO_ADMIN));
  }
  return { ok: true };
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;
  const raw = window.sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoSession;
  } catch {
    return null;
  }
}

export function signOutDemo(): void {
  if (typeof window !== 'undefined') window.sessionStorage.removeItem(SESSION_KEY);
}

export function getAdminLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  return window.localStorage.getItem(LOCALE_KEY) === 'ar' ? 'ar' : 'en';
}

export function setAdminLocale(locale: Locale): void {
  if (typeof window !== 'undefined') window.localStorage.setItem(LOCALE_KEY, locale);
}
