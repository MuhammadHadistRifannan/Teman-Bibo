import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

import "@/components/not-found/not-found.css";

import { BiboMark } from "@/components/brand/bibo";
import { RoughDefs, SkyPlane } from "@/components/landing/hero-planes";
import { BackButton } from "@/components/not-found/back-button";
import { CampfireScene } from "@/components/not-found/campfire-scene";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
};

/**
 * 404. Same dusk world as the landing page: Bibo sits sad by a campfire
 * because it could not find the page. Kept a Server Component (Next ships
 * the root not-found with every route); only the back button is client.
 */
export default function NotFound() {
  return (
    <main className="nf">
      <div className="nf__sky" aria-hidden="true">
        <SkyPlane />
      </div>

      <header className="nf__bar">
        <Link href="/" className="nf__brand" aria-label="Teman Bibo, beranda">
          <BiboMark className="nf__mark" />
          <span>Teman Bibo</span>
        </Link>
      </header>

      <section className="nf__copy">
        <h1 className="nf__heading">
          <span className="nf__code" aria-hidden="true">
            4<span className="nf__zero">0</span>4
          </span>
          <span className="sr-only">404. </span>
          <span className="nf__title">Bibo ga nemu halaman yang kamu cari.</span>
        </h1>
        <p className="nf__sub">
          Mungkin alamatnya salah ketik, atau halamannya sudah pindah. Nggak apa-apa, kita cari jalan pulang bareng, ya.
        </p>
        <div className="nf__actions">
          <BackButton className="btn">
            <ArrowLeft aria-hidden="true" size={20} strokeWidth={2.4} />
            Kembali ke halaman sebelumnya
          </BackButton>
          <Link href="/" className="btn btn--dark">
            <Home aria-hidden="true" size={18} strokeWidth={2.4} />
            Ke beranda
          </Link>
        </div>
      </section>

      <div className="nf__scene">
        <CampfireScene />
      </div>

      <div className="nf__grain" aria-hidden="true" />
      <RoughDefs />
    </main>
  );
}
