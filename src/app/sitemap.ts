import type { MetadataRoute } from "next";
import { site } from "../lib/site";
import { getWorks } from "../lib/works";

export const dynamic = "force-static";

const sitemap = (): MetadataRoute.Sitemap => {
  return [
    ...["/", "/works/", "/about/"].map((path) => ({
      url: `${site.url}${path}`,
    })),
    ...getWorks().map(({ meta }) => ({
      url: `${site.url}/works/${meta.slug}/`,
      lastModified: meta.date,
    })),
  ];
};

export default sitemap;
