// Checks the static export in `out/`: every internal link and asset must exist
// under the base path, and no draft may be published.
import fs from "node:fs";
import path from "node:path";
import nextEnv from "@next/env";
import matter from "gray-matter";

nextEnv.loadEnvConfig(process.cwd(), false, {
  info() {},
  error: console.error,
});

const outDir = path.resolve("out");
const worksDir = path.resolve("content/works");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const origin = "https://hieumdd.github.io";
const problems = new Set();

const files = fs
  .readdirSync(outDir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name));
const pages = files.filter((file) => file.endsWith(".html"));

const idsByFile = new Map();
const idsIn = (file) => {
  if (!idsByFile.has(file)) {
    const html = fs.readFileSync(file, "utf8");
    idsByFile.set(
      file,
      new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])),
    );
  }
  return idsByFile.get(file);
};

const checkUrl = (page, pageUrl, value) => {
  const url = new URL(value.replaceAll("&amp;", "&"), pageUrl);
  if (url.origin !== origin) return;

  const report = (reason) =>
    problems.add(`${path.relative(outDir, page)}: ${value} (${reason})`);
  const pathname = decodeURIComponent(url.pathname);
  if (pathname !== basePath && !pathname.startsWith(`${basePath}/`)) {
    report("outside the base path");
    return;
  }

  let target = path.join(outDir, pathname.slice(basePath.length));
  if (pathname.endsWith("/")) target = path.join(target, "index.html");
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    report("missing");
    return;
  }

  const id = decodeURIComponent(url.hash.slice(1));
  if (id && target.endsWith(".html") && !idsIn(target).has(id))
    report("missing anchor");
};

for (const page of pages) {
  const route = path.relative(outDir, page).replace(/index\.html$/, "");
  const pageUrl = `${origin}${basePath}/${route}`;
  // Ignore inline scripts, which repeat the page as escaped data.
  const html = fs
    .readFileSync(page, "utf8")
    .replace(/(<script[^>]*>)[\s\S]*?<\/script>/g, "$1");
  const attributes =
    /\s(?:href|src)="([^"]*)"|property="og:image" content="([^"]*)"/g;
  for (const [, link, image] of html.matchAll(attributes)) {
    const value = link ?? image;
    checkUrl(page, pageUrl, value);
  }
}

if (process.env.SHOW_DRAFTS !== "1") {
  for (const filename of fs
    .readdirSync(worksDir)
    .filter((name) => name.endsWith(".mdx"))) {
    if (!matter.read(path.join(worksDir, filename)).data.draft) continue;
    const slug = path.basename(filename, ".mdx");
    if (fs.existsSync(path.join(outDir, "works", slug)))
      problems.add(`Draft published: ${slug}`);
    // Its images under /images/works/ are public files, not links to the page.
    const link = new RegExp(`(?<!/images)/works/${slug}/`);
    for (const file of files.filter((name) => /\.(html|xml|txt)$/.test(name))) {
      if (link.test(fs.readFileSync(file, "utf8"))) {
        problems.add(`Draft linked: ${slug} in ${path.relative(outDir, file)}`);
      }
    }
  }
}

if (problems.size > 0) {
  console.error([...problems].join("\n"));
  process.exit(1);
}
console.log(
  `Checked ${pages.length} pages under "${basePath || "/"}": no problems.`,
);
