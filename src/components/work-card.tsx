import Image from "next/image";
import Link from "next/link";

import type { WorkMeta } from "../lib/works";
import { DraftBadge } from "./draft-badge";
import { WorkTags } from "./work-tags";

type WorkCardProps = { work: WorkMeta; heading?: "h2" | "h3" };

export const WorkCard = ({ work, heading: Heading = "h3" }: WorkCardProps) => {
  return (
    <Link href={`/works/${work.slug}/`} className="card h-full bg-base-100 shadow-sm card-border hover:border-primary hover:shadow-md">
      <figure className="relative aspect-video border-b border-base-300 bg-base-200">
        <Image src={work.thumbnail} alt="" fill loading="eager" className="object-cover" />
      </figure>
      <div className="card-body">
        <WorkTags domains={work.domains} technologies={work.technologies} />
        <Heading className="card-title">
          {work.title}
          {work.draft && <DraftBadge />}
        </Heading>
        <p className="leading-relaxed">{work.description}</p>
        <p className="mt-auto pt-2 text-muted">
          <time dateTime={work.date}>{work.date.slice(0, 4)}</time>
        </p>
      </div>
    </Link>
  );
};
