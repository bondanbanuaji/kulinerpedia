/** Tipe bersama untuk data PRD kulinerpedia. */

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

export interface AlternatifSeed {
  kode: string;
  nama: string;
  c1: number;
  c2: number;
  c3: number;
  c4: number;
  c5: number;
}

export interface HasilValidasi {
  ranking: number;
  kode: string;
  nama: string;
  yi: number;
}
