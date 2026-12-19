import type { Metadata } from "next";
import { WorkList } from "../../components/work-list";
import { site } from "../../lib/site";
import { getWorks } from "../../lib/works";
import { Main } from "../../components/main";

export const metadata: Metadata = {
  title: "Works",
  description: `Data and software engineering case studies by ${site.name}.`,
  alternates: { canonical: `${site.url}/works/` },
};

const WorksPage = () => {
  const works = getWorks().map(({ meta }) => meta);

  return (
    <Main>
      <div className="space-y-8 py-12 md:py-16">
        <h1 className="text-3xl font-semibold tracking-tight">Works</h1>
        {works.length > 0 ? (
          <WorkList works={works} />
        ) : (
          <p className="leading-relaxed">
            Case studies are being written. Until then, my public code is on{" "}
            <a href={site.links.github} className="text-primary underline">
              GitHub
            </a>
            .
          </p>
        )}
      </div>
    </Main>
  );
};

export default WorksPage;
