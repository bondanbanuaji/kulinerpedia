import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { PlaceholderCard } from "@/components/ui/placeholder-card";

export const metadata: Metadata = {
  title: "Histori",
  description: "Daftar sesi perhitungan MOORA yang pernah dijalankan.",
};

export default function HistoriPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Arsip perhitungan"
        title="Histori Perhitungan"
        description="Setiap sesi perhitungan akan disimpan beserta timestamp, jumlah alternatif, dan snapshot hasil ranking."
      />

      <PlaceholderCard title="Belum ada data ditampilkan">
        Sesuai scope setup awal, halaman ini belum terhubung ke database.
        Tugas tim: ambil data dari tabel Perhitungan melalui Prisma, tampilkan
        daftar berdasarkan waktu, lalu tautkan ke halaman detail{" "}
        <code className="font-mono text-xs">/histori/[id]</code>. Detail harus
        tetap konsisten walaupun alternatif saat ini diubah atau dihapus.
      </PlaceholderCard>
    </div>
  );
}
