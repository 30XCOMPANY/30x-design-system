/**
 * [INPUT]: Collapsible, CollapsibleTrigger, CollapsibleContent from @/components/ui/collapsible
 *          Input from @/components/ui/input, Skeleton from @/components/ui/skeleton
 *          DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem
 *            from @/components/ui/dropdown-menu
 *          cn from @/lib/utils, lucide-react icons
 * [OUTPUT]: InnerSideMenuCollapsible, InnerSideMenuCollapsibleTrigger,
 *           InnerSideMenuCollapsibleContent, InnerSideMenuItem,
 *           InnerSideMenuSeparator, InnerSideMenuItemLoading,
 *           InnerSideBarTitle, InnerSideBarFilters,
 *           InnerSideBarFilterSearchInput, InnerSideBarFilterSortDropdown,
 *           InnerSideBarFilterSortDropdownItem, InnerSideBarEmptyPanel
 * [POS]: ui-patterns/inner-side-menu, collapsible side menu with search/sort/empty
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, ArrowUpDown, Search } from "lucide-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Collapsible group                                                  */
/* ------------------------------------------------------------------ */

function InnerSideMenuCollapsible({
  className,
  ...props
}: React.ComponentProps<typeof Collapsible>) {
  return <Collapsible className={cn("flex flex-col", className)} {...props} />;
}

function InnerSideMenuCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      className={cn(
        "group flex w-full items-center gap-2 rounded-md px-3 py-2",
        "text-sm font-medium text-muted-foreground hover:text-foreground",
        "transition-colors",
        className,
      )}
      {...props}
    >
      <ChevronRight className="size-3.5 shrink-0 transition-transform group-data-[state=open]:rotate-90" />
      {children}
    </CollapsibleTrigger>
  );
}

function InnerSideMenuCollapsibleContent({
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      className={cn("flex flex-col gap-0.5 pl-4", className)}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Menu item                                                          */
/* ------------------------------------------------------------------ */

interface InnerSideMenuItemProps {
  href: string;
  active?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function InnerSideMenuItem({
  href,
  active,
  className,
  children,
}: InnerSideMenuItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        active && "bg-accent text-accent-foreground font-medium",
        !active && "text-muted-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  Separator                                                          */
/* ------------------------------------------------------------------ */

function InnerSideMenuSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("my-2 h-px bg-border", className)}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Loading skeleton                                                   */
/* ------------------------------------------------------------------ */

function InnerSideMenuItemLoading({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2 px-3 py-1.5", className)}>
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Title                                                              */
/* ------------------------------------------------------------------ */

function InnerSideBarTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Filters container                                                  */
/* ------------------------------------------------------------------ */

function InnerSideBarFilters({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 px-3 py-2", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Search input                                                       */
/* ------------------------------------------------------------------ */

type InnerSideBarFilterSearchInputProps = React.ComponentProps<typeof Input>;

function InnerSideBarFilterSearchInput({
  className,
  ...props
}: InnerSideBarFilterSearchInputProps) {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search..."
        className={cn("h-8 pl-8 text-xs", className)}
        {...props}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sort dropdown                                                      */
/* ------------------------------------------------------------------ */

function InnerSideBarFilterSortDropdown({
  className,
  children,
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon-xs"
          className={cn("shrink-0", className)}
        >
          <ArrowUpDown className="size-3.5" />
          <span className="sr-only">Sort</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">{children}</DropdownMenuContent>
    </DropdownMenu>
  );
}

function InnerSideBarFilterSortDropdownItem({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  return (
    <DropdownMenuItem className={cn("text-xs", className)} {...props} />
  );
}

/* ------------------------------------------------------------------ */
/*  Empty panel                                                        */
/* ------------------------------------------------------------------ */

interface InnerSideBarEmptyPanelProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  illustration?: React.ReactNode;
  className?: string;
}

function InnerSideBarEmptyPanel({
  title,
  description,
  actions,
  illustration,
  className,
}: InnerSideBarEmptyPanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-4 py-8 text-center",
        className,
      )}
    >
      {illustration && (
        <div className="text-muted-foreground">{illustration}</div>
      )}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{title}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export {
  InnerSideMenuCollapsible,
  InnerSideMenuCollapsibleTrigger,
  InnerSideMenuCollapsibleContent,
  InnerSideMenuItem,
  InnerSideMenuSeparator,
  InnerSideMenuItemLoading,
  InnerSideBarTitle,
  InnerSideBarFilters,
  InnerSideBarFilterSearchInput,
  InnerSideBarFilterSortDropdown,
  InnerSideBarFilterSortDropdownItem,
  InnerSideBarEmptyPanel,
};
