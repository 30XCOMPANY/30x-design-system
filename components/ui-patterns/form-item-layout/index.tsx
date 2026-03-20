/**
 * [INPUT]: Label from @/components/ui/label, cn from @/lib/utils
 * [OUTPUT]: FormItemLayout -- unified form field wrapper with label, description, error
 * [POS]: ui-patterns/form-item-layout, replaces FormItem+FormLabel+FormMessage+FormDescription
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface FormItemLayoutProps {
  label?: string;
  description?: string;
  labelOptional?: string;
  layout?: "vertical" | "horizontal";
  beforeLabel?: React.ReactNode;
  afterLabel?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  LabelBlock                                                         */
/* ------------------------------------------------------------------ */

function LabelBlock({
  label,
  labelOptional,
  description,
  beforeLabel,
  afterLabel,
}: Pick<
  FormItemLayoutProps,
  "label" | "labelOptional" | "description" | "beforeLabel" | "afterLabel"
>) {
  if (!label && !description) return null;

  return (
    <div className="flex flex-col gap-1">
      {(label || beforeLabel || afterLabel) && (
        <div className="flex items-center gap-2">
          {beforeLabel}
          {label && (
            <Label>
              {label}
              {labelOptional && (
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  ({labelOptional})
                </span>
              )}
            </Label>
          )}
          {afterLabel}
        </div>
      )}
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FormItemLayout                                                     */
/* ------------------------------------------------------------------ */

function FormItemLayout({
  label,
  description,
  labelOptional,
  layout = "vertical",
  beforeLabel,
  afterLabel,
  children,
  className,
}: FormItemLayoutProps) {
  const labelBlock = (
    <LabelBlock
      label={label}
      labelOptional={labelOptional}
      description={description}
      beforeLabel={beforeLabel}
      afterLabel={afterLabel}
    />
  );

  if (layout === "horizontal") {
    return (
      <div className={cn("flex items-start gap-4", className)}>
        <div className="w-1/3 pt-2">{labelBlock}</div>
        <div className="w-2/3">{children}</div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {labelBlock}
      {children}
    </div>
  );
}

export { FormItemLayout };
export type { FormItemLayoutProps };
