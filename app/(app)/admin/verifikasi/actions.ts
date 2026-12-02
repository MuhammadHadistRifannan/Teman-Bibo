"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/db";
import { assertRole } from "@/lib/authz";

const userId = z.string().min(1).max(64);

/**
 * Hanya akun BK/Satgas yang belum diverifikasi yang bisa disentuh di sini,
 * dan hanya oleh admin. Siswa dan admin lain tidak pernah terpengaruh,
 * meski id-nya dikirim dari client.
 */
const pendingStaff = (id: string) => ({ id, role: { in: ["BK" as const, "SATGAS" as const] }, verified: false });

export async function approveStaff(id: string) {
  await assertRole(["ADMIN"]);
  const target = userId.parse(id);
  await prisma.user.updateMany({ where: pendingStaff(target), data: { verified: true } });
  revalidatePath("/admin/verifikasi");
}

/** Menolak = menghapus akun yang belum aktif beserta sesinya. Akun itu belum pernah bisa membuka laporan. */
export async function rejectStaff(id: string) {
  await assertRole(["ADMIN"]);
  const target = userId.parse(id);
  await prisma.user.deleteMany({ where: pendingStaff(target) });
  revalidatePath("/admin/verifikasi");
}
