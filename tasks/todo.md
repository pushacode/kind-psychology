# Staging environment spec (Kind Psychology)

**Goal:** A stable, shareable preview of the full site on Cloudflare Pages **without** changing `kindpsychology.ca` / `www` (coming soon on `main` stays live). Cutover = merge to `main`, no DNS changes.

**Design:** Implement the staging site per **`tasks/design-scope.md`**, with **`public/DESIGN.md`** as the canonical brief (reconcile before coding).

**Stack (unchanged):** Astro static → `dist/`, Pages Functions `functions/api/contact.ts`, GitHub `pushacode/kind-psychology`, production custom domains on **production branch only**.

---

## Decisions (locked)

| Item | Choice | Rationale |
|------|--------|-----------|
| Staging branch name | `staging` | Long-lived; clear intent; not confused with throwaway feature branches |
| Production branch | `main` | Already serves custom domains |
| Staging URL | Stable Pages branch subdomain | Not on clinic domain until launch |
| Branch alias target | `staging.kind-psychology.pages.dev` | Replace `kind-psychology` with exact Pages project name if different in dashboard |
| Client access | Public `pages.dev` URL unless you later add Cloudflare Access | No extra auth code in Astro |
| Cutover | Merge `staging` → `main` via PR | Single production deploy; domains already attached |

---

## Prerequisites

- [ ] Confirm Pages project name in Cloudflare (Workers & Pages → **kind-psychology** → overview). Note exact `*.pages.dev` default hostname.
- [ ] GitHub: default branch remains `main`; you have permission to create `staging` and open PRs.
- [ ] Resend domain verified for production `from` address (already done).
- [ ] Turnstile widget exists for `kindpsychology.ca` (already done).

---

## Implementation checklist

### Phase 1 — Git branch workflow

- [ ] Create long-lived branch from current `main`:  
  `git checkout main && git pull && git checkout -b staging && git push -u origin staging`
- [ ] Document for the team: **all full-site work lands on `staging`**; **only launch-ready changes merge to `main`**.
- [ ] Optional: GitHub branch protection on `main` (require PR, no direct pushes) once you want stricter launch control.

### Phase 2 — Cloudflare Pages (same project)

- [ ] **Settings → Builds & deployments → Production branch** = `main` (verify; do not change unless intentional).
- [ ] **Settings → Builds & deployments → Preview deployments** = enabled (default).
- [ ] Add **branch subdomain** (or branch alias) for `staging` so preview URL is stable, not only per-commit hashes.  
  Path is typically: project → **Custom domains** → enable preview URL control / add `staging.<project>.pages.dev` bound to branch `staging`. Use Cloudflare UI labels as shown for your account.
- [ ] Confirm a push to `staging` triggers a preview deploy and the branch alias URL serves the site (HTML + `/api/contact` reachable).

### Phase 3 — Environment variables (Production vs Preview)

Pages exposes **Production** (deploys from `main`) and **Preview** (all other branches). Set both sets so staging form works.

**Production (`main` → kindpsychology.ca)** — verify existing values:

- [ ] `PUBLIC_TURNSTILE_SITE_KEY`
- [ ] `TURNSTILE_SECRET`
- [ ] `RESEND_API_KEY`
- [ ] `CONTACT_TO_EMAIL` (clinic inbox)
- [ ] `RESEND_FROM_EMAIL` (verified sender on `kindpsychology.ca`)

**Preview (staging branch)** — duplicate with staging-safe choices:

- [ ] Same Turnstile keys **or** separate preview widget (either works if hostnames are allowlisted).
- [ ] `RESEND_API_KEY` (same key is fine).
- [ ] `RESEND_FROM_EMAIL` (same verified sender is fine).
- [ ] `CONTACT_TO_EMAIL` → **recommend dev/staff address** on staging so client test submits do not flood clinic mail.
- [ ] Optional: `TURNSTILE_HOSTNAMES` on preview only if you use one secret across hosts — include staging hostname(s) comma-separated (production function already defaults apex + www).

### Phase 4 — Turnstile hostnames

- [ ] Cloudflare Turnstile dashboard → widget used by this site → **Hostname management** add:
  - `staging.kind-psychology.pages.dev` (use exact branch alias hostname)
  - Any additional preview patterns Cloudflare documents for your widget (e.g. `*.pages.dev` only if your account/widget type supports wildcard).
- [ ] Do **not** remove `kindpsychology.ca` / `www.kindpsychology.ca` from the widget.

### Phase 5 — Astro / repo conventions (during full-site build)

- [ ] Develop new pages, layouts, and assets only on `staging` until launch.
- [ ] Keep coming soon content on `main` until cutover PR; avoid cherry-picking large chunks — prefer one merge at launch.
- [ ] If contact form behavior on staging should differ (e.g. banner “test site”), implement on `staging` only; do not change production-only copy on `main` until merge.

### Phase 6 — Verification (required before calling staging “done”)

- [ ] **Production:** `https://kindpsychology.ca` still shows coming soon + live contact form; test submit reaches clinic inbox.
- [ ] **Staging:** branch alias loads full (or in-progress) site; form + Turnstile succeed; test email reaches **preview** `CONTACT_TO_EMAIL`.
- [ ] **Isolation:** custom domains still show **only** latest `main` deploy (check Pages → Deployments: Production vs Preview labels).
- [ ] Share staging URL with client; confirm they do not need `kindpsychology.ca` for review.

---

## Launch cutover (swap coming soon → full site)

1. [ ] Feature-complete and verified on `staging` branch alias; client sign-off recorded (your process).
2. [ ] Open PR: `staging` → `main`; review diff (expect full site replacing coming soon).
3. [ ] Merge PR; wait for **Production** deployment success on `main`.
4. [ ] Smoke test `kindpsychology.ca` and `www`: homepage, navigation, contact form, email delivery.
5. [ ] Keep `staging` branch for post-launch work; reset or continue from `main` as team prefers.

**Rollback:** Revert merge commit on `main` or redeploy previous Production deployment from Pages → Deployments (instant rollback without DNS).

---

## Out of scope (unless requested later)

- `staging.kindpsychology.ca` or any subdomain on the clinic zone
- Second Pages project / second repository
- Password gate in Astro (use Cloudflare Access on preview hostname if needed)
- CI beyond Pages’ built-in GitHub integration

---

## Review (fill in after implementation)

| Check | Date | Result |
|-------|------|--------|
| Staging branch alias live | | |
| Preview env vars set | | |
| Turnstile on staging URL | | |
| Production unchanged | | |
| Client URL shared | | |

**Notes:**