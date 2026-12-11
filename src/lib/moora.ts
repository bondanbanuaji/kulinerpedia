/**
 * Logika inti metode MOORA (Multi-Objective Optimization on the Basis of Ratio Analysis).
 * Murni perhitungan: tidak menyentuh database dan tidak bergantung pada React.
 * Presisi penuh dipakai selama perhitungan. Pembulatan hanya saat ditampilkan.
 */

export type JenisKriteria = "COST" | "BENEFIT";

export interface KriteriaMoora {
  kode: string; // "C1".."C5"
  nama: string;
  bobot: number; // bobot awal (W)
  jenis: JenisKriteria;
}

export interface AlternatifMoora {
  nama: string;
  /** Nilai tiap kriteria, urutannya sama dengan array kriteria. */
  nilai: number[];
}

export interface BarisMoora {
  indeks: number; // posisi pada input (0-based)
  nama: string;
  nilai: number[];
  normalisasi: number[];
  terbobot: number[];
  totalBenefit: number;
  totalCost: number;
  yi: number;
  ranking: number;
}

export interface HasilMoora {
  kriteria: KriteriaMoora[];
  totalBobot: number;
  bobotNormal: number[]; // w_j = W_j / ΣW
  pembagi: number[]; // √(Σ x_ij²) tiap kriteria
  baris: BarisMoora[]; // urutan input
  peringkat: BarisMoora[]; // urut Yi terbesar
}

export function hitungMoora(
  kriteria: KriteriaMoora[],
  alternatif: AlternatifMoora[],
): HasilMoora {
  const n = kriteria.length;
  if (n === 0) throw new Error("Data kriteria kosong.");
  if (alternatif.length === 0) throw new Error("Belum ada alternatif untuk dihitung.");

  alternatif.forEach((a) => {
    if (a.nilai.length !== n) {
      throw new Error(`Jumlah nilai "${a.nama}" tidak sama dengan jumlah kriteria.`);
    }
  });

  // Langkah 2 — normalisasi bobot
  const totalBobot = kriteria.reduce((s, k) => s + k.bobot, 0);
  if (totalBobot <= 0) throw new Error("Total bobot kriteria harus lebih dari 0.");
  const bobotNormal = kriteria.map((k) => k.bobot / totalBobot);

  // Langkah 3 — pembagi normalisasi vektor: √(Σ x_ij²)
  const pembagi = kriteria.map((_, j) =>
    Math.sqrt(alternatif.reduce((s, a) => s + a.nilai[j] ** 2, 0)),
  );

  const baris: BarisMoora[] = alternatif.map((a, i) => {
    const normalisasi = a.nilai.map((x, j) => (pembagi[j] === 0 ? 0 : x / pembagi[j]));
    // Langkah 4 — matriks terbobot
    const terbobot = normalisasi.map((x, j) => x * bobotNormal[j]);
    // Langkah 5 — Yi = Σ benefit − Σ cost
    let totalBenefit = 0;
    let totalCost = 0;
    terbobot.forEach((v, j) => {
      if (kriteria[j].jenis === "BENEFIT") totalBenefit += v;
      else totalCost += v;
    });
    return {
      indeks: i,
      nama: a.nama,
      nilai: [...a.nilai],
      normalisasi,
      terbobot,
      totalBenefit,
      totalCost,
      yi: totalBenefit - totalCost,
      ranking: 0,
    };
  });

  // Langkah 6 — ranking (Yi terbesar = 1; jika seri, urutan input)
  const peringkat = [...baris].sort((a, b) => b.yi - a.yi || a.indeks - b.indeks);
  peringkat.forEach((b, i) => {
    b.ranking = i + 1;
  });

  return { kriteria, totalBobot, bobotNormal, pembagi, baris, peringkat };
}

/** Mengambil nilai c1..c5 dari baris database sesuai urutan kode kriteria. */
export function nilaiSesuaiKriteria(
  data: { c1: number; c2: number; c3: number; c4: number; c5: number },
  kriteria: Pick<KriteriaMoora, "kode">[],
): number[] {
  return kriteria.map((k) => {
    const key = k.kode.toLowerCase() as "c1" | "c2" | "c3" | "c4" | "c5";
    const nilai = data[key];
    if (typeof nilai !== "number") {
      throw new Error(`Kolom untuk kriteria ${k.kode} tidak ditemukan.`);
    }
    return nilai;
  });
}