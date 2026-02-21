import { opportunityItems } from "../../data/commandCenter";
import { Badge } from "../../components/ui/Badge";
import { cn } from "../../lib/utils";

type BadgeVariant = "green" | "blue" | "yellow" | "orange" | "purple" | "red" | "default";

const stageVariant: Record<string, BadgeVariant> = {
  "발굴": "default",
  "검토": "blue",
  "협의": "yellow",
  "계약": "green",
};

const typeVariant: Record<string, BadgeVariant> = {
  "태양광": "orange",
  "ESS": "blue",
  "PPA": "purple",
  "REC": "green",
};

export function OpportunityRadar() {
  const sorted = [...opportunityItems].sort((a, b) => b.score - a.score);

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">기회 레이더</h2>
          <p className="text-xs text-gray-500">점수 기준 정렬</p>
        </div>
        <span className="text-xs text-gray-500">{sorted.length}건</span>
      </div>
      <div className="space-y-2">
        {sorted.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-surface-600/40 transition-colors"
          >
            <span className="text-xs text-gray-600 w-4 shrink-0">{idx + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-200 truncate">{item.name}</span>
                <Badge variant={typeVariant[item.type] ?? "default"} className="shrink-0">
                  {item.type}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{item.region}</span>
                {item.capacity > 0 && (
                  <span className="text-xs text-gray-500">{item.capacity}MW</span>
                )}
                <Badge variant={stageVariant[item.stage] ?? "default"}>
                  {item.stage}
                </Badge>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-sm font-bold text-green-400">{item.score}</div>
              <div className="w-16 h-1.5 bg-surface-500 rounded-full mt-1 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full",
                    item.score >= 90 ? "bg-green-500" :
                    item.score >= 75 ? "bg-yellow-500" : "bg-orange-500"
                  )}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
