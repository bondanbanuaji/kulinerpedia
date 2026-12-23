import { existsSync } from "node:fs";
import path from "node:path";

import PDFDocument from "pdfkit";

import { getCurrentUser } from "@/lib/auth";
import { bangunLaporan, type TabelLaporan } from "@/lib/laporan";
import { detailHistori } from "@/services/perhitungan";
import { petaFotoAlternatif } from "@/services/alternatif";

const CM = 28.3464567;
const ATAS = 4 * CM;
const KIRI = 4 * CM;
const BAWAH = 3 * CM;
const KANAN = 3 * CM;

const TEKS = "#1F1B16";
const MUTED = "#7B7266";
const HEADER = "#EFE9DF";
const GARIS = "#E7E3DC";
const AKSEN = "#A6442A";

type Halaman = { nomor: number };

const lebarKonten = (doc: PDFKit.PDFDocument) => doc.page.width - KIRI - KANAN;
const batasBawah = (doc: PDFKit.PDFDocument) => doc.page.height - BAWAH;

function lebarKolom(tabel: TabelLaporan, total: number): number[] {
  const n = tabel.header.length;
  if (n <= 1) return [total];
  const charW = 3.9;
  const alami = tabel.header.map((h, i) => {
    const panjang = Math.max(
      h.length,
      ...tabel.baris.map(b => String(b[i] ?? "").length)
    );
    return Math.min(Math.max(panjang * charW + 12, 24), 200);
  });
  const idxNama = tabel.header.findIndex(h => h.toLowerCase().includes("kuliner"));
  if (idxNama >= 0) alami[idxNama] = Math.max(alami[idxNama], 100);
  const jumlah = alami.reduce((a, b) => a + b, 0);
  const skala = jumlah > 0 ? total / jumlah : 0;
  const lebar = alami.map(w => w * skala);
  const sisa = total - lebar.reduce((a, b) => a + b, 0);
  lebar[n - 1] += sisa;
  return lebar;
}

function tulisFooter(doc: PDFKit.PDFDocument, sesi: number, halaman: Halaman) {
  doc.font("Helvetica").fontSize(7).fillColor(MUTED);
  doc.text(
    `kulinerpedia - Laporan MOORA sesi #${sesi} - Halaman ${halaman.nomor}`,
    KIRI,
    doc.page.height - BAWAH + 34,
    { width: lebarKonten(doc), align: "center", lineBreak: false, ellipsis: true },
  );
}

function halamanBaru(doc: PDFKit.PDFDocument, sesi: number, halaman: Halaman): number {
  tulisFooter(doc, sesi, halaman);
  doc.addPage();
  halaman.nomor += 1;
  return ATAS + 8;
}

