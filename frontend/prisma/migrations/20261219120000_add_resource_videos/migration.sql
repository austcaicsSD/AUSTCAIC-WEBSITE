-- CreateEnum
CREATE TYPE "VideoSegment" AS ENUM ('CYBERSECURITY_CTF', 'AI_ML', 'ACADEMIC_RESEARCH');

-- CreateTable
CREATE TABLE "resource_videos" (
    "id" TEXT NOT NULL,
    "youtubeId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "channelName" TEXT,
    "thumbnailUrl" TEXT NOT NULL,
    "segment" "VideoSegment" NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "resource_videos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "resource_videos_segment_orderIndex_idx" ON "resource_videos"("segment", "orderIndex");

-- CreateIndex
CREATE UNIQUE INDEX "resource_videos_segment_youtubeId_key" ON "resource_videos"("segment", "youtubeId");

