import type { CalendarEvent, LiveItem, NewsItem, Severity } from "./types";

export const marketTicker = [
  { name: "上证", value: "+0.78%", trend: "good" },
  { name: "恒生", value: "-0.22%", trend: "bad" },
  { name: "创业板指", value: "+2.15%", trend: "good" },
  { name: "沪深300", value: "+1.32%", trend: "good" },
  { name: "道琼斯", value: "+0.89%", trend: "good" },
  { name: "纳指", value: "+1.06%", trend: "good" },
  { name: "标普500", value: "+1.02%", trend: "good" },
  { name: "富时A50", value: "+0.67%", trend: "good" },
  { name: "日经225", value: "-0.45%", trend: "bad" },
  { name: "韩国综合", value: "+0.93%", trend: "good" },
  { name: "黄金现货", value: "-0.35%", trend: "bad" },
  { name: "白银现货", value: "+1.28%", trend: "good" },
  { name: "WTI原油", value: "-0.31%", trend: "bad" },
  { name: "布伦特原油", value: "-0.47%", trend: "bad" },
  { name: "LME铜", value: "+0.76%", trend: "good" },
  { name: "比特币", value: "+3.21%", trend: "good" },
  { name: "以太坊", value: "+2.85%", trend: "good" },
];

export const newsItems: NewsItem[] = [
  {
    title: "礼来上调全年营收指引，GLP-1 销售延续高增",
    source: "财报",
    time: "00:03",
    tag: "earnings",
    industry: ["医药生物", "消费"],
    concept: ["GLP-1", "创新药"],
    riskLevel: "mid",
    relatedStocks: ["LLY", "恒瑞医药", "信达生物"]
  },
  {
    title: "四大云厂商同步提高资本开支，算力与电力链条再受关注",
    source: "科技",
    time: "23:56",
    tag: "tech",
    industry: ["计算机", "通信", "电力"],
    concept: ["AI算力", "数据中心", "液冷"],
    riskLevel: "high",
    relatedStocks: ["NVDA", "AMD", "中科曙光", "浪潮信息"]
  },
  {
    title: "欧洲央行按兵不动，市场押注下半年宽松窗口",
    source: "宏观",
    time: "23:48",
    tag: "macro",
    industry: ["大金融", "周期"],
    concept: ["降息", "人民币升值"],
    riskLevel: "high",
    relatedStocks: ["EUR/USD", "招商银行", "东方雨虹"]
  },
  {
    title: "日本外汇干预传闻再起，日元波动率抬升",
    source: "宏观",
    time: "23:30",
    tag: "macro",
    industry: ["金融", "出口链"],
    concept: ["外汇", "出口"],
    riskLevel: "mid",
    relatedStocks: ["USD/JPY", "纺织制造"]
  },
];

export const liveItems: LiveItem[] = [
  { time: "00:20", title: "美国 3 月核心 PCE 同比 3.2%，符合市场预期", tag: "macro", level: "mid" },
  { time: "00:15", title: "礼来 Q1 收入同比大幅增长并上调指引", tag: "company", level: "high" },
  { time: "00:11", title: "日本外汇干预传闻带动日元快速拉升", tag: "policy", level: "high" },
  { time: "00:07", title: "四大云厂商资本开支预期上修", tag: "company", level: "mid" },
  { time: "00:02", title: "欧洲央行维持利率不变", tag: "macro", level: "mid" },
  { time: "23:54", title: "北水净买入维持高抛低吸节奏", tag: "policy", level: "low" },
];

export const calendarEvents: CalendarEvent[] = [
  { market: "us", time: "20:30", title: "美国非农就业数据", level: "high", summary: "高于预期将抬升美债收益率，压制成长板块估值。" },
  { market: "us", time: "22:00", title: "ISM 制造业 PMI", level: "mid", summary: "与库存周期共振时，工业与大宗链条波动加大。" },
  { market: "hk", time: "16:30", title: "港股通资金流向统计", level: "low", summary: "反映短线情绪和资金偏好，对热门板块有边际影响。" },
  { market: "cn", time: "09:30", title: "中国制造业 PMI", level: "high", summary: "直接影响顺周期资产定价和政策预期。" },
];

export const severityTextMap: Record<Severity, string> = {
  high: "高影响",
  mid: "中影响",
  low: "低影响",
};
