"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { cx } from "class-variance-authority";
import { useRef, useState } from "react";

import type { WorkMeta } from "../lib/works";
import { WorkCard } from "./work-card";

const pageSize = 10;

type FilterSelectProps = { label: string; allLabel: string; options: string[]; value: string; onChange: (value: string) => void };

const FilterSelect = ({ label, allLabel, options, value, onChange }: FilterSelectProps) => {
  return (
    <label className="select w-full sm:w-auto">
      <span className="label">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
};

type PaginationProps = { page: number; pageCount: number; onPage: (page: number) => void };

const Pagination = ({ page, pageCount, onPage }: PaginationProps) => {
  return (
    <nav aria-label="Pagination" className="join">
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onPage(number)}
          className={cx("btn join-item btn-sm", number === page ? "btn-primary" : "btn-outline")}
        >
          {number}
        </button>
      ))}
    </nav>
  );
};

type WorkListProps = { works: WorkMeta[]; domains: string[]; technologies: string[] };

export const WorkList = ({ works, domains, technologies }: WorkListProps) => {
  const [domain, setDomain] = useState("");
  const [technology, setTechnology] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const visible = works.filter((work) => (!domain || work.domains.includes(domain)) && (!technology || work.technologies.includes(technology)));
  const pageCount = Math.ceil(visible.length / pageSize);
  const pageWorks = visible.slice((page - 1) * pageSize, page * pageSize);

  const goToPage = (number: number) => {
    setPage(number);
    listRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <FilterSelect
          label="Domain"
          allLabel="All domains"
          options={domains}
          value={domain}
          onChange={(value) => {
            setDomain(value);
            setPage(1);
            if (value) {
              sendGTMEvent({ event: "select_content", content_type: "domain_filter", content_id: value });
            }
          }}
        />
        <FilterSelect
          label="Technology"
          allLabel="All technologies"
          options={technologies}
          value={technology}
          onChange={(value) => {
            setTechnology(value);
            setPage(1);
            if (value) {
              sendGTMEvent({ event: "select_content", content_type: "technology_filter", content_id: value });
            }
          }}
        />
      </div>
      <div ref={listRef} className="scroll-mt-8 space-y-4">
        <output className="block text-sm text-muted">
          {visible.length === 0 ? "No works match these filters." : `${visible.length} ${visible.length === 1 ? "work" : "works"}`}
        </output>
        {pageWorks.length > 0 && (
          <ul className="grid gap-4 md:grid-cols-2">
            {pageWorks.map((work) => (
              <li key={work.slug}>
                <WorkCard work={work} heading="h2" />
              </li>
            ))}
          </ul>
        )}
        {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onPage={goToPage} />}
      </div>
    </>
  );
};
