import { connection } from "next/server";
import { Suspense } from "react";

import { AlternatifManager } from "@/components/alternatives/alternatif-manager";
import { requireUser } from "@/lib/auth";
import { daftarAlternatif } from "@/services/alternatif";
import { ambilKriteria } from "@/services/kriteria";

export const metadata = { title: "Alternatif" };
export const instant = false;

export default async function AlternatifPage() {
  await connection();
  const user = await requireUser();

  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-xs text-muted">Daftar kuliner</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Alternatif</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Tempat kuliner yang dinilai. Nilai C1 sampai C5 memakai skala 1 sampai 5.
          {user.role === "admin" ? " Kamu bisa menambah, mengubah, atau menghapus data." : ""}
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-muted">Memuat daftar…</p>}>
        <DaftarAlternatif bisaKelola={user.role === "admin"} />
      </Suspense>
    </div>
  );
}

async function DaftarAlternatif({ bisaKelola }: { bisaKelola: boolean }) {
  await connection();

  let data: Awaited<ReturnType<typeof muatData>> | null = null;
  try {
    data = await muatData();
  } catch (error) {
    console.error("Halaman alternatif:", error);
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-border bg-raised p-5 text-sm text-negative">
        Data belum bisa dimuat. Cek koneksi database dulu.
      </div>
    );
  }

  return (
    <AlternatifManager
      alternatif={data.alternatif}
      kriteria={data.kriteria}
      bisaKelola={bisaKelola}
    />
  );
}

async function muatData() {
  const [alternatif, kriteria] = await Promise.all([daftarAlternatif(), ambilKriteria()]);
  return { alternatif, kriteria };
}
