import Link from "next/link";

import {
  ALTERNATIF,
  KRITERIA,
  LANGKAH_MOORA,
  VALIDASI_MOORA,
} from "@/lib/constants";

const yiTertinggi = Math.max(...VALIDASI_MOORA.map((v) => v.yi));

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
      <section className="grid gap-12 py-16 sm:py-24 lg:min-h-[calc(100dvh-65px)] lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:py-12">
        <div>
          <p className="font-mono text-xs text-muted">Purwakarta · Metode MOORA</p>
          <h1 className="mt-6 max-w-2xl text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Mana tempat kuliner terbaik di Purwakarta?
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            kulinerpedia mengurutkan tempat kuliner di Purwakarta dari lima kriteria. Angkanya
            kelihatan, jadi kamu bisa cek sendiri kenapa satu tempat lebih tinggi.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/login?next=/perhitungan"
              className="inline-flex h-11 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Hitung sekarang
            </Link>
            <Link
              href="/login?next=/kriteria"
              className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Lihat kriteria
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-sm font-medium">Peringkat kuliner</h2>
            <span className="font-mono text-xs text-muted">Yi</span>
          </div>
          <ol className="mt-5 space-y-4">
            {VALIDASI_MOORA.map((baris) => (
              <li key={baris.kode} className="grid grid-cols-[24px_1fr_auto] items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-muted">
                  {String(baris.ranking).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm">{baris.nama}</p>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-raised">
                    <div
                      className={`h-1.5 rounded-full ${baris.ranking === 1 ? "bg-accent" : "bg-foreground/25"}`}
                      style={{ width: `${Math.max(4, (baris.yi / yiTertinggi) * 100)}%` }}
                    />
                  </div>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted">
                  {baris.yi.toFixed(4)}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-border pt-4 text-xs leading-5 text-muted">
            Yi makin besar, peringkat makin tinggi.
          </p>
        </div>
      </section>

      <section aria-label="Ringkasan" className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
        {[
          { angka: ALTERNATIF.length, label: "tempat kuliner" },
          { angka: KRITERIA.length, label: "kriteria penilaian" },
          { angka: "MOORA", label: "metode perhitungan" },
        ].map((item) => (
          <div key={item.label} className="bg-surface px-6 py-6">
            <p className="font-mono text-2xl tabular-nums">{item.angka}</p>
            <p className="mt-2 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-medium tracking-tight sm:text-3xl">Tempat yang dinilai</h2>
            <p className="mt-2 text-sm text-muted">
              Lima tempat kuliner, masing-masing dapat nilai 1 sampai 5 untuk tiap kriteria.
            </p>
          </div>
          <Link href="/login?next=/alternatif" className="text-sm text-accent hover:underline">
            Atur data
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border text-xs text-muted">
                <tr>
                  <th className="px-5 py-3 font-normal">Kode</th>
                  <th className="px-5 py-3 font-normal">Nama</th>
                  {["C1", "C2", "C3", "C4", "C5"].map((k) => (
                    <th key={k} className="px-5 py-3 text-right font-normal">
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ALTERNATIF.map((a) => (
                  <tr key={a.kode} className="transition-colors hover:bg-raised">
                    <td className="px-5 py-3 font-mono text-xs text-muted">{a.kode}</td>
                    <td className="px-5 py-3">{a.nama}</td>
                    {[a.c1, a.c2, a.c3, a.c4, a.c5].map((nilai, i) => (
                      <td key={i} className="px-5 py-3 text-right font-mono tabular-nums">
                        {nilai}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <h2 className="text-3xl font-medium tracking-tight sm:text-3xl">Enam langkah hitungnya</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          MOORA mengurangi total cost dari total benefit. Yang Yi-nya paling besar duduk di
          peringkat pertama.
        </p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {LANGKAH_MOORA.map((langkah) => (
            <li key={langkah.nomor} className="bg-surface p-5">
              <span className="font-mono text-xs tabular-nums text-accent">
                {String(langkah.nomor).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm font-medium">{langkah.judul}</p>
              <p className="mt-2 font-mono text-xs leading-5 text-muted">{langkah.rumus}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
