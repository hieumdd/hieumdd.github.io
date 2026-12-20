import Image from "next/image";
import Link from "next/link";
import { asset } from "../lib/site";
import type { WorkMeta } from "../lib/works";
import { DraftBadge } from "./draft-badge";

type WorkCardProps = { work: WorkMeta; heading?: "h2" | "h3" };

export const WorkCard = ({ work, heading: Heading = "h3" }: WorkCardProps) => {
  return (
    <Link href={`/works/${work.slug}/`} className="card h-full bg-base-100 card-border hover:border-primary">
      <figure className="relative aspect-video">
        <Image src={asset(work.thumbnail)} alt="" fill sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
      </figure>
      <div className="card-body">
        <ul aria-label="Domains" className="flex flex-wrap gap-1">
          {work.domains.map((domain) => (
            <li key={domain} className="badge badge-sm badge-neutral">
              {domain}
            </li>
          ))}
        </ul>
        <ul aria-label="Technologies" className="flex flex-wrap gap-1">
          {work.technologies.map((technology) => (
            <li key={technology} className="badge badge-outline badge-sm">
              {technology}
            </li>
          ))}
        </ul>
        <Heading className="card-title pt-1 text-lg">
          {work.title}
          {work.draft && <DraftBadge />}
        </Heading>
        <p className="flex-none leading-relaxed">{work.description}</p>
        <p className="mt-auto pt-2 text-muted">
          <time dateTime={work.date}>{work.date.slice(0, 4)}</time>
        </p>
      </div>
    </Link>
  );
};
