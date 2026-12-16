# Client brand kit — integration notes

**Source folder:** `public/brand-guide/Hilary Scott-Row/` (added by client, Dec 2025).

**Relationship to other docs:** [`public/DESIGN.md`](../public/DESIGN.md) stays the **website** brief (sitemap, UX, compliance, sensory rules). This file records **official Kind Psychology identity** from the designer and how it maps onto the site. On conflict:

| Topic | Wins |
|-------|------|
| Colours, logo, display typeface | **Client brand kit** (this file) |
| Page count, H1s, assessment path, forms, motion bans, CRPO guardrails | **DESIGN.md** |
| Competitor “colour balance” calibration (Fairmarc) | Use brand kit hexes first; Fairmarc §0 still useful for **layout density** and neutral/colour **ratio**, not for replacing approved greens/cream |

---

## What’s in the kit (inventory)

| Folder | Usable for web | Notes |
|--------|----------------|-------|
| `BRAND GUIDES/` (01–04 JPG) | Yes | Main + alternate + submark rules; Orpheus Pro; 2-colour palette |
| `LOGO/` | Yes | `kind-01`–`05` (SVG/PNG/EPS/JPG); primary web assets |
| `FONT/Orpheus Pro.otf` | Yes (with license check) | Display/brand type only |
| `FAVICON/` | Yes | Circular submark — replace `public/favicon.*` at implementation |
| `LOGO PATTERN/`, `WATER MARK/` | Sparingly | Low-opacity backgrounds only; never busy hero |
| `LETTER HEAD/`, `BUSSINESS CARD/`, `ENVELOPS/`, `EMAIL SIGNATURE/` | Layout cues only | Letterhead/footer structure; **ignore placeholder contact** (wrong city/phone/email) |
| `BUSSINESS CARD/BUSINESS CARD-02.jpg` | **No** | Generic Freepik template — not Kind brand |
| `INSTAGRAM HIGHLIGHTS/`, `SOCIAL POST/`, `SOCAIL IONS/`, `GIFT VOUCHER/` | Optional later | Social only; homepage still **no** Instagram feed per DESIGN.md |
| `*.ai`, `*.eps` | Source for print | Not needed for Astro build if SVG/PNG exist |

---

## Logo system

**Mark:** Brain (left) + tree canopy (right) + Ψ (psi) trunk + small child-on-swing on the right branch. Cream or full-colour on cream; reversed (cream on green) for dark bands.

| File | Use on site |
|------|-------------|
| `LOGO/kind-02.svg` (or PNG) | **Default header:** full lockup on cream background |
| `LOGO/kind-03.svg` | Icon-only (favicon source, tight mobile header) |
| `LOGO/kind-01.svg` | Reversed lockup on photography / forest-green sections |
| `LOGO/kind-04.svg` | Wordmark-only on `--deep` footer or green bands |
| `LOGO/kind-05.svg` | Submark in circle (matches `FAVICON/favicon-01.jpg`) |

**Replace** interim `public/logo.jpg` when building staging layout (keep file until cutover if needed on `main` coming soon).

**SVG palette (from `kind-01.svg` classes):** `#154F24` (green), `#EFE8D8` / `#EDE9E0` (cream), `#2A4C4E` (brain teal), `#474747` (gray), white highlights on mark.

---

## Colour palette (official)

From **BRAND GUIDE-04.jpg** (authoritative for brand):

| Role | Hex | Site token (suggested) |
|------|-----|------------------------|
| Forest green | `#154F24` | `--primary`, `--deep` (footer can match or use slightly darker) |
| Cream | `#EFE8D8` | `--background` |
| Brain / secondary accent | `#2A4C4E` | `--accent-teal` (icons, subtle panels—not a second primary button colour) |
| Wordmark gray | `#474747` | `--foreground` or logo-only |

**Compared to DESIGN.md §5 (proposed):**

- Primary teal `#2F5D5A` → **`#154F24`** (darker, more forest, less blue-green).
- Page bg `#FBFAF6` → **`#EFE8D8`** (warmer cream).
- Muted text `#52646A` → derive from `#474747` with opacity or a measured mix for AA on cream/secondary.
- `--highlight` `#E9C9A8` — **not in brand kit**; drop from UI or keep only if Fairmarc-style “warm moment” is re-approved without clashing.
- `--secondary` `#EEF2EC` — not specified; use a **slightly darker/lighter cream-green mix** that passes contrast (e.g. tint `#154F24` at ~6–8% on `#EFE8D8`) for assessment-path sections.

