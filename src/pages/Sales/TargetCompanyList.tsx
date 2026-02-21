import { targetCompanies } from "../../data/sales";
import { Badge } from "../../components/ui/Badge";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { formatDate } from "../../lib/formatters";
import { cn } from "../../lib/utils";
import type { TargetCompany } from "../../types";

type BadgeVariant = "default" | "green" | "blue" | "yellow" | "red" | "purple" | "orange";

const stageVariant: Record<string, BadgeVariant> = {
  "콜드": "default",
  "웜": "blue",
  "핫": "yellow",
  "협상": "green",
};

export function TargetCompanyList() {
  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="주요 타겟 기업"
        subtitle="영업 파이프라인 — Top 8"
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {targetCompanies.map((company: TargetCompany) => (
          <div
            key={company.id}
            className="bg-surface-600 rounded-xl p-4 hover:bg-surface-500/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold text-gray-100">{company.name}</h3>
                <p className="text-xs text-gray-500">{company.industry}</p>
              </div>
              <Badge variant={stageVariant[company.stage] ?? "default"}>
                {company.stage}
              </Badge>
            </div>

            <div className="text-xs text-gray-400 mb-2">
              <span>RE100 목표: </span>
              <span className="text-green-400">{company.renewableGoal}</span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mb-3">
              <div className="text-gray-500">임직원</div>
              <div className="text-gray-300 tabular-nums">{company.employees.toLocaleString("ko-KR")}명</div>
              <div className="text-gray-500">연간매출</div>
              <div className="text-gray-300 tabular-nums">{(company.annualRevenue / 10000).toFixed(0)}조원</div>
              <div className="text-gray-500">담당자</div>
              <div className="text-gray-300">{company.contactName} {company.contactTitle}</div>
            </div>

            <div className="border-t border-surface-500 pt-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-600">다음 액션</p>
                <p className="text-xs text-gray-300">{company.nextAction}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-600">기한</p>
                <p className={cn(
                  "text-xs tabular-nums",
                  new Date(company.dueDate) < new Date("2026-02-21") ? "text-red-400" : "text-gray-400"
                )}>
                  {formatDate(company.dueDate)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
