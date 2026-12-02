import type { CSSProperties, ReactNode } from "react";
import { BiboFigure, type BiboColors } from "@/components/brand/bibo";

/**
 * Small illustrations for the "how Bibo looks after your story" cards.
 * Same picture-book style and the same elephants as the hero; their idle
 * animation comes from components/brand/bibo.css.
 */

const BLUE: BiboColors = { body: "#bcd5f2", shade: "#93b2dc", scarf: "#7fd1ae", scarfDark: "#4fae86" };
const MINT: BiboColors = { body: "#c7e6d8", shade: "#98c7b2", scarf: "#ffc94a", scarfDark: "#e0a530" };
const PINK: BiboColors = { body: "#f3c4d6", shade: "#dca0b8", ear: "#ffd3a8", scarf: "#8d62d0", scarfDark: "#6b3fa6" };

type Kind = "tell" | "deliver" | "promise" | "chat" | "done";

/** an elephant placed in the 300 x 210 art box */
function Ele({
  x, y, w, pose, colors, look = [0, 0], flip = false,
}: { x: number; y: number; w: number; pose: "stand" | "sit" | "tell" | "listen"; colors?: BiboColors; look?: [number, number]; flip?: boolean }) {
  const h = (w * 240) / 260;
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 260 240" overflow="visible">
      <g transform={flip ? "translate(260 0) scale(-1 1)" : undefined} style={{ "--ex": look[0], "--ey": look[1] } as CSSProperties}>
        <BiboFigure pose={pose} colors={colors} />
      </g>
    </svg>
  );
}

const Ground = ({ cx = 150, rx = 118 }: { cx?: number; rx?: number }) => (
  <ellipse cx={cx} cy="200" rx={rx} ry="10" fill="#2e1f5e" opacity="0.12" />
);

const Heart = ({ x, y, s = 1, fill = "#ff8fb4", className }: { x: number; y: number; s?: number; fill?: string; className?: string }) => (
  <path
    className={className}
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 12 c -8 -5.5 -13 -10 -13 -15 a 6.5 6.5 0 0 1 13 -3 a 6.5 6.5 0 0 1 13 3 c 0 5 -5 9.5 -13 15 z"
    fill={fill}
  />
);

const ART: Record<Kind, ReactNode> = {
  // 1 · you tell it, in your own words
  tell: (
    <>
      <Ground />
      <Ele x={52} y={50} w={170} pose="tell" colors={BLUE} look={[0.7, -0.5]} />
      <g className="art-fly" filter="url(#tb-rough-sm)">
        <path d="M206 44 L262 24 L244 62 L232 48 Z" fill="#fffaf5" />
        <path d="M232 48 L262 24 L222 46 Z" fill="#e3d3f2" />
        <path d="M200 58 q-14 10 -30 6" stroke="#fffaf5" strokeWidth="3" strokeDasharray="2 7" fill="none" strokeLinecap="round" />
      </g>
      <path className="art-twinkle" d="M54 40 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" fill="#ffc94a" />
    </>
  ),
  // 2 · Bibo delivers it, and the 24-hour clock starts
  deliver: (
    <>
      <Ground cx={140} />
      <Ele x={30} y={46} w={176} pose="stand" look={[0.8, -0.2]} />
      <g className="art-bob" filter="url(#tb-rough-sm)">
        <circle cx="244" cy="86" r="38" fill="#fffaf5" />
        <circle cx="244" cy="86" r="38" fill="none" stroke="#6b3fa6" strokeWidth="5" />
        <g className="art-hand">
          <path d="M244 86 V62" stroke="#2e1f5e" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path d="M244 86 L260 94" stroke="#ff8a4c" strokeWidth="5" strokeLinecap="round" />
        <circle cx="244" cy="86" r="4" fill="#2e1f5e" />
        <rect x="214" y="132" width="60" height="26" rx="13" fill="#6b3fa6" />
        <text x="244" y="150" textAnchor="middle" fontFamily="var(--font-jakarta), system-ui, sans-serif" fontWeight="800" fontSize="15" fill="#fff7ee">
          24 jam
        </text>
      </g>
    </>
  ),
  // 3 · the counsellor promises to keep it secret
  promise: (
    <>
      <Ground cx={130} />
      <Ele x={20} y={48} w={170} pose="listen" colors={MINT} look={[0.7, 0]} />
      <g className="art-bob" filter="url(#tb-rough-sm)">
        <path d="M222 72 v-16 a24 24 0 0 1 48 0 v16" stroke="#6b3fa6" strokeWidth="10" fill="none" strokeLinecap="round" />
        <rect x="206" y="70" width="80" height="70" rx="16" fill="#ff8a4c" />
        <rect x="206" y="70" width="80" height="12" rx="6" fill="#ffffff" opacity="0.25" />
        <Heart x={246} y={102} s={1.1} fill="#fffaf5" />
      </g>
      <Heart x={192} y={36} s={0.7} className="art-pop" />
    </>
  ),
  // 4 · you talk, at your own pace
  chat: (
    <>
      <Ground />
      <Ele x={6} y={66} w={150} pose="tell" colors={BLUE} look={[-0.8, 0]} flip />
      <Ele x={150} y={78} w={140} pose="listen" colors={PINK} look={[-0.8, 0.1]} />
      <g filter="url(#tb-rough-sm)">
        <g className="art-pop">
          <path d="M40 18 h70 a14 14 0 0 1 0 28 h-48 l-12 10 l2 -10 h-12 a14 14 0 0 1 0 -28 z" fill="#fffaf5" />
          <circle cx="58" cy="32" r="4" fill="#6b3fa6" />
          <circle cx="75" cy="32" r="4" fill="#6b3fa6" />
          <circle cx="92" cy="32" r="4" fill="#6b3fa6" />
        </g>
        <g className="art-pop art-pop--late">
          <path d="M190 30 h70 a14 14 0 0 1 0 28 h-12 l2 10 l-12 -10 h-48 a14 14 0 0 1 0 -28 z" fill="#fffaf5" />
          <Heart x={225} y={38} s={0.8} />
        </g>
      </g>
    </>
  ),
  // 5 · it is closed only when you feel better
  done: (
    <>
      <Ground />
      <Ele x={66} y={44} w={170} pose="sit" look={[0, -0.6]} />
      <g filter="url(#tb-rough-sm)">
        <g className="art-bob">
          <circle cx="250" cy="58" r="26" fill="#7fd1ae" />
          <path d="M238 58 l8 8 l16 -16" stroke="#fffaf5" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Heart x={48} y={58} s={0.9} className="art-pop" />
        <Heart x={70} y={30} s={0.6} fill="#ff8a4c" className="art-pop art-pop--late" />
      </g>
    </>
  ),
};

export function StepArt({ kind }: { kind: Kind }) {
  return (
    <svg className="step__svg" viewBox="0 0 300 210" aria-hidden="true" overflow="visible">
      {ART[kind]}
    </svg>
  );
}
