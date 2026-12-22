import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import { getSupabaseConfig } from "./config";

const HALAMAN_PUBLIK = [
  "/",
  "/login",
  "/register",
  "/robots.txt",
  "/sitemap.xml",
  "/googlef8565bbbbc3a3420.html",
];

function publik(pathname: string) {
  return (
    HALAMAN_PUBLIK.includes(pathname) ||
    pathname.startsWith("/auth/") ||
    pathname.startsWith("/api/")
  );
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const { pathname } = request.nextUrl;

  let config: { url: string; publishableKey: string };
  try {
    config = getSupabaseConfig();
  } catch {
    // Tanpa env Supabase, halaman publik tetap tampil; halaman aplikasi ditutup.
    return publik(pathname)
      ? supabaseResponse
      : NextResponse.redirect(new URL("/login", request.url));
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

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user && !publik(pathname)) {
      const url = new URL("/login", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (user && (pathname === "/login" || pathname === "/register")) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  } catch (error) {
    console.error("updateSession: gagal memeriksa sesi Supabase", error);
    if (!publik(pathname)) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return supabaseResponse;
}
