# Master Prompt — Home Page Components: Kallazhagar Technologies

Target route: `/`. Page shell: `src/pages/Home.tsx`. Section components live under `src/components/home/*.tsx`.

## 01. Project Overview

Product: flagship homepage for Kallazhagar Technologies, a premium digital engineering company (IT / software development / digital solutions). The homepage must communicate brand, technical capabilities, portfolio, credibility and business value within the first few seconds. It is a sophisticated storytelling page, not a generic scrolling landing page. Brand motto: "Build Smarter. Work Faster. Grow Further." Do not invent company history, founding dates, employee numbers, client counts, awards, certifications or achievements (MASTER_PROMPT.md §2).

Existing repo facts to preserve and reuse: React 19 + TypeScript + React Router DOM v7, Tailwind CSS (tokens in `tailwind.config.js`), Motion for React, lucide-react, Supabase client (`@/lib/supabase/client`), page data layer (`@/lib/data`), SEO helper (`@/lib/seo`, `canonicalUrl`, `PageSEO` at `src/components/seo/PageSEO.tsx`), shared layout (`src/components/layout/nav.tsx`, `src/components/layout/footer.tsx`), design-system CSS layer (`src/index.css`: `.card`, `.btn-primary`, `.btn-secondary`, `.input-field`, `.input-label`, `.section-container`, `.section-padding`, `.reveal-on-scroll`, `.text-gradient`, `.nav-link`, `.shadow-elevation-1/2`, `.delay-*`). Navigation routes: `/`, `/about`, `/services`, `/services/:slug`, `/portfolio`, `/portfolio/:slug`, `/blog`, `/blog/:slug`, `/contact`, `/privacy-policy`, `/terms-and-conditions` (see `src/App.tsx`).

## 02. Research Findings

Reference sites named in MASTER_PROMPT.md §3 (study principles only, do not clone or copy code/text/brand):
- https://www.suitematrix.co/ — digital agency service presentation and page hierarchy.
- https://www.salesforce.com/in/ — enterprise hero messaging, strong CTA placement, trust-building sections.
- https://www.savedata.in/ — service presentation and business communication.
- https://www.workday.com/ — premium typography, intelligent whitespace, interactive sections.
- https://www.servicenow.com/ — sophisticated navigation, technology-focused visual language, modular service presentation.

Brand requirements from MASTER_PROMPT.md §4:
- Primary colors: Midnight Navy `#071426`, Electric Indigo `#625BFF`, Technology Cyan `#35D7E8`, Clean White `#F8FAFC`, Secondary Background `#EEF2F8`, Neutral Text `#64748B`, Dark Text `#111827`.
- Homepage hero MUST use a dual-color design (midnight navy + electric indigo/cyan), never plain single-color.
- Typography candidates: Sora, Manrope, Inter, Plus Jakarta Sans, Space Grotesk (repo already loads Space Grotesk / Inter / JetBrains Mono via Google Fonts in `src/index.css`).
- Design characteristics: premium layouts, strong hierarchy, generous whitespace, intentional asymmetry, controlled gradients, elegant borders, layered surfaces. Avoid excessive glassmorphism, generic gradient cards, unnecessary glows, repetitive layouts.

Source of truth for all claims above: local files `MASTER_PROMPT.md`, `tailwind.config.js`, `src/index.css`. Reference-site facts are from MASTER_PROMPT.md (not independently re-verified — treat as planning reference).

## 03. Creative Direction

Art direction: Premium Enterprise Technology + Modern Digital Product Studio. Use navy and indigo as primary brand colors; cyan selectively for highlights, interactions and accents. Display font: Space Grotesk. Body: Inter. Mono: JetBrains Mono. Section containers: `max-w-7xl mx-auto` with `px-6 sm:px-8 lg:px-12` (`.section-container`). Section padding `py-20 sm:py-28 lg:py-32` (`.section-padding`). Headlines use `font-display`, tracking-tight, clamp fluid sizes from `tailwind.config.js` (`display-1`…`headline-2`).

## 04. Page Architecture

Route: `/` (already registered in `src/App.tsx`). Page shell `src/pages/Home.tsx` renders: `PageSEO`, `Nav`, 11 sections in order, `Footer`.

