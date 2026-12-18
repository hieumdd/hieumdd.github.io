export const categories = [
  "Data Engineering",
  "Analytics",
  "Personal",
] as const;

export type Category = (typeof categories)[number];
