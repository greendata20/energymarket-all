import { format, formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";

export function formatKRW(value: number, unit: "억원" | "원" | "만원" = "억원"): string {
  if (unit === "원") {
    return value.toLocaleString("ko-KR") + "원";
  }
  if (unit === "만원") {
    return value.toLocaleString("ko-KR") + "만원";
  }
  return value.toLocaleString("ko-KR") + "억원";
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(decimals)}%`;
}

export function formatMW(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}GW`;
  return `${value.toLocaleString("ko-KR")}MW`;
}

export function formatMWh(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}GWh`;
  return `${value.toLocaleString("ko-KR")}MWh`;
}

export function formatDate(dateStr: string): string {
  return format(new Date(dateStr), "yyyy년 MM월 dd일", { locale: ko });
}

export function formatDateShort(dateStr: string): string {
  return format(new Date(dateStr), "MM/dd", { locale: ko });
}

export function formatRelativeTime(dateStr: string): string {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true, locale: ko });
}

export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString("ko-KR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatKRWperKwh(value: number): string {
  return `${value.toFixed(2)}원/kWh`;
}

export function formatTCO2(value: number): string {
  if (value >= 10000) return `${(value / 10000).toFixed(1)}만 tCO₂`;
  return `${value.toLocaleString("ko-KR")} tCO₂`;
}
