import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { daftarHistori, type RingkasanHistori } from "@/services/perhitungan";
import { angka, tanggalWib } from "@/utils/format";

export const metadata = {
  title: "Riwayat hitungan",
};
export const instant = false;

export default function HistoriPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-3xl">
          Riwayat hitungan
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Tiap kali kamu hitung, hasilnya masuk ke sini. Datanya dibekukan, jadi tidak ikut
          berubah kalau tempat kuliner diedit.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-muted">Memuat histori…</p>}>
        <DaftarHistori />
      </Suspense>
    </div>
  );
}

async function DaftarHistori() {
  await connection();

  let daftar: RingkasanHistori[] | null = null;
  try {
    daftar = await daftarHistori();
  } catch (error) {
    console.error("Halaman histori:", error);
  }

  if (!daftar) {
    return (
      <div className="rounded-lg border border-border bg-raised p-4 text-sm text-negative">
        Histori tidak dapat dimuat dari database.
      </div>
    );
  }

  if (daftar.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-muted">Belum ada histori.</p>
        <Link
          href="/perhitungan"
          className="mt-3 inline-block rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Mulai perhitungan
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full min-w-[600px] text-sm">
        <thead className="bg-raised text-left text-xs text-muted">
          <tr>
            <th className="px-4 py-3">Sesi</th>
            <th className="px-4 py-3">Waktu</th>
            <th className="px-4 py-3 text-center">Alternatif</th>
            <th className="px-4 py-3">Peringkat 1</th>
            <th className="px-4 py-3 text-right">Yi</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {daftar.map((h) => (
            <tr key={h.id} className="hover:bg-raised">
              <td className="px-4 py-3 font-medium text-foreground">#{h.id}</td>
              <td className="px-4 py-3 text-muted">{tanggalWib(h.tanggal)}</td>
              <td className="px-4 py-3 text-center tabular-nums">{h.jumlahAlternatif}</td>
              <td className="px-4 py-3 font-medium text-foreground">{h.juara?.nama ?? "–"}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {h.juara ? angka(h.juara.yi) : "–"}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/histori/${h.id}`}
                  className="rounded-lg border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-raised"
                >
                  Detail
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}