import type { Metadata } from "next";
import type { Person } from "next-seo";

import { asset, site } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

export const absoluteUrl = (path: string) => `${site.url}${path}`;

export const defaultOgImage = { url: asset("/opengraph-image.png"), width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

export const sharedOpenGraph: OpenGraph = { type: "website", locale: "en_US", siteName: site.name, images: [defaultOgImage] };

export const pageMetadata = (path: string, openGraph: Partial<OpenGraph> = {}): Metadata => {
  const url = absoluteUrl(path);
  return { alternates: { canonical: url }, openGraph: { ...sharedOpenGraph, url, ...openGraph } };
};

export const person: Person = {
  "@type": "Person",
  name: site.name,
  description: site.description,
  url: absoluteUrl("/about/"),
  sameAs: [site.links.github, site.links.linkedin],
};
