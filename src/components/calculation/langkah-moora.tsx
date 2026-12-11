import type { ReactNode } from "react";

import type { HasilMoora } from "@/lib/moora";
import { angka } from "@/utils/format";

/* Tabel-tabel langkah MOORA. Murni tampilan (server component), tanpa state. */

function Kartu({
  no,
  judul,
  keterangan,
  children,
}: {
  no: number;
  judul: string;
  keterangan?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
      <h3 className="flex items-baseline gap-2 font-semibold text-zinc-900">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
          {no}
        </span>
        {judul}
      </h3>
      {keterangan && <p className="mt-1 text-sm text-zinc-600">{keterangan}</p>}
      <div className="mt-3 overflow-x-auto">{children}</div>
    </section>
  );
}

const th = "px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-zinc-500";
const td = "px-3 py-2 text-center tabular-nums";
const tdNama = "px-3 py-2 text-left font-medium text-zinc-800 whitespace-nowrap";

function KepalaKriteria({ hasil }: { hasil: HasilMoora }) {
  return (
    <thead className="bg-zinc-50">
      <tr>
        <th className={`${th} text-left`}>Alternatif</th>
        {hasil.kriteria.map((k) => (
          <th key={k.kode} className={th}>
            {k.kode}
            <span className="block text-[10px] font-normal normal-case">
              {k.jenis === "COST" ? "cost" : "benefit"}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

function TabelMatriks({
  hasil,
  ambil,
  desimal,
}: {
  hasil: HasilMoora;
  ambil: (b: HasilMoora["baris"][number]) => number[];
  desimal: number;
}) {
  return (
    <table className="w-full min-w-[560px] text-sm">
      <KepalaKriteria hasil={hasil} />
      <tbody className="divide-y divide-zinc-100">
        {hasil.baris.map((b) => (
          <tr key={b.indeks}>
            <td className={tdNama}>
              <span className="mr-1 text-zinc-400">A{b.indeks + 1}</span> {b.nama}
            </td>
            {ambil(b).map((v, j) => (
              <td key={j} className={td}>
                {desimal === 0 ? v : angka(v, desimal)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MatriksKeputusan({ hasil }: { hasil: HasilMoora }) {
  return <TabelMatriks hasil={hasil} ambil={(b) => b.nilai} desimal={0} />;
}

export function BobotKriteria({ hasil }: { hasil: HasilMoora }) {
  return (
    <table className="w-full min-w-[480px] text-sm">
      <thead className="bg-zinc-50">
        <tr>
          <th className={`${th} text-left`}>Kriteria</th>
          <th className={th}>Jenis</th>
          <th className={th}>Bobot (W)</th>
          <th className={th}>w = W / ΣW</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-100">
        {hasil.kriteria.map((k, j) => (
          <tr key={k.kode}>
            <td className={tdNama}>
              <span className="mr-1 text-zinc-400">{k.kode}</span> {k.nama}
            </td>
            <td className={td}>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  k.jenis === "COST" ? "bg-orange-100 text-orange-800" : "bg-sky-100 text-sky-800"
                }`}
              >
                {k.jenis === "COST" ? "Cost" : "Benefit"}
              </span>
            </td>
            <td className={td}>{k.bobot}</td>
            <td className={td}>
              {k.bobot}/{hasil.totalBobot} = {angka(hasil.bobotNormal[j])}
            </td>
          </tr>
        ))}
        <tr className="bg-zinc-50 font-semibold">
          <td className={tdNama}>Total</td>
          <td className={td} />
          <td className={td}>{hasil.totalBobot}</td>
          <td className={td}>{angka(hasil.bobotNormal.reduce((s, w) => s + w, 0))}</td>
        </tr>
      </tbody>
    </table>
  );
}

export function TabelRanking({
  baris,
}: {
  baris: { nama: string; yi: number; ranking: number }[];
}) {
  return (
    <table className="w-full min-w-[420px] text-sm">
      <thead className="bg-zinc-50">
        <tr>
          <th className={th}>Peringkat</th>
          <th className={`${th} text-left`}>Tempat Kuliner</th>
          <th className={th}>Nilai Yi</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-100">
        {baris.map((b) => {
          const juara = b.ranking === 1;
          return (
            <tr key={`${b.ranking}-${b.nama}`} className={juara ? "bg-amber-50" : undefined}>
              <td className={`${td} font-bold ${juara ? "text-amber-700" : "text-zinc-700"}`}>
                {juara ? "🏆 1" : b.ranking}
              </td>
              <td className={`${tdNama} ${juara ? "text-amber-900" : ""}`}>
                {b.nama}
                {juara && (
                  <span className="ml-2 rounded-full bg-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                    Rekomendasi terbaik
                  </span>
                )}
              </td>
              <td className={`${td} font-semibold`}>{angka(b.yi)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Lima langkah MOORA lengkap, sesuai urutan di PRD (F3). */
export function LangkahMoora({ hasil }: { hasil: HasilMoora }) {
  const adaCost = hasil.kriteria.some((k) => k.jenis === "COST");
  return (
    <div className="space-y-4">
      <Kartu no={1} judul="Matriks keputusan (X)" keterangan="Nilai asli tiap alternatif pada skala 1–5.">
        <TabelMatriks hasil={hasil} ambil={(b) => b.nilai} desimal={0} />
      </Kartu>

      <Kartu
        no={2}
        judul="Normalisasi vektor (x*)"
        keterangan={
          <>
            x*<sub>ij</sub> = x<sub>ij</sub> / √(Σ x<sub>ij</sub>²)
          </>
        }
      >
        <table className="mb-3 w-full min-w-[560px] text-sm">
          <tbody>
            <tr className="bg-zinc-50">
              <td className={`${tdNama} text-zinc-500`}>Pembagi √(Σx²)</td>
              {hasil.pembagi.map((p, j) => (
                <td key={j} className={`${td} font-medium`}>
                  {hasil.kriteria[j].kode}: {angka(p)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
        <TabelMatriks hasil={hasil} ambil={(b) => b.normalisasi} desimal={4} />
      </Kartu>

      <Kartu
        no={3}
        judul="Normalisasi bobot (w)"
        keterangan={
          <>
            w<sub>j</sub> = W<sub>j</sub> / ΣW, total bobot = {hasil.totalBobot}
          </>
        }
      >
        <BobotKriteria hasil={hasil} />
      </Kartu>

      <Kartu
        no={4}
        judul="Matriks terbobot"
        keterangan={
          <>
            x*<sub>ij</sub> × w<sub>j</sub>
          </>
        }
      >
        <TabelMatriks hasil={hasil} ambil={(b) => b.terbobot} desimal={4} />
      </Kartu>

      <Kartu
        no={5}
        judul="Nilai optimasi Yi dan peringkat"
        keterangan={adaCost ? "Yi = Σ benefit terbobot − Σ cost terbobot" : "Yi = Σ benefit terbobot"}
      >
        <table className="w-full min-w-[480px] text-sm">
          <thead className="bg-zinc-50">
            <tr>
              <th className={`${th} text-left`}>Alternatif</th>
              <th className={th}>Σ Benefit</th>
              <th className={th}>Σ Cost</th>
              <th className={th}>Yi</th>
              <th className={th}>Peringkat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {hasil.baris.map((b) => (
              <tr key={b.indeks} className={b.ranking === 1 ? "bg-amber-50" : undefined}>
                <td className={tdNama}>
                  <span className="mr-1 text-zinc-400">A{b.indeks + 1}</span> {b.nama}
                </td>
                <td className={td}>{angka(b.totalBenefit)}</td>
                <td className={td}>{angka(b.totalCost)}</td>
                <td className={`${td} font-semibold`}>{angka(b.yi)}</td>
                <td className={`${td} font-bold`}>{b.ranking}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Kartu>
    </div>
  );
}