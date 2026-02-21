import { useState } from "react";
import { smpData } from "../../data/powerTariff";
import { LineChartWrapper } from "../../components/charts/LineChart";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { formatDateShort } from "../../lib/formatters";
import { cn } from "../../lib/utils";

const FILTERS = [
  { label: "7일", days: 7 },
  { label: "30일", days: 30 },
  { label: "90일", days: 90 },
];

const series = [
  { key: "land", name: "육지", color: "#22c55e" },
  { key: "jeju", name: "제주", color: "#60a5fa" },
  { key: "avg", name: "평균", color: "#f59e0b" },
];

export function SmpChart() {
  const [days, setDays] = useState(30);
  const filteredData = smpData.slice(-days);

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="SMP 추이 (원/kWh)"
        subtitle="계통한계가격 — 육지/제주/평균"
        action={
          <div className="flex gap-1">
            {FILTERS.map((f) => (
              <button
                key={f.days}
                onClick={() => setDays(f.days)}
                className={cn(
                  "px-2.5 py-1 rounded text-xs font-medium transition-colors",
                  days === f.days
                    ? "bg-green-500 text-black"
                    : "bg-surface-600 text-gray-400 hover:text-gray-200"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        }
      />
      <LineChartWrapper
        data={filteredData as unknown as Record<string, unknown>[]}
        series={series}
        xKey="date"
        height={280}
        tickFormatter={formatDateShort}
        tooltipFormatter={(_name, value) => `${value.toFixed(1)}원/kWh`}
        yDomain={["auto", "auto"]}
      />
    </div>
  );
}
