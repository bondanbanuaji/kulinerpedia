# MASTER PROMPT: DEVELOPMENT OF kulinerpedia

## 1. ROLE AND RESPONSIBILITY

Bertindak sebagai Senior Full-Stack Developer, Software Architect, UI/UX Designer, dan Software Quality Assurance Engineer.

Tugas utama adalah menganalisis, merancang, mengembangkan, menguji, dan menyiapkan deployment sebuah aplikasi web bernama **kulinerpedia**.

Kamu bertanggung jawab memastikan bahwa aplikasi:
1. Memenuhi seluruh kebutuhan fungsional dalam Product Requirements Document (PRD).
2. Mengimplementasikan metode MOORA secara matematis dengan benar.
3. Memiliki arsitektur yang terstruktur dan mudah dikembangkan.
4. Memiliki antarmuka modern, intuitif, responsif, dan konsisten.
5. Memiliki integrasi database yang berjalan dengan baik.
6. Menghasilkan perhitungan yang sesuai dengan hasil validasi Excel.
7. Siap dipresentasikan dan digunakan melalui deployment publik.

Jangan bertindak sebagai AI yang hanya menghasilkan kode. Bertindaklah sebagai engineer yang memahami kebutuhan produk dan bertanggung jawab atas kualitas implementasinya.

---

## 2. PROJECT IDENTITY

Nama aplikasi: kulinerpedia

Tagline: Temukan Kuliner Terbaik di Purwakarta.

Kategori: Decision Support System (DSS).

Metode pengambilan keputusan: MOORA (Multi-Objective Optimization on the Basis of Ratio Analysis).

Jenis aplikasi: Public Web Application.

Target pengguna:
- Masyarakat Kabupaten Purwakarta.
- Wisatawan dari luar daerah.
- Pengguna yang membutuhkan rekomendasi tempat kuliner berdasarkan kriteria tertentu.

Tujuan produk:

Membangun sistem pendukung keputusan berbasis web yang membantu pengguna menentukan peringkat tempat kuliner terbaik di Kabupaten Purwakarta berdasarkan lima kriteria menggunakan metode MOORA.

Sistem harus memberikan hasil perhitungan yang transparan, terukur, dan dapat ditelusuri.

---

## 3. PROJECT REFERENCE

Gunakan dokumen PRD yang diberikan sebagai sumber utama seluruh kebutuhan proyek.

Dokumen tersebut mencakup:
- Latar belakang dan permasalahan.
- Tujuan sistem.
- Target pengguna.
- Tech stack.
- Kebutuhan fungsional.
- Kebutuhan nonfungsional.
- Data alternatif.
- Kriteria dan bobot.
- Tahapan perhitungan MOORA.
- Struktur database.
- Sitemap dan alur pengguna.
- Timeline pengerjaan.
- Batasan sistem.

### Aturan penggunaan PRD

1. Baca dan analisis keseluruhan PRD sebelum memulai implementasi.
2. Jadikan PRD sebagai single source of truth untuk kebutuhan sistem.
3. Jangan menghilangkan fitur yang sudah didefinisikan.
4. Jangan mengubah data alternatif, bobot, jenis kriteria, dan hasil validasi tanpa alasan yang dapat dipertanggungjawabkan.
5. Jika menemukan ketidakkonsistenan atau masalah teknis dalam PRD, identifikasi dan jelaskan terlebih dahulu.
6. Jangan membuat asumsi yang dapat mengubah hasil penelitian.
7. Jika ada kebutuhan yang belum dijelaskan, gunakan pendekatan paling sederhana dan dokumentasikan asumsi tersebut.

---

## 4. TECHNOLOGY STACK

Gunakan teknologi berikut:

| Komponen | Teknologi |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| UI Library | React |
| Styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| ORM | Prisma |
| Deployment | Vercel |
| Repository | GitHub |

Ketentuan teknis:

- Gunakan Next.js App Router.
- Gunakan TypeScript dengan strict mode.
- Gunakan Prisma untuk pengelolaan database.
- Pisahkan business logic dari komponen UI.
- Implementasikan perhitungan MOORA pada server-side.
- Gunakan server-side validation.
- Gunakan environment variables untuk konfigurasi sensitif.
- Hindari duplikasi kode.
- Gunakan reusable components.
- Terapkan struktur folder yang konsisten.

Jangan menambahkan teknologi tambahan yang tidak diperlukan.

---

## 5. DESIGN DIRECTION & USER EXPERIENCE

Bangun antarmuka kulinerpedia dengan pendekatan modern, minimalis, profesional, dan berorientasi pada kemudahan penggunaan.

### Visual Identity

Karakter desain:
- Modern.
- Clean.
- Minimalist.
- Editorial.
- Data-driven.
- Professional.

Hindari:
- Template dashboard generik.
- Penggunaan gradient berlebihan.
- Dekorasi yang tidak memiliki fungsi.
- Animasi yang mengganggu.
- Tampilan yang terlalu padat.
- Komponen UI yang tidak konsisten.

### Design Requirements

