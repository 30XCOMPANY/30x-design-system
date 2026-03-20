"use client"

/**
 * [INPUT]: radix-ui RadioGroup primitive, @/lib/utils cn()
 * [OUTPUT]: RadioGroupCard container, RadioGroupCardItem card-style radio
 * [POS]: components/ui atom, card-style radio selection built on Radix
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  RadioGroupCard                                                     */
/* ------------------------------------------------------------------ */

function RadioGroupCard({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group-card"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  RadioGroupCardItem                                                 */
/* ------------------------------------------------------------------ */

interface RadioGroupCardItemProps
  extends Omit<
    React.ComponentProps<typeof RadioGroupPrimitive.Item>,
    "id"
  > {
  id: string
  label: string
}

function RadioGroupCardItem({
  className,
  id,
  label,
  value,
  children,
  ...props
}: RadioGroupCardItemProps) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-card-item"
      id={id}
      value={value}
      className={cn(
        "group relative cursor-pointer rounded-lg border border-input bg-transparent p-4 text-left shadow-xs outline-none transition-[color,box-shadow,border-color]",
        "hover:border-ring/50",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "data-[state=checked]:border-ring data-[state=checked]:ring-[3px] data-[state=checked]:ring-ring/50",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "dark:bg-input/30",
        className
      )}
      {...props}
    >
      <label
        htmlFor={id}
        className="cursor-pointer text-sm font-medium leading-none select-none group-disabled:cursor-not-allowed"
      >
        {label}
      </label>
      {children && (
        <div className="mt-2 text-sm text-muted-foreground">
          {children}
        </div>
      )}
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroupCard, RadioGroupCardItem }
