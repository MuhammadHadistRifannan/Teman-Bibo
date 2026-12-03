/**
 * Seed data dummy Teman Bibo. Aman dijalankan berulang kali (upsert).
 *
 *   npm run db:seed
 *
 * Membuat 1 sekolah dummy dan akun untuk setiap peran. Semua akun memakai
 * DEMO_PASSWORD dari .env.local. Tidak ada data anak atau guru yang asli.
 *
 * Akun dibuat langsung lewat Prisma (bukan endpoint daftar), karena admin
 * memang tidak boleh lewat daftar publik. Hash memakai fungsi yang sama
 * dengan Better Auth, jadi akun ini bisa masuk lewat /masuk.
 */
import { config } from "dotenv";
config({ path: ".env.local", quiet: true });

import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient, type Role } from "../lib/generated/prisma/client";
import { DEMO_ACCOUNTS } from "../lib/demo";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const SCHOOL_ID = "demo-school-smp-harapan";

type SeedUser = { email: string; name: string; role: Role; verified: boolean };

const USERS: SeedUser[] = [
  // Akun dummy yang sudah aktif, satu per peran.
  ...DEMO_ACCOUNTS.map((a) => ({ email: a.email, name: a.name, role: a.role as Role, verified: true })),
  // Akun yang belum diverifikasi, untuk menguji AUTH-2 dan halaman admin.
  { email: "bk-baru@demo.temanbibo.test", name: "Pak Yusuf (demo, belum diverifikasi)", role: "BK", verified: false },
  { email: "satgas-baru@demo.temanbibo.test", name: "Bu Laras (demo, belum diverifikasi)", role: "SATGAS", verified: false },
];

async function main() {
  const password = process.env.DEMO_PASSWORD;
  if (!password || password.length < 8) {
    throw new Error("Isi DEMO_PASSWORD (minimal 8 karakter) di .env.local sebelum menjalankan seed.");
  }
  const hash = await hashPassword(password);

  await prisma.school.upsert({
    where: { id: SCHOOL_ID },
    update: {},
    create: { id: SCHOOL_ID, name: "SMP Harapan Bangsa (demo)" },
  });
  await prisma.school.upsert({
    where: { id: "demo-school-sma-pelita" },
    update: {},
    create: { id: "demo-school-sma-pelita", name: "SMA Pelita Nusantara (demo)" },
  });

  for (const u of USERS) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role, verified: u.verified, schoolId: SCHOOL_ID },
      create: {
        id: randomUUID(),
        email: u.email,
        name: u.name,
        role: u.role,
        verified: u.verified,
        schoolId: SCHOOL_ID,
        emailVerified: true,
      },
    });

    const account = await prisma.account.findFirst({ where: { userId: user.id, providerId: "credential" } });
    if (account) {
      await prisma.account.update({ where: { id: account.id }, data: { password: hash } });
    } else {
      await prisma.account.create({
        data: { id: randomUUID(), userId: user.id, accountId: user.id, providerId: "credential", password: hash },
      });
    }
    console.log(`✔ ${u.role.padEnd(7)} ${u.verified ? "aktif " : "belum "} ${u.email}`);
  }
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
