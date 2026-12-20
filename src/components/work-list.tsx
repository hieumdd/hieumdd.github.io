"use client";

import { cx } from "class-variance-authority";
import Link from "next/link";
import { useState } from "react";
import { type Category, categories } from "../lib/categories";
import type { WorkMeta } from "../lib/works";
import { DraftBadge } from "./draft-badge";

const filters = ["All", ...categories] as const;

const WorkRow = ({ work }: { work: WorkMeta }) => {
  return (
    <Link href={`/works/${work.slug}/`} className="group list-row">
      <div className="list-col-grow space-y-2">
        <h2 className="flex items-center gap-2 text-lg font-medium group-hover:text-primary">
          {work.title}
          {work.draft && <DraftBadge />}
        </h2>
        <p className="text-base leading-relaxed">{work.description}</p>
        <p className="text-muted">{work.technologies.join(" · ")}</p>
        <p className="text-muted">
          <time dateTime={work.date}>{work.date.slice(0, 4)}</time> · {work.category}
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
  const visible = works.filter((work) => filter === "All" || work.category === filter);

  return (
    <>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Filter by category</legend>
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className={cx("btn btn-sm", name === filter ? "btn-neutral" : "btn-ghost")}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">
        {visible.length > 0 ? (
          <ul className="list">
            {visible.map((work) => (
              <li key={work.slug}>
                <WorkRow work={work} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-muted">Nothing published under {filter} yet.</p>
        )}
      </div>
    </>
  );
};
