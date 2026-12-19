import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { HasilSesi } from "@/components/calculation/hasil-sesi";
import { BobotKriteria, MatriksKeputusan } from "@/components/calculation/langkah-moora";
import { TombolHitung } from "@/components/calculation/tombol-hitung";
import { hitungMoora, nilaiSesuaiKriteria } from "@/lib/moora";
import { daftarAlternatif } from "@/services/alternatif";
import { ambilKriteria } from "@/services/kriteria";
import { detailHistori, type DetailHistori } from "@/services/perhitungan";

export const metadata = {
  title: "Perhitungan MOORA",
};
export const instant = false;

type Props = { searchParams: Promise<{ hasil?: string | string[] }> };

export default function PerhitunganPage({ searchParams }: Props) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Perhitungan MOORA
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Tekan Hitung untuk mengurutkan semua tempat kuliner. Hasilnya langsung masuk histori.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-muted">Memuat data perhitungan…</p>}>
        <IsiPerhitungan searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function IsiPerhitungan({ searchParams }: Props) {
  await connection();
  const { hasil } = await searchParams;
  const idTeks = Array.isArray(hasil) ? hasil[0] : hasil;
  const id = idTeks ? Number(idTeks) : NaN;

  if (Number.isInteger(id) && id > 0) {
    return <HasilPerhitungan id={id} />;
  }
  return <SebelumHitung />;
}

async function HasilPerhitungan({ id }: { id: number }) {
  let detail: DetailHistori | null = null;
  let gagal = false;
  try {
    detail = await detailHistori(id);
  } catch (error) {
    console.error("Halaman perhitungan:", error);
    gagal = true;
  }

  if (!detail) {
    return (
      <div className="space-y-4">
        <PesanGagal
          teks={
            gagal
              ? "Hasil tidak dapat dimuat dari database."
              : `Hasil perhitungan #${id} tidak ditemukan.`
          }
        />
        <TombolHitung label="Hitung sekarang" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-raised px-4 py-3">
        <p className="text-sm text-foreground">
          Selesai. Lihat hasilnya di{" "}
          <Link href="/histori" className="text-accent underline underline-offset-2">
            histori
          </Link>
          .
        </p>
        <TombolHitung label="Hitung ulang" />
      </div>
      <HasilSesi detail={detail} />
    </div>
  );
}

async function SebelumHitung() {
  let data: Awaited<ReturnType<typeof muatPratinjau>> | null = null;
  try {
    data = await muatPratinjau();
  } catch (error) {
    console.error("Halaman perhitungan:", error);
  }

  if (!data) {
    return (
      <PesanGagal teks="Data belum bisa dimuat. Cek koneksi database dulu." />
    );
  }

  if (!data.pratinjau) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-center">
        <p className="text-muted">Belum ada tempat kuliner untuk dihitung.</p>
        <Link
          href="/alternatif"
          className="mt-3 inline-block rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Tambah tempat kuliner
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-lg font-medium text-foreground">Bobot tiap kriteria</h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <BobotKriteria hasil={data.pratinjau} />
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg font-medium text-foreground">
            Nilai awal ({data.jumlah} tempat)
          </h2>
          <Link href="/alternatif" className="text-sm text-accent hover:underline">
            Ubah data →
          </Link>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <MatriksKeputusan hasil={data.pratinjau} />
        </div>
      </section>

      <div className="rounded-xl border border-border bg-raised p-5">
        <p className="mb-3 text-sm text-muted">
          Tekan Hitung. Kami hitung normalisasi, bobot, nilai Yi, lalu urutkan hasilnya.
        </p>
        <TombolHitung />
      </div>
    </div>
  );
}

async function muatPratinjau() {
  const [kriteria, alternatif] = await Promise.all([ambilKriteria(), daftarAlternatif()]);
  const pratinjau =
    alternatif.length > 0
      ? hitungMoora(
          kriteria,
          alternatif.map((a) => ({ nama: a.nama, nilai: nilaiSesuaiKriteria(a, kriteria) })),
        )
      : null;
  return { pratinjau, jumlah: alternatif.length };
}

function PesanGagal({ teks }: { teks: string }) {
  return (
    <div className="rounded-lg border border-border bg-raised p-4 text-sm text-negative">
      {teks}
    </div>
  );
}