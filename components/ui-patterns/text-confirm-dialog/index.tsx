/**
 * [INPUT]: Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
 *          from @/components/ui/dialog, Button from @/components/ui/button,
 *          Input from @/components/ui/input, Loader2 from lucide-react,
 *          cn from @/lib/utils
 * [OUTPUT]: TextConfirmDialog -- high-risk action confirmation with typed text match
 * [POS]: ui-patterns/text-confirm-dialog, destructive action guard requiring typed confirmation
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface TextConfirmDialogProps {
  visible: boolean;
  title: string;
  confirmString: string;
  confirmPlaceholder?: string;
  confirmLabel?: string;
  variant?: "default" | "destructive" | "warning";
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  size?: "small" | "medium" | "large";
  children?: React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const SIZE_MAP = {
  small: "sm:max-w-sm",
  medium: "sm:max-w-lg",
  large: "sm:max-w-2xl",
} as const;

const BUTTON_VARIANT_MAP = {
  default: "default",
  destructive: "destructive",
  warning: "outline",
} as const;

/* ------------------------------------------------------------------ */
/*  TextConfirmDialog                                                  */
/* ------------------------------------------------------------------ */

function TextConfirmDialog({
  visible,
  title,
  confirmString,
  confirmPlaceholder,
  confirmLabel = "Confirm",
  variant = "destructive",
  loading = false,
  onConfirm,
  onCancel,
  size = "medium",
  children,
}: TextConfirmDialogProps) {
  const [inputValue, setInputValue] = React.useState("");
  const confirmed = inputValue.trim() === confirmString.trim();
  const buttonVariant = BUTTON_VARIANT_MAP[variant];

  /* Reset input when dialog closes */
  const handleOpenChange = React.useCallback(
    (open: boolean) => {
      if (!open) {
        setInputValue("");
        onCancel();
      }
    },
    [onCancel],
  );

  return (
    <Dialog open={visible} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className={cn(SIZE_MAP[size])}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {children && <div className="py-2">{children}</div>}

        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            Type{" "}
            <span className="font-semibold text-foreground">
              {confirmString}
            </span>{" "}
            to confirm.
          </p>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={confirmPlaceholder ?? confirmString}
            autoComplete="off"
            autoFocus
          />
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant={buttonVariant}
            onClick={onConfirm}
            disabled={!confirmed || loading}
            className={cn(
              variant === "warning" &&
                "border-amber-500/50 bg-amber-500 text-white hover:bg-amber-600",
            )}
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { TextConfirmDialog };
export type { TextConfirmDialogProps };
