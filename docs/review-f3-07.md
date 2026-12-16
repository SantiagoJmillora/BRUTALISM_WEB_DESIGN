# F3-07 · Cross review — UX + CRO + accessibility (mobile hi-fi)

> Scope: every hi-fi mobile frame in Figma `02 Mobile` (Home, Projects, Project detail, Studio, Booking, Admin).
> Method: an automated pass inside Figma (Plugin API) on 699 visible text layers and every interactive instance, followed by a manual read of each flow.
> Date: 2026-12-16.

## 1. Contrast (WCAG 2.2 AA)

| Check | Result |
|---|---|
| Text on solid surfaces (paper, ink, concrete, accent, error) | **All pass.** Lowest active pair: muted / paper 6.1:1, error / paper 6.3:1, on-accent / accent 6.1:1. |
| Text on photos (Home hero, featured cards, detail heroes) | Covered by the `color/overlay` token (ink 65%), which gives ≥ 4.5:1 for paper text on any photo (design-system.md, Color). |
| Below 4.5:1 | Only **disabled / inactive** states: disabled `Continue` (Booking slot-taken + no-times), `Slot · Taken`, `Slot · Day · Empty`, all at 4.04:1. These are exempt under SC 1.4.3 (inactive UI components) and they also carry a non-color cue (strikethrough, disabled cursor). |
| Accent used as text | Only at display size on ink (Studio manifesto, 6.1:1) and in caption tags on accent fill (on-accent, 6.1:1). The small "1-2-3" numbers on the Booking confirmation stay ink on purpose. |

## 2. Touch targets (project rule: ≥ 44 × 44 px)

| Element | Size in Figma | Verdict | Action |
|---|---|---|---|
| Buttons, chips, slots, inputs, project cards, nav, sticky CTA, admin tabs | 48–52 px tall | ✓ | — |
| Text links (`Link` component: "✕ Close", "Edit", "Delete", "← Bookings", "View project →", "Studio →", "All 26 projects →", "Back to projects →", "Cancelled (3) →") | **24 px tall** | Passes WCAG 2.2 AA (SC 2.5.8 needs 24 px), **fails the project's 44 px rule** | **Fix in code, not in the layout:** the `Link` component gets `padding-block: 10px; margin-block: -10px` (or an `::after` hit area), so the hit area is 44 px with no visual change. Rule added to design-system.md (Components). |
| Availability "Delete" next to a 48 px row | 46 × 24 | Same as above | Same fix; the whole row stays non-interactive so the two targets can't collide. |

## 3. Focus and keyboard

| Check | Result / spec for F6 |
|---|---|
| Visible focus | Every interactive component has a `Focus` variant (ring `0 0 0 2px paper, 0 0 0 5px ink`; inputs use a 2 px ink border). The Booking error summary is shown focused. ✓ |
| Focus order | DOM order = visual order on every screen. Fixed bars (sticky CTA, booking bar, admin tabs) come **last** in the DOM so they don't interrupt reading order. |
| Booking chips and slots | Implement them as **radio groups** (`role="radiogroup"`, arrow keys move, one tab stop per group). The day strip is a second radio group, not tabs. |
| Errors | On submit with errors, focus moves to the error summary; each item links to its field (`aria-describedby` on the input). The slot-taken alert gets `role="alert"` and focus. |
| Route changes | Move focus to the page `<h1>` after a client-side navigation (Next.js does not do it alone); the booking step change moves focus to the step heading. |
| Menu | Nav menu traps focus while open; `Esc` closes it and returns focus to the trigger. |
| Hero "OPUS" | Decorative (`aria-hidden`); the `<h1>` is the value-proposition headline. |

## 4. Conversion (CRO) read-through

| Flow point | Status |
|---|---|
| One primary CTA per screen, "Book a consultation", always reachable | ✓ Sticky CTA on Home, Projects, Detail and Studio; it hides when the footer CTA is on screen (code, not in the prototype). Booking and Admin hide it on purpose (focus mode). |
| Proof near CTAs | ✓ Home proof strip right after the hero; detail key-facts strip; Studio "Latest recognition" before the timeline. |
| Booking ≤ 3 steps, minimum fields | ✓ type (+ optional stage and message) → time → name + email. Summary before submit. |
| Prefill from a project | Detail CTA sends `?type=`. **Mapping needed in F6** (OPUS categories → booking chips): Housing → House or Housing development (default: Housing development) · Culture & education → Culture · education · Public space & recreation → Public space · Institutional & commercial → Institutional · commercial · Tourism & rural → Tourism · rural. |
| Concept notice (CLAUDE.md §11) | ✓ Visible on every booking step and on the confirmation. |
| Error recovery | ✓ Data kept on slot-taken and validation errors; no-times state offers the next available date. |

## 5. Tensions

### T1 — No backend (decided 2026-12-16): the confirmation copy promises things that won't happen

```
⚠️ TENSIÓN brutalismo vs conversión (en este caso: realismo de portafolio vs honestidad)
Problema: sin backend, "Request received" y "You'll get an email…" son falsos. Un visitante (o un reclutador) que llene el formulario espera un email que nunca llega.
Opción A: mantener el copy realista y confiar en el aviso de concepto — costo: promete algo falso; mala señal de criterio.
Opción B: cambiar todo a "Demo" (título "This is a demo.", sin pasos siguientes) — costo: el flujo pierde credibilidad como pieza de producto y la pantalla queda vacía.
Opción C: mantener la pantalla y su jerarquía, pero que el copy cuente la verdad: título "Request received." + una línea fija "Demo: nothing was sent. In the real product, this is what happens next:" sobre los 3 pasos; el botón .ics sigue funcionando (se genera en el cliente).
Recomendación: C — conserva el diseño completo del flujo y es honesta.
```

### T2 — The admin screens without a backend

Without auth or a database the admin can't be "real". Options for F6:
- **A. Static admin demo** at `/admin` (no login, mock data in memory, actions change local state, banner "Demo admin — data resets on reload"). Shows the full product thinking in the portfolio.
- **B. Leave admin in Figma only** (it stays in the case study as design work; less code to write).
- **C. Admin demo behind a fake login** (any input passes). Shows the login screen too, but a login that accepts anything is a misleading pattern.

Recommendation: **A**.

## 6. Fixes applied in Figma during this review

- Home frame height corrected to 8111 px (the footer was clipped by 72 px after the logo change).
- Nav + sticky CTA set as **fixed** children (Home, Detail); booking bottom bars set as fixed, with the step-1 bar moved to the viewport bottom (y 760).
