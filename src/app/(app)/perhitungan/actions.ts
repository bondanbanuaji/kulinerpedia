"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireUser } from "@/lib/auth";
import { hitungDanSimpan } from "@/services/perhitungan";

export type StatusHitung = { message: string } | null;

/** Tombol "Hitung": hitung MOORA di server, simpan histori, lalu tampilkan hasilnya. */
export async function jalankanPerhitungan(_prev: StatusHitung): Promise<StatusHitung> {
  await requireUser();
  let id: number;
  try {
    id = await hitungDanSimpan();
  } catch (error) {
    console.error("jalankanPerhitungan:", error);
    const pesan = error instanceof Error ? error.message : "";
    return {
      message: pesan.startsWith("Belum ada alternatif")
        ? "Belum ada alternatif. Tambahkan data di halaman Alternatif terlebih dahulu."
        : "Perhitungan gagal diproses. Periksa koneksi database lalu coba lagi.",
    };
  }

  revalidatePath("/histori");
  // redirect harus di luar try/catch karena bekerja dengan melempar error khusus.
  redirect(`/perhitungan?hasil=${id}`);
}