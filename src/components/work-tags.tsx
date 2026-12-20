import { cva } from "class-variance-authority";

const badge = cva("badge", {
  variants: {
    kind: { domain: "badge-neutral", technology: "badge-outline" },
    size: { sm: "badge-sm", md: "" },
  },
});

type WorkTagsProps = { domains: string[]; technologies: string[]; size?: "sm" | "md" };

/** Domains as filled badges, then technologies as outlined badges, one row each. */
export const WorkTags = ({ domains, technologies, size = "sm" }: WorkTagsProps) => {
  return (
    <div className="space-y-2">
      <ul aria-label="Domains" className="flex flex-wrap gap-1">
        {domains.map((domain) => (
          <li key={domain} className={badge({ kind: "domain", size })}>
            {domain}
          </li>
        ))}
      </ul>
      <ul aria-label="Technologies" className="flex flex-wrap gap-1">
        {technologies.map((technology) => (
          <li key={technology} className={badge({ kind: "technology", size })}>
            {technology}
          </li>
        ))}
      </ul>
    </div>
  );
};
