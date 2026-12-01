"use client";

import { useEffect } from "react";

/**
 * The hero's bespoke motion. The scroll timeline itself is pure CSS driven by
 * the engine's --sc-p on #beranda; this component only feeds it what CSS
 * cannot know:
 *
 *  - --dx on every headline word: -1..1 by how far the word sits from the
 *    centre of its line, so the headline parts outward as the letter
 *    climbs through it (re-measured on resize and after fonts load).
 *  - --mx / --my: the pointer, lerped, so every plane leans a little.
 *    Fine pointers only, never under reduced motion.
 *  - data-gone once the copy has faded, so keyboard focus cannot land on
 *    an invisible call to action.
 *  - data-tone on the bar: transparent over the dusk hero, solid after it.
 */
export function HeroCinema() {
  useEffect(() => {
    const hero = document.getElementById("beranda");
    const stage = hero?.querySelector<HTMLElement>(".hero__stage");
    const bar = document.querySelector<HTMLElement>(".bar");
    if (!hero || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // ------------------------------------------------ word parting vectors
    const words = Array.from(stage.querySelectorAll<HTMLElement>(".hw"));
    const measure = () => {
      const centre = stage.getBoundingClientRect().left + stage.clientWidth / 2;
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const offset = (r.left + r.width / 2 - centre) / (stage.clientWidth / 2);
        const dir = Math.max(-1, Math.min(1, offset * 1.6));
        // a word sitting dead centre still has to leave: push it the way it leans
        w.style.setProperty("--dx", (Math.abs(dir) < 0.2 ? (dir < 0 ? -0.35 : 0.35) : dir).toFixed(3));
      }
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);

    // ------------------------------------------------------- pointer lean
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let pf = 0;
    const lean = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      stage.style.setProperty("--mx", cur.x.toFixed(4));
      stage.style.setProperty("--my", cur.y.toFixed(4));
      pf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.001 ? requestAnimationFrame(lean) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!pf) pf = requestAnimationFrame(lean);
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // ------------------------------------------- copy visibility + bar tone
    let sf = 0;
    const onScroll = () => {
      sf = 0;
      const p = parseFloat(hero.style.getPropertyValue("--sc-p")) || 0;
      stage.dataset.gone = String(p > 0.42);
      if (bar) {
        const over = hero.getBoundingClientRect().bottom > bar.offsetHeight;
        bar.dataset.tone = over ? "dusk" : "solid";
      }
    };
    const schedule = () => {
      if (!sf) sf = requestAnimationFrame(onScroll);
    };
    onScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    const settle = window.setTimeout(onScroll, 400);

    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", schedule);
      window.clearTimeout(settle);
      if (pf) cancelAnimationFrame(pf);
      if (sf) cancelAnimationFrame(sf);
    };
  }, []);

  return null;
}
