/**
 * [INPUT]: Card from @/components/ui/card, Skeleton from @/components/ui/skeleton
 *          InfoTooltip from @/components/ui-patterns/info-tooltip
 *          recharts (AreaChart, Area, ResponsiveContainer)
 *          cn from @/lib/utils
 * [OUTPUT]: MetricCard, MetricCardHeader, MetricCardLabel, MetricCardContent,
 *           MetricCardValue, MetricCardDifferential, MetricCardSparkline
 * [POS]: ui-patterns/metric-card, compound metric display card with sparkline.
 *        MetricCardHeader supports href (renders as anchor) and icon slot.
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { InfoTooltip } from "@/components/ui-patterns/info-tooltip";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

interface MetricCardContextValue {
  isLoading: boolean;
}

const MetricCardContext = React.createContext<MetricCardContextValue>({
  isLoading: false,
});

function useMetricCard() {
  return React.useContext(MetricCardContext);
}

/* ------------------------------------------------------------------ */
/*  MetricCard                                                         */
/* ------------------------------------------------------------------ */

interface MetricCardProps {
  isLoading?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function MetricCard({
  isLoading = false,
  className,
  children,
}: MetricCardProps) {
  const value = React.useMemo(() => ({ isLoading }), [isLoading]);
  return (
    <MetricCardContext.Provider value={value}>
      <Card className={cn("flex flex-col gap-0 overflow-hidden", className)}>
        {children}
      </Card>
    </MetricCardContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardHeader                                                   */
/* ------------------------------------------------------------------ */

interface MetricCardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  href?: string;
  icon?: React.ReactNode;
}

function MetricCardHeader({
  href,
  icon,
  className,
  children,
  ...props
}: MetricCardHeaderProps) {
  const inner = (
    <div className="flex items-center gap-1.5">
      {icon && <span className="text-muted-foreground">{icon}</span>}
      {children}
    </div>
  );

  const sharedClass = cn(
    "flex items-center justify-between px-4 pt-4 pb-1",
    href && "hover:opacity-80 transition-opacity",
    className,
  );

  if (href) {
    return (
      <a href={href} className={sharedClass} {...(props as React.HTMLAttributes<HTMLElement>)}>
        {inner}
      </a>
    );
  }

  return (
    <div className={sharedClass} {...props}>
      {inner}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardLabel                                                    */
/* ------------------------------------------------------------------ */

interface MetricCardLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  tooltip?: string;
}

function MetricCardLabel({
  tooltip,
  className,
  children,
  ...props
}: MetricCardLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 text-xs text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {tooltip && <InfoTooltip side="top">{tooltip}</InfoTooltip>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardContent                                                  */
/* ------------------------------------------------------------------ */

function MetricCardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-baseline gap-2 px-4", className)} {...props}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardValue                                                    */
/* ------------------------------------------------------------------ */

function MetricCardValue({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { isLoading } = useMetricCard();

  if (isLoading) {
    return <Skeleton className="h-8 w-20" />;
  }

  return (
    <div
      className={cn("text-2xl font-semibold tracking-tight", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardDifferential                                             */
/* ------------------------------------------------------------------ */

interface MetricCardDifferentialProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  variant: "positive" | "negative";
}

function MetricCardDifferential({
  variant,
  className,
  children,
  ...props
}: MetricCardDifferentialProps) {
  const { isLoading } = useMetricCard();

  if (isLoading) {
    return <Skeleton className="h-4 w-10" />;
  }

  return (
    <span
      className={cn(
        "text-xs font-medium",
        variant === "positive" && "text-green-600 dark:text-green-500",
        variant === "negative" && "text-destructive",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCardSparkline                                                */
/* ------------------------------------------------------------------ */

interface SparklineDataPoint {
  value: number;
  timestamp: string;
}

interface MetricCardSparklineProps {
  data: SparklineDataPoint[];
  dataKey?: string;
  className?: string;
}

function MetricCardSparkline({
  data,
  dataKey = "value",
  className,
}: MetricCardSparklineProps) {
  const { isLoading } = useMetricCard();

  /* Lazy-load recharts to keep bundle light */
  const [Recharts, setRecharts] = React.useState<
    typeof import("recharts") | null
  >(null);

  React.useEffect(() => {
    import("recharts").then(setRecharts);
  }, []);

  if (isLoading || !Recharts) {
    return (
      <div className={cn("h-12 px-4 pb-4", className)}>
        <Skeleton className="h-full w-full" />
      </div>
    );
  }

  const { ResponsiveContainer, AreaChart, Area } = Recharts;

  return (
    <div className={cn("h-12 px-4 pb-4", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.2} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke="hsl(var(--primary))"
            strokeWidth={1.5}
            fill="url(#sparkGrad)"
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export {
  MetricCard,
  MetricCardHeader,
  MetricCardLabel,
  MetricCardContent,
  MetricCardValue,
  MetricCardDifferential,
  MetricCardSparkline,
};
