import type { DetailHistori } from "@/services/perhitungan";
import { angka, tanggalWib } from "@/utils/format";

export interface TabelLaporan {
  nomor: number;
  judul: string;
  catatan?: string;
  header: string[];
  baris: (string | number)[][];
  desimal: 0 | 4;
}

export interface Laporan {
  judul: string;
  metadata: string[];
  rumus: string[];
  ringkasan: { label: string; nilai: string }[];
  tabel: TabelLaporan[];
}

const empat = (n: number) => angka(n, 4);

/** Satu sumber angka untuk XLSX dan PDF, supaya kedua file tidak bisa beda. */
export function bangunLaporan(detail: DetailHistori): Laporan {
  const { langkah } = detail;
  const kode = (i: number) => `A${i + 1}`;

  const matriks: TabelLaporan = {
    nomor: 1,
    judul: "Matriks keputusan",
    catatan: "Nilai asli tiap tempat kuliner, skala 1 sampai 5",
    header: ["Kode", "Tempat kuliner", ...langkah.kriteria.map((k) => k.kode)],
    baris: [...langkah.baris]
      .sort((a, b) => a.indeks - b.indeks)
      .map((b) => [kode(b.indeks), b.nama, ...b.nilai]),
    desimal: 0,
  };

  const bobot: TabelLaporan = {
    nomor: 2,
    judul: "Bobot dan normalisasi bobot",
    catatan: `Total bobot ${langkah.totalBobot}`,
    header: ["Kode", "Kriteria", "Jenis", "Bobot W", "Bobot w = W / total"],
    baris: langkah.kriteria.map((k, i) => [
      k.kode,
      k.nama,
      k.jenis === "COST" ? "cost" : "benefit",
      k.bobot,
      `${k.bobot}/${langkah.totalBobot} = ${empat(langkah.bobotNormal[i])}`,
    ]),
    desimal: 0,
  };

  const normalisasi: TabelLaporan = {
    nomor: 3,
    judul: "Normalisasi vektor",
    catatan: "Nilai dibagi akar dari jumlah kuadrat tiap kriteria",
    header: ["Kode", "Tempat kuliner", ...langkah.kriteria.map((k) => k.kode)],
    baris: [
      ...[...langkah.baris]
        .sort((a, b) => a.indeks - b.indeks)
        .map((b) => [kode(b.indeks), b.nama, ...b.normalisasi.map(empat)]),
      ["", "Pembagi", ...langkah.pembagi.map(empat)],
    ],
    desimal: 4,
  };

  const akhir: TabelLaporan = {
    nomor: 4,
    judul: "Matriks terbobot, nilai Yi, dan peringkat",
    catatan: "Diurutkan dari Yi terbesar ke terkecil",
    header: [
      "Rank",
      "Kode",
      "Tempat kuliner",
      ...langkah.kriteria.map((k) => k.kode),
      "Jumlah benefit",
      "Jumlah cost",
      "Yi",
    ],
    baris: langkah.peringkat.map((b) => [
      String(b.ranking),
      kode(b.indeks),
      b.nama,
      ...b.terbobot.map(empat),
      empat(b.totalBenefit),
      empat(b.totalCost),
      empat(b.yi),
    ]),
    desimal: 4,
  };

  const juara = langkah.peringkat[0];

  return {
    judul: "Laporan Hasil Perhitungan SPK Pemilihan Tempat Kuliner Purwakarta",
    metadata: [
      `Metode MOORA · Sesi #${detail.id}`,
      `Dicetak ${tanggalWib(new Date())}`,
      `${detail.jumlahAlternatif} tempat kuliner`,
    ],
    rumus: [
      "Normalisasi vektor: x*ij = xij / akar(jumlah kuadrat kolom)",
      `Normalisasi bobot: wj = Wj / ${langkah.totalBobot}`,
      "Matriks terbobot: Yij = x*ij x wj",
      "Nilai optimasi: Yi = jumlah benefit terbobot - jumlah cost terbobot",
      "Peringkat 1 adalah Yi terbesar",
    ],
    ringkasan: [
      { label: "Peringkat pertama", nilai: juara ? juara.nama : "-" },
      { label: "Nilai Yi", nilai: juara ? empat(juara.yi) : "-" },
      { label: "Total bobot", nilai: String(langkah.totalBobot) },
    ],
    tabel: [matriks, bobot, normalisasi, akhir],
  };
}
