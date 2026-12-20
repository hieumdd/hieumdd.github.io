# Portfolio website — implementation brief for Codex

## Objective
Build a minimal, professional, engineering-focused portfolio for Hieu, a Data & Software Engineer. The site should resemble a personal technical publication: concise introduction, browsable work catalog, and detailed technical case studies. Prioritize content, readability, accessibility, and low maintenance over visual effects.

## Agent instructions
- Inspect the existing repository and package versions before implementing. Preserve existing conventions and content where practical.
- Implement with Next.js App Router, TypeScript, Tailwind CSS, daisyUI, and local MDX. Deploy as a static site to GitHub Pages.
- Do not introduce a database, CMS, runtime API, contact form, or animation framework beyond the Lottie player.
- Use the examples below as design defaults, not verified project claims. Do not invent achievements, links, client details, or completed projects. Mark missing content clearly or omit it.
- Verify compatibility of dependencies with the installed Next.js/Tailwind versions; use maintained packages and a lockfile.
- Complete the build, lint/type checks, and relevant tests; report any blockers and assumptions.

## Routes
| Route | Purpose |
|---|---|
| `/` | Hero, selected works, short about section |
| `/works/` | Complete work catalog |
| `/works/[slug]/` | Static MDX case study |
| `/about/` | Professional summary, experience, grouped skills, education/certifications |
| `/resume.pdf` | Résumé if a real PDF is supplied |

Global header: simple text wordmark `hieu.`, Works, About, Resume (if available), theme toggle. Footer: copyright and verified GitHub, LinkedIn, email links. No separate contact/blog/skills pages initially.

## Visual direction
- Neutral, typography-led, ample whitespace; no gradients, shadows, hero background illustrations, skill bars, logo walls, or unnecessary animations.
- Use Geist Sans and Geist Mono; self-host or use Next font tooling with build-time assets. Use system fallbacks if fonts are unavailable.
- Container: `max-w-5xl mx-auto px-6`; article prose: `max-w-3xl`; allow a wider wrapper for desktop TOC.
- Headings: hero `text-4xl md:text-5xl font-semibold tracking-tight`; page `text-3xl`; section `text-xl`; project title `text-lg font-medium`. Body `text-base leading-relaxed`, metadata `text-sm text-base-content/60`.
- Section spacing approximately `space-y-12`; cards `p-5 rounded-lg border border-base-300`; no drop shadows.
- Use daisyUI semantic colors, buttons, badges and theme handling; Tailwind for layout. Built-in light/dark themes are acceptable initially; customize toward the following palette.

| Token | Light | Dark |
|---|---|---|
| Background | #fafaf9 | #18181b |
| Surface | #ffffff | #27272a |
| Text | #18181b | #f4f4f5 |
| Muted | #71717a | #a1a1aa |
| Accent | #345e9c | #93b4ef |

Respect system theme by default, allow manual override, persist preference locally, and avoid theme flash where practical. Ensure readable contrast and keyboard focus.

## Homepage
```text
hieu.                         Works  About  Resume ↗  [theme]
------------------------------------------------------------
[small waving hand] Hi, I'm Hieu.

Data & Software
Engineer.

I build scalable data platforms, reliable pipelines,
and software that solves real-world problems.

[Explore my work ↓]   GitHub ↗   LinkedIn ↗

------------------------------------------------------------
Selected work                                  View all →
[ Project 1                 ] [ Project 2                 ]
[ Project 3                 ] [ Project 4                 ]

Short about section                            About me →
------------------------------------------------------------
Footer
```
Hero is left-aligned, no photo required, `py-16 md:py-24`, approximately `space-y-6`. CTA scrolls to `#selected-works`. Selected works use a two-column desktop grid and one-column mobile layout. Use up to four featured published works; do not fabricate cards to fill space.

## Signature hero interaction: Lottie hello
- Inline waving hand to the left of “Hi, I'm Hieu.”, 48 × 48 px, transparent background.
- Prefer a minimal monoline hand or classic waving hand. Play once on arrival, ideally 2–3 seconds, then remain static. No infinite loop. This is the only decorative animation.
- Use `@lottiefiles/dotlottie-react`, local asset `public/animations/hello.lottie`, lazy-loaded client component. No third-party animation URL at runtime.
- Asset selection is pending. Obtain a suitable licensed asset and record attribution if required. Until supplied, use a static waving emoji; do not pretend a placeholder is a real Lottie file.
- Respect `prefers-reduced-motion`: do not mount/start the animation when reduced motion is enabled; show a static emoji instead. Provide the same fallback on loading/error. Reserve dimensions to prevent layout shift; decorative animation is `aria-hidden`.
- Candidate source: https://lottiefiles.com/ (search for minimal waving hand; verify license and asset before use).

Illustrative client component (adapt to installed player API and actual asset availability):
```tsx
"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Player = dynamic(
  () => import("@lottiefiles/dotlottie-react").then(m => m.DotLottieReact),
  { ssr: false, loading: () => <span>👋</span> }
);

export function HelloAnimation({ src }: { src?: string }) {
  const [canAnimate, setCanAnimate] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanAnimate(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <span aria-hidden="true" className="inline-flex size-12 shrink-0 items-center justify-center">
      {canAnimate && src ? (
        <Player src={src} autoplay loop={false} className="size-12" />
      ) : <span>👋</span>}
    </span>
  );
}
```
Add a player error fallback using the supported API. Pass a base-path-aware `src` only when the real asset is available. Verify final frame and mobile behavior.

## Works catalog
Vertical list rather than image-heavy gallery. Each row: title, one-sentence description, technology stack, year, category, subtle navigation arrow. Entire row may be a link with visible keyboard focus. Optional category filters (All, Data Engineering, Analytics, Personal), client-side only. Keep empty states useful. No full-text search initially. Thumbnails only when genuinely informative.

