---
name: create-work-thumbnail
description: Draw an SVG thumbnail for a work (MDX case study) and render it to the PNG used by the card, page cover, and Open Graph preview. Use when a work needs a thumbnail, or when the user asks to create or redo one. create-work calls it for every new work.
argument-hint: "[work slug]"
---

# Create a work thumbnail

A thumbnail is drawn as `public/images/works/<slug>/thumbnail.svg`, the editable source, and rendered to `thumbnail.png` next to it. The work's frontmatter points to the PNG, because Open Graph previews don't accept SVG.

## 1. Read the work

Read `content/works/<slug>.mdx`, or the notes you were given if the file doesn't exist yet. Pick one idea to draw: the architecture or data flow, or a motif for the business domain (orders and parcels for Logistics, a storefront grid for E-commerce). A simple, recognizable shape beats a detailed diagram, because the card shows it small.

## 2. Draw the SVG

- Canvas: `width="1200" height="675" viewBox="0 0 1200 675"` (16:9). Keep important shapes inside a 60 px margin; the page cover crops the top and bottom on wide screens.
- No text, numbers, or labels. The title is already next to the image, and text renders with whatever font the converter finds.
- No client names, logos, or brand marks (see `.claude/rules/work.md`).
- Match the site's daisyUI `lofi` theme: grayscale on a light background. Fill the canvas with `#f5f5f5` (base-200), use `#ffffff` (base-100) for surfaces, `#ebebeb` (base-300) for borders, `#666666` (muted text) for secondary lines, and `#0d0d0d` (primary) for the main shapes and arrows. No other colors.
- Flat style: solid fills, 3–4 px strokes, rounded corners (`rx="16"`), no shadows, blurs, gradients, or photos.
- Self-contained: no `<image>`, no external `href`, no `<style>` imports, no `<foreignObject>`. Shapes, paths, `<defs>` markers for arrowheads, and `<use>` are fine.
- Indent it readably; it's the source someone will edit later.

## 3. Render the PNG

```bash
npm run thumbnails -- public/images/works/<slug>/thumbnail.svg
```

`scripts/thumbnails.mjs` renders it with `sharp` to a 1200×675 `thumbnail.png`. With no arguments it re-renders every work's thumbnail.

## 4. Check it

1. Open `thumbnail.png` with the Read tool and look at it. Check that nothing is clipped, the shapes read clearly at card size, and it matches the brief. Fix the SVG and render again if not.
2. Set the work's frontmatter to `thumbnail: /images/works/<slug>/thumbnail.png`.
3. Tell the user both file paths and what the image shows. Don't commit unless asked.