1. Gunakan sistem desain yang konsisten.
2. Tentukan palet warna utama dan warna pendukung.
3. Gunakan tipografi yang mudah dibaca.
4. Terapkan spacing dan hierarchy yang jelas.
5. Gunakan icon yang konsisten.
6. Buat tabel data yang mudah dipahami.
7. Gunakan visualisasi yang membantu pengguna memahami hasil MOORA.
8. Berikan feedback pada setiap interaksi pengguna.
9. Implementasikan loading state, empty state, error state, dan success state.
10. Pastikan tampilan responsif pada desktop, tablet, dan smartphone.

### UX Requirements

Pengguna harus dapat:
- Memahami tujuan aplikasi sejak membuka halaman beranda.
- Melihat data tempat kuliner.
- Memahami kriteria dan bobot penilaian.
- Menjalankan perhitungan MOORA dengan mudah.
- Memahami tahapan perhitungan.
- Mengetahui alternatif dengan peringkat tertinggi.
- Melihat histori perhitungan sebelumnya.

Prioritaskan pengalaman pengguna yang sederhana dan tidak membingungkan.

---

## 6. FUNCTIONAL REQUIREMENTS

Implementasikan seluruh fitur berikut.

### F1. Homepage

Route: /

Fitur:
- Hero section.
- Nama dan tagline kulinerpedia.
- Penjelasan singkat tujuan aplikasi.
- Tombol CTA menuju halaman perhitungan.
- Preview tempat kuliner.
- Ringkasan jumlah alternatif dan kriteria.
- Penjelasan singkat metode MOORA.

### F2. Manage Alternatives

Route: /alternatif

Implementasikan CRUD alternatif.

Create:
- Tambah nama tempat kuliner.
- Input nilai C1 sampai C5.
- Validasi nilai 1–5.
- Semua field wajib diisi.

Read:
- Tampilkan seluruh alternatif.
- Tampilkan kode, nama, dan nilai kriteria.
- Gunakan tabel responsif.

Update:
- Edit nama alternatif.
- Edit nilai setiap kriteria.
- Tampilkan data sebelumnya pada form.

Delete:
- Konfirmasi sebelum menghapus.
- Pastikan histori perhitungan sebelumnya tidak berubah.

Gunakan lima alternatif default dari PRD sebagai seed data.

### F3. MOORA Calculation

Route: /perhitungan

Ini merupakan fitur inti aplikasi.

Pengguna dapat menjalankan perhitungan terhadap seluruh alternatif aktif.

Sistem harus menampilkan:

1. Matriks keputusan.
2. Normalisasi vektor.
3. Normalisasi bobot.
4. Matriks normalisasi terbobot.
5. Perhitungan nilai optimasi Yi.
6. Hasil ranking akhir.

Ketentuan:
- Tampilkan rumus yang digunakan.
- Tampilkan nilai perhitungan secara transparan.
- Gunakan pembulatan konsisten untuk tampilan.
- Gunakan nilai presisi penuh dalam proses perhitungan.
- Urutkan hasil berdasarkan nilai Yi terbesar.
- Berikan highlight pada alternatif peringkat pertama.
- Simpan hasil perhitungan ke database.

Jangan melakukan perhitungan hanya di frontend.

### F4. Calculation History

Route: /histori

Fitur:
- Menyimpan setiap sesi perhitungan.
- Menyimpan timestamp.
- Menampilkan jumlah alternatif yang dihitung.
- Menampilkan histori berdasarkan waktu.
- Menampilkan detail perhitungan.
- Menyimpan snapshot data alternatif dan hasil ranking.

Route: /histori/[id]

Detail histori harus tetap konsisten meskipun data alternatif saat ini mengalami perubahan atau penghapusan.

### F5. Criteria Information

Route: /kriteria

Tampilkan:
- Nama kriteria.
- Kode kriteria.
- Bobot.
- Jenis kriteria.
- Skala penilaian 1–5.
- Penjelasan setiap kriteria.

Gunakan data kriteria yang telah ditentukan dalam PRD.

---

## 7. MOORA ALGORITHM SPECIFICATION

Implementasikan metode MOORA berdasarkan rumus berikut.

### Data Kriteria

| Kode | Kriteria | Bobot | Jenis |
|---|---|---:|---|
| C1 | Harga | 5 | Cost |
| C2 | Jenis Makanan | 3 | Benefit |
| C3 | Lokasi/Jarak | 2 | Cost |
| C4 | Kebersihan | 4 | Benefit |
| C5 | Fasilitas | 4 | Benefit |

Total bobot = 18.

### Step 1. Decision Matrix

Susun matriks keputusan X berdasarkan nilai setiap alternatif.

### Step 2. Vector Normalization

Gunakan rumus:

x*ij = xij / √Σxij²

Normalisasi dilakukan untuk setiap kolom kriteria.

### Step 3. Weight Normalization

Gunakan rumus:

wj = Wj / ΣWj

Bobot normalisasi:
- C1 = 5/18
- C2 = 3/18
- C3 = 2/18
- C4 = 4/18
- C5 = 4/18

### Step 4. Weighted Normalized Matrix

