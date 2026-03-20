"use client"

/**
 * [INPUT]: radix-ui RadioGroup primitive, lucide-react CircleIcon, @/lib/utils cn()
 * [OUTPUT]: RadioGroupStacked container, RadioGroupStackedItem stacked radio
 * [POS]: components/ui atom, vertical stacked radio with label + description
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"
import { CircleIcon } from "lucide-react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  RadioGroupStacked                                                  */
/* ------------------------------------------------------------------ */

function RadioGroupStacked({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group-stacked"
      className={cn("grid gap-0", className)}
      {...props}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  RadioGroupStackedItem                                              */
/* ------------------------------------------------------------------ */

interface RadioGroupStackedItemProps
  extends Omit<
    React.ComponentProps<typeof RadioGroupPrimitive.Item>,
    "id"
  > {
  id: string
  label: string
  description?: string
}

function RadioGroupStackedItem({
  className,
  id,
  label,
  description,
  value,
  ...props
}: RadioGroupStackedItemProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex cursor-pointer items-start gap-3 border border-input px-4 py-3 transition-[border-color,box-shadow] first:rounded-t-lg last:rounded-b-lg [&:not(:first-child)]:-mt-px",
        "has-[[data-state=checked]]:z-10 has-[[data-state=checked]]:border-ring has-[[data-state=checked]]:ring-[3px] has-[[data-state=checked]]:ring-ring/50",
        "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50",
        className
      )}
    >
      <RadioGroupPrimitive.Item
        data-slot="radio-group-stacked-item"
        id={id}
        value={value}
        className="mt-0.5 aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="relative flex items-center justify-center">
          <CircleIcon className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary" />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
      <div className="grid gap-0.5">
        <span className="text-sm font-medium leading-none">
          {label}
        </span>
        {description && (
          <span className="text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </div>
    </label>
  )
}

export { RadioGroupStacked, RadioGroupStackedItem }
