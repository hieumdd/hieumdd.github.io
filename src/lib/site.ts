const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => {
  return path.startsWith("/") ? `${basePath}${path}` : path;
};

export const site = {
  name: "HM",
  role: "Data & Software Engineer",
  description: "I build scalable data platforms, reliable pipelines, and software that solves real-world problems.",
  url: `https://hieumdd.github.io${basePath}`,
  links: {
    calendly: "https://calendly.com/hieumdd/30min",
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
