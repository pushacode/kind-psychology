# Crawlable static site plan (launch-ready SEO)

**Goal:** At launch on **kindpsychology.ca**, every **content** URL is fully readable from static HTML by Googlebot and AI crawlers. **No site-owned JavaScript** on marketing pages. **Turnstile** (Cloudflare’s script) is allowed **only on pages with a contact form**.

**Your decisions (locked):**

| Topic | Decision |
|-------|----------|
| JavaScript | Marketing pages = **no app JS**. **Turnstile `api.js` only** on contact (and coming-soon until cutover). |
| Staging (`*.pages.dev`, `staging` branch) | **`noindex, nofollow`** — not treated as the live site. |
| Production at launch | Plan and build as **the canonical, indexable** site bots will crawl. |
| Coming soon (`main` until cutover) | Stays live on custom domain; Turnstile on existing form is fine. Replace with full site at merge. |

**Supersedes:** React/shadcn path in [`tasks/ui-component-strategy.md`](ui-component-strategy.md).

---

## Environments and indexing

| Host / branch | What users see | `robots` meta | In sitemap? |
|---------------|----------------|---------------|-------------|
| **kindpsychology.ca** + **www** (`main`, today) | Coming soon + contact form | `index, follow` (keep current behaviour) | Homepage only (or none until launch — your choice in GSC) |
| **staging.\*.pages.dev** (`staging` branch) | Full site preview | **`noindex, nofollow`** always | **No** — do not generate sitemap on preview builds |
| **kindpsychology.ca** (`main`, after cutover) | Full 7-page site | **`index, follow`** | **Yes** — all public URLs except thank-you |

**Implementation:** Drive meta robots from an env var, e.g. `PUBLIC_INDEXABLE`:

- Preview / staging deploys: `PUBLIC_INDEXABLE=false` → `noindex` + staging banner.
- Production deploys (`main` on custom domain): `PUBLIC_INDEXABLE=true` → no default `noindex` on `SiteLayout`.

**Duplicate content:** Staging must never be linked from production. Optional `robots.txt` on preview project disallowing all (belt and suspenders).

---

## JavaScript budget (what is allowed)

