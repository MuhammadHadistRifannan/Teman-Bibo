import { BiboFigure } from "@/components/brand/bibo";

/**
 * Dusk world, back to front, in a hand-cut picture-book style: flat solid
 * shapes (only the sky keeps its gradient), thin pale hairlines for detail,
 * dot-eyed characters, and a soft wobble on every edge from #tb-rough so it
 * reads drawn by hand rather than plotted. Paper grain sits over the page.
 *
 * Each plane is solid below its silhouette so nothing behind shows through
 * as the planes separate under parallax.
 */

const P = {
  skyTop: "#3d2970",
  skyMid: "#6c3b92",
  skyPink: "#b8568c",
  skyGlow: "#ef8169",
  skyLow: "#fcb27a",
  ridgeFar: "#9b5aa8",
  peak: "#f39a62",
  peakShade: "#de6b52",
  peakLight: "#ffbf83",
  hill: "#b03b60",
  hillDeep: "#8a2f5e",
  violet: "#6b3fa6",
  violetLight: "#8d62d0",
  violetDark: "#4b2c80",
  ground: "#3a2565",
  groundDeep: "#2c1c50",
  grass: "#6d47b4",
  glow: "#ffd27a",
  line: "#fff7ee",
};

/** Shared filters. Rendered once; every drawing references them by id. */
export function RoughDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="tb-rough" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="tb-rough-sm" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ sky -- */
export function SkyPlane() {
  const stars: [number, number, number][] = [
    [120, 150, 2.2], [420, 130, 2], [700, 140, 2.4], [860, 120, 1.6], [980, 180, 2],
    [1130, 140, 1.5], [1340, 230, 2.2], [1390, 130, 1.6], [80, 420, 1.3], [1370, 420, 1.4],
  ];
  return (
    <svg className="plane-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dusk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.skyTop} />
          <stop offset="0.48" stopColor={P.skyMid} />
          <stop offset="0.68" stopColor={P.skyPink} />
          <stop offset="0.84" stopColor={P.skyGlow} />
          <stop offset="1" stopColor={P.skyLow} />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#dusk-sky)" />

      <g filter="url(#tb-rough)">
        {/* hand-drawn cloud streaks */}
        <g stroke="#f6a3c4" strokeWidth="5" strokeLinecap="round" opacity="0.4" fill="none">
          <path d="M1010 560 H 1420" />
          <path d="M1080 584 H 1300" />
          <path d="M60 520 H 300" />
        </g>

        {/* stars and sparkles */}
        <g fill={P.line} className="sky-deco">
          {stars.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} opacity={0.55 + (i % 3) * 0.15} />
          ))}
          <path d="M110 300 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4 z" opacity="0.9" />
          <path d="M1330 380 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" opacity="0.8" />
          <path d="M300 152 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" opacity="0.7" />
        </g>

        {/* a small ringed planet and a crescent moon */}
        <g transform="translate(1090 175)" className="sky-deco">
          <circle r="26" fill="#ef7b78" />
          <path d="M-14 -12 a 18 18 0 0 1 14 -8" stroke="#ffb19c" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse rx="46" ry="11" fill="none" stroke="#ffc9d6" strokeWidth="4" opacity="0.85" transform="rotate(-18)" />
        </g>
        <path d="M1296 150 a34 34 0 1 0 22 60 a28 28 0 1 1 -22 -60 z" fill="#ffe7c4" />

        {/* setting sun: flat disc, a flat halo, and hand-drawn rays */}
        <circle cx="1000" cy="690" r="170" fill="#ffc58a" opacity="0.22" />
        <circle cx="1000" cy="690" r="100" fill="#ffd6a0" />
        <path d="M940 650 a 70 70 0 0 1 60 -36" stroke={P.line} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------- far mountains -- */
