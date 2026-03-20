# filter-bar/
> L2 | Parent: /components/ui-patterns/CLAUDE.md

Advanced multi-condition filter bar with freeform search, badge display,
and a popover wizard for adding filters. Supports async options, type-aware
value inputs (string/number/boolean/date), custom components, recursive
filter groups, and an actions slot.

## Members

types.ts:               Type definitions -- FilterProperty, FilterCondition, FilterGroup, FilterBarProps, FilterBarAction, FilterOption, FilterOperator
filter-badge.tsx:       FilterBadge -- single active filter rendered as a removable Badge with type-aware value formatting (Date/boolean/number)
add-filter-popover.tsx: AddFilterPopover -- three-step popover wizard (property -> operator -> value), handles async options, custom components, type-aware inputs
index.tsx:              FilterBar orchestrator -- composes AddFilterPopover + FilterBadge, re-exports all types, sole public entry point

[PROTOCOL]: Update this header on change, then check CLAUDE.md
