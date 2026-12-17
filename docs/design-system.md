# Design system

> Tokens and rules. Source of truth in code: `src/styles/tokens.css` (exposed to Tailwind via `@theme`).
> Naming: kebab-case in code (`--color-ink`), `/` in Figma (`color/ink`). No loose hex/px values in components.

Status: **F2-01…F2-04 approved; tokens set up in Figma (F2-05).**

## Typography

Status: **A approved (2026-11-12): Barlow Condensed (display Black / heading Bold) + Barlow (text Regular / SemiBold) + IBM Plex Mono (data).** Figma: `01 Foundations` › "F2 · Typography (F2-01)". All fonts: Google Fonts, SIL OFL, self-hosted with `next/font/google`. Availability verified on fonts.googleapis.com and in Figma (2026-11-12).

| | A — Barlow Condensed + Barlow + IBM Plex Mono ★ | B — Anton + Inter + JetBrains Mono | C — Big Shoulders Display + Public Sans + Space Mono |
|---|---|---|---|
| Voice | Swiss-industrial superfamily (from highway signage: civic/infrastructure) | Poster punch, neutral UI text | Civic-industrial (Chicago signage + US gov system), quirky mono |
| Display / heading / text / mono | Cond Black · Cond Bold · Regular/SemiBold · Plex Mono Regular | Anton · Inter Bold · Inter Regular/SemiBold · JetBrains Mono | BSD Black · BSD ExtraBold · Public Sans Regular/SemiBold · Space Mono |
| UX | + Legible body; condensed display fits long names at 390 px | + Inter great for forms. − Anton single weight, very common | + Public Sans very legible. − Space Mono wide (spec rows wrap); BSD needs ≥ 40 px |
| Conversion | + Calm form copy, loud-but-disciplined display | + Loudest hero. − Template-like pairing | + Most distinctive. − Three voices to balance |
| Perf (woff2, approx.) | Static family → ~5 files ≈ 120–150 KB | ≈ 110 KB | ≈ 130 KB |

### Fluid scale (shared by all options; clamp between 390 and 1440 px)

| Token (Figma `font/size/…` · CSS `--font-size-…`) | 390 px | 1440 px | Role |
|---|---|---|---|
| display-xl | 150 | 360 | Hero word ("OPUS") |
| display-l | 54 | 128 | Headlines, project names in hero |
| heading-1 | 40 | 72 | Page titles |
| heading-2 | 28 | 48 | Section titles |
| heading-3 | 20 | 28 | Card titles |
| body-l | 18 | 20 | Intros |
| body | 16 | 18 | Body, form inputs (≥ 16 px avoids iOS zoom) |
| small | 14 | 15 | Secondary text |
| caption | 12 | 13 | Mono metadata, spec labels |

Formula: `clamp(min, min − slope·3.9px + slope·vw, max)` with `slope = (max − min) / 10.5` (vw). Example body: `clamp(1rem, 0.954rem + 0.19vw, 1.125rem)`.

Recommendation: **A**.

## Color

Status: **A approved (2026-11-12) with Santiago's accent change: `#FF5A1F` → `#FF5B14` (more electric/neon). Ratios unchanged: on-accent/accent 6.1:1, accent/paper 2.7:1 (→ 2 px ink border on light), white/accent 3.1:1 (never white text on the CTA).** Figma: `01 Foundations` › "F2 · Color (F2-02)". Ratios computed with the WCAG 2.x relative-luminance formula.

Tokens (all options): `color/ink` · `paper` · `muted` (secondary text on paper) · `concrete` (secondary on ink, decorative borders, disabled) · `accent` · `on-accent` · `error` · `success` · `overlay` (ink at 65% over photos) · `focus` (3 px ring, 2 px offset; ink on light, paper on dark).