Section components to create under `src/components/home/`:
1. `HeroSection.tsx` — dual-color hero (split composition).
2. `ValuePropSection.tsx` — "Not Just Technology. A Better Way to Grow."
3. `ServicesTeaserSection.tsx` — service cards from CMS.
4. `FeaturedProjectsSection.tsx` — 3 featured project cards.
5. `WhyChooseUsSection.tsx` — 6 capability cards.
6. `ProcessSection.tsx` — 6-step process with vertical divider.
7. `TechStackSection.tsx` — 6 category cards.
8. `IndustriesSection.tsx` — 8 industry cards.
9. `BlogInsightsSection.tsx` — latest 3 posts + "Explore All Articles" CTA.
10. `FaqSection.tsx` — accordion (8 FAQs, existing `FaqItem` behavior).
11. `FinalCtaSection.tsx` — gradient CTA band ("Have an Idea? Let's Turn It Into Something Powerful.").

Keep `Footer` and `Nav` imports from existing layout components; do not rewrite them.

## 05. UI/UX Specification

Section 01 — Premium Dual-Color Hero:
- Headline: "Technology That Moves Your Business Forward." (first line normal, second line `text-gradient` "Forward.")
- Support: "We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes."
- Motto row: "Build Smarter." / "Work Faster." / "Grow Further." with separator pipes.
- CTAs: "Let's Build Something Great" (`.btn-primary`, → `/contact`), "Explore Our Work" (`.btn-secondary`, → `/portfolio`).
- Left: content column (lg:col-span-7). Right: digital interface composition (lg:col-span-5) — floating dashboard/pipeline/metric panels (`bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm`), animated node-map SVG (cyan/indigo/white nodes, dashed connecting lines), corner indicators 01–04, scroll hint at bottom.
- Background: dual-color gradient (navy `#071426` → indigo `#625BFF`), radial glow blurs, inset-0 overlays.
- Animations: staggered headline entrance, text reveal, floating interface elements (`animate-float` with staggered delays), subtle lighting, smooth transition into next section.

Section 02 — Value Proposition: centered heading + paragraph, 4-column grid of service cards (Digital Transformation, Intelligent Automation, Custom Software Engineering, Digital Growth) from CMS `services` data; empty state: "No published services available yet." Card: `.card p-8`, icon chip (`w-12 h-12 rounded-xl flex items-center justify-center bg-muted text-muted-foreground`), title, summary, "Learn more" link → `/services/${slug}`.

Section 03 — Services Teaser: centered heading, single centered "View All Services" `.btn-secondary px-10 py-3` → `/services`.

Section 04 — Featured Projects: heading + "View all projects" link → `/portfolio`; 3-column grid of project cards. Card: image `h-40 object-cover` with `onError` fallback (hide image), category chip, optional external "Live site" link if `project_url`, title, summary, "Case study" link → `/portfolio/${slug}`. Empty state message.

Section 05 — Why Choose Us: 3-column grid, each card: accent icon circle (`w-10 h-10 rounded-xl flex items-center justify-center bg-accent/10 text-accent`), title, description. Copy from existing `About.tsx`/`Home.tsx` philosophy list (business-first thinking, tailored solutions, scalable architecture, user-centered design, reliable support, transparent process).

Section 06 — Development Process: 6 steps (Discover, Strategize, Design, Develop, Launch, Evolve) with step number circle (`.bg-accent text-on-accent`), vertical divider line on desktop (`lg:block`), card per step.

Section 07 — Technology Stack: 3-column grid of category cards (Frontend: React 19, TypeScript, Tailwind CSS, React Router; Backend: Node.js, Express, REST APIs; Database: PostgreSQL, Supabase, RLS; AI & Automation; Infrastructure; Design), bulleted items with accent dot marker.

Section 08 — Industries: 4-column grid (Manufacturing, Automotive, Retail & E-commerce, Education, Professional Services, Small & Medium Businesses, Startups), title + "Digital solutions tailored to the operating context of {industry}."

Section 09 — Blog & Insights: latest 3 posts from CMS (`getPublishedPosts`), card with category chip, title, excerpt, date + read time, "Read article" → `/blog/${slug}`; "Explore All Articles" → `/blog`. Empty state.

Section 10 — FAQ: 8 FAQs (existing `faqs` array in `Home.tsx`), accordion button + chevron rotate, answer panel below.

Section 11 — Final CTA: rounded-[3rem] gradient band (`bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)]`), heading, paragraph, two CTAs ("Start Your Project" → `/contact`, "Talk to Our Team" mailto).

