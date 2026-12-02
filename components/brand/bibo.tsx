import type { SVGProps } from "react";
import "./bibo.css";

/**
 * Bibo: a small, round elephant who listens and carries a student's story to
 * the person they trust. Elephants remember, and they look after their herd.
 *
 * Drawn flat, in a hand-cut picture-book style: solid fills, big round eyes,
 * thin pale hairlines for detail, and a soft wobble on every edge from the
 * shared #tb-rough-sm filter (see RoughDefs).
 *
 * pose="stand"   trunk raised, holding a sealed letter up (hero)
 * pose="sit"     trunk curled down, holding a blank ticket (close)
 * pose="tell"    sitting, mouth open, trunk waving: telling a story
 * pose="listen"  sitting, trunk curled, smiling: hearing one
 * pose="sad"     sitting, ears drooping, teary, trunk limp (404 page)
 *
 * Expression is driven from CSS (landing.css):
 *  - --ex / --ey (-1..1) on any ancestor: where the eyes look. The pupils
 *    move inside the whites, the face shifts a little, the brows follow.
 *  - data-mood="happy": eyes squeeze into arcs, the mouth opens in a grin.
 *  - data-act="hop" | "wiggle" | "wave": one-off gestures.
 *  - bf-* classes carry the idle loop (breathing, ears, tilt, blink).
 */
type Pose = "stand" | "sit" | "tell" | "listen" | "sad";

export const BIBO = {
  body: "#cfc7ee",
  shade: "#aea3dc",
  ear: "#ff9fb4",
  line: "#fff7ee",
  ink: "#1d1738",
  cheek: "#ff8fb4",
  scarf: "#ff8a4c",
  scarfDark: "#d4612a",
  paper: "#fffaf5",
  white: "#fffdf8",
};
export type BiboColors = Partial<typeof BIBO>;

