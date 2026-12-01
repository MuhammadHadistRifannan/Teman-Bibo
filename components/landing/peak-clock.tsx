"use client";

import { useEffect } from "react";

/**
 * Drives the deadline simulation in the #tenggat act: the clock runs from
 * 24.00.00 down to 00.00.00 across the act's pinned travel and, at
 * ESCALATE_AT, the act flips to data-phase="escalated" (the ticket jumps
 * to the Satgas lane in CSS). Keep ESCALATE_AT in sync with the cues in
 * app/page.tsx.
 */

const DAY = 24 * 3600;
const START = 0.04;
const ESCALATE_AT = 0.6;

const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  return `${pad(Math.floor(s / 3600))}.${pad(Math.floor((s % 3600) / 60))}.${pad(s % 60)}`;
};

export function PeakClock() {
  useEffect(() => {
    const peak = document.getElementById("tenggat");
    const clock = peak?.querySelector<HTMLElement>("[data-tb-clock]");
    if (!peak || !clock) return;

    let frame = 0;
    let last = "";
    const update = () => {
      frame = 0;
      const r = peak.getBoundingClientRect();
      const travel = Math.max(r.height - window.innerHeight, 1);
      const p = Math.min(1, Math.max(0, -r.top / travel));
      const t = Math.min(1, Math.max(0, (p - START) / (ESCALATE_AT - START)));
      const remaining = DAY * (1 - t);
      const phase = p >= ESCALATE_AT ? "escalated" : remaining < 3 * 3600 ? "high" : "wait";
      const time = fmt(remaining);
      if (time + phase === last) return;
      last = time + phase;
      clock.textContent = time;
      peak.dataset.phase = phase;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
