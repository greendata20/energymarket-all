import type { NewsArticle } from "../../types";
import { Badge } from "../../components/ui/Badge";
import { formatRelativeTime } from "../../lib/formatters";
import { cn } from "../../lib/utils";

const impactBorder: Record<string, string> = {
  high: "border-l-red-500",
  medium: "border-l-yellow-500",
  low: "border-l-gray-600",
};

const categoryVariant: Record<string, "blue" | "green" | "orange" | "purple" | "yellow"> = {
  "정책": "blue",
  "시장": "orange",
  "기술": "purple",
  "기업": "green",
  "ESG": "yellow",
};

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <div
      className={cn(
        "bg-surface-700 border border-surface-500 border-l-2 rounded-xl p-4 hover:bg-surface-600/40 transition-colors",
        impactBorder[article.impact]
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge variant={categoryVariant[article.category] ?? "default"}>
              {article.category}
            </Badge>
            <span className="text-xs text-gray-500">{article.source}</span>
            <span className="text-xs text-gray-600 ml-auto">
              {formatRelativeTime(article.publishedAt)}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-100 mb-1.5 leading-snug">
            {article.title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
            {article.summary}
          </p>
          <div className="flex flex-wrap gap-1 mt-2.5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-surface-600 text-gray-500 rounded px-1.5 py-0.5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
