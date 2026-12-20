import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { z } from "zod";

const worksDir = path.join(process.cwd(), "content/works");
const publicDir = path.join(process.cwd(), "public");

const metaSchema = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date('Must be a quoted "YYYY-MM-DD" date'),
  domains: z.array(z.string().min(1)).min(1),
  type: z.enum(["Professional", "Personal"]),
  technologies: z.array(z.string().min(1)).min(1),
  thumbnail: z.string().startsWith("/", "Must be a path under public/, starting with /"),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export type WorkMeta = z.infer<typeof metaSchema> & { slug: string };
export type Work = { meta: WorkMeta; body: string; file: string };

type LoadOptions = { includeDrafts: boolean; publicDir?: string };

const readWork = (dir: string, filename: string, publicRoot: string): Work => {
  const file = path.join(dir, filename);
  const slug = path.basename(filename, ".mdx");

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid work filename "${filename}": use lowercase kebab-case`);
  }

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const result = metaSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Invalid metadata in ${file}\n${z.prettifyError(result.error)}`);
  }

  if (!fs.existsSync(path.join(publicRoot, result.data.thumbnail))) {
    throw new Error(`Invalid metadata in ${file}\n✖ No file at public${result.data.thumbnail}\n  → at thumbnail`);
  }

  return { meta: { ...result.data, slug }, body: content, file };
};

export const loadWorks = (dir: string, { includeDrafts, publicDir: publicRoot = publicDir }: LoadOptions): Work[] => {
  return fs
    .readdirSync(dir)
    .filter((filename) => filename.endsWith(".mdx"))
    .map((filename) => readWork(dir, filename, publicRoot))
    .filter(({ meta }) => includeDrafts || !meta.draft)
    .toSorted((a, b) => b.meta.date.localeCompare(a.meta.date) || a.meta.slug.localeCompare(b.meta.slug));
};

export const getWorks = cache((): Work[] => {
  const includeDrafts = process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1";
  return loadWorks(worksDir, { includeDrafts });
});

export const getFeaturedWorks = (limit = 4): Work[] => {
  return getWorks()
    .filter(({ meta }) => meta.featured)
    .slice(0, limit);
};

const distinct = (values: string[]) => [...new Set(values)].toSorted((a, b) => a.localeCompare(b));

export const getWorkTags = (works: WorkMeta[]) => {
  return {
    domains: distinct(works.flatMap((work) => work.domains)),
    technologies: distinct(works.flatMap((work) => work.technologies)),
  };
};
