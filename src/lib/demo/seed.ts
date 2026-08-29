/**
 * Seed snapshot for the client-side admin demo.
 *
 * This static / GitHub-Pages build has no database. The admin dashboard reads
 * and mutates THIS data purely in the browser (see ../demo/store.tsx), so the
 * client can see the admin "working" — edits apply instantly and reset on a full
 * page refresh. Coaches / bookings / messages / founders are demo fixtures;
 * questions and topics are derived from the real shipped seed copy in src/data.
 */
import { questions as seedQuestions } from '@/data/questions';
import { topics as seedTopics } from '@/data/topics';

export type Role = 'ADMIN' | 'COACH';
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface DemoCoach {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string | null;
  avatar: string | null;
  bio: string | null;
  specialties: string | null;
  isActive: boolean;
  bookingsCount: number;
}

export interface DemoFounder {
  id: string;
  name: string;
  title: string | null;
  titleAr: string | null;
  bio: string | null;
  bioAr: string | null;
  avatar: string | null;
  published: boolean;
  displayOrder: number;
}

export interface DemoBooking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string | null;
  topicSlug: string;
  topicTitle: string | null;
  coachId: string | null;
  coach: { id: string; name: string; email: string } | null;
  date: string; // ISO
  duration: number;
  status: BookingStatus;
  notes: string | null;
  createdAt: string; // ISO
}

export interface DemoMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  handled: boolean;
  createdAt: string; // ISO
}

export interface DemoQuestion {
  id: string;
  no: string;
  question: string;
  questionAr: string | null;
  pillar: string;
  steps: string; // JSON-encoded string[] (mirrors the old DB column)
  stepsAr: string | null; // JSON-encoded string[]
}

export interface DemoTopic {
  id: string;
  slug: string;
  title: string;
  titleAr: string | null;
  blurb: string;
  blurbAr: string | null;
  cluster: string;
}

// ─── Fixtures ────────────────────────────────────────────────────────────────

export const seedCoaches: DemoCoach[] = [
  {
    id: 'u-shereen',
    name: 'Dr Shereen Williams',
    email: 'shereen@kynder.coach',
    role: 'ADMIN',
    title: 'Founder & Lead Coach',
    avatar: '/shereen-williams.jpg',
    bio: 'Leadership coach and researcher; founder of KYNDER.',
    specialties: 'having-hard-conversations, leading-through-change',
    isActive: true,
    bookingsCount: 12,
  },
  {
    id: 'u-omar',
    name: 'Omar Haddad',
    email: 'omar@kynder.coach',
    role: 'COACH',
    title: 'Executive Coach',
    avatar: null,
    bio: 'Works with new managers on trust and delegation.',
    specialties: 'building-trust-as-a-new-manager, delegation-and-letting-go',
    isActive: true,
    bookingsCount: 5,
  },
  {
    id: 'u-lina',
    name: 'Lina Farah',
    email: 'lina@kynder.coach',
    role: 'COACH',
    title: 'Team & Culture Coach',
    avatar: null,
    bio: 'Focuses on psychological safety and healthy conflict.',
    specialties: 'building-psychological-safety, managing-conflict-on-your-team',
    isActive: false,
    bookingsCount: 2,
  },
];

export const seedFounders: DemoFounder[] = [
  {
    id: 'u-shereen',
    name: 'Dr Shereen Williams',
    title: 'Founder & Lead Coach',
    titleAr: 'المؤسِّسة والمدرِّبة الرئيسية',
    bio: 'Leadership coach and researcher grounding KYNDER in original doctoral research into effective, cross-cultural leadership.',
    bioAr: null,
    avatar: '/shereen-williams.jpg',
    published: true,
    displayOrder: 1,
  },
];

export const seedBookings: DemoBooking[] = [
  {
    id: 'b-1001',
    clientName: 'Maya Suleiman',
    clientEmail: 'maya.s@example.com',
    clientPhone: '+44 7700 900101',
    topicSlug: 'having-hard-conversations',
    topicTitle: 'Having hard conversations',
    coachId: 'u-shereen',
    coach: { id: 'u-shereen', name: 'Dr Shereen Williams', email: 'shereen@kynder.coach' },
    date: '2026-09-05T10:00:00.000Z',
    duration: 60,
    status: 'CONFIRMED',
    notes: 'Preparing for a difficult performance review.',
    createdAt: '2026-08-20T09:00:00.000Z',
  },
  {
    id: 'b-1002',
    clientName: 'James Okoro',
    clientEmail: 'j.okoro@example.com',
    clientPhone: null,
    topicSlug: 'delegation-and-letting-go',
    topicTitle: 'Delegation and letting go',
    coachId: null,
    coach: null,
    date: '2026-09-08T14:30:00.000Z',
    duration: 60,
    status: 'PENDING',
    notes: null,
    createdAt: '2026-08-25T12:00:00.000Z',
  },
  {
    id: 'b-1003',
    clientName: 'Aisha Rahman',
    clientEmail: 'aisha.r@example.com',
    clientPhone: '+971 50 123 4567',
    topicSlug: 'building-psychological-safety',
    topicTitle: 'Building psychological safety',
    coachId: 'u-lina',
    coach: { id: 'u-lina', name: 'Lina Farah', email: 'lina@kynder.coach' },
    date: '2026-08-18T11:00:00.000Z',
    duration: 60,
    status: 'COMPLETED',
    notes: 'Rolling out team norms after a reorg.',
    createdAt: '2026-08-01T08:00:00.000Z',
  },
];

export const seedMessages: DemoMessage[] = [
  {
    id: 'm-1',
    name: 'Nadia Kassab',
    email: 'nadia.k@example.com',
    message: 'Do you offer coaching packages for a small founding team of four?',
    handled: false,
    createdAt: '2026-08-27T15:20:00.000Z',
  },
  {
    id: 'm-2',
    name: 'Tom Bright',
    email: 'tom.bright@example.com',
    message: 'Loved the 10 questions page. Is there a workshop version?',
    handled: true,
    createdAt: '2026-08-22T10:05:00.000Z',
  },
];

/** Derive the admin's editable question rows from the shipped seed copy. */
export function buildSeedQuestions(): DemoQuestion[] {
  return seedQuestions.map((q, i) => ({
    id: `q-${q.no}-${i}`,
    no: q.no,
    question: q.question,
    questionAr: q.questionAr ?? null,
    pillar: q.pillar,
    steps: JSON.stringify(q.steps),
    stepsAr: q.stepsAr ? JSON.stringify(q.stepsAr) : null,
  }));
}

/** Derive the admin's editable topic rows from the shipped seed copy. */
export function buildSeedTopics(): DemoTopic[] {
  return seedTopics.map((t) => {
    const anyT = t as unknown as { titleAr?: string; blurbAr?: string };
    return {
      id: t.slug,
      slug: t.slug,
      title: t.title,
      titleAr: anyT.titleAr ?? null,
      blurb: t.blurb,
      blurbAr: anyT.blurbAr ?? null,
      cluster: t.cluster,
    };
  });
}
