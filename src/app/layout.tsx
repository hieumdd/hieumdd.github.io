import { GoogleTagManager } from "@next/third-parties/google";
import { cx } from "class-variance-authority";
import type { Metadata } from "next";
import { Quicksand, Roboto_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { PropsWithChildren } from "react";

import { NavigationLinks } from "../components/navigation-links";
import { ContactLinks } from "../components/contact-links";
import { asset, site } from "../lib/site";
import "./globals.css";

const quicksand = Quicksand({ subsets: ["latin", "vietnamese"], variable: "--font-quicksand" });
const robotoMono = Roboto_Mono({ subsets: ["latin", "vietnamese"], variable: "--font-roboto-mono" });

const title = `${site.name} - ${site.role}`;
const buildYear = new Date().getFullYear();

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: { url: asset("/icon.svg"), type: "image/svg+xml" }, apple: asset("/apple-touch-icon.png") },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [{ url: asset("/opengraph-image.png"), width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: { card: "summary_large_image" },
};

const Container = ({ as: Tag = "div", className = "", children }: PropsWithChildren<{ as?: "div" | "header" | "footer"; className?: string }>) => {
  return <Tag className={cx("mx-auto max-w-5xl px-6", className)}>{children}</Tag>;
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en" className={cx(quicksand.variable, robotoMono.variable)}>
      <body className="flex min-h-screen flex-col bg-base-200 font-normal text-base-content antialiased">
        <Container as="header" className="navbar justify-between border-b border-base-300">
          <Link href="/">
            <Image src={asset("/icon.svg")} width={40} height={40} alt={`${site.name}, home`} loading="eager" className="size-10" />
          </Link>
          <nav aria-label="Main">
            <NavigationLinks />
          </nav>
        </Container>
        {children}
        <Container as="footer" className="footer items-center justify-between gap-y-2 border-t border-base-300 py-8 text-muted sm:footer-horizontal">
          <p>
            © {buildYear} {site.name}
          </p>
          <ContactLinks className="btn-sm" />
        </Container>
        <GoogleTagManager {...site.gtm} />
      </body>
    </html>
  );
};

export default RootLayout;
