/*
  Warnings:

  - A unique constraint covering the columns `[userId,bookId]` on the table `UserProgress` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "UserProgress_userId_bookId_chapter_key";

-- CreateIndex
CREATE UNIQUE INDEX "UserProgress_userId_bookId_key" ON "UserProgress"("userId", "bookId");