| Page type | Site JS (`<script>` you write) | Third-party JS |
|-----------|-------------------------------|----------------|
| Home, assessment, psychotherapy, fees, about, privacy, 404 | **None** | None |
| **/contact/** | **None** — use HTML `method="POST"` | **Turnstile** `challenges.cloudflare.com` only |
| **Coming soon** (`main` `/` until cutover) | Prefer **migrate to POST** (remove `fetch` handler) | **Turnstile** on same page |
| **/contact/thank-you/** | **None** | None |

**Not allowed on marketing pages:** React/Astro islands, Framer, analytics pixels (until client explicitly approves), chat widgets.

**JSON-LD:** Allowed as `<script type="application/ld+json">` on production — structured data, not UI. Omit on staging if you want preview HTML identical minus `noindex`.

---

## Crawlability requirements (production at launch)

### HTML

- All copy, nav links, and FAQ/path content in **server-rendered HTML** (Astro SSG).
- One `<h1>` per page (exact strings from `DESIGN.md` §9).
- Assessment path = `<ol>`; disclosures = `<details>` (works without JS).
- Mobile nav = `<details>` + `<summary>` + `<ul>` of `<a href>` — links always in DOM for bots.

### Discovery

- **`/robots.txt`** on production: allow `/`; disallow `/contact/thank-you/` optional; **no** references to staging URLs.
- **`/sitemap.xml`**: home + 6 content pages + contact; **exclude** thank-you and 404.
- **`<link rel="canonical">`** on every indexable page — pick **one** host (see open question below).
- Unique `<title>` + meta description per page.

### Index control

- **`/contact/thank-you/`:** `noindex, nofollow` always (even on production).
- **Staging:** `noindex, nofollow` on every page via `SiteLayout`.

### AI crawlers

Same HTML as Google. **Default recommendation:** production `robots.txt` does **not** block GPTBot / ClaudeBot unless Hilary wants to opt out (legal/marketing choice). Document the choice when known.

### Turnstile and forms

- Form: `<form method="post" action="/api/contact" enctype="multipart/form-data">` with fields from `DESIGN.md` §9.
- Turnstile widget on contact only; token field `cf-turnstile-response` submitted with the form.
- **Worker:** accept POST body from browser form (not only `fetch`); verify Turnstile server-side; **`303`** redirect to thank-you on success; on error return **HTML error page** or redirect with accessible message (avoid JS-only error UI).
- **Anti-spam (in addition to Turnstile):** honeypot field, field length limits, optional rate limit at Cloudflare.

**Coming soon cutover:** Align coming-soon form with same POST + Turnstile pattern so `main` does not rely on `fetch` before full site merge.

---

## UI / components (no app JS)

| Need | Implementation |
|------|------------------|
| Mobile nav | `<details>` / `<summary>Menu</summary>` |
| FAQs, path steps | `<details>` |
| Buttons / CTAs | `<a class="btn">` or `<button type="submit">` |
| Icons | Lucide **inline SVG** in `.astro` |
| Layout | `ui/Section.astro`, `ui/Container.astro`, `patterns/RouteCard.astro`, `patterns/ProcessTimeline.astro` |
| polish | Tokens in `brand-tokens.css`; no DaisyUI/MUI |

**DESIGN.md §11 (shadcn):** Visual reference only — spacing, labels, radii — not React.

---

## Phased delivery

### Phase 1 — Crawl + form (staging branch, build as for prod)

- [x] `PUBLIC_INDEXABLE` wired in `SiteLayout` (false on Preview, true tested via production env before launch).
- [x] Contact: HTML POST + Turnstile-only script; extend `functions/api/contact.ts` for browser forms + redirect.
- [x] Remove `fetch` from `ContactPageForm`; remove any other site scripts from full-site pages.
- [x] `<details>` mobile nav in `SiteHeader`.
- [x] Production-shaped `robots.txt` + `sitemap` in repo (generated only when `PUBLIC_INDEXABLE=true`).

### Phase 2 — Structure + SEO content shell

- [x] `ui/` / `patterns/` refactor (timeline, route cards, prose, `FaqList`).
- [x] JSON-LD: `MedicalBusiness` on home/contact; `WebSite` on home. **FAQPage** deferred until FAQ copy is real (not placeholders).
- [x] Canonical (apex) + Open Graph / Twitter tags on all `SiteLayout` pages.
- [ ] Transparent logo asset (client); update `og:image` / `SiteLogo` when ready.

### Phase 3 — Launch (`staging` → `main`)

- [ ] Preview: all pages `noindex`; production env vars on **Production** deploy only.
- [ ] Turnstile hostnames: apex, www, (not required for `pages.dev` if staging form uses preview keys).
- [ ] Merge PR; verify **kindpsychology.ca** HTML in Search Console.
- [ ] Submit sitemap in GSC; spot-check AI crawler fetch (optional).

### Phase 4 — Decommission coming soon

- [ ] `index.astro` on `main` is full homepage (`SiteLayout`); coming-soon `BaseLayout` route removed or archived.
- [ ] Confirm **zero** app JS sitewide except Turnstile on `/contact/` (and legacy path if any).

---

## Cutover: staging vs live (summary)

```text
Until launch:
  kindpsychology.ca     → main, coming soon, INDEX, Turnstile OK
  staging.*.pages.dev → staging, full site, NOINDEX

At launch:
  kindpsychology.ca     → main, full site, INDEX, sitemap live
  staging.*.pages.dev   → optional ongoing preview, NOINDEX
```

Bots should **only** discover the marketing story on **kindpsychology.ca / www** after launch, not on `pages.dev`.

---

## Success criteria

- **Production pages (non-contact):** View Source shows full content; no `<script>` except optional JSON-LD.
- **/contact/:** At most Turnstile + JSON-LD; form works with JS enabled (required for Turnstile); meaningful fields still in HTML for crawlers that ignore scripts.
- **Staging:** Same HTML patterns but `noindex`; not in sitemap.
- **Lighthouse:** No unused site JS bundles on content pages.

---

## Decisions (locked)

1. **Canonical host:** `https://kindpsychology.ca` (www → apex redirect at Cloudflare).
2. **AI / all crawlers:** `robots.txt` allows all user-agents.

---

## Related docs

- [`tasks/design-scope.md`](design-scope.md) — stack locked to static Astro
- [`tasks/ui-component-strategy.md`](ui-component-strategy.md) — patterns; React path cancelled
- [`tasks/todo.md`](todo.md) — Cloudflare envs, Turnstile hostnames, cutover PR