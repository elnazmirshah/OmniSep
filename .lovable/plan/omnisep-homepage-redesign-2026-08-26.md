# OMNISEP Homepage Redesign

## What I found

- **Current site**: deep navy header, gold/amber accent (~#b8933f), stock refinery photography, "Separator Sizing, easier than ever!" hero, "Get Started" CTA, a single long page (Why OmniSEP → Demo form → Pricing → FAQ → About → Contact).
- **Verified facts** available to reuse: operated by **Cumulus Engineering LTD**; contact **info@omnisep.co.uk**; supports **LV, LL and LLV** separators; automatic sizing, weight analysis & optimisation, datasheet generation, flexible design criteria, interactive UI; Terms and Privacy pages exist; monthly/annual pricing tiers exist on the current site.
- No real product UI screenshots are available to me, and I will not fabricate dashboards or numbers.

## Decisions I made (you skipped the questions)

- **Theme**: light technical base (white / cool grey) with deep navy sections for emphasis. Reads like engineering documentation rather than a SaaS landing page.
- **Accent**: keep the existing OMNISEP gold for CTAs and key marks, preserving brand recognition. Navy carries structure; a restrained slate/steel tone handles diagram linework.
- **Product visuals**: purpose-drawn SVG engineering graphics — separator vessel cross-sections with dimension lines and phase-interface callouts, a process flow diagram, and a schematic workspace layout showing *labelled regions only* (Design Inputs, Vessel Geometry, Design Conditions, Weight Analysis, Design Results, Datasheet) with no invented numeric readouts. These are built as isolated components so real screenshots can replace them later with no redesign.
- **Scope**: the homepage, at `/`. Nav and footer links point to on-page sections and to the real existing external pages (Terms, Privacy, Login) where they exist. No fabricated sub-pages.

## Page structure

Sticky header (Product · Capabilities · Applications · How It Works · Pricing · About · Log In · **Book a Demo**), then:

1. **Hero** — eyebrow "SEPARATOR DESIGN SOFTWARE FOR PROCESS ENGINEERS", headline "Engineering-grade separator design. Automated.", supporting copy from the brief, primary **Book a Technical Demo** + secondary **Explore Capabilities**, with the separator schematic as the hero visual.
2. **Engineering workflow** — 01 Define / 02 Design / 03 Optimise / 04 Deliver, drawn as one connected horizontal rail (vertical on mobile), not four cards.
3. **Core capabilities** — the six capabilities from the brief in a thin-bordered technical grid, each with a small line-drawn technical mark, no coloured icon circles.
4. **Product showcase** — full-width annotated workspace schematic with leader lines to the labelled regions.
5. **Technical workflow** — the seven-stage process chain (Process Data → … → Engineering Datasheet) as an engineering flow diagram.
6. **Separator configurations** — LV / LL / LLV, each with a technical vessel cross-section illustration showing the relevant phase interfaces.
7. **Applications** — EPC & engineering companies, consultancies, equipment manufacturers, operators. Framed as target users, no customer claims.
8. **Workflow comparison** — conventional vs OMNISEP, as a two-column technical table.
9. **Engineering credibility** — engineering control, repeatable workflows, professional deliverables. Navy band.
10. **Differentiation** — "Specialised by design." statement block.
11. **Pricing** — brief teaser only, "Flexible access for engineers and teams", View Pricing / Discuss Team Access.
12. **Final CTA** — "See OMNISEP on a real separator design." with Book a Technical Demo + Contact Engineering Team (mailto info@omnisep.co.uk).

Footer: Product / Company / Resources / Legal groups, Cumulus Engineering LTD line.

## Design system

- Tokens in `src/styles.css`: navy `--primary`, gold `--accent`, cool-grey surfaces, hairline borders, radius 6–8px, no gradients, no glassmorphism, minimal shadows.
- Typography: **IBM Plex Sans** for UI/prose, **IBM Plex Mono** for parameters, labels and numeric annotations. Loaded via `<link>` in `__root.tsx`.
- Motion: restrained — short fade/rise on section entry only.
- British English throughout; no marketing clichés; no invented standards, statistics, logos or testimonials.

## Technical notes

- Rewrite `src/routes/index.tsx` (replacing the template placeholder) with section components under `src/components/home/`.
- Engineering diagrams as inline React SVG components under `src/components/diagrams/` — crisp at any size, themeable via tokens, and simplified at mobile breakpoints (fewer labels, larger tap targets) rather than mechanically scaled down.
- Route `head()` on `/` with OMNISEP-specific title, description, og/twitter metadata; single H1; semantic sectioning; JSON-LD `SoftwareApplication` using only verified facts.
- No backend: demo CTAs link to the on-page contact block and `info@omnisep.co.uk`. If you later want a stored enquiry form, that needs Lovable Cloud.

## To make it stronger

Send real product screenshots and I will swap them into the hero and showcase sections directly.
