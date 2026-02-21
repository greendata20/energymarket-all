import type { RegionalStat, InstallTrendPoint } from "../types";

export const regionalStats: RegionalStat[] = [
  { region: "전남", installed: 4820, capacity: 1250, utilization: 87, growth: 18.3 },
  { region: "경북", installed: 3640, capacity: 980, utilization: 82, growth: 14.2 },
  { region: "충남", installed: 2890, capacity: 750, utilization: 79, growth: 22.1 },
  { region: "경남", installed: 2340, capacity: 620, utilization: 76, growth: 11.8 },
  { region: "전북", installed: 2180, capacity: 580, utilization: 81, growth: 16.5 },
  { region: "경기", installed: 1960, capacity: 490, utilization: 71, growth: 9.3 },
  { region: "충북", installed: 1540, capacity: 410, utilization: 78, growth: 13.7 },
  { region: "강원", installed: 1320, capacity: 340, utilization: 69, growth: 19.8 },
  { region: "제주", installed: 1180, capacity: 890, utilization: 92, growth: 8.2 },
  { region: "울산", installed: 890, capacity: 230, utilization: 73, growth: 7.6 },
  { region: "부산", installed: 780, capacity: 200, utilization: 68, growth: 5.4 },
  { region: "대구", installed: 720, capacity: 185, utilization: 70, growth: 6.8 },
  { region: "인천", installed: 650, capacity: 165, utilization: 65, growth: 12.4 },
  { region: "세종", installed: 480, capacity: 120, utilization: 74, growth: 28.6 },
  { region: "대전", installed: 420, capacity: 110, utilization: 67, growth: 4.2 },
  { region: "광주", installed: 390, capacity: 95, utilization: 72, growth: 9.8 },
  { region: "서울", installed: 180, capacity: 45, utilization: 58, growth: 31.2 },
];

function generateInstallTrend(): InstallTrendPoint[] {
  const data: InstallTrendPoint[] = [];
  const months = [
    "2024-03", "2024-04", "2024-05", "2024-06",
    "2024-07", "2024-08", "2024-09", "2024-10",
    "2024-11", "2024-12", "2025-01", "2025-02",
    "2025-03", "2025-04", "2025-05", "2025-06",
    "2025-07", "2025-08", "2025-09", "2025-10",
    "2025-11", "2025-12", "2026-01", "2026-02",
  ];

  const baseSolar = [420, 580, 720, 680, 520, 480, 610, 750, 580, 490, 380, 420,
                     510, 670, 820, 790, 610, 570, 720, 870, 690, 560, 490, 847];
  const baseEss = [180, 220, 280, 260, 200, 190, 240, 310, 230, 200, 160, 185,
                   210, 260, 320, 300, 240, 225, 280, 350, 275, 215, 190, 310];

  for (let i = 0; i < months.length; i++) {
    data.push({
      month: months[i],
      solar: baseSolar[i],
      ess: baseEss[i],
    });
  }
  return data;
}

export const installTrend: InstallTrendPoint[] = generateInstallTrend();
