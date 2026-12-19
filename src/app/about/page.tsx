import type { Metadata } from "next";

import { CalendlyButton } from "../../components/calendly-button";
import { Main } from "../../components/main";
import { Section, SectionHeader } from "../../components/section";
import { SocialLinks } from "../../components/social-links";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, a ${site.role}.`,
  alternates: { canonical: `${site.url}/about/` },
};

const IntroSection = () => {
  return (
    <header className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="space-y-4 text-lg leading-relaxed">
        <p>I'm HM, a Data & Software Engineer, with a background in building data platforms, automation systems, and cloud infrastructure.</p>
        <p>
          I started my career in business intelligence before moving into data engineering. That experience shaped how I approach engineering: not just building technically sound
          systems, but understanding the problems they're meant to solve.
        </p>
        <p>I enjoy working at the intersection of data, software engineering, and infrastructure.</p>
      </div>
    </header>
  );
};

const WhatIDoSection = () => {
  const areas = [
    { title: "Data Engineering", description: "Data platforms, distributed processing, orchestration, and scalable pipelines." },
    { title: "Software Engineering", description: "Python applications, APIs, integrations, and automation." },
    { title: "Cloud & Infrastructure", description: "Containerization, infrastructure as code, and cloud-native systems." },
    { title: "Analytics Engineering", description: "Data modeling, transformation, and reliable business metrics." },
  ];

  return (
    <Section>
      <SectionHeader title="What I do" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {areas.map(({ title, description }) => (
          <li key={title} className="card border-base-100 bg-base-100 card-border">
            <div className="card-body gap-1 p-5">
              <h3 className="card-title text-base">{title}</h3>
              <p className="leading-relaxed text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

const HowIWorkSection = () => {
  const principles = [
    { title: "Simplicity first.", description: "I prefer straightforward, maintainable solutions over unnecessary complexity." },
    { title: "Understand the problem.", description: "Technology choices should follow business requirements, not the other way around." },
    { title: "Build for reliability.", description: "Observability, testing, and recoverability are part of the system, not extras." },
    { title: "Ownership.", description: "I take responsibility for solutions from design through deployment and maintenance." },
    { title: "Asynchronous collaboration.", description: "I value clear documentation, written communication, and independent execution." },
  ];

  return (
    <Section>
      <SectionHeader title="How I work" />
      <ul className="space-y-3 leading-relaxed">
        {principles.map(({ title, description }) => (
          <li key={title}>
            <span className="font-semibold">{title}</span> {description}
          </li>
        ))}
      </ul>
    </Section>
  );
};

const BeyondWorkSection = () => {
  return (
    <Section>
      <SectionHeader title="Beyond work" />
      <p className="leading-relaxed">
        Outside of work, I like exploring new technologies and open-source software, and there's usually a personal project on the go where I can experiment with a different
        architecture. I'm also into gaming, which tends to turn into game data analytics. And I enjoy sharing what I've learned through mentoring and workshops.
      </p>
    </Section>
  );
};

const GetInTouchSection = () => {
  return (
    <Section>
      <SectionHeader title="Get in touch" />
      <p className="leading-relaxed">
        I'm always interested in connecting with people working on interesting engineering problems, collaborating on projects, and exploring new opportunities.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
        <CalendlyButton />
        <SocialLinks include={["github", "linkedin", "email"]} />
      </div>
    </Section>
  );
};

const AboutPage = () => {
  return (
    <Main className="max-w-3xl space-y-12 py-12 md:py-16">
      <IntroSection />
      <WhatIDoSection />
      <HowIWorkSection />
      <BeyondWorkSection />
      <GetInTouchSection />
    </Main>
  );
};

export default AboutPage;
