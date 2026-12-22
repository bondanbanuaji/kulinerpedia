import Link from "next/link";

import { EksporLaporan } from "@/components/calculation/ekspor-laporan";
import { LangkahMoora, TabelRanking } from "@/components/calculation/langkah-moora";
import { bangunLaporan } from "@/lib/laporan";
import { VALIDASI_MOORA } from "@/lib/constants";
import { cocokDenganExcel } from "@/lib/validasi-excel";
import type { DetailHistori } from "@/services/perhitungan";
import { angka, tanggalWib } from "@/utils/format";

/** Tampilan hasil satu sesi perhitungan. Dipakai di /perhitungan?hasil=ID dan /histori/[id]. */
export function HasilSesi({ detail }: { detail: DetailHistori }) {
  const juara = detail.tersimpan.find((t) => t.ranking === 1);
  const validasi = cocokDenganExcel(detail.tersimpan);
  const { kesimpulan } = bangunLaporan(detail);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <span>
          Sesi <strong className="text-foreground">#{detail.id}</strong>
        </span>
        <span>{tanggalWib(detail.tanggal)}</span>
        <span>{detail.jumlahAlternatif} tempat kuliner</span>
        <Link
          href={`/histori/${detail.id}`}
          className="text-accent underline-offset-2 hover:underline"
        >
          Buka histori
        </Link>
      </div>

      {juara && (
        <div className="rounded-xl border border-border bg-raised p-5">
          <p className="text-xs font-medium text-accent">
            Yang paling atas
          </p>
          <p className="mt-1 text-2xl font-medium text-foreground">{juara.nama}</p>
          <p className="mt-1 text-sm text-muted">Nilai Yi {angka(juara.yi)}</p>
        </div>
      )}

      {validasi !== null && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            validasi
              ? "border-border bg-raised text-foreground"
              : "border-border bg-raised text-negative"
          }`}
        >
          {validasi
            ? "Angkanya cocok dengan Tabel 7 jurnal."
            : "Angkanya beda dari Tabel 7. Cek lagi datanya."}
        </div>
      )}

      <section>
        <h2 className="mb-3 text-base font-medium">Validasi hasil</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="border-b border-border text-xs text-muted">
              <tr>
                <th className="px-4 py-3 font-normal">Peringkat</th>
                <th className="px-4 py-3 font-normal">Alternatif</th>
                <th className="px-4 py-3 text-right font-normal">Yi jurnal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {VALIDASI_MOORA.map((baris) => (
                <tr key={baris.kode}>
                  <td className="px-4 py-3 font-mono tabular-nums">{baris.ranking}</td>
                  <td className="px-4 py-3">{baris.nama}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums">
                    {angka(baris.yi)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EksporLaporan id={detail.id} />

      <section>
        <h2 className="mb-3 text-lg font-medium text-foreground">Urutan hasil</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <TabelRanking baris={detail.tersimpan} />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium text-foreground">Langkah hitungnya</h2>
        <LangkahMoora hasil={detail.langkah} />
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-base font-medium text-foreground">Kesimpulan</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{kesimpulan}</p>
      </section>
    </div>
  );
}