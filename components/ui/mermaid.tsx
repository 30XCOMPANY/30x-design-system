"use client"

/**
 * [INPUT]: mermaid (dynamic import, SSR-safe), react (useEffect, useId, useState)
 *          @/lib/utils (cn)
 * [OUTPUT]: Mermaid diagram renderer component
 * [POS]: components/ui visualization atom, renders mermaid chart syntax as SVG
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  Mermaid                                                           */
/* ------------------------------------------------------------------ */

interface MermaidProps {
  chart: string
  className?: string
}

function Mermaid({ chart, className }: MermaidProps) {
  const id = React.useId()
  const containerId = `mermaid-${id.replace(/:/g, "")}`
  const [svg, setSvg] = React.useState<string>("")
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!chart) return

    let cancelled = false

    async function render() {
      try {
        const mermaid = (await import("mermaid")).default

        mermaid.initialize({
          startOnLoad: false,
          theme: "default",
          securityLevel: "loose",
        })

        const { svg: rendered } = await mermaid.render(containerId, chart)

        if (!cancelled) {
          setSvg(rendered)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram")
          setSvg("")
        }
      }
    }

    render()

    return () => {
      cancelled = true
    }
  }, [chart, containerId])

  if (error) {
    return (
      <div
        data-slot="mermaid"
        className={cn(
          "rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive",
          className
        )}
      >
        <p className="font-medium">Diagram render error</p>
        <pre className="mt-2 whitespace-pre-wrap text-xs">{error}</pre>
      </div>
    )
  }

  return (
    <div
      data-slot="mermaid"
      className={cn("flex items-center justify-center overflow-auto", className)}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

export { Mermaid }
export type { MermaidProps }
