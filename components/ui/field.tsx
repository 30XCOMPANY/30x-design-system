/**
 * [INPUT]: react, @/lib/utils cn()
 * [OUTPUT]: FieldSet, FieldLegend, FieldGroup, Field, FieldContent,
 *           FieldLabel, FieldTitle, FieldDescription, FieldSeparator, FieldError
 * [POS]: components/ui atom, composable accessible form field primitives
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  FieldSet                                                           */
/* ------------------------------------------------------------------ */

function FieldSet({
  className,
  ...props
}: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("grid gap-6", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldLegend                                                        */
/* ------------------------------------------------------------------ */

function FieldLegend({
  className,
  ...props
}: React.ComponentProps<"legend">) {
  return (
    <legend
      data-slot="field-legend"
      className={cn(
        "text-base font-semibold leading-none tracking-tight",
        className
      )}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldGroup                                                         */
/* ------------------------------------------------------------------ */

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "@container/field-group grid gap-6",
        className
      )}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  Field                                                              */
/* ------------------------------------------------------------------ */

type FieldOrientation = "vertical" | "horizontal" | "responsive"

interface FieldProps extends React.ComponentProps<"div"> {
  orientation?: FieldOrientation
}

const orientationStyles: Record<FieldOrientation, string> = {
  vertical: "flex flex-col gap-2",
  horizontal: "flex flex-row items-start gap-4",
  responsive:
    "flex flex-col gap-2 @sm/field-group:flex-row @sm/field-group:items-start @sm/field-group:gap-4",
}

function Field({
  className,
  orientation = "vertical",
  ...props
}: FieldProps) {
  return (
    <div
      data-slot="field"
      data-orientation={orientation}
      className={cn(orientationStyles[orientation], className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldContent                                                       */
/* ------------------------------------------------------------------ */

function FieldContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("grid gap-1.5", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldLabel                                                         */
/* ------------------------------------------------------------------ */

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "flex items-center gap-2 text-sm font-medium leading-none select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldTitle                                                         */
/* ------------------------------------------------------------------ */

function FieldTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="field-title"
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldDescription                                                   */
/* ------------------------------------------------------------------ */

function FieldDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldSeparator                                                     */
/* ------------------------------------------------------------------ */

function FieldSeparator({
  className,
  ...props
}: React.ComponentProps<"hr">) {
  return (
    <hr
      data-slot="field-separator"
      className={cn("shrink-0 border-border", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  FieldError                                                         */
/* ------------------------------------------------------------------ */

interface FieldErrorProps extends React.ComponentProps<"div"> {
  errors?: Array<{ message?: string }>
}

function FieldError({
  className,
  errors,
  ...props
}: FieldErrorProps) {
  if (!errors?.length) return null

  const messages = errors
    .map((e) => e.message)
    .filter(Boolean)

  if (!messages.length) return null

  return (
    <div
      data-slot="field-error"
      role="alert"
      className={cn("grid gap-1", className)}
      {...props}
    >
      {messages.map((msg, i) => (
        <p key={i} className="text-sm text-destructive">
          {msg}
        </p>
      ))}
    </div>
  )
}

export {
  FieldSet,
  FieldLegend,
  FieldGroup,
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
  FieldDescription,
  FieldSeparator,
  FieldError,
}
