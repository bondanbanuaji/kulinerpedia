import { existsSync } from "node:fs";
import path from "node:path";

import PDFDocument from "pdfkit";

import { getCurrentUser } from "@/lib/auth";
import { bangunLaporan, type TabelLaporan } from "@/lib/laporan";
import { detailHistori } from "@/services/perhitungan";

const MARGIN = 36;
const TEKS = "#1F1B16";
const MUTED = "#7B7266";
const HEADER = "#EFE9DF";
const GARIS = "#E7E3DC";
const AKSEN = "#A6442A";

function lebarKolom(jumlah: number, lebar: number): number[] {
  if (jumlah <= 2) return [lebar];
  const tetap = 48 + 130;
  const sisa = (lebar - tetap) / (jumlah - 2);
  return [48, 130, ...Array.from({ length: jumlah - 2 }, () => sisa)];
}

function tulisTabel(doc: PDFKit.PDFDocument, tabel: TabelLaporan, yAwal: number): number {
  const lebar = doc.page.width - MARGIN * 2;
  const lebarKolomTabel = lebarKolom(tabel.header.length, lebar);
  const tinggiHeader = 16;
  const tinggiBaris = 14;
  let y = yAwal;

  if (y + tinggiHeader + tabel.baris.length * tinggiBaris > doc.page.height - 56) {
    doc.addPage();
    y = MARGIN + 8;
  }

  doc.font("Helvetica-Bold").fontSize(9).fillColor(TEKS);
  doc.text(`${tabel.nomor}. ${tabel.judul}`, MARGIN, y, { width: lebar, lineBreak: false, ellipsis: true });
  y += 15;
  if (tabel.catatan) {
    doc.font("Helvetica").fontSize(7).fillColor(MUTED);
    doc.text(tabel.catatan, MARGIN, y, { width: lebar, lineBreak: false, ellipsis: true });
    y += 10;
  }

  doc.rect(MARGIN, y, lebar, tinggiHeader).fill(HEADER);
  doc.fillColor(TEKS).font("Helvetica-Bold").fontSize(7.5);
  let x = MARGIN;
  tabel.header.forEach((judul, i) => {
    const w = lebarKolomTabel[i];
    doc.text(judul, x + 4, y + 4, {
      width: w - 8,
      align: i < 2 ? "left" : "right",
      lineBreak: false,
      ellipsis: true,
    });
    x += w;
  });
  y += tinggiHeader;

  tabel.baris.forEach((isi, indeks) => {
    if (y + tinggiBaris > doc.page.height - 48) {
      doc.addPage();
      y = MARGIN + 8;
    }
    if (tabel.nomor === 6 && indeks === 0) {
      doc.rect(MARGIN, y, lebar, tinggiBaris).fill("#F6E7E0");
    }
    doc.fillColor(TEKS).font("Helvetica").fontSize(7.5);
    let xSel = MARGIN;
    isi.forEach((nilai, i) => {
      const w = lebarKolomTabel[i];
      doc.text(String(nilai), xSel + 4, y + 3, {
        width: w - 8,
        align: i < 2 ? "left" : "right",
        lineBreak: false,
        ellipsis: true,
      });
      xSel += w;
    });
    doc.moveTo(MARGIN, y + tinggiBaris).lineTo(MARGIN + lebar, y + tinggiBaris).strokeColor(GARIS).stroke();
    y += tinggiBaris;
  });

  return y + 14;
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

  const laporan = bangunLaporan(detail);
  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: MARGIN,
    info: { Title: `Laporan MOORA sesi ${sesi}`, Author: "kulinerpedia" },
  });

  const potongan: Buffer[] = [];
  const selesai = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (c) => potongan.push(Buffer.from(c)));
    doc.on("end", () => resolve(Buffer.concat(potongan)));
    doc.on("error", reject);
  });

  const lebar = doc.page.width - MARGIN * 2;
  const logo = path.join(process.cwd(), "public", "logo.png");
  let xJudul = MARGIN;
  if (existsSync(logo)) {
    try {
      doc.image(logo, MARGIN, MARGIN, { fit: [36, 36] });
      xJudul = MARGIN + 44;
    } catch {
      xJudul = MARGIN;
    }
  }

  doc.font("Helvetica-Bold").fontSize(13).fillColor(TEKS);
  doc.text(laporan.judul, xJudul, MARGIN, {
    width: lebar - (xJudul - MARGIN),
    lineBreak: false,
    ellipsis: true,
  });

  let y = MARGIN + 40;
  doc.font("Helvetica").fontSize(8).fillColor(MUTED);
  for (const meta of laporan.metadata) {
    doc.text(meta, MARGIN, y, { width: lebar, lineBreak: false, ellipsis: true });
    y += 11;
  }
  doc.fillColor(AKSEN).font("Helvetica-Bold").fontSize(8);
  doc.text(laporan.ringkasan.map((r) => `${r.label}: ${r.nilai}`).join("   |   "), MARGIN, y, {
    width: lebar,
    lineBreak: false,
    ellipsis: true,
  });
  y += 22;

  const tinggiRumus = 16 + laporan.rumus.length * 11;
  doc.rect(MARGIN, y, lebar, tinggiRumus).fill(HEADER);
  doc.fillColor(TEKS).font("Helvetica-Bold").fontSize(8);
  doc.text("Enam tahapan perhitungan", MARGIN + 8, y + 5, {
    width: lebar - 16,
    lineBreak: false,
    ellipsis: true,
  });
  doc.font("Helvetica").fontSize(7.5);
  laporan.rumus.forEach((rumus, i) => {
    doc.text(rumus, MARGIN + 8, y + 17 + i * 11, {
      width: lebar - 16,
      lineBreak: false,
      ellipsis: true,
    });
  });
  y += tinggiRumus + 14;

  for (const tabel of laporan.tabel) {
    y = tulisTabel(doc, tabel, y);
  }

  const rentang = doc.bufferedPageRange();
  for (let i = 0; i < rentang.count; i++) {
    doc.switchToPage(rentang.start + i);
    doc.font("Helvetica").fontSize(8).fillColor(MUTED);
    doc.text(
      `kulinerpedia - Laporan MOORA sesi #${sesi} - Halaman ${i + 1} dari ${rentang.count}`,
      MARGIN,
      doc.page.height - 26,
      { width: lebar, align: "center", lineBreak: false },
    );
  }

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
