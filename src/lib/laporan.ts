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
  kesimpulan: string;
}

const empat = (n: number) => angka(n, 4);

/** Satu sumber angka untuk XLSX dan PDF, supaya kedua file tidak bisa beda. */
export function bangunLaporan(detail: DetailHistori): Laporan {
  const { langkah } = detail;
  const kode = (i: number) => `A${i + 1}`;
  const urut = [...langkah.baris].sort((a, b) => a.indeks - b.indeks);

  const matriks: TabelLaporan = {
    nomor: 1,
    judul: "Matriks keputusan X",
    catatan: "Nilai asli tiap tempat kuliner, skala 1 sampai 5",
    header: ["Kode", "Tempat kuliner", ...langkah.kriteria.map((k) => k.kode)],
    baris: urut.map((b) => [kode(b.indeks), b.nama, ...b.nilai]),
    desimal: 0,
  };

  const bobot: TabelLaporan = {
    nomor: 2,
    judul: "Normalisasi bobot w = W / total W",
    catatan: `Total bobot ${langkah.totalBobot}`,
    header: ["Kode", "Kriteria", "Jenis", "W", "w = W / total"],
    baris: langkah.kriteria.map((k, i) => [
      k.kode,
      k.nama,
      k.jenis === "COST" ? "cost" : "benefit",
      k.bobot,
      empat(langkah.bobotNormal[i]),
    ]),
    desimal: 0,
  };

  const normalisasi: TabelLaporan = {
    nomor: 3,
    judul: "Normalisasi matriks X* = X / akar(jumlah kuadrat)",
    catatan: "Pembagi tiap kriteria ada di baris terakhir",
    header: ["Kode", "Tempat kuliner", ...langkah.kriteria.map((k) => k.kode)],
    baris: [
      ...urut.map((b) => [kode(b.indeks), b.nama, ...b.normalisasi.map(empat)]),
      ["", "Pembagi", ...langkah.pembagi.map(empat)],
    ],
    desimal: 4,
  };

  const terbobot: TabelLaporan = {
    nomor: 4,
    judul: "Matriks terbobot Y = w x X*",
    catatan: "Normalisasi bobot dikalikan normalisasi matriks",
    header: ["Kode", "Tempat kuliner", ...langkah.kriteria.map((k) => k.kode)],
    baris: urut.map((b) => [kode(b.indeks), b.nama, ...b.terbobot.map(empat)]),
    desimal: 4,
  };

  const optimasi: TabelLaporan = {
    nomor: 5,
    judul: "Nilai optimasi Yi = jumlah benefit - jumlah cost",
    catatan: "Benefit: C2, C4, C5. Cost: C1, C3",
    header: ["Kode", "Tempat kuliner", "Jumlah benefit", "Jumlah cost", "Yi"],
    baris: urut.map((b) => [
      kode(b.indeks),
      b.nama,
      empat(b.totalBenefit),
      empat(b.totalCost),
      empat(b.yi),
    ]),
    desimal: 4,
  };

  const peringkat: TabelLaporan = {
    nomor: 6,
    judul: "Peringkat akhir",
    catatan: "Yi terbesar berada di peringkat 1",
    header: ["Peringkat", "Kode", "Tempat kuliner", "Yi"],
    baris: langkah.peringkat.map((b) => [
      String(b.ranking),
      kode(b.indeks),
      b.nama,
      empat(b.yi),
    ]),
    desimal: 4,
  };

  const juara = langkah.peringkat[0];
  const kedua = langkah.peringkat[1];
  const kesimpulan = juara
    ? `Berdasarkan hasil perhitungan metode MOORA terhadap ${detail.jumlahAlternatif} tempat kuliner pada sesi #${detail.id}, ${juara.nama} memperoleh nilai optimasi (Yi) tertinggi sebesar ${empat(juara.yi)} sehingga menempati peringkat pertama sebagai rekomendasi tempat kuliner terbaik di Purwakarta.${
        kedua
          ? ` Peringkat kedua ditempati oleh ${kedua.nama} dengan nilai Yi sebesar ${empat(kedua.yi)}.`
          : ""
      }`
    : "Belum ada kesimpulan karena data peringkat tidak tersedia.";

  return {
    judul: "Laporan Hasil Perhitungan SPK Pemilihan Tempat Kuliner Purwakarta",
    metadata: [
      `Metode MOORA - Sesi #${detail.id}`,
      `Dicetak ${tanggalWib(new Date())}`,
      `${detail.jumlahAlternatif} tempat kuliner`,
    ],
    rumus: [
      "1. Matriks keputusan: nilai X tiap alternatif, skala 1 sampai 5",
      `2. Normalisasi bobot: wj = Wj / ${langkah.totalBobot}`,
      "3. Normalisasi matriks: x*ij = xij / akar(jumlah kuadrat kolom)",
      "4. Matriks terbobot: Yij = x*ij x wj",
      "5. Nilai optimasi: Yi = jumlah benefit terbobot - jumlah cost terbobot",
      "6. Peringkat: Yi terbesar mendapat peringkat 1",
    ],
    ringkasan: [
      { label: "Peringkat pertama", nilai: juara ? juara.nama : "-" },
      { label: "Nilai Yi", nilai: juara ? empat(juara.yi) : "-" },
      { label: "Total bobot", nilai: String(langkah.totalBobot) },
    ],
    tabel: [matriks, bobot, normalisasi, terbobot, optimasi, peringkat],
    kesimpulan,
  };
}
