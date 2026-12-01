# kulinerpedia

**Temukan Kuliner Terbaik di Purwakarta.**

Sistem pendukung keputusan (SPK) berbasis web untuk meranking tempat kuliner di
Kabupaten Purwakarta menggunakan metode **MOORA** (*Multi-Objective Optimization
on the Basis of Ratio Analysis*).

> **Status saat ini: SETUP AWAL.** Fondasi project, database, data seed, dan
> skeleton halaman sudah siap. Seluruh logika bisnis (CRUD, MOORA, histori)
> dilanjutkan oleh tim kelompok. Lihat [Handover Tim](#handover-tim).

Sumber kebutuhan: [`prdkulinerpedia.md`](./prdkulinerpedia.md) (PRD + master prompt).

---

## Tech Stack

Versi berikut hasil instalasi `@latest` pada 1 Desember 2026 dan sudah
diverifikasi dengan dokumentasi resmi (Context7 / bundled docs).

| Komponen | Versi | Catatan |
| --- | --- | --- |
| Next.js | 16.4.6 | App Router, Cache Components + Partial Prefetching aktif |
| React | 19.3.0 | Server Components by default |
| TypeScript | ^5 | `strict: true` |
| Tailwind CSS | 4.3.3 | v4 via `@import "tailwindcss"` + Turbopack plugin |
| Prisma ORM | 7.10.1 | Generator `prisma-client` + `@prisma/adapter-pg` |
| Supabase | PostgreSQL | Dua connection string: pooled & direct |
| Deployment | Vercel | Auto-deploy dari branch `main` |

> Prisma CLI stabilization: versi 8 masih `rc`, jadi project ini memakai 7.10.1
> stabil agar tidak ada mismatch dengan `@prisma/client` dan adapter.

---

## Menjalankan Project

### 1. Install dependency

```bash
npm install
```

### 2. Siapkan environment variable

Salin template lalu isi dengan connection string Supabase Anda:

```powershell
Copy-Item .env.example .env
```

```bash
cp .env.example .env
```

Isi `.env`:

```env
DATABASE_URL="postgresql://...pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://...db.supabase.co:5432/postgres"
```

- `DATABASE_URL` → **pooled**, dipakai aplikasi saat runtime.
- `DIRECT_URL` → **direct**, dipakai Prisma CLI (`migrate`, `studio`, `seed`, `diff`).

File `.env` **tidak** masuk Git. Jangan pernah commit kredensial atau
`service_role` key.

### 3. Generate Prisma Client & jalankan migrasi

```bash
npm run db:generate   # hasil: src/generated/prisma (gitignored)
npm run db:deploy     # menerapkan prisma/migrations/0001_init
npm run db:seed       # 5 kriteria + 5 alternatif sesuai PRD
```

Untuk membuat migrasi baru setelah mengubah schema:

```bash
npm run db:migrate -- --name nama_perubahan
```

Atau jalankan semuanya sekaligus untuk development lokal:

```bash
npm run db:setup
```

### 4. Jalankan server

```bash
npm run dev
```

Buka `http://localhost:3000`.

### Script lain

| Script | Fungsi |
| --- | --- |
| `npm run typecheck` | Cek TypeScript strict |
| `npm run typegen` | Generate tipe route `PageProps` / `LayoutProps` |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm run db:studio` | Prisma Studio |

---

## Struktur Folder

```
src/
├── app/
│   ├── page.tsx                 # Beranda
│   ├── alternatif/page.tsx      # CRUD alternatif (skeleton)
│   ├── kriteria/page.tsx        # Info kriteria & bobot
│   ├── perhitungan/page.tsx     # MOORA (skeleton)
│   ├── histori/page.tsx         # Daftar histori (skeleton)
│   ├── histori/[id]/page.tsx    # Detail histori (skeleton)
│   ├── api/                     # Tempat route handler / server action
│   ├── layout.tsx               # Root layout, metadata, header/footer
│   └── globals.css              # Design token Tailwind v4
├── components/
│   ├── layout/                  # site-header, site-footer
│   ├── ui/                      # page-header, placeholder-card
│   ├── alternatives/            # ← komponen CRUD oleh tim
│   ├── criteria/
│   ├── calculation/
│   └── history/
├── lib/
│   ├── constants.ts             # Data master PRD (sumber tunggal)
│   ├── prisma.ts                # Prisma Client singleton + adapter
│   └── moora.ts                 # ← dibuat tim (logika MOORA server-side)
├── services/                    # ← akses database oleh tim
├── types/                       # Tipe bersama
├── utils/                       # ← helper oleh tim
└── generated/prisma/            # Hasil generate (jangan diedit)
prisma/
├── schema.prisma
├── seed.ts
└── migrations/0001_init/
prisma.config.ts                 # Config CLI Prisma 7
```

`src/lib/constants.ts` adalah sumber tunggal untuk data PRD. `prisma/seed.ts`
dan halaman-halaman skeleton mengimpor dari file ini — **jangan duplikasi data**.

---

## Handover Tim

### Sudah siap di setup awal

- [x] Scaffold Next.js 16 App Router, TypeScript strict, Tailwind v4
- [x] Konfigurasi Prisma 7 + adapter PostgreSQL + singleton client
- [x] Schema 4 entitas: `Alternatif`, `Kriteria`, `Perhitungan`, `HasilPerhitungan`
- [x] Migrasi awal `0001_init` (dibuat offline, tanpa perlu DB)
- [x] Seed 5 kriteria + 5 alternatif persis PRD (idempoten via upsert)
- [x] Layout, navigasi, design token, dan 6 route yang bisa dibuka
- [x] Halaman kriteria lengkap (bobot, jenis, skala 1–5)
- [x] Halaman perhitungan menampilkan rumus & target validasi Excel
- [x] `.env.example`, `.gitignore`, README ini, `postinstall` generate client,
      `git init` + initial commit

### Tugas tim (urut sesuai PRD)

**P0 — wajib**

1. CRUD alternatif: tabel dari Prisma + form tambah/edit, validasi server
   nilai 1–5, konfirmasi hapus. Pastikan histori tidak ikut berubah.
2. `src/lib/moora.ts` — implementasi MOORA **server-side** dengan presisi penuh:
   - `x*ij = xij / √(Σxij²)` per kolom
   - `wj = Wj / ΣWj` (ΣWj = 18)
   - `Yij = x*ij × wj`
   - `Yi = Σ(C2 + C4 + C5) − Σ(C1 + C3)` (benefit − cost)
   - Urutkan Yi terbesar; pembulatan **hanya untuk tampilan**
3. Halaman perhitungan: tombol hitung → tampilkan 6 tahapan + ranking,
   highlight peringkat 1, simpan hasil ke database dalam satu transaksi.

**P1 — penting**

4. Histori: daftar sesi + detail `/histori/[id]` dari snapshot
   `HasilPerhitungan` (bukan FK ke alternatif).
5. Loading / empty / error / success state dan responsive check.
6. Unit test MOORA — bandingkan dengan target validasi di bawah.

### Target validasi MOORA

Dengan 5 alternatif awal PRD, hasil yang harus sama persis:

| Peringkat | Alternatif | Yi |
| ---: | --- | ---: |
| 1 | Kedai Kita (A3) | 0,2117 |
| 2 | Restoran Bi Imas (A1) | 0,1100 |
| 3 | RM Munjul (A2) | 0,0724 |
| 4 | RM Soto Sadang (A4) | 0,0569 |
| 5 | Maranggi Cibungur (A5) | 0,0303 |

Jika berbeda, periksa matriks keputusan → normalisasi vektor → normalisasi
bobot → jenis cost/benefit → pembulatan. **Jangan mengubah algoritma agar hasil
terlihat sama.**

---

## Catatan Keamanan (baca sebelum deploy)

Aplikasi v1 **tanpa login** (akses publik). Prisma terhubung memakai connection
string database yang memiliki hak penuh, sehingga **Supabase RLS tidak
melindungi query yang lewat Prisma**. Konsekuensi dan mitigasi minimal:

- Lakukan validasi **client + server** untuk setiap input (nama tidak kosong,
  nilai 1–5).
- Batasi endpoint yang bisa menulis; jangan mengekspos service role key atau
  connection string ke browser.
- Pertimbangkan rate limiting / captcha sebelum membuka CRUD ke publik, atau
  tambahkan auth admin di pengembangan lanjutan.
- Aktifkan RLS di Supabase sebagai lapisan pertahanan untuk akses langsung
  lewat PostgREST, dan dokumentasikan kebijakan yang dipilih tim.

---

## Deploy ke Vercel

1. Push repository ke GitHub (branch `main`).
2. Import repository di Vercel → framework terdeteksi sebagai Next.js.
3. Tambahkan environment variable: `DATABASE_URL` dan `DIRECT_URL`.
4. Prisma Client di-generate otomatis lewat script `postinstall` saat
   `npm install`, sehingga build command bawaan (`next build`) sudah cukup.
5. Jalankan `npm run db:deploy` sekali terhadap database production, lalu
   `npm run db:seed` bila belum ada data.
6. Smoke test semua route pada URL production.

---

## Timeline

Target presentasi: **7 Desember 2026**. Lihat bagian timeline dan pembagian
tugas di [`prdkulinerpedia.md`](./prdkulinerpedia.md).