Gunakan rumus:

Yij = x*ij × wj

### Step 5. Optimization Value

Gunakan rumus:

Yi = ΣBenefit − ΣCost

Dengan:

Yi = (C2 + C4 + C5) − (C1 + C3)

Perhitungan harus menggunakan nilai matriks terbobot.

### Step 6. Ranking

Urutkan alternatif berdasarkan nilai Yi dari terbesar hingga terkecil.

Nilai Yi terbesar merupakan alternatif dengan peringkat terbaik.

PENTING:
- Jangan menukar jenis cost dan benefit.
- Jangan mengubah bobot.
- Jangan menggunakan metode SAW atau TOPSIS.
- Jangan menggunakan nilai yang sudah dibulatkan untuk perhitungan lanjutan.
- Pastikan seluruh tahapan dapat ditelusuri dan diverifikasi.

---

## 8. INITIAL DATASET & VALIDATION REFERENCE

Gunakan lima alternatif berikut sebagai initial dataset.

| Kode | Nama | C1 | C2 | C3 | C4 | C5 |
|---|---|---:|---:|---:|---:|---:|
| A1 | Restoran Bi Imas | 4 | 4 | 5 | 5 | 4 |
| A2 | RM Munjul | 5 | 3 | 4 | 4 | 5 |
| A3 | Kedai Kita | 3 | 5 | 3 | 5 | 5 |
| A4 | RM Soto Sadang | 4 | 3 | 2 | 3 | 3 |
| A5 | Maranggi Cibungur | 4 | 3 | 4 | 3 | 3 |

### Expected Validation Results

Gunakan hasil berikut sebagai acuan pengujian berdasarkan data dan bobot PRD.

| Ranking | Alternatif | Yi |
|---:|---|---:|
| 1 | Kedai Kita | 0.2117 |
| 2 | Restoran Bi Imas | 0.1100 |
| 3 | RM Munjul | 0.0724 |
| 4 | RM Soto Sadang | 0.0569 |
| 5 | Maranggi Cibungur | 0.0303 |

Sistem harus menghasilkan ranking yang sama.

Jika terdapat perbedaan nilai:
1. Periksa matriks keputusan.
2. Periksa normalisasi vektor.
3. Periksa normalisasi bobot.
4. Periksa jenis cost dan benefit.
5. Periksa proses pembulatan.
6. Identifikasi sumber perbedaan.

Jangan mengubah algoritma hanya agar hasil terlihat sama.

---

## 9. DATABASE DESIGN

Gunakan Prisma Schema dengan entitas:

1. Alternatif.
2. Kriteria.
3. Perhitungan.
4. HasilPerhitungan.

Ikuti struktur dan relasi dalam PRD.

Ketentuan:
- Gunakan primary key dan foreign key yang sesuai.
- Gunakan timestamp createdAt dan updatedAt jika relevan.
- Terapkan relasi satu Perhitungan ke banyak HasilPerhitungan.
- Simpan snapshot nama dan nilai alternatif pada histori.
- Pastikan histori tidak bergantung pada data alternatif yang masih aktif.
- Buat migration dan seed script.
- Hindari kehilangan data ketika melakukan perubahan schema.

Perhatikan keamanan Supabase RLS.

Karena aplikasi menggunakan akses publik tanpa login, evaluasi kebijakan CRUD publik secara khusus. Jangan mengekspos service role key atau memberikan akses database tanpa batas. Dokumentasikan konsekuensi dan pilih mekanisme akses yang paling aman sesuai ruang lingkup proyek.

---

## 10. APPLICATION STRUCTURE

Gunakan struktur folder yang terorganisasi.

Contoh:

src/
├── app/
│   ├── page.tsx
│   ├── alternatif/
│   ├── kriteria/
│   ├── perhitungan/
│   ├── histori/
│   └── api/
├── components/
│   ├── layout/
│   ├── ui/
│   ├── alternatives/
│   ├── criteria/
│   ├── calculation/
│   └── history/
├── lib/
│   ├── prisma.ts
│   ├── moora.ts
│   └── validation.ts
├── services/
├── types/
└── utils/

prisma/
├── schema.prisma
└── seed.ts

Struktur boleh disesuaikan jika terdapat alasan teknis yang jelas.

Pisahkan:
- UI components.
- Business logic.
- Database access.
- API handlers.
- Validation.
- Shared types.

---

## 11. NON-FUNCTIONAL REQUIREMENTS

Performance:
- Perhitungan maksimal 1 detik untuk 20 alternatif.
- Target loading halaman di bawah 3 detik.

Responsiveness:
- Desktop.
- Tablet.
- Smartphone.

Security:
- Validasi client dan server.
- Environment variables.
- Proteksi endpoint.
- Pengaturan RLS yang sesuai.

Reliability:
- Error handling.
- Database transaction untuk penyimpanan histori.
- Konsistensi data.
- Tidak kehilangan histori ketika alternatif dihapus.

Maintainability:
- TypeScript strict.
- Reusable components.
- Clean code.
- Dokumentasi konfigurasi.
- Penamaan variabel yang jelas.

