"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";

export type RegisterState = { error: string; sukses?: boolean } | null;

export async function daftar(
  _prev: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const nama = String(formData.get("nama") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const konfirmasi = String(formData.get("konfirmasi") ?? "");

  if (nama.length < 2) return { error: "Nama minimal 2 karakter." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Alamat email tidak valid." };
  if (password.length < 8) return { error: "Kata sandi minimal 8 karakter." };
  if (password !== konfirmasi) return { error: "Konfirmasi kata sandi tidak sama." };

  const supabase = await createClient();
  const origin = (await headers()).get("origin") ?? "";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { nama },
      emailRedirectTo: origin ? `${origin}/auth/callback` : undefined,
    },
  });

  if (error) {
    return { error: "Pendaftaran gagal. Email mungkin sudah terdaftar." };
  }

  if (!data.session) {
    return {
      error: "",
      sukses: true,
    };
  }

  redirect("/dashboard");
}
