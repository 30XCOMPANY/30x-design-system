/**
 * [INPUT]: Popover/PopoverTrigger/PopoverContent from @/components/ui/popover,
 *          Select/SelectTrigger/SelectValue/SelectContent/SelectItem
 *          from @/components/ui/select, Input from @/components/ui/input,
 *          Button from @/components/ui/button, Checkbox from @/components/ui/checkbox,
 *          DatePicker from @/components/ui/date-picker, Plus/Loader2 from lucide-react,
 *          FilterProperty/FilterCondition/FilterOption/FilterOperator from ./types
 * [OUTPUT]: AddFilterPopover component
 * [POS]: filter-bar popover wizard, walks through property -> operator -> value steps,
 *        supports async options, type-aware inputs, and custom component rendering
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { Plus, Loader2 } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DatePicker } from "@/components/ui/date-picker";
import type {
  FilterProperty,
  FilterCondition,
  FilterOption,
  FilterOperator,
} from "./types";

/* ------------------------------------------------------------------ */
/*  Operator helpers                                                   */
/* ------------------------------------------------------------------ */

function getOperatorLabel(op: FilterOperator): string {
  return typeof op === "string" ? op : op.label;
}

function getOperatorValue(op: FilterOperator): string {
  return typeof op === "string" ? op : op.value;
}

/* ------------------------------------------------------------------ */
/*  Step type                                                          */
/* ------------------------------------------------------------------ */

type AddStep = "property" | "operator" | "value";

/* ------------------------------------------------------------------ */
/*  AddFilterPopover                                                   */
/* ------------------------------------------------------------------ */

