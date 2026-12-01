import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { PlaceholderCard } from "@/components/ui/placeholder-card";
import { ALTERNATIF } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Alternatif",
  description: "Kelola data tempat kuliner yang menjadi alternatif penilaian.",
};

export default function AlternatifPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Data master"
        title="Kelola Alternatif"
        description="Daftar tempat kuliner di Kabupaten Purwakarta beserta nilai tiap kriteria pada skala 1–5."
      />

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border bg-[#faf9f7] text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Kode</th>
                <th className="px-4 py-3 font-medium">Nama tempat kuliner</th>
                <th className="px-4 py-3 font-medium">C1</th>
                <th className="px-4 py-3 font-medium">C2</th>
                <th className="px-4 py-3 font-medium">C3</th>
                <th className="px-4 py-3 font-medium">C4</th>
                <th className="px-4 py-3 font-medium">C5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ALTERNATIF.map((alternatif) => (
                <tr key={alternatif.kode}>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {alternatif.kode}
                  </td>
                  <td className="px-4 py-3 font-medium">{alternatif.nama}</td>
                  <td className="px-4 py-3">{alternatif.c1}</td>
                  <td className="px-4 py-3">{alternatif.c2}</td>
                  <td className="px-4 py-3">{alternatif.c3}</td>
                  <td className="px-4 py-3">{alternatif.c4}</td>
                  <td className="px-4 py-3">{alternatif.c5}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6">
        <PlaceholderCard title="Dilanjutkan oleh tim">
          Tampilan di atas masih memakai data statis dari PRD. Tugas tim:
          menghubungkan tabel ke Prisma, membuat form tambah/edit dengan
          validasi nilai 1–5 di client dan server, serta konfirmasi sebelum
          menghapus. Histori perhitungan tidak boleh berubah saat alternatif
          dihapus.
        </PlaceholderCard>
      </div>
    </div>
  );
}
