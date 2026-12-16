# Lessons learned (Kind Psychology)

Patterns to avoid repeating. After any user correction, add a short entry here.

---

- **Mistake:** Assumed a generic clinic sitemap instead of reading `public/DESIGN.md` (seven fixed URLs, assessment path, separate contact form spec).
- **Rule:** For staging/full site work, ingest `public/DESIGN.md` first; update `tasks/design-scope.md` before writing routes or components.
- **Date:** 2025-12-16

- **Mistake:** Cloud agent could not push to `pushacode/kind-psychology`; `tasks/` never landed on GitHub while `public/DESIGN.md` did.
- **Rule:** After spec work, confirm `tasks/` exists in the remote (`git ls-tree origin/main tasks`) before assuming docs are deployed.
- **Date:** 2025-12-16
