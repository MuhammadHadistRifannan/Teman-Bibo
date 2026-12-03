import type { Metadata } from "next";
import { Suspense } from "react";

import { Bibo } from "@/components/brand/bibo";
import { SignInForm } from "@/components/auth/sign-in-form";
import { isGoogleEnabled } from "@/lib/auth";

export const metadata: Metadata = { title: "Masuk" };

export default function MasukPage() {
  const google = isGoogleEnabled();
  return (
    <div className="auth">
      <div className="auth__aside">
        <Bibo pose="listen" className="auth__bibo" />
        <h1 className="auth__title">Hai lagi. Bibo senang kamu kembali.</h1>
        <p className="auth__lede">
          Masuk untuk memantau laporanmu dan ngobrol dengan guru BK. Mau lapor tanpa nama? Kamu tidak perlu akun.
        </p>
      </div>

      <section className="card" aria-labelledby="masuk-judul">
        <h2 id="masuk-judul">Masuk</h2>
        <p className="card__sub">
          {google
            ? "Pakai email dan kata sandi yang kamu daftarkan, atau masuk dengan Google."
            : "Pakai email dan kata sandi yang kamu daftarkan."}
        </p>

        <Suspense fallback={<div className="skeleton" style={{ minHeight: 320 }} />}>
          <SignInForm googleEnabled={google} />
        </Suspense>
      </section>
    </div>
  );
}
