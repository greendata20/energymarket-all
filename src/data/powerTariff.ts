import type { SmpDataPoint, TariffEvent } from "../types";

// Generate 90 days of SMP data ending 2026-02-21
function generateSmpData(): SmpDataPoint[] {
  const data: SmpDataPoint[] = [];
  const startDate = new Date("2025-11-23");

  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    const basePrice = 138 + Math.sin(i * 0.15) * 12 + Math.random() * 8 - 4;
    const land = Math.round((basePrice + Math.random() * 3) * 10) / 10;
    const jeju = Math.round((basePrice * 1.08 + Math.random() * 4) * 10) / 10;
    const avg = Math.round(((land + jeju) / 2) * 10) / 10;

    data.push({
      date: date.toISOString().split("T")[0],
      land,
      jeju,
      avg,
    });
  }
  return data;
}

export const smpData: SmpDataPoint[] = generateSmpData();

export const tariffEvents: TariffEvent[] = [
  {
    id: "tf-001",
    date: "2026-01-01",
    region: "전국",
    type: "한전 기본요금 조정",
    prevRate: 7.3,
    newRate: 8.1,
    change: 10.96,
    status: "적용중",
  },
  {
    id: "tf-002",
    date: "2026-02-01",
    region: "제주",
    type: "제주 SMP 계절 조정",
    prevRate: 148.2,
    newRate: 155.8,
    change: 5.13,
    status: "적용중",
  },
  {
    id: "tf-003",
    date: "2026-03-01",
    region: "전국",
    type: "산업용 전력 요금 인상",
    prevRate: 112.4,
    newRate: 118.9,
    change: 5.78,
    status: "예정",
  },
  {
    id: "tf-004",
    date: "2025-10-01",
    region: "전국",
    type: "주택용 누진제 완화",
    prevRate: 93.4,
    newRate: 88.7,
    change: -5.03,
    status: "적용중",
  },
  {
    id: "tf-005",
    date: "2025-07-01",
    region: "전국",
    type: "신재생에너지 계통접속 요금",
    prevRate: 2.8,
    newRate: 3.1,
    change: 10.71,
    status: "적용중",
  },
  {
    id: "tf-006",
    date: "2026-04-01",
    region: "전국",
    type: "RE100 PPA 요금 체계 개편",
    prevRate: 0,
    newRate: 0,
    change: 0,
    status: "예정",
  },
  {
    id: "tf-007",
    date: "2025-04-01",
    region: "전국",
    type: "2분기 SMP 상한 조정",
    prevRate: 180.0,
    newRate: 175.0,
    change: -2.78,
    status: "만료",
  },
  {
    id: "tf-008",
    date: "2025-01-01",
    region: "전국",
    type: "1분기 기준 연료비",
    prevRate: 5.0,
    newRate: 6.2,
    change: 24.0,
    status: "만료",
  },
  {
    id: "tf-009",
    date: "2026-06-01",
    region: "전국",
    type: "여름철 SMP 특별 관리",
    prevRate: 0,
    newRate: 0,
    change: 0,
    status: "예정",
  },
  {
    id: "tf-010",
    date: "2025-09-01",
    region: "육지",
    type: "3분기 SMP 정산 단가",
    prevRate: 135.6,
    newRate: 141.2,
    change: 4.13,
    status: "만료",
  },
  {
    id: "tf-011",
    date: "2026-01-15",
    region: "전국",
    type: "ESS 충전요금 할인 연장",
    prevRate: 0,
    newRate: 0,
    change: 0,
    status: "적용중",
  },
  {
    id: "tf-012",
    date: "2025-06-01",
    region: "전국",
    type: "경부하 요금 조정",
    prevRate: 58.7,
    newRate: 61.3,
    change: 4.43,
    status: "만료",
  },
];
