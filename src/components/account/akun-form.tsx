"use client";

import { useActionState } from "react";

import { ubahNama, ubahSandi, type AkunState } from "@/app/(app)/akun/actions";

const awal: AkunState = null;

export function FormNama({ nama }: { nama: string }) {
  const [state, action, pending] = useActionState(ubahNama, awal);

  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="text-sm text-muted">Nama tampilan</span>
        <input
          name="nama"
          defaultValue={nama}
          required
          minLength={2}
          maxLength={100}
          placeholder="Masukkan nama tampilan"
          className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
        />
      </label>
      {state && <p className={`text-sm ${state.ok ? "text-positive" : "text-negative"}`}>{state.message}</p>}
      <button
        type="submit"
        disabled={pending}
        className="h-10 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Menyimpan" : "Simpan nama"}
      </button>
    </form>
  );
}

export function FormSandi() {
  const [state, action, pending] = useActionState(ubahSandi, awal);

  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="text-sm text-muted">Kata sandi baru</span>
        <input
          name="sandi"
          type="password"
          required
          minLength={8}
          placeholder="Minimal 8 karakter"
          className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
        />
      </label>
      <label className="block">
        <span className="text-sm text-muted">Ulangi kata sandi</span>
        <input
          name="konfirmasi"
          type="password"
          required
          minLength={8}
          placeholder="Ulangi kata sandi baru"
          className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
        />
      </label>
      {state && <p className={`text-sm ${state.ok ? "text-positive" : "text-negative"}`}>{state.message}</p>}
      <button
        type="submit"
        disabled={pending}
        className="h-10 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Menyimpan" : "Ubah kata sandi"}
      </button>
    </form>
  );
}
