# hieumdd

Portfolio site: a short introduction and a catalog of technical case studies. It is a static Next.js export on GitHub Pages at <https://hieumdd.github.io/>.

Built with Next.js (App Router), TypeScript, Tailwind CSS, daisyUI, and local MDX.

## Develop

```bash
nvm use # or: fnm use
npm install
npm run dev
```

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run build`        | Export the site to `out/`, without drafts          |
| `npm run build:drafts` | Same, with drafts, to check them as exported pages |
| `npm run lint`         | Oxlint                                             |
| `npm run format`       | Prettier; `format:check` only reports              |
| `npm run typecheck`    | TypeScript                                         |
| `npm test`             | Vitest                                             |

## Add a case study

1. Create `content/works/my-project.mdx`. The filename becomes the URL: `/works/my-project/`.
2. Fill in the frontmatter:

   ```yaml
   title: My project
   description: One sentence for the catalog and search results.
   date: "2026-01-31" # quoted; sorts the catalog, newest first
   domains: # one or more business domains (Retail, E-commerce, Logistics); the catalog filter lists every domain in use
     - Retail
   type: Professional # or Personal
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

## Analytics

Google Tag Manager loads GA4. Keep GA4's enhanced measurement on: it records page views (including client-side navigation, through browser history events), scrolls, and outbound clicks, which covers the Calendly, LinkedIn, and GitHub links. Client components add GA4 recommended events to `dataLayer` with `sendGTMEvent`:

| Event            | Parameters                                                                  | When                   |
| ---------------- | --------------------------------------------------------------------------- | ---------------------- |
| `select_content` | `content_type`: `domain_filter` or `technology_filter`, `content_id`: value | A works filter is set  |
| `select_content` | `content_type`: `code`, `content_id`: language                              | A code block is copied |

In GTM, a Custom Event trigger for `select_content` and a GA4 Event tag with event name `{{Event}}` send them; add Data Layer Variables for the parameters.

## Deploy

A push to `master` runs the checks and deploys. The site is served from the root of the `hieumdd.github.io` user site; its URL is `url` in `src/lib/site.ts`.

## Still missing

- A published case study. Until there is one, the home page hides "Selected work" and the catalog shows a short notice.
- Experience and education on the About page.
- A résumé and its navigation link.
