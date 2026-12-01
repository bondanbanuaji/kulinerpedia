import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { KRITERIA, TOTAL_BOBOT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kriteria",
  description: "Kriteria, bobot, jenis, dan skala penilaian metode MOORA.",
};

export default function KriteriaPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Metode MOORA"
        title="Informasi Kriteria"
        description="Lima kriteria penilaian dengan bobot dan jenis yang bersifat fixed sesuai PRD. Total bobot adalah 18."
      />

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-border bg-[#faf9f7] text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Kode</th>
                <th className="px-4 py-3 font-medium">Kriteria</th>
                <th className="px-4 py-3 font-medium">Bobot</th>
                <th className="px-4 py-3 font-medium">Bobot normal</th>
                <th className="px-4 py-3 font-medium">Jenis</th>
                <th className="px-4 py-3 font-medium">Skala 1</th>
                <th className="px-4 py-3 font-medium">Skala 5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {KRITERIA.map((kriteria) => (
                <tr key={kriteria.kode}>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {kriteria.kode}
                  </td>
                  <td className="px-4 py-3 font-medium">{kriteria.nama}</td>
                  <td className="px-4 py-3">{kriteria.bobot}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {kriteria.bobot}/{TOTAL_BOBOT}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        kriteria.jenis === "COST"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {kriteria.jenis}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{kriteria.skalaSatu}</td>
                  <td className="px-4 py-3 text-muted">{kriteria.skalaLima}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-border bg-[#faf9f7] text-sm">
              <tr>
                <td className="px-4 py-3 font-medium" colSpan={2}>
                  Total bobot
                </td>
                <td className="px-4 py-3 font-semibold">{TOTAL_BOBOT}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted" colSpan={4}>
                  ΣWj = 18
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {KRITERIA.map((kriteria) => (
          <div
            key={kriteria.kode}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="text-sm font-semibold">
              {kriteria.kode} — {kriteria.nama}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              {kriteria.deskripsi}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
