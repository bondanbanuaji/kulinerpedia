import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { daftarHistori, type RingkasanHistori } from "@/services/perhitungan";
import { angka, tanggalWib } from "@/utils/format";

export const metadata = {
  title: "Histori Perhitungan",
};

export default function HistoriPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Histori Perhitungan
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Setiap kali tombol Hitung ditekan, hasilnya tersimpan di sini lengkap dengan nilai
          alternatif pada saat itu. Histori tidak berubah meskipun data alternatif diedit atau
          dihapus.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-zinc-500">Memuat histori…</p>}>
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
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        Histori tidak dapat dimuat dari database.
      </div>
    );
  }

  if (daftar.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
        <p className="text-zinc-600">Belum ada perhitungan yang tersimpan.</p>
        <Link
          href="/perhitungan"
          className="mt-3 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Mulai perhitungan
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
      <table className="w-full min-w-[600px] text-sm">
        <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="px-4 py-3">Sesi</th>
            <th className="px-4 py-3">Waktu</th>
            <th className="px-4 py-3 text-center">Alternatif</th>
            <th className="px-4 py-3">Peringkat 1</th>
            <th className="px-4 py-3 text-right">Yi</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {daftar.map((h) => (
            <tr key={h.id} className="hover:bg-zinc-50">
              <td className="px-4 py-3 font-semibold text-zinc-900">#{h.id}</td>
              <td className="px-4 py-3 text-zinc-600">{tanggalWib(h.tanggal)}</td>
              <td className="px-4 py-3 text-center tabular-nums">{h.jumlahAlternatif}</td>
              <td className="px-4 py-3 font-medium text-zinc-900">{h.juara?.nama ?? "–"}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {h.juara ? angka(h.juara.yi) : "–"}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/histori/${h.id}`}
                  className="rounded-md border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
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