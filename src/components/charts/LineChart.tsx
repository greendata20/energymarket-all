import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";

interface LineSeries {
  key: string;
  name: string;
  color: string;
}

interface LineChartWrapperProps {
  data: Record<string, unknown>[];
  series: LineSeries[];
  xKey: string;
  height?: number;
  tickFormatter?: (val: string) => string;
  tooltipFormatter?: (name: string, value: number) => string;
  yDomain?: [number | "auto", number | "auto"];
}

export function LineChartWrapper({
  data,
  series,
  xKey,
  height = 256,
  tickFormatter,
  tooltipFormatter,
  yDomain,
}: LineChartWrapperProps) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -8 }}>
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
            domain={yDomain}
          />
          <Tooltip
            content={<ChartTooltip formatter={tooltipFormatter} />}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "#9ca3af" }}
          />
          {series.map((s) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={s.color}
              dot={false}
              strokeWidth={2}
            />
          ))}
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}
