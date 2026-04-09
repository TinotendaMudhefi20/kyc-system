/*
  Warnings:

  - Added the required column `fileUrl` to the `Document` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Applicant" ADD COLUMN     "otpExpiresAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "public"."Document" ADD COLUMN     "fileUrl" TEXT NOT NULL;
