import type { Metadata } from "next";
import Link from "next/link";

import { DraftBadge } from "../components/draft-badge";
import { HelloAnimation } from "../components/hello-animation";
import { Main } from "../components/main";
import { Section, SectionHeader, SectionLink } from "../components/section";
import { SocialLinks } from "../components/social-links";
import { site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const HeroSection = () => {
  return (
    <section className="space-y-4">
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

const FeaturedWorksSection = () => {
  const works = getFeaturedWorks();

  if (works.length === 0) {
    return null;
  }

  return (
    <Section>
      <SectionHeader title="Featured work">
        <SectionLink href="/works/">View all</SectionLink>
      </SectionHeader>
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
    </Section>
  );
};

const AboutSection = () => {
  return (
    <Section>
      <SectionHeader title="About">
        <SectionLink href="/about/">About me</SectionLink>
      </SectionHeader>
      <p className="max-w-3xl leading-relaxed">
        I work across data engineering and software development, from source integrations and pipelines to the analytics and applications built on top of them.
      </p>
    </Section>
  );
};

const HomePage = () => {
  return (
    <Main className="space-y-12 py-4">
      <HeroSection />
      <FeaturedWorksSection />
      <AboutSection />
    </Main>
  );
};

export default HomePage;
