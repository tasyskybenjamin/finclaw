import { useState } from "react";
import type { PageKey } from "../../mocks/types";
import { AnswerCard } from "../../components/ai/AnswerCard";

const templates = [
  "今夜财报超预期公司里，哪些是中期基本面改善而非一次性因素？",
  "如果本周核心通胀再次超预期，哪些资产更容易受冲击？",
  "请按风险等级给出未来48小时重点跟踪事件。",
];

interface AISearchPageProps {
  onNavigate: (page: PageKey) => void;
}

export function AISearchPage({ onNavigate }: AISearchPageProps) {
  const [query, setQuery] = useState(
    "帮我总结今天美国宏观数据对科技成长股的影响，并给出明日观察要点。",
  );
  const [answer, setAnswer] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);

  return (
    <div className="page-grid">
      <section className="card">
        <div className="card-header">
          <h3 className="card-title">自然语言投资问题</h3>
          <span className="chip">P1 占位能力</span>
        </div>
        <div className="card-body">
          <textarea className="input" value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="toolbar" style={{ marginTop: 10 }}>
            {templates.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${activeTemplate === item ? "active" : ""}`}
                onClick={() => {
                  setQuery(item);
                  setActiveTemplate(item);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="toolbar" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn"
              onClick={() => setAnswer(query.trim() ? query : null)}
            >
              生成结构化回答
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setQuery("");
                setAnswer(null);
                setActiveTemplate(null);
              }}
            >
              清空
            </button>
          </div>
          {answer ? (
            <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
              <AnswerCard title="结论">
                当前风险偏好受利率预期和财报分化共同驱动，成长股短线波动上升但结构性机会仍在。
              </AnswerCard>
              <AnswerCard title="依据">
                1) 核心通胀粘性仍在；2) 龙头科技资本开支预期上调；3)
                资金在高确定性现金流和高弹性主题间切换。
              </AnswerCard>
              <AnswerCard title="相关标的（占位）">
                云计算基础设施、电力设备、高端制造链条。输入问题：{answer}
              </AnswerCard>
            </div>
          ) : null}
        </div>
      </section>

      <aside className="card">
        <div className="card-header">
          <h3 className="card-title">最近查询</h3>
        </div>
        <div className="card-body">
          <div className="list">
            <article className="item">
              <h4>Q：PCE 符合预期为何成长股仍波动？</h4>
              <p>查看回答</p>
            </article>
            <article className="item">
              <h4>Q：日元干预对港股资金有何外溢影响？</h4>
              <p>查看回答</p>
            </article>
            <article className="item">
              <h4>回跳资讯与快讯</h4>
              <p>
                <button type="button" className="link-btn" onClick={() => onNavigate("news")}>
                  资讯
                </button>
                {" · "}
                <button type="button" className="link-btn" onClick={() => onNavigate("live")}>
                  快讯
                </button>
              </p>
            </article>
          </div>
        </div>
      </aside>
    </div>
  );
}
