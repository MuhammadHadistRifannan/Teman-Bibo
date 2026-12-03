import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { School } from "lucide-react";

import { Bibo } from "@/components/brand/bibo";
import { SchoolForm } from "@/components/auth/school-form";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { homeFor, requireUser } from "@/lib/authz";
import { prisma } from "@/lib/db";
import { chooseSchool } from "./actions";

export const metadata: Metadata = { title: "Pilih sekolah" };

async function Content() {
  const user = await requireUser("/lengkapi-sekolah");
  const home = homeFor(user);
  if (home !== "/lengkapi-sekolah") redirect(home);

  const schools = await prisma.school.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });

  return (
    <>
      <h2 id="sekolah-judul">
        <School aria-hidden="true" size={22} />
        Satu langkah lagi, {user.name}
      </h2>
      <p className="card__sub">Pilih sekolahmu supaya ceritamu nanti sampai ke guru BK di sekolah yang tepat.</p>
      <SchoolForm schools={schools} action={chooseSchool} />
      <div style={{ marginTop: "1rem" }}>
        <SignOutButton className="btn btn--secondary btn--sm" />
      </div>
    </>
  );
}

export default function LengkapiSekolahPage() {
  return (
    <div className="auth">
      <div className="auth__aside">
        <Bibo pose="listen" className="auth__bibo" />
        <h1 className="auth__title">Kamu sekolah di mana?</h1>
        <p className="auth__lede">Bibo perlu tahu ini sekali saja. Kami tidak meminta alamat rumah atau data orang tua.</p>
      </div>
      <section className="card" aria-labelledby="sekolah-judul">
        <Suspense fallback={<div className="skeleton" style={{ minHeight: 240 }} />}>
          <Content />
        </Suspense>
      </section>
    </div>
  );
}
