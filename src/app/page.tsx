import type { Metadata } from "next";
import Link from "next/link";

import { DraftBadge } from "../components/draft-badge";
import { HelloAnimation } from "../components/hello-animation";
import { Main } from "../components/main";
import { Section, SectionHeader, SectionLink } from "../components/section";
import { ContactsCTA } from "../components/contacts-cta";
import { site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const HeroSection = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-lg">Hi, I'm {site.name}.</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">Data & Software Engineer</h1>
        </div>
        <HelloAnimation className="aspect-4/3 w-24 shrink-0 grayscale transition-[filter] duration-300 sm:w-40 md:w-80 md:hover:grayscale-0" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Link href="/works/" className="btn btn-primary">
          Explore my work <span aria-hidden="true">→</span>
        </Link>
        <ContactsCTA />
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
