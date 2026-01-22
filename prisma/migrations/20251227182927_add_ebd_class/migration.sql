-- AlterTable
ALTER TABLE "Member" ADD COLUMN     "classId" TEXT;

-- AddForeignKey
ALTER TABLE "Member" ADD CONSTRAINT "Member_classId_fkey" FOREIGN KEY ("classId") REFERENCES "EbdClass"("id") ON DELETE SET NULL ON UPDATE CASCADE;
