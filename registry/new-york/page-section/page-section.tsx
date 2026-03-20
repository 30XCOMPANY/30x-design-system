/**
 * [INPUT]: cn from @/lib/utils
 * [OUTPUT]: PageSection, PageSectionMeta, PageSectionSummary, PageSectionTitle,
 *           PageSectionDescription, PageSectionAside, PageSectionContent
 * [POS]: ui-patterns/page-section, compound page content section fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  PageSection                                                        */
/* ------------------------------------------------------------------ */

interface PageSectionProps {
  orientation?: "vertical" | "horizontal";
  className?: string;
  children?: React.ReactNode;
}

function PageSection({
  orientation = "vertical",
  className,
  children,
}: PageSectionProps) {
  return (
    <section
      className={cn(
        "flex gap-6",
        orientation === "vertical" && "flex-col",
        orientation === "horizontal" && "flex-col lg:flex-row",
        className,
      )}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PageSectionMeta                                                    */
/* ------------------------------------------------------------------ */

function PageSectionMeta({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-row items-start gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageSectionSummary                                                 */
/* ------------------------------------------------------------------ */

function PageSectionSummary({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 lg:w-1/3 shrink-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageSectionTitle                                                   */
/* ------------------------------------------------------------------ */

function PageSectionTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-lg font-semibold tracking-tight", className)}
      {...props}
    >
      {children}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/*  PageSectionDescription                                             */
/* ------------------------------------------------------------------ */

function PageSectionDescription({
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
/*  PageSectionAside                                                   */
/* ------------------------------------------------------------------ */

function PageSectionAside({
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
/*  PageSectionContent                                                 */
/* ------------------------------------------------------------------ */

function PageSectionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 min-w-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export {
  PageSection,
  PageSectionMeta,
  PageSectionSummary,
  PageSectionTitle,
  PageSectionDescription,
  PageSectionAside,
  PageSectionContent,
};
