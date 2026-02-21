import { opportunityScores } from "../../data/sales";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { cn } from "../../lib/utils";

function DotScale({ value, max = 100 }: { value: number; max?: number }) {
  const dots = 5;
  const filled = Math.round((value / max) * dots);
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: dots }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-2 h-2 rounded-full",
            i < filled ? "bg-green-500" : "bg-surface-500"
          )}
        />
      ))}
    </div>
  );
}

export function OpportunityTable() {
  const sorted = [...opportunityScores].sort((a, b) => b.score - a.score);

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="영업 기회 점수"
        subtitle="종합 기회 점수 기준 정렬"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-500">
              <th className="py-2 px-3 text-left text-xs text-gray-400">순위</th>
              <th className="py-2 px-3 text-left text-xs text-gray-400">기업</th>
              <th className="py-2 px-3 text-left text-xs text-gray-400">업종</th>
              <th className="py-2 px-3 text-right text-xs text-gray-400">에너지 수요</th>
              <th className="py-2 px-3 text-center text-xs text-gray-400">긴급도</th>
              <th className="py-2 px-3 text-center text-xs text-gray-400">예산</th>
              <th className="py-2 px-3 text-center text-xs text-gray-400">적합도</th>
              <th className="py-2 px-3 text-center text-xs text-gray-400">관계</th>
              <th className="py-2 px-3 text-right text-xs text-gray-400">종합점수</th>
              <th className="py-2 px-3 text-left text-xs text-gray-400">타임라인</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item, idx) => (
              <tr
                key={item.id}
                className="border-b border-surface-500/50 hover:bg-surface-600/30 transition-colors"
              >
                <td className="py-2.5 px-3 text-gray-600 text-xs">{idx + 1}</td>
                <td className="py-2.5 px-3">
                  <p className="text-gray-200 font-medium">{item.company}</p>
                  <p className="text-xs text-gray-500">{item.region}</p>
                </td>
                <td className="py-2.5 px-3 text-gray-400 text-xs">{item.industry}</td>
                <td className="py-2.5 px-3 text-right text-gray-300 text-xs tabular-nums">
                  {item.energyDemand.toLocaleString("ko-KR")} GWh
                </td>
                <td className="py-2.5 px-3"><DotScale value={item.factors.urgency} /></td>
                <td className="py-2.5 px-3"><DotScale value={item.factors.budget} /></td>
                <td className="py-2.5 px-3"><DotScale value={item.factors.fit} /></td>
                <td className="py-2.5 px-3"><DotScale value={item.factors.relationship} /></td>
                <td className="py-2.5 px-3 text-right">
                  <span
                    className={cn(
                      "font-bold text-sm tabular-nums",
                      item.score >= 90 ? "text-green-400" :
                      item.score >= 75 ? "text-yellow-400" : "text-orange-400"
                    )}
                  >
                    {item.score}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-gray-500 text-xs">{item.timeline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
