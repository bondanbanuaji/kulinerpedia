import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { getSupabaseConfig } from "./config";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  // Aplikasi ini tidak memakai login (lihat PRD: akses publik). Penyegaran sesi
  // hanya relevan bila env Supabase Auth tersedia. Kalau belum di-set (mis. di
  // Vercel sebelum konfigurasi), cukup lewati agar halaman tidak 500.
  let config: { url: string; publishableKey: string };
  try {
    config = getSupabaseConfig();
  } catch {
    return supabaseResponse;
  }

  try {
    const supabase = createServerClient(config.url, config.publishableKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    });

    await supabase.auth.getClaims();
  } catch (error) {
    // Kegagalan jaringan/konfigurasi auth tidak boleh menjatuhkan seluruh situs.
    console.error("updateSession: gagal menyegarkan sesi Supabase", error);
  }

  return supabaseResponse;
}
