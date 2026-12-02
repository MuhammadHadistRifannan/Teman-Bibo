import type { CSSProperties } from "react";
import { BiboFigure } from "@/components/brand/bibo";

/**
 * The 404 scene: the same dusk world as the landing page. Bibo sits on the
 * ground, ears drooping and teary, staring into a small campfire because it
 * could not find the page. A magnifying glass and a crumpled map lie nearby.
 * Hand-cut edges come from the shared #tb-rough filters (RoughDefs).
 */
export function CampfireScene() {
  return (
    <svg className="nf-scene" viewBox="0 0 1440 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true" overflow="visible">
      <g filter="url(#tb-rough)">
        {/* far ridge and hills */}
        <path d="M0 268 L140 236 L260 258 L400 214 L520 250 L660 226 L800 256 L960 220 L1100 250 L1260 226 L1440 246 V440 H0 Z" fill="#9b5aa8" />
        <path d="M0 312 C 200 280 400 298 600 306 C 820 316 1040 284 1260 296 C 1340 300 1400 296 1440 294 V440 H0 Z" fill="#b03b60" />
        <g stroke="#d65f82" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <path d="M150 322 l14 -12 M172 326 l14 -12 M194 330 l14 -12" />
          <path d="M1210 312 l14 -12 M1232 316 l14 -12" />
        </g>
        {/* trees */}
        <g fill="#6b3fa6">
          <path d="M70 352 l26 -112 l26 112 z" />
          <path d="M126 356 l18 -78 l18 78 z" />
          <path d="M1300 346 l30 -130 l30 130 z" />
          <path d="M1362 352 l20 -86 l20 86 z" />
        </g>
        <g transform="translate(260 350) scale(0.8)">
          <path d="M-6 0 C -4 -50 -10 -90 -2 -130 L 8 -130 C 4 -90 10 -50 8 0 Z" fill="#6b3fa6" />
          <path d="M-70 -126 C -66 -176 66 -176 70 -126 C 40 -134 -40 -134 -70 -126 Z" fill="#8d62d0" />
          <path d="M-48 -150 C -30 -164 0 -168 18 -164" stroke="#fff7ee" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
        </g>
        <g transform="translate(1180 344) scale(-0.95 0.95)">
          <path d="M-6 0 C -4 -50 -10 -90 -2 -130 L 8 -130 C 4 -90 10 -50 8 0 Z" fill="#6b3fa6" />
          <path d="M-70 -126 C -66 -176 66 -176 70 -126 C 40 -134 -40 -134 -70 -126 Z" fill="#8d62d0" />
          <path d="M8 -112 C 6 -136 60 -136 62 -112 C 44 -116 26 -116 8 -112 Z" fill="#8d62d0" />
        </g>
        {/* the ground everyone sits on */}
        <path d="M0 362 C 240 346 480 356 720 364 C 960 372 1200 352 1440 358 V440 H0 Z" fill="#3a2565" />
        <path d="M0 404 C 260 394 520 400 760 406 C 1000 412 1220 398 1440 402 V440 H0 Z" fill="#2c1c50" />
        <g stroke="#7b55c4" strokeWidth="3" strokeLinecap="round" opacity="0.6">
          <path d="M180 392 H 380" />
          <path d="M1060 388 H 1260" />
        </g>

        {/* the fire's warmth on the ground */}
        <ellipse cx="880" cy="372" rx="200" ry="34" fill="#ffd27a" opacity="0.12" />
        <ellipse cx="700" cy="384" rx="140" ry="13" fill="#1e1238" opacity="0.45" />

        {/* a crumpled map with a question mark, and the magnifying glass */}
        <g transform="translate(486 366) rotate(-10)">
          <path d="M-30 -18 L28 -22 L34 14 L-26 20 Z" fill="#fff0c4" />
          <path d="M-14 -20 L-8 18 M10 -21 L16 16" stroke="#e8cf8a" strokeWidth="2.4" />
          <path d="M-2 -8 q0 -7 7 -7 q7 0 7 6 q0 5 -6 7 v4" stroke="#b03b60" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="6" cy="10" r="1.8" fill="#b03b60" />
        </g>
        <g transform="translate(548 380) rotate(-24)">
          <rect x="14" y="-4" width="34" height="9" rx="4.5" fill="#7a3b2e" />
          <circle r="17" fill="#cfe9ff" fillOpacity="0.55" stroke="#4b2c80" strokeWidth="6" />
          <path d="M-8 -6 a 10 10 0 0 1 8 -5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* the wobble pulls the bottom edge up in places; seal it */}
      <rect y="420" width="1440" height="40" fill="#2c1c50" />

      {/* Bibo, sad, looking into the fire */}
      <svg x="550" y="112" width="300" height="277" viewBox="0 0 260 240" overflow="visible">
        <g style={{ "--ex": 0.6, "--ey": 0.5 } as CSSProperties}>
          <BiboFigure pose="sad" />
        </g>
      </svg>

      {/* campfire */}
      <g className="nf-fire" transform="translate(892 376)">
        <circle cx="0" cy="-34" r="96" fill="#ffd27a" opacity="0.1" className="nf-glow" />
        <circle cx="0" cy="-30" r="58" fill="#ffd27a" opacity="0.16" className="nf-glow" />
        <g filter="url(#tb-rough-sm)">
          <path d="M-36 -2 l72 -10" stroke="#5c2a22" strokeWidth="12" strokeLinecap="round" />
          <path d="M-34 -12 l70 12" stroke="#7a3b2e" strokeWidth="12" strokeLinecap="round" />
          <g fill="#8a8094">
            <ellipse cx="-44" cy="0" rx="9" ry="6" />
            <ellipse cx="44" cy="-2" rx="9" ry="6" />
            <ellipse cx="-26" cy="6" rx="8" ry="5" />
            <ellipse cx="26" cy="6" rx="8" ry="5" />
          </g>
          <path className="nf-flame nf-flame--1" d="M0 -84 C 26 -54 30 -28 0 -10 C -30 -28 -26 -54 0 -84 Z" fill="#ff8a4c" />
          <path className="nf-flame nf-flame--2" d="M-14 -50 C -2 -36 0 -22 -12 -12 C -26 -20 -26 -36 -14 -50 Z" fill="#ff6b4a" />
          <path className="nf-flame nf-flame--3" d="M0 -58 C 14 -40 16 -24 0 -14 C -16 -24 -14 -40 0 -58 Z" fill="#ffd27a" />
        </g>
        <g className="nf-sparks" fill="#ffd27a">
          <circle cx="-8" cy="-70" r="2.6" />
          <circle cx="10" cy="-80" r="2" />
          <circle cx="2" cy="-64" r="1.8" />
        </g>
      </g>

      {/* fireflies */}
      <g fill="#ffd27a" className="nf-fireflies">
        <circle cx="420" cy="250" r="3" />
        <circle cx="1060" cy="230" r="2.6" />
        <circle cx="340" cy="320" r="2.2" />
        <circle cx="1130" cy="300" r="2.4" />
      </g>
    </svg>
  );
}
