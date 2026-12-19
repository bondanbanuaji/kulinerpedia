import "server-only";

import { redirect } from "next/navigation";

import prisma from "@/lib/prisma";
import { createClient } from "@/utils/supabase/server";

export type CurrentUser = {
  id: string;
  email: string;
  nama: string;
  role: "admin" | "user";
};

/** Pengguna saat ini dari sesi Supabase + role dari tabel profiles. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const profil = await prisma.profile.findUnique({
    where: { id: user.id },
    select: { nama: true, role: true },
  });

  return {
    id: user.id,
    email: user.email ?? "",
    nama: profil?.nama || user.email?.split("@")[0] || "Pengguna",
    role: profil?.role === "admin" ? "admin" : "user",
  };
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/forbidden");
  return user;
}