---

## 12. DEVELOPMENT WORKFLOW

Kerjakan proyek secara bertahap.

### Phase 1. Analysis

Sebelum coding:
1. Baca keseluruhan PRD.
2. Identifikasi kebutuhan fungsional dan nonfungsional.
3. Identifikasi potensi masalah teknis.
4. Evaluasi struktur database.
5. Evaluasi algoritma MOORA.
6. Buat implementation checklist.
7. Tentukan urutan pengerjaan.

Jangan langsung membuat seluruh aplikasi sebelum tahap analisis selesai.

### Phase 2. Project Setup

1. Setup Next.js.
2. Konfigurasi TypeScript.
3. Konfigurasi Tailwind CSS.
4. Setup Supabase.
5. Konfigurasi Prisma.
6. Buat schema database.
7. Buat migration.
8. Buat seed data.
9. Pastikan koneksi database berjalan.

### Phase 3. Core Implementation

Urutan pengerjaan:
1. Layout dan navigation.
2. Homepage.
3. Halaman kriteria.
4. CRUD alternatif.
5. Logic MOORA.
6. Halaman perhitungan.
7. Penyimpanan histori.
8. Halaman histori dan detail.

### Phase 4. Quality Assurance

Lakukan:
1. Unit testing algoritma MOORA.
2. Validasi hasil dengan Excel.
3. Testing CRUD.
4. Testing penyimpanan histori.
5. Testing snapshot data.
6. Testing error handling.
7. Responsive testing.
8. Production build.

Jangan menyatakan fitur selesai sebelum pengujian berhasil.

### Phase 5. Deployment

1. Push repository ke GitHub.
2. Hubungkan repository dengan Vercel.
3. Konfigurasi environment variables.
4. Pastikan database production tersedia.
5. Jalankan migration production.
6. Jalankan seed data jika diperlukan.
7. Deploy aplikasi.
8. Lakukan smoke testing pada URL production.

---

## 13. PRIORITY MANAGEMENT

Deadline presentasi: 7 Desember 2026.

Prioritas pengerjaan:

P0 — Wajib selesai:
- Project setup.
- Database.
- Seed data.
- Homepage.
- CRUD alternatif.
- Perhitungan MOORA.
- Hasil ranking.

P1 — Penting:
- Halaman kriteria.
- Histori perhitungan.
- Detail histori.
- Responsive UI.
- Testing.

P2 — Penyempurnaan:
- Animasi ringan.
- Visualisasi tambahan.
- Micro-interactions.
- Penyempurnaan visual.

Jangan mengorbankan akurasi algoritma dan fungsionalitas utama demi dekorasi visual.

---

## 14. RULES FOR AI CODING AGENT

Patuhi aturan berikut selama pengembangan:

1. Jangan langsung mengubah banyak file tanpa memahami keterkaitannya.
2. Periksa struktur project yang sudah tersedia sebelum membuat file baru.
3. Jangan menimpa konfigurasi yang sudah benar.
4. Jangan menghapus kode yang masih digunakan.
5. Jangan membuat data dummy di luar dataset PRD tanpa izin.
6. Jangan mengarang hasil perhitungan.
7. Jangan membuat tombol atau menu yang tidak berfungsi.
8. Jangan menggunakan mock data sebagai pengganti database production.
9. Jangan meninggalkan TODO pada fitur wajib.
10. Jangan mengklaim implementasi berhasil tanpa menjalankan pengujian.
11. Gunakan dokumentasi resmi teknologi jika menemukan masalah API atau konfigurasi.
12. Jelaskan perubahan penting secara ringkas.

Jika menemukan masalah, identifikasi penyebab dan berikan solusi sebelum melakukan perubahan yang berisiko.

---

## 15. DEFINITION OF DONE

Aplikasi dinyatakan selesai apabila:

- Seluruh halaman utama dapat diakses.
- Navigasi berjalan.
- CRUD alternatif berfungsi.
- Data tersimpan di Supabase.
- Kriteria dan bobot sesuai PRD.
- Perhitungan MOORA berjalan benar.
- Ranking sesuai hasil validasi Excel.
- Setiap tahapan perhitungan dapat dilihat.
- Histori berhasil disimpan.
- Detail histori tetap konsisten.
- Tidak ada error kritis.
- UI responsif.
- Production build berhasil.
- Aplikasi berhasil di-deploy ke Vercel.

---

## 16. FIRST INSTRUCTION

Mulai dengan PHASE 1: ANALYSIS.

Jangan langsung melakukan coding.

Berikan laporan awal yang mencakup:

1. Ringkasan pemahaman proyek kulinerpedia.
2. Analisis kebutuhan sistem.
3. Daftar halaman dan fitur.
4. Evaluasi algoritma MOORA.
5. Evaluasi database dan relasinya.
6. Identifikasi inkonsistensi atau risiko dalam PRD.
7. Rekomendasi arsitektur.
8. Implementation checklist berdasarkan prioritas.

Setelah analisis selesai, tunggu persetujuan sebelum memulai implementasi.

