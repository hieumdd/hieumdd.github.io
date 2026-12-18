import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { categories } from "./categories";

const worksDir = path.join(process.cwd(), "content/works");

const metaSchema = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date('Must be a quoted "YYYY-MM-DD" date'),
  category: z.enum(categories),
  type: z.enum(["Professional", "Personal"]),
  role: z.string().min(1).optional(),
  technologies: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export type WorkMeta = z.infer<typeof metaSchema> & { slug: string };
export type Work = { meta: WorkMeta; body: string; file: string };

const readWork = (dir: string, filename: string): Work => {
  const file = path.join(dir, filename);
  const slug = path.basename(filename, ".mdx");

  // Lowercase-only names in one flat folder also rule out duplicate slugs.
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `Invalid work filename "${filename}": use lowercase kebab-case`,
    );
  }

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const result = metaSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid metadata in ${file}\n${z.prettifyError(result.error)}`,
    );
  }

  return { meta: { ...result.data, slug }, body: content, file };
};

/** Every file is validated, drafts included, so a broken draft fails early. */
export const loadWorks = (
  dir: string,
  { includeDrafts }: { includeDrafts: boolean },
): Work[] => {
  return fs
    .readdirSync(dir)
    .filter((filename) => filename.endsWith(".mdx"))
    .map((filename) => readWork(dir, filename))
    .filter(({ meta }) => includeDrafts || !meta.draft)
    .toSorted(
      (a, b) =>
        b.meta.date.localeCompare(a.meta.date) ||
        a.meta.slug.localeCompare(b.meta.slug),
    );
};

/** Published works, newest first. Drafts appear only in `next dev` or with `SHOW_DRAFTS=1`. */
export const getWorks = (): Work[] => {
  const includeDrafts =
    process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1";
  return loadWorks(worksDir, { includeDrafts });
};

export const getFeaturedWorks = (limit = 4): Work[] => {
  return getWorks()
    .filter(({ meta }) => meta.featured)
    .slice(0, limit);
};
