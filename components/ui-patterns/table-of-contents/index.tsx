/**
 * [INPUT]: ScrollArea from @/components/ui/scroll-area, cn from @/lib/utils
 * [OUTPUT]: AnchorProvider, Toc, TOCScrollArea, TOCItems
 * [POS]: ui-patterns/table-of-contents, scroll-aware anchor TOC with
 *        Intersection Observer highlighting
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface TOCEntry {
  title: string;
  url: string;
  depth: number;
}

interface AnchorContextValue {
  toc: TOCEntry[];
  activeIds: Set<string>;
}

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

const AnchorContext = React.createContext<AnchorContextValue>({
  toc: [],
  activeIds: new Set(),
});

function useAnchorContext() {
  return React.useContext(AnchorContext);
}

/* ------------------------------------------------------------------ */
/*  AnchorProvider                                                     */
/* ------------------------------------------------------------------ */

interface AnchorProviderProps {
  toc: TOCEntry[];
  single?: boolean;
  children: React.ReactNode;
}

function AnchorProvider({ toc, single = false, children }: AnchorProviderProps) {
  const [activeIds, setActiveIds] = React.useState<Set<string>>(new Set());

  React.useEffect(() => {
    const ids = toc
      .map((entry) => entry.url.replace(/^#/, ""))
      .filter(Boolean);

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveIds((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            if (entry.isIntersecting) {
              next.add(entry.target.id);
            } else {
              next.delete(entry.target.id);
            }
          }

          if (single && next.size > 1) {
            /* Keep only the topmost visible heading */
            const ordered = ids.filter((id) => next.has(id));
            return new Set(ordered.length > 0 ? [ordered[0]] : []);
          }

          return next;
        });
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [toc, single]);

  const value = React.useMemo(() => ({ toc, activeIds }), [toc, activeIds]);

  return (
    <AnchorContext.Provider value={value}>{children}</AnchorContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  Toc                                                                */
/* ------------------------------------------------------------------ */

function Toc({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      aria-label="Table of contents"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      {children}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  TOCScrollArea                                                      */
/* ------------------------------------------------------------------ */

function TOCScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollArea>) {
  return (
    <ScrollArea className={cn("max-h-[calc(100vh-8rem)]", className)} {...props}>
      {children}
    </ScrollArea>
  );
}

/* ------------------------------------------------------------------ */
/*  TOCItems                                                           */
/* ------------------------------------------------------------------ */

function TOCItems({ className }: { className?: string }) {
  const { toc, activeIds } = useAnchorContext();

  return (
    <ul className={cn("flex flex-col gap-0.5 text-sm", className)}>
      {toc.map((entry) => {
        const id = entry.url.replace(/^#/, "");
        const isActive = activeIds.has(id);
        const indent = Math.max(0, entry.depth - 2);

        return (
          <li key={entry.url}>
            <a
              href={entry.url}
              className={cn(
                "block rounded-md px-3 py-1 transition-colors",
                "hover:text-foreground",
                isActive
                  ? "text-foreground font-medium"
                  : "text-muted-foreground",
              )}
              style={{ paddingLeft: `${0.75 + indent * 0.75}rem` }}
            >
              {entry.title}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export { AnchorProvider, Toc, TOCScrollArea, TOCItems };
