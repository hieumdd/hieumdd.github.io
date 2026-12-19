"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
];

export const NavLinks = () => {
  const pathname = usePathname();

  return links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={`${pathname}/`.startsWith(href) ? "page" : undefined}
      className="py-2 text-sm font-semibold text-muted hover:text-base-content aria-[current=page]:text-base-content"
    >
      {label}
    </Link>
  ));
};
