import type { NextRequest } from "next/server";
import { updateSession } from "@/utils/supabase/proxy";

export function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    // API routes (termasuk /api/keep-alive) tidak memakai sesi Supabase Auth.
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
