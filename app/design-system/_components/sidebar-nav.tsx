/**
 * [INPUT]: next/navigation usePathname, next/link,
 *          _data/components (components, tiers),
 *          @/components/theme-switcher ThemeSwitcher
 * [OUTPUT]: SidebarNav — grouped navigation sidebar for design system docs
 * [POS]: app/design-system/_components — client sidebar consumed by layout.tsx
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { components, tiers } from "../_data/components";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Tier groups                                                        */
/* ------------------------------------------------------------------ */

const grouped = tiers.map((t) => ({
  ...t,
  items: components.filter((c) => c.tier === t.key),
}));

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col fixed top-0 left-0 w-56 h-screen overflow-y-auto border-r bg-background py-6 px-4 text-sm">
      {/* -- Header -- */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/design-system" className="font-semibold text-base hover:text-foreground">
          30X Design System
        </Link>
        <ThemeSwitcher />
      </div>

      {/* -- Nav groups -- */}
      <nav className="flex-1 flex flex-col gap-4">
        {grouped.map((group) => (
          <div key={group.key}>
            <h2 className="font-medium text-xs uppercase tracking-wider text-muted-foreground mb-2">
              {group.label}
              <span className="ml-1 text-muted-foreground/60">({group.count})</span>
            </h2>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const href = `/design-system/${item.name}`;
                const active = pathname === href;
                return (
                  <Link
                    key={item.name}
                    href={href}
                    className={cn(
                      "px-2 py-1 rounded-md transition-colors",
                      active
                        ? "bg-accent text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    )}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
