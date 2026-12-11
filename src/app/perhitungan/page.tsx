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

type Props = { searchParams: Promise<{ hasil?: string | string[] }> };

export default function PerhitunganPage({ searchParams }: Props) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Perhitungan MOORA
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Sistem menghitung peringkat seluruh alternatif dengan metode MOORA di server. Setiap
          perhitungan otomatis tersimpan ke histori.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-zinc-500">Memuat data perhitungan…</p>}>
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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <p className="text-sm text-emerald-800">
          Perhitungan selesai dan sudah tersimpan di{" "}
          <Link href="/histori" className="font-semibold underline underline-offset-2">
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
      <PesanGagal teks="Data tidak dapat dimuat. Pastikan koneksi Supabase aktif dan seed sudah dijalankan." />
    );
  }

  if (!data.pratinjau) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
        <p className="text-zinc-600">Belum ada alternatif untuk dihitung.</p>
        <Link
          href="/alternatif"
          className="mt-3 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Tambah alternatif
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-lg font-semibold text-zinc-900">Bobot dan jenis kriteria</h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <BobotKriteria hasil={data.pratinjau} />
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg font-semibold text-zinc-900">
            Matriks keputusan ({data.jumlah} alternatif)
          </h2>
          <Link href="/alternatif" className="text-sm text-emerald-700 hover:underline">
            Ubah data alternatif →
          </Link>
        </div>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <MatriksKeputusan hasil={data.pratinjau} />
        </div>
      </section>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
        <p className="mb-3 text-sm text-zinc-600">
          Tekan <strong>Hitung</strong> untuk memproses semua alternatif di atas. Sistem akan
          menampilkan normalisasi vektor, normalisasi bobot, matriks terbobot, nilai Yi, dan
          peringkat akhir.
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
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      {teks}
    </div>
  );
}