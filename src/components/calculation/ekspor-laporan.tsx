"use client";

import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";

export function EksporLaporan({ id }: { id: number }) {
  const [format, setFormat] = useState<"xlsx" | "pdf">("xlsx");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function unduh() {
    setPending(true);
    setError("");
    try {
      const res = await fetch(`/api/ekspor/${format}/${id}`);
      if (!res.ok) throw new Error("gagal");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const tautan = document.createElement("a");
      tautan.href = url;
      tautan.download = `laporan-moora-${id}.${format}`;
      tautan.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Laporan belum bisa diunduh. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4">
      <span className="text-sm text-muted">Unduh laporan</span>
      <div className="flex items-center gap-1 rounded-lg bg-raised p-1">
        <button
          type="button"
          onClick={() => setFormat("xlsx")}
          aria-pressed={format === "xlsx"}
          className={`flex h-8 items-center gap-2 rounded-lg px-3 text-xs transition-colors ${
            format === "xlsx" ? "bg-surface text-foreground" : "text-muted hover:text-foreground"
          }`}
        >
          <FileSpreadsheet size={16} strokeWidth={1.5} />
          XLSX
        </button>
        <button
          type="button"
          onClick={() => setFormat("pdf")}
          aria-pressed={format === "pdf"}
          className={`flex h-8 items-center gap-2 rounded-lg px-3 text-xs transition-colors ${
            format === "pdf" ? "bg-surface text-foreground" : "text-muted hover:text-foreground"
          }`}
        >
          <FileText size={16} strokeWidth={1.5} />
          PDF
        </button>
      </div>
      <button
        type="button"
        onClick={unduh}
        disabled={pending}
        className="flex h-9 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        <Download size={16} strokeWidth={1.5} />
        {pending ? "Menyiapkan" : "Unduh"}
      </button>
      {error && <span className="text-sm text-negative">{error}</span>}
    </div>
  );
}