| Token | A — Concrete + Signal Orange ★ | B — Strict monochrome | C — Ink + Acid Green |
|---|---|---|---|
| ink | `#111111` | `#000000` | `#0B0F0C` |
| paper | `#F2F0EB` | `#FFFFFF` | `#EEF0EA` |
| muted | `#5C5A55` | `#595959` | `#545A55` |
| concrete | `#C9C6BF` | `#D9D9D9` | `#C5CAC3` |
| accent | `#FF5B14` (was `#FF5A1F`) | `#000000` (= ink) | `#C8FF2E` |
| on-accent | `#111111` | `#FFFFFF` | `#0B0F0C` |
| error | `#B3001B` | `#C00000` | `#B3261E` |
| success | `#1E6B34` | `#1A7F37` | `#1E6B3A` |

| Pair | A | B | C |
|---|---|---|---|
| ink / paper | 16.6 ✓ | 21.0 ✓ | 16.8 ✓ |
| muted / paper | 6.1 ✓ | 7.0 ✓ | 6.2 ✓ |
| on-accent / accent (CTA text) | 6.1 ✓ | 21.0 ✓ | 16.4 ✓ |
| accent / ink (CTA on dark) | 6.1 ✓ | 1.0 ✗ (CTA inverts to paper) | 16.4 ✓ |
| accent / paper (CTA edge, needs 3:1) | 2.7 ✗ → 2 px ink border | 21.0 ✓ | 1.0 ✗ → ink border / ink surface |
| error / paper | 6.3 ✓ | 6.5 ✓ | 5.7 ✓ |
| success / paper | 5.8 ✓ | 5.1 ✓ | 5.7 ✓ |
| paper / overlay (ink 65% over pure white) | ≥ 4.5 ✓ | ≥ 4.5 ✓ | ≥ 4.5 ✓ |

Overlay: ink 55% is enough for display text (large, 3:1) but body text over photos needs ≥ 60–65% → token fixed at 65%.

Recommendation: **A** — the CTA is the only orange element on screen (maximum salience); rule: CTA on light surfaces gets a 2 px ink border; errors always icon + text (orange ≈ red family).

## Grid & spacing

Status: **A approved (2026-11-12): Swiss 4/12, base-4 spacing; B's hairline column rules allowed only as ornament (spec sheet, Studio timeline).** Figma: `01 Foundations` › "F2 · Grid & spacing (F2-03)" (real Figma layout grids on each frame).

| | A — Swiss 4 / 12 · base 4 ★ | B — Dense modular 6 / 12 · base 8 · visible grid | C — Editorial asymmetric 4 / 16 · base 4 + 8 px baseline |
|---|---|---|---|
| Mobile 390 | 4 cols · margin 16 · gutter 16 | 6 cols · margin 12 · gutter 8 | 4 cols · margin 20 · gutter 12 + 8 px baseline |
| Desktop 1440 | 12 cols · margin 48 · gutter 24 · full-bleed | 12 cols · margin 24 · gutter 8 · hairline column rules drawn on the page | 16 cols · margin 64 · gutter 16 · asymmetric splits (10/6, 5/11) |
| UX | + Same 16 px margins as the approved low-fi → zero rework; 12 divides into 2/3/4/6 | + Rigorous, flexible. − 12 px margins tight for reading; hairlines add noise | + Most editorial, strict vertical rhythm. − Hard to hold in code (line-heights snap to 8); more QA |
| Conversion | Predictable; full-width CTA on mobile | − Grid competes with photos/CTA | + Elegant project pages. − Rework of margins |

### Spacing scale (shared)
`space/N = N × 4 px` (CSS `--space-N`, Tailwind-compatible): 0 · 1=4 · 2=8 · 3=12 · 4=16 · 6=24 · 8=32 · 12=48 · 16=64 · 24=96 · 32=128 · 48=192.
Usage: 1–3 inside components · 4 = mobile margin/default gap · 6–8 between blocks · 12–16 between mobile sections · 24–48 desktop sections. Touch targets ≥ 44 px (48 in practice). Section rhythm: `--space-section` 64 → 160 (fluid, same formula as type: `clamp(4rem, 1.7714rem + 9.1429vw, 10rem)`).

Recommendation: **A**, borrowing B's hairline column rules only as ornament in selected sections (spec sheet, Studio timeline).

## Motion

Status: **A approved (2026-11-12): Mechanical (hard cuts).** Figma: `01 Foundations` › "F2 · Motion (F2-04)". Fixed for all options: parallax P1 + P2 (approved F1-03b), `transform`/`opacity` only, native scroll, `gsap.context()` + `revert()` on unmount.

