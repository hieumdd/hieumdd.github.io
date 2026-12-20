import type { Metadata } from "next";
import Link from "next/link";

import { DraftBadge } from "../components/draft-badge";
import { HeroLottie } from "../components/hello-lottie";
import { Main } from "../components/main";
import { Section, SectionHeader, SectionLink } from "../components/section";
import { ContactLinks } from "../components/contact-links";
import { site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const HeroSection = () => {
  return (
    <header className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <hgroup className="space-y-1">
          <p className="text-lg">Hi, I'm {site.name}.</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">Data & Software Engineer</h1>
        </hgroup>
        <HeroLottie className="aspect-4/3 w-24 shrink-0 grayscale transition-[filter] duration-300 sm:w-40 md:w-80 md:hover:grayscale-0" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Link href="/works/" className="btn btn-primary">
          Explore my work <span aria-hidden="true">→</span>
        </Link>
        <ContactLinks />
      </div>
    </header>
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
          <li key={meta.slug} className="card bg-base-100 card-border hover:border-primary">
            <Link href={`/works/${meta.slug}/`} className="card-body">
              <h3 className="card-title text-lg">
                {meta.title}
                {meta.draft && <DraftBadge />}
              </h3>
              <p className="flex-none leading-relaxed">{meta.description}</p>
              <p className="mt-auto pt-2 text-muted">{meta.technologies.join(" · ")}</p>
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
