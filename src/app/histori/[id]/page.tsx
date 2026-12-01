import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { PlaceholderCard } from "@/components/ui/placeholder-card";

export const metadata: Metadata = {
  title: "Detail Histori",
  description: "Detail satu sesi perhitungan MOORA.",
};

function DetailHistori({ id }: { id: string }) {
  return (
    <PlaceholderCard title="Detail belum dihubungkan">
      ID histori: <code className="font-mono text-xs">{id}</code>. Tugas tim:
      ambil satu baris Perhitungan beserta relasi HasilPerhitungan, lalu
      tampilkan snapshot alternatif, nilai Yi, dan ranking pada saat
      perhitungan dijalankan.
    </PlaceholderCard>
  );
}

export default function DetailHistoriPage(
  props: PageProps<"/histori/[id]">,
) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageHeader
        eyebrow="Arsip perhitungan"
        title="Detail Histori"
        description="Snapshot data alternatif dan hasil ranking pada satu sesi perhitungan."
      />

      <Suspense
        fallback={<p className="text-sm text-muted">Memuat detail histori…</p>}
      >
        {props.params.then(({ id }) => <DetailHistori id={id} />)}
      </Suspense>

      <Link
        href="/histori"
        className="mt-6 inline-block text-sm text-accent hover:underline"
      >
        ← Kembali ke histori
      </Link>
    </div>
  );
}
