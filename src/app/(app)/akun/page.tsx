import { connection } from "next/server";

import { FormNama, FormSandi } from "@/components/account/akun-form";
import { requireUser } from "@/lib/auth";

export const instant = false;

export default async function AkunPage() {
  await connection();
  const user = await requireUser();

  return (
    <div className="space-y-10">
      <header>
        <p className="font-mono text-xs text-muted">Akun kamu</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Akun saya</h1>
        <p className="mt-2 text-sm text-muted">Ubah nama dan kata sandi.</p>
      </header>

      <section className="rounded-xl border border-border bg-surface p-5">
        <p className="text-xs text-muted">Email</p>
        <p className="mt-1 font-mono text-sm">{user.email}</p>
        <p className="mt-4 text-xs text-muted">Role</p>
        <p className="mt-1 text-sm capitalize">{user.role}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Nama tampilan</h2>
          <div className="mt-5">
            <FormNama nama={user.nama} />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Kata sandi</h2>
          <div className="mt-5">
            <FormSandi />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-base font-medium">Tampilan</h2>
        <p className="mt-2 text-sm text-muted">
          Ganti tema lewat menu di sidebar.
        </p>
      </section>
    </div>
  );
}
