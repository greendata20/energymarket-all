import {
  Zap, Leaf, BarChart2, Sun, FileText, Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { KpiCard } from "../../components/ui/KpiCard";
import { signalCards } from "../../data/commandCenter";

const iconMap: Record<string, LucideIcon> = {
  Zap, Leaf, BarChart2, Sun, FileText, Building2,
};

export function SignalCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {signalCards.map((card) => (
        <KpiCard
          key={card.id}
          label={card.label}
          value={card.value}
          unit={card.unit}
          trend={card.trend}
          description={card.description}
          Icon={iconMap[card.icon] ?? Zap}
        />
      ))}
    </div>
  );
}
