import Image from "next/image";
import Link from "next/link";

import { asset } from "../lib/site";
import type { WorkMeta } from "../lib/works";
import { DraftBadge } from "./draft-badge";
import { WorkTags } from "./work-tags";

type WorkCardProps = { work: WorkMeta; heading?: "h2" | "h3" };

export const WorkCard = ({ work, heading: Heading = "h3" }: WorkCardProps) => {
  return (
    <Link href={`/works/${work.slug}/`} className="card h-full bg-base-100 card-border hover:border-primary">
      <figure className="relative aspect-video">
        <Image src={asset(work.thumbnail)} alt="" fill sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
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
