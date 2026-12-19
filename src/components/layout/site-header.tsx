import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={44}
            height={44}
            className="size-11 object-contain"
            priority
          />
          <span className="text-base font-medium tracking-tight sm:text-lg">
            kulinerpedia
          </span>
          <span className="hidden text-xs font-normal text-muted sm:inline">
            Purwakarta
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Daftar
          </Link>
        </nav>
      </div>
    </header>
  );
}
