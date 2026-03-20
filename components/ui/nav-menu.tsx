/**
 * [INPUT]: react, @/lib/utils cn()
 * [OUTPUT]: NavMenu container, NavMenuItem tab item
 * [POS]: components/ui atom, horizontal underline tab navigation
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  NavMenu                                                            */
/* ------------------------------------------------------------------ */

function NavMenu({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="nav-menu"
      className={cn(
        "flex items-center gap-1 border-b border-border",
        className
      )}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  NavMenuItem                                                        */
/* ------------------------------------------------------------------ */

interface NavMenuItemProps extends React.ComponentProps<"a"> {
  active?: boolean
}

function NavMenuItem({
  className,
  active = false,
  children,
  ...props
}: NavMenuItemProps) {
  return (
    <a
      data-slot="nav-menu-item"
      data-active={active}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center gap-2 px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:rounded-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "after:absolute after:inset-x-0 after:bottom-[-1px] after:h-0.5 after:rounded-full after:transition-opacity",
        active
          ? "text-foreground after:bg-foreground after:opacity-100"
          : "after:opacity-0",
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
}

export { NavMenu, NavMenuItem }
