# Case study — OPUS Brutalist Web Redesign

> Fed at the end of each phase: problem, process, discarded options, result, Lighthouse metrics, learnings, and the experience of working with the Fable model.

## 1. Problem

**Santiago's audit (2026-11-12):** OPUS has outstanding structures that could be exploited visually, but the current website doesn't transmit the "magic" that brutalist architecture has when combined with landscape. Design mandate derived from this: oversized typography that passes **in front of and behind** the structures (type/photo interleaving).

**Complementary findings (site inventory, 2026-11-12):**

- **The work outshines the website.** WAF/BLAP/CEMEX-winning projects are presented as uniform Squarespace thumbnail grids — no hierarchy, every project weighs the same, nothing "screams".
- **No conversion path.** There is no clear call to action anywhere: contact is a page with an address, phone, WhatsApp and a newsletter block. No way to book a conversation about a project.
- **Visible neglect:** the newsletter block shows a raw Squarespace admin placeholder ("Este formulario de suscripción… necesita una opción de almacenamiento") on every page; page titles carry leftover prefixes ("EST- premios · awards"); a collaborator's name is missing its first letter.
- **Long single-column pages** with repeated newsletter/footer blocks; image-heavy grids with "Ver tamaño completo" links to raw JPGs.
- **Credibility exists but is buried:** ~60 projects and a 2006–2025 award history (including the BLAP Gran Premio and a WAF category win) live in plain text lists far from any decision point.

Opportunity: radical hierarchy + one dominant CTA ("Book a consultation") + awards as social proof at the decision points.

## 2. Process — design (F0–F5)

Every phase ran through a gate: at least 3 options, each with a UX line and a conversion line, a recommendation, then Santiago's explicit approval. All decisions are logged in [`DECISIONS.md`](DECISIONS.md). Figma file: 3 pages, by platform (`01 Foundations` · `02 Mobile` · `03 Desktop`); nothing discarded was deleted.

### F0 — Discovery
Audit of opusestudio.com (see §1), conversion strategy (private clients and developers book; public entities are convinced by proof, not by a form), 8 featured projects chosen so the awards in the proof strip are backed by real pages. Value proposition: **"Architecture and landscape, designed as one."**

### F1 — Low-fi mobile (390 px)
Information architecture (hybrid: narrative Home + multipage), booking flow (project first, ≤ 3 steps) and admin flow, then 3 options per view.

| | |
|---|---|
| ![Sitemaps](img/f1-01-sitemaps.png) | ![Flows](img/f1-02-flows.png) |
| ![Home low-fi](img/f1-03-home-lowfi.png) | ![Parallax options](img/f1-03b-parallax-options.png) |
| ![Projects low-fi](img/f1-04-projects-lowfi.png) | ![Detail low-fi](img/f1-05-detail-lowfi.png) |
| ![Studio low-fi](img/f1-06-studio-lowfi.png) | ![Booking low-fi](img/f1-07-booking-lowfi.png) |

Chosen: Home **Monolith** (photo first, type that sinks behind the building), parallax **P1 + P2** (one "wow" moment, calm after), Projects showcase + archive table, Detail **B2** (short editorial, gallery as protagonist), Studio manifesto + 20-year timeline, Booking full-page steps with a fixed bottom bar, Admin sections + detail.

### F2 — Design system
Three options per axis, all with contrast ratios measured.

| | |
|---|---|
| ![Typography](img/f2-01-typography.png) | ![Color](img/f2-02-color.png) |
| ![Grid and spacing](img/f2-03-grid-spacing.png) | ![Motion](img/f2-04-motion.png) |
| ![Tokens](img/f2-05-tokens.png) | ![Components](img/f2-06-components.png) |

- **Type:** Barlow Condensed (display) + Barlow (text) + IBM Plex Mono (data), a fluid 9-step scale from 390 to 1440 px.
- **Color:** "Concrete + Signal Orange", with **#FF5B14** as the only orange on screen, reserved for the CTA (ink text, 6.1:1).
- **Grid:** Swiss 4/12 on base 4.
- **Motion:** "Mechanical", with hard cuts of 100–700 ms.
- **Tokens:** 79 Figma Variables (84 after F5-02; Mobile and Desktop collections with identical names, which collapse into a `clamp()` in code) and 80 component variants bound to variables.

### F3 — Hi-fi mobile
Real OPUS photos and verified copy; anything not verified is marked `[VERIFY]`.

| Home | Projects | Detail | Studio |
|---|---|---|---|
| ![Home hi-fi](img/f3-01-home-hifi-mobile.jpg) | ![Projects hi-fi](img/f3-02-projects-hifi-mobile.jpg) | ![Detail hi-fi](img/f3-03-detail-hifi-mobile.jpg) | ![Studio hi-fi](img/f3-04-studio-hifi-mobile.png) |

![Booking hi-fi](img/f3-05-booking-hifi-mobile.png)
![Admin hi-fi](img/f3-06-admin-hifi-mobile.png)

Key moves:
- **Home hero "D2":** photo → ink band → building cut-out → "OPUS". The word sinks behind the tower when you scroll.
- **Detail gallery in color:** the green is the landscape argument.
- **Studio:** Santiago kept the empty space between "2006" and the manifesto.
- **Booking:** runs in focus mode with every state designed (slot taken, validation, no times).

