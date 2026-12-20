import { cva } from "class-variance-authority";

const badge = cva("badge", {
  variants: {
    kind: { domain: "badge-neutral", technology: "badge-outline" },
    size: { sm: "badge-sm", md: "" },
  },
});

const sorted = (tags: string[]) => tags.toSorted((a, b) => a.localeCompare(b));

type WorkTagsProps = { domains: string[]; technologies: string[]; size?: "sm" | "md" };

export const WorkTags = ({ domains, technologies, size = "sm" }: WorkTagsProps) => {
  return (
    <div className="space-y-2">
      <ul aria-label="Domains" className="flex flex-wrap gap-1">
        {sorted(domains).map((domain) => (
          <li key={domain} className={badge({ kind: "domain", size })}>
            {domain}
          </li>
        ))}
      </ul>
      <ul aria-label="Technologies" className="flex flex-wrap gap-1">
        {sorted(technologies).map((technology) => (
          <li key={technology} className={badge({ kind: "technology", size })}>
            {technology}
          </li>
        ))}
      </ul>
    </div>
  );
};
