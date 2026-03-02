-- CreateTable
CREATE TABLE "TrackElement" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "trackId" INTEGER NOT NULL,
    "aiInfo" JSONB NOT NULL,
    "rawEle" JSONB NOT NULL,
    "hostUrl" TEXT NOT NULL,
    "websiteImage" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TrackElement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TrackElement_userId_hostUrl_idx" ON "TrackElement"("userId", "hostUrl");

-- AddForeignKey
ALTER TABLE "TrackElement" ADD CONSTRAINT "TrackElement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
