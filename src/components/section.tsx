import Link from "next/link";
import type { ComponentProps, PropsWithChildren } from "react";

export const Section = ({ children }: PropsWithChildren) => {
  return <section className="space-y-4">{children}</section>;
};

export const SectionHeader = ({ title, children }: PropsWithChildren<{ title: string }>) => {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </div>
  );
};

export const SectionLink = ({ children, ...props }: ComponentProps<typeof Link>) => {
  return (
    <Link className="text-sm text-primary hover:underline" {...props}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
};
