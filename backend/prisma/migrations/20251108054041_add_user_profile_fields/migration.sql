-- AlterTable
ALTER TABLE "users" ADD COLUMN     "defaultMessageDelay" INTEGER DEFAULT 30,
ADD COLUMN     "language" TEXT DEFAULT 'pt-BR',
ADD COLUMN     "notificationPreferences" JSONB,
ADD COLUMN     "timezone" TEXT;