export function MountainPlane() {
  return (
    <svg className="plane-svg plane-svg--bottom" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g filter="url(#tb-rough)">
        <path d="M0 330 L120 290 L210 320 L330 270 L430 310 L560 280 L680 320 L1440 300 V500 H0 Z" fill={P.ridgeFar} />
        {/* the big warm peak */}
        <g transform="translate(140 0)">
          <path d="M600 500 L860 170 Q900 120 940 170 L1100 360 L1180 330 L1300 420 L1440 380 V500 Z" fill={P.peak} />
          <path d="M900 140 Q920 150 940 170 L1100 360 L1020 500 L900 500 L960 330 L900 230 Z" fill={P.peakShade} />
          <path d="M860 170 Q900 120 940 170 L915 200 L895 178 L872 205 Z" fill={P.peakLight} />
          {/* hairline ridges, like pencil marks */}
          <g stroke={P.line} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.55">
            <path d="M840 240 Q 820 290 830 340" />
            <path d="M800 300 Q 786 340 794 380" />
            <path d="M1180 360 l20 18 M1210 372 l16 14" />
          </g>
        </g>
        {/* distant spiky pines */}
        <g fill={P.violetDark}>
          <path d="M1210 420 l18 -70 l18 70 z" />
          <path d="M1250 430 l14 -54 l14 54 z" />
          <path d="M420 420 l16 -60 l16 60 z" />
          <path d="M456 428 l12 -44 l12 44 z" />
        </g>
      </g>
    </svg>
  );
}

/* --------------------------------------------- hills, school and trees -- */
function MushroomTree({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-6 0 C -4 -50 -10 -90 -2 -130 L 8 -130 C 4 -90 10 -50 8 0 Z" fill={P.violet} />
      <path d="M2 -70 C 20 -80 30 -96 34 -110" stroke={P.violet} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M-70 -126 C -66 -176 66 -176 70 -126 C 40 -134 -40 -134 -70 -126 Z" fill={P.violetLight} />
      <path d="M-48 -150 C -30 -164 0 -168 18 -164" stroke={P.line} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M8 -112 C 6 -136 60 -136 62 -112 C 44 -116 26 -116 8 -112 Z" fill={P.violetLight} />
    </g>
  );
}