## Case study pages
Shared layout: back link, title, description, date/category/type, role and technologies, article body, optional sticky desktop TOC generated from headings. Mobile TOC collapses or is hidden. Use responsive tables and horizontally scrollable code blocks.

Suggested sections: Overview, Problem, Architecture, Implementation, Challenges and trade-offs, Results, Lessons learned. Emphasize measurable outcomes and decisions rather than tool lists. Never disclose proprietary client identifiers, sensitive data, or unapproved figures.

Reusable MDX components: `Figure` (responsive diagram/image and caption), `Metrics` (verified numbers), `Callout` (engineering notes), `CodeBlock` (syntax highlighting/copy), `TableOfContents` (derived from headings, normally in layout). Use static SVG or pre-rendered diagrams; avoid runtime diagram engines unless necessary.

## MDX content model
Local `content/works/*.mdx` is the single source of truth. Derive slug from filename, validate metadata, sort published works newest first, and select featured works from metadata. Drafts must be excluded from catalog, homepage, generated routes, and sitemap. Fail build clearly for invalid metadata or duplicate slugs. Compile trusted repository content only; never execute untrusted MDX.

```mdx
---
title: Distributed ML Inference Pipeline
description: Scalable batch inference using Kubernetes.
date: "2026-12-01"
category: Data Engineering
type: Professional
role: Senior Data Engineer
technologies:
  - Python
  - Airflow
  - Kubernetes
  - Snowflake
featured: true
draft: true
---

## Overview
Describe the project and its context.

## Problem
Describe the requirements and constraints.

## Architecture

<Figure src="/images/works/ml-inference/architecture.svg" caption="High-level architecture" />

## Implementation
Explain key decisions.

<Callout type="info">Explain an engineering trade-off.</Callout>

## Results
Add approved, verified outcomes.

## Lessons learned
Describe limitations and future improvements.
```
Recommended approach: filesystem loader in `lib/works.ts`, `gray-matter` for frontmatter, Zod for validation, compatible MDX compiler (e.g. `next-mdx-remote/rsc`), `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`, `rehype-pretty-code`, `@tailwindcss/typography`. Check package compatibility/security before selecting; official `@next/mdx` is an alternative if it supports the chosen content-loading workflow. Generate heading metadata at build time. Use `generateStaticParams()` and `generateMetadata()` for published projects, `dynamicParams = false` where appropriate, and a not-found page. No runtime filesystem access in browser components.

## Suggested repository structure
```text
.github/workflows/deploy.yml
app/
  layout.tsx
  page.tsx
  globals.css
  not-found.tsx
  about/page.tsx
  works/page.tsx
  works/[slug]/page.tsx
components/
  layout/{header,footer,container}.tsx
  home/{hero,hello-animation}.tsx
  works/{work-card,work-list,work-filter,work-header}.tsx
  mdx/{figure,metrics,callout,code-block,table-of-contents}.tsx
  ui/{theme-toggle,social-links}.tsx
content/works/*.mdx
lib/{works,site}.ts
public/animations/hello.lottie
public/images/works/
public/resume.pdf
mdx-components.tsx
next.config.ts
postcss.config.mjs
package.json
```
Only add files needed by the implementation. `mdx-components.tsx` depends on compiler choice; asset paths are prospective, not supplied files.

## CSS foundation (Tailwind v4 / daisyUI v5)
```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}
body { @apply bg-base-100 text-base-content antialiased; }
.prose { @apply max-w-none leading-relaxed; }
.prose pre { @apply rounded-lg border border-base-300; }
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```
Integrate font variables and dark prose styles with the actual theme setup. Avoid hardcoding component colors unnecessarily.

## GitHub Pages
Use Next static export; no server-only runtime features. Build outputs `out/`. Support either root user site/custom domain or project subpath, based on repository configuration. Ensure Next links, public images, résumé, fonts and Lottie URLs work under the selected base path; centralize public asset prefixing. Do not double-prefix Next Link paths.
```ts
import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
};
export default config;
```
Create GitHub Actions workflow for default branch pushes and manual dispatch: checkout, Node setup, locked dependency install, checks, build, upload `out/` with official Pages artifact action, deploy with Pages deployment action. Configure Pages permissions/environment, concurrency, and correct base path. Use Pages Actions as deployment source. Verify direct navigation and refresh on nested work pages. Use `.nojekyll` if needed by deployment path.

## Initial content candidates
- Distributed BERT batch inference (distributed processing, ML engineering, orchestration).
- E-commerce data platform (ingestion, GCP, dbt).
- Revenue analytics and dimensional modeling (dbt, business metrics).
- ERP reconciliation automation (Python, automation).
- Deadlock analytics platform (ClickHouse, personal project idea; do not present as completed).
All are candidates; use drafts until content and publication permissions are confirmed.

## Implementation order and acceptance criteria
1. Foundation: inspect repo, configure dependencies, static export, theme, fonts, CI.
2. Layout: header/footer, responsive hero with Lottie fallback, featured cards, about.
3. Content: metadata validation, MDX rendering, catalog/filter, static detail routes, TOC and components.
4. Polish: real content/assets when available, SEO metadata, sitemap, keyboard navigation, reduced motion, mobile layout, build and deployment checks.

Done when a new published MDX file automatically appears in the catalog and its static detail route, featured flag controls homepage inclusion, drafts are not published, themes and navigation work, the hero respects reduced motion, and the site builds with no runtime backend. Test root and configured project-subpath builds as applicable. Check mobile and desktop, missing assets, code/table overflow, and direct page loads. Document setup, publishing workflow, and remaining content/asset gaps in README. Report actual checks run, not assumed success.