/** Bibo as an SVG group in a 260 x 240 box, for use inside other drawings. */
export function BiboFigure({ pose = "stand", rough = true, colors }: { pose?: Pose; rough?: boolean; colors?: BiboColors }) {
  const C = { ...BIBO, ...colors };
  const stand = pose === "stand";
  const tell = pose === "tell";
  const sad = pose === "sad";
  // drooping ears: a static wrapper so the idle flap still plays on top
  const droopL = sad ? "rotate(-16 98 96)" : undefined;
  const droopR = sad ? "rotate(16 162 96)" : undefined;
  return (
    <g filter={rough ? "url(#tb-rough-sm)" : undefined} className={`bf bf--${pose}`}>
      {stand ? (
        <g className="bf-legs">
          <rect x="78" y="176" width="28" height="48" rx="13" fill={C.shade} />
          <rect x="154" y="176" width="28" height="48" rx="13" fill={C.shade} />
          <rect x="100" y="184" width="27" height="46" rx="13" fill={C.body} />
          <rect x="133" y="184" width="27" height="46" rx="13" fill={C.body} />
          <path d="M105 226 h6 M116 226 h6 M138 226 h6 M149 226 h6" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : null}

      <g className="bf-upper">
        <ellipse cx="130" cy="172" rx="60" ry="48" fill={C.body} />
        <path d="M86 196 C 100 210, 160 210, 174 196" stroke={C.line} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.6" />

        {/* scarf */}
        <path d="M82 134 C 108 152, 152 152, 178 134 L 180 150 C 152 168, 108 168, 80 150 Z" fill={C.scarf} />
        <g className="bf-scarf-tail">
          <path d="M154 154 L 172 186 L 156 190 L 146 158 Z" fill={C.scarfDark} />
        </g>
        <path d="M92 148 C 112 158, 148 158, 168 148" stroke={C.line} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="1 7" opacity="0.8" />

        <g className="bf-head">
          {/* ears hang behind the head and over the shoulders */}
          <g className="bf-ear bf-ear--l">
            <g transform={droopL}>
              <path d="M100 62 C 70 38, 22 50, 22 94 C 22 134, 60 152, 98 128 Z" fill={C.body} />
              <path d="M94 72 C 72 56, 38 66, 38 96 C 38 122, 66 134, 90 120 Z" fill={C.ear} />
              <path d="M50 84 C 52 100, 60 112, 74 118" stroke={C.line} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.75" />
            </g>
          </g>
          <g className="bf-ear bf-ear--r">
            <g transform={droopR}>
              <path d="M160 62 C 190 38, 238 50, 238 94 C 238 134, 200 152, 162 128 Z" fill={C.body} />
              <path d="M166 72 C 188 56, 222 66, 222 96 C 222 122, 194 134, 170 120 Z" fill={C.ear} />
              <path d="M210 84 C 208 100, 200 112, 186 118" stroke={C.line} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.75" />
            </g>
          </g>

          <ellipse cx="130" cy="96" rx="60" ry="56" fill={C.body} />
          <g className="bf-tuft">
            <path d="M122 42 q-3 -10 3 -15 M132 41 q1 -12 9 -13" stroke={C.shade} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          </g>

          {/* the face shifts a little toward where Bibo looks: a head turn */}
          <g className="bf-face">
            <g className="bf-eyes">
              <g className="bf-eyes-open">
                <ellipse cx="106" cy="90" rx="11" ry="12.5" fill={C.white} />
                <ellipse cx="154" cy="90" rx="11" ry="12.5" fill={C.white} />
                <g className="bf-pupils">
                  <circle cx="106" cy="91" r="6.6" fill={C.ink} />
                  <circle cx="154" cy="91" r="6.6" fill={C.ink} />
                  <circle cx="108.4" cy="88.2" r="2.2" fill={C.white} />
                  <circle cx="156.4" cy="88.2" r="2.2" fill={C.white} />
                </g>
                {sad ? (
                  // heavy lids, lower on the outside: a sad, tired look
                  <path d="M93 75 H119 V82 Q106 88 93 87 Z M141 75 H167 V87 Q154 88 141 82 Z" fill={C.body} />
                ) : null}
              </g>
              <g className="bf-eyes-happy" opacity="0">
                <path d="M95 94 q11 -14 22 0 M143 94 q11 -14 22 0" stroke={C.ink} strokeWidth="4.4" fill="none" strokeLinecap="round" />
              </g>
            </g>
            <g className="bf-brows">
              {sad ? (
                <path d="M95 77 q10 -2 19 -9 M146 68 q9 7 19 9" stroke={C.shade} strokeWidth="3.6" fill="none" strokeLinecap="round" />
              ) : tell ? (
                <path d="M95 70 q10 -8 20 -3 M145 67 q10 -5 20 3" stroke={C.shade} strokeWidth="3.4" fill="none" strokeLinecap="round" />
              ) : (
                <path d="M96 73 q10 -6 19 -2 M145 71 q9 -4 19 2" stroke={C.shade} strokeWidth="3.4" fill="none" strokeLinecap="round" />
              )}
            </g>
            <g className="bf-cheeks">
              <ellipse cx="91" cy="112" rx="9" ry="5.5" fill={C.cheek} opacity="0.85" />
              <ellipse cx="169" cy="112" rx="9" ry="5.5" fill={C.cheek} opacity="0.85" />
            </g>

            {tell ? (
              <>
                {/* mouth open mid-sentence */}
                <g className="bf-talk-mouth">
                  <ellipse cx="146" cy="126" rx="7" ry="8" fill={C.ink} />
                  <ellipse cx="146" cy="130" rx="4.4" ry="3.2" fill={C.cheek} />
                </g>
                <g className="bf-trunk">
                  <path d="M130 106 C 130 132, 112 146, 98 134 C 88 126, 86 112, 92 102" stroke={C.shade} strokeWidth="25" fill="none" strokeLinecap="round" />
                  <path d="M130 106 C 130 132, 112 146, 98 134 C 88 126, 86 112, 92 102" stroke={C.body} strokeWidth="19" fill="none" strokeLinecap="round" />
                  <path d="M122 122 q7 4 13 -1 M100 128 q4 -6 -1 -12" stroke={C.line} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
                </g>
              </>
            ) : sad ? (
              <>
                <path d="M109 127 q7 -7 15 -1" stroke={C.ink} strokeWidth="2.8" fill="none" strokeLinecap="round" />
                <path className="bf-tear" d="M96 102 c -3 5 -4 8 -1 10 c 3 1 5 -2 3 -6 z" fill="#8fd3ff" />
              </>
            ) : (
              <>
                <path className="bf-mouth-smile" d="M108 121 q7 8 15 2" stroke={C.ink} strokeWidth="2.8" fill="none" strokeLinecap="round" />
                <g className="bf-mouth-open" opacity="0">
                  <path d="M104 118 q10 16 22 2 z" fill={C.ink} />
                  <path d="M108 124 q6 5 13 0" stroke={C.cheek} strokeWidth="3" fill="none" strokeLinecap="round" />
                </g>
              </>
            )}

            {stand ? (
              <g className="bf-trunk">
                <path d="M130 106 C 130 140, 152 152, 174 138 C 190 128, 196 106, 199 86" stroke={C.shade} strokeWidth="27" fill="none" strokeLinecap="round" />
                <path d="M130 106 C 130 140, 152 152, 174 138 C 190 128, 196 106, 199 86" stroke={C.body} strokeWidth="21" fill="none" strokeLinecap="round" />
                <path d="M123 122 q8 4 15 0 M130 138 q7 5 15 1 M180 126 q7 2 12 -3 M188 108 q6 1 11 -2" stroke={C.line} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
                <g className="bibo-letter" transform="translate(206 64) rotate(14)">
                  <rect x="-26" y="-18" width="52" height="36" rx="5" fill={C.paper} />
                  <path d="M-23 -14 L0 3 L23 -14" fill="none" stroke="#e6cbbd" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M0 13 c -5 -3.5 -8 -6 -8 -8.5 a 3.6 3.6 0 0 1 8 -1.8 a 3.6 3.6 0 0 1 8 1.8 c 0 2.5 -3 5 -8 8.5 z" fill={C.scarf} />
                </g>
              </g>
            ) : null}

            {pose === "sit" ? (
              <>
                <g className="bibo-ticket">
                  <rect x="94" y="150" width="72" height="50" rx="7" fill={C.paper} transform="rotate(-4 130 175)" />
                  <path d="M106 168 h44 M106 182 h28" stroke="#d9cfe3" strokeWidth="3" strokeLinecap="round" transform="rotate(-4 130 175)" />
                </g>
                <path d="M130 106 C 128 130, 124 146, 132 158" stroke={C.shade} strokeWidth="26" fill="none" strokeLinecap="round" />
                <path d="M130 106 C 128 130, 124 146, 132 158" stroke={C.body} strokeWidth="20" fill="none" strokeLinecap="round" />
                <path d="M122 124 q8 4 15 0 M121 140 q8 4 15 0" stroke={C.line} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
              </>
            ) : null}

            {sad ? (
              <g className="bf-trunk">
                <path d="M130 106 C 131 136, 130 156, 120 168 C 112 177, 102 172, 108 164" stroke={C.shade} strokeWidth="25" fill="none" strokeLinecap="round" />
                <path d="M130 106 C 131 136, 130 156, 120 168 C 112 177, 102 172, 108 164" stroke={C.body} strokeWidth="19" fill="none" strokeLinecap="round" />
                <path d="M123 124 q8 4 15 0 M122 144 q8 4 14 0" stroke={C.line} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
              </g>
            ) : null}

            {pose === "listen" ? (
              <g className="bf-trunk">
                <path d="M130 106 C 128 134, 128 152, 140 160 C 150 166, 156 156, 148 150" stroke={C.shade} strokeWidth="25" fill="none" strokeLinecap="round" />
                <path d="M130 106 C 128 134, 128 152, 140 160 C 150 166, 156 156, 148 150" stroke={C.body} strokeWidth="19" fill="none" strokeLinecap="round" />
                <path d="M122 124 q8 4 15 0 M124 142 q8 4 14 -1" stroke={C.line} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
              </g>
            ) : null}
          </g>
        </g>
      </g>

      {!stand ? (
        <g className="bf-feet">
          <ellipse cx="100" cy="214" rx="20" ry="13" fill={C.body} />
          <ellipse cx="160" cy="214" rx="20" ry="13" fill={C.body} />
          <path d="M88 220 h5 M98 222 h5 M155 222 h5 M165 220 h5" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
}

type BiboProps = SVGProps<SVGSVGElement> & { pose?: Pose; title?: string; colors?: BiboColors };

export function Bibo({ pose = "stand", title, className, colors, ...rest }: BiboProps) {
  const labelled = Boolean(title);
  return (
    <svg
      viewBox="0 0 260 240"
      className={className}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      overflow="visible"
      {...rest}
    >
      {labelled ? <title>{title}</title> : null}
      <BiboFigure pose={pose} colors={colors} />
    </svg>
  );
}

/** Wordmark: Bibo's face as a small mark beside the name. */
export function BiboMark({ className }: { className?: string }) {
  const C = BIBO;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <ellipse cx="8" cy="18" rx="7.5" ry="9" fill={C.body} />
      <ellipse cx="8.6" cy="18.4" rx="4.6" ry="6" fill={C.ear} />
      <ellipse cx="32" cy="18" rx="7.5" ry="9" fill={C.body} />
      <ellipse cx="31.4" cy="18.4" rx="4.6" ry="6" fill={C.ear} />
      <circle cx="20" cy="19" r="12" fill={C.body} />
      <path d="M20 23 C 20 30, 22 34, 27 34" stroke={C.body} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="15.6" cy="17.6" r="1.9" fill={C.ink} />
      <circle cx="24.4" cy="17.6" r="1.9" fill={C.ink} />
      <ellipse cx="13.4" cy="22.4" rx="2.2" ry="1.3" fill={C.cheek} />
      <ellipse cx="26.6" cy="22.4" rx="2.2" ry="1.3" fill={C.cheek} />
    </svg>
  );
}
