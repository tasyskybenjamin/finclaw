import { useMemo, useState } from "react";
import type { LiveTag, PageKey } from "../../mocks/types";
import { liveItems } from "../../mocks/data";
import { LiveStreamItem } from "../../components/live/LiveStreamItem";

const filters: Array<{ label: string; value: "all" | LiveTag }> = [
  { label: "全部", value: "all" },
  { label: "宏观", value: "macro" },
  { label: "公司", value: "company" },
  { label: "政策", value: "policy" },
];

interface LiveFeedPageProps {
  onNavigate: (page: PageKey) => void;
}

export function LiveFeedPage({ onNavigate }: LiveFeedPageProps) {
  const [filter, setFilter] = useState<"all" | LiveTag>("all");
  const [count, setCount] = useState(4);

  const rows = useMemo(
    () =>
      liveItems
        .filter((item) => filter === "all" || item.tag === filter)
        .slice(0, count),
    [count, filter],
  );

  return (
    <div className="page-grid">
      <section className="card">
        <div className="card-header">
          <h3 className="card-title">实时快讯流</h3>
          <div className="toolbar">
            {filters.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`chip ${filter === option.value ? "active" : ""}`}
                onClick={() => {
                  setFilter(option.value);
                  setCount(4);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="card-body">
          <div className="flow">
            {rows.map((row) => (
              <LiveStreamItem key={`${row.time}-${row.title}`} item={row} onNavigate={onNavigate} />
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setCount((prev) => Math.min(prev + 2, liveItems.length))}
            >
              加载更多（模拟）
            </button>
          </div>
        </div>
      </section>

      <aside className="card">
        <div className="card-header">
          <h3 className="card-title">风险提示</h3>
        </div>
        <div className="card-body">
          <div className="list">
            <article className="item">
              <h4>美元指数短线走强</h4>
              <p>对黄金、成长股估值构成短线压制。</p>
            </article>
            <article className="item">
              <h4>本周事件拥挤</h4>
              <p>非农与财报密集，建议提高仓位调整频率。</p>
            </article>
            <article className="item">
              <h4>跳转财经日历</h4>
              <p>
                <button type="button" className="link-btn" onClick={() => onNavigate("calendar")}>
                  添加重点事件监控
                </button>
              </p>
            </article>
          </div>
        </div>
      </aside>
    </div>
  );
}
