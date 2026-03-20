/**
 * [INPUT]: Popover, PopoverTrigger, PopoverContent from @/components/ui/popover,
 *          Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem
 *          from @/components/ui/command, Badge from @/components/ui/badge,
 *          lucide icons (X, ChevronsUpDown, Check, Plus),
 *          cn from @/lib/utils
 * [OUTPUT]: MultiSelector, MultiSelectorTrigger, MultiSelectorContent,
 *           MultiSelectorList, MultiSelectorItem, MultiSelectorInput
 * [POS]: ui-patterns/multi-select, compound multi-select with badges, search, creatable.
 *        Supports controlled open state, inline-combobox trigger mode, variable-width content.
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { X, ChevronsUpDown, Check, Plus } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

interface MultiSelectorContextValue {
  values: string[];
  onValuesChange: (values: string[]) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  search: string;
  setSearch: (search: string) => void;
}

const MultiSelectorContext = React.createContext<MultiSelectorContextValue | null>(null);

function useMultiSelector() {
  const ctx = React.useContext(MultiSelectorContext);
  if (!ctx) throw new Error("MultiSelector compound components must be used within <MultiSelector>");
  return ctx;
}

/* ------------------------------------------------------------------ */
/*  MultiSelector (Root)                                               */
/* ------------------------------------------------------------------ */

interface MultiSelectorProps {
  values: string[];
  onValuesChange: (values: string[]) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

function MultiSelector({
  values,
  onValuesChange,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  children,
}: MultiSelectorProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (isControlled) controlledOnOpenChange?.(next);
      else setInternalOpen(next);
    },
    [isControlled, controlledOnOpenChange],
  );

  const ctx = React.useMemo<MultiSelectorContextValue>(
    () => ({ values, onValuesChange, open, setOpen, search, setSearch }),
    [values, onValuesChange, open, setOpen, search],
  );

  return (
    <MultiSelectorContext.Provider value={ctx}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </MultiSelectorContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  MultiSelectorTrigger                                               */
/* ------------------------------------------------------------------ */

interface MultiSelectorTriggerProps {
  label?: string;
  badgeLimit?: number | "wrap";
  showIcon?: boolean;
  deletableBadge?: boolean;
  mode?: "default" | "inline-combobox";
  className?: string;
}

function MultiSelectorTrigger({
  label = "Select...",
  badgeLimit = 3,
  showIcon = true,
  deletableBadge = true,
  mode = "default",
  className,
}: MultiSelectorTriggerProps) {
  const { values, onValuesChange, search, setSearch } = useMultiSelector();

  const removeBadge = React.useCallback(
    (val: string, e: React.MouseEvent) => {
      e.stopPropagation();
      onValuesChange(values.filter((v) => v !== val));
    },
    [values, onValuesChange],
  );

  const visibleValues =
    badgeLimit === "wrap" ? values : values.slice(0, badgeLimit);
  const overflowCount =
    badgeLimit === "wrap" ? 0 : Math.max(0, values.length - badgeLimit);

  return (
    <PopoverTrigger asChild>
      <div
        role="combobox"
        tabIndex={0}
        className={cn(
          "inline-flex w-full items-center justify-between rounded-md border border-input bg-background text-sm ring-offset-background",
          "hover:bg-accent hover:text-accent-foreground cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "h-auto min-h-9",
          values.length > 0 ? "px-2 py-1.5" : "px-3 py-2",
          className,
        )}
      >
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center gap-1",
            badgeLimit === "wrap" && "flex-wrap",
          )}
        >
          {values.length === 0 && mode === "default" && (
            <span className="text-muted-foreground">{label}</span>
          )}
          {visibleValues.map((val) => (
            <Badge key={val} variant="secondary" className="gap-0.5 pr-1">
              <span className="max-w-[120px] truncate text-xs">{val}</span>
              {deletableBadge && (
                <span
                  role="button"
                  tabIndex={0}
                  className="ml-0.5 inline-flex cursor-pointer rounded-full p-0.5 hover:bg-muted"
                  onClick={(e) => removeBadge(val, e)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") removeBadge(val, e as unknown as React.MouseEvent);
                  }}
                  aria-label={`Remove ${val}`}
                >
                  <X className="size-3" />
                </span>
              )}
            </Badge>
          ))}
          {overflowCount > 0 && (
            <Badge variant="outline" className="text-xs">
              +{overflowCount}
            </Badge>
          )}
          {mode === "inline-combobox" && (
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              placeholder={values.length === 0 ? label : "Type to search..."}
              className="min-w-[80px] flex-1 border-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          )}
        </div>
        {showIcon && <ChevronsUpDown className="size-4 shrink-0 opacity-50" />}
      </div>
    </PopoverTrigger>
  );
}

