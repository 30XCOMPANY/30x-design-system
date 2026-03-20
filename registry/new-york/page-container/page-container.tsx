/**
 * [INPUT]: cn from @/lib/utils
 * [OUTPUT]: PageContainer -- page width container with size variants
 * [POS]: ui-patterns/page-container, layout wrapper fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Size map                                                           */
/* ------------------------------------------------------------------ */

const sizeClass: Record<string, string> = {
  small: "max-w-3xl",
  default: "max-w-6xl",
  large: "max-w-[1600px]",
  full: "",
};

/* ------------------------------------------------------------------ */
/*  PageContainer                                                      */
/* ------------------------------------------------------------------ */

interface PageContainerProps {
  size?: "small" | "default" | "large" | "full";
  className?: string;
  children?: React.ReactNode;
}

function PageContainer({
  size = "default",
  className,
  children,
}: PageContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-6 lg:px-8", sizeClass[size], className)}
    >
      {children}
    </div>
  );
}

export { PageContainer };
