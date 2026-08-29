'use client';

/**
 * In-memory admin store for the static demo.
 *
 * Holds the mutable copy of the seed snapshot (see ./seed.ts) in React state and
 * exposes mutators the admin pages call instead of server actions. Everything
 * lives in the browser: edits are instant and reset on a full page refresh —
 * exactly the "the admin works, without a backend" behaviour this demo wants.
 */
import { createContext, useContext, useMemo, useState } from 'react';
import {
  buildSeedQuestions,
  buildSeedTopics,
  seedBookings,
  seedCoaches,
  seedFounders,
  seedMessages,
  type BookingStatus,
  type DemoBooking,
  type DemoCoach,
  type DemoFounder,
  type DemoMessage,
  type DemoQuestion,
  type DemoTopic,
} from './seed';

let idCounter = 0;
function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

interface DemoStoreValue {
  // Coaches
  coaches: DemoCoach[];
  addCoach: (data: Partial<DemoCoach> & { name: string; email: string }) => void;
  updateCoach: (id: string, data: Partial<DemoCoach>) => void;
  deleteCoach: (id: string) => void;
  toggleCoachStatus: (id: string) => void;
  // Founders (About page)
  founders: DemoFounder[];
  updateFounder: (id: string, data: Partial<DemoFounder>) => void;
  // Bookings
  bookings: DemoBooking[];
  addBooking: (data: Partial<DemoBooking> & { clientName: string; clientEmail: string }) => void;
  setBookingStatus: (id: string, status: BookingStatus) => void;
  assignCoach: (id: string, coachId: string) => void;
  // Messages
  messages: DemoMessage[];
  setMessageHandled: (id: string, handled: boolean) => void;
  // Questions
  questions: DemoQuestion[];
  addQuestion: (data: Partial<DemoQuestion>) => void;
  updateQuestion: (id: string, data: Partial<DemoQuestion>) => void;
  deleteQuestion: (id: string) => void;
  // Topics
  topics: DemoTopic[];
  addTopic: (data: Partial<DemoTopic> & { slug: string; title: string }) => void;
  updateTopic: (id: string, data: Partial<DemoTopic>) => void;
  deleteTopic: (id: string) => void;
  // Site settings (content / settings pages)
  settings: Record<string, string>;
  updateSettings: (patch: Record<string, string>) => void;
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [coaches, setCoaches] = useState<DemoCoach[]>(() => seedCoaches.map((c) => ({ ...c })));
  const [founders, setFounders] = useState<DemoFounder[]>(() => seedFounders.map((f) => ({ ...f })));
  const [bookings, setBookings] = useState<DemoBooking[]>(() => seedBookings.map((b) => ({ ...b })));
  const [messages, setMessages] = useState<DemoMessage[]>(() => seedMessages.map((m) => ({ ...m })));
  const [questions, setQuestions] = useState<DemoQuestion[]>(() => buildSeedQuestions());
  const [topics, setTopics] = useState<DemoTopic[]>(() => buildSeedTopics());
  const [settings, setSettings] = useState<Record<string, string>>({});

  const value = useMemo<DemoStoreValue>(
    () => ({
      coaches,
      addCoach: (data) =>
        setCoaches((prev) => [
          {
            id: nextId('u'),
            name: data.name,
            email: data.email,
            role: (data.role as DemoCoach['role']) ?? 'COACH',
            title: data.title ?? null,
            avatar: data.avatar ?? null,
            bio: data.bio ?? null,
            specialties: data.specialties ?? null,
            isActive: data.isActive ?? true,
            bookingsCount: 0,
          },
          ...prev,
        ]),
      updateCoach: (id, data) =>
        setCoaches((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c))),
      deleteCoach: (id) => setCoaches((prev) => prev.filter((c) => c.id !== id)),
      toggleCoachStatus: (id) =>
        setCoaches((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))),

      founders,
      updateFounder: (id, data) =>
        setFounders((prev) => prev.map((f) => (f.id === id ? { ...f, ...data } : f))),

      bookings,
      addBooking: (data) =>
        setBookings((prev) => [
          {
            id: nextId('b'),
            clientName: data.clientName,
            clientEmail: data.clientEmail,
            clientPhone: data.clientPhone ?? null,
            topicSlug: data.topicSlug ?? '',
            topicTitle: data.topicTitle ?? null,
            coachId: data.coachId ?? null,
            coach: data.coach ?? null,
            date: data.date ?? new Date().toISOString(),
            duration: data.duration ?? 60,
            status: (data.status as BookingStatus) ?? 'PENDING',
            notes: data.notes ?? null,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]),
      setBookingStatus: (id, status) =>
        setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b))),
      assignCoach: (id, coachId) =>
        setBookings((prev) =>
          prev.map((b) => {
            if (b.id !== id) return b;
            const coach = coaches.find((c) => c.id === coachId);
            return {
              ...b,
              coachId: coachId || null,
              coach: coach ? { id: coach.id, name: coach.name, email: coach.email } : null,
            };
          }),
        ),

      messages,
      setMessageHandled: (id, handled) =>
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, handled } : m))),

      questions,
      addQuestion: (data) =>
        setQuestions((prev) => [
          ...prev,
          {
            id: nextId('q'),
            no: data.no ?? String(prev.length + 1).padStart(2, '0'),
            question: data.question ?? '',
            questionAr: data.questionAr ?? null,
            pillar: data.pillar ?? 'COURAGE',
            steps: data.steps ?? '[]',
            stepsAr: data.stepsAr ?? null,
          },
        ]),
      updateQuestion: (id, data) =>
        setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...data } : q))),
      deleteQuestion: (id) => setQuestions((prev) => prev.filter((q) => q.id !== id)),

      topics,
      addTopic: (data) =>
        setTopics((prev) => [
          ...prev,
          {
            id: nextId('t'),
            slug: data.slug,
            title: data.title,
            titleAr: data.titleAr ?? null,
            blurb: data.blurb ?? '',
            blurbAr: data.blurbAr ?? null,
            cluster: data.cluster ?? 'conversations',
          },
        ]),
      updateTopic: (id, data) =>
        setTopics((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t))),
      deleteTopic: (id) => setTopics((prev) => prev.filter((t) => t.id !== id)),

      settings,
      updateSettings: (patch) => setSettings((prev) => ({ ...prev, ...patch })),
    }),
    [coaches, founders, bookings, messages, questions, topics, settings],
  );

  return <DemoStoreContext.Provider value={value}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore(): DemoStoreValue {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) throw new Error('useDemoStore must be used within a DemoStoreProvider');
  return ctx;
}
