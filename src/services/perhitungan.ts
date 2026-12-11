import prisma from "@/lib/prisma";
import { hitungMoora, nilaiSesuaiKriteria, type HasilMoora } from "@/lib/moora";
import { ambilKriteria } from "@/services/kriteria";

/**
 * Menghitung MOORA untuk SEMUA alternatif saat ini (di server), lalu menyimpan
 * hasilnya sebagai histori. Nama & nilai alternatif di-snapshot ke HasilPerhitungan.
 * Mengembalikan id Perhitungan yang baru dibuat.
 */
export async function hitungDanSimpan(): Promise<number> {
  const [kriteria, alternatif] = await Promise.all([
    ambilKriteria(),
    prisma.alternatif.findMany({ orderBy: { id: "asc" } }),
  ]);

  const hasil = hitungMoora(
    kriteria,
    alternatif.map((a) => ({ nama: a.nama, nilai: nilaiSesuaiKriteria(a, kriteria) })),
  );

  return prisma.$transaction(async (tx) => {
    const sesi = await tx.perhitungan.create({
      data: { tanggal: new Date(), jumlahAlternatif: alternatif.length },
      select: { id: true },
    });

    await tx.hasilPerhitungan.createMany({
      data: hasil.baris.map((b) => {
        const a = alternatif[b.indeks];
        return {
          perhitunganId: sesi.id,
          alternatifNama: a.nama,
          c1: a.c1,
          c2: a.c2,
          c3: a.c3,
          c4: a.c4,
          c5: a.c5,
          yi: b.yi,
          ranking: b.ranking,
        };
      }),
    });

    return sesi.id;
  });
}

export interface RingkasanHistori {
  id: number;
  tanggal: Date;
  jumlahAlternatif: number;
  juara: { nama: string; yi: number } | null;
}

export async function daftarHistori(batas = 100): Promise<RingkasanHistori[]> {
  const sesi = await prisma.perhitungan.findMany({
    orderBy: { tanggal: "desc" },
    take: batas,
  });
  if (sesi.length === 0) return [];

  const juara = await prisma.hasilPerhitungan.findMany({
    where: { perhitunganId: { in: sesi.map((s) => s.id) }, ranking: 1 },
    select: { perhitunganId: true, alternatifNama: true, yi: true },
  });
  const peta = new Map(juara.map((j) => [j.perhitunganId, j]));

  return sesi.map((s) => {
    const j = peta.get(s.id);
    return {
      id: s.id,
      tanggal: s.tanggal,
      jumlahAlternatif: s.jumlahAlternatif,
      juara: j ? { nama: j.alternatifNama, yi: j.yi } : null,
    };
  });
}

export interface DetailHistori {
  id: number;
  tanggal: Date;
  jumlahAlternatif: number;
  /** Langkah MOORA yang dibangun ulang dari snapshot nilai pada histori ini. */
  langkah: HasilMoora;
  /** Yi & ranking persis seperti yang tersimpan di database. */
  tersimpan: { nama: string; nilai: number[]; yi: number; ranking: number }[];
}

export async function detailHistori(id: number): Promise<DetailHistori | null> {
  const sesi = await prisma.perhitungan.findUnique({ where: { id } });
  if (!sesi) return null;

  const [kriteria, baris] = await Promise.all([
    ambilKriteria(),
    prisma.hasilPerhitungan.findMany({
      where: { perhitunganId: id },
      orderBy: [{ ranking: "asc" }, { id: "asc" }],
    }),
  ]);
  if (baris.length === 0) return null;

  // Urutan input dibuat sama dengan urutan simpan (id) agar kode A1..An konsisten.
  const urutInput = [...baris].sort((a, b) => a.id - b.id);
  const langkah = hitungMoora(
    kriteria,
    urutInput.map((b) => ({ nama: b.alternatifNama, nilai: nilaiSesuaiKriteria(b, kriteria) })),
  );

  return {
    id: sesi.id,
    tanggal: sesi.tanggal,
    jumlahAlternatif: sesi.jumlahAlternatif,
    langkah,
    tersimpan: baris.map((b) => ({
      nama: b.alternatifNama,
      nilai: nilaiSesuaiKriteria(b, kriteria),
      yi: b.yi,
      ranking: b.ranking,
    })),
  };
}