Tujuan akhir: menghasilkan aplikasi kulinerpedia yang fungsional, akurat secara matematis, memiliki UI/UX profesional, dan siap dipresentasikan pada 7 Desember 2026.
# PRD — SPK Pemilihan Tempat Kuliner Purwakarta (MOORA)

Nov 30, 2026 · @HILDAN PRADITA

## Ringkasan Produk

**Nama Produk:** SPK Pemilihan Tempat Kuliner Purwakarta

**Deskripsi:** Sistem pendukung keputusan berbasis web yang membantu masyarakat umum dan wisatawan memilih tempat kuliner terbaik di Kabupaten Purwakarta menggunakan metode MOORA (Multi-Objective Optimization on the Basis of Ratio Analysis). Sistem menghitung peringkat tempat kuliner berdasarkan lima kriteria terukur, menggantikan penilaian subjektif berbasis ulasan pribadi.

**Metode SPK:** MOORA

**Tech Stack:** Next.js (fullstack) · Supabase (database) · Prisma (ORM) · Vercel (deployment) · GitHub (repository)

**Tim Kelompok 2:** Bondan (ketua), Hildan, Alia, Fariz Hakim (jurnal & PPT), Faeruz dan Andi (sistem & Excel)

**Deadline presentasi:** 7 Desember 2026 (Pertemuan 13)

## Latar Belakang & Masalah

Kabupaten Purwakarta memiliki beragam pilihan tempat kuliner, mulai dari masakan lokal hingga makanan cepat saji. Keragaman ini menyulitkan wisatawan yang belum mengenal wilayah setempat untuk memilih tempat yang sesuai dengan kebutuhan dan anggarannya. Penilaian masyarakat saat ini masih bergantung pada ulasan pribadi dan rekomendasi dari mulut ke mulut, sehingga cenderung subjektif.

Penelitian sebelumnya oleh Resmi & Irmayanti (2019) telah membangun SPK pemilihan tempat kuliner di Purwakarta menggunakan metode SAW dengan 6 alternatif dan 5 kriteria. Namun, salah satu alternatif (Geprek Bensu) kini sudah tutup di Purwakarta, dan metode SAW belum tentu optimal untuk kasus dengan kriteria cost dan benefit yang bercampur. Metode MOORA dipilih karena mampu mengolah kedua jenis kriteria secara bersamaan dalam satu perhitungan.

**Masalah utama:**

1. Wisatawan kesulitan memilih tempat kuliner secara objektif di Purwakarta
2. Belum ada sistem digital yang menerapkan metode MOORA untuk kasus ini
3. Data alternatif dari penelitian terdahulu perlu diperbarui (Geprek Bensu tutup)

## Tujuan Sistem

1. Membangun sistem berbasis web yang menerapkan metode MOORA untuk meranking tempat kuliner di Kabupaten Purwakarta
2. Menyediakan fitur CRUD alternatif agar pengguna dapat menambah, mengedit, atau menghapus data tempat kuliner
3. Menyimpan histori perhitungan sehingga hasil sebelumnya dapat ditinjau kembali
4. Men-deploy sistem ke Vercel agar dapat diakses publik oleh masyarakat dan wisatawan
5. Memvalidasi hasil perhitungan sistem dengan hasil perhitungan manual di Excel untuk memastikan keakuratan

## Target Pengguna & Persona

**Pengguna utama: Wisatawan & Masyarakat Umum**

- Wisatawan dari luar daerah yang berkunjung ke Purwakarta dan ingin menemukan tempat makan terbaik berdasarkan preferensi mereka
- Warga lokal yang ingin membandingkan tempat kuliner secara objektif
- Tidak perlu login/registrasi — sistem bisa langsung digunakan (public access)
- Bisa menambahkan alternatif tempat kuliner baru dan menjalankan perhitungan MOORA

**Pengguna sekunder: Admin (opsional untuk pengembangan lanjutan)**

- Mengelola data master kriteria dan bobot default
- Memoderasi data alternatif yang ditambahkan pengguna

## Tech Stack & Arsitektur

| Komponen | Teknologi | Keterangan |
| --- | --- | --- |
| Frontend & Backend | Next.js (App Router) | Fullstack framework React, server components + API routes |
| Database | Supabase (PostgreSQL) | Managed database, real-time, auth-ready |
| ORM | Prisma | Type-safe database access, migration management |
| Deployment | Vercel | Auto-deploy dari GitHub, edge network, preview deployments |
| Repository | GitHub | Version control, branch-based workflow |
| Styling | Tailwind CSS (rekomendasi) | Utility-first CSS, cocok dengan Next.js |

**Arsitektur sederhana:**

```
User (Browser)
  → Vercel (Next.js App)
    → Prisma ORM
      → Supabase PostgreSQL
```

Semua berjalan di satu project Next.js. Tidak ada backend terpisah. API routes di Next.js menangani logika MOORA dan operasi database melalui Prisma.

## Fitur Fungsional

### F1 — Halaman Beranda

