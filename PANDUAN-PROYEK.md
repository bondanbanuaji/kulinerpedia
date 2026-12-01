# Panduan Proyek KulinerPedia

Dokumen ini dibuat untuk teman satu tim yang baru membuka repository ini.
Tujuannya sederhana: **menjelaskan isi setiap folder dan file dengan bahasa
manusia**, supaya tidak perlu menebak-nebak letak sesuatu atau takut salah
mengubah file.

Baca ini bersama [`README.md`](./README.md) (untuk cara menjalankan proyek) dan
[`prdkulinerpedia.md`](./prdkulinerpedia.md) (untuk kebutuhan resmi / PRD).

---

## 1. Ringkasan Singkat

KulinerPedia adalah aplikasi web untuk **meranking tempat kuliner di Purwakarta**
menggunakan metode MOORA. Saat ini proyek masih berupa **fondasi**: tampilan
sudah bisa dibuka, database Supabase sudah terhubung dan terisi data awal, tapi
fitur utama seperti CRUD dan perhitungan MOORA **belum dibuat**.

Kalau Anda membuka aplikasi dan melihat tabel yang isinya tetap lima restoran
itu, itu normal — tabel tersebut masih memakai data dari file konstanta, belum
diambil dari database.

---

## 2. Peta Struktur Sekilas

```text
kulinerpedia/
│
├── prdkulinerpedia.md      ← aturan main / PRD (sumber kebenaran)
├── README.md               ← wajah repository di GitHub
├── PANDUAN-PROYEK.md       ← file yang sedang Anda baca
├── package.json            ← daftar dependency & perintah npm
├── package-lock.json       ← kunci versi dependency (jangan diedit manual)
├── tsconfig.json           ← pengaturan TypeScript
├── next.config.ts          ← pengaturan Next.js
├── eslint.config.mjs       ← aturan lint / gaya kode
├── prisma.config.ts        ← pengaturan Prisma untuk perintah CLI
├── .env.example            ← contoh nama variabel lingkungan (tanpa secret)
├── .gitignore              ← daftar file yang tidak boleh masuk Git
├── vercel.json             ← jadwal cron harian untuk keep-alive Supabase
├── .github/workflows/      ← jadwal keep-alive tiap 6 jam (GitHub Actions)
├── AGENTS.md               ← instrusi otomatis dari Next.js untuk AI agent
├── CLAUDE.md               ← penunjuk ke konteks AI
├── .claude/CLAUDE.md       ← konteks lengkap untuk Claude Code
├── LICENSE                 ← lisensi proyek (AGPL-3.0)
│
├── prisma/                 ← semua hal yang berhubungan dengan database
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
│       ├── migration_lock.toml
│       └── 0001_init/migration.sql
│
├── public/                 ← gambar/icon statis yang bisa diakses langsung
│
├── src/                    ← seluruh kode aplikasi
│   ├── app/                ← halaman & routing (Next.js App Router)
│   ├── components/         ← potongan UI yang bisa dipakai ulang
│   ├── lib/                ← logika inti & data master
│   ├── types/              ← definisi tipe TypeScript bersama
│   ├── services/           ← tempat rencana akses database (masih kosong)
│   ├── utils/              ← fungsi bantu (termasuk helper Supabase Auth)
│   ├── proxy.ts            ← penyegaran sesi login (Next.js 16)
│   └── generated/          ← hasil generate Prisma (diabaikan Git)
│
└── (node_modules/, .next/, .env — tidak masuk Git)
```

---

## 3. File di Root (Paling Atas)

