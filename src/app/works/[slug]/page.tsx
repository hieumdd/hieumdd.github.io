import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DraftBadge } from "../../../components/draft-badge";
import { compileWork, type Heading } from "../../../lib/mdx";
import { asset, site } from "../../../lib/site";
import { getWorks } from "../../../lib/works";
import { Main } from "../../../components/main";

type Props = PageProps<"/works/[slug]">;

const dateFormat = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const dynamicParams = false;

export const generateStaticParams = () => {
  const params = getWorks().map(({ meta }) => ({ slug: meta.slug }));
  // Static export rejects a dynamic route with no params, so an empty catalog
  // needs one. No real work can use this slug, and the page renders as not found.
  return params.length > 0 ? params : [{ slug: "_none" }];
};

const findWork = async (params: Props["params"]) => {
  const { slug } = await params;
  return getWorks().find(({ meta }) => meta.slug === slug);
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const work = await findWork(params);
  if (!work) return {};

  return {
    title: work.meta.title,
    description: work.meta.description,
    alternates: { canonical: `${site.url}/works/${work.meta.slug}/` },
  };
};

const HeadingList = ({ headings }: { headings: Heading[] }) => {
  return (
    <ol className="menu w-full menu-sm p-0">
      {headings.map(({ id, text, level }) => (
        <li key={id} className={level === 3 ? "ps-4" : undefined}>
          <a href={`#${id}`}>{text}</a>
        </li>
      ))}
    </ol>
  );
};

const WorkPage = async ({ params }: Props) => {
  const work = await findWork(params);
  if (!work) notFound();

  const { meta } = work;
  const { content, headings } = await compileWork(work);
  const details = [
    { label: "Role", value: meta.role },
    { label: "Technologies", value: meta.technologies.join(", ") },
  ].filter(({ value }) => value);

  return (
    <Main>
      <article className="space-y-8 py-12 md:py-16">
        <header className="max-w-3xl space-y-4">
          <Link href="/works/" className="link text-sm text-muted link-hover">
            <span aria-hidden="true">← </span>All works
          </Link>
          <figure className="relative aspect-video overflow-hidden rounded-box border border-base-300">
            <Image src={asset(meta.thumbnail)} alt="" fill loading="eager" sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </figure>
          <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
          <p className="text-lg leading-relaxed">{meta.description}</p>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <time dateTime={meta.date}>{dateFormat.format(new Date(meta.date))}</time>
            <span aria-hidden="true">·</span>
            {meta.domains.join(", ")}
            <span aria-hidden="true">·</span>
            {meta.type}
            {meta.draft && <DraftBadge />}
          </p>
          <dl className="grid gap-x-6 gap-y-2 border-y border-base-300 py-4 text-sm sm:grid-cols-[auto_1fr]">
            {details.map(({ label, value }) => (
              <Fragment key={label}>
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </dl>
        </header>
        {headings.length > 0 && (
          <details className="collapse-arrow collapse border border-base-300 lg:hidden">
            <summary className="collapse-title text-sm font-medium">On this page</summary>
            <nav aria-label="On this page" className="collapse-content">
              <HeadingList headings={headings} />
            </nav>
          </details>
        )}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)]">
          <div className="prose min-w-0">{content}</div>
          {headings.length > 0 && (
            <nav aria-label="On this page" className="sticky top-8 hidden max-h-[calc(100vh-4rem)] space-y-3 self-start overflow-y-auto lg:block">
              <p className="text-sm font-medium">On this page</p>
              <HeadingList headings={headings} />
            </nav>
          )}
        </div>
      </article>
    </Main>
  );
};

export default WorkPage;
