/**
 * Validasi input alternatif. Dipakai dua kali (sesuai PRD):
 * di form (client) dan lagi di server action sebelum menyentuh database.
 */

export const FIELD_NILAI = ["c1", "c2", "c3", "c4", "c5"] as const;
export type FieldNilai = (typeof FIELD_NILAI)[number];
export type FieldAlternatif = "nama" | FieldNilai;

export interface InputAlternatif {
  nama: string;
  c1: number;
  c2: number;
  c3: number;
  c4: number;
  c5: number;
}

export type ErrorAlternatif = Partial<Record<FieldAlternatif, string>>;

export const NAMA_MAKS = 100;

export function validasiAlternatif(raw: Record<string, unknown>): {
  data: InputAlternatif | null;
  errors: ErrorAlternatif;
} {
  const errors: ErrorAlternatif = {};

  const nama = typeof raw.nama === "string" ? raw.nama.trim().replace(/\s+/g, " ") : "";
  if (!nama) errors.nama = "Nama tempat kuliner wajib diisi.";
  else if (nama.length > NAMA_MAKS) errors.nama = `Nama maksimal ${NAMA_MAKS} karakter.`;

  const nilai = {} as Record<FieldNilai, number>;
  for (const f of FIELD_NILAI) {
    const v = raw[f];
    const teks = typeof v === "number" ? String(v) : typeof v === "string" ? v.trim() : "";
    const angka = Number(teks);
    if (teks === "") errors[f] = "Wajib diisi.";
    else if (!Number.isInteger(angka) || angka < 1 || angka > 5) errors[f] = "Nilai harus 1–5.";
    else nilai[f] = angka;
  }

  if (Object.keys(errors).length > 0) return { data: null, errors };
  return { data: { nama, ...nilai }, errors };
}