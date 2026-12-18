"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";

/** Replaces `<pre>`. Highlighting happens at build time; this only adds the copy button. */
export const CodeBlock = (props: ComponentProps<"pre">) => {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    // The highlighter fills blank lines with one space to keep their height.
    const code = ref.current?.textContent.replace(/^ $/gm, "") ?? "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard access can be denied; the code is still selectable.
    }
  };

  return (
    <div className="flex items-start rounded-lg border border-base-300 bg-base-200">
      <pre ref={ref} {...props} />
      <button
        type="button"
        onClick={copy}
        className="btn m-2 shrink-0 border-base-300 bg-base-200 btn-xs"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
};
