# F4-02 · Motion specs per section (mobile)

> Language: **A — Mechanical** (design-system.md › Motion). Tokens: `--motion-duration-fast 100ms · base 200ms · slow 400ms · xslow 700ms`; easings `standard cubic-bezier(0.7,0,0.3,1)` · `enter cubic-bezier(0.2,0.9,0.3,1)` · `exit cubic-bezier(0.7,0,1,0.5)`; `--motion-stagger-line 60ms`; parallax `photo 0.7` · `type 0.45`.
> Hard rules: animate **only `transform` and `opacity`**; native scroll (Lenis smoothing only, never scroll-jacking); every GSAP block runs inside `gsap.context()` and calls `revert()` on unmount; every animation is **once** unless marked *scrub*.
> Reduced motion (`prefers-reduced-motion: reduce`): no parallax, no Lenis, no translate/scale; reveals are instant or an opacity fade of `fast`; page transitions are instant swaps.
> ScrollTrigger notation: `start: "top 80%"` = element top reaches 80% of the viewport height.

## Global

| Element | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Page transition | Route change (internal link) | Ink panel `scaleY 0→1` (origin bottom) covers, route swaps, panel `scaleY 1→0` (origin top) uncovers | `base` + `base` (400 ms total) · in `standard`, out `exit` | Instant swap, focus to `<h1>` |
| Nav menu open / close | Tap "Menu" / `Esc` | Ink sheet `translateY -100%→0`; items `opacity 0→1` staggered `line` | `base` · `enter` (close: `fast` · `exit`) | Instant show/hide |
| CTA hover | Pointer hover | Instant color swap (state, not motion) | 0 | Same |
| CTA press | `:active` | `translate(4px, 4px)` | `fast` · `standard` | Same (state feedback, not decorative motion) |
| Sticky CTA hide/show | Footer CTA enters/leaves viewport (IntersectionObserver) | `translateY 0↔100%` | `base` · `enter` / `exit` | `opacity` 1↔0, `fast` |
| Image reveal (any photo) | `start: "top 85%"` | Ink block over the image `scaleX 1→0` (origin right) | `slow` · `standard` | No block; image visible at once |
| Headline reveal (display / h1) | On load (above the fold) or `start: "top 85%"` | Each line `translateY 100%→0` inside an `overflow: hidden` mask, stagger `line` | `slow` · `enter` | Visible at once |

## Home

| Section | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Hero P1 (approved F1-03b) | *scrub*, hero top → hero bottom | Photo + building cut-out `translateY` at 0.7× scroll (locked together); "OPUS" at 0.45× (sinks behind the building); headline `opacity 1→0` over the first 60% | linear (scrub) | Static layers |
| Hero headline | On load | Headline reveal (global), starts after LCP image decode | `slow` · `enter` | Visible at once |
| Sticky CTA | On load | Visible from first paint (no entrance animation: it must never be late) | — | — |
| Proof strip | `start: "top 85%"` | Rows `opacity 0→1` + `translateY 16px→0`, stagger `line` | `base` · `enter` | Visible at once |
| Featured cards (8) | P2, *scrub*, card enters → leaves | Image at `scale 1.2` inside `overflow: hidden`; `translateY -10%→+10%` | linear (scrub) | Image static at 0% |
| Featured cards stacking | Scroll | `position: sticky` (CSS, no JS) | — | Same |
| Disciplines chapters | `start: "top 80%"` | Image reveal (global) + word headline reveal | `slow` | Visible at once |
| Studio teaser | `start: "top 85%"` | Quote lines reveal (global) | `slow` · `enter` | Visible at once |

## Projects

| Section | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Title + live count | On load | Headline reveal; the count does **not** animate (honest data) | `slow` | Visible at once |
| Filter change | Tap a filter chip | List swap at once, new items `opacity 0→1` | `fast` | Instant |
| Featured cards | Same as Home (P2) | — | — | Static |
| Archive rows | `start: "top 90%"` | Rows `opacity 0→1`, stagger `line` (max 6, the rest instant) | `base` | Visible at once |

## Project detail

| Section | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Hero photo | *scrub*, hero top → bottom | Photo `translateY` at 0.7× (P1 without type layers) | linear | Static |
| Project name | On load | Headline reveal | `slow` · `enter` | Visible at once |
| Key facts strip | `start: "top 90%"` | 3 cells `opacity` + `translateY 16px→0`, stagger `line` | `base` | Visible at once |
| Gallery images | `start: "top 85%"` + P2 *scrub* | Image reveal (global), then P2 inner parallax | `slow` / linear | Static, no block |
| Fullscreen viewer | Tap an image | Ink backdrop `opacity 0→1`, image `scale 0.96→1` | `base` · `enter` (close: `fast` · `exit`) | `opacity` only, `fast` |
| Data accordion | Tap | Panel opens at once (**no height animation**); content `opacity 0→1` | `fast` | Instant |
| Next project | `start: "top 85%"` | Name headline reveal | `slow` | Visible at once |

## Studio

| Section | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| "2006" | On load | `translateY 100%→0` inside a mask | `slow` · `enter` | Visible at once |
| Manifesto | On load, after "2006" (+120 ms) | Line reveal; the accent part ("and the place around it.") comes last | `slow` · `enter`, stagger `line` | Visible at once |
| Latest recognition | `start: "top 85%"` | Rows `opacity` + `translateY 16px→0`, stagger `line` | `base` | Visible at once |
| Timeline spine | *scrub*, `start: "top 70%"` → `end: "bottom 70%"` | Spine `scaleY 0→1` (origin top) | linear | Spine drawn fully from the start |
| Timeline nodes | Spine passes the node | Node fill paper → ink (2025: → accent) — state swap | 0 | Filled from the start |
| Timeline photos | Same as gallery | Image reveal + P2 | — | Static |
| People / Clients lists | `start: "top 90%"` | `opacity 0→1` | `base` | Visible at once |

## Booking (focus mode — motion kept minimal)

| Element | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Step forward | Continue | Old content `opacity 1→0` (`fast`), new content `translateX 24px→0` + `opacity 0→1` | `base` · `enter` | Instant swap, focus to step heading |
| Step back | Back / Edit | Same, mirrored (`translateX -24px→0`) | `base` · `enter` | Instant |
| Progress segment | Step change | Segment `scaleX 0→1` (origin left) | `base` · `standard` | Instant fill |
| Chip / slot select | Tap | Instant state swap (ink fill) | 0 | Same |
| Error summary / slot-taken alert | Submit fails | **No motion**: appears at once and receives focus (`role="alert"`) | 0 | Same |
| Confirmation | Submit OK | Accent mark `scaleX 0→1` (origin left), then headline reveal | `slow` + `slow` · `enter` | Visible at once |

## Admin

| Element | Trigger | Property | Duration · easing | Reduced motion |
|---|---|---|---|---|
| Screens | Navigation | Instant (tool UI, no page transition) | 0 | Same |
| Cancel confirmation panel | Tap Cancel | Panel `translateY 100%→0` | `base` · `enter` (close `fast` · `exit`) | Instant |
| Status change | Confirm / Cancel done | Tag swaps at once; card `opacity 1→0` before it moves to its new group | `fast` | Instant |

## Figma prototype (F4-01) vs. code

Figma cannot draw the ink-panel page transition, so the prototype uses **Push** 400 ms with the `standard` curve for forward navigation, **Back** for back actions, and **Dissolve** 200 ms for Close and the confirmation. Parallax, reveals and the sticky-CTA hide are specified here and built in F6-05 and later.