Section 12 — Footer: existing `Footer` component, passed `contact`, `social`, `projects`, `footerText` from site settings.

Loading state: full-screen spinner (`bg-navy`, animate-spin ring, "Loading…") while data fetches. Error: silent fallback to empty data (existing pattern), never expose internals. Every data-driven section has success, empty and loading states.

## 06. Signature Experience

The dual-color hero (Section 01) is the signature experience. Build it as a premium technology dashboard composition: deep navy base, indigo/cyan radial lighting, floating semi-transparent panels with live-style metrics, animated node map connecting hub ("K" mark) to orbiting nodes, corner indicators, scroll cue. Use CSS/SVG only — no React Three Fiber unless the user confirms (3D is optional, not required). The hero must look memorable and pass contrast/readability checks (white text on navy, indigo/cyan accents).

## 07. Animation / Interaction System

Library: Motion for React (`motion`, already installed). CSS keyframes already defined in `tailwind.config.js`: `float`, `fade-in`, `slide-up`, `slide-down`, `scale-in`, `reveal`. Use `.reveal-on-scroll` + IntersectionObserver (pattern from `src/pages/About.tsx`) with `delay-*` utilities for stagger. Respect `prefers-reduced-motion` (already handled in `src/index.css`). Button interactions: `active:scale-[0.98]`, hover lifts, focus-visible ring (`.focus-visible:ring-2 ring-ring`). All animations enter within first 1.2s; no looping distraction after load.

## 08. Assets

Images: project screenshots at `/projects/${slug}/screenshot.png` with `onError` fallback. No stock-photo dependency — hero right side is CSS/SVG; icons from lucide-react (`ArrowRight`, `Play`, `ArrowUpRight`, `ChevronRight`); brand "K" mark via typography. Fonts: Google Fonts link already in `src/index.css` (Space Grotesk, Inter, JetBrains Mono). Licensing: do not copy reference sites' code, layout, text or graphics; build an original composition. All images need `alt` text; decorative SVGs hidden from assistive tech.

## 09. Technical Architecture

Stack (pinned, do not migrate): React 19, TypeScript ~5.6, React Router DOM v7, Tailwind CSS (config `tailwind.config.js`), Motion ^11.13, lucide-react ^0.468, Supabase JS ^2.47, Zod ^3.24, Vitest + Playwright for tests.

Folder structure:
- `src/pages/Home.tsx` — page shell, data fetching, SEO, layout orchestration.
- `src/components/home/HeroSection.tsx` … 11 section files.
- `src/components/home/FaqItem.tsx` (if extracted) or keep inside `Home.tsx` — keep existing inline `FaqItem` unless refactored.
- Data: `src/lib/data.ts` (`getPublishedServices`, `getPublishedProjects`, `getPublishedPosts`, `getSiteSettings`).
- SEO: `src/components/seo/PageSEO.tsx`, `src/lib/seo.ts` (`canonicalUrl`).
- Styling: `src/index.css` component layer + `tailwind.config.js` tokens (use token classes; avoid arbitrary values where a token exists).

TypeScript: strict, no `any` in new components; Service/Project/BlogPost types already defined in `src/lib/data.ts`. Supabase client is browser-side anon key only; no service-role key in frontend.

## 10. Functional Requirements

- All 11 sections render in order with exact headings/copy from §05.
- Service cards use CMS data (`getPublishedServices`) with slug-based links; fallback empty state.
- Project cards use `getPublishedProjects` (featured first); external live-site link only when `project_url` present and not `#`.
- Blog cards show latest 3 published posts; link to detail pages.
- FAQ accordion toggles open/closed; chevron rotates.
- CTAs navigate correctly (`/contact`, `/portfolio`, `/services`, `/blog/${slug}`).
- Loading spinner while fetching; error falls back to empty states; no crash on Supabase failure.
- Every button/link has a real target or is marked disabled/unavailable — no fake controls.
- Keyboard accessible: focus rings, logical tab order, Enter/Space on accordion buttons.

## 11. Responsive / Adaptive Design

