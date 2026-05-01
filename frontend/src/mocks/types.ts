export type PageKey =
  | "subscribe"
  | "news"
  | "calendar"
  | "globalIndex"
  | "stockDetail"
  | "live"
  | "ai";

/** 左侧主导航 */
export type SidebarKey = "new-session" | "discover" | "strategy" | "tasks" | "connect";

export type NewsTag = "macro" | "tech" | "earnings";
export type LiveTag = "macro" | "company" | "policy";
export type Market = "us" | "hk" | "cn";
export type Severity = "high" | "mid" | "low";

export interface NewsItem {
  title: string;
  source: string;
  time: string;
  tag: NewsTag;
  industry?: string[]; // 行业分类标签
  concept?: string[]; // 概念板块标签
  riskLevel?: Severity; // 风险等级
  relatedStocks?: string[]; // 相关标的
}

export interface LiveItem {
  time: string;
  title: string;
  tag: LiveTag;
  level: Severity;
}

export interface CalendarEvent {
  market: Market;
  time: string;
  title: string;
  level: Severity;
  summary: string;
}
