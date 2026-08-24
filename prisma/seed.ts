import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { questions } from '../src/data/questions';
import { topics } from '../src/data/topics';
import { about, aboutAr } from '../src/data/about';

const prisma = new PrismaClient();

// Only 'en' and 'ar' are supported admin-interface languages.
function normalizeLocale(raw: string | undefined, fallback: 'en' | 'ar'): 'en' | 'ar' {
  const v = raw?.trim().toLowerCase();
  return v === 'ar' || v === 'en' ? v : fallback;
}

// Non-secret profile copy for an admin account. Credentials (email/password)
// ALWAYS come from the environment; only these display fields live in-file.
type AdminProfile = {
  name: string;
  title?: string | null;
  titleAr?: string | null;
  avatar?: string | null;
  bio?: string | null;
  bioAr?: string | null;
  specialties?: string | null;
};

// Idempotent admin upsert. First run CREATES the account with the given
// password. Any later run refreshes the profile fields but DELIBERATELY leaves
// passwordHash and role untouched — re-seeding must never reset or duplicate an
// existing admin (a human may have changed their password in the app since).
async function ensureAdmin(
  rawEmail: string | undefined,
  password: string | undefined,
  profile: AdminProfile,
  {
    required,
    label,
    defaultLocale,
    published = false,
    displayOrder = 0,
  }: {
    required: boolean;
    label: string;
    defaultLocale: string;
    published?: boolean;
    displayOrder?: number;
  },
): Promise<void> {
  const email = rawEmail?.trim().toLowerCase();

  if (!email || !password) {
    if (required) {
      throw new Error(
        'ADMIN_EMAIL and ADMIN_PASSWORD must be set to seed the primary admin ' +
          'account. Refusing to seed a known default password.',
      );
    }
    console.log(`  - ${label} (${'ADMIN2_EMAIL/ADMIN2_PASSWORD'}) not set — skipping.`);
    return;
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    // Only ensure access (role + active). Profile copy (name/title/bio/portrait/
    // specialties), locale, published state, display order and password are
    // ADMIN-OWNED after creation — a founder edits them in the dashboard, and a
    // re-seed must never clobber those edits.
    // EXCEPT: Backfill titleAr/bioAr if they are currently null, since A3 just added them.
    await prisma.user.update({ 
      where: { email }, 
      data: { 
        role: 'ADMIN', 
        isActive: true,
        ...(existing.titleAr === null && profile.titleAr ? { titleAr: profile.titleAr } : {}),
        ...(existing.bioAr === null && profile.bioAr ? { bioAr: profile.bioAr } : {})
      } 
    });
    console.log(`  - ${label} ${email}: already existed — access ensured; profile left for the admin to own.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: 'ADMIN',
      isActive: true,
      locale: defaultLocale,
      published,
      displayOrder,
      ...profile,
    },
  });
  console.log(`  - ${label} ${email}: created (locale '${defaultLocale}', published=${published}).`);
}

async function main() {
  console.log('Seeding KYNDER database...');

  // 1. Admin accounts. Credentials come from the environment ONLY — no default
  //    password lives in this file. The primary admin (ADMIN_EMAIL/ADMIN_PASSWORD)
  //    is required; a second admin (ADMIN2_EMAIL/ADMIN2_PASSWORD) is created only
  //    if that second pair is also set. Both are idempotent (see ensureAdmin).
  // Shereen's founder profile. Her proof points (25+ years, cross-cultural work,
  // the doctorate, The Currency of Kindness, GKI) live INSIDE her bio so they are
  // attributed to her specifically and never read as claims about both founders.
  // Sourced verbatim from src/data/about.ts (client-supplied), not invented here.
  const founderProfile: AdminProfile = {
    name: 'Dr. Shereen Williams',
    title: about.intro,
    titleAr: aboutAr.intro,
    avatar: about.portrait,
    bio: `${about.bio}\n\n${about.credentials}`,
    bioAr: `${aboutAr.bio}\n\n${aboutAr.credentials}`,
    specialties: 'having-hard-conversations,executive-presence,leading-through-change,cross-cultural-leadership',
  };
  // Interface-language defaults (only applied on first CREATE — see ensureAdmin).
  // One admin prefers Arabic, the other English; both are overridable via env.
  // Shereen is published on /about by default; ordered first.
  await ensureAdmin(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD, founderProfile, {
    required: true,
    label: 'primary admin',
    defaultLocale: normalizeLocale(process.env.ADMIN_LOCALE, 'en'),
    published: true,
    displayOrder: 0,
  });

  // Second admin: a plain ADMIN with no founder profile. The display name is
  // derived mechanically from the email local-part (not invented biography).
  const admin2Email = process.env.ADMIN2_EMAIL?.trim().toLowerCase();
  const admin2Name = admin2Email
    ? (admin2Email.split('@')[0] ?? 'admin').replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Admin';
  // Hisham (second founder): identity only. No title/bio/portrait is written for
  // him — his founder profile stays empty and UNPUBLISHED until he supplies real
  // content and publishes himself from the dashboard.
  await ensureAdmin(
    process.env.ADMIN2_EMAIL,
    process.env.ADMIN2_PASSWORD,
    { name: admin2Name, title: null, titleAr: null, avatar: null, bio: null, bioAr: null, specialties: null },
    {
      required: false,
      label: 'second admin',
      defaultLocale: normalizeLocale(process.env.ADMIN2_LOCALE, 'ar'),
      published: false,
      displayOrder: 1,
    },
  );

  // NOTE: The two fabricated coaches ("Sarah Jenkins" and "Marcus Vance") were
  // removed — they were invented, not real KYNDER coaches. Do not re-add coach
  // records until the client supplies real coach identities.

  // 2. Seed Questions (upsert by `no` → idempotent). The English upsert never
  //    touches the `questionAr`/`stepsAr` columns. A3 authored Arabic DRAFTS in
  //    src/data; we backfill them ONLY into rows where `questionAr` is still NULL
  //    (updateMany guard) — so a fresh deploy shows the Arabic on /ar, while any
  //    translation an admin has since edited/approved is left untouched.
  let qIndex = 0;
  for (const q of questions) {
    await prisma.question.upsert({
      where: { no: q.no },
      update: {
        question: q.question,
        pillar: q.pillar,
        steps: JSON.stringify(q.steps),
        order: qIndex,
      },
      create: {
        no: q.no,
        question: q.question,
        pillar: q.pillar,
        steps: JSON.stringify(q.steps),
        order: qIndex,
      },
    });
    if (q.questionAr && q.stepsAr) {
      await prisma.question.updateMany({
        where: { no: q.no, questionAr: null },
        data: { questionAr: q.questionAr, stepsAr: JSON.stringify(q.stepsAr) },
      });
    }
    qIndex++;
  }

  // 3. Seed Topics (upsert by `slug` → idempotent). The English upsert never
  //    touches `titleAr`/`blurbAr`. A3 authored Arabic DRAFTS in src/data; we
  //    backfill them ONLY into rows where `titleAr` is still NULL (updateMany
  //    guard) — fresh deploy shows Arabic on /ar, admin edits are left untouched.
  let tIndex = 0;
  for (const t of topics) {
    await prisma.topic.upsert({
      where: { slug: t.slug },
      update: {
        title: t.title,
        blurb: t.blurb,
        cluster: t.cluster,
        order: tIndex,
      },
      create: {
        slug: t.slug,
        title: t.title,
        blurb: t.blurb,
        cluster: t.cluster,
        order: tIndex,
      },
    });
    if (t.titleAr && t.blurbAr) {
      await prisma.topic.updateMany({
        where: { slug: t.slug, titleAr: null },
        data: { titleAr: t.titleAr, blurbAr: t.blurbAr },
      });
    }
    tIndex++;
  }

  // 4. No sample bookings are seeded — the dashboards start empty and fill with
  //    real bookings made through /book.

  // 5. Initial site settings (upsert by key → idempotent). These mirror the
  //    static defaults in src/data so the CMS starts from the shipped copy; the
  //    public pages read these keys and fall back to the static data if missing.
  //    Values the client has not yet supplied (career story, contact email,
  //    social URLs) are deliberately NOT seeded — the app then shows its honest
  //    [PENDING] placeholder rather than a guessed value.
  const settings = [
    { key: 'site_name', value: 'KYNDER' },
    { key: 'site_tagline', value: 'Kind leadership is strong leadership.' },
    { key: 'hero_eyebrow', value: 'Human-led leadership coaching' },
    { key: 'hero_headline', value: 'Leadership starts with self-awareness.' },
    { key: 'hero_lead', value: 'Kynder is a leadership development brand built around a simple idea: kind leadership is strong leadership. It offers real, human-led coaching with Dr. Shereen Williams, grounded in original doctoral research into what makes leaders effective across cultures.' },
    { key: 'positioning_statement', value: "Sometimes people don't need more information — they need a safe space to think." },
    { key: 'about_heading', value: 'Meet Dr Shereen Williams' },
    { key: 'about_portrait', value: '/shereen-williams.jpg' },
    { key: 'about_intro', value: 'Founder of KYNDER | ICF-Certified Coach | Human Leadership & Transformation Expert | Author | Speaker' },
    { key: 'about_bio', value: "Dr Shereen Williams created KYNDER from a simple belief: sometimes people don't need more information — they need a safe space to think, talk things through and find their way forward. With more than 25 years of experience in leadership, organisational transformation, culture and change, Shereen has worked with people and organisations across Asia, Africa and the Middle East — from individuals taking their first steps into leadership to senior executives navigating complex transformation." },
    // about_story is intentionally NOT seeded — the client's real career story is
    // pending, so the page shows its [PENDING: career story] placeholder.
    { key: 'about_credentials', value: "As an ICF-certified coach, Shereen coaches people across all career stages — from students and emerging professionals to managers, senior leaders and C-suite executives. Her coaching provides a confidential space to think, reflect, challenge assumptions, build confidence, navigate difficult decisions and turn insight into action. Shereen holds a Professional Doctorate in Leadership & Cultural Transformation with Distinction and is the author of The Currency of Kindness. Her work explores the relationship between kindness, human behaviour, leadership and organisational performance. She is also Managing Director of the Global Kindness Institute across Asia, Africa and the Middle East and an international speaker." },
    { key: 'stat_1_val', value: 'DProf' },
    { key: 'stat_2_val', value: '25+' },
    { key: 'stat_3_val', value: '17+' },
    // contact_email and social_* are intentionally NOT seeded — no guessed values.
    { key: 'allow_public_booking', value: 'true' },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {}, // do NOT overwrite edits made in the admin on re-seed
      create: { key: s.key, value: s.value },
    });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
