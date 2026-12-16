# Design brief: child autism assessment and psychotherapy website, Toronto

This file is the design source of truth for a new website for a Toronto psychotherapist. Her core service is autism assessments for children, and she also offers ongoing psychotherapy. Read the whole file before writing code. Follow the repo's existing stack and docs where they exist, and ask before making stack decisions they don't cover.

Anything in [square brackets] is unknown. Leave it as a visible placeholder and never invent it (names, credentials, fees, wait times, ages, address, outcomes).

## 0. Calibrate against the reference sites first

The structural findings in this brief come from crawling all six sites. The colour and type values in sections 5 and 6 are proposed, because they have not been measured from the rendered sites. Do this before building any UI:

1. Open each reference site in a real browser at 1440px and 390px wide and save full-page screenshots to `design/references/`.
2. Clone https://github.com/zanwei/design-dna and follow its Phase 2 (analyze) workflow. Run `scripts/measure-colors.mjs` on the screenshots so hex values are measured and not estimated by eye. Start with fairmarc.ca.
3. Read the computed `font-family`, size, weight and line height for h1, h2, body and primary button on each site.
4. Save the result as `design/design-dna.json`, plus a short `design/reference-notes.md` covering each site's palette, fonts, radius, spacing and imagery.
5. Compare the measurements with sections 5 and 6. The client has said Fairmarc has "the perfect balance of colour", so Fairmarc wins on the ratio of neutral to colour and on overall saturation. Propose adjusted tokens, show them next to the Fairmarc screenshot, and wait for approval before continuing.

## 1. References

