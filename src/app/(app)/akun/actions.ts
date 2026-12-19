"use server";

import prisma from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/utils/supabase/server";

export type AkunState = { ok: boolean; message: string } | null;

export async function ubahNama(_prev: AkunState, formData: FormData): Promise<AkunState> {
  const user = await requireUser();
  const nama = String(formData.get("nama") ?? "").trim();
  if (nama.length < 2 || nama.length > 100) {
    return { ok: false, message: "Nama antara 2 sampai 100 karakter." };
  }

  await prisma.profile.update({ where: { id: user.id }, data: { nama } });
  return { ok: true, message: "Nama diperbarui." };
}

export async function ubahSandi(_prev: AkunState, formData: FormData): Promise<AkunState> {
  const sandi = String(formData.get("sandi") ?? "");
  const konfirmasi = String(formData.get("konfirmasi") ?? "");

  if (sandi.length < 8) return { ok: false, message: "Kata sandi minimal 8 karakter." };
  if (sandi !== konfirmasi) return { ok: false, message: "Konfirmasi kata sandi tidak sama." };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: sandi });
  if (error) return { ok: false, message: "Gagal mengubah kata sandi." };

  return { ok: true, message: "Kata sandi diperbarui." };
}
