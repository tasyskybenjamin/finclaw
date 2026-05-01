import { useMemo, useState } from "react";
import { calendarEvents } from "../../mocks/data";
import type { Market, PageKey } from "../../mocks/types";
import { EventSeverityBadge } from "../../components/calendar/EventSeverityBadge";

const markets: Array<{ label: string; value: "all" | Market }> = [
  { label: "全部市场", value: "all" },
  { label: "美股", value: "us" },
  { label: "港股", value: "hk" },
  { label: "A股", value: "cn" },
];

// 事件类型筛选
const eventTypes = [
  { label: "经济数据", value: "data" },
  { label: "事件", value: "event" },
  { label: "新股", value: "ipo" },
  { label: "调息", value: "rate" },
  { label: "休市", value: "holiday" },
];

// 时间范围筛选
const timeRanges = [
  { label: "今天往后", value: "today" },
  { label: "本周", value: "week" },
  { label: "本月", value: "month" },
];

// 国家/地区筛选
const countryOptions = [
  { label: "全部", value: "all" },
  { label: "中国", value: "cn" },
  { label: "美国", value: "us" },
  { label: "欧元区", value: "eu" },
  { label: "日本", value: "jp" },
];

// 重要性筛选
const importanceOptions = [
  { label: "全部", value: "all" },
  { label: "高", value: "high" },
  { label: "中", value: "mid" },
  { label: "低", value: "low" },
];

interface CalendarPageProps {
  onNavigate: (page: PageKey) => void;
}

export function CalendarPage({ onNavigate }: CalendarPageProps) {
  const [market, setMarket] = useState<"all" | Market>("all");
  const [activeEvent, setActiveEvent] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState("data");
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedImportance, setSelectedImportance] = useState("all");
  const [startDate, setStartDate] = useState("2026/05/01");
  const [endDate, setEndDate] = useState("");

  const rows = useMemo(
    () => calendarEvents.filter((item) => market === "all" || item.market === market),
    [market],
  );

  const picked = activeEvent === null ? null : calendarEvents[activeEvent];

  return (
    <>
      <div className="page-grid">
        <section className="card">
          {/* 筛选栏 */}
          <div className="filter-bar">
            {/* 事件类型筛选 */}
            <div className="filter-group">
              {eventTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  className={`chip ${selectedType === type.value ? "active" : ""}`}
                  onClick={() => setSelectedType(type.value)}
                >
                  {type.label}
                </button>
              ))}
            </div>

            {/* 日期选择 */}
            <div className="filter-group date-picker-group">
              <input
                type="text"
                className="date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <span className="date-arrow">→</span>
              <input
                type="text"
                className="date-input"
                placeholder="结束时间"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <button className="calendar-icon-btn" title="选择日期">
                📅
              </button>
            </div>

            {/* 时间范围快捷选择 */}
            <div className="filter-group">
              {timeRanges.map((range) => (
                <button
                  key={range.value}
                  type="button"
                  className={`chip ${selectedTimeRange === range.value ? "active" : ""}`}
                  onClick={() => setSelectedTimeRange(range.value)}
                >
                  {range.label}
                </button>
              ))}
            </div>

            {/* 下拉筛选 */}
            <div className="filter-group">
              <select
                className="filter-select"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
              >
                {countryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={selectedImportance}
                onChange={(e) => setSelectedImportance(e.target.value)}
              >
                {importanceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 数据总数 */}
            <div className="filter-total">
              共 {rows.length} 条
            </div>
          </div>

          <div className="card-header">
            <h3 className="card-title">财经事件列表</h3>
            <div className="toolbar">
              {markets.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`chip ${market === option.value ? "active" : ""}`}
                  onClick={() => setMarket(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div className="card-body">
            <div className="list">
              {rows.map((row) => {
                const eventIndex = calendarEvents.findIndex((event) => event.title === row.title);
                return (
                  <article key={row.title} className="item">
                    <h4>
                      {row.time} · {row.title}
                    </h4>
                    <p>{row.summary}</p>
                    <div className="meta">
                      <EventSeverityBadge level={row.level} />
                      <span className="chip">{row.market.toUpperCase()}</span>
                      <button type="button" className="btn ghost" onClick={() => setActiveEvent(eventIndex)}>
                        查看详情
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="card">
          <div className="card-header">
            <h3 className="card-title">今日重点观察</h3>
          </div>
          <div className="card-body">
            <div className="list">
              <article className="item">
                <h4>20:30 美国非农就业（预告）</h4>
                <p>关注失业率与工资增速分项，可能影响降息预期。</p>
              </article>
              <article className="item">
                <h4>22:00 ISM 制造业指数</h4>
                <p>制造业景气若回升，将强化“增长韧性”叙事。</p>
              </article>
              <article className="item">
                <h4>AI 快速解读</h4>
                <p>
                  <button type="button" className="link-btn" onClick={() => onNavigate("ai")}>
                    自动生成事件影响分析
                  </button>
                </p>
              </article>
            </div>
          </div>
        </aside>
      </div>

      {picked ? (
        <div className="dialog-overlay" onClick={() => setActiveEvent(null)}>
          <section className="card dialog" onClick={(event) => event.stopPropagation()}>
            <div className="card-header">
              <h3 className="card-title">
                {picked.time} · {picked.title}
              </h3>
              <button type="button" className="btn ghost" onClick={() => setActiveEvent(null)}>
                关闭
              </button>
            </div>
            <div className="card-body">
              <p>{picked.summary}</p>
              <p style={{ marginTop: 10, color: "var(--muted)" }}>
                建议动作：加入观察清单，并在 30 分钟后回看资产波动。
              </p>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
