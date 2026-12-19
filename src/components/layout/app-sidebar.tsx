"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, useState } from "react";
import {
  Calculator,
  History,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  Sun,
  UtensilsCrossed,
  UserRound,
  X,
} from "lucide-react";

import { keluar } from "@/lib/auth-actions";
import type { CurrentUser } from "@/lib/auth";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/alternatif", label: "Alternatif", icon: UtensilsCrossed },
  { href: "/kriteria", label: "Kriteria", icon: ListChecks },
  { href: "/perhitungan", label: "Perhitungan", icon: Calculator },
  { href: "/histori", label: "Histori", icon: History },
  { href: "/akun", label: "Akun saya", icon: UserRound },
];

function langgananTema(callback: () => void) {
  window.addEventListener("kulinerpedia-tema", callback);
  return () => window.removeEventListener("kulinerpedia-tema", callback);
}

function temaSekarang() {
  return document.documentElement.classList.contains("dark");
}

function temaServer() {
  return false;
}

export function AppSidebar({ user }: { user: CurrentUser }) {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);
  const gelap = useSyncExternalStore(langgananTema, temaSekarang, temaServer);

  function gantiTema() {
    const akhir = !gelap;
    document.documentElement.classList.toggle("dark", akhir);
    try {
      localStorage.setItem("kulinerpedia-tema", akhir ? "gelap" : "terang");
    } catch {
      // Preferensi tetap berlaku untuk sesi ini saja.
    }
    window.dispatchEvent(new Event("kulinerpedia-tema"));
  }

  const tutup = () => setBuka(false);

  const isi = (
    <div className="flex h-dvh w-[264px] flex-col border-r border-border bg-surface">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/dashboard" onClick={tutup} className="text-base font-semibold tracking-tight">
          kulinerpedia
        </Link>
        <button
          type="button"
          onClick={tutup}
          aria-label="Tutup menu"
          className="rounded-lg p-2 text-muted transition-colors hover:text-foreground lg:hidden"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      <nav aria-label="Navigasi aplikasi" className="flex-1 px-3 py-4">
        <p className="px-3 pb-2 text-xs text-muted">Menu</p>
        <ul className="space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const aktif = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={tutup}
                  aria-current={aktif ? "page" : undefined}
                  className={`flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${
                    aktif
                      ? "bg-raised text-foreground"
                      : "text-muted hover:bg-raised hover:text-foreground"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.5} className="shrink-0" />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={gantiTema}
          className="flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-raised hover:text-foreground"
        >
          {gelap ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          <span>{gelap ? "Tema terang" : "Tema gelap"}</span>
        </button>

        <div className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-raised text-xs font-medium text-foreground">
            {user.nama.slice(0, 1).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm text-foreground">{user.nama}</span>
            <span className="block truncate font-mono text-xs text-muted">
              {user.role === "admin" ? "admin" : user.email}
            </span>
          </span>
        </div>

        <form action={keluar}>
          <button
            type="submit"
            className="mt-1 flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-raised hover:text-foreground"
          >
            <LogOut size={18} strokeWidth={1.5} />
            <span>Keluar</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-[264px]">
        {isi}
      </div>

      <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-5 backdrop-blur-sm lg:hidden">
        <button
          type="button"
          onClick={() => setBuka(true)}
          aria-label="Buka menu"
          className="rounded-lg p-2 text-muted transition-colors hover:text-foreground"
        >
          <Menu size={20} strokeWidth={1.5} />
        </button>
        <span className="text-sm font-semibold tracking-tight">kulinerpedia</span>
      </div>

      {buka && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={tutup}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute inset-y-0 left-0">{isi}</div>
        </div>
      )}
    </>
  );
}
