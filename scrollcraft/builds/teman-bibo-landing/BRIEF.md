# BRIEF: Teman Bibo, landing page (Beranda)

Status: **partially interviewed** (2026-12-01). The answers marked *[user]* came from
the interview. The items marked *[authored]* were derived from the PRD and the answers
above, since the user asked to be consulted only where things were unclear.

## The eight topics

1. **Vibe** *[user: "Warm & playful"]* soft colours, rounded shapes, friendly to
   teenage students, still credible for teachers and judges. *[authored]* references:
   a children's picture book about a messenger bird; the hand-filled stamps on a
   school library card; an Indonesian train ticket stub.
2. **Scroll journey** *[authored, from PRD §5 and §10]*: Bibo greets you → why so many
   choose silence → you choose who knows your identity → the BK confirms, the chat
   begins → what happens when nobody responds (the deadline runs out, the case goes up
   to Satgas) → what is protected → start here.
3. **Energy curve** *[authored]*: calm at the open, dims in the "silence" section, light
   at anonymity, steady at handling, holds its breath and then **jolts** at the deadline,
   calm and firm at protection, warm at the close.
4. **The one moment** *[user: "Deadline runs out → auto-escalation"]*.
5. **What no other site does** *[authored, from (4)]*: one report ticket travels with the
   visitor through the whole page and escalates itself when its deadline runs out.
6. **Aesthetic range** *[user: "Warm & playful"]* (playful family, taste floor still applies).
7. **One world vs scenes** *[user: "Separate scenes"]*: each section has its own
   ground, with hard cuts, no drift.
8. **Assets** *[user: "Mascot, design one for me" + "Build in code (free)"]*:
   Bibo is drawn in SVG, every layer is code. No generated images, no photos of children.

## Grammar: *Ticket lifecycle* (a new grammar, named)

- **Unit:** one section = one status in the life of a report (Diterima, Dikonfirmasi, Ditangani,
  Dieskalasi, Selesai), plus a prologue before the ticket exists.
- **Nav:** the status tracker on the ticket (fixed ticket stub) is the navigation;
  its status chips are clickable and jump to their section. The top bar only holds the wordmark,
  Masuk, and the CTA.
- **Sequence:** follows the report's state machine, not a marketing argument.
- **Ending:** the ticket is "handed over" to the visitor: the stub becomes a blank ticket
  holding the CTA.
- **Bans:** `scrub` (no video), `drift` (hard cut per status), kinetic headline stacks,
  `spotlight`, `magnet`, counters (no real numbers), invented statistics.

Why the other seven lost: *filmic one-shot* contradicts the "separate scenes" answer;
*chaptered editorial* forbids media above the fold while the mascot hero is required;
*live surface* forbids marketing chrome and kinetic headlines, too cold for frightened
students; *continuous world* was rejected in the interview; *typographic poster* throws away
the mascot; *gallery* has no "options" to browse; *split stage* fits only one
act (with/without escalation), not the whole page; *rhythmic cutlist* is too loud for
victims.

## Feeling curve (before the score)

| Act | Feeling | Cause on screen |
|---|---|---|
| 1 Prologue | Welcomed | Bibo carries a letter between the layers of a school sky, headline behind it |
| 2 Silence | Recognition (heavy) | The ground dims; three reasons for staying silent are named honestly |
| 3 Diterima | Relief | Your name dissolves into a tracking code as you choose Anonymous |
| 4 Ditangani | Trust | The handling timeline slides sideways: agreement, confirmation, chat, face to face |
| 5 **Dieskalasi** | Held breath → jolt | The clock runs down while the BK lane stays silent; at 00.00 the ticket jumps to Satgas |
| 6 Terjaga | Confidence | What is protected, short and plain |
| 7 Selesai | Determination, warmth | The stub becomes a blank ticket in your hand; one action |

## Peak

> "There's a clock running on the report, the teacher doesn't open it, and the moment
> it hits zero the report jumps to Satgas on its own. Nobody pressed anything."

Lives in act 5. It gets the largest span (3.6vh), and act 4 before it is calm.

## Tell-someone sentence

> It's the site where you watch a bullying report's clock run out, and the case
> moves itself to Satgas without anyone pressing a button.

## Authored silence

Act 5, p 0 to 0.12: only the ticket and the clock, no copy. Intentional.

## Score

| Beat | Device | Why |
|---|---|---|
| Prologue | `pin` + `parallax` (5 planes) | Dimensional hero; Bibo between the mid and front planes |
| Silence | `flow` + `in` | Plain text, like a document, quiet |
| Diterima | `reveal` + an interactive toggle | A wipe = a change of state (name → code) |
| Ditangani | `pan` | Lateral = a process timeline |
| Dieskalasi | `pin` (span 3.6) + signature | Pressure, then the jolt |
| Terjaga | `flow` + `in` (asymmetric) | Information, compressed |
| Selesai | `reveal` + ticket-stub close | The ticket resolves and holds |

Families: pin, parallax, flow, reveal, pan = 5. No device twice in a row.

## Signature move

**A ticket that travels with you.** A fixed stub (desktop: lower left; phone: bottom bar)
carries the tracking code, a deadline countdown, and the status chips. Its status changes as
the visitor passes each section; in act 5 its countdown runs out along with the stage, the
stub flashes red and stamps "Dieskalasi otomatis". At the close the stub opens into the CTA.

