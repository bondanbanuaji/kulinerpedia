"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { validasiAlternatif, type ErrorAlternatif } from "@/lib/validasi-alternatif";
import * as alternatifService from "@/services/alternatif";
import { createClient } from "@/utils/supabase/server";

const BATAS_FOTO = 5 * 1024 * 1024;

async function unggahFoto(nama: string, berkas: FormDataEntryValue | null): Promise<string | null> {
  if (!(berkas instanceof File) || berkas.size === 0) return null;
  if (berkas.size > BATAS_FOTO) throw new Error("Foto maksimal 5 MB.");
  if (!berkas.type.startsWith("image/")) throw new Error("File harus berupa gambar.");

  const supabase = await createClient();
  const ekstensi = berkas.type.split("/")[1]?.replace("jpeg", "jpg") ?? "jpg";
  const slug = nama.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "toko";
  const jalur = `${slug}/${Date.now()}.${ekstensi}`;

  const { error } = await supabase.storage.from("alternatif-foto").upload(jalur, berkas, {
    contentType: berkas.type,
    upsert: true,
  });
  if (error) throw new Error("Gagal mengunggah foto toko.");

  const { data } = supabase.storage.from("alternatif-foto").getPublicUrl(jalur);
  return data.publicUrl;
}

export type StatusAksi = {
  ok: boolean;
  message: string;
  errors?: ErrorAlternatif;
} | null;

function segarkanHalaman() {
  revalidatePath("/alternatif");
  revalidatePath("/perhitungan");
  revalidatePath("/");
}

function ambilId(nilai: FormDataEntryValue | null): number | null {
  if (typeof nilai !== "string" || nilai === "") return null;
  const id = Number(nilai);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Tambah (tanpa id) atau edit (dengan id) alternatif. Dipanggil lewat useActionState. */
export async function simpanAlternatif(_prev: StatusAksi, formData: FormData): Promise<StatusAksi> {
  await requireAdmin();
  const { data, errors } = validasiAlternatif(Object.fromEntries(formData));
  if (!data) {
    return { ok: false, message: "Periksa kembali isian form.", errors };
  }

  const idMentah = formData.get("id");
  const id = ambilId(idMentah);
  if (idMentah && id === null) {
    return { ok: false, message: "ID alternatif tidak valid." };
  }

  let foto: string | null;
  try {
    foto = await unggahFoto(data.nama, formData.get("foto"));
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Gagal mengunggah foto toko.",
    };
  }
  if (foto) data.fotoUrl = foto;

  try {
    if (await alternatifService.namaSudahDipakai(data.nama, id ?? undefined)) {
      return {
        ok: false,
        message: "Nama tersebut sudah ada.",
        errors: { nama: "Tempat kuliner dengan nama ini sudah terdaftar." },
      };
    }

    if (id === null) {
      await alternatifService.tambahAlternatif(data);
      segarkanHalaman();
      return { ok: true, message: `"${data.nama}" berhasil ditambahkan.` };
    }

    const berhasil = await alternatifService.ubahAlternatif(id, data);
    if (!berhasil) {
      return { ok: false, message: "Alternatif tidak ditemukan. Mungkin sudah dihapus." };
    }
    segarkanHalaman();
    return { ok: true, message: `"${data.nama}" berhasil diperbarui.` };
  } catch (error) {
    console.error("simpanAlternatif:", error);
    return { ok: false, message: "Gagal menyimpan ke database. Coba lagi." };
  }
}

export async function hapusAlternatif(id: number): Promise<StatusAksi> {
  await requireAdmin();
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "ID alternatif tidak valid." };
  }
  try {
    const berhasil = await alternatifService.hapusAlternatif(id);
    if (!berhasil) return { ok: false, message: "Alternatif tidak ditemukan." };
    segarkanHalaman();
    return { ok: true, message: "Alternatif dihapus. Histori perhitungan lama tetap tersimpan." };
  } catch (error) {
    console.error("hapusAlternatif:", error);
    return { ok: false, message: "Gagal menghapus dari database. Coba lagi." };
  }
}