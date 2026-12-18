"use client";

import Link from "next/link";
import { useState } from "react";
import { type Category, categories } from "../lib/categories";
import type { WorkMeta } from "../lib/works";
import { DraftBadge } from "./draft-badge";

const filters = ["All", ...categories] as const;

const WorkRow = ({ work }: { work: WorkMeta }) => {
  return (
    <Link
      href={`/works/${work.slug}/`}
      className="group flex items-start justify-between gap-6 py-6"
    >
      <div className="min-w-0 space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-medium group-hover:text-primary">
          {work.title}
          {work.draft && <DraftBadge />}
        </h2>
        <p className="leading-relaxed">{work.description}</p>
        <p className="text-sm text-muted">{work.technologies.join(" · ")}</p>
        <p className="text-sm text-muted">
          {work.date.slice(0, 4)} · {work.category}
        </p>
      </div>
      <span aria-hidden="true" className="text-muted group-hover:text-primary">
        →
      </span>
    </Link>
  );
};

export const WorkList = ({ works }: { works: WorkMeta[] }) => {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const visible = works.filter(
    (work) => filter === "All" || work.category === filter,
  );

  return (
    <div className="space-y-6">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Filter by category</legend>
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className={`btn btn-sm ${name === filter ? "btn-neutral" : "btn-ghost"}`}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">
        {visible.length > 0 ? (
          <ul className="divide-y divide-base-300 border-y border-base-300">
            {visible.map((work) => (
              <li key={work.slug}>
                <WorkRow work={work} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-muted">
            Nothing published under {filter} yet.
          </p>
        )}
      </div>
    </div>
  );
};
