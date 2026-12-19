import { connection } from "next/server";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { requireUser } from "@/lib/auth";

// Layout aplikasi membaca sesi pada setiap request, sehingga tidak ikut
// prerender ke static shell.
export const instant = false;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const user = await requireUser();

  return (
    <div className="min-h-dvh bg-background lg:pl-[264px]">
      <AppSidebar user={user} />
      <main className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 2xl:px-12">
        {children}
      </main>
    </div>
  );
}