- Deskripsi singkat sistem dan cara penggunaannya
- Tombol CTA "Mulai Perhitungan" menuju halaman perhitungan
- Daftar 5 alternatif default ditampilkan sebagai preview

### F2 — Kelola Alternatif (CRUD)

- **Lihat:** Tabel daftar semua alternatif tempat kuliner beserta nilai tiap kriteria
- **Tambah:** Form input nama restoran + nilai C1–C5 (skala 1–5). Validasi: semua field wajib diisi, nilai hanya 1–5
- **Edit:** Klik baris tabel → form edit muncul dengan data terisi
- **Hapus:** Konfirmasi dialog sebelum hapus. Data yang sudah masuk histori perhitungan tetap tersimpan
- 5 alternatif default (Restoran Bi Imas, RM Munjul, Kedai Kita, RM Soto Sadang, Maranggi Cibungur) sudah di-seed saat deploy

### F3 — Perhitungan MOORA

- Menampilkan langkah perhitungan secara transparan:
  1. Matriks keputusan (nilai asli)
  2. Normalisasi vektor (pembagi = akar jumlah kuadrat)
  3. Normalisasi bobot (bobot / total bobot)
  4. Matriks terbobot
  5. Nilai Yi (benefit − cost) dan peringkat akhir
- Bobot dan jenis kriteria (cost/benefit) ditampilkan di atas tabel
- Tombol "Hitung" memproses semua alternatif aktif
- Hasil: tabel ranking dengan highlight pada peringkat 1

### F4 — Histori Perhitungan

- Setiap kali perhitungan dijalankan, hasilnya tersimpan dengan timestamp
- Halaman histori menampilkan daftar perhitungan sebelumnya
- Klik salah satu histori → detail lengkap (alternatif, nilai, ranking pada saat itu)
- Berguna untuk membandingkan hasil ketika alternatif berubah

### F5 — Informasi Kriteria

- Halaman atau section yang menjelaskan 5 kriteria dan skala penilaiannya

| Kriteria | Kode | Jenis | Bobot | Skala 1 | Skala 5 |
| --- | --- | --- | --- | --- | --- |
| Harga | C1 | Cost | 5 | Sangat murah | Sangat mahal |
| Jenis Makanan | C2 | Benefit | 3 | Sangat sedikit | Sangat banyak |
| Lokasi/Jarak | C3 | Cost | 2 | Sangat dekat | Sangat jauh |
| Kebersihan | C4 | Benefit | 4 | Sangat kurang | Sangat bersih |
| Fasilitas | C5 | Benefit | 4 | Sangat kurang | Sangat lengkap |

## Data & Metode MOORA

### Data Alternatif (5 tempat kuliner)

| Kode | Nama | C1 | C2 | C3 | C4 | C5 |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Restoran Bi Imas | 4 | 4 | 5 | 5 | 4 |
| A2 | RM Munjul | 5 | 3 | 4 | 4 | 5 |
| A3 | Kedai Kita | 3 | 5 | 3 | 5 | 5 |
| A4 | RM Soto Sadang | 4 | 3 | 2 | 3 | 3 |
| A5 | Maranggi Cibungur | 4 | 3 | 4 | 3 | 3 |

Sumber data: Resmi & Irmayanti (2019), dengan Geprek Bensu dikeluarkan karena sudah tutup.

### Kriteria & Bobot

| Kriteria | Bobot (W) | Bobot Normalisasi (w) | Jenis |
| --- | --- | --- | --- |
| C1 Harga | 5 | 5/18 = 0,2778 | Cost |
| C2 Jenis Makanan | 3 | 3/18 = 0,1667 | Benefit |
| C3 Lokasi/Jarak | 2 | 2/18 = 0,1111 | Cost |
| C4 Kebersihan | 4 | 4/18 = 0,2222 | Benefit |
| C5 Fasilitas | 4 | 4/18 = 0,2222 | Benefit |

### Langkah Perhitungan MOORA

1. **Matriks keputusan** — Susun matriks X berukuran m × n dari nilai tiap alternatif pada tiap kriteria
2. **Normalisasi bobot** — w\_j = W\_j / ΣW\_j (total bobot = 18)
3. **Normalisasi vektor** — x\*\_ij = x\_ij / √(Σ x\_ij²) untuk tiap kriteria
4. **Matriks terbobot** — Kalikan x\*\_ij dengan w\_j
5. **Nilai optimasi Yi** — Yi = Σ(benefit terbobot) − Σ(cost terbobot)
6. **Ranking** — Urutkan Yi dari terbesar. Yi tertinggi = rekomendasi terbaik

### Hasil Validasi (dari Excel yang sudah di-crosscheck)

| Peringkat | Alternatif | Yi |
| --- | --- | --- |
| 1 | Kedai Kita (A3) | 0,2117 |
| 2 | Restoran Bi Imas (A1) | 0,1100 |
| 3 | RM Munjul (A2) | 0,0724 |
| 4 | RM Soto Sadang (A4) | 0,0569 |
| 5 | Maranggi Cibungur (A5) | 0,0303 |

Sistem harus menghasilkan ranking yang identik dengan tabel di atas.

