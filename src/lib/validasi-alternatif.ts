/**
 * Validasi input alternatif. Dipakai di form (client) dan lagi di server action.
 */

export const FIELD_NILAI = ["c1", "c2", "c3", "c4", "c5"] as const;
export type FieldNilai = (typeof FIELD_NILAI)[number];

export const FIELD_ANGKA_DETAIL = [
  "hargaRibu",
  "jumlahMenu",
  "jarakKm",
  "aspekBersih",
  "jumlahFasilitas",
] as const;
export type FieldAngkaDetail = (typeof FIELD_ANGKA_DETAIL)[number];

export type FieldAlternatif = "nama" | FieldNilai | FieldAngkaDetail;

export interface InputAlternatif {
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

export type ErrorAlternatif = Partial<Record<FieldAlternatif, string>>;

export const NAMA_MAKS = 100;

function angkaDari(raw: unknown): string {
  return typeof raw === "number" ? String(raw) : typeof raw === "string" ? raw.trim() : "";
}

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
    const teks = angkaDari(raw[f]);
    const angka = Number(teks);
    if (teks === "") errors[f] = "Wajib diisi.";
    else if (!Number.isInteger(angka) || angka < 1 || angka > 5) errors[f] = "Nilai harus 1–5.";
    else nilai[f] = angka;
  }

  const detailAngka = {} as Record<FieldAngkaDetail, number>;
  for (const f of FIELD_ANGKA_DETAIL) {
    const teks = angkaDari(raw[f]);
    const angka = Number(teks);
    if (teks === "") errors[f] = "Wajib diisi.";
    else if (!Number.isFinite(angka) || angka < 0) errors[f] = "Isi dengan angka yang benar.";
    else detailAngka[f] = angka;
  }

  const fotoUrl = typeof raw.fotoUrl === "string" && raw.fotoUrl.trim() ? raw.fotoUrl.trim() : null;

  if (Object.keys(errors).length > 0) return { data: null, errors };
  return {
    data: {
      nama,
      ...nilai,
      ...detailAngka,
      aspekBersihDetail:
        typeof raw.aspekBersihDetail === "string" ? raw.aspekBersihDetail.trim() : "",
      fasilitasDetail:
        typeof raw.fasilitasDetail === "string" ? raw.fasilitasDetail.trim() : "",
      fotoUrl,
    },
    errors,
  };
}
