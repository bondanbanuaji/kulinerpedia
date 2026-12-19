"use client";

import { useActionState, useState, useTransition, type FormEvent } from "react";

import {
  hapusAlternatif,
  simpanAlternatif,
  type StatusAksi,
} from "@/app/(app)/alternatif/actions";
import {
  FIELD_NILAI,
  NAMA_MAKS,
  validasiAlternatif,
  type ErrorAlternatif,
} from "@/lib/validasi-alternatif";

export interface AlternatifItem {
  id: number;
  nama: string;
  c1: number;
  c2: number;
  c3: number;
  c4: number;
  c5: number;
}

export interface KriteriaItem {
  kode: string;
  nama: string;
  jenis: "COST" | "BENEFIT";
}

type ModeForm = { jenis: "tambah" } | { jenis: "edit"; data: AlternatifItem } | null;

export function AlternatifManager({
  alternatif,
  kriteria,
  bisaKelola = false,
}: {
  alternatif: AlternatifItem[];
  kriteria: KriteriaItem[];
  bisaKelola?: boolean;
}) {
  const [mode, setMode] = useState<ModeForm>(null);
  const [akanDihapus, setAkanDihapus] = useState<AlternatifItem | null>(null);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [formKey, setFormKey] = useState(0);

  function bukaForm(m: Exclude<ModeForm, null>) {
    setPesan(null);
    setFormKey((k) => k + 1);
    setMode(m);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {alternatif.length} tempat kuliner
          {bisaKelola ? ". Klik baris untuk mengubah." : "."}
        </p>
        {bisaKelola && (
          <button
            type="button"
            onClick={() => bukaForm({ jenis: "tambah" })}
            className="h-10 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Tambah tempat kuliner
          </button>
        )}
      </div>

      {pesan && (
        <div
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            pesan.ok
              ? "border-border bg-raised text-positive"
              : "border-border bg-raised text-negative"
          }`}
        >
          {pesan.teks}
        </div>
      )}

      {bisaKelola && mode && (
        <FormAlternatif
          key={formKey}
          mode={mode}
          kriteria={kriteria}
          onBatal={() => setMode(null)}
          onBerhasil={(teks) => {
            setMode(null);
            setPesan({ ok: true, teks });
          }}
        />
      )}

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-border text-left text-xs text-muted">
            <tr>
              <th className="px-5 py-3 font-normal">Kode</th>
              <th className="px-5 py-3 font-normal">Nama tempat kuliner</th>
              {kriteria.map((k) => (
                <th key={k.kode} className="px-3 py-3 text-center font-normal" title={k.nama}>
                  {k.kode}
                  <span className="mt-1 block font-mono text-[11px] text-muted">
                    {k.jenis === "COST" ? "cost" : "benefit"}
                  </span>
                </th>
              ))}
              {bisaKelola && <th className="px-5 py-3 text-right font-normal">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {alternatif.length === 0 && (
              <tr>
                <td
                  colSpan={bisaKelola ? kriteria.length + 3 : kriteria.length + 2}
                  className="px-5 py-10 text-center text-muted"
                >
                  Belum ada tempat kuliner
                </td>
              </tr>
            )}
            {alternatif.map((a, i) => (
              <tr
                key={a.id}
                onClick={bisaKelola ? () => bukaForm({ jenis: "edit", data: a }) : undefined}
                className={`transition-colors hover:bg-raised ${
                  bisaKelola ? "cursor-pointer" : ""
                } ${mode?.jenis === "edit" && mode.data.id === a.id ? "bg-raised" : ""}`}
              >
                <td className="px-5 py-3 font-mono text-xs text-muted">A{i + 1}</td>
                <td className="px-5 py-3">{a.nama}</td>
                {FIELD_NILAI.map((f) => (
                  <td key={f} className="px-3 py-3 text-center font-mono tabular-nums">
                    {a[f]}
                  </td>
                ))}
                {bisaKelola && (
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          bukaForm({ jenis: "edit", data: a });
                        }}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-raised"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPesan(null);
                          setAkanDihapus(a);
                        }}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs text-negative transition-colors hover:bg-raised"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {bisaKelola && akanDihapus && (
        <DialogHapus
          item={akanDihapus}
          onBatal={() => setAkanDihapus(null)}
          onSelesai={(status) => {
            setAkanDihapus(null);
            if (status) setPesan({ ok: status.ok, teks: status.message });
            if (status?.ok && mode?.jenis === "edit" && mode.data.id === akanDihapus.id) {
              setMode(null);
            }
          }}
        />
      )}
    </div>
  );
}

function FormAlternatif({
  mode,
  kriteria,
  onBatal,
  onBerhasil,
}: {
  mode: Exclude<ModeForm, null>;
  kriteria: KriteriaItem[];
  onBatal: () => void;
  onBerhasil: (pesan: string) => void;
}) {
  const awal = mode.jenis === "edit" ? mode.data : null;
  const [errorClient, setErrorClient] = useState<ErrorAlternatif>({});

  const [status, formAction, pending] = useActionState(
    async (prev: StatusAksi, formData: FormData) => {
      const hasil = await simpanAlternatif(prev, formData);
      if (hasil?.ok) onBerhasil(hasil.message);
      return hasil;
    },
    null,
  );

  // Validasi di client sebelum dikirim; server tetap memvalidasi ulang.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const { errors } = validasiAlternatif(Object.fromEntries(new FormData(e.currentTarget)));
    setErrorClient(errors);
    if (Object.keys(errors).length > 0) e.preventDefault();
  }

  const errors: ErrorAlternatif = { ...(status?.errors ?? {}), ...errorClient };

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-border bg-raised p-4 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-medium text-foreground">
          {awal ? `Edit: ${awal.nama}` : "Tambah tempat kuliner"}
        </h2>
        <button type="button" onClick={onBatal} className="text-sm text-muted hover:text-foreground">
          Tutup
        </button>
      </div>

      {awal && <input type="hidden" name="id" value={awal.id} />}

      <div>
        <label htmlFor="nama" className="mb-1 block text-sm font-medium text-foreground">
          Nama tempat kuliner
        </label>
        <input
          id="nama"
          name="nama"
          defaultValue={awal?.nama ?? ""}
          maxLength={NAMA_MAKS}
          required
          placeholder="Contoh: Sate Maranggi Hj. Yetty"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
        />
        {errors.nama && <p className="mt-1 text-xs text-negative">{errors.nama}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {kriteria.map((k, i) => {
          const field = FIELD_NILAI[i];
          if (!field) return null;
          return (
            <div key={k.kode}>
              <label htmlFor={field} className="mb-1 block text-sm font-medium text-foreground">
                {k.kode} {k.nama}
                <span className="block text-[11px] font-normal text-muted">
                  {k.jenis === "COST" ? "cost: makin kecil makin baik" : "benefit: makin besar makin baik"}
                </span>
              </label>
              <select
                id={field}
                name={field}
                defaultValue={awal ? String(awal[field]) : ""}
                required
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
              >
                <option value="" disabled>
                  Pilih 1–5
                </option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              {errors[field] && <p className="mt-1 text-xs text-negative">{errors[field]}</p>}
            </div>
          );
        })}
      </div>

      {status && !status.ok && (
        <p role="alert" className="text-sm text-negative">
          {status.message}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Menyimpan…" : awal ? "Simpan" : "Tambah"}
        </button>
        <button
          type="button"
          onClick={onBatal}
          className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-raised"
        >
          Batal
        </button>
      </div>
    </form>
  );
}

function DialogHapus({
  item,
  onBatal,
  onSelesai,
}: {
  item: AlternatifItem;
  onBatal: () => void;
  onSelesai: (status: StatusAksi) => void;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="judul-hapus"
      onClick={() => !pending && onBatal()}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-background p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="judul-hapus" className="text-lg font-medium text-foreground">
          Hapus tempat ini?
        </h2>
        <p className="mt-2 text-sm text-muted">
          <strong>{item.nama}</strong> akan keluar dari daftar. Histori lama tetap ada.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onBatal}
            disabled={pending}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-raised"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                const status = await hapusAlternatif(item.id);
                onSelesai(status);
              })
            }
            className="rounded-lg bg-negative px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {pending ? "Menghapus…" : "Ya, hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}