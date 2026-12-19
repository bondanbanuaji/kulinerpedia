import Link from "next/link";

import prisma from "@/lib/prisma";
import { daftarHistori } from "@/services/perhitungan";

const tanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const instant = false;

export default async function DashboardPage() {
  const [jumlahAlternatif, jumlahKriteria, jumlahSesi, histori] = await Promise.all([
    prisma.alternatif.count(),
    prisma.kriteria.count(),
    prisma.perhitungan.count(),
    daftarHistori(5),
  ]);
  const terakhir = histori[0];

  return (
    <div className="space-y-10">
      <header>
        <p className="font-mono text-xs text-muted">Sekilas</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Lihat data kuliner, jalankan hitungan, dan cek hasilnya di sini.
        </p>
      </header>

      <section aria-label="Data kuliner" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs text-muted">Tempat kuliner</p>
          <p className="mt-3 font-mono text-3xl tabular-nums">{jumlahAlternatif}</p>
          <p className="mt-1 text-xs text-muted">terdaftar</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs text-muted">Kriteria</p>
          <p className="mt-3 font-mono text-3xl tabular-nums">{jumlahKriteria}</p>
          <p className="mt-1 text-xs text-muted">sudah ditetapkan</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs text-muted">Perhitungan</p>
          <p className="mt-3 font-mono text-3xl tabular-nums">{jumlahSesi}</p>
          <p className="mt-1 text-xs text-muted">terakhir tercatat</p>
        </div>
        <div className="rounded-xl border border-border bg-accent p-5 text-accent-contrast">
          <p className="text-xs opacity-80">Juara saat ini</p>
          <p className="mt-3 truncate text-xl font-medium">{terakhir?.juara?.nama ?? "—"}</p>
          <p className="mt-1 font-mono text-xs tabular-nums opacity-80">
            {terakhir?.juara ? `Yi ${terakhir.juara.yi.toFixed(4)}` : "Belum ada hasil"}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-border bg-surface">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <h2 className="text-base font-medium">Hitungan terbaru</h2>
            <Link href="/histori" className="text-sm text-accent hover:underline">
              Lihat semua
            </Link>
          </div>
          {histori.length === 0 ? (
            <p className="px-5 py-10 text-sm text-muted">
              Belum ada perhitungan. Mulai dari halaman Perhitungan.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {histori.map((h) => (
                <li key={h.id}>
                  <Link
                    href={`/histori/${h.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-3 text-sm transition-colors hover:bg-raised"
                  >
                    <span className="truncate">{h.juara?.nama ?? "Tanpa juara"}</span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                      {tanggal.format(new Date(h.tanggal))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-base font-medium">Mulai</h2>
          <Link
            href="/perhitungan"
            className="block rounded-xl bg-foreground px-5 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Hitung sekarang
          </Link>
          <Link
            href="/alternatif"
            className="block rounded-xl border border-border px-5 py-4 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Atur tempat kuliner
          </Link>
        </div>
      </section>
    </div>
  );
}