export function AddFilterPopover({
  properties,
  onAdd,
}: {
  properties: FilterProperty[];
  onAdd: (condition: FilterCondition) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState<AddStep>("property");
  const [selectedProp, setSelectedProp] =
    React.useState<FilterProperty | null>(null);
  const [selectedOp, setSelectedOp] = React.useState("");
  const [value, setValue] = React.useState<string>("");
  const [dateValue, setDateValue] = React.useState<Date | undefined>(undefined);
  const [boolValue, setBoolValue] = React.useState(false);

  /* Async options state */
  const [asyncOptions, setAsyncOptions] = React.useState<FilterOption[]>([]);
  const [asyncLoading, setAsyncLoading] = React.useState(false);

  /* ---------------------------------------------------------------- */
  /*  Reset                                                            */
  /* ---------------------------------------------------------------- */

  const reset = React.useCallback(() => {
    setStep("property");
    setSelectedProp(null);
    setSelectedOp("");
    setValue("");
    setDateValue(undefined);
    setBoolValue(false);
    setAsyncOptions([]);
    setAsyncLoading(false);
  }, []);

  /* ---------------------------------------------------------------- */
  /*  Open/close                                                       */
  /* ---------------------------------------------------------------- */

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      setOpen(next);
      if (!next) reset();
    },
    [reset],
  );

  /* ---------------------------------------------------------------- */
  /*  Property step                                                    */
  /* ---------------------------------------------------------------- */

  const handlePropertySelect = React.useCallback(
    (name: string) => {
      const prop = properties.find((p) => p.name === name);
      if (!prop) return;
      setSelectedProp(prop);
      setStep("operator");
    },
    [properties],
  );

  /* ---------------------------------------------------------------- */
  /*  Operator step                                                    */
  /* ---------------------------------------------------------------- */

  const handleOperatorSelect = React.useCallback((op: string) => {
    setSelectedOp(op);
    setStep("value");
  }, []);

  /* ---------------------------------------------------------------- */
  /*  Async options loader                                             */
  /* ---------------------------------------------------------------- */

  React.useEffect(() => {
    if (step !== "value" || !selectedProp) return;
    if (typeof selectedProp.options !== "function") return;

    let cancelled = false;
    setAsyncLoading(true);

    selectedProp.options().then((opts) => {
      if (cancelled) return;
      setAsyncOptions(opts);
      setAsyncLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [step, selectedProp]);

  /* ---------------------------------------------------------------- */
  /*  Submit                                                           */
  /* ---------------------------------------------------------------- */

  const resolvedValue = React.useMemo((): FilterCondition["value"] => {
    if (!selectedProp) return "";
    switch (selectedProp.type) {
      case "date":
        return dateValue ?? new Date();
      case "boolean":
        return boolValue;
      case "number":
        return value === "" ? 0 : Number(value);
      default:
        return value.trim();
    }
  }, [selectedProp, value, dateValue, boolValue]);

  const canSubmit = React.useMemo(() => {
    if (!selectedProp || !selectedOp) return false;
    switch (selectedProp.type) {
      case "date":
        return dateValue !== undefined;
      case "boolean":
        return true;
      case "number":
        return value !== "" && !Number.isNaN(Number(value));
      default:
        return value.trim() !== "";
    }
  }, [selectedProp, selectedOp, value, dateValue]);

  const handleSubmit = React.useCallback(() => {
    if (!selectedProp || !selectedOp) return;
    onAdd({
      propertyName: selectedProp.name,
      operator: selectedOp,
      value: resolvedValue,
    });
    setOpen(false);
    reset();
  }, [selectedProp, selectedOp, resolvedValue, onAdd, reset]);

  /* ---------------------------------------------------------------- */
  /*  Resolved options (static or async)                               */
  /* ---------------------------------------------------------------- */

  const resolvedOptions = React.useMemo((): FilterOption[] | null => {
    if (!selectedProp?.options) return null;
    if (typeof selectedProp.options === "function") return asyncOptions;
    return selectedProp.options;
  }, [selectedProp, asyncOptions]);

  /* ---------------------------------------------------------------- */
  /*  Render: value input                                              */
  /* ---------------------------------------------------------------- */

  function renderValueInput() {
    if (!selectedProp) return null;

    /* Custom component override */
    if (selectedProp.component) {
      return (
        <>
          {selectedProp.component({
            value,
            onChange: setValue,
          })}
        </>
      );
    }

    /* Async loading */
    if (asyncLoading) {
      return (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="size-4 animate-spin text-muted-foreground" />
        </div>
      );
    }

    /* Options (static or async-resolved) */
    if (resolvedOptions) {
      return (
        <Select onValueChange={(v) => setValue(v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select value" />
          </SelectTrigger>
          <SelectContent>
            {resolvedOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    /* Type-aware inputs */
    switch (selectedProp.type) {
      case "boolean":
        return (
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={boolValue}
              onCheckedChange={(v) => setBoolValue(v === true)}
            />
            {selectedProp.label} is true
          </label>
        );

      case "date":
        return (
          <DatePicker
            date={dateValue}
            onDateChange={setDateValue}
            className="w-full"
          />
        );

      case "number":
        return (
          <Input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter number"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        );

      default:
        return (
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter value"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        );
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button type="button" variant="outline" size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Add filter
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 space-y-3">
        {/* Step 1: Property */}
        {step === "property" && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Filter by
            </p>
            {properties.map((prop) => (
              <button
                key={prop.name}
                type="button"
                className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                onClick={() => handlePropertySelect(prop.name)}
              >
                {prop.label}
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Operator */}
        {step === "operator" && selectedProp && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {selectedProp.label} &mdash; choose operator
            </p>
            {selectedProp.operators.map((op) => (
              <button
                key={getOperatorValue(op)}
                type="button"
                className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                onClick={() => handleOperatorSelect(getOperatorValue(op))}
              >
                {getOperatorLabel(op)}
              </button>
            ))}
          </div>
        )}

        {/* Step 3: Value */}
        {step === "value" && selectedProp && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {selectedProp.label} {selectedOp}
            </p>
            {renderValueInput()}
            <Button
              type="button"
              size="sm"
              className="w-full"
              onClick={handleSubmit}
              disabled={!canSubmit}
            >
              Apply
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
