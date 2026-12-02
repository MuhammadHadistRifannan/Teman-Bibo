import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Cek sekilas (optimistic): hanya melihat ada tidaknya cookie sesi, supaya
 * pengunjung tanpa sesi langsung diarahkan ke /masuk. Ini BUKAN otorisasi.
 * Peran dan status verifikasi selalu diperiksa ulang di server lewat lib/authz.ts.
 */
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();

  const url = new URL("/masuk", request.url);
  url.searchParams.set("lanjut", request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

// Hanya area per peran. Landing, /masuk, /daftar, /pantau, /statistik, dan /lapor tetap publik.
export const config = {
  matcher: ["/dasbor/:path*", "/siswa/:path*", "/bk/:path*", "/satgas/:path*", "/admin/:path*"],
};
