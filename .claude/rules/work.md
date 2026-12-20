---
paths:
  - "content/works/**/*.mdx"
  - "public/images/works/**"
---

# Works

A work is one MDX case study in `content/works/`. The filename is the slug and the URL (`my-project.mdx` is served at `/works/my-project/`). Its images live in `public/images/works/<slug>/` and are referred to as `/images/works/<slug>/...`.

## Frontmatter

- The schema is `metaSchema` in `src/lib/works.ts`. It is strict: unknown keys fail the build, `date` is a quoted `"YYYY-MM-DD"`, and `thumbnail` must point to a file that exists under `public/`.
- New works start as `draft: true`. Only the user publishes one.
- `domains` are business domains: the industry or market the work serves, such as Retail, E-commerce, Logistics, Supply Chain, Finance, Healthcare, Media, or Marketing. Never an engineering discipline (Data Engineering, Software Engineering) or a technology. Use Title Case.
- Reuse the exact spelling of existing `domains` and `technologies`, since the catalog filters by exact value.
- Thumbnails are 16:9 PNG or JPG, since the thumbnail is also the page's Open Graph preview. A drawn thumbnail keeps its source as `thumbnail.svg` next to `thumbnail.png`; edit the SVG, then run `npm run thumbnails` (see the `create-work-thumbnail` skill).

## Content

- Made-up content is allowed: context, requirements, architecture, decisions, challenges, trade-offs, results, and metrics, so each case study reads as complete. Keep it plausible and consistent with the stack, the role, and the timeline.
- Employers, job titles, and dates must match `../resume`.
- Never write a client's or customer's real name. Describe each one by what it is: "an Online Retailer", "a Supply Chain Software Suite", "a Regional Bank". This applies everywhere: slug, title, description, body, image filenames and contents, alt text, captions, diagrams, and code samples. It also covers their product names, internal systems, domains, project IDs, bucket and table names, and logos. Use generic identifiers in code (`example-project`, `orders`).

## Body

- Sections are `##`, subsections `###`; both appear in the table of contents. Don't repeat the title as a heading.
- Sections, in order: Overview, Problem, Architecture, Implementation, Challenges and trade-offs, Results, Lessons learned.
- Favor decisions and measurable outcomes over tool lists. Put headline numbers in `Metrics`.
- `kitchen-sink.mdx` is the reference for every element and MDX component's current syntax. It is test content, not a case study, and stays a draft; the content rules above don't apply to it.
