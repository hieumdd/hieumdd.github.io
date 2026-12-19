import type { Metadata } from "next";
import Link from "next/link";

import { DraftBadge } from "../components/draft-badge";
import { HelloAnimation } from "../components/hello-animation";
import { Main } from "../components/main";
import { SocialLinks } from "../components/social-links";
import { site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const Hero = () => {
  return (
    <section className="space-y-6">
      <div className="flex w-full flex-col-reverse items-center gap-3 text-lg md:flex-row md:justify-between">
        <div className="text-left">
          <p>Hi, I'm {site.name}.</p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Data & Software Engineer</h1>
        </div>
        <HelloAnimation className="size-48 shrink-0 md:size-80" />
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted sm:gap-x-6">
        <Link href="/works/" className="btn btn-primary">
          Explore my work <span aria-hidden="true">→</span>
        </Link>
        <SocialLinks include={["github", "linkedin"]} />
      </div>
    </section>
  );
};

const FeaturedWorks = () => {
  const works = getFeaturedWorks();

  if (works.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="featured-works-title" className="scroll-mt-8 space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="featured-works-title" className="text-xl font-semibold tracking-tight">
          Featured work
        </h2>
        <Link href="/works/" className="text-sm text-primary hover:underline">
          View all <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {works.map(({ meta }) => (
          <li key={meta.slug}>
            <Link href={`/works/${meta.slug}/`} className="flex h-full flex-col gap-2 rounded-lg border border-base-300 bg-base-200 p-5 hover:border-primary">
              <h3 className="flex items-center gap-2 text-lg font-medium">
                {meta.title}
                {meta.draft && <DraftBadge />}
              </h3>
              <p className="leading-relaxed">{meta.description}</p>
              <p className="mt-auto pt-2 text-sm text-muted">{meta.technologies.join(" · ")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

const About = () => {
  return (
    <section aria-labelledby="about-title" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="about-title" className="text-xl font-semibold tracking-tight">
          About
        </h2>
        <Link href="/about/" className="text-sm text-primary hover:underline">
          About me <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="max-w-3xl leading-relaxed">
        I work across data engineering and software development, from source integrations and pipelines to the analytics and applications built on top of them.
      </p>
    </section>
  );
};

const HomePage = () => {
  return (
    <Main className="space-y-12 py-4">
      <Hero />
      <FeaturedWorks />
      <About />
    </Main>
  );
};

export default HomePage;
