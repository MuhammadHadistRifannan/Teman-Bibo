import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/db";
import { PASSWORD_MAX, PASSWORD_MIN, signUpServerFields } from "@/lib/validation/auth";

const ROLES = ["STUDENT", "BK", "SATGAS", "ADMIN"] as const;
export type AppRole = (typeof ROLES)[number];

/**
 * Konfigurasi Better Auth untuk Teman Bibo.
 *
 * Aturan peran (AUTH-1, AUTH-2) dijaga di sini, di server, bukan di form:
 *  - `role` boleh dikirim saat daftar, tetapi hook menolak apa pun selain
 *    STUDENT/BK/SATGAS. Admin hanya dibuat lewat seed.
 *  - `verified` tidak bisa dikirim client (input: false). Hook memaksanya:
 *    siswa langsung true, BK/Satgas false sampai admin menyetujui.
 *  - Endpoint ubah profil dimatikan, dan hook update membuang role/verified/
 *    schoolId, jadi tidak ada yang bisa menaikkan perannya sendiri.
 */
export const auth = betterAuth({
  appName: "Teman Bibo",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    process.env.BETTER_AUTH_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ].filter((v): v is string => Boolean(v)),

  database: prismaAdapter(prisma, { provider: "postgresql" }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN,
    maxPasswordLength: PASSWORD_MAX,
    autoSignIn: true,
  },

  user: {
    additionalFields: {
      role: { type: [...ROLES], required: true, defaultValue: "STUDENT", input: true },
      verified: { type: "boolean", required: false, defaultValue: false, input: false },
      schoolId: { type: "string", required: true, input: true },
    },
  },

  // Fitur yang tidak dipakai di MVP dimatikan supaya tidak jadi celah.
  disabledPaths: ["/update-user", "/change-email", "/delete-user"],

  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const parsed = signUpServerFields.safeParse(user);
          if (!parsed.success) {
            throw new APIError("BAD_REQUEST", { message: "Data pendaftaran tidak valid." });
          }
          const school = await prisma.school.findUnique({
            where: { id: parsed.data.schoolId },
            select: { id: true },
          });
          if (!school) {
            throw new APIError("BAD_REQUEST", { message: "Sekolah tidak ditemukan." });
          }
          return {
            data: {
              ...user,
              role: parsed.data.role,
              verified: parsed.data.role === "STUDENT",
              schoolId: school.id,
            },
          };
        },
      },
      update: {
        before: async (data) => {
          // Peran, status verifikasi, dan sekolah hanya diubah admin lewat Prisma.
          const rest = { ...data };
          delete rest.role;
          delete rest.verified;
          delete rest.schoolId;
          return { data: rest };
        },
      },
    },
  },

  // nextCookies harus paling akhir: menulis cookie sesi saat auth.api dipanggil dari Server Action.
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;
