import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import { Bibo } from "@/components/brand/bibo";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Daftar" };

/** Daftar sekolah diambil saat request, jadi sekolah baru langsung muncul. */
async function SchoolsAndForm() {
  await connection();
  const schools = await prisma.school.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
  return <SignUpForm schools={schools} />;
}

export default function DaftarPage() {
  return (
    <div className="auth">
      <div className="auth__aside">
        <Bibo pose="tell" className="auth__bibo" />
        <h1 className="auth__title">Kenalan dulu, yuk.</h1>
        <p className="auth__lede">
          Akun membantumu memantau laporan dan ngobrol dengan guru BK. Mau lapor tanpa nama? Kamu tidak perlu akun, cukup
          simpan kode laporannya.
        </p>
      </div>

      <section className="card" aria-labelledby="daftar-judul">
        <h2 id="daftar-judul">Daftar</h2>
        <p className="card__sub">Isi seperlunya saja. Butuh kurang dari satu menit.</p>
        <Suspense fallback={<div className="skeleton" style={{ minHeight: 520 }} />}>
          <SchoolsAndForm />
        </Suspense>
      </section>
    </div>
  );
}
