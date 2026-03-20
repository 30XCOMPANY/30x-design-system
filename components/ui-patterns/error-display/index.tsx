/**
 * [INPUT]: Card, CardHeader, CardContent, CardFooter from @/components/ui/card
 *          Button from @/components/ui/button, cn from @/lib/utils
 *          AlertTriangle from lucide-react
 * [OUTPUT]: ErrorDisplay -- error card with troubleshooting
 * [POS]: ui-patterns/error-display, standalone error presentation fragment
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  ErrorDisplay                                                       */
/* ------------------------------------------------------------------ */

interface ErrorDisplayProps {
  title: string;
  errorMessage?: string;
  supportLabel?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

function ErrorDisplay({
  title,
  errorMessage,
  supportLabel,
  children,
  icon,
  className,
}: ErrorDisplayProps) {
  return (
    <Card className={cn("border-destructive/40", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="text-destructive">
            {icon ?? <AlertTriangle className="size-5" />}
          </div>
          <h3 className="text-sm font-semibold">{title}</h3>
        </div>
      </CardHeader>

      {errorMessage && (
        <CardContent>
          <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs">
            <code className="font-mono whitespace-pre-wrap break-all">
              {errorMessage}
            </code>
          </pre>
        </CardContent>
      )}

      {children && (
        <CardContent className="flex flex-col gap-2">{children}</CardContent>
      )}

      {supportLabel && (
        <CardFooter>
          <Button variant="link" size="sm" className="h-auto p-0 text-xs">
            {supportLabel}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export { ErrorDisplay };
