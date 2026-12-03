"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, LogIn } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/home";
import { safeNext } from "@/lib/safe-next";
import { fieldErrors, signInSchema } from "@/lib/validation/auth";
import { PasswordInput } from "@/components/auth/password-input";
import { useHydrated } from "@/components/auth/use-hydrated";

export function SignInForm({ googleEnabled = false }: { googleEnabled?: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const lanjut = safeNext(params.get("lanjut"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Better Auth mengembalikan ke /masuk?google=gagal&error=<kode> kalau login Google batal atau gagal.
  const [formError, setFormError] = useState<string | null>(() => googleErrorMessage(params));
  const [pending, setPending] = useState(false);
  const [googlePending, setGooglePending] = useState(false);
  const hydrated = useHydrated();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = signInSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);

    const { data: result, error } = await authClient.signIn.email({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      setPending(false);
      // Pesan sengaja umum: tidak memberi tahu apakah email terdaftar.
      setFormError(
        error.status === 429
          ? "Terlalu banyak percobaan. Tunggu sekitar satu menit, lalu coba lagi."
          : "Email atau kata sandi salah.",
      );
      return;
    }

    // Tujuan dihitung dari peran; halaman tujuan tetap memeriksa hak akses di server.
    router.replace(lanjut ?? homeFor(result.user));
    router.refresh();
  }

  async function onGoogle() {
    setFormError(null);
    setGooglePending(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      // /dasbor membaca session server lalu mengarahkan sesuai peran. homeFor tetap dipakai di server.
      callbackURL: lanjut ?? "/dasbor",
      errorCallbackURL: "/masuk?google=gagal",
    });
    if (error) {
      setGooglePending(false);
      setFormError("Masuk dengan Google belum berhasil. Coba lagi atau pakai email dan kata sandi.");
    }
  }

  return (
    <form className="form auth-enter" method="post" onSubmit={onSubmit} noValidate aria-describedby={formError ? "masuk-error" : undefined}>
      {formError ? (
        <p id="masuk-error" className="alert alert--error" role="alert">
          <AlertCircle aria-hidden="true" size={18} />
          {formError}
        </p>
      ) : null}

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          autoComplete="email"
          inputMode="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? <p id="email-error" className="field__error">{errors.email}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="password">Kata sandi</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
        {errors.password ? <p id="password-error" className="field__error">{errors.password}</p> : null}
      </div>

      <button type="submit" className="btn btn--block" disabled={pending || googlePending || !hydrated}>
        <LogIn aria-hidden="true" size={20} strokeWidth={2.4} />
        {pending ? "Sedang masuk…" : "Masuk"}
      </button>

      {googleEnabled ? (
        <>
          <p className="auth-or" role="separator">
            atau
          </p>
          <button
            type="button"
            className="btn btn--secondary btn--block"
            onClick={onGoogle}
            disabled={pending || googlePending || !hydrated}
          >
            {googlePending ? "Membuka Google…" : "Masuk dengan Google"}
          </button>
        </>
      ) : null}

      <p className="card__foot">
        Belum punya akun? <Link href="/daftar">Daftar di sini</Link>
      </p>
    </form>
  );
}

/** Pesan untuk kegagalan login Google, berdasarkan kode error dari Better Auth. */
function googleErrorMessage(params: URLSearchParams): string | null {
  if (params.get("google") !== "gagal") return null;
  switch (params.get("error")) {
    case "account_not_linked":
      // Akun email+sandi tidak disambung otomatis ke Google, supaya email yang didaftarkan
      // orang lain lebih dulu tidak bisa dipakai untuk mengambil alih akun pemilik aslinya.
      return "Email Google ini sudah terdaftar dengan kata sandi. Masuk pakai email dan kata sandimu di bawah.";
    case "access_denied":
      return "Masuk dengan Google dibatalkan. Coba lagi, atau pakai email dan kata sandi.";
    default:
      return "Masuk dengan Google belum berhasil. Coba lagi atau pakai email dan kata sandi.";
  }
}