**F3-07 audit:**
- Contrast: 699 texts checked, all AA.
- Targets: links are 24 px visually, and their hit area is ≥ 44 px in code.
- Two tensions came from dropping the backend:
  - **T1:** an honest confirmation, "Demo: nothing was sent."
  - **T2:** a static admin demo.

### F4 — Prototype & motion (mobile)
![Prototype notes](img/f4-01-prototype-motion-notes.png)

The mobile prototype runs on an iPhone 14 frame: Home → Project → Booking → Confirmed. [`motion-specs.md`](motion-specs.md) specifies motion per section (trigger, property, duration/easing, reduced-motion fallback). Two things Figma cannot show, the ink-panel page transition and the parallax, are written down for the build.

### F5 — Desktop (1440 px)
**F5-01 low-fi.** Three adaptation strategies were built for each view:
- **A · Monolith wide**
- **B · Split index**
- **C · Swiss grid**

Santiago didn't pick one. He assembled **D** from the parts he liked best: Home C, Projects C, Detail A, Studio A and Booking B.

![Desktop low-fi options](img/f5-01-lowfi-desktop-options.png)

**F5-02 tokens.** The grid was verified (column = 90 px). New tokens: `layout/nav-height` (56 → 72), `layout/max-width`, and `breakpoint/md` / `breakpoint/lg`. A `Nav · Desktop` component carries the CTA, which replaces the mobile sticky bar from `lg` up. There is also a `Footer · Desktop` and a 4:5 `Featured desktop` card.

![Desktop components](img/f5-02-desktop-components.png)

**F5-03 hi-fi.**

| Home | Projects | Detail | Studio |
|---|---|---|---|
| ![Home desktop](img/f5-03-home-hifi-desktop.jpg) | ![Projects desktop](img/f5-03-projects-hifi-desktop.jpg) | ![Detail desktop](img/f5-03-detail-hifi-desktop.jpg) | ![Studio desktop](img/f5-03-studio-hifi-desktop.jpg) |

| Booking — step 1 | Booking — step 2 | Booking — confirmed (T1) | Admin demo (T2) |
|---|---|---|---|
| ![Booking 1](img/f5-03-booking-1-project-desktop.png) | ![Booking 2](img/f5-03-booking-2-time-desktop.png) | ![Confirmed](img/f5-03-booking-confirmed-desktop.png) | ![Admin](img/f5-03-admin-dashboard-desktop.png) |

The remaining states are in `docs/img/f5-03-*`: slot taken, validation, no times, admin cancel, availability and empty.

- **Home.** The hero was first built as option C's split, with the wordmark on one side and the photo on the other. Seeing it in hi-fi, Santiago swapped it for **A · Monolith wide**: a full-bleed photo using the same layering as mobile (photo → ink band → building cut-out → "OPUS"), which gives the scroll animation room to make the type sink behind the tower. Below it, C stays: a 4-cell proof strip and an asymmetric 8+4 / 4+4+4 / 4+8 / 12 mosaic.
- **Projects.** A 3-column featured grid, then a full-width sortable archive table.
- **Detail.** A full-bleed hero, a facts strip with the CTA, a centred reading column and a full-bleed gallery with two-up pairs. The data accordion is open by default.
- **Studio.** A full-screen ink manifesto and a centred timeline spine with alternating milestones.
- **Booking.** An ink rail holds the steps and the running summary. The right side asks one question at a time.
- **Admin.** Sidebar + list + detail, with the "Demo admin" banner and "Reset demo data" in place of a login.

**F5-04 prototype & motion.** The desktop prototype is at 1440 × 900 with two flows (main and admin). The nav stays fixed on scroll, and every link is wired. It was tested end to end: Home → Booking 1 → 2 → 3 → Confirmed → Projects → Detail.

Desktop motion adds the "richer parallax" the brief asked for:
- In the hero, "OPUS" and its ink band (0.45×) sink behind the building (0.7×).
- Mosaic cards move at different depths depending on their size.
- The discipline halves move in opposite directions.
- The Detail facts strip is sticky.
- The Studio timeline is drawn on scroll.

All of it is capped at 3 scrubbed layers per viewport and switches off with `prefers-reduced-motion`.

![Desktop prototype notes](img/f5-04-prototype-motion-notes.png)

## 3. Discarded options

Every discarded option stays in Figma: mobile low-fi in `01 Foundations › Archive · …`, and desktop A/B/C in `03 Desktop › F5 · Desktop — Low-fi (F5-01)`. Main discards and why:

- **Home Index / Chapters:** type-first and colour blocks lost the photos-as-proof argument.
- **Parallax P3/P4:** too much choreography; it delayed the CTA and cost performance.
- **Booking conversational and one-page:** too many screens, or too much at once on 390 px.
- **Backend (Neon, Drizzle, Better Auth, Resend):** dropped so the work could focus on design, motion and front-end; booking and admin are honest simulations.
- **Desktop A (Monolith wide):** cinematic but wasteful. It was kept only for Detail and Studio.
- **Desktop B (Split index):** kept only for Booking, where a persistent summary reduces anxiety.

## 4. Result & metrics

_Pending — Lighthouse scores, Core Web Vitals._

## 5. Learnings

_Pending._

## 6. Working with Fable

_Pending._
