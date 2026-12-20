import ExcelJS from "exceljs";

import { getCurrentUser } from "@/lib/auth";
import { bangunLaporan, type TabelLaporan } from "@/lib/laporan";
import { detailHistori } from "@/services/perhitungan";

const TEKS = "FF1F1B16";
const HEADER = "FFEFE9DF";
const GARIS = "FFE7E3DC";

function tulisTabel(
  ws: ExcelJS.Worksheet,
  tabel: TabelLaporan,
  awal: number,
): number {
  let baris = awal;

  ws.mergeCells(baris, 1, baris, tabel.header.length);
  const judul = ws.getCell(baris, 1);
  judul.value = `${tabel.nomor}. ${tabel.judul}`;
  judul.font = { bold: true, size: 12, color: { argb: TEKS } };
  baris++;

  if (tabel.catatan) {
    ws.mergeCells(baris, 1, baris, tabel.header.length);
    const catatan = ws.getCell(baris, 1);
    catatan.value = tabel.catatan;
    catatan.font = { size: 9, color: { argb: "FF7B7266" } };
    baris++;
  }

  const header = ws.getRow(baris);
  header.height = 20;
  tabel.header.forEach((nilai, i) => {
    const sel = header.getCell(i + 1);
    sel.value = nilai;
    sel.font = { bold: true, size: 10, color: { argb: TEKS } };
    sel.fill = { type: "pattern", pattern: "solid", fgColor: { argb: HEADER } };
    sel.alignment = { vertical: "middle", horizontal: i < 2 ? "left" : "right" };
    sel.border = { bottom: { style: "thin", color: { argb: GARIS } } };
  });
  baris++;

  for (const isi of tabel.baris) {
    const barisData = ws.getRow(baris);
    isi.forEach((nilai, i) => {
      const sel = barisData.getCell(i + 1);
      sel.value = typeof nilai === "number" ? nilai : String(nilai);
      if (typeof nilai === "number") sel.numFmt = tabel.desimal === 0 ? "0" : "0.0000";
      sel.font = { size: 10, color: { argb: TEKS } };
      sel.alignment = { vertical: "middle", horizontal: i < 2 ? "left" : "right" };
      sel.border = { bottom: { style: "hair", color: { argb: GARIS } } };
    });
    baris++;
  }

  return baris + 1;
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
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "kulinerpedia";
  const ws = workbook.addWorksheet("Laporan MOORA");
  ws.columns = Array.from({ length: 10 }, (_, i) => ({
    width: i === 0 ? 10 : i === 1 ? 26 : i === 2 ? 18 : 14,
  }));

  ws.mergeCells(1, 1, 1, 10);
  const judul = ws.getCell(1, 1);
  judul.value = laporan.judul;
  judul.font = { bold: true, size: 16, color: { argb: TEKS } };
  ws.getRow(1).height = 28;

  let baris = 2;
  for (const meta of laporan.metadata) {
    ws.mergeCells(baris, 1, baris, 10);
    const sel = ws.getCell(baris, 1);
    sel.value = meta;
    sel.font = { size: 10, color: { argb: "FF7B7266" } };
    baris++;
  }

  ws.mergeCells(baris, 1, baris, 10);
  const ringkasan = ws.getCell(baris, 1);
  ringkasan.value = laporan.ringkasan.map((r) => `${r.label}: ${r.nilai}`).join("  |  ");
  ringkasan.font = { bold: true, size: 10, color: { argb: "FFA6442A" } };
  baris += 2;

  ws.mergeCells(baris, 1, baris, 10);
  const judulRumus = ws.getCell(baris, 1);
  judulRumus.value = "Rumus perhitungan";
  judulRumus.font = { bold: true, size: 12, color: { argb: TEKS } };
  baris++;
  for (const rumus of laporan.rumus) {
    ws.mergeCells(baris, 1, baris, 10);
    const sel = ws.getCell(baris, 1);
    sel.value = rumus;
    sel.font = { size: 10, color: { argb: "FF5E554A" } };
    baris++;
  }
  baris++;

  for (const tabel of laporan.tabel) {
    baris = tulisTabel(ws, tabel, baris);
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new Response(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="laporan-moora-${sesi}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
