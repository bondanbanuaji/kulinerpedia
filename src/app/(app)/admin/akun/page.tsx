import { connection } from "next/server";

import { DaftarAkun } from "@/components/admin/daftar-akun";
import { requireAdmin } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const metadata = { title: "Kelola akun" };
export const instant = false;

export type AkunRow = {
  id: string;
  email: string;
  nama: string;
  role: "admin" | "user";
  terverifikasi: boolean;
};

export default async function KelolaAkunPage() {
  await connection();
  const admin = await requireAdmin();

  const daftar = await prisma.$queryRaw<AkunRow[]>`
    SELECT u.id::text AS id,
           u.email,
           COALESCE(p.nama, '') AS nama,
           COALESCE(p.role::text, 'user') AS role,
           (u.email_confirmed_at IS NOT NULL) AS terverifikasi
    FROM auth.users u
    LEFT JOIN public.profiles p ON p.id = u.id
    ORDER BY u.created_at DESC
  `;

  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-xs text-muted">Admin</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Kelola akun</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Daftar semua akun. Kamu bisa menambah akun, mengubah nama dan role, atau menghapus akun.
        </p>
      </header>

      <DaftarAkun daftar={daftar} adminId={admin.id} />
    </div>
  );
}
