/**
 * [INPUT]: Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
 *          DialogFooter from @/components/ui/dialog, Button from @/components/ui/button,
 *          Loader2 from lucide-react, cn from @/lib/utils
 * [OUTPUT]: ConfirmationModal -- generic confirmation dialog with variant styling
 * [POS]: ui-patterns/confirmation-modal, reusable confirm/cancel dialog pattern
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
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface ConfirmationModalProps {
  visible: boolean;
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "warning";
  loading?: boolean;
  confirmLabel?: string;
  confirmLabelLoading?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  alert?: React.ReactNode;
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
/*  ConfirmationModal                                                  */
/* ------------------------------------------------------------------ */

function ConfirmationModal({
  visible,
  title,
  description,
  variant = "default",
  loading = false,
  confirmLabel = "Confirm",
  confirmLabelLoading,
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  alert,
  size = "medium",
  children,
}: ConfirmationModalProps) {
  const buttonVariant = BUTTON_VARIANT_MAP[variant];

  return (
    <Dialog open={visible} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent
        showCloseButton={false}
        className={cn(SIZE_MAP[size])}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        {alert && <div className="px-0">{alert}</div>}
        {children && <div className="py-2">{children}</div>}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={buttonVariant}
            onClick={onConfirm}
            disabled={loading}
            className={cn(
              variant === "warning" &&
                "border-amber-500/50 bg-amber-500 text-white hover:bg-amber-600",
            )}
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {loading && confirmLabelLoading
              ? confirmLabelLoading
              : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { ConfirmationModal };
export type { ConfirmationModalProps };
