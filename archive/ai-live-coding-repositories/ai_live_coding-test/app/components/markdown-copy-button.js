"use client";

import { useState } from "react";

export default function MarkdownCopyButton({ markdown }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch (error) {
      console.error("Markdown copy failed", error);
      setCopied(false);
    }
  }

  return (
    <button
      className="w-full bg-surface-container px-4 py-3 text-left text-sm font-semibold text-on-surface transition hover:bg-surface-container-high md:w-auto"
      onClick={handleCopy}
      type="button"
    >
      <span className="block font-headline text-[10px] uppercase tracking-[0.28em] text-primary">
        Markdown
      </span>
      <span className="mt-1 block">{copied ? "コピーしました" : "Markdownをコピー"}</span>
    </button>
  );
}
