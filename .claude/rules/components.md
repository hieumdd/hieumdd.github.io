---
paths:
  - "src/**/*.tsx"
---

# Components

- Components are arrow functions, `const X = () => {}`, never `function` declarations. oxlint enforces this (`func-style` and `lint/plugin.mjs`).
- Imports are relative (`../lib/site`); there are no `@/` aliases or tsconfig `paths`.
- A component used in only one place lives in the file that uses it. Client components (`"use client"`) are the exception and get their own file under `src/components/`.
- Use Next and React types (`LayoutProps`, `PageProps`, `PropsWithChildren`, `ComponentProps`) where they fit.
- Prefer daisyUI components (`btn`, `card`, `badge`, `menu`, `navbar`, `footer`, `join`, `select`, `collapse`, `stats`, `alert`, `link`) over raw Tailwind utilities. Don't add utilities that daisyUI or Tailwind's preflight already sets.
- Compose class names with `cx`, and define variants with `cva`, both from `class-variance-authority`, instead of template strings.
- Spacing: `Main` owns page padding and block spacing (`space-y-8 py-8 md:py-12`), so pages don't add their own. Inside a block use `space-y-4`/`gap-4`; for tight groups use `gap-2`.
- Prefer semantic elements over wrapper `div`s (`header`, `hgroup`, `nav`, `dl`, `time`, `figure`), and collapse wrappers into them where possible.
- Paths into `public/` go through `asset()` from `src/lib/site.ts`. Use `next/image` instead of `<img>`; prefer `next/link` for links.
- Font weights are remapped in `globals.css`: `normal` is 500, `medium` 600, `semibold` 700.
