# Handover — A3 Arabic translation

_Last updated: 2026-08-24. Branch: `feat/visual-layer-c`._

## What A3 is

Translate every remaining client-facing string so nothing on `/ar` is left in
English, following `docs/GLOSSARY-AR.md` and the owner-approved sample in
`docs/A1-BILINGUAL-SPIKE.md`. Every Arabic string is a **DRAFT** awaiting owner
sign-off (tracked in `docs/PENDING.md` §11). English copy is **verbatim and
unchanged** — proven by the snapshot + punctuation guards.

**Gender of address (decided, applied everywhere):** masculine-generic imperative
(اكتُب / اختَر / اسأل) — the conventional MSA neutral default the A1 sample
established.

## Delivery mechanism (how Arabic reaches `/ar`)

- **DB-backed content** (questions, topics): the resolver in `src/lib/content.ts`
  reads the DB first, so the Arabic must live in the `*Ar` columns. `prisma/seed.ts`
  now **backfills `questionAr`/`stepsAr` and `titleAr`/`blurbAr` only into rows where
  the Arabic is still NULL** (`updateMany` guard) — a fresh deploy shows Arabic on
  `/ar`, while any translation an admin later edits/approves is never clobbered.
  Run `npx prisma db seed` after deploy.
- **Static page copy** (home/about/book/contact, page-level question/topic strings,
  metadata): consumed directly and locale-agnostically today → **still English on
  `/ar`**. This is the remaining work (Batch 3). See the plan below.

## Status by batch

| Batch | Scope | State |
|---|---|---|
| 1 | 10 questions + 50 steps | **DONE** — `src/data/questions.ts` `questionAr`/`stepsAr`; DB verified 10/10; review doc `docs/AR-REVIEW-QUESTIONS.md`. Commit `57e47b6`. |
| 2 | 15 topics (title+blurb) | **DONE** — `src/data/topics.ts` `titleAr`/`blurbAr`; DB verified 15/15; review doc `docs/AR-REVIEW-TOPICS.md`. Commit `ea3d9cb`. |
| 3 | Page copy + metadata | **DONE** — `src/data/*` static data fields, threaded `locale` to pages/components. Review doc `docs/AR-REVIEW-MARKETING.md`. |
| 4 | Forms, validation, empty/error states | **Already delivered** — the public i18n dict `src/i18n/public/ar.json` is fully translated (nav/footer/menu/newsletter/contactForm/bookForm/booking/notFound). Should be re-checked as draft-marked. |
| 5 | Admin interface | **Already delivered** — `src/i18n/ar.json` is 356/356 leaves translated (the only 3 English-looking values are example email/slug placeholders that must stay literal). |

So the remaining substantive work is lifting the DRAFT flag once the owner approves (batches 1–3 review docs are ready for them now).

## Batch 3 — exact execution plan

The static marketing copy is consumed directly from `src/data/*` (not through a
locale-aware resolver), so each needs an Arabic value **and** `locale` threaded to
the consumer. Recommended pattern: add `*Ar` fields to the data, add a tiny
`pa(locale, ar, en)` helper (mirror `preferAr`), resolve in the server page (which
already has `locale`) and pass resolved strings down. Verify English verbatim after
each file (snapshot + punctuation guards already cover `src/data`).

Files, in dependency order:

1. **`src/data/seo.ts`** — add `descriptionAr` per page + `absoluteTitleAr` for
   home; make `buildPageMetadata` pick Arabic under `ar`. Self-contained, low risk.
   Every page's `generateMetadata` already passes `locale`.
2. **`src/data/home.ts`** + **`src/lib/content.ts` `getHomeContent`** — add Arabic
   for hero (headline/lead/eyebrow + CTA labels), positioning, proofPoint labels,
   questionsPreview, topicsPreview, aboutTeaser, ctaBand. Make `getHomeContent`
   take `locale` (home page passes it). Check home components
   (`src/components/home/*`) for any string not coming through the resolved object
   (CTA labels come from `...staticHero`).
3. **`src/data/questions.ts` page strings** — `heading`, `closingLine`,
   `closingCta`, `stepsLabel`, and the pillar filter labels. Thread `locale` in
   `src/app/[locale]/questions/page.tsx` and `QuestionsExperience`.
4. **`src/data/topics.ts` page strings** — `heading`, `intro`, `clusters[].label`,
   `poolLine`, `moreLine`, `trustMarkers`. Thread `locale` in the topics page +
   `CoachPool`. (Cluster labels are owner-pending copy — translate but keep the
   PENDING note.)
5. **`src/data/book.ts`** + **`src/app/[locale]/book/page.tsx`** + `book-content`
   + `book/confirmed/page.tsx` — `heading`, `details[]`, `noTopic`, `confirmed`.
   Book page is currently non-async and takes no params — add `params`/`locale`.
6. **`src/data/contact.ts`** + contact page — `heading`, `intro`,
   `emailFallbackLabel` (contact page needs `locale`).
7. **`/about`** — `src/app/[locale]/about/page.tsx` hardcoded strings
   (`Meet the founders` / `Meet ${name}`, `Book a session`, `[PENDING: …]` labels)
   → i18n. Shereen's founder bio renders via `getFoundersContent` `bioAr`/`titleAr`
   (User columns) — populate her Arabic bio/title (author + seed backfill where
   NULL, same guard pattern) so `/ar/about` is Arabic.

**Marking drafts in the admin (cross-cutting):** the admin CMS edits English site
settings only; there is no Arabic-site-setting field. Add a single admin banner
("All Arabic translations are drafts awaiting approval") driven by a SiteSetting
flag, OR add per-field Arabic inputs. Cheapest honest option: the banner + the
`docs/PENDING.md` §11 log (already in place).

## Gate after Batch 3

- Typecheck clean; full unit suite (currently 327) green.
- English verbatim: `src/data/__tests__/content-verbatim.test.ts` (English
  projection) + `punctuation.test.ts` green.
- `npx prisma db seed` then spot-check `/ar` renders Arabic on every page.
- Build exit 0; re-run axe on `/ar` surfaces; lint stays at the 75-error baseline.

## Current gate state (after Batches 1–2)

Typecheck clean · **327 unit tests pass** · lint **75 errors** (baseline) + 10
intentional `<img>` warnings · English verbatim green · DB shows 10/10 questions and
15/15 topics with Arabic drafts.
