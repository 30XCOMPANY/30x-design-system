/**
 * [INPUT]: cn from @/lib/utils, SquarePlus from lucide-react
 * [OUTPUT]: EmptyStatePresentational -- empty state placeholder
 * [POS]: ui-patterns/empty-state, standalone presentational fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { SquarePlus } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  EmptyStatePresentational                                           */
/* ------------------------------------------------------------------ */

interface EmptyStatePresentationalProps {
  icon?: React.ElementType;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

function EmptyStatePresentational({
  icon: Icon = SquarePlus,
  title,
  description,
  children,
  className,
}: EmptyStatePresentationalProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-16 text-center",
        className,
      )}
    >
      <div className="rounded-lg border border-dashed p-3 text-muted-foreground">
        <Icon className="size-6" />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-medium">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
        )}
      </div>

      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export { EmptyStatePresentational };
