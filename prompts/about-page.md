# Master Prompt — About Page Components: Kallazhagar Technologies

Target route: `/about`. Page shell: `src/pages/About.tsx`. Section components live under `src/components/about/*.tsx`.

## 01. Project Overview

Product: About page for Kallazhagar Technologies — explains who the company is, what it believes, how it works and why clients should trust it. Tone: premium digital engineering, honest and credible. Do not invent company history, founding dates, employee numbers, client counts, awards, certifications or achievements (MASTER_PROMPT.md §2 hard rule). Positioning: "a modern technology partner that transforms business ideas into powerful digital products and intelligent business solutions" (§2).

Existing repo facts: current `src/pages/About.tsx` is a single file with inline data arrays (`vision`, `mission`, `approach`, `diff`, `commitment`) and 7 sections: Company Introduction (navy hero), Philosophy, Vision, Mission, Approach to Technology, What Makes Us Different, Commitment to Clients, Final CTA. It imports `Nav`, `Footer`, `PageSEO`, `canonicalUrl`, `ArrowRight` (lucide-react). Uses `reveal-on-scroll` + IntersectionObserver with `delay-*` utilities, `text-gradient`, `shadow-elevation-1/2`, ring-accent variants, `bg-card`/`bg-background` alternating cards. Reuse this structure; split into components under `src/components/about/`.

## 02. Research Findings

Reference points (from MASTER_PROMPT.md §3, principles only — do not clone):
- https://www.workday.com/ — premium typography, intelligent whitespace, technology-oriented presentation.
- https://www.servicenow.com/ — sophisticated navigation, modular presentation, business-oriented communication.
- https://www.salesforce.com/in/ — trust-building sections, customer success storytelling.
- https://www.suitematrix.co/ and https://www.savedata.in/ — digital agency page hierarchy.

Brand requirements (MASTER_PROMPT.md §4): Midnight Navy `#071426`, Electric Indigo `#625BFF`, Technology Cyan `#35D7E8`, Clean White `#F8FAFC`; Space Grotesk display / Inter body / JetBrains Mono; no excessive glassmorphism or generic gradient cards; layered surfaces, elegant borders, controlled gradients.

Sources: local `MASTER_PROMPT.md`, `src/pages/About.tsx`, `src/index.css`, `tailwind.config.js`. External site facts are planning references only, not re-verified live.

## 03. Creative Direction

Same as homepage: navy + indigo primary, cyan accent. Intro section: navy background (`bg-navy text-white`) with radial indigo glow, headline "Technology With Purpose." / "Innovation With Impact." (`text-gradient`), "K" brand mark circle, badges "Digital engineering" / "Real outcomes". Later sections: `bg-background` / `bg-card` alternating, borders `.border-border`, elevation shadows `.shadow-elevation-1/2`. Headlines `font-display`, clamp fluid sizes. Body `text-slate-600` leading-relaxed.

## 04. Page Architecture

Route `/about` (already in `src/App.tsx`). Shell `src/pages/About.tsx`: `PageSEO` (title "About Kallazhagar Technologies", description, path `/about`, breadcrumbs Home → About), `Nav`, sections, `Footer`.

Section components under `src/components/about/`:
1. `AboutIntroSection.tsx` — navy company-introduction hero.
2. `PhilosophySection.tsx` — centered philosophy card.
3. `VisionSection.tsx` — vision statement + 3 vision items.
4. `MissionSection.tsx` — 6 mission cards (Websites, Custom software, AI & automation, UI/UX design, E-commerce, SEO & growth) with indigo/cyan ring alternation.
5. `ApproachSection.tsx` — 6-step timeline (Discover, Design, Develop, Launch, Support, Evolve) with vertical desktop divider.
6. `DifferenceSection.tsx` — 6 differentiator cards (alternating `bg-card`/`bg-background`, indigo/cyan icons).
7. `CommitmentSection.tsx` — 4 commitment cards (Honest estimates, No invented outcomes, Clear documentation, Ongoing support).
8. `AboutFinalCtaSection.tsx` — gradient CTA band ("Share your vision." → `/contact`).

Keep existing data arrays (move to component files or a `src/components/about/about-data.ts`); do not change copy meaning.

## 05. UI/UX Specification

