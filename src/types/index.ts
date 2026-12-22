/** Tipe bersama untuk data kulinerpedia. */

export type KodeKriteria = "C1" | "C2" | "C3" | "C4" | "C5";

/** Nilai enum ini mengikuti enum `JenisKriteria` di schema.prisma. */
export type JenisKriteriaValue = "COST" | "BENEFIT";

export interface KriteriaInfo {
  kode: KodeKriteria;
  nama: string;
  bobot: number;
  jenis: JenisKriteriaValue;
  skalaSatu: string;
  skalaLima: string;
  deskripsi: string;
}

/** Lima level skala penilaian dari Tabel 3 jurnal/Excel. */
export interface SkalaKriteria {
  kode: KodeKriteria;
  nama: string;
  jenis: JenisKriteriaValue;
  level: { nilai: number; label: string }[];
}

/** Baris Tabel 4: konversi skor lokasi menjadi skor jarak. */
export interface KonversiC3 {
  kode: string;
  nama: string;
  skorLokasi: number;
  skorJarak: number;
  nilaiC3: number;
  cek: string;
}

/** Data mentah dan terkonversi dari Tabel 5. */
export interface AlternatifDetail {
  hargaRibu: number;
  jumlahMenu: number;
  jarakKm: number;
  aspekBersih: number;
  jumlahFasilitas: number;
  aspekBersihDetail: string;
  fasilitasDetail: string;
}

export interface AlternatifSeed extends AlternatifDetail {
  kode: string;
  nama: string;
  c1: number;
  c2: number;
  c3: number;
  c4: number;
  c5: number;
  fotoUrl: string | null;
}

export interface HasilValidasi {
  ranking: number;
  kode: string;
  nama: string;
  yi: number;
}
