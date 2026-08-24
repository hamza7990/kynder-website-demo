-- Workstream B — founder profiles on the public /about.
--
-- Additive and defaulted only: two new columns on "User". No existing column is
-- altered, renamed or dropped. Existing rows backfill to published=false /
-- displayOrder=0, so nobody is silently published and no data is lost.
--
-- Reversible: see down.sql (Prisma does not auto-run it). To roll back:
--   psql "$DATABASE_URL" -f prisma/migrations/0004_founder_profiles/down.sql
-- then remove this migration folder and `published`/`displayOrder` from
-- schema.prisma.

ALTER TABLE "User" ADD COLUMN "published" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "User" ADD COLUMN "displayOrder" INTEGER NOT NULL DEFAULT 0;
