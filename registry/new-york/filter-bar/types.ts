/**
 * [INPUT]: react (ReactNode type)
 * [OUTPUT]: FilterProperty, FilterCondition, FilterGroup, FilterBarProps,
 *           FilterBarAction, FilterOption, FilterOperator
 * [POS]: filter-bar type definitions, single source of truth for the module
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import type * as React from "react";

/* ------------------------------------------------------------------ */
/*  Shared primitives                                                  */
/* ------------------------------------------------------------------ */

export type FilterOption = { label: string; value: string };

export type FilterOperator = string | { value: string; label: string };

/* ------------------------------------------------------------------ */
/*  FilterProperty                                                     */
/* ------------------------------------------------------------------ */

export interface FilterProperty {
  label: string;
  name: string;
  type: "string" | "number" | "date" | "boolean";
  operators: FilterOperator[];
  options?: FilterOption[] | (() => Promise<FilterOption[]>);
  component?: (props: {
    value: string;
    onChange: (v: string) => void;
  }) => React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  FilterCondition / FilterGroup (recursive)                          */
/* ------------------------------------------------------------------ */

export interface FilterCondition {
  propertyName: string;
  operator: string;
  value: string | number | boolean | Date;
}

export interface FilterGroup {
  logicalOperator: "AND" | "OR";
  conditions: Array<FilterCondition | FilterGroup>;
}

/* ------------------------------------------------------------------ */
/*  FilterBar props                                                    */
/* ------------------------------------------------------------------ */

export type FilterBarAction = {
  label: string;
  onClick: () => void;
};

export interface FilterBarProps {
  filterProperties: FilterProperty[];
  filters: FilterGroup;
  onFilterChange: (filters: FilterGroup) => void;
  freeformText?: string;
  onFreeformTextChange?: (text: string) => void;
  isLoading?: boolean;
  className?: string;
  actions?: React.ReactNode;
}
