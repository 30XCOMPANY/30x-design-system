/**
 * [INPUT]: react useState, lucide-react icons (Copy, Check)
 * [OUTPUT]: CodeBlock — syntax-highlighted code block with copy-to-clipboard
 * [POS]: app/design-system/_components — shared presentational component for source/install display
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CodeBlock({ code, language = "tsx", className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <div className={cn("relative group rounded-lg border bg-muted", className)}>
      {/* -- Copy button -- */}
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-3 right-3 p-1.5 rounded-md bg-background/80 border opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Copy code"
      >
        {copied ? (
          <Check className="size-3.5 text-green-500" />
        ) : (
          <Copy className="size-3.5 text-muted-foreground" />
        )}
      </button>

      {/* -- Code content -- */}
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code data-language={language} className="font-mono">
          {code}
        </code>
      </pre>
    </div>
  );
}
