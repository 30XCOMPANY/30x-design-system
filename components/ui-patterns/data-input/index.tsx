/**
 * [INPUT]: Input from @/components/ui/input, Button from @/components/ui/button,
 *          lucide-react icons (Copy, Check, Eye, EyeOff), cn from @/lib/utils
 * [OUTPUT]: DataInput -- read-only input with copy and reveal capabilities
 * [POS]: ui-patterns/data-input, secure credential display with clipboard + mask toggle
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { Copy, Check, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface DataInputProps {
  value?: string;
  readOnly?: boolean;
  copy?: boolean;
  reveal?: boolean;
  onCopy?: () => void;
  containerClassName?: string;
  placeholder?: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const MASK_CHAR = "\u2022";
const COPY_FEEDBACK_MS = 2000;
const PASSWORD_MANAGER_ATTRS = {
  "data-1p-ignore": true,
  "data-lpignore": "true",
  "data-bwignore": true,
  "data-form-type": "other",
} as const;

/* ------------------------------------------------------------------ */
/*  DataInput                                                          */
/* ------------------------------------------------------------------ */

function DataInput({
  value = "",
  readOnly = true,
  copy = false,
  reveal = false,
  onCopy,
  containerClassName,
  placeholder,
  className,
}: DataInputProps) {
  const [revealed, setRevealed] = React.useState(!reveal);
  const [copied, setCopied] = React.useState(false);

  const displayValue = revealed ? value : MASK_CHAR.repeat(Math.min(value.length, 32));
  const hasActions = copy || reveal;

  const handleCopy = React.useCallback(async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }, [value, onCopy]);

  return (
    <div className={cn("relative flex items-center", containerClassName)}>
      <Input
        value={displayValue}
        readOnly={readOnly}
        placeholder={placeholder}
        className={cn(
          "font-mono text-sm",
          hasActions && "pr-20",
          className,
        )}
        {...PASSWORD_MANAGER_ATTRS}
      />

      {hasActions && (
        <div className="absolute right-1 flex items-center gap-0.5">
          {reveal && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setRevealed((r) => !r)}
              aria-label={revealed ? "Hide value" : "Reveal value"}
            >
              {revealed ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
            </Button>
          )}
          {copy && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={handleCopy}
              aria-label={copied ? "Copied" : "Copy to clipboard"}
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-500" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export { DataInput };
export type { DataInputProps };
