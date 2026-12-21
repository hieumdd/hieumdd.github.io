import type { Metadata } from "next";
import Link from "next/link";

import { ContactLinks } from "../components/contact-links";
import { HelloLottie } from "../components/hello-lottie";
import { Main } from "../components/main";
import { Section, SectionHeader, SectionLink } from "../components/section";
import { WorkCard } from "../components/work-card";
import { pageMetadata } from "../lib/seo";
import { site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = pageMetadata("/");

const HeroSection = () => {
  return (
    <header className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <hgroup className="space-y-1">
          <p className="text-lg">👋 Hi, I'm {site.name}.</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">Data & Software Engineer</h1>
        </hgroup>
        <HelloLottie className="aspect-4/3 w-24 shrink-0 grayscale transition-[filter] duration-300 sm:w-40 md:w-80 md:hover:grayscale-0" />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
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
      <SectionHeader title="Featured work ⭐">
        <SectionLink href="/works/">View all</SectionLink>
      </SectionHeader>
      <ul className="grid gap-4 md:grid-cols-2">
        {works.map(({ meta }) => (
          <li key={meta.slug}>
            <WorkCard work={meta} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

const AboutSection = () => {
  return (
    <Section>
      <SectionHeader title="About 🙋">
        <SectionLink href="/about/">About me</SectionLink>
      </SectionHeader>
      <p className="max-w-3xl leading-relaxed">
        I work across data engineering and software development, from source integrations and pipelines to the analytics and applications built on top of them. 🔧
      </p>
    </Section>
  );
};

const HomePage = () => {
  return (
    <Main>
      <HeroSection />
      <FeaturedWorksSection />
      <AboutSection />
    </Main>
  );
};

export default HomePage;
