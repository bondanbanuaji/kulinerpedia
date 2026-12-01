import Link from "next/link";
import { ALTERNATIF, KRITERIA, LANGKAH_MOORA } from "@/lib/constants";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-14 sm:pt-20">
      <section className="max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Sistem Pendukung Keputusan
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Temukan kuliner terbaik di Purwakarta.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
          kulinerpedia membantu wisatawan dan warga lokal membandingkan tempat
          kuliner secara objektif menggunakan metode MOORA. Setiap tahapan
          perhitungan ditampilkan transparan dan dapat ditelusuri.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/perhitungan"
            className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Mulai perhitungan
          </Link>
          <Link
            href="/alternatif"
            className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Lihat alternatif
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          { angka: ALTERNATIF.length, label: "alternatif kuliner" },
          { angka: KRITERIA.length, label: "kriteria penilaian" },
          { angka: 1, label: "metode MOORA" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <p className="text-3xl font-semibold tracking-tight text-accent">
              {item.angka}
            </p>
            <p className="mt-1 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Pratinjau tempat kuliner
            </h2>
            <p className="mt-1 text-sm text-muted">
              Data awal sesuai PRD, dapat dikelola pada halaman alternatif.
            </p>
          </div>
          <Link href="/alternatif" className="text-sm text-accent hover:underline">
            Kelola →
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-[#faf9f7] text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Kode</th>
                  <th className="px-4 py-3 font-medium">Nama</th>
                  <th className="px-4 py-3 font-medium">C1</th>
                  <th className="px-4 py-3 font-medium">C2</th>
                  <th className="px-4 py-3 font-medium">C3</th>
                  <th className="px-4 py-3 font-medium">C4</th>
                  <th className="px-4 py-3 font-medium">C5</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ALTERNATIF.map((alternatif) => (
                  <tr key={alternatif.kode}>
                    <td className="px-4 py-3 font-mono text-xs text-muted">
                      {alternatif.kode}
                    </td>
                    <td className="px-4 py-3 font-medium">{alternatif.nama}</td>
                    <td className="px-4 py-3">{alternatif.c1}</td>
                    <td className="px-4 py-3">{alternatif.c2}</td>
                    <td className="px-4 py-3">{alternatif.c3}</td>
                    <td className="px-4 py-3">{alternatif.c4}</td>
                    <td className="px-4 py-3">{alternatif.c5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-16 rounded-xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Tentang MOORA
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">
          Enam tahapan yang transparan
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
          MOORA menggabungkan kriteria cost dan benefit dalam satu perhitungan.
          Nilai Yi terbesar menjadi rekomendasi terbaik.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANGKAH_MOORA.map((langkah) => (
            <li
              key={langkah.nomor}
              className="rounded-lg border border-border p-4 text-sm"
            >
              <span className="font-mono text-xs text-accent">
                {String(langkah.nomor).padStart(2, "0")}
              </span>
              <p className="mt-1 font-medium">{langkah.judul}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
