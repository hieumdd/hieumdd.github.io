"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { useEffect, useRef, useState, type ComponentProps } from "react";

export const CodeBlock = (props: ComponentProps<"pre">) => {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const code = ref.current?.textContent.replace(/^ $/gm, "") ?? "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      sendGTMEvent({ event: "select_content", content_type: "code", content_id: (props as { "data-language"?: string })["data-language"] ?? "plaintext" });
    } catch {}
  };

  return (
    <div className="flex items-start rounded-lg border border-base-300 bg-base-200">
      <pre ref={ref} {...props} />
      <button type="button" onClick={copy} className="btn m-2 shrink-0 border-base-300 btn-xs">
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
};
