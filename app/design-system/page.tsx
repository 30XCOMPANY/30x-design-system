/**
 * [INPUT]: _data/components (components, tiers, getComponentsByTier)
 * [OUTPUT]: /design-system landing page — hero, category cards, quick stats
 * [POS]: app/design-system entry page, replaced old monolithic showcase with docs hub
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import Link from "next/link";
import { components, tiers, getComponentsByTier } from "./_data/components";

/* ------------------------------------------------------------------ */
/*  Tier descriptions                                                  */
/* ------------------------------------------------------------------ */

const tierDescriptions: Record<string, string> = {
  atom: "Primitive UI building blocks — buttons, inputs, dialogs, and more.",
  fragment: "Composite patterns — page layouts, filter bars, metric cards.",
  block: "Supabase-integrated features — auth, uploads, realtime.",
  hook: "Custom React hooks — infinite scroll, responsive breakpoints.",
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function DesignSystemPage() {
  const totalComponents = components.filter((c) => c.tier !== "hook").length;
  const totalHooks = getComponentsByTier("hook").length;

  return (
    <>
      {/* -- Hero -- */}
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight">30X Design System</h1>
        <p className="text-muted-foreground mt-2 max-w-xl">
          {totalComponents} components, {totalHooks} hooks. Dark/light theme.
          Install any component via the shadcn CLI.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border bg-muted px-4 py-2 font-mono text-sm">
          <span className="text-muted-foreground select-none">$</span>
          <code>npx shadcn add https://ds.30x.company/r/&lt;name&gt;.json</code>
        </div>
      </header>

      {/* -- Category cards -- */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {tiers.map((tier) => {
          const first = getComponentsByTier(tier.key)[0];
          return (
            <Link
              key={tier.key}
              href={first ? `/design-system/${first.name}` : "/design-system"}
              className="group rounded-lg border p-6 hover:border-foreground/20 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-2">
                <h2 className="text-lg font-semibold group-hover:text-foreground">
                  {tier.label}
                </h2>
                <span className="text-2xl font-bold text-muted-foreground">
                  {tier.count}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {tierDescriptions[tier.key]}
              </p>
            </Link>
          );
        })}
      </section>

      {/* -- Full component list -- */}
      <section>
        <h2 className="text-xl font-semibold mb-4 pb-2 border-b">All Components</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {components.map((c) => (
            <Link
              key={c.name}
              href={`/design-system/${c.name}`}
              className="text-sm px-3 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
