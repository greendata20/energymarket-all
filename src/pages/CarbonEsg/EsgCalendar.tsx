import { esgEvents } from "../../data/carbonEsg";
import { Badge } from "../../components/ui/Badge";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { formatDate } from "../../lib/formatters";
import { cn } from "../../lib/utils";
import type { EsgEvent } from "../../types";

type BadgeVariant = "green" | "blue" | "yellow" | "red" | "purple" | "orange" | "default";

const categoryVariant: Record<string, BadgeVariant> = {
  "공시": "blue",
  "인증": "green",
  "평가": "purple",
  "규제": "red",
  "협약": "yellow",
};

const impactDot: Record<string, string> = {
  high: "bg-red-500",
  medium: "bg-yellow-500",
  low: "bg-gray-500",
};

const sortedEvents = [...esgEvents].sort(
  (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
);

export function EsgCalendar() {
  const now = new Date("2026-02-21");

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader
        title="ESG 일정 캘린더"
        subtitle="공시·인증·규제 주요 이벤트"
      />
      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {sortedEvents.map((event: EsgEvent) => {
          const isPast = new Date(event.date) < now;
          return (
            <div
              key={event.id}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg",
                isPast ? "opacity-50 bg-surface-600/30" : "bg-surface-600/50 hover:bg-surface-600"
              )}
            >
              <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", impactDot[event.impact])} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2 flex-wrap">
                  <span className="text-sm text-gray-200 flex-1">{event.title}</span>
                  <Badge variant={categoryVariant[event.category] ?? "default"}>
                    {event.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-gray-500">{formatDate(event.date)}</span>
                  <span className="text-xs text-gray-600">{event.organization}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
