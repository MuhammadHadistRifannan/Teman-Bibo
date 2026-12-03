"use client";

import { useActionState } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";

import type { SchoolState } from "@/app/(auth)/lengkapi-sekolah/actions";
import { useHydrated } from "@/components/auth/use-hydrated";

type Props = {
  schools: { id: string; name: string }[];
  action: (prev: SchoolState, formData: FormData) => Promise<SchoolState>;
};

export function SchoolForm({ schools, action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const hydrated = useHydrated();

  return (
    <form className="form" action={formAction} noValidate>
      {state.error ? (
        <p className="alert alert--error" role="alert">
          <AlertCircle aria-hidden="true" size={18} />
          {state.error}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="schoolId">Sekolah</label>
        <select
          id="schoolId"
          name="schoolId"
          className="input"
          defaultValue=""
          required
          aria-invalid={Boolean(state.error)}
        >
          <option value="" disabled>
            Pilih sekolahmu
          </option>
          {schools.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <p className="field__hint">Sekolah dipakai untuk menampilkan guru BK di sekolahmu. Setelah disimpan, hanya admin yang bisa mengubahnya.</p>
      </div>
      <button type="submit" className="btn btn--block" disabled={pending || !hydrated}>
        {pending ? "Menyimpan…" : "Simpan dan lanjut"}
        <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} />
      </button>
    </form>
  );
}
