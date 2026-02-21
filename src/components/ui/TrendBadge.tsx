import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface TrendBadgeProps {
  value: number;
  suffix?: string;
  size?: "sm" | "md";
}

export function TrendBadge({ value, suffix = "%", size = "sm" }: TrendBadgeProps) {
  const isUp = value >= 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-medium",
        size === "sm" ? "text-xs" : "text-sm",
        isUp ? "text-green-400" : "text-red-400"
      )}
    >
      {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {isUp ? "+" : ""}{value.toFixed(1)}{suffix}
    </span>
  );
}
