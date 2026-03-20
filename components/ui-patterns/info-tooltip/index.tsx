/**
 * [INPUT]: Tooltip, TooltipTrigger, TooltipContent from @/components/ui/tooltip
 *          Info icon from lucide-react, cn from @/lib/utils
 * [OUTPUT]: InfoTooltip -- info icon with hover tooltip
 * [POS]: ui-patterns/info-tooltip, standalone presentational fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  InfoTooltip                                                       */
/* ------------------------------------------------------------------ */

interface InfoTooltipProps {
  side?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
  className?: string;
}

function InfoTooltip({ side = "top", children, className }: InfoTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center text-muted-foreground",
            "hover:text-foreground transition-colors",
            className,
          )}
        >
          <Info className="size-4" />
          <span className="sr-only">More info</span>
        </button>
      </TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  );
}

export { InfoTooltip };
