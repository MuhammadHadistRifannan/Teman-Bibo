import { z } from "zod";

/** Peran yang boleh dipilih saat daftar. ADMIN tidak pernah lewat daftar publik. */
export const SIGNUP_ROLES = ["STUDENT", "BK", "SATGAS"] as const;
export type SignUpRole = (typeof SIGNUP_ROLES)[number];

export const ROLE_LABEL: Record<SignUpRole | "ADMIN", string> = {
  STUDENT: "Siswa",
  BK: "Guru BK",
  SATGAS: "Satgas PPKSP",
  ADMIN: "Admin sekolah",
};

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

const email = z
  .string()
  .trim()
  .min(1, "Email perlu diisi.")
  .max(254, "Email terlalu panjang.")
  .pipe(z.email("Format email belum benar."))
  .transform((v) => v.toLowerCase());

const name = z.string().trim().min(2, "Nama minimal 2 huruf.").max(80, "Nama maksimal 80 karakter.");

const password = z
  .string()
  .min(PASSWORD_MIN, `Kata sandi minimal ${PASSWORD_MIN} karakter.`)
  .max(PASSWORD_MAX, `Kata sandi maksimal ${PASSWORD_MAX} karakter.`)
  .regex(/[A-Za-z]/, "Kata sandi perlu memuat huruf.")
  .regex(/\d/, "Kata sandi perlu memuat angka.");

const signUpFields = z.object({
  name,
  email,
  password,
  confirmPassword: z.string("Ulangi kata sandimu."),
  role: z.enum(SIGNUP_ROLES, "Pilih peranmu."),
  schoolId: z.string("Pilih sekolahmu.").trim().min(1, "Pilih sekolahmu."),
});

const passwordsMatch = {
  check: (v: { password: string; confirmPassword: string }) => v.password === v.confirmPassword,
  opts: { path: ["confirmPassword"], message: "Konfirmasi kata sandi belum sama." },
};

export const signUpSchema = signUpFields.refine(passwordsMatch.check, passwordsMatch.opts);

/** Validasi per langkah form daftar: 1 Kenalan, 2 Sekolah, 3 Kata sandi. */
export const signUpStepSchemas = [
  signUpFields.pick({ name: true, email: true }),
  signUpFields.pick({ role: true, schoolId: true }),
  signUpFields.pick({ password: true, confirmPassword: true }).refine(passwordsMatch.check, passwordsMatch.opts),
] as const;

export type SignUpInput = z.input<typeof signUpSchema>;

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Kata sandi perlu diisi.").max(PASSWORD_MAX),
});

/** Validasi di server (hook Better Auth): kolom tambahan yang masuk saat daftar. */
export const signUpServerFields = z.object({
  // Server hook: nama tetap tidak kosong; form publik tetap meminta minimal 2 karakter.
  name: z.string().trim().min(1).max(80),
  // Google tidak mengirim peran/sekolah: default siswa + sekolah kosong. Tidak boleh ADMIN.
  role: z.enum(SIGNUP_ROLES).default("STUDENT"),
  schoolId: z.string().min(1).nullable().optional(),
});

/** Ubah hasil Zod jadi { field: pesan pertama }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
