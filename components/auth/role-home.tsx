import { Suspense } from "react";
import { Construction } from "lucide-react";

import type { AppRole } from "@/lib/auth";
import { requireRole } from "@/lib/authz";
import { ROLE_LABEL } from "@/lib/validation/auth";

type Props = { role: AppRole; path: string; coming: string[] };

async function Greeting({ role, path, coming }: Props) {
  const user = await requireRole([role], path);
  return (
    <>
      <header className="page__head">
        <span className="page__eyebrow">{ROLE_LABEL[role]}</span>
        <h1 className="page__title">Hai, {user.name}.</h1>
        <p className="page__lede">Kamu sudah masuk. Halaman ini hanya bisa dibuka oleh akun {ROLE_LABEL[role]}.</p>
      </header>
      <section className="card" aria-labelledby="segera-judul">
        <h2 id="segera-judul">
          <Construction aria-hidden="true" size={22} />
          Sedang dibangun
        </h2>
        <p className="card__sub">Fitur berikut sedang dikerjakan tim dan belum bisa dipakai:</p>
        <ul className="bullets">
          {coming.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

/** Beranda sementara per peran: terlindungi di server, jujur soal fitur yang belum ada. */
export function RoleHome(props: Props) {
  return (
    <div className="page">
      <Suspense fallback={<div className="skeleton" style={{ minHeight: 240 }} />}>
        <Greeting {...props} />
      </Suspense>
    </div>
  );
}