export function HillsPlane() {
  const windows = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 7; col++) {
      if (col === 3) continue;
      const lit = (row + col) % 3 !== 0;
      windows.push(
        <rect key={`${row}-${col}`} x={560 + col * 52} y={318 + row * 44} width="30" height="26" rx="4" fill={lit ? "#ffcf8a" : "#8b3c6c"} />,
      );
    }
  }
  return (
    <svg className="plane-svg plane-svg--bottom" viewBox="0 0 1440 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g filter="url(#tb-rough)">
        <path d="M0 360 C 180 300 360 320 520 340 C 700 360 860 300 1060 320 C 1220 336 1340 310 1440 320 V480 H0 Z" fill={P.hill} />
        {/* crayon hatching on the hill */}
        <g stroke="#d65f82" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <path d="M120 380 l14 -12 M140 384 l14 -12 M160 388 l14 -12" />
          <path d="M1100 352 l14 -12 M1120 356 l14 -12 M1140 360 l14 -12" />
        </g>
        {/* school, still lit at dusk */}
        <rect x="532" y="300" width="400" height="180" rx="6" fill={P.hillDeep} />
        <path d="M518 306 L732 262 L946 306 Z" fill="#6f2756" />
        <rect x="518" y="300" width="428" height="12" rx="4" fill="#6f2756" />
        {windows}
        <rect x="712" y="366" width="40" height="80" rx="6" fill="#ffcf8a" />
        <path d="M732 372 V 440" stroke="#e6a85c" strokeWidth="2.4" />
        <rect x="966" y="226" width="5" height="120" rx="2" fill="#6f2756" />
        <rect x="971" y="230" width="40" height="14" fill="#e0483f" />
        <rect x="971" y="244" width="40" height="14" fill="#fff4ea" />
        {/* trees */}
        <g fill={P.violet}>
          <path d="M40 410 l24 -86 l24 86 z" />
          <path d="M86 416 l18 -64 l18 64 z" />
          <path d="M1150 360 l30 -130 l30 130 z" />
        </g>
        <MushroomTree x={200} y={410} s={0.55} />
        <MushroomTree x={1290} y={360} s={1.05} flip />
        <path d="M0 420 C 240 390 420 410 620 420 C 860 430 1100 400 1440 410 V480 H0 Z" fill={P.hillDeep} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------ ground, kids -- */
/** A sitting child, flat and dot-eyed. Origin at the seat. */
export function Kid({
  x, y, s = 1, skin, hair, shirt, pants, look = 1, bun = false,
}: { x: number; y: number; s?: number; skin: string; hair: string; shirt: string; pants: string; look?: number; bun?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="34" rx="34" ry="6" fill="#1e1238" opacity="0.35" />
      <rect x={look > 0 ? -16 : -24} y="18" width="40" height="15" rx="7.5" fill={pants} />
      <path d="M-21 30 C -23 2, -14 -10, 0 -10 C 14 -10, 23 2, 21 30 Z" fill={shirt} />
      <path d="M-8 6 C -4 12, 4 12, 8 6" stroke={P.line} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      {bun ? <circle cx={-look * 14} cy="-46" r="8" fill={hair} /> : null}
      <circle cx="0" cy="-28" r="18" fill={skin} />
      <path d="M-19 -28 C -21 -52, 21 -52, 19 -28 C 12 -38, -6 -40, -19 -28 Z" fill={hair} />
      <circle cx={look * 3 - 6} cy="-25" r="2.4" fill="#1d1738" />
      <circle cx={look * 3 + 6} cy="-25" r="2.4" fill="#1d1738" />
      <ellipse cx={look * 3 - 11} cy="-19" rx="3.4" ry="2" fill="#ff8fb4" opacity="0.8" />
      <ellipse cx={look * 3 + 11} cy="-19" rx="3.4" ry="2" fill="#ff8fb4" opacity="0.8" />
      <path d={`M${look * 3 - 3} -17 q3 3 6 0`} stroke="#1d1738" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function GroundPlane() {
  return (
    <svg className="plane-svg plane-svg--bottom" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g filter="url(#tb-rough)">
        <path d="M0 120 C 200 90 420 110 640 130 C 880 150 1120 100 1440 118 V300 H0 Z" fill={P.ground} />
        <path d="M0 200 C 240 180 520 196 760 206 C 1000 214 1240 190 1440 198 V300 H0 Z" fill={P.groundDeep} />
        {/* pencil strokes on the ground */}
        <g stroke="#7b55c4" strokeWidth="3" strokeLinecap="round" opacity="0.6">
          <path d="M120 170 H 360" />
          <path d="M820 186 H 1120" />
          <path d="M520 240 H 700" />
        </g>
        {/* grass tufts */}
        <g fill={P.grass}>
          <path d="M40 132 q6 -40 10 -2 q8 -34 8 4 q10 -26 6 8 z" />
          <path d="M1010 128 q6 -44 10 -2 q8 -36 8 4 q10 -28 6 8 z" />
          <path d="M1380 128 q6 -38 10 -2 q8 -30 8 4 z" />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------ fireflies -- */
export function Fireflies({ near = false }: { near?: boolean }) {
  const dots = near
    ? [[4, 84, 5], [94, 70, 4], [70, 90, 6], [30, 92, 3.5]]
    : [[90, 30, 3], [8, 58, 2.4], [92, 52, 3], [86, 70, 2.2], [14, 74, 2.4], [6, 36, 2.6]];
  return (
    <>
      {dots.map(([left, top, r], i) => (
        <span
          key={i}
          className="firefly"
          style={{ left: `${left}%`, top: `${top}%`, width: r * 2, height: r * 2, animationDelay: `${i * -0.9}s` }}
        />
      ))}
    </>
  );
}

/* --------------------------------------------------- close: campfire -- */
/** The ending: the same dusk world, everyone around one fire, Bibo among them. */
export function CampfireBand() {
  return (
    <svg className="band-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g filter="url(#tb-rough)">
        <path d="M0 210 L160 150 L260 190 L420 120 L560 180 L700 140 L860 200 L1000 110 L1140 170 L1300 130 L1440 170 V360 H0 Z" fill="#f6b38c" />
        <path d="M0 240 C 200 200 380 220 560 236 C 760 254 960 200 1180 214 C 1300 222 1380 214 1440 210 V360 H0 Z" fill="#e2775e" />
        <path d="M0 272 C 220 250 460 262 700 270 C 940 278 1200 252 1440 262 V360 H0 Z" fill="#b03b60" />
        <MushroomTree x={150} y={280} s={0.85} />
        <MushroomTree x={1300} y={276} s={1} flip />
        <g fill={P.violet}>
          <path d="M1150 280 l24 -100 l24 100 z" />
          <path d="M260 284 l18 -80 l18 80 z" />
        </g>
        <path d="M0 296 C 240 284 480 290 720 296 C 960 302 1200 286 1440 292 V360 H0 Z" fill={P.ground} />
        <circle cx="720" cy="276" r="70" fill={P.glow} opacity="0.2" />
        {/* fire */}
        <g transform="translate(720 300)">
          <rect x="-30" y="-6" width="60" height="10" rx="5" fill="#7a3b2e" transform="rotate(12)" />
          <rect x="-30" y="-6" width="60" height="10" rx="5" fill="#8f4734" transform="rotate(-12)" />
          <path d="M0 -62 C 22 -36 26 -14 0 0 C -26 -14 -22 -36 0 -62 Z" fill="#ff8a4c" />
          <path d="M0 -40 C 12 -24 14 -10 0 -2 C -14 -10 -12 -24 0 -40 Z" fill="#ffd27a" />
        </g>
        <Kid x={600} y={282} s={0.9} skin="#f2c29b" hair="#2b1a3f" shirt="#5aa7f2" pants="#2c3f7a" look={1} />
        <Kid x={820} y={290} s={0.8} skin="#c98d63" hair="#3a1f2a" shirt="#ffc94a" pants="#7a3b5e" look={-1} bun />
      </g>
      {/* the wobble pulls the bottom edge up in places; seal it */}
      <rect y="320" width="1440" height="40" fill={P.ground} />
      <g transform="translate(870 214) scale(0.42)">
        <BiboFigure pose="sit" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------- floating keepsakes -- */
/** Small things that drift around the headline at their own depth, like the
 *  letters and notes Bibo carries. Each one parts outward with the headline
 *  (--fx) and leans with the pointer (--d). */
export function FloatingThings() {
  return (
    <>
      <svg className="ft ft--env" viewBox="0 0 64 44" aria-hidden="true" style={{ ["--d" as string]: 1.4, ["--fx" as string]: -1 }}>
        <g filter="url(#tb-rough-sm)">
          <rect x="2" y="2" width="60" height="40" rx="5" fill="#fff7ee" />
          <path d="M4 6 L32 26 L60 6" fill="none" stroke="#e6cbbd" strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 33 c -5 -3.5 -8 -6 -8 -8.5 a 3.6 3.6 0 0 1 8 -1.8 a 3.6 3.6 0 0 1 8 1.8 c 0 2.5 -3 5 -8 8.5 z" fill="#ff8a4c" />
        </g>
      </svg>
      <svg className="ft ft--plane" viewBox="0 0 64 40" aria-hidden="true" style={{ ["--d" as string]: 2.2, ["--fx" as string]: 1 }}>
        <g filter="url(#tb-rough-sm)">
          <path d="M2 20 L62 2 L40 38 L30 24 Z" fill="#fff7ee" />
          <path d="M30 24 L62 2 L22 22 Z" fill="#e3d3f2" />
        </g>
      </svg>
      <svg className="ft ft--heart" viewBox="0 0 40 36" aria-hidden="true" style={{ ["--d" as string]: 0.8, ["--fx" as string]: 1 }}>
        <g filter="url(#tb-rough-sm)">
          <path d="M20 34 C 8 26 2 19 2 11 a 9 9 0 0 1 18 -4 a 9 9 0 0 1 18 4 c 0 8 -6 15 -18 23 z" fill="#ff8fb4" />
          <path d="M9 9 a 5 5 0 0 1 6 -2" stroke="#ffd0df" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </svg>
      <svg className="ft ft--note" viewBox="0 0 44 52" aria-hidden="true" style={{ ["--d" as string]: 1.8, ["--fx" as string]: -1 }}>
        <g filter="url(#tb-rough-sm)">
          <rect x="2" y="2" width="40" height="48" rx="5" fill="#ffe9a8" />
          <path d="M10 16 h24 M10 26 h24 M10 36 h14" stroke="#c9a24a" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      <svg className="ft ft--star" viewBox="0 0 40 40" aria-hidden="true" style={{ ["--d" as string]: 0.6, ["--fx" as string]: -1 }}>
        <path d="M20 2 l5 13 l13 5 l-13 5 l-5 13 l-5 -13 l-13 -5 l13 -5 z" fill="#ffd27a" filter="url(#tb-rough-sm)" />
      </svg>
    </>
  );
}

/** The letter Bibo sends off: a folded paper plane with a heart seal. */
export function PaperPlane() {
  return (
    <svg viewBox="0 0 80 52" aria-hidden="true" overflow="visible">
      <g filter="url(#tb-rough-sm)">
        <path d="M2 26 L78 2 L50 50 L38 32 Z" fill="#fffaf5" />
        <path d="M38 32 L78 2 L28 28 Z" fill="#e3d3f2" />
        <path d="M54 30 c -4 -2.8 -6.4 -4.8 -6.4 -6.8 a 2.9 2.9 0 0 1 6.4 -1.4 a 2.9 2.9 0 0 1 6.4 1.4 c 0 2 -2.4 4 -6.4 6.8 z" fill="#ff8a4c" />
      </g>
    </svg>
  );
}

/** Two little elephants by a lantern: one telling a story, the other
 *  listening and nodding along. Lives in its own small SVG (not inside the
 *  big ground drawing) so their idle motion only repaints this box. */
export function Storyteller() {
  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" overflow="visible">
      <circle cx="34" cy="178" r="56" fill={P.glow} opacity="0.14" />
      <circle cx="34" cy="178" r="32" fill={P.glow} opacity="0.2" />
      <g filter="url(#tb-rough-sm)">
        <ellipse cx="200" cy="194" rx="150" ry="9" fill="#1e1238" opacity="0.35" />
        <g transform="translate(34 184)">
          <path d="M-10 -26 h20 l-3 -8 h-14 z" fill={P.violetDark} />
          <rect x="-12" y="-26" width="24" height="30" rx="6" fill="#ffe3a0" className="lantern-flame" />
          <path d="M-12 -14 h24" stroke={P.violetDark} strokeWidth="2.4" />
          <rect x="-14" y="4" width="28" height="6" rx="3" fill={P.violetDark} />
        </g>
      </g>
      {/* the storyteller, mirrored to face its friend; it looks at them */}
      <g transform="translate(212 48) scale(-0.6 0.6)" style={{ ["--ex" as string]: -0.75, ["--ey" as string]: 0.1 }}>
        <BiboFigure pose="tell" colors={{ body: "#bcd5f2", shade: "#93b2dc", scarf: "#7fd1ae", scarfDark: "#4fae86" }} />
      </g>
      {/* the listener, looking back at the storyteller */}
      <g className="listener" transform="translate(214 70) scale(0.52)" style={{ ["--ex" as string]: -0.8, ["--ey" as string]: 0.05 }}>
        <BiboFigure pose="listen" colors={{ body: "#f3c4d6", shade: "#dca0b8", ear: "#ffd3a8", scarf: "#ffc94a", scarfDark: "#e0a530" }} />
      </g>
      {/* what is being said, and how it lands */}
      <g className="talk" filter="url(#tb-rough-sm)">
        <path d="M186 4 h66 a18 18 0 0 1 0 36 h-46 l-14 12 l2 -12 h-8 a18 18 0 0 1 0 -36 z" fill={P.line} />
        <circle className="talk__dot" cx="200" cy="22" r="4.4" fill={P.violet} />
        <circle className="talk__dot" cx="218" cy="22" r="4.4" fill={P.violet} />
        <circle className="talk__dot" cx="236" cy="22" r="4.4" fill={P.violet} />
      </g>
      <path className="heart-pop" d="M300 76 c -6 -4 -10 -7.4 -10 -10.6 a 4.6 4.6 0 0 1 10 -2.2 a 4.6 4.6 0 0 1 10 2.2 c 0 3.2 -4 6.6 -10 10.6 z" fill="#ff8fb4" />
    </svg>
  );
}