| File | Fungsi | Boleh diubah? |
| --- | --- | --- |
| `prdkulinerpedia.md` | PRD + master prompt. Berisi kebutuhan, data alternatif, bobot kriteria, rumus MOORA, dan target validasi. | **Hati-hati.** Ini sumber kebenaran. |
| `README.md` | Halaman utama GitHub. Menjelaskan proyek, cara install, stack, dan roadmap. | Ya, untuk dokumentasi. |
| `PANDUAN-PROYEK.md` | Panduan ini. | Ya. |
| `package.json` | Daftar library yang dipakai dan perintah seperti `npm run dev`. | Ya, kalau menambah dependency. |
| `package-lock.json` | Rekaman versi pasti dari dependency. | **Jangan** diedit manual; dihasilkan npm. |
| `tsconfig.json` | Aturan TypeScript, termasuk alias `@/*` yang artinya `src/`. | Jarang perlu. |
| `next.config.ts` | Mengaktifkan Cache Components, Partial Prefetching, dan Tailwind lewat Turbopack. | Ya, kalau ada kebutuhan khusus Next.js. |
| `eslint.config.mjs` | Aturan gaya kode supaya konsisten. | Jarang perlu. |
| `prisma.config.ts` | Tempat Prisma CLI mencari connection string (`DIRECT_URL`). | Ya, kalau mengubah strategi koneksi. |
| `vercel.json` | Berisi jadwal cron harian yang memanggil `/api/keep-alive`. | Ya, kalau mengubah jadwal. |
| `.github/workflows/keep-alive.yml` | Penjadwal GitHub Actions tiap 6 jam sebagai cadangan keep-alive. | Ya, tapi jangan taruh secret di dalam file. |
| `.env.example` | **Contoh** variabel lingkungan. Isinya placeholder, aman di-commit. | Boleh, tapi jangan isi secret asli. |
| `.gitignore` | Daftar yang tidak dikirim ke GitHub: `node_modules`, `.next`, `.env`, `src/generated`. | Hati-hati — jangan menghapus `.env*`. |
| `AGENTS.md` | Instruksi yang ditulis ulang oleh `next dev` untuk AI agent. | Jangan hapus blok `BEGIN:nextjs-agent-rules`. |
| `CLAUDE.md` | File pendek yang mengarahkan AI ke `.claude/CLAUDE.md`. | Ya. |
| `.claude/CLAUDE.md` | Konteks lengkap proyek untuk Claude Code. | Ya, kalau ada perubahan besar. |
| `LICENSE` | Lisensi AGPL-3.0. | Jangan diubah tanpa keputusan tim. |

### Kenapa `.env` tidak terlihat di GitHub?

Karena sengaja disembunyikan oleh `.gitignore`. File `.env` berisi connection
string Supabase asli Anda — **jangan pernah di-commit atau dikirim ke chat**.
Yang dikirim ke GitHub hanyalah `.env.example` yang berisi placeholder seperti
`USER:PASSWORD@HOST`.

---

## 4. Folder `prisma/` — Dunia Database

| File | Penjelasan |
| --- | --- |
| `schema.prisma` | Rancangan tabel. Ada empat tabel: `Alternatif`, `Kriteria`, `Perhitungan`, `HasilPerhitungan`. Di sini juga ada enum `JenisKriteria` berisi `COST` dan `BENEFIT`. |
| `seed.ts` | Skrip pengisi data awal. Saat dijalankan, memasukkan 5 kriteria dan 5 tempat kuliner dari PRD. Aman dijalankan berulang karena memakai `upsert`. |
| `migrations/0001_init/migration.sql` | Catatan perubahan database versi pertama. Berisi perintah SQL untuk membuat tabel. Sudah pernah dijalankan di Supabase dan berhasil. |
| `migrations/migration_lock.toml` | Penanda bahwa database yang dipakai adalah PostgreSQL. Biasanya tidak perlu disentuh. |

### Empat tabel dan hubungannya

```text
Alternatif              Kriteria
(id, nama, c1..c5)      (kode C1..C5, bobot, jenis)

Perhitungan  ──<  HasilPerhitungan
(satu sesi)         (banyak baris hasil)
```

`HasilPerhitungan` sengaja **tidak** menyimpan ID alternatif. Ia menyimpan
*nama dan nilai alternatif pada saat perhitungan* (snapshot). Jadi kalau
seorang pengguna mengubah atau menghapus alternatif, histori lama tetap tidak
berubah.

### Catatan penting Prisma 7

Pada Prisma versi 7, `schema.prisma` **tidak lagi boleh** memuat baris
`url = env(...)`. Connection string pindah ke `prisma.config.ts` untuk perintah
CLI, dan ke `src/lib/prisma.ts` untuk aplikasi saat berjalan.

---

## 5. Folder `src/app/` — Halaman dan Alamat URL

Next.js App Router memakai **nama folder sebagai alamat halaman**. Jadi folder
`alternatif` otomatis menjadi `/alternatif`.

