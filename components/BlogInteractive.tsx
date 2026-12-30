"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function CodeBlock({
  code,
  language,
  title,
}: {
  code: string;
  language: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission denials
    }
  };

  return (
    <div className="my-8 rounded-xl overflow-hidden border border-white/15 bg-[#0d0d0d] font-mono text-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" aria-hidden="true" />
          {title && <span className="ml-2 text-xs text-zinc-400">{title}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code copied" : "Copy code snippet"}
          className="text-zinc-400 hover:text-white transition-colors p-1.5 cursor-pointer"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      <div className="p-5 overflow-x-auto text-zinc-200 leading-relaxed">
        <pre>
          <code className={`language-${language}`}>{code}</code>
        </pre>
      </div>
    </div>
  );
}

export function ShareArticleButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-primary text-xs font-semibold text-white transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" aria-hidden="true" />
          <span>Share Article</span>
        </>
      )}
    </button>
  );
}