function tulisTabel(
  doc: PDFKit.PDFDocument,
  tabel: TabelLaporan,
  sesi: number,
  halaman: Halaman,
  yAwal: number,
): number {
  const lebar = lebarKonten(doc);
  const kolom = lebarKolom(tabel, lebar);
  const tinggiHeader = 15;
  const tinggiBaris = 13;
  let y = yAwal;

  if (y + 34 > batasBawah(doc)) y = halamanBaru(doc, sesi, halaman);

  doc.font("Helvetica-Bold").fontSize(8.5).fillColor(TEKS);
  doc.text(`${tabel.nomor}. ${tabel.judul}`, KIRI, y, { width: lebar, lineBreak: false, ellipsis: true });
  y += 14;

  if (tabel.catatan) {
    doc.font("Helvetica").fontSize(7).fillColor(MUTED);
    doc.text(tabel.catatan, KIRI, y, { width: lebar, lineBreak: false, ellipsis: true });
    y += 10;
  }

  if (y + tinggiHeader + tabel.baris.length * tinggiBaris > batasBawah(doc)) {
    y = halamanBaru(doc, sesi, halaman);
  }

  doc.rect(KIRI, y, lebar, tinggiHeader).fill(HEADER);
  doc.fillColor(TEKS).font("Helvetica-Bold").fontSize(7);
  let x = KIRI;
  tabel.header.forEach((judul, i) => {
    const w = kolom[i];
    doc.text(judul, x + 3, y + 4, { width: w - 6, align: i < 2 ? "left" : "right", lineBreak: false, ellipsis: true });
    x += w;
  });
  y += tinggiHeader;

  tabel.baris.forEach((isi, indeks) => {
    if (y + tinggiBaris > batasBawah(doc) - 8) y = halamanBaru(doc, sesi, halaman);
    // zebra
    if (indeks % 2 === 0) doc.fillColor("#F8F8F8").rect(KIRI, y, lebar, tinggiBaris).fill();
    doc.fillColor(TEKS).font("Helvetica").fontSize(7);
    let xSel = KIRI;
    isi.forEach((nilai, i) => {
      const w = kolom[i];
      doc.text(String(nilai), xSel + 3, y + 3, { width: w - 6, align: i < 2 ? "left" : "right", lineBreak: false, ellipsis: true });
      xSel += w;
    });
    doc.moveTo(KIRI, y + tinggiBaris).lineTo(KIRI + lebar, y + tinggiBaris).strokeColor(GARIS).stroke();
    y += tinggiBaris;
  });

  return y + 12;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await getCurrentUser())) {
    return Response.json({ error: "Masuk dulu" }, { status: 401 });
  }

  const { id } = await params;
  const sesi = Number(id);
  if (!Number.isInteger(sesi) || sesi <= 0) {
    return Response.json({ error: "Sesi tidak valid" }, { status: 400 });
  }

  const detail = await detailHistori(sesi);
  if (!detail) return Response.json({ error: "Hasil tidak ditemukan" }, { status: 404 });

  const petaFoto = await petaFotoAlternatif();
  const laporan = bangunLaporan(detail, petaFoto);
  const doc = new PDFDocument({
    size: "A4",
    layout: "portrait",
    margin: 0,
    autoFirstPage: false,
    info: { Title: `Laporan MOORA sesi ${sesi}`, Author: "kulinerpedia" },
  });
  const halaman: Halaman = { nomor: 1 };
  doc.addPage();

  const potongan: Buffer[] = [];
  const selesai = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (c) => potongan.push(Buffer.from(c)));
    doc.on("end", () => resolve(Buffer.concat(potongan)));
    doc.on("error", reject);
  });

  const lebar = lebarKonten(doc);
  const logo = path.join(process.cwd(), "public", "logo.png");
  let xJudul = KIRI;
  if (existsSync(logo)) {
    try {
      doc.image(logo, KIRI, ATAS, { fit: [30, 30] });
      xJudul = KIRI + 36;
    } catch {
      xJudul = KIRI;
    }
  }

  doc.font("Helvetica-Bold").fontSize(12).fillColor(TEKS);
  doc.text(laporan.judul, xJudul, ATAS, {
    width: lebar - (xJudul - KIRI),
    lineBreak: false,
    ellipsis: true,
  });

  let y = ATAS + 38;
  doc.font("Helvetica").fontSize(8).fillColor(MUTED);
  for (const meta of laporan.metadata) {
    doc.text(meta, KIRI, y, { width: lebar, lineBreak: false, ellipsis: true });
    y += 11;
  }
  doc.fillColor(AKSEN).font("Helvetica-Bold").fontSize(8);
  doc.text(laporan.ringkasan.map((r) => `${r.label}: ${r.nilai}`).join(" | "), KIRI, y, {
    width: lebar,
    lineBreak: false,
    ellipsis: true,
  });
  y += 20;

  const tinggiRumus = 14 + laporan.rumus.length * 10;
  if (y + tinggiRumus > batasBawah(doc)) y = halamanBaru(doc, sesi, halaman);
  doc.rect(KIRI, y, lebar, tinggiRumus).fill(HEADER);
  doc.fillColor(TEKS).font("Helvetica-Bold").fontSize(8);
  doc.text("Enam tahapan perhitungan", KIRI + 6, y + 4, {
    width: lebar - 12,
    lineBreak: false,
    ellipsis: true,
  });
  doc.font("Helvetica").fontSize(7);
  laporan.rumus.forEach((rumus, i) => {
    doc.text(rumus, KIRI + 6, y + 15 + i * 10, {
      width: lebar - 12,
      lineBreak: false,
      ellipsis: true,
    });
  });
  y += tinggiRumus + 10;

  for (const tabel of laporan.tabel) {
    y = tulisTabel(doc, tabel, sesi, halaman, y);
  }

  // Galeri foto alternatif
  if (laporan.petaFoto && laporan.petaFoto.size > 0) {
    if (y + 40 > batasBawah(doc)) y = halamanBaru(doc, sesi, halaman);
    doc.font("Helvetica-Bold").fontSize(9).fillColor(TEKS);
    doc.text("Foto tempat kuliner", KIRI, y, { width: lebar, lineBreak: false });
    y += 16;

    const namaUrut = laporan.tabel.find(t => t.nomor === 9 && t.judul.startsWith("Peringkat"))?.baris.map(b => String(b[2])) ?? [];
    const ukuran = 72;
    const gap = 12;
    const perBaris = 2;
    const lebarFoto = (lebar - gap) / perBaris;

    for (let i = 0; i < namaUrut.length; i++) {
      const nama = namaUrut[i];
      const url = laporan.petaFoto.get(nama.toLowerCase());
      if (!url) continue;

      const kol = i % perBaris;
      const bar = Math.floor(i / perBaris);
      const xFoto = KIRI + kol * (lebarFoto + gap);
      const yFoto = y + bar * (ukuran + 20);

      if (yFoto + ukuran + 16 > batasBawah(doc)) {
        y = halamanBaru(doc, sesi, halaman);
        i--;
        continue;
      }

      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (res.ok) {
          const buf = Buffer.from(await res.arrayBuffer());
          doc.image(buf, xFoto, yFoto, { fit: [lebarFoto, ukuran], align: "center", valign: "center" });
        }
      } catch { /* skip on error */ }

      doc.fillColor(TEKS).font("Helvetica").fontSize(7);
      doc.text(nama, xFoto, yFoto + ukuran + 4, { width: lebarFoto, align: "center", lineBreak: false, ellipsis: true });
    }

    const jumlahBaris = Math.ceil([...laporan.petaFoto.keys()].length / perBaris);
    y += jumlahBaris * (ukuran + 20) + 8;
  }

  if (y + 64 > batasBawah(doc)) y = halamanBaru(doc, sesi, halaman);
  doc.font("Helvetica-Bold").fontSize(9).fillColor(TEKS);
  doc.text("Kesimpulan", KIRI, y, { width: lebar, lineBreak: false });
  y += 14;
  doc.font("Helvetica").fontSize(8).fillColor(TEKS);
  doc.text(laporan.kesimpulan, KIRI, y, { width: lebar, align: "left", lineGap: 3 });

  tulisFooter(doc, sesi, halaman);

  doc.end();
  const buffer = await selesai;
  const data = new Uint8Array(buffer.byteLength);
  data.set(buffer);

  return new Response(new Blob([data], { type: "application/pdf" }), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="laporan-moora-${sesi}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
