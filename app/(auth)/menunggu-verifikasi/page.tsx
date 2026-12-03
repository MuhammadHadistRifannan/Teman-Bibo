import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Hourglass } from "lucide-react";

import { Bibo } from "@/components/brand/bibo";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { homeFor, requireUser } from "@/lib/authz";
import { ROLE_LABEL } from "@/lib/validation/auth";

export const metadata: Metadata = { title: "Menunggu verifikasi" };

async function Waiting() {
  const user = await requireUser("/menunggu-verifikasi");
  const home = homeFor(user);
  if (home !== "/menunggu-verifikasi") redirect(home);

  return (
    <>
      <h2 id="tunggu-judul">
        <Hourglass aria-hidden="true" size={22} />
        Akunmu sedang diperiksa
      </h2>
      <p className="card__sub">
        Terima kasih, {user.name}. Akun {ROLE_LABEL[user.role as keyof typeof ROLE_LABEL]} perlu disetujui admin
        sekolah dulu, supaya laporan siswa hanya sampai ke orang yang benar-benar berwenang.
      </p>
      <p className="alert alert--info">
        Setelah disetujui, cukup masuk lagi. Kamu tidak perlu mendaftar ulang.
      </p>
      <div style={{ marginTop: "1.25rem" }}>
        <SignOutButton className="btn btn--secondary" />
      </div>
    </>
  );
}

export default function MenungguVerifikasiPage() {
  return (
    <div className="auth">
      <div className="auth__aside">
        <Bibo pose="sit" className="auth__bibo" />
        <h1 className="auth__title">Sebentar lagi, ya.</h1>
        <p className="auth__lede">Bibo sedang memastikan semuanya aman sebelum akunmu dibuka.</p>
      </div>
      <section className="card" aria-labelledby="tunggu-judul">
        <Suspense fallback={<div className="skeleton" style={{ minHeight: 200 }} />}>
          <Waiting />
        </Suspense>
      </section>
    </div>
  );
}
