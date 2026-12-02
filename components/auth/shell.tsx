import Link from "next/link";
import type { ReactNode } from "react";
import { LifeBuoy } from "lucide-react";

import "@/components/auth/auth.css";

import { BiboMark } from "@/components/brand/bibo";
import { RoughDefs } from "@/components/landing/hero-planes";

/** Kerangka halaman di luar landing: bar atas, langit senja, dan isi di tengah. */
export function Shell({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="shell">
      <header className="shell__bar">
        <Link href="/" className="shell__brand" aria-label="Teman Bibo, beranda">
          <BiboMark className="shell__mark" />
          <span>Teman Bibo</span>
        </Link>
        <nav className="shell__nav" aria-label="Akun">
          <Link href="/#bantuan" className="shell__help">
            <LifeBuoy aria-hidden="true" size={18} strokeWidth={2.2} />
            <span>Bantuan darurat</span>
          </Link>
          {actions}
        </nav>
      </header>
      <main id="isi" className="shell__main">
        {children}
      </main>
      <RoughDefs />
    </div>
  );
}