Section 1 — Company Introduction (navy hero):
- `relative bg-navy text-white px-6 pt-20 pb-32 lg:pt-28 lg:pb-40`.
- Radial gradient overlay (`rgba(98,91,255,0.15)`).
- Grid `lg:grid-cols-12 gap-8 lg:gap-16 items-start`: left `lg:col-span-7` (headline, paragraph, badges), right `lg:col-span-5` (brand mark card: `relative w-full max-w-[460px] aspect-square`, indigo blur, `rounded-2xl border border-border bg-card overflow-hidden shadow-elevation-1`, centered "K" `text-8xl font-display font-bold text-accent/10`).
- Badges: `px-5 py-3 rounded-xl border border-border bg-card text-xs font-mono font-semibold text-accent uppercase tracking-wider` ("Digital engineering") and cyan variant ("Real outcomes").
- Right visual has `reveal-on-scroll delay-800`.

Section 2 — Philosophy: `px-6 pb-24 lg:pb-32`, `rounded-2xl border border-border bg-card p-8 lg:p-12` outer, inner `p-8 rounded-xl border border-border bg-background`, h3 "Our philosophy", paragraph.

Section 3 — Vision: heading "Shape how businesses meet their future.", subparagraph; 3-column grid of vision cards (`p-8 rounded-xl border border-border bg-card`, accent bar `w-2 h-24 bg-accent/20 rounded-full mx-auto mb-6`, centered text).

Section 4 — Mission: heading "Build digital experiences that move business forward."; 6 cards (`delay-${i*100}`, hover `border-${color}-400/40 hover:-translate-y-1 hover:shadow-elevation-2`), icon ring (`w-10 h-10 rounded-xl flex items-center justify-center ring-1 ring-inset`, indigo → `text-accent bg-accent/10 border-accent/20` with robot-path SVG; cyan → `text-cyan-400 bg-cyan-400/10 border-cyan-400/20` with circle-path SVG), title + description.

Section 5 — Approach: heading "Our Approach to Technology."; 6 numbered steps (`w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center text-sm font-bold`), timeline vertical line (`w-[1px] bg-border hidden lg:block`) at `left-1/2`, cards hover `border-accent/50`, `delay-${i*120}`.

Section 6 — What Makes Us Different: 6 cards alternating `bg-card border-border` / `bg-background border-border`, `delay-${i*100}`, hover lift + shadow, indigo/cyan icons (sparkle path / star path), title + description.

Section 7 — Commitment: 4 cards (`text-center`, `hover:border-accent/50`), shield/check SVG `w-10 h-10 text-accent mx-auto mb-5`, title + description.

Section 8 — Final CTA: `rounded-[3rem] bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)] p-12 md:p-20 text-center`, heading "Share your vision.", paragraph, `.btn-primary`-style link "Start a Project" → `/contact` (reuse inline button style from existing About.tsx).

Loading: none (no data fetch). Empty: N/A (static content). Error: N/A.

## 06. Signature Experience

The navy company-introduction hero with the centered "K" brand mark and radial indigo glow — establishes credibility immediately. Secondary signature: the approach timeline with vertical divider and staggered reveals. Keep motion restrained (fade/slide reveals on scroll), no video backgrounds on this page.

## 07. Animation / Interaction System

Motion for React where needed; primarily CSS animations already in `tailwind.config.js` (`reveal`, `float`, `slide-up`). Use `.reveal-on-scroll` + IntersectionObserver (`threshold: 0.15`, `rootMargin: '0px 0px -100px 0px'`, pattern from existing `About.tsx`) with `delay-*` utilities (`delay-100`…`delay-500`) for stagger. Hover lifts (`hover:-translate-y-1`, `hover:shadow-elevation-2`), focus-visible rings, `prefers-reduced-motion` respected via `src/index.css`.

## 08. Assets

Icons: lucide-react not currently used in About (SVGs inline) — keep inline SVGs (robot, star, shield). Brand "K" via typography (`text-8xl font-display font-bold text-accent/10`). No images required. No stock photos. Fonts via existing Google Fonts link. Decorative elements need no `alt`; no `` tags planned.

## 09. Technical Architecture

Stack: React 19, TypeScript ~5.6, React Router DOM v7, Tailwind CSS, Motion ^11.13 (optional here), lucide-react (unused currently — do not add unless needed).