| Site | What it is | Take | Leave |
|---|---|---|---|
| [fairmarc.ca](https://fairmarc.ca) | Two-location Toronto clinic, adults and kids | Colour balance (client's explicit pick). Warm, personal welcome. Photo of the actual space. Short homepage. FAQ invitation near the end | Generic "Welcome to" hero. Instagram feed taking up a major homepage section. Three icon cards as the only explanation of services |
| [drjuliaryan.ca](https://drjuliaryan.ca) | Ottawa assessments, therapy and groups. Closest match to this practice | "Find support that fits" routing. Personal founder section. Honest availability notes (ages accepted, wait times). Resources for parents. Neuroaffirming language | Several competing menus. Professional recruitment and community content on a parent-facing homepage |
| [russellpsychology.com](https://russellpsychology.com) | Toronto practice with a child focus | Child-centred positioning in the headline. Showing the rooms. Parent guidance as a first-class service. Named clinicians with credentials | Page-builder feel. Stale news on the homepage (one of two posts is from 2018). Public speaking competing with clinical services |
| [laksmandoell.com](https://laksmandoell.com) | Toronto practice, adults and couples | The strongest headline of the six (short, emotional, resolves in one line). Very few homepage sections. Founders shown as people. In person or virtual stated up front | A large mega menu. This site has far fewer services and should not need one |
| [torontopsychology.com](https://torontopsychology.com) | Large Toronto clinic | Free intake call as a low-commitment first step. Credible media mentions. Clear phone and booking in the header | Leading with modality acronyms (CBT, DBT, EFT, ACT). Parents search by worry, and acronyms mean little to them. Deep navigation |
| [invivopsychology.com](https://invivopsychology.com) | Yorkville practice, professionals | Three-step process. Thorough FAQ including fees and insurance. 20-minute consult offer. Location in the H1 for local search | Very long page with repeated CTAs, ten service cards and two contact forms. Stock photography. "Top Rated" badge |

## 2. What they have in common

These are the patterns the client is responding to, and the new site should keep all of them:

- A reassuring, human opening line and one obvious way to get in touch.
- A small number of clearly separated services, usually three or four.
- Real people near the top or middle of the page, with names and credentials.
- Location treated as part of the identity (neighbourhood, address, in person and virtual).
- A calm, boutique-clinic register. None of them looks like a hospital or a tech product.
- Questions answered before contact: approach, process, FAQ.

## 3. Where this site beats them

1. It is built for one person in one state of mind: a parent who suspects their child is autistic, is worried, and is probably reading on a phone at night. The references mostly speak to everyone.
2. The assessment process is the centrepiece. A parent should be able to see what happens, how long it takes, what their child will do and what they receive at the end. None of the six homepages shows this for a child's assessment.
3. Fees, ages and wait times are easy to find. Most of the references bury or omit at least one.
4. It shows what the child will experience: the room, the activities, the length of a session, how breaks and sensory needs are handled.
5. The site itself is sensory-friendly. No autoplay, no carousels, no parallax, no popups, predictable layout, generous spacing. For this audience that is both good design and a credibility signal.
6. One primary action everywhere: "Book a free consultation" [confirm she offers this and its length].

## 4. Design concept

"A quiet room you can see all of." The site should feel like walking into a calm, well-kept room where nothing surprises you. Warm light, soft colour used with restraint, real photographs, plain language.

Adjectives: calm, warm, clear, unhurried, competent.

Not: clinical blue, childish primary colours, puzzle pieces (widely rejected by the autistic community), rainbow gradients, cartoon brains, stock photos of sad children, beige wellness-influencer minimalism.

## 5. Colour (proposed, calibrate in step 0)

| Role | Token | Hex | Use |
|---|---|---|---|
| Page | `--background` | `#FBFAF6` | Default background |
| Card | `--card` | `#FFFFFF` | Forms, raised surfaces |
| Text | `--foreground` | `#22343A` | Headings and body |
| Secondary text | `--muted-foreground` | `#52646A` | Captions, helper text |
| Primary | `--primary` | `#2F5D5A` | Buttons, links, focus ring |
| On primary | `--primary-foreground` | `#FFFFFF` | Text on primary |
| Soft section | `--secondary` | `#EEF2EC` | Alternating sections, process section |
| Highlight | `--highlight` | `#E9C9A8` | Small warm moments only, always with dark text |
| Deep | `--deep` | `#203F3E` | Footer |
| Input border | `--input` | `#7D8C89` | Form field borders |

Balance: roughly 70% page and white, 20% soft section and photography, 8% primary and deep, 2% highlight. All text pairings above pass WCAG AA (body on page is 12.4:1, secondary text on soft section is 5.5:1, white on primary is 7.4:1). Recheck contrast after any change. No gradients. Light theme only at launch.

## 6. Typography (proposed, calibrate in step 0)

- Headings: Newsreader, weight 400 to 500. A soft, bookish serif.
- Body and UI: Atkinson Hyperlegible Next, weight 400 and 600. Designed by the Braille Institute for legibility, which suits this audience.
- Both are free on Google Fonts. Self-host them.

| Style | Desktop | Mobile | Line height |
|---|---|---|---|
| H1 | 56px | 36px | 1.1 |
| H2 | 38px | 28px | 1.2 |
| H3 | 25px | 22px | 1.3 |
| Lead paragraph | 21px | 19px | 1.55 |
| Body | 18px | 17px | 1.65 |
| Small | 15px | 15px | 1.5 |

Rules: sentence case for all headings and buttons. Left-aligned text. Max 68 characters per line. No all-caps eyebrow labels. No single italic or coloured word inside headlines.

## 7. Layout, shape and imagery

- Container 1200px, text column 680px, 12-column grid, 24px gutters.
- Section padding 112px desktop and 64px mobile.
- Radius hierarchy: 6px inputs, 999px buttons, 16px cards, photos either 16px or one arched top. The arch appears at most twice on a page (hero photo and her portrait).
- Separate things with space and background colour first, borders second, shadows almost never.
- Do not put everything in cards. Services can be large photo-and-text rows, the process is a path, FAQ is a plain list.
- Photography: a half-day shoot of her, the assessment room, materials on the table, the entrance and waiting area, in daylight. No identifiable children. Hands, toys and drawings are fine with consent. Until photos exist, use labelled placeholders and never AI-generated people.
- Icons: Lucide, 1.5px stroke, used sparingly. No icon above every heading.

## 8. Signature element: the assessment path

This is the one memorable thing on the site, so spend the design effort here.

A vertical path on mobile and a horizontal one on desktop, on the soft section colour, with a single hand-drawn-feeling line connecting the steps. Placeholder steps for her to correct:

1. Talk with us. [length, cost, phone or video]
2. Parent interview. [length, what to bring]
3. Time with your child. [number of sessions, length, what it feels like for them]
4. School and other input. [if applicable]
5. Feedback meeting. [when, who attends]
6. Your report and next steps. [turnaround, what it can be used for]

Each step shows duration and has a "What my child will experience" disclosure. Total timeline and fee sit directly beneath. It must be fully readable with JavaScript off and with reduced motion on.

## 9. Sitemap, navigation and page content

Seven pages at launch. Do not create others (no standalone FAQ, "For parents", blog, neighbourhood or per-issue pages) without asking.

| Page | URL | H1 | Job of the page |
|---|---|---|---|
| Home | `/` | Child autism assessments and psychotherapy in Toronto | Sends parents to the assessment and other visitors to therapy |
| Autism assessment | `/autism-assessment/` | Child autism assessment in Toronto | The main sales page |
| Psychotherapy | `/psychotherapy/` | Psychotherapy in Toronto | Who you see, issues, approach and session format |
| Fees | `/fees/` | Autism assessment fees in Toronto | Prices, what is included, insurance and payment |
| About | `/about/` | [Her name and title] | Registration, training and experience with children |
| Contact | `/contact/` | Contact [practice name] | Short form, address, transit, parking and accessibility |
| Privacy | `/privacy/` | Privacy policy | How health information is handled |

Plus a 404 page and a noindexed `/contact/thank-you/` for conversion tracking.

The H1 on every page is exactly as above. All other headings are H2 or H3.

Header: Autism assessment, Psychotherapy, Fees, About, and a "Book a consultation" button linking to `/contact/`. No mega menu. Privacy lives in the footer.

### Homepage wireframe

```
+------------------------------------------+
| H1  Child autism assessments and         |   +-----------+
|     psychotherapy in Toronto             |   |  arched   |
| Lead: You know your child. We'll help    |   |  photo of |
| you understand them.                     |   |  the room |
| [Book a free consultation]               |   +-----------+
| Ages [x-x]   Current wait [x]   In person|
+------------------------------------------+
| Two routes:                              |
| I think my child may be autistic         |
| I'm looking for therapy                  |
+------------------------------------------+
| Parent worries, in their own words       |
+------------------------------------------+
| How an assessment works (short path)     |
+------------------------------------------+
| Psychotherapy                            |
+------------------------------------------+
| Meet [name]: portrait, credentials,      |
| registration, why she does this work     |
+------------------------------------------+
| Fee summary, linking to /fees/           |
+------------------------------------------+
| Book a consultation + address + map link |
+------------------------------------------+
```

### Sections per page, in order

Homepage shows the short version of the assessment path. The full version from section 8 lives on `/autism-assessment/`. FAQs live on the page they belong to.

- Autism assessment: who it's for, signs parents notice, full assessment path, what your child will experience, who diagnoses, what's in the report, fee and timeline, private vs public assessment routes, girls and masking, how to talk to your child about it, after the diagnosis (Ontario Autism Program, school support), FAQ, book.
- Psychotherapy: who she sees, issues, approach, a first session, format and length, parent support, support after an assessment, virtual sessions across Ontario [confirm], FAQ, book.
- Fees: assessment price, what's included, what costs extra (school meetings, letters), "Psychotherapy fees" as its own H2, insurance and the credential shown on receipts, deposits and payment plans [confirm], cancellations, medical expense tax credit.
- About: portrait, why she does this work, registration with a link to her college's public register, training, experience with children, neuroaffirming stance, languages, professionals she works with.
- Contact: short form (parent name, email or phone, child's age, "What's on your mind?" optional, nothing else), when she'll reply, phone and email, address, transit, parking, accessibility, sensory notes (lighting, noise, waiting room), referral info for doctors and schools, what to do in a crisis. Never ask for diagnostic or health details in the form.
- Privacy: what's collected, why, who sees it, storage, PHIPA rights, parent and child confidentiality, separated or divorced parents, access requests, analytics and cookies, how to complain to the Information and Privacy Commissioner of Ontario.

## 10. Motion and interaction

- Allowed: accordion and disclosure transitions (200ms ease-out), button and link states, the path line drawing once when it enters the viewport.
- Not allowed: fade-up on every section, parallax, carousels, counters, autoplay video, cursor effects, WebGL, popups, chat widgets.
- Respect `prefers-reduced-motion` everywhere. Visible focus rings on everything interactive. Tap targets at least 44px.

## 11. Component rules (shadcn/ui)

If the stack supports React components (Next.js, or Astro with React islands), use https://github.com/shadcn-ui/ui and its skill in `skills/shadcn/`, which has a workflow for applying a DESIGN.md.

- Use it for: Button, Accordion (FAQ), Collapsible (path disclosures), Sheet (mobile nav), Field, Input and Textarea (contact form).
- Map the tokens in section 5 onto its CSS variables and pin the radii from section 7 before building any page.
- Restyle through the `cva` variants. Nothing should ship looking like a default shadcn preset.
- Build the hero, assessment path and photo sections as custom markup. Do not use shadcn blocks for page sections.

## 12. Anti-slop checklist

Reject the build if any of these are true:

- Hero is a centred headline, subheading and two buttons over a gradient.
- Three identical icon cards in a row appear anywhere on the homepage.
- Every section has the same structure, padding and fade-in.
- There are stat counters, pill badges above headings or sparkle icons.
- Copy uses "journey", "empower", "unlock", "holistic" or "safe space".
- Copy contains em dashes, emojis or title case headings.
- Any fact, credential, number or quote was invented to fill a layout.

## 13. Content and compliance guardrails

- No testimonials, reviews, star ratings or award badges. CRPO Standard 6.2 prohibits Registered Psychotherapists from using them in advertising: https://crpo.ca/practice-standards/business-practices/advertising/
- In Ontario, communicating a diagnosis is a controlled act, and Registered Psychotherapists are not authorized to diagnose autism. Do not write "we diagnose" or imply who signs the diagnosis until her registration and the diagnosing clinician are confirmed. Use [diagnosing clinician and college] as a placeholder.
- Show her exact protected title and registration as her college requires.
- No outcome promises and no superlatives ("best", "leading", "top").
- Use neuroaffirming language and avoid deficit framing. Confirm with her whether she prefers "autistic child" or "child with autism".

## 14. Definition of done

- Homepage approved at 390px and 1440px before any inner page is built.
- Lighthouse 95+ for performance, accessibility and SEO on mobile.
- WCAG 2.2 AA. Keyboard-only run through the contact flow passes.
- Semantic headings, one H1 per page, LocalBusiness and FAQ structured data, unique titles and meta descriptions.
- Screenshots of every page reviewed against sections 4 and 12 before handoff.
