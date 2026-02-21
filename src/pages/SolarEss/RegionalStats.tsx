import { regionalStats } from "../../data/solarEss";
import { BarChartWrapper } from "../../components/charts/BarChart";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { TrendBadge } from "../../components/ui/TrendBadge";

const barSeries = [
  { key: "installed", name: "태양광 설치 (MW)", color: "#22c55e" },
  { key: "capacity", name: "ESS 용량 (MWh)", color: "#60a5fa" },
];

export function RegionalStats() {
  const sorted = [...regionalStats].sort((a, b) => b.installed - a.installed);

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="지역별 태양광·ESS 현황"
        subtitle="설치용량 기준 (MW/MWh)"
      />
      <BarChartWrapper
        data={sorted as unknown as Record<string, unknown>[]}
        series={barSeries}
        xKey="region"
        height={300}
        layout="vertical"
        tooltipFormatter={(_name, value) => `${value.toLocaleString("ko-KR")}`}
      />
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {sorted.slice(0, 6).map((r) => (
          <div key={r.region} className="flex items-center justify-between px-3 py-2 bg-surface-600 rounded-lg">
            <span className="text-xs text-gray-300">{r.region}</span>
            <TrendBadge value={r.growth} />
          </div>
        ))}
      </div>
    </div>
  );
}