/* ------------------------------------------------------------------ */
/*  MultiSelectorContent                                               */
/* ------------------------------------------------------------------ */

interface MultiSelectorContentProps {
  children: React.ReactNode;
  sameWidthAsTrigger?: boolean;
  className?: string;
}

function MultiSelectorContent({
  children,
  sameWidthAsTrigger = true,
  className,
}: MultiSelectorContentProps) {
  return (
    <PopoverContent
      className={cn(
        "p-0",
        sameWidthAsTrigger && "w-[var(--radix-popover-trigger-width)]",
        className,
      )}
    >
      <Command>{children}</Command>
    </PopoverContent>
  );
}

/* ------------------------------------------------------------------ */
/*  MultiSelectorInput                                                 */
/* ------------------------------------------------------------------ */

interface MultiSelectorInputProps {
  placeholder?: string;
  className?: string;
}

function MultiSelectorInput({ placeholder = "Search...", className }: MultiSelectorInputProps) {
  const { search, setSearch } = useMultiSelector();

  return (
    <CommandInput
      value={search}
      onValueChange={setSearch}
      placeholder={placeholder}
      className={className}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  MultiSelectorList                                                  */
/* ------------------------------------------------------------------ */

interface MultiSelectorListProps {
  children: React.ReactNode;
  creatable?: boolean;
  emptyText?: string;
  className?: string;
}

function MultiSelectorList({
  children,
  creatable = false,
  emptyText = "No results found.",
  className,
}: MultiSelectorListProps) {
  const { values, onValuesChange, search, setSearch } = useMultiSelector();

  const handleCreate = React.useCallback(() => {
    const trimmed = search.trim();
    if (!trimmed || values.includes(trimmed)) return;
    onValuesChange([...values, trimmed]);
    setSearch("");
  }, [search, values, onValuesChange, setSearch]);

  return (
    <CommandList className={className}>
      <CommandEmpty>
        {creatable && search.trim() ? (
          <button
            type="button"
            className="flex w-full items-center gap-2 px-2 py-1.5 text-sm hover:bg-accent rounded-sm"
            onClick={handleCreate}
          >
            <Plus className="size-4" />
            Create &quot;{search.trim()}&quot;
          </button>
        ) : (
          emptyText
        )}
      </CommandEmpty>
      <CommandGroup>{children}</CommandGroup>
    </CommandList>
  );
}

/* ------------------------------------------------------------------ */
/*  MultiSelectorItem                                                  */
/* ------------------------------------------------------------------ */

interface MultiSelectorItemProps {
  value: string;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

function MultiSelectorItem({
  value,
  disabled = false,
  children,
  className,
}: MultiSelectorItemProps) {
  const { values, onValuesChange } = useMultiSelector();
  const selected = values.includes(value);

  const toggle = React.useCallback(() => {
    onValuesChange(
      selected ? values.filter((v) => v !== value) : [...values, value],
    );
  }, [selected, value, values, onValuesChange]);

  return (
    <CommandItem
      value={value}
      disabled={disabled}
      onSelect={toggle}
      className={cn("gap-2", className)}
    >
      <div
        className={cn(
          "flex size-4 items-center justify-center rounded-sm border",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-muted-foreground/30",
        )}
      >
        {selected && <Check className="size-3" />}
      </div>
      <span>{children ?? value}</span>
    </CommandItem>
  );
}

/* ------------------------------------------------------------------ */
/*  Exports                                                            */
/* ------------------------------------------------------------------ */

export {
  MultiSelector,
  MultiSelectorTrigger,
  MultiSelectorContent,
  MultiSelectorList,
  MultiSelectorItem,
  MultiSelectorInput,
};
