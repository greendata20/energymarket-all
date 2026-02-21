import { installTrend } from "../../data/solarEss";
import { BarChartWrapper } from "../../components/charts/BarChart";
import { SectionHeader } from "../../components/ui/SectionHeader";

const barSeries = [
  { key: "solar", name: "태양광 (MW)", color: "#f59e0b" },
  { key: "ess", name: "ESS (MWh)", color: "#8b5cf6" },
];

export function InstallTrend() {
  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="월별 설치 추이 (24개월)"
        subtitle="태양광 MW / ESS MWh 신규 설치량"
      />
      <BarChartWrapper
        data={installTrend as unknown as Record<string, unknown>[]}
        series={barSeries}
        xKey="month"
        height={280}
        tickFormatter={(val) => val.slice(5)} // show MM only
        tooltipFormatter={(_name, value) => `${value.toLocaleString("ko-KR")}`}
      />
    </div>
  );
}
