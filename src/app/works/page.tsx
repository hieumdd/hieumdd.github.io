import type { Metadata } from "next";

import { Main } from "../../components/main";
import { WorkList } from "../../components/work-list";
import { pageMetadata } from "../../lib/seo";
import { site } from "../../lib/site";
import { getWorks, getWorkTags } from "../../lib/works";

export const metadata: Metadata = {
  title: "Works",
  description: `Data and software engineering case studies by ${site.name}.`,
  ...pageMetadata("/works/"),
};

const WorksPage = () => {
  const works = getWorks().map(({ meta }) => meta);
  const { domains, technologies } = getWorkTags(works);

  return (
    <Main>
      <h1 className="text-3xl font-semibold tracking-tight">Works</h1>
      <WorkList works={works} domains={domains} technologies={technologies} />
    </Main>
  );
};

export default WorksPage;
