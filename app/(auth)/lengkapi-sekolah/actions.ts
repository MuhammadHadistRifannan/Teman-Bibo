"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/authz";
import { homeFor } from "@/lib/home";

export type SchoolState = { error?: string };

const schoolId = z.string("Pilih sekolahmu.").trim().min(1, "Pilih sekolahmu.").max(64);

/**
 * Siswa yang masuk lewat Google memilih sekolahnya, sekali saja.
 * Hanya bisa dipakai siswa yang belum punya sekolah; setelah terisi, sekolah
 * hanya bisa diubah admin. Peran dan status verifikasi tidak disentuh.
 */
export async function chooseSchool(_prev: SchoolState, formData: FormData): Promise<SchoolState> {
  const session = await getSession();
  const user = session?.user;
  if (!user) redirect("/masuk");
  if (user.role !== "STUDENT" || user.schoolId) redirect(homeFor(user));

  const parsed = schoolId.safeParse(formData.get("schoolId"));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Pilih sekolahmu." };

  const school = await prisma.school.findUnique({ where: { id: parsed.data }, select: { id: true } });
  if (!school) return { error: "Sekolah ini tidak ditemukan. Pilih lagi dari daftar." };

  // Kondisi where memastikan hanya baris siswa tanpa sekolah yang berubah.
  await prisma.user.updateMany({
    where: { id: user.id, role: "STUDENT", schoolId: null },
    data: { schoolId: school.id },
  });
  redirect("/siswa");
}
