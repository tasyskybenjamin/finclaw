import { useMemo, useState } from "react";
import type { NewsTag, PageKey, LiveTag } from "../../mocks/types";
import { newsItems, severityTextMap, liveItems } from "../../mocks/data";
import { NewsListItem } from "../../components/news/NewsListItem";
import { EventSeverityBadge } from "../../components/calendar/EventSeverityBadge";

// 主Tab选项
const tabs = [
  { id: "news", label: "要闻" },
  { id: "live", label: "快讯" },
];

// 要闻筛选
const filterOptions: Array<{ label: string; value: "all" | NewsTag }> = [
  { label: "全部", value: "all" },
  { label: "宏观", value: "macro" },
  { label: "科技", value: "tech" },
  { label: "财报", value: "earnings" },
];

// 快讯筛选
const liveFilterOptions: Array<{ label: string; value: "all" | LiveTag }> = [
  { label: "全部", value: "all" },
  { label: "宏观", value: "macro" },
  { label: "公司", value: "company" },
  { label: "政策", value: "policy" },
];

interface NewsHomePageProps {
  onNavigate: (page: PageKey) => void;
}

export function NewsHomePage({ onNavigate }: NewsHomePageProps) {
  const [activeTab, setActiveTab] = useState<"news" | "live">("news");
  const [filter, setFilter] = useState<"all" | NewsTag>("all");
  const [liveFilter, setLiveFilter] = useState<"all" | LiveTag>("all");

  const rows = useMemo(
    () => newsItems.filter((item) => filter === "all" || item.tag === filter),
    [filter],
  );

  const liveRows = useMemo(
    () => liveItems.filter((item) => liveFilter === "all" || item.tag === liveFilter),
    [liveFilter],
  );

  return (
    <div className="single-page">
      <section className="news-container">
        {/* 顶部Tab切换 */}
        <div className="content-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 要闻内容 */}
        {activeTab === "news" && (
          <>
            <div className="card-header">
              <h3 className="card-title">要闻与专题</h3>
              <div className="toolbar">
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`chip ${filter === option.value ? "active" : ""}`}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
        <div className="card-body">
          <article className="hero">
            <h2>美国 GDP 与 PCE 同日发布，利率路径预期再次分化</h2>
            <p>
              市场继续围绕“增长韧性 vs 通胀黏性”定价。债券收益率和科技成长板块波动放大，风险资产情绪短线切换。
            </p>
            <div className="meta">
              <span className="severity mid">{severityTextMap.mid}</span>
              <span>宏观组</span>
              <span>00:09</span>
            </div>
          </article>
          <div className="list" style={{ marginTop: 12 }}>
            {rows.map((row) => (
              <NewsListItem key={row.title} item={row} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
          </>
        )}

        {/* 快讯内容 */}
        {activeTab === "live" && (
          <>
            <div className="card-header">
              <h3 className="card-title">7x24小时快讯</h3>
              <div className="toolbar">
                {liveFilterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`chip ${liveFilter === option.value ? "active" : ""}`}
                  onClick={() => setLiveFilter(option.value)}
                >
                  {option.label}
                </button>
              ))}
              </div>
            </div>
            <div className="card-body">
              <div className="live-feed-list">
                {liveRows.map((row, index) => (
                  <article key={index} className="live-item">
                    <div className="live-time">{row.time}</div>
                    <div className="live-content">
                      <h4>{row.title}</h4>
                      <div className="live-meta">
                        <EventSeverityBadge level={row.level} />
                        <span className="chip">{row.tag}</span>
                      </div>
                    </div>
                  </article>
                ))}
                <div className="load-more">
                  <button type="button" className="btn ghost">加载更多</button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
