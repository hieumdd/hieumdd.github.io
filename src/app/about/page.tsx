import type { Metadata } from "next";
import { SocialLinks } from "../../components/social-links";
import { site } from "../../lib/site";
import { Main } from "../../components/main";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, a ${site.role}.`,
  alternates: { canonical: `${site.url}/about/` },
};

const skills = [
  {
    area: "Data engineering",
    description: "Data pipelines, from source integrations to analytics in BigQuery.",
    tools: ["Google Cloud Platform", "BigQuery"],
  },
  {
    area: "NetSuite development",
    description: "Account customizations and SuiteApps built around business requirements.",
    tools: ["SuiteScript", "SuiteTalk"],
  },
  {
    area: "Digital tracking and analytics",
    description: "Event tracking for web and apps that gives analysis granular data to work with.",
    tools: ["Google Tag Manager"],
  },
  {
    area: "Integration and automation",
    description: "Full-stack development for integrations and automated workflows.",
    tools: ["TypeScript", "Python", "Docker", "GitHub Actions"],
  },
];

// TODO: add Experience and Education sections once the content is supplied.
const AboutPage = () => {
  return (
    <Main>
      <div className="max-w-3xl space-y-12 py-12 md:py-16">
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight">About</h1>
          <p className="text-lg leading-relaxed">
            I’m {site.name}, a data and software engineer. {site.description}
          </p>
          <p className="flex gap-6 text-sm text-muted">
            <SocialLinks include={["github", "linkedin", "email"]} />
          </p>
        </header>
        <section aria-labelledby="skills-title" className="space-y-6">
          <h2 id="skills-title" className="text-xl font-semibold tracking-tight">
            Skills
          </h2>
          <dl className="divide-y divide-base-300 border-y border-base-300">
            {skills.map(({ area, description, tools }) => (
              <div key={area} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="font-medium">{area}</dt>
                <dd className="space-y-2">
                  <p className="leading-relaxed">{description}</p>
                  <p className="text-sm text-muted">{tools.join(" · ")}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </Main>
  );
};

export default AboutPage;
