/**
 * [INPUT]: cn from @/lib/utils, AlertTriangle/Info from lucide-react
 * [OUTPUT]: Admonition -- callout/notice component with type variants
 * [POS]: ui-patterns/admonition, standalone presentational fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Variant styling                                                    */
/* ------------------------------------------------------------------ */

const borderStyles: Record<string, string> = {
  default: "border-border",
  warning: "border-yellow-500",
  destructive: "border-destructive",
};

const iconMap: Record<string, React.ElementType> = {
  default: Info,
  warning: AlertTriangle,
  destructive: AlertTriangle,
};

const iconStyles: Record<string, string> = {
  default: "text-foreground",
  warning: "text-yellow-600 dark:text-yellow-500",
  destructive: "text-destructive",
};

/* ------------------------------------------------------------------ */
/*  Admonition                                                         */
/* ------------------------------------------------------------------ */

interface AdmonitionProps {
  type?: "default" | "warning" | "destructive";
  layout?: "horizontal" | "responsive";
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

function Admonition({
  type = "default",
  layout = "responsive",
  title,
  description,
  actions,
  className,
}: AdmonitionProps) {
  const Icon = iconMap[type];

  return (
    <div
      className={cn(
        "rounded-lg border-l-4 bg-muted/40 p-4",
        borderStyles[type],
        layout === "responsive" && "@container",
        className,
      )}
    >
      <div
        className={cn(
          "flex gap-3",
          layout === "horizontal"
            ? "flex-row items-start"
            : "flex-col @sm:flex-row @sm:items-start",
        )}
      >
        {/* Icon */}
        <div className={cn("shrink-0 mt-0.5", iconStyles[type])}>
          <Icon className="size-4" />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-1">
          <p className="text-sm font-medium leading-tight">{title}</p>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>

        {/* Actions */}
        {actions && (
          <div className="shrink-0 flex items-center gap-2">{actions}</div>
        )}
      </div>
    </div>
  );
}

export { Admonition };
