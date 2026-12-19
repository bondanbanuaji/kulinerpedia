"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";

import { requireAdmin } from "@/lib/auth";
import prisma from "@/lib/prisma";

export type AdminState = { ok: boolean; message: string } | null;

function peran(nilai: FormDataEntryValue | null): "admin" | "user" {
  return nilai === "admin" ? "admin" : "user";
}

export async function tambahAkun(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const nama = String(formData.get("nama") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = peran(formData.get("role"));

  if (nama.length < 2) return { ok: false, message: "Nama minimal 2 karakter." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, message: "Email tidak valid." };
  if (password.length < 8) return { ok: false, message: "Kata sandi minimal 8 karakter." };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { ok: false, message: "Konfigurasi Supabase belum lengkap." };

  // Klien tanpa cookie supaya sesi admin tidak tertimpa oleh akun baru.
  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nama } },
  });
  if (error || !data.user) {
    return { ok: false, message: "Gagal membuat akun. Email mungkin sudah dipakai." };
  }

  try {
    await prisma.profile.update({
      where: { id: data.user.id },
      data: { nama, role },
    });
  } catch (e) {
    console.error("tambahAkun: gagal mengatur profil", e);
  }

  revalidatePath("/admin/akun");
  return { ok: true, message: `Akun ${email} dibuat sebagai ${role}.` };
}

export async function ubahPeran(id: string, role: "admin" | "user"): Promise<AdminState> {
  const admin = await requireAdmin();
  if (id === admin.id) return { ok: false, message: "Role sendiri tidak bisa diubah di sini." };

  try {
    await prisma.profile.update({ where: { id }, data: { role } });
    revalidatePath("/admin/akun");
    return { ok: true, message: "Role diperbarui." };
  } catch (e) {
    console.error("ubahPeran:", e);
    return { ok: false, message: "Gagal mengubah role." };
  }
}

export async function ubahNamaAkun(id: string, nama: string): Promise<AdminState> {
  await requireAdmin();
  if (nama.trim().length < 2) return { ok: false, message: "Nama minimal 2 karakter." };

  try {
    await prisma.profile.update({ where: { id }, data: { nama: nama.trim() } });
    revalidatePath("/admin/akun");
    return { ok: true, message: "Nama diperbarui." };
  } catch (e) {
    console.error("ubahNamaAkun:", e);
    return { ok: false, message: "Gagal mengubah nama." };
  }
}

export async function hapusAkun(id: string): Promise<AdminState> {
  const admin = await requireAdmin();
  if (id === admin.id) return { ok: false, message: "Akun sendiri tidak bisa dihapus di sini." };

  try {
    await prisma.profile.deleteMany({ where: { id } });
    await prisma.$executeRaw`DELETE FROM auth.users WHERE id = ${id}::uuid`;
    revalidatePath("/admin/akun");
    return { ok: true, message: "Akun dihapus." };
  } catch (e) {
    console.error("hapusAkun:", e);
    return { ok: false, message: "Gagal menghapus akun." };
  }
}
