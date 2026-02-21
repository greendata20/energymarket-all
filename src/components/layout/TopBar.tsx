import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Calendar } from "lucide-react";

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export function TopBar({ title, subtitle }: TopBarProps) {
  const today = format(new Date(), "yyyy년 MM월 dd일 (EEEE)", { locale: ko });

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-surface-500 bg-surface-800/50 shrink-0">
      <div>
        <h1 className="text-lg font-bold text-gray-100">{title}</h1>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Calendar className="w-3.5 h-3.5" />
        <span>{today}</span>
      </div>
    </div>
  );
}
