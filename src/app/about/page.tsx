import type { Metadata } from "next";
import { ProfilePageJsonLd } from "next-seo";

import { ContactLinks } from "../../components/contact-links";
import { Main } from "../../components/main";
import { Section, SectionHeader } from "../../components/section";
import { pageMetadata, person } from "../../lib/seo";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, a ${site.role}.`,
  ...pageMetadata("/about/", { type: "profile" }),
};

const areas = [
  { title: "🛠️ Data Engineering", description: "Data platforms, distributed processing, orchestration, and scalable pipelines." },
  { title: "🐍 Software Engineering", description: "Python applications, APIs, integrations, and automation." },
  { title: "☁️ Cloud & Infrastructure", description: "Containerization, infrastructure as code, and cloud-native systems." },
  { title: "📊 Analytics Engineering", description: "Data modeling, transformation, and reliable business metrics." },
];

const principles = [
  { title: "✨ Simplicity first.", description: "I prefer straightforward, maintainable solutions over unnecessary complexity." },
  { title: "🧠 Understand the problem.", description: "Technology choices should follow business requirements, not the other way around." },
  { title: "🛡️ Build for reliability.", description: "Observability, testing, and recoverability are part of the system, not extras." },
  { title: "🤝 Ownership.", description: "I take responsibility for solutions from design through deployment and maintenance." },
  { title: "✍️ Asynchronous collaboration.", description: "I value clear documentation, written communication, and independent execution." },
];

const IntroSection = () => {
  return (
    <header className="space-y-4 text-lg leading-relaxed">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p>
        👋 I'm {site.name}, a {site.role}, with a background in building data platforms, automation systems, and cloud infrastructure.
      </p>
      <p>
        I started my career in business intelligence before moving into data engineering. That experience shaped how I approach engineering: not just building technically sound
        systems, but understanding the problems they're meant to solve.
      </p>
      <p>I enjoy working at the intersection of data, software engineering, and infrastructure. 🚀</p>
    </header>
  );
};

const WhatIDoSection = () => {
  return (
    <Section>
      <SectionHeader title="What I do 💻" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {areas.map(({ title, description }) => (
          <li key={title} className="card card-body bg-base-100">
            <h3 className="card-title text-base">{title}</h3>
            <p className="leading-relaxed text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

const HowIWorkSection = () => {
  return (
    <Section>
      <SectionHeader title="How I work 🧭" />
      <ul className="space-y-2 leading-relaxed">
        {principles.map(({ title, description }) => (
          <li key={title}>
            <strong>{title}</strong> {description}
          </li>
        ))}
      </ul>
    </Section>
  );
};

const BeyondWorkSection = () => {
  return (
    <Section>
      <SectionHeader title="Beyond work 🎮" />
      <p className="leading-relaxed">
        Outside of work, I like exploring new technologies and open-source software, and there's usually a personal project on the go where I can experiment with a different
        architecture. I'm also into gaming, which tends to turn into game data analytics. And I enjoy sharing what I've learned through mentoring and workshops. 🌱
      </p>
    </Section>
  );
};

const GetInTouchSection = () => {
  return (
    <Section>
      <SectionHeader title="Get in touch 📬" />
      <p className="leading-relaxed">
        I'm always interested in connecting with people working on interesting engineering problems, collaborating on projects, and exploring new opportunities. 😊
      </p>
      <ContactLinks />
    </Section>
  );
};

const AboutPage = () => {
  return (
    <Main>
      <ProfilePageJsonLd mainEntity={person} />
      <IntroSection />
      <WhatIDoSection />
      <HowIWorkSection />
      <BeyondWorkSection />
      <GetInTouchSection />
    </Main>
  );
};

export default AboutPage;
