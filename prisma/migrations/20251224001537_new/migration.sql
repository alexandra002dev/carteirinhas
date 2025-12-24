/*
  Warnings:

  - A unique constraint covering the columns `[reference]` on the table `Insight` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Insight_reference_key" ON "Insight"("reference");