Files:
- `src/pages/About.tsx` — shell: SEO, Nav, sections, Footer, IntersectionObserver setup on container ref.
- `src/components/about/AboutIntroSection.tsx`
- `src/components/about/PhilosophySection.tsx`
- `src/components/about/VisionSection.tsx`
- `src/components/about/MissionSection.tsx`
- `src/components/about/ApproachSection.tsx`
- `src/components/about/DifferenceSection.tsx`
- `src/components/about/CommitmentSection.tsx`
- `src/components/about/AboutFinalCtaSection.tsx`
- Optional `src/components/about/about-data.ts` for the `vision`/`mission`/`approach`/`diff`/`commitment` arrays.

Types: keep existing inline object shapes; TypeScript strict; no `any` in new files.

## 10. Functional Requirements

- All 8 sections render in order with current copy preserved exactly.
- IntersectionObserver adds `.visible` to `.reveal-on-scroll` elements when they enter viewport (threshold 0.15).
- Hover states on mission/difference/commitment cards (border color, lift, shadow).
- "Start a Project" CTA navigates to `/contact`.
- Breadcrumb navigation Home → About via `canonicalUrl`.
- Page is static (no Supabase fetch); works without auth.
- Keyboard accessible: focus rings visible, logical tab order, no keyboard traps.

## 11. Responsive / Adaptive Design

- Intro: 2-column (`lg:grid-cols-12`, 7/5 split) on desktop; single stack on mobile (`items-start`).
- Vision/mission/difference grids: 1 → 3 (`sm`/`md`/`lg` per existing classes: `grid sm:grid-cols-3 gap-8`, `grid md:grid-cols-2 lg:grid-cols-3`, `grid sm:grid-cols-2 lg:grid-cols-3`, `grid md:grid-cols-2 lg:grid-cols-4`).
- Approach timeline: vertical divider only on `lg` (`hidden lg:block`).
- Fluid typography via clamp classes (`text-5xl sm:text-6xl lg:text-7xl`).
- No horizontal overflow; cards stack cleanly on 375px width.

## 12. SEO & Discoverability

- `PageSEO`: title "About Kallazhagar Technologies", description: "Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful digital products and intelligent business solutions.", path `/about`, type `website`, breadcrumbs `[{ name: 'Home', url: canonicalUrl('/') }, { name: 'About', url: canonicalUrl('/about') }]`.
- Single `<h1>` ("Technology With Purpose."), h2 section headings, h3 subsection titles.
- Semantic `<section>` per block; descriptive link text; no "click here".
- Canonical URL via `canonicalUrl('/about')`.

## 13. Performance

- Static page, zero data fetches; renders immediately.
- IntersectionObserver only observes reveal elements; disconnects on unmount (existing cleanup pattern).
- No heavy libraries; inline SVGs are tiny.
- Target: paint under 1s; verify in browser preview.

## 14. Security

- No secrets, keys, credentials or production data.
- No user-generated content on this page.
- No fabricated claims: avoid unverifiable statistics, testimonials, or ROI figures (hard rule).
- All dynamic text is trusted copy; still no `dangerouslySetInnerHTML`.

## 15. Implementation Plan

Phase 1 — Extract components. Create `src/components/about/*.tsx` (8 files) from current `src/pages/About.tsx`, preserving copy and animation behavior; slim `src/pages/About.tsx` to shell + observer. Done: `npm run build` passes; page renders identically in browser.
Phase 2 — Polish. Verify hover states, stagger delays, mobile stacking, contrast on navy hero. Done: visual check passes on desktop + mobile.
Phase 3 — Test. Vitest: section render, heading presence, CTA href. Playwright: `/about` loads, reveal elements appear on scroll (or reduced-motion fallback). Done: tests green.

Before starting: confirm whether to keep all copy inline in components or extract to `about-data.ts`.

## 16. Quality Assurance

Tests: Vitest + `@testing-library/react` — each section mounts, headings present, "Start a Project" href = `/contact`, accordion-free (no interactive except CTA). Playwright E2E — page load, scroll reveal, mobile layout. Accessibility: WCAG AA contrast (navy `#071426` vs white text), focus-visible rings, heading hierarchy, `lang` on document. Acceptance: 8 sections, exact copy preserved, build + tests pass, browser preview inspected.

ASSUMPTIONS & DECISIONS (user may veto):
- Keep current copy arrays unchanged; only file organization changes.
- IntersectionObserver reveal pattern retained from current implementation.
- No new dependencies (Motion not required here).

USER TO CONFIRM:
1. Extract copy to `about-data.ts` or keep co-located with components?
2. Keep the IntersectionObserver reveal-on-scroll, or simplify to always-visible on load?

Known Gaps: none blocking.