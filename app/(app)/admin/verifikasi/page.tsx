import type { Metadata } from "next";
import { Suspense } from "react";
import { Check, ShieldCheck, X } from "lucide-react";

import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/authz";
import { ROLE_LABEL } from "@/lib/validation/auth";
import { approveStaff, rejectStaff } from "./actions";

export const metadata: Metadata = { title: "Verifikasi akun" };

const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });

async function PendingList() {
  const admin = await requireRole(["ADMIN"], "/admin/verifikasi");

  const pending = await prisma.user.findMany({
    where: {
      role: { in: ["BK", "SATGAS"] },
      verified: false,
      // Admin sekolah hanya memverifikasi akun di sekolahnya sendiri.
      ...(admin.schoolId ? { schoolId: admin.schoolId } : {}),
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true, school: { select: { name: true } } },
    orderBy: { createdAt: "asc" },
  });

  if (!pending.length) {
    return <p className="empty">Tidak ada akun yang menunggu. Semua guru BK dan Satgas sudah diperiksa.</p>;
  }

  return (
    <ul className="list">
      {pending.map((u) => (
        <li key={u.id} className="person">
          <div>
            <p className="person__name">
              {u.name}
              <span className="badge">{ROLE_LABEL[u.role]}</span>
            </p>
            <p className="person__meta">
              {u.email} · {u.school?.name ?? "Tanpa sekolah"} · daftar {date.format(u.createdAt)}
            </p>
          </div>
          <div className="person__actions">
            <form action={approveStaff.bind(null, u.id)}>
              <button type="submit" className="btn btn--sm" aria-label={`Setujui ${u.name}`}>
                <Check aria-hidden="true" size={18} strokeWidth={2.6} /> Setujui
              </button>
            </form>
            <form action={rejectStaff.bind(null, u.id)}>
              <button type="submit" className="btn btn--secondary btn--sm" aria-label={`Tolak ${u.name}`}>
                <X aria-hidden="true" size={18} strokeWidth={2.6} /> Tolak
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function VerifikasiPage() {
  return (
    <div className="page">
      <header className="page__head">
        <span className="page__eyebrow">
          <ShieldCheck aria-hidden="true" size={16} /> Admin sekolah
        </span>
        <h1 className="page__title">Verifikasi akun</h1>
        <p className="page__lede">
          Guru BK dan Satgas baru bisa menerima laporan setelah kamu setujui. Periksa dulu bahwa orangnya memang
          bertugas di sekolah ini. Menolak akan menghapus akun yang belum aktif itu.
        </p>
      </header>
      <section className="card" aria-label="Akun yang menunggu verifikasi">
        <Suspense fallback={<div className="skeleton" />}>
          <PendingList />
        </Suspense>
      </section>
    </div>
  );
}
