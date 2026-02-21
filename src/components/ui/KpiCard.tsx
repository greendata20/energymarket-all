import type { LucideIcon } from "lucide-react";
import { TrendBadge } from "./TrendBadge";

interface KpiCardProps {
  label: string;
  value: string;
  unit: string;
  trend: number;
  description?: string;
  Icon: LucideIcon;
}

export function KpiCard({ label, value, unit, trend, description, Icon }: KpiCardProps) {
  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4 flex flex-col gap-3 hover:border-green-500/40 transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{label}</span>
        <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-green-400" />
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-100 tabular-nums">{value}</div>
        <div className="text-xs text-gray-500 mt-0.5">{unit}</div>
      </div>
      <div className="flex items-center gap-2">
        <TrendBadge value={trend} />
        {description && <span className="text-xs text-gray-500 truncate">{description}</span>}
      </div>
    </div>
  );
}
