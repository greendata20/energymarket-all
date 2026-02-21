// ─── Command Center ───────────────────────────────────────────────────────────
export interface SignalCard {
  id: string;
  label: string;
  value: string;
  unit: string;
  trend: number; // percent change, positive = up
  icon: string;
  description: string;
}

export interface OpportunityItem {
  id: string;
  name: string;
  region: string;
  capacity: number; // MW
  score: number; // 0-100
  stage: "발굴" | "검토" | "협의" | "계약";
  type: "태양광" | "ESS" | "PPA" | "REC";
  updatedAt: string;
}

// ─── Power & Tariff ───────────────────────────────────────────────────────────
export interface SmpDataPoint {
  date: string;
  land: number; // 육지 SMP (원/kWh)
  jeju: number; // 제주 SMP
  avg: number;  // 평균
}

export interface TariffEvent {
  id: string;
  date: string;
  region: string;
  type: string;
  prevRate: number;
  newRate: number;
  change: number; // percent
  status: "적용중" | "예정" | "만료";
}

// ─── Solar & ESS ─────────────────────────────────────────────────────────────
export interface RegionalStat {
  region: string;
  installed: number; // MW
  capacity: number;  // MWh (ESS)
  utilization: number; // percent
  growth: number; // YoY %
}

export interface InstallTrendPoint {
  month: string;
  solar: number; // MW
  ess: number;   // MWh
}

// ─── Carbon & ESG ─────────────────────────────────────────────────────────────
export interface KauDataPoint {
  date: string;
  price: number;  // 원/tCO2
  volume: number; // 천 tCO2
  change: number; // percent
}

export interface EsgEvent {
  id: string;
  date: string;
  title: string;
  organization: string;
  category: "공시" | "인증" | "평가" | "규제" | "협약";
  impact: "high" | "medium" | "low";
}

// ─── PPA Calculator ───────────────────────────────────────────────────────────
export interface PpaInputs {
  capacity: number;       // MW
  contractYears: number;  // years
  ppaRate: number;        // 원/kWh
  marketRate: number;     // 원/kWh (현재 시장단가)
  escalationRate: number; // % annual
  capex: number;          // 억원/MW
  opex: number;           // 억원/year
  discountRate: number;   // %
  co2Factor: number;      // tCO2/MWh
}

export interface PpaOutputs {
  npv: number;          // 억원
  irr: number;          // %
  lcoe: number;         // 원/kWh
  paybackYears: number;
  totalSavings: number; // 억원
  co2Reduction: number; // tCO2
  annualSavings: number[]; // per year 억원
  cumulativeSavings: number[]; // cumulative 억원
}

// ─── News ─────────────────────────────────────────────────────────────────────
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: "정책" | "시장" | "기술" | "기업" | "ESG";
  impact: "high" | "medium" | "low";
  tags: string[];
  publishedAt: string;
  url: string;
}

// ─── Sales Intelligence ───────────────────────────────────────────────────────
export interface OpportunityScore {
  id: string;
  company: string;
  region: string;
  industry: string;
  score: number; // 0-100
  energyDemand: number; // GWh/year
  renewableTarget: number; // %
  budget: number; // 억원
  timeline: string;
  factors: {
    urgency: number;
    budget: number;
    fit: number;
    relationship: number;
    size: number;
  };
}

export interface TargetCompany {
  id: string;
  name: string;
  industry: string;
  employees: number;
  annualRevenue: number; // 억원
  renewableGoal: string;
  contactName: string;
  contactTitle: string;
  stage: "콜드" | "웜" | "핫" | "협상";
  nextAction: string;
  dueDate: string;
}
