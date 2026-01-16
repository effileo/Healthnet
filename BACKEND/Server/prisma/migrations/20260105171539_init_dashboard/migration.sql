-- CreateEnum
CREATE TYPE "LabResultStatus" AS ENUM ('PENDING', 'COMPLETED', 'CRITICAL');

-- CreateEnum
CREATE TYPE "Severity" AS ENUM ('MILD', 'MODERATE', 'SEVERE', 'CRITICAL');

-- AlterTable
ALTER TABLE "diagnoses" ADD COLUMN     "severity" "Severity" NOT NULL DEFAULT 'MILD';

-- AlterTable
ALTER TABLE "lab_results" ADD COLUMN     "status" "LabResultStatus" NOT NULL DEFAULT 'PENDING';
