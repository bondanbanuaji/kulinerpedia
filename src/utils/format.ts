/** Format angka gaya Indonesia (koma desimal). Pembulatan hanya untuk tampilan. */
export function angka(nilai: number, desimal = 4): string {
  return nilai.toLocaleString("id-ID", {
    minimumFractionDigits: desimal,
    maximumFractionDigits: desimal,
  });
}

/** Tanggal & jam WIB, konsisten di server Vercel (UTC) maupun lokal. */
export function tanggalWib(tanggal: Date): string {
  return (
    tanggal.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB"
  );
}