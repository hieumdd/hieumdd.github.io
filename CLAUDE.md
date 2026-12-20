# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Purpose

Personal portfolio: a short introduction, an About page, and a catalog of MDX case studies ("works"). Next.js 16 App Router, React 19, TypeScript 7, Tailwind CSS 4, daisyUI 5. Static export to GitHub Pages under `/hieumdd`.

## CI

`.github/workflows/gh-pages.yaml` runs on every push to `master`: `npm run lint`, `format:check`, `test`, `build`, `check:export`. It then deploys `out/`, so merging to `master` publishes the site.

## Code structure

- `src/app/`: routes (home, About, Works, `works/[slug]`, not-found, sitemap). `layout.tsx` holds the header, footer, metadata and GTM.
- `src/components/`: shared and client components. Every page renders inside `Main`.
- `src/lib/works.ts`: loads and validates `content/works/*.mdx` frontmatter (zod), handles drafts, and derives domain/technology tags.
- `src/lib/mdx.tsx`: compiles a work with `@mdx-js/mdx` `evaluate()` and its remark/rehype plugins, and maps MDX elements to components.
- `src/lib/seo.ts`: per-page canonical and Open Graph metadata (`pageMetadata`), and the person behind the JSON-LD rendered with `next-seo`.
- `src/lib/site.ts`: site constants, and `asset()`, which adds the base path to any string path into `public/`.
- `content/works/`: case studies. `kitchen-sink.mdx` is a draft that exercises every element.
- `scripts/check-export.mjs`: checks `out/` for broken links and assets and for leaked drafts.
- `lint/plugin.mjs`: local oxlint rules.
