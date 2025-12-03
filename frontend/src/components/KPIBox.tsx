import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPIBoxProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export default function KPIBox({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  className,
}: KPIBoxProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden p-6 rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl shadow-xl shadow-slate-950/40 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-slate-950/50",
        className
      )}
    >
      {/* Gradient overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-gradient-to-br from-blue-500/10 to-indigo-500/10" />

      {/* Icon + Trend Row */}
      <div className="relative flex items-start justify-between mb-4">
        {/* Icon Container */}
        <div className="h-12 w-12 rounded-2xl bg-slate-900/70 border border-slate-700 shadow-inner shadow-slate-950 flex items-center justify-center">
          <Icon className="h-6 w-6 text-blue-400" />
        </div>

        {/* Trend Indicator */}
        {trend && (
          <div
            className={cn(
              "text-sm font-medium px-2 py-1 rounded-lg",
              trend.isPositive
                ? "text-emerald-400 bg-emerald-400/10"
                : "text-red-400 bg-red-400/10"
            )}
          >
            {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </div>
        )}
      </div>

      {/* KPI Content */}
      <div className="relative space-y-1">
        <p className="text-xs text-slate-400">{title}</p>
        <p className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
    </Card>
  );
}
