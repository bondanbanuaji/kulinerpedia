"use client";

import { useActionState, useState, useTransition } from "react";

import {
  hapusAkun,
  tambahAkun,
  ubahNamaAkun,
  ubahPeran,
  type AdminState,
} from "@/app/(app)/admin/akun/actions";

type Akun = {
  id: string;
  email: string;
  nama: string;
  role: "admin" | "user";
  terverifikasi: boolean;
};

const awal: AdminState = null;

export function DaftarAkun({ daftar, adminId }: { daftar: Akun[]; adminId: string }) {
  const [state, action, pending] = useActionState(tambahAkun, awal);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [sedang, start] = useTransition();

  function jalankan(fn: () => Promise<AdminState>) {
    start(async () => {
      const hasil = await fn();
      if (hasil) setPesan({ ok: hasil.ok, teks: hasil.message });
    });
  }

  return (
    <div className="space-y-6">
      {pesan && (
        <div
          role="status"
          className={`rounded-lg border border-border px-4 py-3 text-sm ${
            pesan.ok ? "bg-raised text-foreground" : "bg-raised text-negative"
          }`}
        >
          {pesan.teks}
        </div>
      )}

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-base font-medium">Tambah akun</h2>
        <form action={action} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-muted">Nama</span>
            <input
              name="nama"
              required
              minLength={2}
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
              placeholder="Minimal 8 karakter"
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Role</span>
            <select
              name="role"
              defaultValue="user"
              className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </label>
          {state?.message && (
            <p className={`text-sm sm:col-span-2 ${state.ok ? "text-positive" : "text-negative"}`}>
              {state.message}
            </p>
          )}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={pending || sedang}
              className="h-10 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {pending ? "Membuat" : "Buat akun"}
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-border text-xs text-muted">
            <tr>
              <th className="px-5 py-3 text-left font-normal">Nama</th>
              <th className="px-5 py-3 text-left font-normal">Email</th>
              <th className="px-5 py-3 text-left font-normal">Role</th>
              <th className="px-5 py-3 text-left font-normal">Status</th>
              <th className="px-5 py-3 text-right font-normal">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {daftar.map((akun) => (
              <BarisAkun
                key={akun.id}
                akun={akun}
                sendiri={akun.id === adminId}
                sedang={sedang}
                jalankan={jalankan}
              />
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function BarisAkun({
  akun,
  sendiri,
  sedang,
  jalankan,
}: {
  akun: Akun;
  sendiri: boolean;
  sedang: boolean;
  jalankan: (fn: () => Promise<AdminState>) => void;
}) {
  const [nama, setNama] = useState(akun.nama);

  return (
    <tr>
      <td className="px-5 py-3">
        <div className="flex items-center gap-2">
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            disabled={sedang}
            placeholder="Nama akun"
            className="h-9 w-44 rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-accent disabled:opacity-60"
          />
          {nama !== akun.nama && (
            <button
              type="button"
              disabled={sedang}
              onClick={() => jalankan(() => ubahNamaAkun(akun.id, nama))}
              className="rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-raised"
            >
              Simpan
            </button>
          )}
        </div>
      </td>
      <td className="px-5 py-3 font-mono text-xs">{akun.email}</td>
      <td className="px-5 py-3">
        <button
          type="button"
          disabled={sedang || sendiri}
          onClick={() =>
            jalankan(() => ubahPeran(akun.id, akun.role === "admin" ? "user" : "admin"))
          }
          className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
            akun.role === "admin"
              ? "bg-accent text-accent-contrast"
              : "border border-border hover:bg-raised"
          } disabled:opacity-60`}
          title={sendiri ? "Role sendiri tidak diubah di sini" : "Ganti role"}
        >
          {akun.role}
        </button>
      </td>
      <td className="px-5 py-3 text-xs text-muted">
        {akun.terverifikasi ? "terverifikasi" : "belum verifikasi"}
      </td>
      <td className="px-5 py-3 text-right">
        <button
          type="button"
          disabled={sedang || sendiri}
          onClick={() => {
            if (window.confirm(`Hapus akun ${akun.email}?`)) jalankan(() => hapusAkun(akun.id));
          }}
          className="rounded-lg border border-border px-3 py-1.5 text-xs text-negative transition-colors hover:bg-raised disabled:opacity-60"
          title={sendiri ? "Akun sendiri tidak dihapus di sini" : "Hapus akun"}
        >
          Hapus
        </button>
      </td>
    </tr>
  );
}
