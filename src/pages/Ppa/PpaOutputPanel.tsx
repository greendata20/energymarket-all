import type { PpaOutputs, PpaInputs } from "../../types";
import { AreaChartWrapper } from "../../components/charts/AreaChart";
import { cn } from "../../lib/utils";

interface MetricProps {
  label: string;
  value: string;
  positive?: boolean;
}

function Metric({ label, value, positive }: MetricProps) {
  return (
    <div className="bg-surface-600 rounded-lg p-3">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className={cn("text-lg font-bold tabular-nums", positive === false ? "text-red-400" : "text-green-400")}>
        {value}
      </p>
    </div>
  );
}

interface PpaOutputPanelProps {
  outputs: PpaOutputs;
  inputs: PpaInputs;
}

const areaSeries = [
  { key: "cumulative", name: "누적 절감액 (억원)", color: "#22c55e", gradientId: "cumulativeGrad" },
];

export function PpaOutputPanel({ outputs, inputs }: PpaOutputPanelProps) {
  const chartData = outputs.cumulativeSavings.map((cumulative, i) => ({
    year: `${i + 1}년차`,
    cumulative,
    annual: outputs.annualSavings[i] ?? 0,
  }));

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4 space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-gray-100">계산 결과</h2>
        <p className="text-xs text-gray-500">
          {inputs.capacity}MW × {inputs.contractYears}년 계약 시나리오
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Metric label="순현재가치 (NPV)" value={`${outputs.npv.toLocaleString("ko-KR")}억원`} positive={outputs.npv >= 0} />
        <Metric label="내부수익률 (IRR)" value={`${outputs.irr.toFixed(1)}%`} positive={outputs.irr >= 5} />
        <Metric label="균등화 발전단가 (LCOE)" value={`${outputs.lcoe.toFixed(1)}원/kWh`} />
        <Metric label="투자 회수 기간" value={`${outputs.paybackYears}년`} />
        <Metric label="총 절감액" value={`${outputs.totalSavings.toLocaleString("ko-KR")}억원`} positive={outputs.totalSavings >= 0} />
        <Metric label="CO₂ 감축량" value={`${(outputs.co2Reduction / 1000).toFixed(1)}천 tCO₂`} />
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-2">누적 절감액 곡선</p>
        <AreaChartWrapper
          data={chartData as unknown as Record<string, unknown>[]}
          areaSeries={areaSeries}
          xKey="year"
          height={200}
          tooltipFormatter={(_name, value) => `${value.toLocaleString("ko-KR")}억원`}
        />
      </div>
    </div>
  );
}
