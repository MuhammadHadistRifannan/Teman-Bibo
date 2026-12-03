/** Akun dummy yang dibuat prisma/seed.ts. Domain .test tidak pernah dipakai email asli. */
export const DEMO_ACCOUNTS = [
  { role: "STUDENT", email: "siswa@demo.temanbibo.test", name: "Raka (demo)" },
  { role: "BK", email: "bk@demo.temanbibo.test", name: "Bu Ratna (demo)" },
  { role: "SATGAS", email: "satgas@demo.temanbibo.test", name: "Pak Dimas (demo)" },
  { role: "ADMIN", email: "admin@demo.temanbibo.test", name: "Admin Sekolah (demo)" },
] as const;
