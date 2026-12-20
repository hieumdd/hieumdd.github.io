---
name: create-work
description: Create a new MDX case study ("work") in content/works/ with valid frontmatter, a thumbnail, and a full body, made up where needed, with every client anonymized. Use when the user asks to add, create, draft, or write up a work, project, or case study for the portfolio.
argument-hint: "[project name or notes]"
---

# Create a work

Read `.claude/rules/work.md` first. It holds the frontmatter, content, anonymization, and body rules; this skill is the procedure.

## 1. Gather

Start from what the user gives you and `../resume`. Fill every gap yourself as the rule allows; don't ask the user to. Note each real client name the user mentions and pick its descriptor.

## 2. Pick the slug

Lowercase kebab-case (`^[a-z0-9]+(-[a-z0-9]+)*$`), short, derived from the anonymized title. Check that `content/works/<slug>.mdx` doesn't already exist.

## 3. Write the frontmatter

Check `metaSchema` in `src/lib/works.ts` in case it changed. List existing tags with `grep -h -A20 -E "^(domains|technologies):" content/works/*.mdx`.

```yaml
---
title: Project title
description: One sentence for the catalog, cards, and search results.
date: "2026-01-31"
domains:
  - Retail
type: Professional # or Personal
technologies:
  - Python
thumbnail: /images/works/<slug>/thumbnail.png # drawn in step 5
featured: false # true shows it on the home page (newest four)
draft: true
---
```

## 4. Write the body

Write every section from the rule, copying element and component syntax from `content/works/kitchen-sink.mdx`.

## 5. Add the thumbnail

- If the user supplied an image, copy it to `public/images/works/<slug>/` (16:9 PNG or JPG). Check it shows no client name or logo.
- Otherwise use the `create-work-thumbnail` skill. It draws `thumbnail.svg`, renders `thumbnail.png`, and sets the frontmatter.

## 6. Verify

1. `grep -n -i` the new file and its image folder for each real client name noted in step 1. There must be no matches.
2. `npx prettier --write content/works/<slug>.mdx`
3. `SHOW_DRAFTS=1 npm run build` must pass. Invalid frontmatter fails it and names the file and field.
4. Tell the user the file path, the URL (`/works/<slug>/` in `npm run dev`), which descriptors replaced which clients, and what the thumbnail shows. Don't commit unless asked.
