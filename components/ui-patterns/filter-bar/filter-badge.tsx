/**
 * [INPUT]: Badge from @/components/ui/badge, X icon from lucide-react,
 *          FilterCondition + FilterProperty from ./types
 * [OUTPUT]: FilterBadge component
 * [POS]: filter-bar leaf renderer, displays a single active filter as
 *        a removable badge with type-aware value formatting
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { FilterCondition, FilterProperty } from "./types";

/* ------------------------------------------------------------------ */
/*  Value formatting                                                   */
/* ------------------------------------------------------------------ */

function formatValue(value: FilterCondition["value"]): string {
  if (value instanceof Date) return value.toLocaleDateString();
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return value.toString();
  return value;
}

/* ------------------------------------------------------------------ */
/*  FilterBadge                                                        */
/* ------------------------------------------------------------------ */

export function FilterBadge({
  condition,
  property,
  onRemove,
}: {
  condition: FilterCondition;
  property?: FilterProperty;
  onRemove: () => void;
}) {
  const label = property?.label ?? condition.propertyName;

  return (
    <Badge variant="secondary" className="gap-1 pr-1">
      <span className="text-xs">
        {label} {condition.operator} {formatValue(condition.value)}
      </span>
      <button
        type="button"
        className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
      >
        <X className="size-3" />
      </button>
    </Badge>
  );
}
