import { kauData } from "../../data/carbonEsg";
import { AreaChartWrapper } from "../../components/charts/AreaChart";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { formatDateShort } from "../../lib/formatters";

const areaSeries = [
  { key: "price", name: "KAU 가격 (원/tCO₂)", color: "#22c55e", gradientId: "kauGrad" },
];

const barSeries = [
  { key: "volume", name: "거래량 (천 tCO₂)", color: "#60a5fa", yAxisId: "right" },
];

// Show last 90 trading days
const displayData = kauData.slice(-90);

export function KauChart() {
  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="탄소배출권 (KAU) 현물가"
        subtitle="배출권거래제 — 최근 90 거래일"
      />
      <AreaChartWrapper
        data={displayData as unknown as Record<string, unknown>[]}
        areaSeries={areaSeries}
        barSeries={barSeries}
        xKey="date"
        height={280}
        tickFormatter={formatDateShort}
        tooltipFormatter={(name, value) =>
          name.includes("거래량") ? `${value.toFixed(1)}천 tCO₂` : `${value.toLocaleString("ko-KR")}원`
        }
      />
    </div>
  );
}