| Token | A — Mechanical ★ | B — Heavy mass | C — Editorial calm |
|---|---|---|---|
| duration/fast | 100 ms | 200 ms | 150 ms |
| duration/base | 200 ms | 450 ms | 300 ms |
| duration/slow | 400 ms | 900 ms | 600 ms |
| duration/xslow | 700 ms | 1400 ms | 900 ms |
| easing/standard | `cubic-bezier(0.7, 0, 0.3, 1)` | `cubic-bezier(0.16, 1, 0.3, 1)` | `cubic-bezier(0.2, 0, 0, 1)` |
| easing/enter | `cubic-bezier(0.2, 0.9, 0.3, 1)` | `cubic-bezier(0.22, 1, 0.36, 1)` | `cubic-bezier(0, 0, 0.2, 1)` |
| easing/exit | `cubic-bezier(0.7, 0, 1, 0.5)` | `cubic-bezier(0.64, 0, 0.78, 0)` | `cubic-bezier(0.4, 0, 1, 1)` |
| CTA hover / press | Instant color swap to ink · press shifts 4 px (100 ms) | Lift 4 px + shadow (450 ms) | Opacity 0.85 (150 ms) |
| Headline reveal | Lines slide up from a mask, 400 ms, 60 ms stagger | Rise 40 px + fade, 900 ms, 120 ms stagger | Fade + rise 16 px, 600 ms |
| Image reveal | Ink block wipes off (scaleX), 400 ms | Ink curtain lifts (scaleY), 900 ms | Fade in, 600 ms |
| Page transition | Ink panel cover/uncover ≤ 450 ms total | Full curtain 700 + 700 ms | Crossfade 300 ms |
| UX | + Fast, decisive, good INP perception. − Abrupt if overused | + Cinematic. − Sluggish when repeated; delays content | + Safe. − Generic, least brutalist |
| Conversion | + CTA reacts instantly; nothing delays reading/tapping | − Users wait 0.9–1.4 s for content/CTA | Neutral |

### prefers-reduced-motion: reduce (all options)
- No parallax (P1/P2 static) and no Lenis — native scroll only.
- No translate/scale animations: reveals are instant or an opacity fade ≤ 150 ms.
- Page transitions: instant swap.
- Hover/focus state changes keep working (state, not motion).
- Studio timeline spine drawn fully from the start.
- Implementation: one `useReducedMotion()` hook + `@media (prefers-reduced-motion: reduce)` zeroing `--motion-duration-*` (except `fast` for fades).

Recommendation: **A** — the approved parallax provides the cinematic moment; the rest of the UI stays instant and decisive.

## Tokens

Figma: **Variables** (free plan = 1 mode per collection) + **Text styles**. Sheet: `01 Foundations` › "F2 · Tokens (F2-05)" (color swatches bound to variables). Every variable has WEB code syntax `var(--<name with / → ->)`.

| Collection | Variables | Notes |
|---|---|---|
| Color | `color/ink · paper · muted · concrete · accent · on-accent · error · success · focus · overlay` | overlay = ink @ 65% alpha |
| Space | `space/0…48` (N × 4 px) · `radius/none` · `border/width/hairline (1) · default (2) · focus (3)` · `focus/offset (2)` · `touch/min (44)` | brutalist: radius always 0 |
| Type | `font/family/display · heading · text · mono` · `font/weight/display (900) · heading (700) · text (400) · text-strong (600) · mono (400)` · `font/line-height/display (86%) · heading (95%) · text (150%) · mono (140%)` · `font/letter-spacing/display (−1.5%)` | |
| Responsive · Mobile 390 | `font/size/display-xl … caption` (mobile values) · `grid/columns (4) · margin (16) · gutter (16)` · `space/section (64)` | same names in both collections |
| Responsive · Desktop 1440 | same names, desktop values (`grid` 12 / 48 / 24, `space/section` 160) | |
| Motion | `motion/duration/fast (100) · base (200) · slow (400) · xslow (700)` · `motion/easing/standard · enter · exit` · `motion/stagger/line (60)` · `motion/parallax/photo (0.7) · type (0.45)` · `motion/overlay/opacity (65)` | |

