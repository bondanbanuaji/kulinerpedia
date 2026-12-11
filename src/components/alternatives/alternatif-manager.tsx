"use client";

import { useActionState, useState, useTransition, type FormEvent } from "react";

import { hapusAlternatif, simpanAlternatif, type StatusAksi } from "@/app/alternatif/actions";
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
}: {
  alternatif: AlternatifItem[];
  kriteria: KriteriaItem[];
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
        <p className="text-sm text-zinc-600">
          {alternatif.length} alternatif terdaftar. Klik baris tabel untuk mengedit.
        </p>
        <button
          type="button"
          onClick={() => bukaForm({ jenis: "tambah" })}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          + Tambah Alternatif
        </button>
      </div>

      {pesan && (
        <div
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            pesan.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {pesan.teks}
        </div>
      )}

      {mode && (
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

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
            <tr>
              <th className="px-4 py-3">No</th>
              <th className="px-4 py-3">Nama Tempat Kuliner</th>
              {kriteria.map((k) => (
                <th key={k.kode} className="px-3 py-3 text-center" title={k.nama}>
                  {k.kode}
                  <span className="block text-[10px] font-normal normal-case text-zinc-400">
                    {k.nama} · {k.jenis === "COST" ? "cost" : "benefit"}
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {alternatif.length === 0 && (
              <tr>
                <td colSpan={kriteria.length + 3} className="px-4 py-10 text-center text-zinc-500">
                  Belum ada alternatif. Tambahkan tempat kuliner pertama.
                </td>
              </tr>
            )}
            {alternatif.map((a, i) => (
              <tr
                key={a.id}
                onClick={() => bukaForm({ jenis: "edit", data: a })}
                className={`cursor-pointer hover:bg-emerald-50/60 ${
                  mode?.jenis === "edit" && mode.data.id === a.id ? "bg-emerald-50" : ""
                }`}
              >
                <td className="px-4 py-3 text-zinc-500">A{i + 1}</td>
                <td className="px-4 py-3 font-medium text-zinc-900">{a.nama}</td>
                {FIELD_NILAI.map((f) => (
                  <td key={f} className="px-3 py-3 text-center tabular-nums">
                    {a[f]}
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        bukaForm({ jenis: "edit", data: a });
                      }}
                      className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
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
                      className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {akanDihapus && (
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
      className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-zinc-900">
          {awal ? `Edit: ${awal.nama}` : "Tambah Alternatif Baru"}
        </h2>
        <button type="button" onClick={onBatal} className="text-sm text-zinc-500 hover:text-zinc-800">
          Tutup ✕
        </button>
      </div>

      {awal && <input type="hidden" name="id" value={awal.id} />}

      <div>
        <label htmlFor="nama" className="mb-1 block text-sm font-medium text-zinc-700">
          Nama tempat kuliner
        </label>
        <input
          id="nama"
          name="nama"
          defaultValue={awal?.nama ?? ""}
          maxLength={NAMA_MAKS}
          required
          placeholder="Contoh: Sate Maranggi Hj. Yetty"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
        {errors.nama && <p className="mt-1 text-xs text-red-600">{errors.nama}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {kriteria.map((k, i) => {
          const field = FIELD_NILAI[i];
          if (!field) return null;
          return (
            <div key={k.kode}>
              <label htmlFor={field} className="mb-1 block text-sm font-medium text-zinc-700">
                {k.kode} {k.nama}
                <span className="block text-[11px] font-normal text-zinc-500">
                  {k.jenis === "COST" ? "cost: makin kecil makin baik" : "benefit: makin besar makin baik"}
                </span>
              </label>
              <select
                id={field}
                name={field}
                defaultValue={awal ? String(awal[field]) : ""}
                required
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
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
              {errors[field] && <p className="mt-1 text-xs text-red-600">{errors[field]}</p>}
            </div>
          );
        })}
      </div>

      {status && !status.ok && (
        <p role="alert" className="text-sm text-red-700">
          {status.message}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {pending ? "Menyimpan…" : awal ? "Simpan Perubahan" : "Tambah"}
        </button>
        <button
          type="button"
          onClick={onBatal}
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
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
        className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="judul-hapus" className="text-lg font-semibold text-zinc-900">
          Hapus alternatif?
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          <strong>{item.nama}</strong> akan dihapus dari daftar alternatif. Histori perhitungan yang
          sudah tersimpan tidak ikut berubah.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onBatal}
            disabled={pending}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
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
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {pending ? "Menghapus…" : "Ya, hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}