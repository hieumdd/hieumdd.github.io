import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleJsonLd, BreadcrumbJsonLd } from "next-seo";

import { DraftBadge } from "../../../components/draft-badge";
import { Main } from "../../../components/main";
import { WorkTags } from "../../../components/work-tags";
import { compileWork, type Heading } from "../../../lib/mdx";
import { absoluteUrl, defaultOgImage, pageMetadata, person } from "../../../lib/seo";
import { asset } from "../../../lib/site";
import { getWorks } from "../../../lib/works";

type Props = PageProps<"/works/[slug]">;

const dateFormat = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const dynamicParams = false;

export const generateStaticParams = () => {
  const params = getWorks().map(({ meta }) => ({ slug: meta.slug }));
  return params.length > 0 ? params : [{ slug: "_none" }];
};

const findWork = async (params: Props["params"]) => {
  const { slug } = await params;
  return getWorks().find(({ meta }) => meta.slug === slug);
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const work = await findWork(params);
  if (!work) {
    return {};
  }

  const { meta } = work;
  const image = meta.thumbnail.endsWith(".svg") ? defaultOgImage : { url: asset(meta.thumbnail), alt: meta.title };

  return {
    title: meta.title,
    description: meta.description,
    ...pageMetadata(`/works/${meta.slug}/`, { type: "article", publishedTime: meta.date, tags: [...meta.domains, ...meta.technologies], images: [image] }),
    ...(meta.draft && { robots: { index: false } }),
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

  if (!work) {
    notFound();
  }

  const { meta } = work;
  const { content, headings } = await compileWork(work);
  const url = absoluteUrl(`/works/${meta.slug}/`);

  return (
    <Main>
      <ArticleJsonLd headline={meta.title} description={meta.description} url={url} datePublished={meta.date} image={absoluteUrl(meta.thumbnail)} author={person} />
      <BreadcrumbJsonLd items={[{ name: "Home", item: absoluteUrl("/") }, { name: "Works", item: absoluteUrl("/works/") }, { name: meta.title }]} />
      <Link href="/works/" className="inline-block link text-sm text-muted link-hover">
        <span aria-hidden="true">← </span>All works
      </Link>
      <article className="space-y-8">
        <header className="space-y-4">
          <figure className="relative aspect-video overflow-hidden rounded-box border border-base-300 md:aspect-3/1">
            <Image src={asset(meta.thumbnail)} alt="" fill loading="eager" sizes="(min-width: 1024px) 976px, 100vw" className="object-cover" />
          </figure>
          <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
          <p className="max-w-3xl text-lg leading-relaxed">{meta.description}</p>
          <WorkTags domains={meta.domains} technologies={meta.technologies} size="md" />
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <time dateTime={meta.date}>{dateFormat.format(new Date(meta.date))}</time>
            <span aria-hidden="true">·</span>
            {meta.type}
            {meta.draft && <DraftBadge />}
          </p>
        </header>
        {headings.length > 0 && (
          <details className="collapse-arrow collapse border border-base-300 lg:hidden">
            <summary className="collapse-title text-sm font-medium">On this page</summary>
            <nav aria-label="On this page" className="collapse-content">
              <HeadingList headings={headings} />
            </nav>
          </details>
        )}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)]">
          <div className="prose min-w-0">{content}</div>
          {headings.length > 0 && (
            <nav aria-label="On this page" className="sticky top-8 hidden max-h-[calc(100vh-4rem)] space-y-2 self-start overflow-y-auto lg:block">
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
