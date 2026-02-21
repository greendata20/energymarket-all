import { Search } from "lucide-react";
import { cn } from "../../lib/utils";
import type { NewsArticle } from "../../types";

const CATEGORIES: Array<NewsArticle["category"] | "전체"> = [
  "전체", "정책", "시장", "기술", "기업", "ESG",
];

const IMPACTS: Array<{ label: string; value: NewsArticle["impact"] | "all" }> = [
  { label: "전체 중요도", value: "all" },
  { label: "높음", value: "high" },
  { label: "보통", value: "medium" },
  { label: "낮음", value: "low" },
];

interface NewsFiltersProps {
  category: NewsArticle["category"] | "전체";
  impact: NewsArticle["impact"] | "all";
  search: string;
  onCategoryChange: (cat: NewsArticle["category"] | "전체") => void;
  onImpactChange: (impact: NewsArticle["impact"] | "all") => void;
  onSearchChange: (q: string) => void;
}

export function NewsFilters({
  category,
  impact,
  search,
  onCategoryChange,
  onImpactChange,
  onSearchChange,
}: NewsFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Category pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors",
              category === cat
                ? "bg-green-500 text-black"
                : "bg-surface-600 text-gray-400 hover:text-gray-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex gap-2 sm:ml-auto">
        {/* Impact dropdown */}
        <select
          value={impact}
          onChange={(e) => onImpactChange(e.target.value as NewsArticle["impact"] | "all")}
          className="bg-surface-600 text-gray-300 text-xs rounded-lg px-2.5 py-1.5 border border-surface-500 focus:outline-none focus:border-green-500"
        >
          {IMPACTS.map((i) => (
            <option key={i.value} value={i.value}>{i.label}</option>
          ))}
        </select>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
          <input
            type="text"
            placeholder="검색..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-surface-600 text-gray-300 text-xs rounded-lg pl-7 pr-3 py-1.5 border border-surface-500 focus:outline-none focus:border-green-500 w-36"
          />
        </div>
      </div>
    </div>
  );
}
