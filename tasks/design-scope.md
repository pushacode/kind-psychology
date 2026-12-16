# Staging / full site — design scope

**Branch:** Build on `staging` (see `tasks/todo.md`). **`main`** keeps the coming soon page until cutover.

**`main` (live):** Keep `index.astro`, `BaseLayout.astro`, and `ContactForm.astro` as the coming-soon page. **`staging` branch:** `index.astro` is the full homepage (`SiteLayout`); do not merge to `main` until client sign-off. Preserve coming-soon source from `main` when opening the cutover PR.

**Canonical brief:** [`public/DESIGN.md`](../public/DESIGN.md) — read in full before UI work. This file translates it into implementation tasks.

**Client brand kit:** [`tasks/brand-kit.md`](brand-kit.md) + assets under `public/brand-guide/Hilary Scott-Row/`. **Brand kit wins** for logo, official colours, and display typeface; **DESIGN.md wins** for sitemap, UX, motion, forms, and compliance.

---

## Goals

1. Shareable **preview** on Pages (`*.pages.dev`), not `kindpsychology.ca`.
2. Implement the **seven-page** launch sitemap and homepage wireframe from `DESIGN.md` §9.
3. **Placeholder copy** for all facts, fees, ages, wait times, process details, and marketing lines — except fixed names below.
4. **Sensory-friendly** interaction rules from `DESIGN.md` §10 (no carousels, popups, parallax, etc.).
5. **Phase 0 (DNA):** Before visual polish, run `DESIGN.md` §0 (reference screenshots, measured colors, `design/design-dna.json`) — can run in parallel with structural staging, but **do not ship final tokens** until Fairmarc-calibrated approval.

---

## Fixed copy (never invent, never placeholder)

| Element | Exact text |
|--------|------------|
| Practice name | **Kind Psychology** |
| Provider name | **Dr. Hilary Scott-Row, C.Psych.** |
| Credentials line | **Licensed Clinical and School Psychologist** |

Use these in About, Meet sections, footer, and metadata where a person or practice name is required.

**Still placeholder (even if `DESIGN.md` shows brackets):** fees, ages, wait times, address details beyond what production already uses, consultation length, diagnosing clinician, registration numbers, neuroaffirming terminology preference, insurance wording, and every `[square bracket]` in `DESIGN.md`.

---

## Assets (current)

| Asset | Path | Use |
|-------|------|-----|
| Logo (interim) | `public/logo.jpg` | Coming soon on `main` only |
| Logo (final) | `public/brand-guide/.../LOGO/kind-02.svg` (etc.) | See `tasks/brand-kit.md` — promote to `public/brand/` on staging |
| Portrait | `public/Dr-Hilary-Scott-Row.jpg` | Home “Meet” block, About page — **no AI people**; label placeholders until room photography exists per `DESIGN.md` §7 |
| Design brief | `public/DESIGN.md` | Web UX / content source of truth |
| Brand kit | `public/brand-guide/Hilary Scott-Row/` | Identity, colours, Orpheus Pro OTF |

Room / clinic photography: **labelled placeholders** until shoot (`DESIGN.md` §7).

---

## Launch sitemap (`DESIGN.md` §9)

**Exactly seven pages** at launch (+ 404, noindexed thank-you). No blog, standalone FAQ, or extra routes without client approval.

| URL | H1 (exact) | Notes |
|-----|------------|--------|
| `/` | Child autism assessments and psychotherapy in Toronto | Homepage wireframe §9 |
| `/autism-assessment/` | Child autism assessment in Toronto | Full assessment path §8 |
| `/psychotherapy/` | Psychotherapy in Toronto | Section list §9 |
| `/fees/` | Autism assessment fees in Toronto | Section list §9 |
| `/about/` | Dr. Hilary Scott-Row, C.Psych. | Use fixed name + credentials; other copy placeholder. `DESIGN.md` allows `[Her name and title]` — we lock to the row above |
| `/contact/` | Contact Kind Psychology | **New** short form spec §9 (not the coming-soon form fields) |
| `/privacy/` | Privacy policy | Section outline §9 |
| `/contact/thank-you/` | (thank you) | `noindex`; post-form redirect |
| 404 | — | Calm, link home + contact |

**Header nav:** Autism assessment · Psychotherapy · Fees · About · **Book a consultation** → `/contact/`. Privacy footer only. No mega menu.

**Primary CTA label (placeholder until confirmed):** `[Book a free consultation]` — `DESIGN.md` §3–§9; do not invent consultation length.

---

## Homepage sections (order, §9 wireframe)

1. Hero: H1 + lead placeholder + CTA + **arched** room photo placeholder (one arch allowance per §7).
2. Two routes: assessment vs therapy (placeholder labels from brief).
3. Parent worries (placeholder quotes — **invent no quotes**; use `[Placeholder: parent concern]`).
4. Short assessment path (subset of §8).
5. Psychotherapy teaser → `/psychotherapy/`.
6. Meet Dr. Hilary: portrait (`Dr-Hilary-Scott-Row.jpg`), fixed name/credentials, placeholder bio.
7. Fee summary teaser → `/fees/`.
8. Book + address placeholder + map link placeholder.

---

## Signature UI: assessment path (`DESIGN.md` §8)

