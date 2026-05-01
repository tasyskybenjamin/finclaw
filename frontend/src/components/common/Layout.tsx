import type { ReactNode } from "react";
import type { PageKey, SidebarKey } from "../../mocks/types";

interface LayoutProps {
  page: PageKey;
  onNavigate: (page: PageKey) => void;
  sidebar: SidebarKey;
  onSidebarChange: (key: SidebarKey) => void;
  children: ReactNode;
}

const navItems: Array<{ key: PageKey; label: string }> = [
  { key: "subscribe", label: "Stock Market" },
  { key: "news", label: "资讯" },
  { key: "calendar", label: "日历" },
];

const sidebarMenu: Array<{ id: SidebarKey; label: string }> = [
  { id: "new-session", label: "新会话" },
  { id: "discover", label: "发现" },
  { id: "strategy", label: "策略" },
  { id: "tasks", label: "任务" },
  { id: "connect", label: "连接" },
];

function titleForSidebar(sidebar: SidebarKey, page: PageKey): string {
  if (sidebar === "new-session") return "新会话";
  if (sidebar === "strategy") return "策略";
  if (sidebar === "tasks") return "任务";
  if (sidebar === "connect") return "连接";
  return navItems.find((item) => item.key === page)?.label ?? "发现";
}

export function Layout({ page, onNavigate, sidebar, onSidebarChange, children }: LayoutProps) {
  const isNewSession = sidebar === "new-session";
  const showSubNav = sidebar === "discover";

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            fin<span>claw</span>
          </div>
        </div>
        <div className="sidebar-menu">
          {sidebarMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sidebar-item ${sidebar === item.id ? "active" : ""}`}
              onClick={() => onSidebarChange(item.id)}
            >
              <span className="item-label">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div className="page-title">{titleForSidebar(sidebar, page)}</div>
          <div className="top-actions" />
        </header>

        {showSubNav ? (
          <nav className="nav">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                className={page === item.key ? "active" : ""}
                onClick={() => onNavigate(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        ) : null}

        <main className={`content ${isNewSession ? "content--flush" : ""}`}>{children}</main>
      </div>
    </div>
  );
}
