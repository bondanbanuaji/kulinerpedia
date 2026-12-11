import prisma from "@/lib/prisma";
import type { KriteriaMoora } from "@/lib/moora";

/** Kriteria dari database, urut C1..C5. */
export async function ambilKriteria(): Promise<KriteriaMoora[]> {
  const rows = await prisma.kriteria.findMany({ orderBy: { kode: "asc" } });
  if (rows.length === 0) {
    throw new Error("Tabel Kriteria masih kosong. Jalankan seed database terlebih dahulu.");
  }
  return rows.map((k) => ({
    kode: k.kode,
    nama: k.nama,
    bobot: k.bobot,
    jenis: k.jenis === "COST" ? "COST" : "BENEFIT",
  }));
}