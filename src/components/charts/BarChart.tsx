import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";

interface BarSeries {
  key: string;
  name: string;
  color: string;
}

interface BarChartWrapperProps {
  data: Record<string, unknown>[];
  series: BarSeries[];
  xKey: string;
  height?: number;
  layout?: "horizontal" | "vertical";
  tickFormatter?: (val: string) => string;
  tooltipFormatter?: (name: string, value: number) => string;
  colorByIndex?: boolean;
}

const COLORS = ["#22c55e", "#4ade80", "#86efac", "#16a34a", "#15803d"];

export function BarChartWrapper({
  data,
  series,
  xKey,
  height = 256,
  layout = "horizontal",
  tickFormatter,
  tooltipFormatter,
  colorByIndex = false,
}: BarChartWrapperProps) {
  if (layout === "vertical") {
    return (
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ReBarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 16, bottom: 0, left: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3d2d" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={tickFormatter}
            />
            <YAxis
              type="category"
              dataKey={xKey}
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip content={<ChartTooltip formatter={tooltipFormatter} />} />
            {series.map((s) => (
              <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[0, 4, 4, 0]}>
                {colorByIndex &&
                  data.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
              </Bar>
            ))}
          </ReBarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3d2d" />
          <XAxis
            dataKey={xKey}
            tick={{ fill: "#6b7280", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={tickFormatter}
          />
          <YAxis
            tick={{ fill: "#6b7280", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip formatter={tooltipFormatter} />} />
          <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
          {series.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}
