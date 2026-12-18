import type { Metadata } from "next";
import Link from "next/link";
import { DraftBadge } from "../components/draft-badge";
import { HelloAnimation } from "../components/hello-animation";
import { SocialLinks } from "../components/social-links";
import { asset, site } from "../lib/site";
import { getFeaturedWorks } from "../lib/works";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

const HomePage = () => {
  const works = getFeaturedWorks();

  return (
    <>
      <section className="space-y-6 py-16 md:py-24">
        <div className="flex items-center gap-3 text-lg">
          <HelloAnimation src={asset(site.helloAnimation)} />
          <p>Hi, I’m {site.name}.</p>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Data &amp; Software
          <br />
          Engineer.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed">{site.description}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted sm:gap-x-6">
          {works.length > 0 ? (
            <a href="#selected-works" className="btn btn-primary">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <Link href="/works/" className="btn btn-primary">
              Explore my work <span aria-hidden="true">→</span>
            </Link>
          )}
          <SocialLinks include={["github", "linkedin"]} />
        </div>
      </section>
      <div className="space-y-12 pb-16">
        {works.length > 0 && (
          <section
            id="selected-works"
            aria-labelledby="selected-works-title"
            className="scroll-mt-8 space-y-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="selected-works-title"
                className="text-xl font-semibold tracking-tight"
              >
                Selected work
              </h2>
              <Link
                href="/works/"
                className="text-sm text-primary hover:underline"
              >
                View all <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {works.map(({ meta }) => (
                <li key={meta.slug}>
                  <Link
                    href={`/works/${meta.slug}/`}
                    className="flex h-full flex-col gap-2 rounded-lg border border-base-300 bg-base-200 p-5 hover:border-primary"
                  >
                    <h3 className="flex items-center gap-2 text-lg font-medium">
                      {meta.title}
                      {meta.draft && <DraftBadge />}
                    </h3>
                    <p className="leading-relaxed">{meta.description}</p>
                    <p className="mt-auto pt-2 text-sm text-muted">
                      {meta.technologies.join(" · ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section aria-labelledby="about-title" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="about-title"
              className="text-xl font-semibold tracking-tight"
            >
              About
            </h2>
            <Link
              href="/about/"
              className="text-sm text-primary hover:underline"
            >
              About me <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="max-w-3xl leading-relaxed">
            I work across data engineering and software development, from source
            integrations and pipelines to the analytics and applications built
            on top of them.
          </p>
        </section>
      </div>
    </>
  );
};

export default HomePage;
