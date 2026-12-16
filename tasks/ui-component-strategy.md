# UI component strategy (from awesome-ui-components research)

**Sources:** [awelist/awesome-ui-components](https://github.com/awelist/awesome-ui-components) (curated index), [`public/DESIGN.md`](../public/DESIGN.md) §10–§12, [`tasks/design-scope.md`](design-scope.md), current `src/components/site/*`.

**Key insight:** The Awesome list does **not** ship components. It points at ecosystems.

> **Update (crawlability):** Marketing pages = **no app JS**; **Turnstile only on contact** (and coming-soon until cutover). Staging = **noindex**; production at launch = **fully indexable**. See [`tasks/crawlable-static-plan.md`](crawlable-static-plan.md). React + shadcn **deprecated**.

---

## What “professional” means for this project

| Signal | Library-heavy marketing sites | This clinic site (brief) |
|--------|------------------------------|---------------------------|
| Chrome | Carousels, badges, icon grids | Calm sections, real typography, one CTA pattern |
| Motion | Scroll reveals everywhere | Disclosures + button states only; `prefers-reduced-motion` |
| Nav | Mega menus | 4 links + one CTA; **mobile sheet** still required for polish |
| Forms | Generic contact | Labelled fields, errors, 44px targets, Turnstile |
| Brand | Theme preset | Orpheus + Atkinson + measured tokens |

Reject anything from the list that implies **Material**, **enterprise dashboards**, or **animation-heavy landing pages** (see DESIGN.md anti-slop §12).

---

## Map: Awesome list categories → our stack

### 1. Component libraries (Radix, shadcn, MUI, Chakra, Ant, Bootstrap, Tailwind UI)

**Use:** [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) (already named in DESIGN.md §11).

**Why:** Unstyled primitives with strong a11y (focus trap, `aria-*`, keyboard) for **Sheet** (mobile nav), **Accordion** (page FAQs), **Collapsible** (path steps), **Label + Input** (contact). You **restyle with brand tokens** in `brand-tokens.css` so it never looks like default shadcn.

**How on Astro:** `@astrojs/react` with **`client:idle`** or **`client:media`** only on components that need it. Keep pages static HTML; hydrate islands sparingly (target &lt;15KB JS on homepage).

**Skip:** MUI, Ant Design, Bootstrap, Chakra as *dependencies* — wrong visual language and bundle size.

**Tailwind UI:** Useful as **pattern reference** if licensed; do not paste blocks verbatim (anti-slop). Borrow: header spacing, form field layout, footer grid.

---

### 2. Headless UI (Headless UI, Ark UI, React Aria)

**Alternative to Radix:** [Headless UI](https://headlessui.com/) (Tailwind Labs) or [Ark UI](https://ark-ui.com/) if you want fewer React peers.

**Recommendation:** Stick with **Radix + shadcn** for DESIGN.md alignment and documented DESIGN.md → CSS variable mapping workflow.

**Astro without React:** Headless UI v2 is React/Vue only. Pure Astro means **native `<details>`**, **`:target`**, or small vanilla scripts — fine for MVP, weaker for **mobile menu focus management**. That gap is the main reason to add a React island layer.

---

### 3. Design systems (Carbon, Fluent, Polaris, Lightning)

**Do not install.** Use them as **layout and content pattern libraries**:

- **Shopify Polaris:** form labels, error text placement, section spacing between “settings” blocks → maps to contact + fees pages.
- **Carbon:** responsive grid and max-width discipline.
- **Fluent:** subtle elevation rules (we use borders/space per DESIGN.md §7 — almost no shadow).

Read docs; implement patterns in **Astro + Tailwind**, not their React packages.

---

### 4. Accessibility-focused (Reach UI, React Aria, WAI-ARIA)

**Mandatory practices for custom pieces** (assessment path, route cards):

- One `<h1>` per page; path steps as `<ol>` with readable labels (already started).
- Timeline connector lines: `aria-hidden="true"` only if steps are fully described in text (already).
- Mobile menu: **focus trap** + **Escape** to close → needs headless Dialog/Sheet, not DIY `display:none`.
- [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/): Disclosure, Accordion, Dialog patterns.

Reach UI is largely unmaintained; prefer Radix/React Aria via shadcn.

---

### 5. Animation & motion (Framer Motion, React Spring, Lottie, flexdots)

**Brief allows:** disclosure transition ~200ms ease-out; optional path line draw once in viewport.

**Use:** CSS `transition` on `details` / Radix `Collapsible` with `@media (prefers-reduced-motion: reduce) { transition: none }`.

**Consider:** [flexdots](https://www.flexdots.com/) — **static** organic SVG dividers (MIT) matching brand scribble motifs; not animated hero sections.

**Skip:** Framer Motion sitewide, Lottie, scroll-triggered fade-ups (§12 rejection).

---

### 6. Icon sets (Lucide, Heroicons, Tabler, Font Awesome)

**Use:** [Lucide](https://lucide.dev/) only (DESIGN.md §7: 1.5px stroke, sparingly).

- Nav menu button, phone/mail on contact, optional chevron on disclosures.
- **No** icon above every heading; **no** three icon cards.

Package: `lucide-astro` or inline SVG sprite for zero JS.

---

### 7. Themes & skins (DaisyUI, Theme UI)

**Skip DaisyUI** for production skin — prebuilt components fight Orpheus, assessment path, and anti-slop rules.

Keep **token-driven Tailwind v4 `@theme`** in `brand-tokens.css` as the single theme source.

---

### 8. Showcases & tools (Storybook, Bit, Backlight)

**High value for client delivery:** [Storybook](https://storybook.js.org/) (or `@storybook/addon-astro`) for:

- `SiteLogo`, `Button`, `RouteCard`, `ProcessStep`, `Section`, `Field`
- Visual review at 390 / 1440 without scrolling full pages
- Client sign-off on **components** before copy replaces placeholders

Optional later; not required for first staging share.

---

### 9. Articles & guides (Smashing Magazine, patterns.dev)

**patterns.dev** — composition patterns worth applying:

- **Slot / children** in `Section.astro` for consistent padding and backgrounds.
- **Single responsibility** — separate `ProcessTimeline` (structure) from `ProcessStep` (one step).
- Avoid “props explosion”; use typed variants (`variant="featured" | "default"`) with Tailwind, not ten booleans.

---

## Recommended component architecture (staging → launch)

Three layers — only layer 3 is page-specific.

```
src/components/
  ui/                    # Primitives (thin; some React+shadcn)
    Button.astro
    Button.tsx           # shadcn cva variants: primary, ghost, link
    Container.astro
    Section.astro
    Prose.astro
    Field.tsx            # Label, Input, Error, Hint
  patterns/              # Brand-aware composites (mostly Astro)
    RouteCard.astro
    ProcessStep.astro
    ProcessTimeline.astro
    SiteNav.tsx          # Sheet + links (hydrated)
    AccordionFAQ.astro   # or .tsx for FAQ blocks
  site/                  # Page sections (current folder)
    HeroHome.astro
    ...
```

**Refactor direction:** Split `AssessmentPath.astro` → `ProcessTimeline` + `ProcessStep`. Split route cards → `RouteCard.astro` with `featured` variant (green assessment card).

---

## Phased adoption (safe for staging branch)

### Phase A — Astro-only polish (no new deps)

- [ ] `ui/Section.astro` — `tone: background | card | secondary`, consistent `section-pad`
- [ ] `ui/Button.astro` — shared primary/ghost classes (replace duplicated rounded-full strings)
- [ ] `ui/Container.astro` — `max-w-[1200px]`, text `max-w-[680px]`
- [ ] Lucide as Astro icons for menu + contact
- [ ] `MobileNav.astro` — **CSS-only fallback**: `<details>` “Menu” for a11y until Sheet lands
- [ ] Export transparent logo asset; remove circular crop hack

### Phase B — ~~Minimal React islands~~ **CANCELLED** (see crawlable-static-plan.md)

Use HTML `<details>` nav, server-rendered form errors, Astro primitives only.

### Phase C — Professional delivery extras

- [ ] Storybook for `ui/` + `patterns/`
- [ ] Optional path line: `IntersectionObserver` + CSS stroke-dashoffset, disabled when `prefers-reduced-motion`
- [ ] Structured data components (LocalBusiness, FAQ JSON-LD) as Astro partials

---

## What would *not* improve this site

- Importing a **full component library** skin (DaisyUI, MUI, Ant).
- **Heroicons + Framer** “SaaS landing” sections from generic Tailwind templates.
- **Carousels** for parent quotes (brief: plain list).
- **Bit/Backlight** before you have a stable `ui/` layer (overhead).

---

## Decision for Matt / client

| Question | Recommendation |
|----------|------------------|
| Add React + shadcn on staging? | **Yes, Phase B** — for nav sheet and forms only; pages stay Astro |
| Use awesome list directly? | **No** — use it to justify Radix/shadcn + Lucide + Storybook |
| Biggest professional gap now? | **Mobile navigation**, **form field system**, **primitive consistency**, **transparent logo** |

---

## Links (from awesome-ui-components)

- Radix: https://www.radix-ui.com/
- shadcn/ui: https://ui.shadcn.com/
- Headless UI: https://headlessui.com/
- Ark UI: https://ark-ui.com/
- Lucide: https://lucide.dev/
- patterns.dev: https://www.patterns.dev/
- Storybook: https://storybook.js.org/
- WAI-ARIA APG: https://www.w3.org/WAI/ARIA/apg/
- flexdots (static assets): https://www.flexdots.com/