# Project memory

## Product intent & audience

- XOURELM is a premium fitness/training brand site (athlete imagery, Training, Philosophy, Gallery, CTA/Footer sections) aiming for an award-caliber (Awwwards-level) presentation.
- Audience is perceived as design-conscious; the site competes on atmosphere and art direction as much as content.

## Brand personality & voice

- Tone: cinematic, disciplined, obsessive. Core values surfaced in copy: DISCIPLINE / PRECISION / OBSESSION.
- Voice uses short, editorial, manifesto-like statements (Mindset / Method / Atmosphere / Result pillars).

## Visual design & UX direction

- Art direction: cinematic monochrome — all imagery graded as high-contrast black-and-white, blooming to full color on hover; unified photo-series feel.
- Atmosphere: subtle animated film-grain overlay across the whole site; dark base with crimson accent color as the sole brand accent.
- Typography: monumental headlines with tight tracking and ~0.95 leading, mixing solid / outlined / crimson treatments within one line; body copy at reduced opacity with tall editorial line spacing; ghost outlined background words (EVOLVE, JOIN, 2.0) anchor sections; monumental footer wordmark (~15vw, ~6% opacity).
- Editorial details: crimson `( 01 )`-style section indices with hairline rules; museum-style captions ("FIG. 01 / …", "PLATE 04 / …"); vertical sidebar text on portraits; coordinates and specimen labels; crosshair registration marks.
- Motion/interactions: marquee strips (editorial outline band after Training; brand-slogan band in final CTA), scroll-progress hairline under the navbar, magnetic buttons, hover zoom on gallery/training images.
- Layout: generous section padding for luxurious rhythm; staggered image offsets (print-magazine feel); hero uses layered typography, dual-gradient scrim, floating portrait with offset crimson frame, and a bottom meta strip.
- Components: bordered 2×2 manifesto grid (Philosophy); art-directed loader with percentage counter, tagline reveal, coordinates footer.
- Stack idioms: Vite + React, Tailwind, lucide-react icons, `@/` path alias; no extra UI packages (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Built a shared design-system/primitives layer first, then section-by-section redesign; loader, navbar, and grain wired via App.
- Chose B&W→color hover grade to unify mixed photography into one authored look.
- Ghost words, marquees, and giant footer wordmark chosen as signature Awwwards-style motifs tying sections together.
- Verification is build/type/lint only — no visual rendering available; user has been asked to report composition issues for tuning (hero portrait overlap, gallery offsets are flagged risk areas).

## Open questions & assumptions

- Crimson assumed to remain the single accent color; confirm if brand palette should expand.
- Actual visual rendering unverified — composition (hero overlap, stagger offsets) may need user-driven tuning.
- Whether loader and film grain should be reduced for performance/accessibility (reduced-motion) is unconfirmed.