| Path | Alamat | Isi sekarang |
| --- | --- | --- |
| `page.tsx` | `/` | Beranda: hero, tombol CTA, ringkasan, pratinjau lima alternatif, penjelasan MOORA. |
| `alternatif/page.tsx` | `/alternatif` | Tabel lima alternatif (masih data statis) + catatan bahwa CRUD akan dibuat tim. |
| `kriteria/page.tsx` | `/kriteria` | Halaman kriteria lengkap: kode, bobot, jenis cost/benefit, skala 1–5. |
| `perhitungan/page.tsx` | `/perhitungan` | Rumus enam langkah MOORA + tabel target validasi Excel. Tombol hitung belum ada. |
| `histori/page.tsx` | `/histori` | Placeholder daftar histori. |
| `histori/[id]/page.tsx` | `/histori/1`, `/histori/2`, … | Placeholder detail. `[id]` artinya bagian URL yang bisa berubah. |
| `api/keep-alive/route.ts` | `/api/keep-alive` | Endpoint keep-alive: query ringan ke Supabase agar project Free tidak di-pause. Dilindungi `CRON_SECRET`. |
| `api/` | `/api/...` | Tempat route handler/server action lain. |
| `layout.tsx` | (semua halaman) | Kerangka bersama: header, footer, metadata judul, font. |
| `globals.css` | (semua halaman) | Warna dan font dasar Tailwind v4. |
| `favicon.ico` | `/favicon.ico` | Ikon tab browser (konvensi App Router). |

### Kenapa halaman detail pakai `<Suspense>`?

