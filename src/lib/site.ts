const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a file in `public/` with the base path. `next/link` adds it on its own, so never use this for page links. */
export const asset = (path: string) => {
  return path.startsWith("/") ? `${basePath}${path}` : path;
};

export const site = {
  name: "Hieu",
  role: "Data & Software Engineer",
  description:
    "I build scalable data platforms, reliable pipelines, and software that solves real-world problems.",
  url: `https://hieumdd.github.io${basePath}`,
  helloAnimation: "/animations/hello.json",
  links: {
    github: "https://github.com/hieumdd",
    linkedin: "https://linkedin.com/in/hieumdd",
    email: "mailto:hieumdd@gmail.com",
  },
  gtm: {
    gtmId: "GTM-WVHZ39P",
    auth: "gkLJjnTuiGjzjTIUJQDSag",
    preview: process.env.NEXT_PUBLIC_GTM_PREVIEW,
  },
};
