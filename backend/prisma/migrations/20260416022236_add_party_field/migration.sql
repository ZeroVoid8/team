/*
  Warnings:

  - A unique constraint covering the columns `[party]` on the table `Team` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `party` to the `Team` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "party" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Team_party_key" ON "Team"("party");
