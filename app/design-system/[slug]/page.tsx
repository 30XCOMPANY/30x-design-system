/**
 * [INPUT]: fs, path (build-time file reads), next/link,
 *          _data/components (components, getComponent, getInstallCmd),
 *          _components/code-block CodeBlock, _components/install-command InstallCommand
 * [OUTPUT]: /design-system/[slug] — per-component detail page with install cmd + source
 * [POS]: app/design-system/[slug] — dynamic route for individual component docs
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import fs from "fs";
import path from "path";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { components, getComponent, getInstallCmd } from "../_data/components";
import { CodeBlock } from "../_components/code-block";
import { InstallCommand } from "../_components/install-command";

/* ------------------------------------------------------------------ */
/*  Static params                                                      */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.name }));
}

/* ------------------------------------------------------------------ */
/*  Metadata                                                           */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comp = getComponent(slug);
  if (!comp) return { title: "Not Found" };
  return {
    title: `${comp.title} - 30X Design System`,
    description: comp.description,
  };
}

/* ------------------------------------------------------------------ */
/*  Source reader                                                       */
/* ------------------------------------------------------------------ */

function readSourceFiles(name: string): { filename: string; code: string }[] {
  const dir = path.join(process.cwd(), "registry", "new-york", name);
  try {
    const files = fs.readdirSync(dir).filter((f) => /\.(tsx?|ts|css)$/.test(f));
    return files.map((f) => ({
      filename: f,
      code: fs.readFileSync(path.join(dir, f), "utf-8"),
    }));
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------ */
/*  Sibling navigation                                                 */
/* ------------------------------------------------------------------ */

function getSiblings(slug: string) {
  const idx = components.findIndex((c) => c.name === slug);
  return {
    prev: idx > 0 ? components[idx - 1] : null,
    next: idx < components.length - 1 ? components[idx + 1] : null,
  };
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponent(slug);
  if (!comp) notFound();

  const installCmd = getInstallCmd(comp.name);
  const sources = readSourceFiles(comp.name);
  const { prev, next } = getSiblings(slug);

  return (
    <>
      {/* -- Header -- */}
      <header className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link href="/design-system" className="hover:text-foreground">
            Design System
          </Link>
          <span>/</span>
          <span className="capitalize">{comp.tier}s</span>
          <span>/</span>
          <span className="text-foreground">{comp.title}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{comp.title}</h1>
        <p className="text-muted-foreground mt-2">{comp.description}</p>
        <span className="inline-block mt-3 text-xs font-medium uppercase tracking-wider px-2 py-0.5 rounded-full border bg-muted">
          {comp.tier}
        </span>
      </header>

      {/* -- Install -- */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Installation</h2>
        <InstallCommand command={installCmd} />
      </section>

      {/* -- Source -- */}
      {sources.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-3">Source</h2>
          <div className="flex flex-col gap-4">
            {sources.map((s) => (
              <div key={s.filename}>
                <p className="text-xs font-mono text-muted-foreground mb-1.5">
                  {s.filename}
                </p>
                <CodeBlock code={s.code} language={s.filename.endsWith(".ts") ? "ts" : "tsx"} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* -- Dependencies -- */}
      {comp.dependencies && comp.dependencies.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-3">Dependencies</h2>
          <ul className="list-disc list-inside text-sm text-muted-foreground">
            {comp.dependencies.map((dep) => (
              <li key={dep}>{dep}</li>
            ))}
          </ul>
        </section>
      )}

      {/* -- Prev / Next navigation -- */}
      <nav className="flex items-center justify-between pt-8 border-t">
        {prev ? (
          <Link
            href={`/design-system/${prev.name}`}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/design-system/${next.name}`}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            {next.title} &rarr;
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}
