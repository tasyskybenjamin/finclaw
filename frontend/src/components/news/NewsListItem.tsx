import type { NewsItem, PageKey } from "../../mocks/types";
import { severityTextMap } from "../../mocks/data";

interface NewsListItemProps {
  item: NewsItem;
  onNavigate: (page: PageKey) => void;
}

export function NewsListItem({ item, onNavigate }: NewsListItemProps) {
  return (
    <article className="item">
      <h4>{item.title}</h4>
      <p className="item-meta">
        {item.source} · {item.time}
      </p>
      <div className="news-tags">
        <span className="chip">{item.tag}</span>

        {/* 风险等级标签 */}
        {item.riskLevel && (
          <span className={`chip risk-chip ${item.riskLevel}`}>
            {severityTextMap[item.riskLevel]}
          </span>
        )}

        {/* 行业分类标签 */}
        {item.industry?.map(industry => (
          <span key={industry} className="chip industry-chip">
            {industry}
          </span>
        ))}

        {/* 概念板块标签 */}
        {item.concept?.map(concept => (
          <span key={concept} className="chip concept-chip">
            {concept}
          </span>
        ))}

        {/* 相关标的标签 */}
        {item.relatedStocks?.map(stock => (
          <span key={stock} className="chip stock-chip">
            {stock}
          </span>
        ))}

        <button type="button" className="ai-analyze-tag" onClick={() => onNavigate("ai")}>
          ✨ AI 分析
        </button>
      </div>
    </article>
  );
}
