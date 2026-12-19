// Validasi logika MOORA terhadap hasil Excel yang sudah di-crosscheck (PRD).
// Jalankan: node scripts/validasi-moora.mjs   (butuh Node 22.18+)
import { hitungMoora } from "../src/lib/moora.ts";

const kriteria = [
  { kode: "C1", nama: "Harga", bobot: 5, jenis: "COST" },
  { kode: "C2", nama: "Jenis Makanan", bobot: 3, jenis: "BENEFIT" },
  { kode: "C3", nama: "Lokasi/Jarak", bobot: 2, jenis: "COST" },
  { kode: "C4", nama: "Kebersihan", bobot: 4, jenis: "BENEFIT" },
  { kode: "C5", nama: "Fasilitas", bobot: 4, jenis: "BENEFIT" },
];

// C3 adalah skor jarak hasil konversi (Tabel 4 jurnal), bukan skor lokasi mentah.
const alternatif = [
  { nama: "Restoran Bi Imas", nilai: [4, 4, 1, 5, 4] },
  { nama: "RM Munjul", nilai: [5, 3, 2, 4, 5] },
  { nama: "Kedai Kita", nilai: [3, 5, 3, 5, 5] },
  { nama: "RM Soto Sadang", nilai: [4, 3, 4, 3, 3] },
  { nama: "Maranggi Cibungur", nilai: [4, 3, 2, 3, 3] },
];

// Nilai Yi presisi penuh dari perhitungan Excel pada Tabel 7 jurnal
const excel = {
  "Kedai Kita": 0.1943283661397,
  "Restoran Bi Imas": 0.157306004593551,
  "RM Munjul": 0.0873638802483424,
  "Maranggi Cibungur": 0.0453000074126912,
  "RM Soto Sadang": 0.00718921071435588,
};
const urutanExcel = Object.keys(excel);

const hasil = hitungMoora(kriteria, alternatif);
let lolos = true;
for (const b of hasil.peringkat) {
  const selisih = Math.abs(b.yi - excel[b.nama]);
  const ok = selisih < 1e-9 && urutanExcel[b.ranking - 1] === b.nama;
  if (!ok) lolos = false;
  console.log(
    `${ok ? "OK  " : "GAGAL"} #${b.ranking} ${b.nama.padEnd(18)} Yi=${b.yi.toFixed(4)}`,
  );
}
console.log(lolos ? "\nSemua Yi & ranking identik dengan Excel." : "\nAda yang tidak cocok!");
process.exit(lolos ? 0 : 1);