Breakpoints from existing config/Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px.
- Hero: 2-column split on `lg`, single stacked column below; right interface composition hidden below `lg` (`hidden lg:block`); fluid headline `text-5xl sm:text-6xl lg:text-7xl`.
- Service cards: 1 → 2 (`sm`) → 4 (`lg`) columns. Projects: 1 → 3 (`md`). Industries: 2 → 4 (`lg`). Process grid: 2 → 3 (`lg`).
- Nav: sticky, mobile hamburger menu (existing `Nav`), CTA visible.
- Touch targets ≥ 44px; readable sizes on mobile (`text-lg` min body, clamp headings).
- Horizontal scroll none; sections never clip content.

## 12. SEO & Discoverability

- `PageSEO` on shell: title "Technology That Moves Your Business Forward.", description about digital experiences/intelligent applications/automated solutions, path `/`, type `website`, breadcrumb `{ name: 'Home', url: canonicalUrl('/') }`.
- Semantic HTML5: `<header>` hero, `<section>` per block, `<h1>` once, heading hierarchy h2→h3.
- `alt` text on all images; descriptive link text (no "click here").
- Canonical URL via `canonicalUrl('/')`; open-graph readiness through `PageSEO`.
- No fabricated analytics, testimonials, or metrics (hard rule).
- Sitemap/privacy/terms links exist via Footer.

## 13. Performance

- Hero text and CTA render immediately (no data dependency for above-the-fold content); CMS data loads after shell paint.
- CSS gradients/blur instead of image backgrounds where possible; `backdrop-blur` used sparingly (floating panels only).
- `onError` fallback for project images; no broken-image layout shift (fixed `h-40` container).
- Google Fonts already preloaded via `src/index.css` `display=swap`.
- No heavy JS libraries for hero (no Three.js by default).
- Target: LCP hero text < 2.5s; verify in browser preview.

## 14. Security

- No secrets, API keys, production credentials or user data in client code/bundles.
- Supabase browser client uses anon key only; no service-role key in frontend.
- Error handling never exposes stack traces or internal endpoints.
- No fabricated claims (client results, awards, analytics).
- All user-facing text escaped; `dangerouslySetInnerHTML` forbidden.
- XSS safe: alt text and dynamic content treated as untrusted.

## 15. Implementation Plan

Phase 1 — Scaffold section components. Create `src/components/home/*.tsx` (11 files) with static content matching §05; refactor `src/pages/Home.tsx` to import and render them. Done: page compiles, `npm run build` passes, all sections visible. Confirm with user before Phase 2.
Phase 2 — Wire CMS data + states. Connect `getPublishedServices/getPublishedProjects/getPublishedPosts/getSiteSettings`; add loading spinner and empty states per section. Done: data sections render with fallback behavior; Supabase failure falls back to empty without crash.
Phase 3 — Animation + responsive. Add `reveal-on-scroll`, `delay-*`, float animations, mobile layouts, reduced-motion check. Done: passes on desktop and mobile viewport in browser preview.
Phase 4 — Test + verify. Vitest component tests for FAQ toggle and empty states; Playwright E2E for hero CTAs and navigation; browser visual check of dual-color hero contrast. Done: tests green, bugs fixed.

Before starting Phase 2, confirm: are CMS tables seeded, or should components gracefully handle empty data from day one?

## 16. Quality Assareness

Tests: Vitest + `@testing-library/react` for section render, FAQ accordion, empty states, CTA hrefs. Playwright E2E for `/` load, hero scroll, service/project/blog links. Accessibility: WCAG AA contrast (white `#FFFFFF` on navy `#071426` ≈ 15:1; verify cyan accents), keyboard nav, focus-visible rings, `alt` text. Acceptance checklist: all 11 sections present; dual-color hero; loading/empty/success/error states; all links resolve; build and tests pass; browser preview inspected.

ASSUMPTIONS & DECISIONS (user may veto):
- Sections refactored out of `src/pages/Home.tsx` into `src/components/home/`, but `Footer`/`Nav`/`PageSEO` unchanged.
- Hero uses CSS/SVG only (no Three.js).
- FAQ content stays hardcoded (existing `faqs` array) unless CMS-backed later.
- Project image path convention `/projects/<slug>/screenshot.png` with `onError` fallback.

USER TO CONFIRM:
1. Hero right-side composition: CSS/SVG only, or add React Three Fiber 3D nodes?
2. FAQ: keep hardcoded array or connect to CMS now?
3. Featured Projects: use the three named projects (Kallazhagar Industries, Kallazhagar Billing Management, third TBD) or purely CMS-driven?

Known Gaps: none blocking.