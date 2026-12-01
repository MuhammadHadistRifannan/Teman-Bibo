"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { EyeOff, UserRound } from "lucide-react";

const NAME = "Nadia Putri · 8B";
const CODE = "BIBO-7K2Q";

/**
 * The relief beat: the reporter's name dissolves character by character and
 * the tracking code assembles in its place. Runs once by itself when the card
 * is mostly in view, then belongs to the visitor.
 */
export function IdentityToggle() {
  const [anon, setAnon] = useState(false);
  const touched = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !touched.current) {
          timer = setTimeout(() => {
            if (!touched.current) setAnon(true);
          }, 700);
          io.disconnect();
        }
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  const choose = (value: boolean) => {
    touched.current = true;
    setAnon(value);
  };

  return (
    <div ref={ref} className="idc" data-anon={anon ? "true" : "false"}>
      <div className="idc__switch segmented" role="group" aria-label="Pilih cara melapor">
        <button type="button" aria-pressed={!anon} onClick={() => choose(false)}>
          <UserRound aria-hidden="true" size={18} strokeWidth={2.2} />
          Dengan nama
        </button>
        <button type="button" aria-pressed={anon} onClick={() => choose(true)}>
          <EyeOff aria-hidden="true" size={18} strokeWidth={2.2} />
          Anonim
        </button>
      </div>

      <dl className="idc__card paper">
        <div className="idc__row">
          <dt>Pelapor</dt>
          <dd className="idc__swap" aria-live="polite">
            <span className="idc__word idc__word--name" aria-hidden={anon}>
              {[...NAME].map((ch, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </span>
            <span className="idc__word idc__word--code" aria-hidden={!anon}>
              {[...CODE].map((ch, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
            <span className="sr-only">{anon ? `Anonim, kode ${CODE}` : NAME}</span>
          </dd>
        </div>
        <div className="idc__row">
          <dt>Dikirim ke</dt>
          <dd>Bu Ratna Sari, Guru BK</dd>
        </div>
        <div className="idc__row">
          <dt>Yang tahu identitasmu</dt>
          <dd>
            {anon
              ? "Tidak ada. Laporan hanya membawa kode."
              : "Hanya Bu Ratna, setelah menyetujui kesepakatan kerahasiaan."}
          </dd>
        </div>
        <div className="idc__row">
          <dt>Cara memantau</dt>
          <dd>{anon ? "Masukkan kode di halaman Pantau laporan." : "Masuk ke akunmu."}</dd>
        </div>
      </dl>
    </div>
  );
}
