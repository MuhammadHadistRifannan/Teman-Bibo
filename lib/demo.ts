/** Akun dummy untuk Mode Demo dan seed. Domain .test tidak pernah dipakai email asli. */
export const DEMO_ACCOUNTS = [
  { role: "STUDENT", label: "Siswa", email: "siswa@demo.temanbibo.test", name: "Raka (demo)" },
  { role: "BK", label: "Guru BK", email: "bk@demo.temanbibo.test", name: "Bu Ratna (demo)" },
  { role: "SATGAS", label: "Satgas", email: "satgas@demo.temanbibo.test", name: "Pak Dimas (demo)" },
  { role: "ADMIN", label: "Admin", email: "admin@demo.temanbibo.test", name: "Admin Sekolah (demo)" },
] as const;

export type DemoRole = (typeof DEMO_ACCOUNTS)[number]["role"];

export function isDemoMode() {
  return process.env.DEMO_MODE === "true";
}
