import { useState } from "react";

interface ChannelItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  connected: boolean;
}

const initialChannels: ChannelItem[] = [
  {
    id: "wechat",
    name: "微信",
    description: "连接微信后，可接收提醒、任务和研究结论。新连接将自动解绑旧连接。",
    icon: "🔴",
    connected: true,
  },
  {
    id: "feishu",
    name: "飞书",
    description: "连接后可直接在飞书中与 finclaw 对话。",
    icon: "🟦",
    connected: false,
  },
  {
    id: "dingtalk",
    name: "钉钉",
    description: "连接后可直接在钉钉中与 finclaw 对话。",
    icon: "🪽",
    connected: false,
  },
  {
    id: "wecom",
    name: "企业微信",
    description: "连接后可直接在企微中与 finclaw 对话。",
    icon: "💬",
    connected: false,
  },
  {
    id: "qq",
    name: "QQ",
    description: "Connect QQ Bot so users can talk to finclaw directly in QQ.",
    icon: "🐧",
    connected: false,
  },
];

export function ConnectPage() {
  const [channels, setChannels] = useState<ChannelItem[]>(initialChannels);

  const handleConnect = (id: string) => {
    setChannels((prev) =>
      prev.map((item) => (item.id === id ? { ...item, connected: true } : item))
    );
  };

  return (
    <div className="connect-page">
      <section className="connect-board">
        <div className="connect-board-header">
          <span className="connect-label">连接</span>
        </div>

        <div className="connect-panel">
          <h2>可用通讯渠道</h2>
          <p>优先连接消息渠道，让你能随时呼叫你的龙虾。</p>

          <div className="connect-grid">
            {channels.map((channel) => (
              <article className="connect-card" key={channel.id}>
                <div className="connect-card-top">
                  <div className="connect-icon" aria-hidden="true">
                    {channel.icon}
                  </div>
                  <span className={`connect-status ${channel.connected ? "connected" : ""}`}>
                    {channel.connected ? "已连接" : "未连接"}
                  </span>
                </div>

                <h3>{channel.name}</h3>
                <p>{channel.description}</p>

                <button type="button" onClick={() => handleConnect(channel.id)}>
                  连接
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
