import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { HasilSesi } from "@/components/calculation/hasil-sesi";
import { detailHistori, type DetailHistori } from "@/services/perhitungan";

type Props = { params: Promise<{ id: string }> };

export default function DetailHistoriPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/histori" className="text-sm text-emerald-700 hover:underline">
        ← Kembali ke histori
      </Link>
      <header className="mb-6 mt-3">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Detail Histori
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Snapshot alternatif, nilai, dan peringkat pada saat perhitungan dijalankan.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-zinc-500">Memuat detail histori…</p>}>
        <IsiDetail params={params} />
      </Suspense>
    </div>
  );
}

async function IsiDetail({ params }: Props) {
  await connection();
  const { id: idTeks } = await params;
  const id = Number(idTeks);
  if (!Number.isInteger(id) || id <= 0) notFound();

  let detail: DetailHistori | null = null;
  let gagal = false;
  try {
    detail = await detailHistori(id);
  } catch (error) {
    console.error("Detail histori:", error);
    gagal = true;
  }

  if (gagal) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        Detail histori tidak dapat dimuat dari database.
      </div>
    );
  }
  if (!detail) notFound();

  return <HasilSesi detail={detail} />;
}