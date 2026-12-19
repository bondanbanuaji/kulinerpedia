import type {
  AlternatifSeed,
  HasilValidasi,
  KriteriaInfo,
} from "../types";

/**
 * Data master dari PRD. Sumber tunggal untuk seed database dan halaman
 * informasi. Jangan diubah tanpa alasan yang dapat dipertanggungjawabkan.
 */

export const TOTAL_BOBOT = 18;

export const KRITERIA: readonly KriteriaInfo[] = [
  {
    kode: "C1",
    nama: "Harga",
    bobot: 5,
    jenis: "COST",
    skalaSatu: "Sangat murah",
    skalaLima: "Sangat mahal",
    deskripsi:
      "Tingkat harga makanan. Merupakan kriteria cost, sehingga nilai yang lebih rendah lebih baik.",
  },
  {
    kode: "C2",
    nama: "Jenis Makanan",
    bobot: 3,
    jenis: "BENEFIT",
    skalaSatu: "Sangat sedikit",
    skalaLima: "Sangat banyak",
    deskripsi:
      "Keragaman jenis makanan yang tersedia. Merupakan kriteria benefit.",
  },
  {
    kode: "C3",
    nama: "Lokasi/Jarak",
    bobot: 2,
    jenis: "COST",
    skalaSatu: "Sangat dekat",
    skalaLima: "Sangat jauh",
    deskripsi:
      "Skor jarak hasil konversi dari skor lokasi. Merupakan kriteria cost, sehingga nilai yang lebih rendah (lebih dekat) lebih baik.",
  },
  {
    kode: "C4",
    nama: "Kebersihan",
    bobot: 4,
    jenis: "BENEFIT",
    skalaSatu: "Sangat kurang",
    skalaLima: "Sangat bersih",
    deskripsi:
      "Tingkat kebersihan tempat kuliner. Merupakan kriteria benefit.",
  },
  {
    kode: "C5",
    nama: "Fasilitas",
    bobot: 4,
    jenis: "BENEFIT",
    skalaSatu: "Sangat kurang",
    skalaLima: "Sangat lengkap",
    deskripsi:
      "Kelengkapan fasilitas yang tersedia. Merupakan kriteria benefit.",
  },
];

export const ALTERNATIF: readonly AlternatifSeed[] = [
  { kode: "A1", nama: "Restoran Bi Imas", c1: 4, c2: 4, c3: 1, c4: 5, c5: 4 },
  { kode: "A2", nama: "RM Munjul", c1: 5, c2: 3, c3: 2, c4: 4, c5: 5 },
  { kode: "A3", nama: "Kedai Kita", c1: 3, c2: 5, c3: 3, c4: 5, c5: 5 },
  { kode: "A4", nama: "RM Soto Sadang", c1: 4, c2: 3, c3: 4, c4: 3, c5: 3 },
  { kode: "A5", nama: "Maranggi Cibungur", c1: 4, c2: 3, c3: 2, c4: 3, c5: 3 },
];

/**
 * Hasil validasi dari Tabel 7 jurnal (skor C3 sudah dikonversi ke skor jarak).
 * Acuan pengujian implementasi MOORA.
 */
export const VALIDASI_MOORA: readonly HasilValidasi[] = [
  { ranking: 1, kode: "A3", nama: "Kedai Kita", yi: 0.1943 },
  { ranking: 2, kode: "A1", nama: "Restoran Bi Imas", yi: 0.1573 },
  { ranking: 3, kode: "A2", nama: "RM Munjul", yi: 0.0874 },
  { ranking: 4, kode: "A5", nama: "Maranggi Cibungur", yi: 0.0453 },
  { ranking: 5, kode: "A4", nama: "RM Soto Sadang", yi: 0.0072 },
];

export const LANGKAH_MOORA: readonly {
  nomor: number;
  judul: string;
  rumus: string;
}[] = [
  {
    nomor: 1,
    judul: "Matriks keputusan",
    rumus: "X — nilai asli tiap alternatif pada C1…C5 (skala 1–5)",
  },
  {
    nomor: 2,
    judul: "Normalisasi vektor",
    rumus: "x*ij = xij / √(Σ xij²) untuk setiap kolom kriteria",
  },
  {
    nomor: 3,
    judul: "Normalisasi bobot",
    rumus: "wj = Wj / ΣWj, dengan ΣWj = 18",
  },
  {
    nomor: 4,
    judul: "Matriks terbobot",
    rumus: "Yij = x*ij × wj",
  },
  {
    nomor: 5,
    judul: "Nilai optimasi Yi",
    rumus: "Yi = Σ(C2, C4, C5) − Σ(C1, C3) dari matriks terbobot",
  },
  {
    nomor: 6,
    judul: "Ranking",
    rumus: "Urutkan Yi terbesar → terkecil; Yi terbesar adalah rekomendasi",
  },
];