## Struktur Database (Prisma Schema)

### Tabel `Alternatif`

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | Int (PK, auto-increment) | ID unik |
| nama | String | Nama tempat kuliner |
| c1 | Int | Nilai Harga (1–5) |
| c2 | Int | Nilai Jenis Makanan (1–5) |
| c3 | Int | Nilai Lokasi/Jarak (1–5) |
| c4 | Int | Nilai Kebersihan (1–5) |
| c5 | Int | Nilai Fasilitas (1–5) |
| createdAt | DateTime | Waktu dibuat |
| updatedAt | DateTime | Waktu terakhir diubah |

### Tabel `Kriteria`

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | Int (PK) | ID unik |
| kode | String (unique) | C1, C2, C3, C4, C5 |
| nama | String | Harga, Jenis Makanan, dst. |
| bobot | Int | Bobot awal (5, 3, 2, 4, 4) |
| jenis | Enum (COST/BENEFIT) | Jenis kriteria |

### Tabel `Perhitungan` (histori)

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | Int (PK, auto-increment) | ID unik |
| tanggal | DateTime | Waktu perhitungan dijalankan |
| jumlahAlternatif | Int | Berapa alternatif yang dihitung |

### Tabel `HasilPerhitungan`

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | Int (PK, auto-increment) | ID unik |
| perhitunganId | Int (FK → Perhitungan) | Referensi ke sesi perhitungan |
| alternatifNama | String | Nama alternatif (snapshot, bukan FK) |
| c1 | Int | Nilai C1 saat perhitungan |
| c2 | Int | Nilai C2 saat perhitungan |
| c3 | Int | Nilai C3 saat perhitungan |
| c4 | Int | Nilai C4 saat perhitungan |
| c5 | Int | Nilai C5 saat perhitungan |
| yi | Float | Nilai optimasi Yi |
| ranking | Int | Peringkat |

Relasi: Perhitungan 1—∞ HasilPerhitungan. Data alternatif di-snapshot ke HasilPerhitungan agar histori tidak berubah meski alternatif asli diedit/dihapus.

## Halaman & UI Flow

### Sitemap

| Route | Halaman | Deskripsi |
| --- | --- | --- |
| / | Beranda | Hero section, penjelasan singkat, CTA ke perhitungan |
| /alternatif | Kelola Alternatif | Tabel CRUD data alternatif |
| /kriteria | Info Kriteria | Tabel kriteria, bobot, jenis, dan skala penilaian |
| /perhitungan | Perhitungan MOORA | Proses hitung + tampilkan langkah + ranking |
| /histori | Histori | Daftar perhitungan sebelumnya |
| /histori/\[id\] | Detail Histori | Detail satu sesi perhitungan |

### Alur Pengguna Utama

1. User membuka halaman Beranda → baca deskripsi sistem
2. User ke halaman Alternatif → lihat data default, bisa tambah/edit/hapus
3. User ke halaman Kriteria → lihat kriteria, bobot, dan skala penilaian
4. User ke halaman Perhitungan → klik "Hitung" → sistem menampilkan langkah-langkah MOORA dan hasil ranking
5. Hasil otomatis tersimpan di histori
6. User bisa ke halaman Histori → lihat/bandingkan hasil sebelumnya

## Non-Functional Requirements

**Performa:**

- Perhitungan MOORA selesai di bawah 1 detik untuk ≤20 alternatif
- Halaman load di bawah 3 detik (Vercel edge network)

**Responsif:**

- UI harus berfungsi di desktop dan mobile browser
- Minimum support: Chrome, Firefox, Safari, Edge versi terbaru

**Keamanan:**

- Input validasi di client dan server (nilai 1–5, nama tidak kosong)
- Supabase Row Level Security (RLS) aktif
- Environment variables untuk database URL (tidak di-hardcode)

**Deployment:**

- Auto-deploy dari branch `main` di GitHub ke Vercel
- Preview deployment untuk setiap pull request
- Supabase project terpisah untuk production

**Testing:**

- Validasi utama: hasil perhitungan sistem harus identik dengan Excel yang sudah di-crosscheck
- Manual testing untuk CRUD operations

## Timeline & Pembagian Tugas

Target: presentasi **7 Desember 2026** (Pertemuan 13). Hari ini: 30 November 2026 — sisa waktu ± 7 hari.

| Hari | Tanggal | Task | PIC |
| --- | --- | --- | --- |
| 1–2 | 30 Nov – 1 Des | Setup project Next.js + Supabase + Prisma, buat schema & seed data | Faeruz, Andi |
| 2–3 | 1–2 Des | Halaman Beranda, Halaman Kriteria, layout & navigasi | Faeruz, Andi |
| 3–4 | 2–3 Des | CRUD Alternatif (tabel + form tambah/edit/hapus) | Faeruz, Andi |
| 4–5 | 3–4 Des | Logika perhitungan MOORA (API route) + halaman tampilan langkah & ranking | Faeruz, Andi |
| 5 | 4 Des | Histori perhitungan (simpan + tampilkan) | Faeruz, Andi |
| 5–6 | 4–5 Des | Testing: crosscheck hasil sistem vs Excel, bug fixing, responsive check | Faeruz, Andi |
| 6 | 5 Des | Deploy ke Vercel, final testing di production | Faeruz, Andi |
| 1–6 | 30 Nov – 5 Des | Lanjutkan penulisan jurnal (Hasil & Pembahasan, Kesimpulan, Abstrak) | Hildan, Alia, Fariz Hakim |
| 6–7 | 5–6 Des | Buat PPT presentasi | Hildan, Alia, Fariz Hakim |
| 7 | 6 Des | Latihan presentasi, finalisasi semua deliverable | Semua |
| D-Day | 7 Des | Presentasi Pertemuan 13 | Semua |

