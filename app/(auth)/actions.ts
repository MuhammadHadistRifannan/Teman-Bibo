"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { homeFor } from "@/lib/home";
import { DEMO_ACCOUNTS, isDemoMode, type DemoRole } from "@/lib/demo";

/**
 * Mode Demo untuk juri: masuk ke akun dummy hasil seed tanpa mendaftar.
 * Hanya bekerja bila DEMO_MODE=true. Akun dan kata sandinya dibuat oleh
 * prisma/seed.ts; peran yang dipakai dikunci dari daftar di server, bukan
 * dari input client.
 */
export async function demoSignIn(role: DemoRole) {
  if (!isDemoMode()) throw new Error("Mode Demo tidak aktif.");
  const account = DEMO_ACCOUNTS.find((a) => a.role === role);
  const password = process.env.DEMO_PASSWORD;
  if (!account || !password) throw new Error("Akun demo belum disiapkan.");

  let home: string;
  try {
    const { user } = await auth.api.signInEmail({
      body: { email: account.email, password },
      headers: await headers(),
    });
    home = homeFor(user);
  } catch {
    // Biasanya karena seed belum dijalankan. Detailnya tidak ditampilkan ke pengguna.
    redirect("/masuk?demo=gagal");
  }

  redirect(home);
}
