"use client";

import Image from "next/image";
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
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  UtensilsCrossed,
  UserRound,
  Users,
  X,
} from "lucide-react";

import { keluar } from "@/lib/auth-actions";
import type { CurrentUser } from "@/lib/auth";

type MenuItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  adminOnly?: boolean;
};

const NAV: MenuItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/alternatif", label: "Alternatif", icon: UtensilsCrossed },
  { href: "/kriteria", label: "Kriteria", icon: ListChecks },
  { href: "/perhitungan", label: "Perhitungan", icon: Calculator },
  { href: "/histori", label: "Histori", icon: History },
  { href: "/akun", label: "Akun saya", icon: UserRound },
  { href: "/admin/akun", label: "Kelola akun", icon: Users, adminOnly: true },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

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

type SidebarContentProps = {
  user: CurrentUser;
  pathname: string;
  ringkas: boolean;
  minimized: boolean;
  gelap: boolean;
  onClose: () => void;
  onToggleMinimize: () => void;
  onToggleTema: () => void;
};

function SidebarContent({
  user,
  pathname,
  ringkas,
  minimized,
  gelap,
  onClose,
  onToggleMinimize,
  onToggleTema,
}: SidebarContentProps) {
  const daftar = NAV.filter((item) => !item.adminOnly || user.role === "admin");

  return (
    <div className="flex h-dvh flex-col border-r border-border bg-surface">
      <div
        className={`flex h-16 items-center ${ringkas ? "justify-center px-2" : "justify-between px-5"}`}
      >
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex items-center gap-2 overflow-hidden"
          title={ringkas ? "kulinerpedia" : undefined}
        >
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 object-contain"
          />
          {!ringkas && (
            <span className="truncate text-base font-semibold tracking-tight">kulinerpedia</span>
          )}
        </Link>
        {!ringkas && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="rounded-lg p-2 text-muted transition-colors hover:text-foreground lg:hidden"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>

      <nav aria-label="Navigasi aplikasi" className={`flex-1 py-4 ${ringkas ? "px-2" : "px-3"}`}>
        {!ringkas && <p className="px-3 pb-2 text-xs text-muted">Menu</p>}
        <ul className="space-y-1">
          {daftar.map(({ href, label, icon: Icon }) => {
            const aktif = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onClose}
                  aria-current={aktif ? "page" : undefined}
                  title={ringkas ? label : undefined}
                  className={`flex h-9 items-center rounded-lg text-sm transition-colors ${
                    ringkas ? "justify-center px-2" : "gap-3 px-3"
                  } ${
                    aktif
                      ? "bg-raised text-foreground"
                      : "text-muted hover:bg-raised hover:text-foreground"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.5} className="shrink-0" />
                  {!ringkas && <span className="truncate">{label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={`border-t border-border py-3 ${ringkas ? "px-2" : "px-3"}`}>
        <button
          type="button"
          onClick={onToggleTema}
          title={ringkas ? (gelap ? "Tema terang" : "Tema gelap") : undefined}
          className={`flex h-9 w-full items-center rounded-lg text-sm text-muted transition-colors hover:bg-raised hover:text-foreground ${
            ringkas ? "justify-center px-2" : "gap-3 px-3"
          }`}
        >
          {gelap ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          {!ringkas && <span>{gelap ? "Tema terang" : "Tema gelap"}</span>}
        </button>

        <div
          className={`mt-2 flex items-center rounded-lg py-2 ${ringkas ? "justify-center" : "gap-3 px-3"}`}
          title={ringkas ? user.nama : undefined}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-raised text-xs font-medium text-foreground">
            {user.nama.slice(0, 1).toUpperCase()}
          </span>
          {!ringkas && (
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-foreground">{user.nama}</span>
              <span className="block truncate font-mono text-xs text-muted">
                {user.role === "admin" ? "admin" : user.email}
              </span>
            </span>
          )}
        </div>

        <form action={keluar}>
          <button
            type="submit"
            title={ringkas ? "Keluar" : undefined}
            className={`mt-1 flex h-9 w-full items-center rounded-lg text-sm text-muted transition-colors hover:bg-raised hover:text-foreground ${
              ringkas ? "justify-center px-2" : "gap-3 px-3"
            }`}
          >
            <LogOut size={18} strokeWidth={1.5} />
            {!ringkas && <span>Keluar</span>}
          </button>
        </form>

        <button
          type="button"
          onClick={onToggleMinimize}
          title={minimized ? "Buka sidebar" : "Minimize sidebar"}
          className={`mt-2 hidden h-9 w-full items-center rounded-lg text-sm text-muted transition-colors hover:bg-raised hover:text-foreground lg:flex ${
            ringkas ? "justify-center px-2" : "gap-3 px-3"
          }`}
        >
          {minimized ? (
            <PanelLeftOpen size={18} strokeWidth={1.5} />
          ) : (
            <PanelLeftClose size={18} strokeWidth={1.5} />
          )}
          {!ringkas && <span>Minimize</span>}
        </button>
      </div>
    </div>
  );
}

export function AppShell({ user, children }: { user: CurrentUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const [minimized, setMinimized] = useState(false);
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

  const sidebar = (
    <SidebarContent
      user={user}
      pathname={pathname}
      ringkas={minimized}
      minimized={minimized}
      gelap={gelap}
      onClose={() => setBuka(false)}
      onToggleMinimize={() => setMinimized((m) => !m)}
      onToggleTema={gantiTema}
    />
  );

  return (
    <div className="min-h-dvh bg-background">
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden lg:block overflow-hidden border-r border-border transition-[width] duration-300 ${EASE} ${
          minimized ? "w-[76px]" : "w-[264px]"
        }`}
      >
        {sidebar}
      </aside>

      <div
        className={`transition-[padding] duration-300 ${EASE} ${
          minimized ? "lg:pl-[76px]" : "lg:pl-[264px]"
        }`}
      >
        <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-5 backdrop-blur-sm lg:hidden">
          <button
            type="button"
            onClick={() => setBuka(true)}
            aria-label="Buka menu"
            className="rounded-lg p-2 text-muted transition-colors hover:text-foreground"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <Image src="/logo.png" alt="" width={28} height={28} className="size-7 object-contain" />
          <span className="text-sm font-semibold tracking-tight">kulinerpedia</span>
        </div>

        <main className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 2xl:px-12">
          {children}
        </main>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${buka ? "" : "pointer-events-none"}`}>
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setBuka(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${EASE} ${
            buka ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 left-0 w-[264px] transform shadow-xl transition-transform duration-300 ${EASE} ${
            buka ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebar}
        </div>
      </div>
    </div>
  );
}
