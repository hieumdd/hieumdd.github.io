"use client";

import { cx } from "class-variance-authority";
import Link from "next/link";
import { LuCalendar, LuGithub, LuLinkedin, LuMail } from "react-icons/lu";

import { site } from "../lib/site";
import { ComponentPropsWithoutRef } from "react";

type ContactLinksProps = ComponentPropsWithoutRef<"a">;

export const ContactLinks = ({ className }: ContactLinksProps) => {
  const links = [
    { label: "Book a Call", href: site.links.calendly, Icon: LuCalendar },
    { label: "Email", href: site.links.email, Icon: LuMail },
    { label: "LinkedIn", href: site.links.linkedin, Icon: LuLinkedin },
    { label: "GitHub", href: site.links.github, Icon: LuGithub },
  ];
  return (
    <div className="flex flex-wrap items-center gap-1">
      {links.map(({ label, href, Icon }) => (
        <Link key={label} href={href} aria-label={label} className={cx("btn btn-ghost max-md:btn-square", className)} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <span className="hidden md:inline">{label}</span>
        </Link>
      ))}
    </div>
  );
};
