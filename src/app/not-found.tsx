import type { Metadata } from "next";
import Link from "next/link";
import { Main } from "../components/main";

export const metadata: Metadata = { title: "Page not found" };

const NotFound = () => {
  return (
    <Main>
      <div className="space-y-4 py-16 md:py-24">
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="leading-relaxed">This page doesn't exist or has moved.</p>
        <p className="flex gap-6">
          <Link href="/" className="text-primary underline">
            Home
          </Link>
          <Link href="/works/" className="text-primary underline">
            Works
          </Link>
        </p>
      </div>
    </Main>
  );
};

export default NotFound;
