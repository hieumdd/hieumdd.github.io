import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import type { Root } from "hast";
import { toString } from "hast-util-to-string";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, PropsWithChildren } from "react";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import {
  type Options as PrettyCodeOptions,
  rehypePrettyCode,
} from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { CodeBlock } from "../components/code-block";
import { asset } from "./site";
import type { Work } from "./works";

export type Heading = { id: string; text: string; level: 2 | 3 };

const footnoteLabelId = "footnote-label";

const prettyCodeOptions: PrettyCodeOptions = {
  theme: "github-light-default",
  keepBackground: false,
  defaultLang: "plaintext",
};

const Anchor = ({ href = "", children, ...props }: ComponentProps<"a">) => {
  return href.startsWith("/") ? (
    <Link href={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  );
};

const Image = ({ src, alt = "", ...props }: ComponentProps<"img">) => {
  return (
    // oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer
    <img
      src={typeof src === "string" ? asset(src) : src}
      alt={alt}
      loading="lazy"
      {...props}
    />
  );
};

const Table = (props: ComponentProps<"table">) => {
  return (
    <section aria-label="Table" tabIndex={0} className="my-6 overflow-x-auto">
      <table className="my-0" {...props} />
    </section>
  );
};

type FigureProps = {
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

const Figure = ({ src, alt, caption, width, height }: FigureProps) => {
  return (
    <figure>
      {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
      <img
        src={asset(src)}
        alt={alt ?? caption ?? ""}
        width={width}
        height={height}
        loading="lazy"
        className="mx-auto h-auto max-w-full rounded-lg border border-base-300"
      />
      {caption && <figcaption className="text-center">{caption}</figcaption>}
    </figure>
  );
};

const Metrics = ({ items }: { items: { value: string; label: string }[] }) => {
  return (
    <dl className="not-prose my-8 grid gap-4 sm:grid-cols-3">
      {items.map(({ value, label }) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end rounded-lg border border-base-300 p-5"
        >
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-2xl font-semibold tracking-tight">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

const calloutStyles = {
  info: { label: "Note", border: "border-l-info" },
  tip: { label: "Tip", border: "border-l-success" },
  warning: { label: "Warning", border: "border-l-warning" },
};

type CalloutProps = PropsWithChildren<{
  type?: keyof typeof calloutStyles;
  title?: string;
}>;

const Callout = ({ type = "info", title, children }: CalloutProps) => {
  const style = calloutStyles[type];

  return (
    <aside
      className={`my-6 rounded-lg border border-l-4 border-base-300 bg-base-200 px-5 py-4 ${style.border}`}
    >
      <div className="text-sm font-medium">{title ?? style.label}</div>
      <div className="mt-1 *:first:mt-0 *:last:mb-0">{children}</div>
    </aside>
  );
};

const mdxComponents: MDXComponents = {
  a: Anchor,
  img: Image,
  pre: CodeBlock,
  table: Table,
  Callout,
  Figure,
  Metrics,
};

export const compileWork = async ({ body, file }: Work) => {
  const headings: Heading[] = [];

  const collectHeadings = () => (tree: Root) => {
    visit(tree, "element", (node) => {
      const id = node.properties.id;
      if (typeof id !== "string" || id === footnoteLabelId) return;
      if (node.tagName === "h2")
        headings.push({ id, text: toString(node), level: 2 });
      if (node.tagName === "h3")
        headings.push({ id, text: toString(node), level: 3 });
    });
  };

  const { default: Content } = await evaluate(
    { value: body, path: file },
    {
      ...runtime,
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        collectHeadings,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
            content: { type: "text", value: "#" },
            properties: {
              className: "heading-anchor",
              ariaHidden: "true",
              tabIndex: -1,
            },
            test: (node: { properties: { id?: unknown } }) =>
              node.properties.id !== footnoteLabelId,
          },
        ],
        [rehypePrettyCode, prettyCodeOptions],
      ],
    },
  );

  return { content: <Content components={mdxComponents} />, headings };
};