Text styles: `Mobile/<size>` and `Desktop/<size>` for the 9 sizes + `ui-button` (Barlow SemiBold), font size **bound** to the matching variable.

### Mapping to code (`src/styles/tokens.css`, built in F6-02)

Status: **done 2026-12-16.** Values read from the Figma Variables the same day (all 84 matched this file; 1 added, see below → 85).

- **`src/styles/tokens.css`** is the single source of truth:
  - `@theme static` holds the tokens whose names are also Tailwind namespaces: `--color-*` (Tailwind's default palette cleared), `--breakpoint-md` 48rem / `--breakpoint-lg` 64rem (others cleared), `--radius-none` (others cleared), no shadows, `--spacing: 0.25rem` (so `p-4` = `space/4`).
  - `:root` holds the rest 1:1 (`--space-N`, `--border-width-*`, `--focus-offset`, `--touch-min`, `--layout-*`, `--grid-*`, `--font-family-*`, `--font-weight-*`, `--font-line-height-*`, `--font-letter-spacing-display`, `--font-size-*`, `--motion-*`).
- **Fluid values:** the two responsive collections collapse into one token, `clamp(min, min − slope·3.9px + slope·vw, max)` with `slope = (max − min) / 10.5` (computed by script, 4 decimals). E.g. `--font-size-body: clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem)`. Same formula for `--space-section` (64 → 160), `--grid-margin` (16 → 48) and `--grid-gutter` (16 → 24).
- **Stepped values:** `--layout-nav-height` 56 → 72 and `--grid-columns` 4 → 8 (md) → 12 (lg) switch by media query.
- **Fonts:** `src/app/fonts.ts` loads Barlow Condensed 700/900, Barlow 400/600 and IBM Plex Mono 400 (not preloaded) with `next/font/google`; their CSS variables feed `--font-family-*`.
- **Tailwind mapping** (`src/app/globals.css`, `@theme inline`): `font-display · font-heading · font-text · font-mono`, `text-display-xl … text-caption` (size + role line-height; Tailwind's default sizes cleared), `ease-standard · enter · exit`.
- **Text styles → utilities:** `type-display-xl`, `type-display-l`, `type-heading-1/2/3`, `type-body-l`, `type-body`, `type-small`, `type-caption`, `type-ui-button` (`@utility`, one per Figma text style: family + weight + size + line-height + tracking). Components use these, not hand-made combinations.
- **New token:** `font/line-height/ui` = 100 % (`--font-line-height-ui: 1`), the line-height of the `ui-button` text style; added to Figma too.
- **Base:** paper background, ink text, body size; `:focus-visible` = 3 px solid `--color-focus` + 2 px offset; `[data-surface="dark"]` flips `--color-focus` to paper.
- `@media (prefers-reduced-motion: reduce)` sets `--motion-duration-base/slow/xslow` and `--motion-stagger-line` to 0 (`fast` survives for fades). Parallax factors stay; the motion layer (F6-05) skips parallax.
- Checked in the browser: at 390 px `display-xl` = 150 px, margin 16; at ≥ 1440 px 360 px, margin 48; the three families load.

## Desktop adjustments (F5-02)

Status: **done 2026-12-16** (part of F5, approved by Santiago with the F5-01 D choice). Figma: `01 Foundations` › "F5 · Desktop tokens & components (F5-02)".

- **Grid (verified):** 12 cols · margin 48 · gutter 24 at 1440 → column = 90 px; column *n* starts at `48 + n × 114`. Content max width `layout/max-width` = 1440 (beyond it the page centres, photos keep bleeding).
- **Type scale:** the `Desktop/*` styles stay as approved (display-xl 360 … caption 13); the fluid clamp formula is unchanged. "OPUS" at display-xl 360 measures 6 columns (≈ 672 px). Home hero = **A · Monolith wide** (Santiago, 2026-12-16): full-bleed REF #1 with the mobile D2 layers (photo → ink band → building cut-out → overlay → "OPUS" display-xl → headline display-l, both paper), Nav · Desktop Dark on top; the CTA is the fixed nav button.
- **New tokens:**

| Token (Figma · CSS) | Mobile | Desktop | Use |
|---|---|---|---|
| `layout/nav-height` · `--layout-nav-height` | 56 | 72 | Nav bar; content offset for fixed nav and scroll-margin |
| `layout/max-width` · `--layout-max-width` | 1440 | 1440 | Page container cap |
| `breakpoint/md` · `--breakpoint-md` | 768 | 768 | Tablet: 8-col grid, nav still "Menu" |
| `breakpoint/lg` · `--breakpoint-lg` | 1024 | 1024 | Desktop nav with inline links + CTA; **sticky bottom CTA hidden** |

- **Desktop components:** `Nav · Desktop` (Surface Light / Dark; logo · Projects · Studio · Primary CTA 3 cols; 72 px; fixed on scroll) and `Footer · Desktop` (logo, heading-1, CTA 4 cols, links in cols 9–12, rule, disclaimer, photo credits). `Project card` gains `Card=Featured desktop` (432 × 540 image, 4:5, Desktop/* text).
- **Rule:** from `lg` up the CTA lives in the nav (always visible, top-right) — one dominant CTA per screen is kept; the mobile sticky CTA is not rendered.

## Components (F2-06)

Status: **approved (2026-11-12) with Santiago's change: input focus = 2 px ink border, no ring.** Figma: `01 Foundations` › "F2 · Components (F2-06)" — 80 component variants, fills/strokes bound to color variables, paddings/gaps to space variables, text to `Mobile/*` styles. Radius 0 everywhere.

| Component | Variants | Rules |
|---|---|---|
| Button | Type Primary / Secondary / Danger × Surface Light / Dark × State Default / Hover / Pressed / Focus / Disabled | Primary = CTA: accent fill, ink text, 2 px ink border on light; hover swaps to ink (light) / paper (dark); pressed shifts 4 px; disabled concrete + muted. Danger = admin destructive (error fill, paper text) |
| Focus (all except inputs) | — | `box-shadow: 0 0 0 2px paper, 0 0 0 5px ink` (inverted on dark). Inputs: 2 px ink border only |
| Link | Default / Hover / Focus | Always underlined; hover = ink highlight + paper text. Visual height 24 px, **hit area ≥ 44 px in code** (`padding-block: 10px; margin-block: -10px`), added in F3-07 |
| Input | Kind Text / Select / Textarea × Default / Focus / Filled / Error / Disabled | Label always visible; 52 px field; 1 px ink border → **focus 2 px ink border, no ring**; 16 px text; error = 2 px error border + "⚠" + message; textarea counter 0/280 |
| Chip | Size Filter (44 px) / Choice (48 px) × Default / Hover / Selected / Focus / Disabled | Selected = ink fill + paper text |
| Slot | Time (Default / Hover / Selected / Focus / Taken) · Day (Default / Selected / Focus / Empty) | Taken = concrete + muted + strikethrough, not focusable |
| Spec row | Surface Light / Dark | Mono caption label + semibold value on a 1 px rule |
| Alert | Error summary / Slot taken / Success toast | aria-live; icon + text |
| Concept notice | — | "Concept project — bookings are not sent to OPUS." (§11) |
| Project card | Featured (4:5 image, No, heading-2 name, caption spec) / Archive row (≥ 48 px) × Default / Hover / Focus | Whole card/row is one link |
| Nav | Surface Light / Dark × Menu Closed / Open | 56 px bar; menu items heading-1; "Book a consultation" in accent on ink (6.1:1) |
| Sticky CTA | — | Instance of Primary Button, 16 px insets |
| Footer | — | Heading + dark CTA + 3 links + disclaimer + photo credits |
| Logo | Color Ink / Paper | Traced SVG of the OPUS logotype (`assets-src/brand/opus-logo.svg`), fills bound to color variables; Nav 34 px, Footer 56 px |
| Accordion | State Closed / Open | 56 px header (heading-3 + "+"/"−"), 2 px ink rules, Spec row instances inside; closed by default on mobile |
