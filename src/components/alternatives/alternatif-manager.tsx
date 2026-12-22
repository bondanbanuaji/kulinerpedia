"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent } from "react";

import { KONVERSI_C3, SKALA_PENILAIAN } from "@/lib/constants";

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
  hargaRibu: number;
  jumlahMenu: number;
  jarakKm: number;
  aspekBersih: number;
  jumlahFasilitas: number;
  aspekBersihDetail: string;
  fasilitasDetail: string;
  fotoUrl: string | null;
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
              <th className="px-4 py-3 font-normal">Kode</th>
              <th className="px-4 py-3 font-normal">Foto</th>
              <th className="px-4 py-3 font-normal">Nama tempat kuliner</th>
              <th className="px-3 py-3 text-right font-normal">Harga</th>
              <th className="px-3 py-3 text-right font-normal">Menu</th>
              <th className="px-3 py-3 text-right font-normal">Jarak</th>
              <th className="px-3 py-3 text-right font-normal">Bersih</th>
              <th className="px-3 py-3 text-right font-normal">Fasilitas</th>
              {kriteria.map((k) => (
                <th key={k.kode} className="px-3 py-3 text-center font-normal" title={k.nama}>
                  {k.kode}
                  <span className="mt-1 block font-mono text-[11px] text-muted">
                    {k.jenis === "COST" ? "cost" : "benefit"}
                  </span>
                </th>
              ))}
              {bisaKelola && <th className="px-4 py-3 text-right font-normal">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {alternatif.length === 0 && (
              <tr>
                <td
                  colSpan={kriteria.length + (bisaKelola ? 9 : 8)}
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
                <td className="px-4 py-3 font-mono text-xs text-muted">A{i + 1}</td>
                <td className="px-4 py-3">
                  {a.fotoUrl ? (
                    <Image
                      src={a.fotoUrl}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex size-10 items-center justify-center rounded-lg bg-raised text-xs text-muted">
                      —
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {a.nama}
                  <span className="mt-1 block max-w-[280px] truncate text-xs text-muted">
                    {a.aspekBersihDetail}
                  </span>
                </td>
                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">{a.hargaRibu}</td>
                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">{a.jumlahMenu}</td>
                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">{a.jarakKm}</td>
                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">{a.aspekBersih}</td>
                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">{a.jumlahFasilitas}</td>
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

      <section className="space-y-6 pt-4">
        <div>
          <h2 className="text-base font-medium">Tabel 4 — Rentang konversi skala</h2>
          <p className="mt-1 text-sm text-muted">
            Skor lokasi sumber dikonversi menjadi skor jarak dengan rumus 6 − skor.
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-border text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 font-normal">Kode</th>
                  <th className="px-4 py-3 font-normal">Alternatif</th>
                  <th className="px-4 py-3 text-right font-normal">Skor lokasi</th>
                  <th className="px-4 py-3 text-right font-normal">6 − skor</th>
                  <th className="px-4 py-3 text-right font-normal">Nilai C3</th>
                  <th className="px-4 py-3 font-normal">Cek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {KONVERSI_C3.map((baris) => (
                  <tr key={baris.kode}>
                    <td className="px-4 py-3 font-mono text-xs text-muted">{baris.kode}</td>
                    <td className="px-4 py-3">{baris.nama}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{baris.skorLokasi}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{baris.skorJarak}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{baris.nilaiC3}</td>
                    <td className="px-4 py-3 text-muted">{baris.cek}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium">Tabel 3 — Skala penilaian</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-border text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 font-normal">Kode</th>
                  <th className="px-4 py-3 font-normal">Kriteria</th>
                  <th className="px-4 py-3 font-normal">Jenis</th>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <th key={n} className="px-4 py-3 text-center font-normal">Skala {n}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SKALA_PENILAIAN.map((s) => (
                  <tr key={s.kode}>
                    <td className="px-4 py-3 font-mono text-xs text-muted">{s.kode}</td>
                    <td className="px-4 py-3">{s.nama}</td>
                    <td className="px-4 py-3 text-muted">{s.jenis === "COST" ? "cost" : "benefit"}</td>
                    {s.level.map((l) => (
                      <td key={l.nilai} className="px-4 py-3 text-center text-xs">{l.label}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium">Tabel 5 — Data alternatif terkonversi</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="border-b border-border text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 font-normal">Alternatif</th>
                  <th className="px-4 py-3 text-right font-normal">Harga (Rp ribu)</th>
                  <th className="px-4 py-3 text-right font-normal">Jumlah menu</th>
                  <th className="px-4 py-3 text-right font-normal">Jarak (km)</th>
                  <th className="px-4 py-3 text-right font-normal">Aspek bersih</th>
                  <th className="px-4 py-3 text-right font-normal">Jumlah fasilitas</th>
                  {["c1", "c2", "c3", "c4", "c5"].map((k) => (
                    <th key={k} className="px-4 py-3 text-center font-normal">{k.toUpperCase()}</th>
                  ))}
                  <th className="px-4 py-3 font-normal">Aspek bersih</th>
                  <th className="px-4 py-3 font-normal">Fasilitas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {alternatif.map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-3">{a.nama}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{a.hargaRibu}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{a.jumlahMenu}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{a.jarakKm}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{a.aspekBersih}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{a.jumlahFasilitas}</td>
                    {FIELD_NILAI.map((f) => (
                      <td key={f} className="px-4 py-3 text-center font-mono tabular-nums">{a[f]}</td>
                    ))}
                    <td className="px-4 py-3 text-xs text-muted">{a.aspekBersihDetail}</td>
                    <td className="px-4 py-3 text-xs text-muted">{a.fasilitasDetail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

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

function UnggahFoto({ fotoLama }: { fotoLama: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pratinjau, setPratinjau] = useState<string | null>(fotoLama);
  const [nama, setNama] = useState("");
  const [seret, setSeret] = useState(false);
  const [galat, setGalat] = useState("");

  useEffect(() => {
    return () => {
      if (pratinjau?.startsWith("blob:")) URL.revokeObjectURL(pratinjau);
    };
  }, [pratinjau]);

  function pilih(berkas?: File) {
    if (!berkas) return;
    const tipeDiterima = ["image/jpeg", "image/png", "image/webp"];
    if (!tipeDiterima.includes(berkas.type)) {
      setGalat("Format harus JPG, PNG, atau WEBP.");
      return;
    }
    if (berkas.size > 5 * 1024 * 1024) {
      setGalat("Ukuran foto maksimal 5 MB.");
      return;
    }
    setGalat("");
    setNama(berkas.name);
    setPratinjau(URL.createObjectURL(berkas));
    if (inputRef.current && !inputRef.current.files?.length) {
      const penampung = new DataTransfer();
      penampung.items.add(berkas);
      inputRef.current.files = penampung.files;
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-foreground">Foto toko</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setSeret(true);
        }}
        onDragLeave={() => setSeret(false)}
        onDrop={(e) => {
          e.preventDefault();
          setSeret(false);
          pilih(e.dataTransfer.files?.[0]);
        }}
        className={`flex w-full items-center gap-4 rounded-xl border border-dashed p-4 text-left transition-colors ${
          seret ? "border-accent bg-raised" : "border-border bg-surface hover:border-accent"
        }`}
      >
        <span
          className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-raised text-muted"
          style={pratinjau ? { backgroundImage: `url("${pratinjau}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
        >
          {!pratinjau && (
            <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path d="M12 16V4m0 0L8 8m4-4 4 4" />
              <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
            </svg>
          )}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-foreground">
            {nama || (fotoLama ? "Foto saat ini — klik untuk mengganti" : "Tarik foto ke sini atau klik untuk memilih")}
          </span>
          <span className="mt-1 block text-xs text-muted">
            JPG, PNG, WEBP · maksimal 5 MB
          </span>
        </span>
      </button>
      <input
        ref={inputRef}
        name="foto"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => pilih(e.target.files?.[0])}
      />
      {galat && <p className="mt-1 text-xs text-negative">{galat}</p>}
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
      {awal?.fotoUrl && <input type="hidden" name="fotoUrl" value={awal.fotoUrl} />}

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
        {(
          [
            ["hargaRibu", "Harga (Rp ribu)"],
            ["jumlahMenu", "Jumlah menu"],
            ["jarakKm", "Jarak (km)"],
            ["aspekBersih", "Aspek bersih"],
            ["jumlahFasilitas", "Jumlah fasilitas"],
          ] as const
        ).map(([field, label]) => (
          <div key={field}>
            <label htmlFor={field} className="mb-1 block text-sm font-medium text-foreground">
              {label}
            </label>
            <input
              id={field}
              name={field}
              type="number"
              min="0"
              step={field === "jarakKm" ? "0.1" : "1"}
              defaultValue={awal ? String(awal[field]) : ""}
              required
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
            {errors[field] && <p className="mt-1 text-xs text-negative">{errors[field]}</p>}
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-foreground">Aspek bersih</span>
          <textarea
            name="aspekBersihDetail"
            rows={2}
            defaultValue={awal?.aspekBersihDetail ?? ""}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-foreground">Fasilitas</span>
          <textarea
            name="fasilitasDetail"
            rows={2}
            defaultValue={awal?.fasilitasDetail ?? ""}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <UnggahFoto fotoLama={awal?.fotoUrl ?? null} />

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