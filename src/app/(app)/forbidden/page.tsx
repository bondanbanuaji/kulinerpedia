import Link from "next/link";

export const instant = false;

export default function ForbiddenPage() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <p className="font-mono text-xs text-muted">403</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">Halaman ini cuma untuk admin</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        Fitur ini butuh akun admin. Balik ke dashboard dulu.
      </p>
      <Link
        href="/dashboard"
        className="mt-8 inline-flex h-10 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Kembali ke dashboard
      </Link>
    </div>
  );
}
