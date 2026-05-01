import { severityTextMap } from "../../mocks/data";
import type { LiveItem, PageKey } from "../../mocks/types";

interface LiveStreamItemProps {
  item: LiveItem;
  onNavigate: (page: PageKey) => void;
}

export function LiveStreamItem({ item, onNavigate }: LiveStreamItemProps) {
  return (
    <article className="flow-item">
      <div className="time">{item.time}</div>
      <h5>{item.title}</h5>
      <div className="meta">
        <span className={`severity ${item.level}`}>{severityTextMap[item.level]}</span>
        <span className="chip">{item.tag}</span>
        <button type="button" className="link-btn" onClick={() => onNavigate("ai")}>
          AI 解读
        </button>
      </div>
    </article>
  );
}
