import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/alternatif", label: "Alternatif" },
  { href: "/kriteria", label: "Kriteria" },
  { href: "/perhitungan", label: "Perhitungan" },
  { href: "/histori", label: "Histori" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight">
            kulinerpedia
          </span>
          <span className="hidden text-xs text-muted sm:inline">
            Purwakarta
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
