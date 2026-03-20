/**
 * [INPUT]: recharts (BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer),
 *          cn from @/lib/utils
 * [OUTPUT]: LogsBarChart -- stacked bar chart for log severity breakdown
 * [POS]: ui-patterns/logs-bar-chart, visualizes ok/warning/error counts over time
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface LogsBarChartDatum {
  timestamp: string;
  ok_count: number;
  error_count: number;
  warning_count: number;
}

interface LogsBarChartProps {
  data: LogsBarChartDatum[];
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Colors                                                             */
/* ------------------------------------------------------------------ */

const COLORS = {
  ok: "#10b981",       /* emerald-500 */
  warning: "#f59e0b",  /* amber-500   */
  error: "#ef4444",    /* red-500     */
} as const;

/* ------------------------------------------------------------------ */
/*  Custom Tooltip                                                     */
/* ------------------------------------------------------------------ */

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="mb-1 font-medium text-popover-foreground">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium text-popover-foreground">
            {entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  LogsBarChart                                                       */
/* ------------------------------------------------------------------ */

function LogsBarChart({ data, className }: LogsBarChartProps) {
  return (
    <div className={cn("h-64 w-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 4, right: 4, bottom: 4, left: 0 }}
        >
          <XAxis
            dataKey="timestamp"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            className="text-muted-foreground"
          />
          <YAxis
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={40}
            className="text-muted-foreground"
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ fill: "hsl(var(--accent))", opacity: 0.3 }}
          />
          <Bar
            dataKey="ok_count"
            name="OK"
            stackId="logs"
            fill={COLORS.ok}
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="warning_count"
            name="Warning"
            stackId="logs"
            fill={COLORS.warning}
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="error_count"
            name="Error"
            stackId="logs"
            fill={COLORS.error}
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export { LogsBarChart };
export type { LogsBarChartProps, LogsBarChartDatum };
