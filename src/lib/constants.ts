import type {
  AlternatifSeed,
  HasilValidasi,
  KonversiC3,
  KriteriaInfo,
  SkalaKriteria,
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
  {
    kode: "A1",
    nama: "Restoran Bi Imas",
    c1: 4, c2: 4, c3: 1, c4: 5, c5: 4,
    hargaRibu: 80, jumlahMenu: 30, jarakKm: 0.6, aspekBersih: 5, jumlahFasilitas: 8,
    aspekBersihDetail: "Lantai, meja, alat makan, toilet, tempat sampah",
    fasilitasDetail: "Parkir, toilet, mushola, wastafel, tempat duduk cukup, Wi-Fi, stopkontak, bayar nontunai",
    fotoUrl: null,
  },
  {
    kode: "A2",
    nama: "RM Munjul",
    c1: 5, c2: 3, c3: 2, c4: 4, c5: 5,
    hargaRibu: 95, jumlahMenu: 18, jarakKm: 2.4, aspekBersih: 4, jumlahFasilitas: 9,
    aspekBersihDetail: "Lantai, meja, alat makan, toilet",
    fasilitasDetail: "Parkir, toilet, mushola, wastafel, tempat duduk cukup, stopkontak, bayar nontunai, area anak, ruang indoor",
    fotoUrl: null,
  },
  {
    kode: "A3",
    nama: "Kedai Kita",
    c1: 3, c2: 5, c3: 3, c4: 5, c5: 5,
    hargaRibu: 45, jumlahMenu: 45, jarakKm: 3.2, aspekBersih: 5, jumlahFasilitas: 10,
    aspekBersihDetail: "Lantai, meja, alat makan, toilet, tempat sampah",
    fasilitasDetail: "Parkir, toilet, mushola, wastafel, tempat duduk cukup, Wi-Fi, stopkontak, bayar nontunai, area anak, ruang indoor",
    fotoUrl: null,
  },
  {
    kode: "A4",
    nama: "RM Soto Sadang",
    c1: 4, c2: 3, c3: 4, c4: 3, c5: 3,
    hargaRibu: 60, jumlahMenu: 15, jarakKm: 8.5, aspekBersih: 3, jumlahFasilitas: 5,
    aspekBersihDetail: "Lantai, meja, alat makan",
    fasilitasDetail: "Parkir, toilet, mushola, wastafel, tempat duduk cukup",
    fotoUrl: null,
  },
  {
    kode: "A5",
    nama: "Maranggi Cibungur",
    c1: 4, c2: 3, c3: 2, c4: 3, c5: 3,
    hargaRibu: 65, jumlahMenu: 20, jarakKm: 2.8, aspekBersih: 3, jumlahFasilitas: 6,
    aspekBersihDetail: "Lantai, meja, alat makan",
    fasilitasDetail: "Parkir, toilet, mushola, wastafel, tempat duduk cukup, bayar nontunai",
    fotoUrl: null,
  },
];

/** Tabel 3 — skala penilaian lima level untuk tiap kriteria. */
export const SKALA_PENILAIAN: readonly SkalaKriteria[] = [
  {
    kode: "C1", nama: "Harga rata-rata/orang", jenis: "COST",
    level: [
      { nilai: 1, label: "< Rp20 rb" },
      { nilai: 2, label: "Rp20–<35 rb" },
      { nilai: 3, label: "Rp35–<55 rb" },
      { nilai: 4, label: "Rp55–<85 rb" },
      { nilai: 5, label: "≥ Rp85 rb" },
    ],
  },
  {
    kode: "C2", nama: "Jumlah menu", jenis: "BENEFIT",
    level: [
      { nilai: 1, label: "1–5" },
      { nilai: 2, label: "6–12" },
      { nilai: 3, label: "13–22" },
      { nilai: 4, label: "23–35" },
      { nilai: 5, label: "> 35" },
    ],
  },
  {
    kode: "C3", nama: "Jarak dari Stasiun Purwakarta", jenis: "COST",
    level: [
      { nilai: 1, label: "≤ 1 km" },
      { nilai: 2, label: ">1–3 km" },
      { nilai: 3, label: ">3–6 km" },
      { nilai: 4, label: ">6–10 km" },
      { nilai: 5, label: "> 10 km" },
    ],
  },
  {
    kode: "C4", nama: "Aspek bersih (dari 5)", jenis: "BENEFIT",
    level: [1, 2, 3, 4, 5].map((nilai) => ({ nilai, label: String(nilai) })),
  },
  {
    kode: "C5", nama: "Jumlah fasilitas (dari 10)", jenis: "BENEFIT",
    level: [
      { nilai: 1, label: "1–2" },
      { nilai: 2, label: "3–4" },
      { nilai: 3, label: "5–6" },
      { nilai: 4, label: "7–8" },
      { nilai: 5, label: "9–10" },
    ],
  },
];

/** Tabel 4 — konversi skor lokasi Resmi & Irmayanti menjadi skor jarak. */
export const KONVERSI_C3: readonly KonversiC3[] = ALTERNATIF.map((a) => ({
  kode: a.kode,
  nama: a.nama,
  skorLokasi: 6 - a.c3,
  skorJarak: a.c3,
  nilaiC3: a.c3,
  cek: "sesuai",
}));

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
