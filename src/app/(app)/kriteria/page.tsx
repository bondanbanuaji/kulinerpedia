import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { KRITERIA, SKALA_PENILAIAN, TOTAL_BOBOT } from "@/lib/constants";

export const instant = false;

export const metadata: Metadata = {
  title: "Kriteria",
  description: "Lima kriteria, bobot, dan cara menilainya.",
};

export default function KriteriaPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Metode MOORA"
        title="Kriteria penilaian"
        description="Lima kriteria dengan bobot yang sudah ditetapkan. Total bobotnya 18."
      />

      <h2 className="mb-3 text-base font-medium">Tabel 2 — Kriteria dan Bobot</h2>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-border bg-raised text-xs text-muted">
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
                          : "bg-raised text-accent"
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
            <tfoot className="border-t border-border bg-raised text-sm">
              <tr>
                <td className="px-4 py-3 font-medium" colSpan={2}>
                  Total bobot
                </td>
                <td className="px-4 py-3 font-medium">{TOTAL_BOBOT}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted" colSpan={4}>
                  ΣWj = 18
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-base font-medium">Tabel 3 — Skala Penilaian</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-border bg-raised text-xs text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Kode</th>
                <th className="px-4 py-3 font-medium">Kriteria</th>
                <th className="px-4 py-3 font-medium">Jenis</th>
                {[1, 2, 3, 4, 5].map((n) => (
                  <th key={n} className="px-4 py-3 text-center font-medium">Skala {n}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SKALA_PENILAIAN.map((skala) => (
                <tr key={skala.kode}>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{skala.kode}</td>
                  <td className="px-4 py-3 font-medium">{skala.nama}</td>
                  <td className="px-4 py-3 text-muted">
                    {skala.jenis === "COST" ? "cost" : "benefit"}
                  </td>
                  {skala.level.map((level) => (
                    <td key={level.nilai} className="px-4 py-3 text-center text-xs">
                      {level.label}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {KRITERIA.map((kriteria) => (
          <div
            key={kriteria.kode}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="text-sm font-medium">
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