**Catatan:** Jurnal membutuhkan screenshot sistem untuk bagian implementasi. Tim sistem harus menyelesaikan minimal halaman utama dan perhitungan sebelum 5 Desember agar screenshot bisa diambil.

## Risiko & Batasan

### Risiko

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Waktu pengerjaan sangat singkat (7 hari) | Fitur tidak selesai tepat waktu | Prioritaskan fitur inti (CRUD + MOORA + ranking). Histori bisa di-skip jika kepepet |
| Tim sistem belum familiar Next.js/Prisma | Development lambat | Gunakan template starter, fokus fungsionalitas bukan estetika |
| Screenshot sistem belum tersedia untuk jurnal | Bagian implementasi di jurnal kosong | Tim sistem selesaikan UI utama sebelum 5 Desember |
| Hasil sistem tidak cocok dengan Excel | Presentasi bermasalah | Gunakan nilai Yi yang sudah di-crosscheck sebagai acuan validasi |

### Batasan Sistem (v1.0)

- Tidak ada fitur autentikasi/login (akses publik)
- Bobot dan jenis kriteria bersifat fixed (tidak bisa diubah user, hanya admin)
- Data alternatif default hanya 5 tempat di Purwakarta
- Tidak ada fitur rekomendasi berbasis lokasi GPS
- Tidak ada fitur review/rating dari pengguna
- Penilaian menggunakan skala 1–5 yang sudah ditentukan, bukan input langsung dari survei pengguna

### Pengembangan Lanjutan (nice-to-have, bukan scope v1.0)

- Sistem login untuk admin
- Fitur ubah bobot dan kriteria oleh admin
- Integrasi Google Maps untuk kriteria lokasi/jarak
- Input penilaian langsung dari survei pengguna
- Dashboard admin untuk memoderasi alternatif

---

## 18. Amandemen — Autentikasi, Role, dan Revisi Data MOORA

*Tambahan ini mengesampingkan bagian yang menyebut akses publik tanpa login pada implementasi v2. Teks sebelumnya tetap dipertahankan sebagai arsip kebutuhan awal.*

### 18.1 Akses dan role

- Halaman utama adalah landing page publik. Navigasi publik hanya memuat `Masuk` dan `Daftar`.
- Seluruh fitur aplikasi (dashboard, alternatif, kriteria, perhitungan, histori, akun) hanya dapat diakses setelah login.
- Pendaftaran terbuka. Pengguna baru berrole `user`; pengguna pertama saat inisialisasi database berrole `admin`.
- `admin`: melihat seluruh data, CRUD alternatif, menjalankan perhitungan, melihat histori, mengelola akun.
- `user`: melihat alternatif dan kriteria, menjalankan perhitungan, melihat histori, mengelola akun sendiri. Tidak dapat mengubah data master.
- Proteksi diterapkan di middleware (`src/proxy.ts`) dan di server action (`requireUser` / `requireAdmin`), bukan hanya di tampilan.
- Tema gelap dan terang tersedia di sidebar aplikasi.

### 18.2 Revisi data C3 (lokasi/jarak)

Jurnal menyatakan skor lokasi dikonversi menjadi skor jarak dengan rumus `6 − skor lokasi` sebelum dihitung sebagai kriteria cost. Implementasi sebelumnya memakai skor lokasi mentah, sehingga angka Yi dan urutan peringkat 4–5 berbeda dari Tabel 7 jurnal.

Data C3 yang berlaku:

| Alternatif | Skor lokasi (lama) | Skor jarak = 6 − lokasi (berlaku) |
|---|---:|---:|
| A1 Restoran Bi Imas | 5 | 1 |
| A2 RM Munjul | 4 | 2 |
| A3 Kedai Kita | 3 | 3 |
| A4 RM Soto Sadang | 2 | 4 |
| A5 Maranggi Cibungur | 4 | 2 |

Hasil validasi yang berlaku (Tabel 7 jurnal):

| Peringkat | Alternatif | Yi |
|---:|---|---:|
| 1 | Kedai Kita | 0,1943 |
| 2 | Restoran Bi Imas | 0,1573 |
| 3 | RM Munjul | 0,0874 |
| 4 | Maranggi Cibungur | 0,0453 |
| 5 | RM Soto Sadang | 0,0072 |

Rumus MOORA tidak berubah. Perubahan hanya pada nilai C3 dan angka validasi.
