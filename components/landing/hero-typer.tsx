"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * The hero's two invitations. As the visitor scrolls into the hero, the big
 * headline (white line + yellow accent) types itself out (backspacing) and
 * the next one types in. The small sub line and the button label do not
 * type: they fade out with the erase and fade back in with the new headline.
 * Scrolling back swaps them again.
 *
 * Layout never jumps: every field renders all messages as invisible ghosts
 * in one grid cell, so each line already has the size of its longest
 * version, and the live text is drawn on top. Screen readers get the full
 * current message, never the half-typed one. Reduced motion swaps instantly.
 */

export type HeroMessage = { title: string; accent: string; body: string; cta: string };
type Field = keyof HeroMessage;
type Typed = { title: string; accent: string }; // only the big headline types
type TypedField = keyof Typed;

const FIELDS: TypedField[] = ["title", "accent"];
// characters per second while typing in
const CPS: Record<TypedField, number> = { title: 60, accent: 62 };
const ERASE_MS = 420; // every field backspaces together within this time
const SWITCH_AT = 0.12; // hero progress where message 2 takes over
const SWITCH_BACK = 0.08; // hysteresis so the swap never flickers at the edge
// Past this point the copy is about to fade (CSS, see landing.css); any
// typing still running finishes at once so the message is never half-read.
const FINISH_BY = 0.42;

const full = (m: HeroMessage): Typed => ({ title: m.title, accent: m.accent });
const empty: Typed = { title: "", accent: "" };

export function HeroTyper({ messages, href }: { messages: HeroMessage[]; href: string }) {
  const [shown, setShown] = useState(0); // the message whose text is (being) displayed
  const [typed, setTyped] = useState<Typed>(() => full(messages[0]));
  const [active, setActive] = useState<TypedField | null>(null); // where the caret sits
  const [faded, setFaded] = useState(false); // sub line + button label hidden mid-swap
  const target = useRef(0);

  useEffect(() => {
    const hero = document.getElementById("beranda");
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shownNow = 0;
    let typedNow: Typed = full(messages[0]);
    let raf = 0;
    let runId = 0; // bumping it cancels any typing still in flight
    let progress = 0;
    const stage = hero.querySelector<HTMLElement>(".hero__stage");
    // while typing, the stage holds the copy fully visible (CSS gate)
    const setTyping = (on: boolean) => {
      if (stage) stage.dataset.typing = on ? "true" : "false";
    };

    const commit = (t: Typed, caret: TypedField | null) => {
      typedNow = t;
      setTyped(t);
      setActive(caret);
    };

    const animate = () => {
      const id = ++runId;
      cancelAnimationFrame(raf);
      if (reduce) {
        shownNow = target.current;
        setShown(shownNow);
        commit(full(messages[shownNow]), null);
        return;
      }
      setTyping(true);
      setFaded(true);
      // 1 · type out whatever is on screen
      const from = { ...typedNow };
      const t0 = performance.now();
      const erase = (now: number) => {
        if (id !== runId) return;
        const k = Math.min(1, (now - t0) / ERASE_MS);
        const next = { ...empty };
        for (const f of FIELDS) next[f] = from[f].slice(0, Math.round(from[f].length * (1 - k)));
        commit(next, "title");
        if (k < 1) raf = requestAnimationFrame(erase);
        else {
          shownNow = target.current;
          setShown(shownNow);
          setFaded(false); // the new sub line and label fade in as the headline types
          raf = requestAnimationFrame(typeIn(performance.now() + 140));
        }
      };
      // 2 · type the next one in: title, then accent
      const typeIn = (start: number) => {
        const msg = messages[shownNow];
        const titleEnd = start + (msg.title.length / CPS.title) * 1000;
        const step = (now: number) => {
          if (id !== runId) return;
          const count = (f: TypedField, from: number) => Math.max(0, Math.min(msg[f].length, Math.floor(((now - from) / 1000) * CPS[f])));
          const next: Typed = {
            title: msg.title.slice(0, count("title", start)),
            accent: msg.accent.slice(0, count("accent", titleEnd)),
          };
          // scrolled on before it finished: show the whole message right away
          if (progress >= FINISH_BY) {
            commit(full(msg), null);
            setFaded(false);
            setTyping(false);
            return;
          }
          const done = FIELDS.every((f) => next[f].length === msg[f].length);
          const caret: TypedField = now < titleEnd ? "title" : "accent";
          commit(next, done ? null : caret);
          if (!done) raf = requestAnimationFrame(step);
          else setTyping(false);
        };
        return step;
      };
      raf = requestAnimationFrame(erase);
    };

    let sf = 0;
    const onScroll = () => {
      sf = 0;
      // measured directly (the engine's --sc-p may not be updated yet this frame)
      const r = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      progress = p;
      const want = p >= SWITCH_AT ? 1 : p < SWITCH_BACK ? 0 : target.current;
      if (want !== target.current) {
        target.current = want;
        if (want !== shownNow || typedNow.title !== messages[shownNow].title) animate();
      }
    };
    const schedule = () => {
      if (!sf) sf = requestAnimationFrame(onScroll);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    const settle = window.setTimeout(onScroll, 300);
    return () => {
      runId++;
      setTyping(false);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sf);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", schedule);
    };
  }, [messages]);

  const current = messages[shown];
  const ghosts = (f: Field) =>
    messages.map((m, i) => (
      <span key={i} className="typer__ghost" aria-hidden="true">
        {m[f]}
      </span>
    ));
  // a typed headline line: invisible ghosts of every message reserve the
  // space, the live text is drawn on top
  const line = (f: TypedField) => (
    <span className="typer__cell">
      {ghosts(f)}
      <span className="typer__live" aria-hidden="true">
        {typed[f]}
        {active === f ? <span className="typer__caret" /> : null}
      </span>
    </span>
  );
  // the small sub line and the button label: no typing, just a soft swap
  const soft = (f: Field) => (
    <span className="typer__cell">
      {ghosts(f)}
      <span className="typer__live typer__soft" data-faded={faded} aria-hidden="true">
        {current[f]}
      </span>
    </span>
  );

  // Same look as the original hero: one big headline whose last line is the
  // yellow accent, a softer sub line, then the tangerine and dark buttons.
  return (
    <div className="typer" data-msg={shown}>
      <h1 className="hero__title">
        <span className="sr-only">{`${current.title} ${current.accent}`}</span>
        {line("title")}
        <em className="hero__em">{line("accent")}</em>
      </h1>
      <p className="hero__sub">
        <span className="sr-only">{current.body}</span>
        {soft("body")}
      </p>
      <div className="hero__actions">
        <Link href={href} className="btn">
          <span className="sr-only">{current.cta}</span>
          {soft("cta")}
          <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} />
        </Link>
        <Link href="/pantau" className="btn btn--dark">
          Pantau laporan
        </Link>
      </div>
      <p className="sr-only" aria-live="polite">
        {typed.title === current.title ? `${current.title} ${current.accent}` : ""}
      </p>
    </div>
  );
}
