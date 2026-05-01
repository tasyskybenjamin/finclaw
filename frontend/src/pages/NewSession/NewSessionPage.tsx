import { useState } from "react";

export function NewSessionPage() {
  const [input, setInput] = useState("");
  const [model, setModel] = useState("轻量版");

  return (
    <div className="new-session-page">
      <div className="new-session-center">
        <h1 className="new-session-headline">用 AI做分析、学炒股</h1>

        <div className="new-session-composer">
          <textarea
            className="new-session-input"
            placeholder="有问必答"
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="new-session-composer-footer">
            <button type="button" className="new-session-attach" aria-label="添加附件">
              +
            </button>
            <div className="new-session-composer-actions">
              <select
                className="new-session-model-select"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                aria-label="模型版本"
              >
                <option value="轻量版">轻量版</option>
                <option value="标准版">标准版</option>
              </select>
              <button type="button" className="new-session-send" aria-label="发送">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v13M12 5l5 5M12 5l-5 5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
