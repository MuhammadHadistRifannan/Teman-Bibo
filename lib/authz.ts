import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth, type AppRole } from "@/lib/auth";
import { homeFor } from "@/lib/home";

export { homeFor };

/**
 * Pemeriksaan hak akses di server. Panggil di setiap halaman terlindungi,
 * Server Action, dan Route Handler yang sensitif. Jangan pernah mengandalkan
 * peran yang dikirim dari client, atau hanya pada proxy.ts.
 */

/** Sesi untuk request ini (di-cache per render, jadi aman dipanggil berkali-kali). */
export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

export type SessionUser = NonNullable<Awaited<ReturnType<typeof getSession>>>["user"];

/** Wajib masuk. Kalau belum, arahkan ke /masuk. */
export async function requireUser(next?: string): Promise<SessionUser> {
  const session = await getSession();
  if (!session) redirect(next ? `/masuk?lanjut=${encodeURIComponent(next)}` : "/masuk");
  return session.user;
}

/** Wajib peran tertentu dan (untuk BK/Satgas) sudah diverifikasi admin. */
export async function requireRole(roles: AppRole[], next?: string): Promise<SessionUser> {
  const user = await requireUser(next);
  if (!roles.includes(user.role as AppRole)) redirect(homeFor(user));
  return requireVerified(user);
}

/**
 * Akun harus siap dipakai: BK/Satgas sudah diverifikasi admin (AUTH-2),
 * dan siswa sudah punya sekolah (akun Google dilengkapi dulu).
 */
export function requireVerified(user: SessionUser): SessionUser {
  if (!isReady(user)) redirect(homeFor(user));
  return user;
}

function isReady(user: SessionUser) {
  if (user.role === "STUDENT") return Boolean(user.schoolId);
  return Boolean(user.verified);
}

/**
 * Versi untuk Server Action: melempar error, bukan redirect,
 * supaya pemanggil tidak bisa melanjutkan aksi tanpa hak.
 */
export async function assertRole(roles: AppRole[]): Promise<SessionUser> {
  const session = await getSession();
  const user = session?.user;
  if (!user || !roles.includes(user.role as AppRole) || !isReady(user)) {
    throw new Error("Tidak diizinkan.");
  }
  return user;
}
