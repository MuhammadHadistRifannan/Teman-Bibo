"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Info, UserPlus } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/home";
import {
  PASSWORD_MIN,
  ROLE_LABEL,
  SIGNUP_ROLES,
  fieldErrors,
  signUpSchema,
  signUpStepSchemas,
  type SignUpRole,
} from "@/lib/validation/auth";
import { PasswordInput } from "@/components/auth/password-input";
import { useHydrated } from "@/components/auth/use-hydrated";

type School = { id: string; name: string };

const ROLE_HINT: Record<SignUpRole, string> = {
  STUDENT: "Akunmu langsung aktif.",
  BK: "Akun guru BK aktif setelah admin sekolah memverifikasinya.",
  SATGAS: "Akun Satgas aktif setelah admin memverifikasinya.",
};

const STEPS = ["Kenalan", "Sekolah", "Kata sandi"] as const;
const LAST = STEPS.length - 1;

/** Field pertama tiap langkah, untuk dipindahi fokus saat langkah berganti. */
const FIRST_FIELD = ["name", "role-STUDENT", "password"] as const;

/** Langkah tempat sebuah field berada, untuk mengarahkan error dari server. */
const STEP_OF: Record<string, number> = { name: 0, email: 0, role: 1, schoolId: 1, password: 2, confirmPassword: 2 };

export function SignUpForm({ schools }: { schools: School[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<SignUpRole>("STUDENT");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const hydrated = useHydrated();
  const moved = useRef(false);

  // Setelah pindah langkah (bukan saat pertama dimuat), fokus ke field pertama langkah itu.
  useEffect(() => {
    if (!moved.current) return;
    const id = step === 1 ? `role-${role}` : FIRST_FIELD[step];
    document.getElementById(id)?.focus();
    // role sengaja tidak jadi dependensi: fokus hanya saat langkah berganti.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setFormError(null);
    setStep(next);
  };

  /** Tampilkan error di langkah paling awal yang bermasalah. */
  const showErrors = (errs: Record<string, string>) => {
    setErrors(errs);
    const first = Math.min(...Object.keys(errs).map((k) => STEP_OF[k] ?? step));
    if (first !== step) goTo(first);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), role };

    // Langkah 1 dan 2: cek langkah ini saja, lalu lanjut.
    if (step < LAST) {
      const parsed = signUpStepSchemas[step].safeParse(data);
      if (!parsed.success) {
        setErrors(fieldErrors(parsed.error));
        return;
      }
      setErrors({});
      goTo(step + 1);
      return;
    }

    // Langkah terakhir: cek semuanya sekali lagi, lalu kirim.
    const parsed = signUpSchema.safeParse(data);
    if (!parsed.success) {
      showErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);

    // Peran dan sekolah diperiksa ulang di server (lib/auth.ts). verified tidak bisa dikirim dari sini.
    const { data: result, error } = await authClient.signUp.email({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
      role: parsed.data.role,
      schoolId: parsed.data.schoolId,
    });

    if (error) {
      setPending(false);
      if (error.code === "USER_ALREADY_EXISTS" || error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
        showErrors({ email: "Email ini tidak bisa dipakai untuk mendaftar. Coba masuk, atau pakai email lain." });
      } else if (error.message === "Sekolah tidak ditemukan.") {
        showErrors({ schoolId: "Sekolah ini tidak ditemukan. Pilih lagi dari daftar." });
      } else {
        setFormError(
          error.status === 429
            ? "Terlalu banyak percobaan. Tunggu sekitar satu menit, lalu coba lagi."
            : "Pendaftaran belum berhasil. Periksa isianmu, lalu coba lagi.",
        );
      }
      return;
    }

    router.replace(result ? homeFor(result.user) : "/dasbor");
    router.refresh();
  }

  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="field__error">
        {errors[name]}
      </p>
    ) : null;
  const a11y = (name: string) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form className="form auth-enter" method="post" onSubmit={onSubmit} noValidate>
      <ol className="steps" aria-label="Langkah pendaftaran">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className="steps__item"
            data-state={i < step ? "done" : i === step ? "current" : "todo"}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="steps__dot" aria-hidden="true">
              {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
            </span>
            <span className="steps__label">{label}</span>
          </li>
        ))}
      </ol>
      <p className="steps__count" aria-live="polite">
        Langkah {step + 1} dari {STEPS.length}: {STEPS[step]}
      </p>

      {formError ? (
        <p className="alert alert--error" role="alert">
          <AlertCircle aria-hidden="true" size={18} />
          {formError}
        </p>
      ) : null}

      {/* 1 · Kenalan */}
      <div className="step" hidden={step !== 0}>
        <div className="field">
          <label htmlFor="name">Nama</label>
          <input id="name" name="name" className="input" autoComplete="name" required {...a11y("name")} />
          {err("name")}
        </div>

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
            {...a11y("email")}
          />
          {err("email")}
        </div>

        <p className="alert alert--info">
          <Info aria-hidden="true" size={18} />
          Kami tidak meminta alamat rumah, nomor HP, atau data orang tua.
        </p>
      </div>

      {/* 2 · Sekolah */}
      <div className="step" hidden={step !== 1}>
        <fieldset className="field">
          <legend>Aku mendaftar sebagai</legend>
          <div className="roles" role="radiogroup" aria-label="Peran">
            {SIGNUP_ROLES.map((r) => (
              <button
                key={r}
                id={`role-${r}`}
                type="button"
                role="radio"
                className="chip"
                aria-checked={role === r}
                onClick={() => setRole(r)}
              >
                {ROLE_LABEL[r]}
              </button>
            ))}
          </div>
          <p className="field__hint">{ROLE_HINT[role]}</p>
          {err("role")}
        </fieldset>

        <div className="field">
          <label htmlFor="schoolId">Sekolah</label>
          <select id="schoolId" name="schoolId" className="input" defaultValue="" required {...a11y("schoolId")}>
            <option value="" disabled>
              Pilih sekolahmu
            </option>
            {schools.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          {err("schoolId")}
        </div>
      </div>

      {/* 3 · Kata sandi */}
      <div className="step" hidden={step !== 2}>
        <div className="field">
          <label htmlFor="password">Kata sandi</label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            required
            {...a11y("password")}
            aria-describedby={errors.password ? "password-error" : "password-hint"}
          />
          <p id="password-hint" className="field__hint">
            Minimal {PASSWORD_MIN} karakter, berisi huruf dan angka.
          </p>
          {err("password")}
        </div>

        <div className="field">
          <label htmlFor="confirmPassword">Ulangi kata sandi</label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            required
            {...a11y("confirmPassword")}
          />
          {err("confirmPassword")}
        </div>
      </div>

      <div className="step-actions">
        {step > 0 ? (
          <button type="button" className="btn btn--secondary" onClick={() => goTo(step - 1)} disabled={pending}>
            <ArrowLeft aria-hidden="true" size={20} strokeWidth={2.4} />
            Kembali
          </button>
        ) : null}
        <button type="submit" className="btn step-actions__next" disabled={pending || !hydrated}>
          {step < LAST ? (
            <>
              Lanjut
              <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} />
            </>
          ) : (
            <>
              <UserPlus aria-hidden="true" size={20} strokeWidth={2.4} />
              {pending ? "Sedang mendaftar…" : "Daftar"}
            </>
          )}
        </button>
      </div>

      <p className="card__foot">
        Sudah punya akun? <Link href="/masuk">Masuk</Link>
      </p>
    </form>
  );
}
