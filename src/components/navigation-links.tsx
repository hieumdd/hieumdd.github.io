"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/works/", label: "Works" },
  { href: "/about/", label: "About" },
];

export const NavigationLinks = () => {
  const pathname = usePathname();

  return (
    <ul className="menu menu-horizontal gap-1 p-0">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link href={href} aria-current={`${pathname}/`.startsWith(href) ? "page" : undefined} className="font-semibold">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};
