import Link from "next/link";

import { LangkahMoora, TabelRanking } from "@/components/calculation/langkah-moora";
import { cocokDenganExcel } from "@/lib/validasi-excel";
import type { DetailHistori } from "@/services/perhitungan";
import { angka, tanggalWib } from "@/utils/format";

/** Tampilan hasil satu sesi perhitungan. Dipakai di /perhitungan?hasil=ID dan /histori/[id]. */
export function HasilSesi({ detail }: { detail: DetailHistori }) {
  const juara = detail.tersimpan.find((t) => t.ranking === 1);
  const validasi = cocokDenganExcel(detail.tersimpan);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600">
        <span>
          Sesi <strong className="text-zinc-900">#{detail.id}</strong>
        </span>
        <span>{tanggalWib(detail.tanggal)}</span>
        <span>{detail.jumlahAlternatif} alternatif</span>
        <Link
          href={`/histori/${detail.id}`}
          className="text-emerald-700 underline-offset-2 hover:underline"
        >
          Tautan histori
        </Link>
      </div>

      {juara && (
        <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            Rekomendasi terbaik
          </p>
          <p className="mt-1 text-2xl font-bold text-zinc-900">🏆 {juara.nama}</p>
          <p className="mt-1 text-sm text-zinc-600">Nilai optimasi Yi = {angka(juara.yi)}</p>
        </div>
      )}

      {validasi !== null && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            validasi
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-orange-200 bg-orange-50 text-orange-800"
          }`}
        >
          {validasi
            ? "✓ Validasi: nilai Yi dan peringkat identik dengan perhitungan manual Excel kelompok."
            : "Nilai alternatif default sudah diubah, sehingga hasil berbeda dari target validasi Excel."}
        </div>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold text-zinc-900">Hasil peringkat</h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <TabelRanking baris={detail.tersimpan} />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-zinc-900">Langkah perhitungan MOORA</h2>
        <LangkahMoora hasil={detail.langkah} />
      </section>
    </div>
  );
}