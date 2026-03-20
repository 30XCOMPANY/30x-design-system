/**
 * [INPUT]: cn from @/lib/utils
 * [OUTPUT]: StatusCode -- HTTP status code pill with method label
 * [POS]: ui-patterns/status-codes, standalone presentational fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Color mapping                                                      */
/* ------------------------------------------------------------------ */

function statusColor(code: number): string {
  if (code >= 500) return "text-destructive";
  if (code >= 400) return "text-yellow-600 dark:text-yellow-500";
  return "text-muted-foreground";
}

/* ------------------------------------------------------------------ */
/*  StatusCode                                                         */
/* ------------------------------------------------------------------ */

interface StatusCodeProps {
  statusCode?: number | string;
  method?: string;
  className?: string;
}

function StatusCode({ statusCode, method, className }: StatusCodeProps) {
  const numeric =
    typeof statusCode === "string" ? parseInt(statusCode, 10) : statusCode;
  const color = numeric && !Number.isNaN(numeric)
    ? statusColor(numeric)
    : "text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5",
        "bg-muted text-xs font-mono font-medium",
        className,
      )}
    >
      {method && (
        <span className="text-muted-foreground uppercase">{method}</span>
      )}
      {statusCode != null && <span className={color}>{statusCode}</span>}
    </span>
  );
}

export { StatusCode };
