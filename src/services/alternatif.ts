import prisma from "@/lib/prisma";
import type { InputAlternatif } from "@/lib/validasi-alternatif";

export interface AlternatifRow {
  id: number;
  nama: string;
  c1: number;
  c2: number;
  c3: number;
  c4: number;
  c5: number;
  hargaRibu: number;
  jumlahMenu: number;
  jarakKm: number;
  aspekBersih: number;
  jumlahFasilitas: number;
  aspekBersihDetail: string;
  fasilitasDetail: string;
  fotoUrl: string | null;
}

const pilihKolom = {
  id: true,
  nama: true,
  c1: true,
  c2: true,
  c3: true,
  c4: true,
  c5: true,
  hargaRibu: true,
  jumlahMenu: true,
  jarakKm: true,
  aspekBersih: true,
  jumlahFasilitas: true,
  aspekBersihDetail: true,
  fasilitasDetail: true,
  fotoUrl: true,
} as const;

export async function daftarAlternatif(): Promise<AlternatifRow[]> {
  return prisma.alternatif.findMany({ select: pilihKolom, orderBy: { id: "asc" } });
}

export async function namaSudahDipakai(nama: string, kecualiId?: number): Promise<boolean> {
  const ada = await prisma.alternatif.findFirst({
    where: {
      nama: { equals: nama, mode: "insensitive" },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
    select: { id: true },
  });
  return ada !== null;
}

export async function tambahAlternatif(data: InputAlternatif) {
  return prisma.alternatif.create({ data, select: pilihKolom });
}

export async function ubahAlternatif(id: number, data: InputAlternatif): Promise<boolean> {
  const hasil = await prisma.alternatif.updateMany({ where: { id }, data });
  return hasil.count > 0;
}

export async function hapusAlternatif(id: number): Promise<boolean> {
  const hasil = await prisma.alternatif.deleteMany({ where: { id } });
  return hasil.count > 0;
}
