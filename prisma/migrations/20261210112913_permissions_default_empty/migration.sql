-- AlterTable
ALTER TABLE "User" ALTER COLUMN "permissions" SET DEFAULT ARRAY[]::"Permission"[];
UPDATE "User" SET "permissions" = ARRAY[]::"Permission"[] WHERE "permissions" IS NULL;
