/**
 * [INPUT]: ./types (FilterBarProps, FilterCondition, FilterGroup, FilterProperty),
 *          ./add-filter-popover (AddFilterPopover), ./filter-badge (FilterBadge),
 *          Input from @/components/ui/input, Button from @/components/ui/button,
 *          lucide icons (X, Search), cn from @/lib/utils
 * [OUTPUT]: FilterBar component, re-exports all types from ./types
 * [POS]: filter-bar orchestrator, composes AddFilterPopover + FilterBadge,
 *        the sole public entry point for the module
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { X, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AddFilterPopover } from "./add-filter-popover";
import { FilterBadge } from "./filter-badge";
import type {
  FilterBarProps,
  FilterCondition,
  FilterGroup,
  FilterProperty,
} from "./types";

/* ------------------------------------------------------------------ */
/*  Type guard                                                         */
/* ------------------------------------------------------------------ */

function isCondition(
  entry: FilterCondition | FilterGroup,
): entry is FilterCondition {
  return "propertyName" in entry;
}

/* ------------------------------------------------------------------ */
/*  FilterBar                                                          */
/* ------------------------------------------------------------------ */

function FilterBar({
  filterProperties,
  filters,
  onFilterChange,
  freeformText,
  onFreeformTextChange,
  isLoading = false,
  className,
  actions,
}: FilterBarProps) {
  /* -------------------------------------------------------------- */
  /*  Add / remove                                                    */
  /* -------------------------------------------------------------- */

  const addCondition = React.useCallback(
    (condition: FilterCondition) => {
      onFilterChange({
        ...filters,
        conditions: [...filters.conditions, condition],
      });
    },
    [filters, onFilterChange],
  );

  const removeCondition = React.useCallback(
    (index: number) => {
      onFilterChange({
        ...filters,
        conditions: filters.conditions.filter((_, i) => i !== index),
      });
    },
    [filters, onFilterChange],
  );

  /* -------------------------------------------------------------- */
  /*  Property lookup                                                 */
  /* -------------------------------------------------------------- */

  const propMap = React.useMemo(
    () => new Map(filterProperties.map((p) => [p.name, p])),
    [filterProperties],
  );

  /* -------------------------------------------------------------- */
  /*  Flat conditions (for badge rendering from recursive groups)     */
  /* -------------------------------------------------------------- */

  const topLevelConditions = React.useMemo(
    () => filters.conditions.filter(isCondition),
    [filters.conditions],
  );

  /* -------------------------------------------------------------- */
  /*  Render                                                          */
  /* -------------------------------------------------------------- */

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {/* Freeform search */}
      {onFreeformTextChange && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={freeformText ?? ""}
            onChange={(e) => onFreeformTextChange(e.target.value)}
            placeholder="Search..."
            className="h-8 w-48 pl-8 text-sm"
            disabled={isLoading}
          />
        </div>
      )}

      {/* Active filter badges */}
      {topLevelConditions.map((c, i) => (
        <FilterBadge
          key={`${c.propertyName}-${c.operator}-${i}`}
          condition={c}
          property={propMap.get(c.propertyName)}
          onRemove={() => removeCondition(i)}
        />
      ))}

      {/* Add filter button */}
      <AddFilterPopover properties={filterProperties} onAdd={addCondition} />

      {/* Custom actions slot */}
      {actions}

      {/* Clear all */}
      {filters.conditions.length > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 gap-1 text-xs text-muted-foreground"
          onClick={() => onFilterChange({ ...filters, conditions: [] })}
        >
          <X className="size-3" />
          Clear all
        </Button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Exports                                                            */
/* ------------------------------------------------------------------ */

export { FilterBar };

export type {
  FilterProperty,
  FilterGroup,
  FilterCondition,
  FilterBarProps,
  FilterBarAction,
  FilterOption,
  FilterOperator,
} from "./types";
