import { connection } from "next/server";
import { Suspense } from "react";

import { AlternatifManager } from "@/components/alternatives/alternatif-manager";
import { daftarAlternatif } from "@/services/alternatif";
import { ambilKriteria } from "@/services/kriteria";

export const metadata = {
  title: "Kelola Alternatif",
};

export default function AlternatifPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Kelola Alternatif
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Daftar tempat kuliner yang akan dihitung dengan metode MOORA. Nilai tiap kriteria memakai
          skala 1–5. Anda dapat menambah, mengubah, atau menghapus data.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-zinc-500">Memuat data alternatif…</p>}>
        <DaftarAlternatif />
      </Suspense>
    </div>
  );
}

async function DaftarAlternatif() {
  await connection(); // data selalu dibaca saat request, tidak di-prerender saat build

  let data: Awaited<ReturnType<typeof muatData>> | null = null;
  try {
    data = await muatData();
  } catch (error) {
    console.error("Halaman alternatif:", error);
  }

  if (!data) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        Data tidak dapat dimuat dari database. Pastikan koneksi Supabase aktif dan seed sudah
        dijalankan.
      </div>
    );
  }

  return <AlternatifManager alternatif={data.alternatif} kriteria={data.kriteria} />;
}

async function muatData() {
  const [alternatif, kriteria] = await Promise.all([daftarAlternatif(), ambilKriteria()]);
  return { alternatif, kriteria };
}