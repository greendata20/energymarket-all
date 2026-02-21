import { useState } from "react";
import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { NewsFilters } from "./NewsFilters";
import { NewsCard } from "./NewsCard";
import { EmptyState } from "../../components/ui/EmptyState";
import { newsArticles } from "../../data/news";
import type { NewsArticle } from "../../types";

export function News() {
  const [category, setCategory] = useState<NewsArticle["category"] | "전체">("전체");
  const [impact, setImpact] = useState<NewsArticle["impact"] | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = newsArticles.filter((article) => {
    if (category !== "전체" && article.category !== category) return false;
    if (impact !== "all" && article.impact !== impact) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !article.title.toLowerCase().includes(q) &&
        !article.summary.toLowerCase().includes(q) &&
        !article.tags.some((t) => t.toLowerCase().includes(q))
      ) return false;
    }
    return true;
  });

  return (
    <>
      <TopBar title="News & Intelligence" subtitle="에너지 시장 뉴스 및 정보 인텔리전스" />
      <PageWrapper>
        <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-100">뉴스 피드</h2>
              <p className="text-xs text-gray-500">{filtered.length}개 기사</p>
            </div>
          </div>
          <NewsFilters
            category={category}
            impact={impact}
            search={search}
            onCategoryChange={setCategory}
            onImpactChange={setImpact}
            onSearchChange={setSearch}
          />
          <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-3">
            {filtered.length > 0
              ? filtered.map((article) => <NewsCard key={article.id} article={article} />)
              : <div className="col-span-2"><EmptyState /></div>}
          </div>
        </div>
      </PageWrapper>
    </>
  );
}
