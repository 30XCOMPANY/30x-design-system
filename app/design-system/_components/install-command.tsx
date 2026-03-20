/**
 * [INPUT]: react useState, lucide-react icons (Copy, Check)
 * [OUTPUT]: InstallCommand — styled CLI command box with copy button
 * [POS]: app/design-system/_components — single-purpose install-command display
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function InstallCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [command]);

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted px-4 py-3 font-mono text-sm">
      <span className="text-muted-foreground select-none">$</span>
      <code className="flex-1 truncate">{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 p-1 rounded-md hover:bg-background/80 transition-colors"
        aria-label="Copy install command"
      >
        {copied ? (
          <Check className="size-3.5 text-green-500" />
        ) : (
          <Copy className="size-3.5 text-muted-foreground" />
        )}
      </button>
    </div>
  );
}
