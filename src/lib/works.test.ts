import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getWorkTags, loadWorks } from "./works";

let dir: string;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "works-"));
});

afterEach(() => {
  fs.rmSync(dir, { recursive: true });
});

const write = (filename: string, overrides: Record<string, unknown> = {}) => {
  const meta = {
    title: "Title",
    description: "Description",
    date: "2026-01-01",
    domains: ["Data Engineering"],
    type: "Professional",
    technologies: ["Python"],
    thumbnail: "/thumbnail.png",
    ...overrides,
  };
  // JSON values are valid YAML; undefined removes a field.
  const yaml = Object.entries(meta)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join("\n");
  fs.writeFileSync(path.join(dir, filename), `---\n${yaml}\n---\n\n## Overview\n`);
  fs.writeFileSync(path.join(dir, "thumbnail.png"), "");
};

const slugs = (includeDrafts = false) => loadWorks(dir, { includeDrafts, publicDir: dir }).map(({ meta }) => meta.slug);

describe("loadWorks", () => {
  it("derives the slug from the filename and applies defaults", () => {
    write("my-project.mdx");
    const [work] = loadWorks(dir, { includeDrafts: false, publicDir: dir });
    expect(work?.meta).toMatchObject({
      slug: "my-project",
      featured: false,
      draft: false,
    });
    expect(work?.body.trim()).toBe("## Overview");
  });

  it("sorts newest first", () => {
    write("old.mdx", { date: "2024-05-01" });
    write("new.mdx", { date: "2026-05-01" });
    write("middle.mdx", { date: "2025-05-01" });
    expect(slugs()).toEqual(["new", "middle", "old"]);
  });

  it("excludes drafts unless asked", () => {
    write("published.mdx");
    write("secret.mdx", { draft: true });
    expect(slugs()).toEqual(["published"]);
    expect(slugs(true)).toContain("secret");
  });

  it("ignores other files", () => {
    write("published.mdx");
    fs.writeFileSync(path.join(dir, "notes.txt"), "");
    expect(slugs()).toEqual(["published"]);
  });

  it.each([
    ["title", undefined],
    ["date", "01/02/2026"],
    ["domains", []],
    ["thumbnail", "thumbnail.png"],
    ["thumbnail", "/missing.png"],
    ["technologies", []],
    ["feautred", true],
  ])("names the file and field when %s is invalid", (field, value) => {
    write("broken.mdx", { [field]: value });
    expect(() => slugs()).toThrow(new RegExp(`broken\\.mdx[\\s\\S]*${field}`));
  });

  it("validates drafts too", () => {
    write("broken.mdx", { draft: true, title: undefined });
    expect(() => slugs()).toThrow(/broken\.mdx/);
  });

  it.each(["Upper-Case.mdx", "with space.mdx", "under_score.mdx"])("rejects %s", (filename) => {
    write(filename);
    expect(() => slugs()).toThrow(/kebab-case/);
  });
});

describe("getWorkTags", () => {
  it("returns each domain and technology once, sorted", () => {
    write("a.mdx", { domains: ["Data Engineering", "Analytics"], technologies: ["dbt", "BigQuery"] });
    write("b.mdx", { domains: ["Analytics"], technologies: ["BigQuery", "Airflow"] });
    const metas = loadWorks(dir, { includeDrafts: false, publicDir: dir }).map(({ meta }) => meta);
    expect(getWorkTags(metas)).toEqual({ domains: ["Analytics", "Data Engineering"], technologies: ["Airflow", "BigQuery", "dbt"] });
  });
});
