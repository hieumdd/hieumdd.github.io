import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Quicksand, Roboto_Mono } from "next/font/google";
import Link from "next/link";
import type { PropsWithChildren } from "react";

import { NavLinks } from "../components/nav-links";
import { SocialLinks } from "../components/social-links";
import { site } from "../lib/site";
import icon from "./icon.svg";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin", "vietnamese"],
  variable: "--font-quicksand",
});
const robotoMono = Roboto_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-roboto-mono",
});

const title = `${site.name} — ${site.role}`;
const buildYear = new Date().getFullYear();

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "en_US", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

const Container = ({ children }: PropsWithChildren) => {
  return <div className="mx-auto w-full max-w-5xl px-6">{children}</div>;
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en" className={`${quicksand.variable} ${robotoMono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="btn sr-only btn-primary focus:not-sr-only focus:absolute focus:top-3 focus:left-6"
        >
          Skip to content
        </a>
        <header className="border-b border-base-300">
          <Container>
            <div className="flex h-16 items-center justify-between">
              <Link href="/">
                {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
                <img
                  src={icon.src}
                  alt={`${site.name}, home`}
                  width={40}
                  height={40}
                  className="size-10"
                />
              </Link>
              <nav aria-label="Main" className="flex items-center gap-6">
                <NavLinks />
              </nav>
            </div>
          </Container>
        </header>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <Container>{children}</Container>
        </main>
        <footer className="border-t border-base-300">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-8 text-sm text-muted">
              <p>
                © {buildYear} {site.name}
              </p>
              <div className="flex gap-6">
                <SocialLinks include={["github", "linkedin", "email"]} />
              </div>
            </div>
          </Container>
        </footer>
        <GoogleTagManager {...site.gtm} />
      </body>
    </html>
  );
};

export default RootLayout;
