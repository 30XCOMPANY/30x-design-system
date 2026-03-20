"use client"

/**
 * [INPUT]: react hooks (useRef, useEffect, useCallback), @/lib/utils cn()
 * [OUTPUT]: ExpandingTextarea component
 * [POS]: components/ui atom, auto-growing textarea that adjusts height to content
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  ExpandingTextarea                                                  */
/* ------------------------------------------------------------------ */

function ExpandingTextarea({
  className,
  value,
  onChange,
  ...props
}: React.ComponentProps<"textarea">) {
  const ref = React.useRef<HTMLTextAreaElement>(null)

  const adjustHeight = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${el.scrollHeight}px`
  }, [])

  React.useEffect(() => {
    adjustHeight()
  }, [value, adjustHeight])

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(e)
      adjustHeight()
    },
    [onChange, adjustHeight]
  )

  return (
    <textarea
      ref={ref}
      data-slot="expanding-textarea"
      rows={1}
      value={value}
      onChange={handleChange}
      className={cn(
        "flex w-full resize-none overflow-hidden rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { ExpandingTextarea }
