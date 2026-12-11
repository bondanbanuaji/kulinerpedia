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

const alternatif = [
  { nama: "Restoran Bi Imas", nilai: [4, 4, 5, 5, 4] },
  { nama: "RM Munjul", nilai: [5, 3, 4, 4, 5] },
  { nama: "Kedai Kita", nilai: [3, 5, 3, 5, 5] },
  { nama: "RM Soto Sadang", nilai: [4, 3, 2, 3, 3] },
  { nama: "Maranggi Cibungur", nilai: [4, 3, 4, 3, 3] },
];

// Nilai Yi presisi penuh dari file Excel kelompok
const excel = {
  "Kedai Kita": 0.211653607541326,
  "Restoran Bi Imas": 0.10995981353339,
  "RM Munjul": 0.0723534054183771,
  "RM Soto Sadang": 0.0568501683461779,
  "Maranggi Cibungur": 0.0302895325831914,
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