"use client";

import { cx } from "class-variance-authority";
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
      {links.map(({ href, label }) => {
        const isActive = `${pathname}/`.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cx(
                "rounded-none border-b-2 font-semibold hover:bg-transparent aria-[current=page]:bg-transparent! aria-[current=page]:text-base-content!",
                isActive ? "border-current" : "border-transparent hover:border-base-content/50",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
