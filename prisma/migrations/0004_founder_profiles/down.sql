-- Rollback for 0004_founder_profiles (run manually; Prisma is forward-only).
ALTER TABLE "User" DROP COLUMN "displayOrder";
ALTER TABLE "User" DROP COLUMN "published";
