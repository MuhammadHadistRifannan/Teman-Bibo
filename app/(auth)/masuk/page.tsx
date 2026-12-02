import type { Metadata } from "next";
import { Suspense } from "react";
import { Sparkles } from "lucide-react";

import { Bibo } from "@/components/brand/bibo";
import { SignInForm } from "@/components/auth/sign-in-form";
import { DemoNotice } from "@/components/auth/demo-notice";
import { demoSignIn } from "../actions";
import { DEMO_ACCOUNTS, isDemoMode } from "@/lib/demo";

export const metadata: Metadata = { title: "Masuk" };

export default function MasukPage() {
  const demo = isDemoMode();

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
        <p className="card__sub">Pakai email dan kata sandi yang kamu daftarkan.</p>

        <Suspense fallback={<div className="skeleton" style={{ minHeight: 260 }} />}>
          <SignInForm />
        </Suspense>

        {demo ? (
          <div className="demo">
            <h2>
              <Sparkles aria-hidden="true" size={18} /> Mode Demo untuk juri
            </h2>
            <p>Masuk langsung ke akun dummy tanpa mendaftar. Semua data di dalamnya bukan data asli.</p>
            <Suspense fallback={null}>
              <DemoNotice />
            </Suspense>
            <div className="demo__grid">
              {DEMO_ACCOUNTS.map((a) => (
                <form key={a.role} action={demoSignIn.bind(null, a.role)}>
                  <button type="submit" className="btn btn--secondary btn--sm">
                    {a.label}
                  </button>
                </form>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