Recheck WCAG AA after token swap.

---

## Typography

**Brand guide (03):** **Orpheus Pro** — all specimens in guide; OTF at `FONT/Orpheus Pro.otf`.

**Website stack (recommended):**

| Role | Font | Rationale |
|------|------|-----------|
| Headings, logo adjacency | **Orpheus Pro** (self-host WOFF2 from licensed source) | Matches print/social |
| Body, UI, nav, forms | **Atkinson Hyperlegible Next** (per DESIGN.md §6) | Brand kit does not specify body face; legibility for parents on phones stays priority |
| Optional subheads / UI caps | Clean sans from collateral (email/social use wide-track sans for “HILARY SCOTT-ROW”) | Identify exact face from designer if needed; do not guess commercial name |

**Licensing:** Orpheus Pro is a commercial font. Client supplied OTF for brand use—confirm **web embedding/redistribution** before `@font-face` in production. Until confirmed, staging can use OTF locally or temporary fallback (e.g. Newsreader) with a comment.

**Coming soon on `main`:** EB Garamond / Source Sans unchanged until cutover.

---

## Decorative language (from guides + social)

Use **lightly** so §10 sensory rules hold:

- Organic green **blobs** in corners (BRAND GUIDE 01–02).
- Thin **loop/scribble** line art (gray or cream on green).
- **Pebble/leaf dot** clusters (bottom-right motif).
- **Circular photo masks** with green ring (social post) — aligns with DESIGN.md portrait arch/radius, max two arches per page.
- Letterhead **chevron** blocks — optional footer/header accent, not full-bleed stripes everywhere.

**Avoid:** sparkle icons from email signature mock, busy watermark repeats (LOGO PATTERN) in main content areas.

---

## Imagery & mark vs DESIGN.md rules

- Official logo includes an **anatomical brain** half — that is **approved brand**, not “stock brain clipart.” Do not add extra brain stock elsewhere (DESIGN.md §4 still applies).
- Child-on-swing in the mark is brand identity; photography rules unchanged (no identifiable children in photos).
- Dark foliage photo treatment (`kind-01.jpg`) — optional **hero** or CTA band background, not required for calm Fairmarc-like homepage.

---

## Live vs staging (non-negotiable)

- **`main` / kindpsychology.ca:** Keep the existing coming-soon page (`BaseLayout`, `index.astro`, `ContactForm`) **unchanged** — no new fonts, tokens, or logo paths until cutover PR.
- **`staging`:** Brand assets in `public/brand/`, tokens in `src/styles/brand-tokens.css`, full site via `SiteLayout.astro` only. Staging preview route: `/staging/brand-preview/` (noindex; remove or omit from `main` before any accidental merge).

## Implementation checklist (when on `staging`)

- [x] Copy web-ready logos to `public/brand/` (not the full `brand-guide` tree on production).
- [ ] Reference logos from `SiteLayout` / full-site components only — **not** from coming-soon `BaseLayout`.
- [ ] Update `@theme` / CSS variables per table above.
- [ ] Self-host Orpheus Pro (+ Atkinson) after license check.
- [ ] Regenerate favicon from `FAVICON/` or `kind-05` submark.
- [ ] Consider **not** deploying entire `public/brand-guide/` (large, includes OTF)—`.gitignore` or move sources outside `public/` before production merge.

---

## Files not readable in-repo (agent/dev notes)

- **Adobe `.ai`** — open in Illustrator only.
- **`.eps`** — print/source; use SVG/PNG for web.
- **`LOGO/kind.pdf`** — no extractable text in environment (likely outlines).
- **Huge SVGs** — use JPG previews or grep hex classes; optimize SVGs before inline.

---

## Open questions for client/designer

1. Web/font license for Orpheus Pro (and whether subletting via Cloudflare is covered).
2. Preferred **sans** for UI and small caps (email mock uses one; name not stated in guide).
3. Secondary cream-green section colour hex or approve generated tint.
4. Keep any **highlight** warm accent on web or strictly two-colour + teal brain accent?
5. Social URLs/handles for footer (icons exist in kit; links TBD).