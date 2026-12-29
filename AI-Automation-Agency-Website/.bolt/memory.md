# Project memory

## Product intent & audience

- Multi-section marketing/landing-style site (multiple animated page sections such as fade-in and tilt effects).
- Expected to be production-quality; user prioritizes resolving runtime/build issues so the preview loads.

## Brand personality & voice

- Polished, premium, calm — closer to a high-end agency aesthetic than playful or "techy."
- User reacts negatively to effects that feel unprofessional or gimmicky (e.g. rejected the text-scramble headline effect).

## Visual design & UX direction

- Motion is core but should be subtle and choreographed: scroll-reveal fade-ins, 3D tilt hover effects, staggered word-by-word reveals.
- Avoid layout-shifting text animations (letter swaps, size changes on load) — elements should occupy final position from the start.
- Avoid "hacker movie"-style effects (scramble/decode text).
- Motion should feel natural: prefer cubic/deceleration-style easing; fast start easing out to a stop reads as calmer than linear or repeating motion.
- Hero choreography: elements arrive as one smooth sequence — badge fades up first, then headline, then paragraph, then CTA — with tightened timings (no long delays).
- Chosen hero headline treatment: text appears immediately in final position; a **single** soft sheen of light sweeps across the gradient text shortly after load. Sheen implemented via keyframes sweeping across oversized gradient text so it travels cleanly; text itself never moves.
- Sheen tuning: user requested one sweep only (no repeat/loop), a slower overall duration, and a fast-start → gradual-stop easing curve via cubic transition curves so the gradient settles naturally.
- Uses Tailwind CSS classes, React hooks, and lucide-react icons (per `.bolt/prompt` conventions); no additional UI/icon theme packages unless requested.
- An animation library is a declared project dependency, installed and expected to remain available.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react for icons/logos.
- Animation dependency was referenced in config but missing from `node_modules`; installed it to clear the Vite error overlay rather than removing usage — motion is intentional to the design.
- Verified project builds after the fix; import resolution confirmed.
- Hero headline animation: user rejected text-scramble (layout jump); chose a one-time highlight sweep from four layout-stable options. **Sheen is implemented**; oversized gradient text lets the highlight travel.
- Sheen revision 1: rebuilt as a single pass (no repeat, no second band), started fast and decelerating to zero (cubic/exponential-decay easing), gradient settling into resting state; total sweep lengthened to ~2.4s so it feels calm rather than flashy.

## Open questions & assumptions

- Assumed the animation library's usage is wanted (kept it rather than refactoring to CSS-only animations).
- Not yet confirmed whether the user wants other missing/unused dependencies audited.
- Sheen timing/intensity: user gave direction (single, slower, eased); await validation of the revised easing and ~2.4s duration after preview refresh — adjust speed/subtlety if it still feels off.
- Whether other sections' motion should adopt the same cubic deceleration curve for consistency is unconfirmed.