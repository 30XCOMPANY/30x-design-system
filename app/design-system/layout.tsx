/**
 * [INPUT]: app/design-system/_components/sidebar-nav SidebarNav
 * [OUTPUT]: Shared layout for /design-system/* pages (sidebar + scrollable main)
 * [POS]: app/design-system layout — wraps landing page and all [slug] component pages
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import { SidebarNav } from "./_components/sidebar-nav";

/* ------------------------------------------------------------------ */
/*  Layout                                                             */
/* ------------------------------------------------------------------ */

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <SidebarNav />
      <main className="flex-1 lg:ml-56 py-10 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
