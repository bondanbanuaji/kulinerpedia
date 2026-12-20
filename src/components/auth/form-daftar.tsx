"use client";

import Link from "next/link";
import { useActionState } from "react";

import { daftar, type RegisterState } from "@/app/(auth)/register/actions";

const awal: RegisterState = null;

export function FormDaftar() {
  const [state, action, pending] = useActionState(daftar, awal);

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
      <p className="font-mono text-xs text-muted">Buat akun</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">Daftar</h1>
      <p className="mt-2 text-sm text-muted">Daftar untuk menyimpan hasil hitunganmu.</p>

      {state?.sukses ? (
        <div className="mt-8 rounded-lg border border-border bg-raised p-4 text-sm">
          <p className="font-medium">Cek email Anda</p>
          <p className="mt-1 leading-6 text-muted">
            Ikuti tautan verifikasi untuk mengaktifkan akun, lalu masuk ke dashboard.
          </p>
          <Link href="/login" className="mt-3 inline-block text-accent hover:underline">
            Ke halaman masuk
          </Link>
        </div>
      ) : (
        <form action={action} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm text-muted">Nama</span>
            <input
              name="nama"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Masukkan nama lengkap"
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@email.com"
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Kata sandi</span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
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
              autoComplete="new-password"
              placeholder="Ulangi kata sandi"
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>
          {state?.error && <p className="text-sm text-negative">{state.error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="h-11 w-full rounded-lg bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {pending ? "Membuat akun" : "Daftar"}
          </button>
        </form>
      )}

      <p className="mt-6 text-sm text-muted">
        Sudah punya akun?{" "}
        <Link href="/login" className="text-accent hover:underline">
          Masuk
        </Link>
      </p>
    </div>
  );
}
