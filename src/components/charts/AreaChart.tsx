import {
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Legend,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";

interface AreaSeries {
  key: string;
  name: string;
  color: string;
  gradientId: string;
}

interface BarSeries {
  key: string;
  name: string;
  color: string;
  yAxisId?: string;
}

interface AreaChartWrapperProps {
  data: Record<string, unknown>[];
  areaSeries: AreaSeries[];
  barSeries?: BarSeries[];
  xKey: string;
  height?: number;
  tickFormatter?: (val: string) => string;
  tooltipFormatter?: (name: string, value: number) => string;
}

export function AreaChartWrapper({
  data,
  areaSeries,
  barSeries,
  xKey,
  height = 256,
  tickFormatter,
  tooltipFormatter,
}: AreaChartWrapperProps) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -8 }}>
          <defs>
            {areaSeries.map((s) => (
              <linearGradient key={s.gradientId} id={s.gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={s.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3d2d" />
          <XAxis
            dataKey={xKey}
            tick={{ fill: "#6b7280", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={tickFormatter}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: "#6b7280", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          {barSeries && barSeries.length > 0 && (
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
          )}
          <Tooltip content={<ChartTooltip formatter={tooltipFormatter} />} />
          <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
          {areaSeries.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={s.color}
              fill={`url(#${s.gradientId})`}
              strokeWidth={2}
              dot={false}
              yAxisId="left"
            />
          ))}
          {barSeries?.map((b) => (
            <Bar
              key={b.key}
              dataKey={b.key}
              name={b.name}
              fill={b.color}
              opacity={0.5}
              yAxisId={b.yAxisId ?? "right"}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
