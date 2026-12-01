"use client";

import { useEffect } from "react";

/**
 * Brings every [data-look] Bibo to life:
 *  - gaze: --ex / --ey (-1..1) toward the pointer on fine pointers; on touch
 *    screens Bibo glances around by itself.
 *  - mood: data-mood="happy" while the pointer is over a call to action or
 *    over Bibo itself (eyes squeeze shut, the mouth grins).
 *  - gestures: every few seconds a one-off data-act (hop, ear wiggle, letter
 *    wave), so the idle loop never feels like a loop.
 * Nothing runs under reduced motion.
 */
const ACTS = ["hop", "wiggle", "wave"] as const;
const CTA = ".btn";

export function BiboLife() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bibos = Array.from(document.querySelectorAll<SVGSVGElement>("svg[data-look]"));
    if (!bibos.length) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const setGaze = (el: SVGSVGElement, ex: number, ey: number) => {
      el.style.setProperty("--ex", ex.toFixed(3));
      el.style.setProperty("--ey", ey.toFixed(3));
    };

    // ------------------------------------------------------------- gaze
    const pointer = { x: 0, y: 0, on: false, overCta: false };
    let frame = 0;
    const update = () => {
      frame = 0;
      for (const el of bibos) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const cx = r.left + r.width * 0.5;
        const cy = r.top + r.height * 0.38;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 240);
        setGaze(el, (dx / d) * k, (dy / d) * k);
        const onBibo = pointer.x > r.left && pointer.x < r.right && pointer.y > r.top && pointer.y < r.bottom;
        el.dataset.mood = pointer.overCta || onBibo ? "happy" : "";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.on = true;
      pointer.overCta = Boolean((e.target as Element | null)?.closest?.(CTA));
      schedule();
    };
    const onLeave = () => {
      pointer.overCta = false;
      for (const el of bibos) {
        setGaze(el, 0, 0);
        el.dataset.mood = "";
      }
    };

    const onScroll = () => {
      if (pointer.on) schedule();
    };

    let glance: ReturnType<typeof setInterval> | undefined;
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    } else {
      // touch: look around, then back at the reader
      const spots: [number, number][] = [[0, 0], [-0.8, -0.2], [0.7, -0.4], [0, 0.3], [0.5, 0.2], [-0.4, -0.6]];
      let i = 0;
      glance = setInterval(() => {
        i = (i + 1) % spots.length;
        for (const el of bibos) setGaze(el, spots[i][0], spots[i][1]);
      }, 2200);
    }

    // --------------------------------------------------------- gestures
    let actTimer: ReturnType<typeof setTimeout> | undefined;
    let clearTimer: ReturnType<typeof setTimeout> | undefined;
    const nextAct = () => {
      actTimer = setTimeout(() => {
        const act = ACTS[Math.floor(Math.random() * ACTS.length)];
        for (const el of bibos) el.dataset.act = act;
        clearTimer = setTimeout(() => {
          for (const el of bibos) delete el.dataset.act;
        }, 1300);
        nextAct();
      }, 3200 + Math.random() * 3200);
    };
    nextAct();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (glance) clearInterval(glance);
      if (actTimer) clearTimeout(actTimer);
      if (clearTimer) clearTimeout(clearTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
