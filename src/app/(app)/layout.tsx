import type { Metadata } from "next";
import { connection } from "next/server";

import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/auth";

// Layout aplikasi membaca sesi pada setiap request, sehingga tidak ikut
// prerender ke static shell.
export const instant = false;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const user = await requireUser();

  return <AppShell user={user}>{children}</AppShell>;
}
