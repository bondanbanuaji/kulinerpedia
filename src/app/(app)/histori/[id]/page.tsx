import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { HasilSesi } from "@/components/calculation/hasil-sesi";
import { detailHistori, type DetailHistori } from "@/services/perhitungan";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export default function DetailHistoriPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/histori" className="text-sm text-accent hover:underline">
        ← Kembali ke histori
      </Link>
      <header className="mb-6 mt-3">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-3xl">
          Detail hitungan
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Angka dan peringkat saat hitungan itu dijalankan. Isinya tetap, meski data sekarang
          sudah diedit.
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-muted">Memuat detail…</p>}>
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
      <div className="rounded-lg border border-border bg-raised p-4 text-sm text-negative">
        Detail histori tidak dapat dimuat dari database.
      </div>
    );
  }
  if (!detail) notFound();

  return <HasilSesi detail={detail} />;
}