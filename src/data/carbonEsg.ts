import type { KauDataPoint, EsgEvent } from "../types";

function generateKauData(): KauDataPoint[] {
  const data: KauDataPoint[] = [];
  const startDate = new Date("2025-08-25");
  let price = 9800;

  for (let i = 0; i < 180; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    // Skip weekends
    const dow = date.getDay();
    if (dow === 0 || dow === 6) continue;

    const change = (Math.random() - 0.48) * 280;
    price = Math.max(8500, Math.min(16000, price + change));
    const roundedPrice = Math.round(price / 50) * 50;
    const prevPrice = data.length > 0 ? data[data.length - 1].price : roundedPrice;
    const changePercent = Math.round(((roundedPrice - prevPrice) / prevPrice) * 1000) / 10;

    data.push({
      date: date.toISOString().split("T")[0],
      price: roundedPrice,
      volume: Math.round((80 + Math.random() * 120) * 10) / 10,
      change: changePercent,
    });
  }
  return data;
}

export const kauData: KauDataPoint[] = generateKauData();

export const esgEvents: EsgEvent[] = [
  {
    id: "esg-001",
    date: "2026-03-15",
    title: "2025 지속가능경영보고서 공시 기한",
    organization: "한국거래소",
    category: "공시",
    impact: "high",
  },
  {
    id: "esg-002",
    date: "2026-02-28",
    title: "RE100 이행실적 보고 마감",
    organization: "산업통상자원부",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-003",
    date: "2026-02-10",
    title: "삼성전자 넷제로 2040 중간 목표 발표",
    organization: "삼성전자",
    category: "공시",
    impact: "high",
  },
  {
    id: "esg-004",
    date: "2026-01-22",
    title: "MSCI ESG 한국 기업 등급 업데이트",
    organization: "MSCI",
    category: "평가",
    impact: "medium",
  },
  {
    id: "esg-005",
    date: "2026-03-31",
    title: "온실가스 배출권 1차 이행연도 제출",
    organization: "환경부",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-006",
    date: "2026-02-05",
    title: "SK그룹 탄소중립 파트너십 협약 체결",
    organization: "SK 에코플랜트",
    category: "협약",
    impact: "medium",
  },
  {
    id: "esg-007",
    date: "2026-04-10",
    title: "ISO 14064 탄소발자국 인증 갱신",
    organization: "한국인정원",
    category: "인증",
    impact: "low",
  },
  {
    id: "esg-008",
    date: "2026-02-20",
    title: "한국 K-택소노미 2.0 개정안 입법예고",
    organization: "금융위원회",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-009",
    date: "2026-03-05",
    title: "포스코홀딩스 수소환원제철 로드맵 공시",
    organization: "포스코홀딩스",
    category: "공시",
    impact: "medium",
  },
  {
    id: "esg-010",
    date: "2026-01-15",
    title: "CDP Korea 기후변화 대응 평가 결과",
    organization: "CDP Korea",
    category: "평가",
    impact: "medium",
  },
  {
    id: "esg-011",
    date: "2026-04-30",
    title: "배출권거래제 3차 계획기간 업종별 할당",
    organization: "환경부",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-012",
    date: "2026-02-15",
    title: "현대차그룹 RE100 100% 달성 선언",
    organization: "현대자동차",
    category: "협약",
    impact: "high",
  },
  {
    id: "esg-013",
    date: "2026-03-20",
    title: "LG에너지솔루션 ESG채권 2조원 발행",
    organization: "LG에너지솔루션",
    category: "공시",
    impact: "medium",
  },
  {
    id: "esg-014",
    date: "2026-05-01",
    title: "TCFD 공시 의무화 1단계 시행",
    organization: "금융감독원",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-015",
    date: "2026-01-30",
    title: "EcoVadis 공급망 지속가능성 평가 시즌",
    organization: "EcoVadis",
    category: "평가",
    impact: "low",
  },
  {
    id: "esg-016",
    date: "2026-03-10",
    title: "탄소국경조정세(CBAM) 한국 영향 분석 발표",
    organization: "산업연구원",
    category: "규제",
    impact: "high",
  },
  {
    id: "esg-017",
    date: "2026-04-22",
    title: "지구의 날 — 그린워싱 방지 가이드라인 발표",
    organization: "공정거래위원회",
    category: "규제",
    impact: "medium",
  },
  {
    id: "esg-018",
    date: "2026-02-12",
    title: "삼성SDI 배터리 탄소발자국 인증 취득",
    organization: "삼성SDI",
    category: "인증",
    impact: "low",
  },
  {
    id: "esg-019",
    date: "2026-06-01",
    title: "K-ESG 가이드라인 3.0 적용 시작",
    organization: "산업통상자원부",
    category: "규제",
    impact: "medium",
  },
  {
    id: "esg-020",
    date: "2026-01-10",
    title: "네이버 데이터센터 100% 재생에너지 전환",
    organization: "네이버",
    category: "협약",
    impact: "medium",
  },
];
