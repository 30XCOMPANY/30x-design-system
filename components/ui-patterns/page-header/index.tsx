/**
 * [INPUT]: cn from @/lib/utils
 * [OUTPUT]: PageHeader, PageHeaderBreadcrumb, PageHeaderMeta, PageHeaderIcon,
 *           PageHeaderSummary, PageHeaderTitle, PageHeaderDescription,
 *           PageHeaderAside, PageHeaderNavigationTabs
 * [POS]: ui-patterns/page-header, compound page header layout fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Size map (shared with PageContainer)                               */
/* ------------------------------------------------------------------ */

const sizeClass: Record<string, string> = {
  small: "max-w-3xl",
  default: "max-w-6xl",
  large: "max-w-[1600px]",
  full: "",
};

/* ------------------------------------------------------------------ */
/*  PageHeader                                                         */
/* ------------------------------------------------------------------ */

interface PageHeaderProps {
  size?: "small" | "default" | "large" | "full";
  className?: string;
  children?: React.ReactNode;
}

function PageHeader({
  size = "default",
  className,
  children,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "mx-auto w-full px-6 lg:px-8 flex flex-col gap-4 py-6",
        sizeClass[size],
        className,
      )}
    >
      {children}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderBreadcrumb                                               */
/* ------------------------------------------------------------------ */

function PageHeaderBreadcrumb({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("text-sm", className)} {...props}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderMeta                                                     */
/* ------------------------------------------------------------------ */

function PageHeaderMeta({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-row items-start gap-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderIcon                                                     */
/* ------------------------------------------------------------------ */

function PageHeaderIcon({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "shrink-0 flex items-center justify-center rounded-md border p-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderSummary                                                  */
/* ------------------------------------------------------------------ */

function PageHeaderSummary({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-1 flex-col gap-1 min-w-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderTitle                                                    */
/* ------------------------------------------------------------------ */

function PageHeaderTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn("text-2xl font-semibold tracking-tight", className)}
      {...props}
    >
      {children}
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderDescription                                              */
/* ------------------------------------------------------------------ */

function PageHeaderDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderAside                                                    */
/* ------------------------------------------------------------------ */

function PageHeaderAside({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("shrink-0 flex items-center gap-2", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageHeaderNavigationTabs                                           */
/* ------------------------------------------------------------------ */

function PageHeaderNavigationTabs({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("border-b", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export {
  PageHeader,
  PageHeaderBreadcrumb,
  PageHeaderMeta,
  PageHeaderIcon,
  PageHeaderSummary,
  PageHeaderTitle,
  PageHeaderDescription,
  PageHeaderAside,
  PageHeaderNavigationTabs,
};
