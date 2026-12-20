"use client";

import Link from "next/link";
import { useActionState } from "react";

import { masuk, type LoginState } from "@/app/(auth)/login/actions";

const awal: LoginState = null;

export function FormMasuk({ next }: { next: string }) {
  const [state, action, pending] = useActionState(masuk, awal);

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
      <p className="font-mono text-xs text-muted">Dashboard kulinerpedia</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">Masuk</h1>
      <p className="mt-2 text-sm text-muted">Masuk pakai email dan kata sandi.</p>

      <form action={action} className="mt-8 space-y-4">
        <input type="hidden" name="next" value={next} />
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
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </label>
        {state?.error && <p className="text-sm text-negative">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-lg bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Memeriksa" : "Masuk"}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Belum punya akun?{" "}
        <Link href="/register" className="text-accent hover:underline">
          Daftar
        </Link>
      </p>
    </div>
  );
}
