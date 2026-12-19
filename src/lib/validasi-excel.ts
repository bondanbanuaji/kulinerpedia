/**
 * Target validasi dari Tabel 7 jurnal (hasil perhitungan Excel yang sudah di-crosscheck).
 * Dipakai untuk menampilkan tanda "identik dengan Excel" saat data yang dihitung
 * adalah 5 alternatif default.
 */
export const TARGET_EXCEL: { nama: string; yi: number; ranking: number }[] = [
  { nama: "Kedai Kita", yi: 0.1943, ranking: 1 },
  { nama: "Restoran Bi Imas", yi: 0.1573, ranking: 2 },
  { nama: "RM Munjul", yi: 0.0874, ranking: 3 },
  { nama: "Maranggi Cibungur", yi: 0.0453, ranking: 4 },
  { nama: "RM Soto Sadang", yi: 0.0072, ranking: 5 },
];

const kunci = (s: string) => s.trim().toLowerCase();

/**
 * null  → data bukan 5 alternatif default (tidak relevan dibandingkan)
 * true  → Yi (4 desimal) dan peringkat identik dengan Excel
 * false → nama sama tetapi hasil berbeda (mis. nilai alternatif sudah diedit)
 */
export function cocokDenganExcel(
  hasil: { nama: string; yi: number; ranking: number }[],
): boolean | null {
  if (hasil.length !== TARGET_EXCEL.length) return null;
  const peta = new Map(hasil.map((h) => [kunci(h.nama), h]));
  if (!TARGET_EXCEL.every((t) => peta.has(kunci(t.nama)))) return null;

  return TARGET_EXCEL.every((t) => {
    const h = peta.get(kunci(t.nama))!;
    return h.ranking === t.ranking && Math.abs(Math.round(h.yi * 1e4) / 1e4 - t.yi) < 1e-9;
  });
}