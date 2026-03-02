/*
  Warnings:

  - You are about to drop the column `trackId` on the `TrackElement` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "TrackElement" DROP COLUMN "trackId",
ALTER COLUMN "aiInfo" DROP NOT NULL,
ALTER COLUMN "rawEle" DROP NOT NULL,
ALTER COLUMN "hostUrl" DROP NOT NULL,
ALTER COLUMN "websiteImage" DROP NOT NULL;
