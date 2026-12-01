import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { PlaceholderCard } from "@/components/ui/placeholder-card";
import {
  KRITERIA,
  LANGKAH_MOORA,
  TOTAL_BOBOT,
  VALIDASI_MOORA,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Perhitungan",
  description: "Tahapan perhitungan MOORA dan hasil ranking tempat kuliner.",
};

export default function PerhitunganPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Fitur inti"
        title="Perhitungan MOORA"
        description="Sistem akan menghitung seluruh alternatif aktif dan menampilkan setiap tahapan secara transparan, dari matriks keputusan hingga ranking akhir."
      />

      <section className="rounded-xl border border-border bg-surface p-6 sm:p-8">
        <h2 className="text-lg font-semibold tracking-tight">
          Bobot dan jenis kriteria
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {KRITERIA.map((kriteria) => (
            <div
              key={kriteria.kode}
              className="rounded-lg border border-border px-4 py-3 text-sm"
            >
              <span className="font-medium">{kriteria.kode}</span>
              <span className="mx-2 text-muted">·</span>
              <span className="font-mono text-xs">
                {kriteria.bobot}/{TOTAL_BOBOT}
              </span>
              <span className="mx-2 text-muted">·</span>
              <span className="text-xs text-muted">{kriteria.jenis}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">
          Tahapan perhitungan
        </h2>
        <ol className="space-y-3">
          {LANGKAH_MOORA.map((langkah) => (
            <li
              key={langkah.nomor}
              className="flex gap-4 rounded-xl border border-border bg-surface p-5"
            >
              <span className="font-mono text-sm text-accent">
                {String(langkah.nomor).padStart(2, "0")}
              </span>
              <div>
                <p className="text-sm font-medium">{langkah.judul}</p>
                <p className="mt-1 font-mono text-xs leading-6 text-muted">
                  {langkah.rumus}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="mb-1 text-lg font-semibold tracking-tight">
          Target validasi Excel
        </h2>
        <p className="mb-4 text-sm text-muted">
          Acuan hasil yang harus dihasilkan implementasi MOORA dengan data awal
          PRD. Jangan mengubah algoritma agar hasil terlihat sama.
        </p>
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="border-b border-border bg-[#faf9f7] text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Peringkat</th>
                  <th className="px-4 py-3 font-medium">Alternatif</th>
                  <th className="px-4 py-3 font-medium">Yi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {VALIDASI_MOORA.map((hasil) => (
                  <tr key={hasil.kode}>
                    <td className="px-4 py-3 font-mono text-xs text-muted">
                      {hasil.ranking}
                    </td>
                    <td className="px-4 py-3 font-medium">{hasil.nama}</td>
                    <td className="px-4 py-3 font-mono text-xs">
                      {hasil.yi.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <PlaceholderCard title="Dilanjutkan oleh tim">
          Tombol hitung, perhitungan server-side, matriks terbobot, dan
          penyimpanan histori belum diimplementasikan. Gunakan data pada
          halaman <Link href="/alternatif" className="text-accent underline">alternatif</Link>{" "}
          sebagai input, lalu simpan snapshot hasil ke tabel histori.
        </PlaceholderCard>
      </div>
    </div>
  );
}