- Vertical (mobile) / horizontal (desktop) on `--secondary` background.
- Six steps with **placeholder** durations and copy; hand-drawn-style connector line (static SVG acceptable for staging).
- Each step: optional disclosure “What my child will experience” — **Collapsible** pattern; works without JS (content visible or `<details>`).
- Timeline + fee placeholders under path.
- Respect `prefers-reduced-motion`; no draw animation required for staging MVP if reduced-motion safe.

---

## Design tokens (client brand + `DESIGN.md` §6 body)

**Typography (target):** **Orpheus Pro** (headings, from brand kit), **Atkinson Hyperlegible Next** (body/UI). Newsreader/Fairmarc §0 superseded for **display** type once Orpheus is licensed for web. Details: `tasks/brand-kit.md`.

| Token | Hex / note |
|-------|------------|
| `--background` | `#EFE8D8` (brand cream) |
| `--card` | `#FFFFFF` or cream-on-cream raised surfaces |
| `--foreground` | `#474747` (brand gray; verify body contrast) |
| `--muted-foreground` | Derive from `#474747` / green tint for AA |
| `--primary` | `#154F24` (brand forest green) |
| `--primary-foreground` | `#EFE8D8` or `#FFFFFF` on buttons |
| `--accent-teal` | `#2A4C4E` (logo brain; sparing accents) |
| `--secondary` | Tinted section bg (approve tint — see brand-kit.md) |
| `--highlight` | TBD — not in brand kit; omit unless client re-approves |
| `--deep` | `#154F24` or darker footer variant |
| `--input` | Border from green/gray mix, AA on cream |

**Layout:** 1200px container, 680px text column, 12-col / 24px gutters; section padding 112px / 64px mobile.

**Note:** Coming soon on `main` still uses EB Garamond / stone-teal until cutover. **Staging branch** adopts tokens above when implementing full site.

Map tokens to Tailwind v4 `@theme` in `src/styles/global.css` (or CSS variables on `:root`).

---

## Stack decisions (confirm before large build)

| Topic | Current repo | `DESIGN.md` §11 | Staging recommendation |
|-------|----------------|-----------------|------------------------|
| Framework | Astro static + Tailwind v4 | shadcn if React islands | **Locked:** Astro + Tailwind; **no app JS** on content pages; **Turnstile only on `/contact/`** (see `tasks/crawlable-static-plan.md`). Staging `noindex`; prod indexable at launch. |
| Contact (production coming soon) | `ContactForm.astro` + Turnstile + Resend | — | **Keep on `main` only** |
| Contact (full site) | — | Short form §9 | **New** `ContactPageForm` on staging: parent name, email or phone, child age, optional message; Turnstile + Resend; **no** health/diagnostic fields |
| Functions | `functions/api/contact.ts` | — | Extend or add route for staging form shape when built |

---

## Components to build (staging)

| Component | Purpose |
|-----------|---------|
| `SiteLayout.astro` | Header, footer, skip link, focus styles |
| `SiteHeader.astro` | Nav + CTA |
| `SiteFooter.astro` | Privacy link, placeholders |
| `StagingBanner.astro` | Preview notice on staging only |
| `AssessmentPath.astro` | §8 path + `<details>` disclosures |
| `HeroHome.astro` | §9 hero + arched image slot |
| `TwoRoutes.astro` | Assessment vs therapy cards/rows |
| `MeetProvider.astro` | Portrait + fixed credentials |
| `PlaceholderSection.astro` | Consistent `[Placeholder: …]` blocks |
| `ContactPageForm.astro` | §9 contact fields (when implementing contact page) |

**Anti-slop:** Reject layouts matching `DESIGN.md` §12 (icon card trios, gradient heroes, fade-up everything, banned words).

**Compliance:** §13 — no testimonials, no “we diagnose” until confirmed, no invented credentials, CRPO advertising awareness.

---

## Contact page vs coming soon form

| | Coming soon (`main`) | Full site (`staging`) |
|--|---------------------|------------------------|
| Fields | Name, email, phone, enquiry, hear-about | Parent name, email **or** phone, child age, optional “What’s on your mind?” |
| Location | `index.astro` | `/contact/` |

Do not replace production form until cutover merge.

---

## Verification before “staging design shell done”

- [ ] All seven URLs render with correct **H1** text and one `h1` each.
- [ ] Fixed names only where specified; brackets visible elsewhere.
- [ ] Header/footer match §9; no extra nav items.
- [ ] Assessment path present on home (short) and `/autism-assessment/` (full).
- [ ] No motion violations in §10; keyboard focus visible.
- [ ] `kindpsychology.ca` unchanged (production branch).
- [ ] Homepage checked at 390px and 1440px before inner pages (`DESIGN.md` §14).

---

## Open / client confirmation (track in `tasks/todo.md` review)

- [ ] Free consultation offered? Length?
- [ ] Diagnosing clinician + college placeholder resolved
- [ ] “Autistic child” vs “child with autism”
- [ ] Virtual psychotherapy across Ontario
- [ ] Deposits / payment plans
- [ ] Design DNA §0 approved after Fairmarc calibration (layout/ratio only if brand colours locked)
- [ ] Orpheus Pro web license confirmed (`tasks/brand-kit.md`)

**Notes:**