## Content constraints

- No invented numbers. The countdown is labelled "Simulasi".
- Real emergency contacts: SAPA 129 (KemenPPPA, phone 129, WhatsApp 08111-129-129), 112.
- Red is only for the urgent/escalation status (PRD §10).
- The word "diagnosis" does not appear.

## Revision 1 (2026-12-01, user request)

- *[user]* "aku ingin maskot mempunyai 3d model, lowpoly tidak apa apa": Bibo is now a
  low-poly 3D model (three.js, primitives + flat shading, no model file) in the hero and
  close. This is an explicit exception to the "no low-poly by default" rule: it applies only
  to the mascot; the world stays SVG layers. The SVG stays as the poster/fallback.
- *[user]* hero copy warmer, more empathetic, with a charming invitation to Bibo. New CTA
  label everywhere: "Cerita ke Bibo". Bibo's speech bubble: "Aku di sini, kok."

## Revision 2 (2026-12-01, user request)

- *[user]* "background juga memiliki art style seperti ini tetapi tetap charming dan menghibur
  untuk korban bullying" (references: a whimsical vector dusk landscape with cute creatures).
  Authored as an original scene, not a copy of the reference: violet→pink→orange dusk sky,
  layered warm ridges, a school with lit windows, mushroom trees, fireflies, and Bibo's
  friends (small round birds) with a lantern.
- The page now reads as time of day: dusk (hero) → night (silence, with stars) → morning
  (Diterima, mint) → ... → dusk again at the close, where every friend sits around one campfire:
  "Kamu nggak sendirian."

## Revision 3 (2026-12-02, user request)

- *[user]* "navbar sebaiknya transparan dan menyatu dengan background": the bar is transparent with
  light text over the dusk hero (data-tone="dusk") and becomes solid paper once the hero has scrolled past.
- *[user]* "animasi hero section lebih sinematis, dengan menempatkan teks di tengah" (references: a
  Soul-film concept page where characters interact with giant type, a 3D education landing page with
  a centred character and floating objects, a 404 page with a centred object composition).
  New hero: centred copy, Bibo 3D centre-bottom, floating keepsakes (envelope, paper plane, heart,
  note, star). Scroll timeline (span 2.6): Bibo rises toward the camera and the headline words part
  outward to let him through; the camera tilts up (ground and hills drop away), Bibo exits the top of
  frame, and the second beat lands centred in the night sky, handing off to the night "silence"
  section. Every layer leans slightly with a fine pointer. Driven entirely by --sc-p in CSS;
  components/landing/hero-cinema.tsx supplies word vectors, the pointer, and the bar tone.
- Reduced motion: no movement; the fades remain, Bibo fades out, and the second beat sits higher.

## Revision 4 (2026-12-02, user request)

- *[user]* "aku ingin menggunakan art style PIXAR" → interviewed: Bibo + hero background, code only
  (three.js, no generated images). Style is inspired by animated-film 3D; no Pixar characters or
  assets are used. The hero is now one 3D shot (components/landing/hero-scene.tsx): sky dome shader,
  rounded peaks and hills in fog, school with emissive windows, mushroom trees, Bibo's friends with a
  lantern point light, fireflies, floating keepsakes, ACES tone mapping, soft shadows. Characters come
  from lib/three/bird.ts (smooth body with sheen, glossy eyes with sparkles, caring brows).
  The scroll camera dollies and tilts; Bibo sweeps over the viewer's head before the second beat.
  Adaptive quality drops pixel ratio, then shadows, when frames run slow.
- *[user]* tactile button design system (references: light and dark tactile UI kits): .btn,
  .btn--secondary, .btn--dark, .btn--danger, .btn--sm, .btn--icon, .chip, .segmented in globals.css.
- *[user]* following sections continue the hero's world: every section is now dusk/night
  (silence → moonrise → twilight rail → deep-night deadline → pre-dawn → dusk campfire), content on
  light "paper" cards; the bar becomes a translucent night strip after the hero.
- *[user]* removed the floating simulated ticket stub (the original signature move). The deadline
  clock is now driven only inside the #tenggat act (components/landing/peak-clock.tsx).

## Revision 5 (2026-12-02)
- Art direction changed from 3D (three.js) to a flat, hand-cut picture-book style (user reference: Oreo "Penuh Keajaiban" spot): solid fills, dot eyes, pale hairline details, #tb-rough displacement wobble on every edge, paper grain over the page. The purple dusk sky stays.
- Bibo is now a small lavender elephant with a tangerine scarf (not a bird). Hero: trunk raises a letter; on scroll the letter leaves as a paper plane and climbs through the parting headline while the camera tilts to the sky. Close: Bibo sits holding a blank ticket. Friends are two kids with a lantern.
- three, @types/three, hero-scene.tsx, bibo-3d.tsx and lib/three/bird.ts removed.
- Hero beat rewritten to side with the victim: "Yang terjadi padamu bukan salahmu. Kamu berhak merasa aman, dan Bibo ada di pihakmu."
- Seams: each section now starts on the exact colour the previous one ends on; the hero tilt fades into #3a2569; the handled rail fades back to night before the peak.