Karena proyek mengaktifkan **Cache Components**. Nilai `[id]` baru diketahui
saat request datang, jadi Next.js ingin ada tampilan sementara ("Memuat detail
histori…") sebelum isi aslinya muncul. Itu sebabnya kode di `histori/[id]`
membungkus pembacaan `params` dengan `<Suspense>`.

---

## 6. Folder `src/components/` — Potongan UI

| Folder | Isi |
| --- | --- |
| `layout/` | `site-header.tsx` (menu navigasi) dan `site-footer.tsx` (kaki halaman). Dipakai di semua halaman lewat `layout.tsx`. |
| `ui/` | `page-header.tsx` (judul + deskripsi halaman) dan `placeholder-card.tsx` (kotak penanda "dilanjutkan tim"). |
| `alternatives/` | Kosong, dipakai untuk komponen tabel/form CRUD nanti. |
| `criteria/` | Kosong, untuk komponen kriteria lanjutan. |
| `calculation/` | Kosong, untuk tabel matriks/langkah MOORA. |
| `history/` | Kosong, untuk daftar & detail histori. |

Folder yang kosong berisi file `.gitkeep`. File itu hanya penanda agar folder
tetap ikut tersimpan di Git walaupun belum ada isinya.

---

## 7. Folder `src/lib/` — Logika Inti

| File | Penjelasan |
| --- | --- |
| `constants.ts` | **Sumber tunggal data PRD.** Berisi daftar kriteria (bobot & jenis), lima alternatif, daftar langkah MOORA, dan angka validasi Excel. File ini dipakai oleh `seed.ts` dan halaman-halaman. Kalau ada perubahan data, ubah di sini — jangan duplikat di tempat lain. |
| `prisma.ts` | Menyiapkan **satu** koneksi Prisma Client yang dipakai ulang. Ada adapter `PrismaPg` karena Prisma 7 tidak lagi menghubungkan database lewat `schema.prisma`. |

Belum ada file `moora.ts`. Saat fitur perhitungan dibuat, taruh logikanya di
`src/lib/moora.ts` dan **jalankan di server**, bukan di browser.

---

## 8. Folder Lain di `src/`

| Path | Penjelasan |
| --- | --- |
| `types/index.ts` | Definisi tipe TypeScript bersama: `KriteriaInfo`, `AlternatifSeed`, `HasilValidasi`, dan tipe kode kriteria. Membantu editor memberi peringatan kalau ada salah tulis. |
| `services/` | Kosong. Tempat yang direncanakan untuk kode "ambil/simpan data", supaya halaman tidak berbicara langsung ke Prisma. |
| `utils/` | Tempat fungsi bantu. Sekarang berisi `utils/supabase/`. |
| `utils/supabase/config.ts` | Membaca dan memeriksa `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Kalau belum diisi, akan error yang jelas. |
| `utils/supabase/client.ts` | Membuat klien Supabase untuk **browser** (`"use client"`). |
| `utils/supabase/server.ts` | Membuat klien Supabase untuk **server**, memakai cookie. |
| `utils/supabase/proxy.ts` | Menyegarkan sesi login setiap request. |
| `proxy.ts` | File masuk Next.js 16 pengganti `middleware.ts`. Memanggil `updateSession` untuk semua halaman kecuali file statis. |
| `generated/prisma/` | Hasil dari `prisma generate`. **Jangan diedit manual**, dan memang tidak masuk Git — akan dibuat otomatis saat `npm install`. |

---

## 9. Folder `public/` dan File yang Diabaikan Git

- `public/` berisi `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`
  — bawaan scaffold Next.js. Boleh diganti dengan aset proyek sendiri.
- `node_modules/` berisi library yang diunduh npm. Jangan diedit.
- `.next/` adalah hasil build Next.js. Bisa dihapus kapan saja, akan dibuat lagi.
- `.env` berisi kredensial lokal Anda. **Tidak pernah dikirim ke GitHub.**
- `next-env.d.ts` dan `tsconfig.tsbuildinfo` adalah file bantu yang dibuat otomatis.

---

## 10. Alur Kerja: Dari Klik Hingga ke Database

```text
Pengguna membuka /alternatif
        │
        ▼
src/app/alternatif/page.tsx        (menentukan tampilan halaman)
        │
        ├──► src/components/ui/*    (judul, kotak penanda)
        │
        └──► src/lib/constants.ts   (data PRD yang ditampilkan sekarang)

Nanti setelah CRUD dibuat:
src/app/alternatif/page.tsx
        ▼
src/services/...                   (pengaturan akses data)
        ▼
src/lib/prisma.ts                  (koneksi Prisma)
        ▼
Supabase PostgreSQL                (tabel alternatif, kriteria, hasil)
```

Jalur login (auth) berbeda dan tidak lewat Prisma:

```text
Browser / Server  ──► utils/supabase/{client,server}.ts
                           │
                           ▼
                      @supabase/ssr
                           │
                           ▼
                    src/proxy.ts (refresh cookie)
```

---

## 11. Daftar Halaman dan Statusnya

| Halaman | Status | Yang perlu dibuat tim |
| --- | --- | --- |
| Beranda `/` | Selesai (statik) | Bisa dikembangkan kalau mau memakai data dari database. |
| Alternatif `/alternatif` | Tampilan saja | Form tambah/edit, validasi 1–5, hapus dengan konfirmasi. |
| Kriteria `/kriteria` | Selesai | Tidak ada, kecuali ada perubahan PRD. |
| Perhitungan `/perhitungan` | Referensi rumus | Tombol hitung, `src/lib/moora.ts`, tabel hasil, highlight juara. |
| Histori `/histori` | Placeholder | Ambil data `Perhitungan` dan tampilkan daftar. |
| Detail `/histori/[id]` | Placeholder | Tampilkan snapshot `HasilPerhitungan`. |

---

## 12. Kalau Mau Menambah Fitur, Taruh Di Mana?

| Kebutuhan | Tempat |
| --- | --- |
| Halaman baru | Buat folder baru di `src/app/nama-halaman/page.tsx` |
| Bagian UI yang dipakai berulang | `src/components/<domain>/` |
| Tipe data baru | `src/types/index.ts` |
| Data master / aturan dari PRD | `src/lib/constants.ts` |
| Logika hitung MOORA | `src/lib/moora.ts` (buat file ini) |
| Query ke database | `src/services/` lalu pakai `src/lib/prisma.ts` |
| Fungsi kecil pembantu | `src/utils/` |
| Endpoint API | `src/app/api/.../route.ts` |
| Perubahan tabel | `prisma/schema.prisma` + migrasi baru lewat `npm run db:migrate -- --name <nama>` |

---

## 13. Kebiasaan yang Sebaiknya Dipegang

1. **PRD adalah acuan.** Kalau ragu soal bobot, jenis kriteria, atau rumus,
   baca `prdkulinerpedia.md` — jangan menebak.
2. **Jangan ubah data asli tanpa alasan.** Lima alternatif dan lima kriteria
   sudah ditentukan. Kalau mau menambah data, lewat fitur CRUD, bukan dengan
   mengganti seed seenaknya.
3. **Hitung di server.** MOORA tidak boleh dihitung di browser saja.
4. **Presisi penuh saat hitung.** Pembulatan hanya untuk ditampilkan.
5. **Histori itu snapshot.** Jangan mengubahnya saat alternatif dihapus.
6. **Validasi dua kali.** Di form (client) dan lagi di server.
7. **Jangan taruh secret di kode.** Semua kredensial lewat `.env`.
8. **Jangan buat tombol yang tidak berfungsi.** Kalau belum siap, sebut saja
   sebagai placeholder seperti sekarang.
9. **Cek sebelum selesai.** Jalankan `npm run typecheck`, `npm run lint`,
   dan `npm run build`.
10. **Tanya sebelum push.** Commit lokal boleh, push menunggu instruksi.

---

## 14. Istilah yang Sering Muncul

| Istilah | Arti sederhana |
| --- | --- |
| App Router | Cara Next.js membuat halaman dari struktur folder. |
| Server Component | Komponen yang dijalankan di server; tidak bisa memakai `onClick`. |
| Client Component | Komponen dengan `"use client"`; boleh interaktif di browser. |
| Prisma | Penerjemah kode TypeScript menjadi query database. |
| Migration | Catatan perubahan struktur database supaya bisa dijalankan ulang. |
| Seed | Pengisi data awal. |
| Supabase | Layanan PostgreSQL yang dipakai sebagai database. |
| Pooler | "Pintu" yang membatasi jumlah koneksi ke database. Session pooler memakai port 5432. |
| RLS | Aturan keamanan di Supabase. Perlu diingat: Prisma memakai connection string penuh, jadi RLS tidak melindungi query lewat Prisma. |
| Cache Components | Fitur Next.js 16 yang menyiapkan tampilan cepat dan mengisi bagian dinamis kemudian. |

---

## 15. Masalah yang Pernah Terjadi

- **`permission denied for database postgres` (P3018)** — dulu migrasi awal
  memuat `CREATE SCHEMA IF NOT EXISTS "public"`. Supabase sudah punya schema
  `public`, jadi baris itu dihapus. Kalau pernah gagal di database Anda, hapus
  catatan migrasi lama di SQL Editor:
  `delete from _prisma_migrations where migration_name = '0001_init';`
- **`prepared statement already exists`** — biasanya karena memakai Supabase
  transaction mode (port 6543). Pakai session pooler port 5432.
- **Prisma bilang ada update 8.0.0-rc** — itu hanya pemberitahuan. Proyek sengaja
  memakai 7.10.1 yang stabil; jangan ikut upgrade ke versi RC.

---

## 16. Supabase Tetap Hidup Tanpa Bayar

Supabase Free bisa meng-pause project kalau aktivitas database terlalu sedikit
selama 7 hari. Supaya tidak perlu upgrade ke Pro, aplikasi membuat aktivitas
sendiri:

```text
Vercel Cron (1x/hari)  ─┐
                        ├─► GET /api/keep-alive ──► prisma.alternatif.count() ──► Supabase
GitHub Actions (6 jam) ─┘
```

### File yang terlibat

| File | Fungsi |
| --- | --- |
| `src/app/api/keep-alive/route.ts` | Endpoint yang menjalankan query ringan. Hanya menerima request dengan header `Bearer <CRON_SECRET>`. |
| `vercel.json` | Menjadwalkan cron harian (batas Hobby: maksimal sekali sehari). |
| `.github/workflows/keep-alive.yml` | Menjadwalkan panggilan tiap 6 jam sebagai cadangan. |
| `src/proxy.ts` | Diubah agar `/api` tidak melewati pengecekan sesi Supabase Auth — cron tidak boleh gagal hanya karena env var auth belum diisi. |

### Yang perlu diisi di dashboard (bukan di kode)

- **Vercel → Environment Variables:** `CRON_SECRET` (string acak minimal 16 karakter).
- **GitHub → Repository Secrets:** `KEEP_ALIVE_URL` (URL produksi, misal
  `https://kulinerpedia.vercel.app`) dan `CRON_SECRET` (nilai sama seperti di Vercel).

Keduanya terenkripsi di dashboard masing-masing dan **tidak pernah masuk Git**.
Nilai di `.env.example` hanya placeholder.

### Batas yang perlu diketahui

- Penjadwal hanya **mencegah** pause. Kalau project sudah di-pause, buka
  Supabase Dashboard → pilih project → **Resume project**. Setelah itu cron
  kembali berjalan.
- Cron Hobby tidak presisi sampai menit; waktunya bisa meleset dalam rentang
  jam yang ditentukan.
- Supabase menyebut "beberapa query per hari biasanya cukup", tetapi tidak
  menjanjikan 100%. Itu sebabnya ada dua penjadwal sekaligus.

---

## 17. Penutup

Kalau Anda bingung mencari sesuatu:

- Cari **aturan produk** → `prdkulinerpedia.md`
- Cari **cara menjalankan proyek** → `README.md`
- Cari **arti folder/file** → panduan ini
- Cari **konteks untuk AI agent** → `.claude/CLAUDE.md`
- Cari **data alternatif/kriteria** → `src/lib/constants.ts`

Selamat melanjutkan. Kalau ada bagian yang masih membingungkan, tulis saja di
sini supaya panduan ini makin jelas untuk orang berikutnya.
