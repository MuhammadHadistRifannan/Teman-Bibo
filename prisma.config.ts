import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Next.js membaca .env.local sendiri; CLI Prisma tidak, jadi dimuat di sini.
config({ path: ".env.local", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  // Migrasi lewat koneksi langsung (port 5432), bukan pooler.
  // Dibiarkan kosong saat `prisma generate` (misalnya di Vercel) yang tidak butuh DB.
  datasource: { url: process.env.DIRECT_URL },
});
