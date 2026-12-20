# hieumdd

Portfolio site: a short introduction and a catalog of technical case studies. It is a static Next.js export on GitHub Pages at <https://hieumdd.github.io/hieumdd/>.

Built with Next.js (App Router), TypeScript, Tailwind CSS, daisyUI, and local MDX.

## Develop

```bash
nvm use # or: fnm use
npm install
npm run dev
```

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run build`        | Export the site to `out/`, without drafts            |
| `npm run build:drafts` | Same, with drafts, to check them as exported pages   |
| `npm run check:export` | Find broken links, missing assets, and leaked drafts |
| `npm run lint`         | Oxlint                                               |
| `npm run format`       | Prettier; `format:check` only reports                |
| `npm run typecheck`    | TypeScript                                           |
| `npm test`             | Vitest                                               |

To run `check:export` after `build:drafts`, set `SHOW_DRAFTS=1`.

## Add a case study

1. Create `content/works/my-project.mdx`. The filename becomes the URL: `/works/my-project/`.
2. Fill in the frontmatter:

   ```yaml
   title: My project
   description: One sentence for the catalog and search results.
   date: "2026-01-31" # quoted; sorts the catalog, newest first
   domains: # one or more; the catalog filter lists every domain in use
     - Data Engineering
   type: Professional # or Personal
   role: Data Engineer # optional
   technologies:
     - Python
   thumbnail: /images/works/my-project/thumbnail.png # 16:9; card image and page cover
   featured: true # show on the home page (the newest four)
   draft: true
   ```

3. Write the body. `content/works/kitchen-sink.mdx` shows every available element, including `Figure`, `Metrics`, and `Callout`. Open it at `/works/kitchen-sink/` in development.
4. Put images in `public/images/works/my-project/` and refer to them as `/images/works/my-project/...`.
5. Remove `draft: true` to publish.

Drafts show in `npm run dev` with a badge and are left out of the published site. This repository is public, though, so a committed draft can still be read on GitHub. Invalid frontmatter fails the build and names the file and field.

## Deploy

A push to `master` runs the checks and deploys. The base path is `NEXT_PUBLIC_BASE_PATH` in `.env.production`; set it to an empty string for a custom domain or a root user site, and update `url` in `src/lib/site.ts`.

## Still missing

- A published case study. Until there is one, the home page hides "Selected work" and the catalog shows a short notice.
- Experience and education on the About page.
- A résumé and its navigation link.
