-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "JenisKriteria" AS ENUM ('COST', 'BENEFIT');

-- CreateTable
CREATE TABLE "alternatif" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "c1" INTEGER NOT NULL,
    "c2" INTEGER NOT NULL,
    "c3" INTEGER NOT NULL,
    "c4" INTEGER NOT NULL,
    "c5" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "alternatif_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kriteria" (
    "id" INTEGER NOT NULL,
    "kode" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "bobot" INTEGER NOT NULL,
    "jenis" "JenisKriteria" NOT NULL,

    CONSTRAINT "kriteria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "perhitungan" (
    "id" SERIAL NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "jumlahAlternatif" INTEGER NOT NULL,

    CONSTRAINT "perhitungan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hasil_perhitungan" (
    "id" SERIAL NOT NULL,
    "perhitunganId" INTEGER NOT NULL,
    "alternatifNama" TEXT NOT NULL,
    "c1" INTEGER NOT NULL,
    "c2" INTEGER NOT NULL,
    "c3" INTEGER NOT NULL,
    "c4" INTEGER NOT NULL,
    "c5" INTEGER NOT NULL,
    "yi" DOUBLE PRECISION NOT NULL,
    "ranking" INTEGER NOT NULL,

    CONSTRAINT "hasil_perhitungan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "kriteria_kode_key" ON "kriteria"("kode");

-- CreateIndex
CREATE INDEX "hasil_perhitungan_perhitunganId_idx" ON "hasil_perhitungan"("perhitunganId");

-- AddForeignKey
ALTER TABLE "hasil_perhitungan" ADD CONSTRAINT "hasil_perhitungan_perhitunganId_fkey" FOREIGN KEY ("perhitunganId") REFERENCES "perhitungan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
