import { useState, useMemo } from "react";
import "./App.css";
import { Layout } from "./components/common/Layout";
import { NewsHomePage } from "./pages/NewsHome/NewsHomePage";
import { CalendarPage } from "./pages/Calendar/CalendarPage";
import { NewSessionPage } from "./pages/NewSession/NewSessionPage";
import { LiveFeedPage } from "./pages/LiveFeed/LiveFeedPage";
import { AISearchPage } from "./pages/AISearch/AISearchPage";
import { TasksPage } from "./pages/Tasks/TasksPage";
import { ConnectPage } from "./pages/Connect/ConnectPage";
import type { PageKey, SidebarKey } from "./mocks/types";

// 涨幅榜数据
const gainersList = [
  { name: "华辰AI泊车", code: "HC - NASDAQ", price: "$10.95", change: "+100.18%", trend: "good" },
  { name: "爱康集团", code: "AK - NASDAQ", price: "$48.96", change: "+88.38%", trend: "good" },
  { name: "安博医药", code: "AB - NASDAQ", price: "$29.49", change: "+63.83%", trend: "good" },
  { name: "启航控股", code: "QH - NASDAQ", price: "$0.7029", change: "+52.80%", trend: "good" },
  { name: "宽带通信", code: "KD - NASDAQ", price: "$36.81", change: "+52.11%", trend: "good" },
];

// 跌幅榜数据
const losersList = [
  { name: "某某医疗", code: "YL - NASDAQ", price: "$3.25", change: "-32.15%", trend: "bad" },
  { name: "某某教育", code: "JY - NYSE", price: "$1.12", change: "-28.76%", trend: "bad" },
  { name: "某某地产", code: "DC - HKEX", price: "$0.87", change: "-22.34%", trend: "bad" },
  { name: "某某科技", code: "KJ - NASDAQ", price: "$5.67", change: "-18.92%", trend: "bad" },
  { name: "某某零售", code: "LS - NYSE", price: "$2.45", change: "-12.56%", trend: "bad" },
];

// 成交活跃榜数据
const activeList = [
  { name: "特斯拉", code: "TSLA - NASDAQ", price: "$256.78", change: "+5.23%", trend: "good" },
  { name: "英伟达", code: "NVDA - NASDAQ", price: "$892.34", change: "+2.15%", trend: "good" },
  { name: "苹果", code: "AAPL - NASDAQ", price: "$192.45", change: "-0.78%", trend: "bad" },
  { name: "微软", code: "MSFT - NASDAQ", price: "$423.67", change: "+1.23%", trend: "good" },
  { name: "亚马逊", code: "AMZN - NASDAQ", price: "$178.23", change: "+0.56%", trend: "good" },
];

// 可搜索的股票池
const searchStockPool = [
  {
    id: 4,
    name: "比亚迪",
    code: "002594",
    price: "236.80",
    change: "-3.20",
    changePercent: "-1.33",
    trend: "bad",
    prevClose: "240.00",
    open: "239.50",
    dayRangeLow: "232.60",
    dayRangeHigh: "240.80",
    volume: "28.6亿",
    week52Low: "180.00",
    week52High: "300.00",
    updateTime: "2026-05-01 15:00:00"
  },
  {
    id: 5,
    name: "苹果公司",
    code: "AAPL",
    price: "192.72",
    change: "+2.15",
    changePercent: "+1.13",
    trend: "good",
    prevClose: "190.57",
    open: "191.00",
    dayRangeLow: "190.20",
    dayRangeHigh: "193.50",
    volume: "52.3亿",
    week52Low: "160.00",
    week52High: "210.00",
    updateTime: "2026-05-01 09:30:00"
  },
  {
    id: 6,
    name: "宁德时代",
    code: "300750",
    price: "186.30",
    change: "-5.70",
    changePercent: "-2.97",
    trend: "bad",
    prevClose: "192.00",
    open: "191.50",
    dayRangeLow: "185.20",
    dayRangeHigh: "192.80",
    volume: "45.2亿",
    week52Low: "150.00",
    week52High: "260.00",
    updateTime: "2026-05-01 15:00:00"
  },
  {
    id: 7,
    name: "标普500",
    code: "SPX",
    price: "7209.01",
    change: "+1.02%",
    changePercent: "+1.02",
    trend: "good",
    prevClose: "7136.27",
    open: "7140.50",
    dayRangeLow: "7120.30",
    dayRangeHigh: "7215.80",
    volume: "321.5亿",
    week52Low: "6500.00",
    week52High: "7300.00",
    updateTime: "2026-05-01 09:30:00"
  },
  {
    id: 8,
    name: "纳斯达克",
    code: "IXIC",
    price: "24892.31",
    change: "+0.89%",
    changePercent: "+0.89",
    trend: "good",
    prevClose: "24672.73",
    open: "24700.00",
    dayRangeLow: "24620.50",
    dayRangeHigh: "24920.80",
    volume: "285.7亿",
    week52Low: "21000.00",
    week52High: "25000.00",
    updateTime: "2026-05-01 09:30:00"
  },
  {
    id: 9,
    name: "道琼斯",
    code: "DJI",
    price: "49652.14",
    change: "+1.62%",
    changePercent: "+1.62",
    trend: "good",
    prevClose: "48862.85",
    open: "48900.00",
    dayRangeLow: "48762.93",
    dayRangeHigh: "49753.26",
    volume: "125.3亿",
    week52Low: "42000.00",
    week52High: "50000.00",
    updateTime: "2026-05-01 09:30:00"
  },
]

// 热门快速添加标的
const hotStocks = [
  { name: "标普500", code: "SPX", price: "7,209.01", change: "+1.02%", trend: "good" },
  { name: "道琼斯", code: "DJI", price: "49,652.14", change: "+1.62%", trend: "good" },
  { name: "纳斯达克", code: "IXIC", price: "24,892.31", change: "+0.89%", trend: "good" },
  { name: "罗素2000", code: "RUT", price: "2,799.91", change: "+2.21%", trend: "good" },
  { name: "VIX恐慌指数", code: "VIX", price: "16.85", change: "-0.24%", trend: "bad" },
]

function App() {
  const [sidebar, setSidebar] = useState<SidebarKey>("new-session");
  const [page, setPage] = useState<PageKey>("subscribe");

  const handleSidebarChange = (key: SidebarKey) => {
    setSidebar(key);
    if (key === "discover") {
      setPage("subscribe");
    }
  };
  // 详情页时间周期选中状态
  const [activePeriod, setActivePeriod] = useState(0);
  // 详情页榜单选中状态
  const [activeRankingTab, setActiveRankingTab] = useState(0);
  // 我的订阅列表，可动态添加
  const [followedStocks, setFollowedStocks] = useState([
    {
      id: 1,
      name: "贵州茅台",
      code: "600519",
      price: "1728.50",
      change: "28.50",
      changePercent: "1.68",
      trend: "good",
      prevClose: "1700.00",
      open: "1698.50",
      dayRangeLow: "1680.00",
      dayRangeHigh: "1732.50",
      volume: "7.23亿",
      week52Low: "1500.00",
      week52High: "1950.00",
      updateTime: "2026-05-01 15:00:00"
    },
    {
      id: 2,
      name: "腾讯控股",
      code: "00700",
      price: "348.40",
      change: "-6.20",
      changePercent: "-1.75",
      trend: "bad",
      prevClose: "354.60",
      open: "352.00",
      dayRangeLow: "345.20",
      dayRangeHigh: "356.80",
      volume: "25.6亿",
      week52Low: "280.00",
      week52High: "420.00",
      updateTime: "2026-05-01 16:00:00"
    },
    {
      id: 3,
      name: "英伟达",
      code: "NVDA",
      price: "892.34",
      change: "42.65",
      changePercent: "5.02",
      trend: "good",
      prevClose: "849.69",
      open: "852.30",
      dayRangeLow: "845.20",
      dayRangeHigh: "895.60",
      volume: "125.6亿",
      week52Low: "420.00",
      week52High: "950.00",
      updateTime: "2026-05-01 09:30:00"
    },
  ]);
  // 搜索关键词
  const [searchQuery, setSearchQuery] = useState("");

  type FollowedRow = (typeof followedStocks)[number];
  type SearchRow = (typeof searchStockPool)[number];
  type HotRow = (typeof hotStocks)[number];

  const [selectedStock, setSelectedStock] = useState<FollowedRow | null>(null);

  function toFollowRow(stock: SearchRow | HotRow): FollowedRow {
    if ("prevClose" in stock) {
      const s = stock;
      return {
        id: s.id,
        name: s.name,
        code: s.code,
        price: s.price,
        change: s.change,
        changePercent: s.changePercent,
        trend: s.trend,
        prevClose: s.prevClose,
        open: s.open,
        dayRangeLow: s.dayRangeLow,
        dayRangeHigh: s.dayRangeHigh,
        volume: s.volume,
        week52Low: s.week52Low,
        week52High: s.week52High,
        updateTime: s.updateTime,
      };
    }
    const h = stock;
    const price = h.price.replace(/,/g, "");
    return {
      id: Date.now(),
      name: h.name,
      code: h.code,
      price,
      change: h.change,
      changePercent: h.change.replace(/[^\d.+-]/g, "") || "0",
      trend: h.trend,
      prevClose: price,
      open: price,
      dayRangeLow: price,
      dayRangeHigh: price,
      volume: "—",
      week52Low: "—",
      week52High: "—",
      updateTime: "—",
    };
  }

  // 跳转到股票详情页
  const goToStockDetail = (stock: FollowedRow) => {
    setSelectedStock(stock);
    setPage("stockDetail");
  };

  // 添加到我的订阅
  const addToFollowed = (stock: SearchRow | HotRow) => {
    const row = toFollowRow(stock);
    const isAlreadyAdded = followedStocks.some((s) => s.code === row.code);
    if (!isAlreadyAdded) {
      setFollowedStocks([...followedStocks, row]);
      setSearchQuery("");
    }
  };

  // 搜索结果过滤
  const filteredSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return searchStockPool.filter(stock =>
      stock.name.toLowerCase().includes(query) ||
      stock.code.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <Layout
      page={page}
      onNavigate={setPage}
      sidebar={sidebar}
      onSidebarChange={handleSidebarChange}
    >
      {sidebar === "new-session" ? <NewSessionPage /> : null}

      {sidebar === "strategy" ? (
        <div className="shell-placeholder">
          <p className="shell-placeholder-title">策略</p>
          <p className="shell-placeholder-desc">该模块即将接入，请先用「发现」浏览行情与资讯。</p>
        </div>
      ) : null}
      {sidebar === "tasks" ? <TasksPage /> : null}
      {sidebar === "connect" ? <ConnectPage /> : null}

      {sidebar !== "discover" ? null : (
        <>
      {/* 我的订阅页 */}
      {page === "subscribe" ? (
        <div className="subscribe-page">
          {/* 搜索头部区域 */}
          <div className="search-section">
            <h1 className="search-title">Stock Market Intelligence Hub</h1>
            <p className="search-subtitle">
              搜索并添加关注的股票/指数，实时掌握行情动态、财报催化剂和机构级分析数据
            </p>
            {/* 搜索框 */}
            <div className="search-input-wrapper">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="输入股票代码或公司名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* 搜索结果下拉 */}
            {filteredSearchResults.length > 0 && (
              <div className="search-results">
                {filteredSearchResults.map((stock) => (
                  <div key={stock.id} className="search-result-item" onClick={() => addToFollowed(stock)}>
                    <div className="search-result-info">
                      <span className="search-result-name">{stock.name}</span>
                      <span className="search-result-code">{stock.code}</span>
                    </div>
                    <div className="search-result-price">
                      <span>{stock.price}</span>
                      <span className={`search-result-change ${stock.trend}`}>
                        {stock.trend === "good" ? "+" : ""}{stock.changePercent}%
                      </span>
                    </div>
                    <button className="add-btn">+ 添加</button>
                  </div>
                ))}
              </div>
            )}

            {/* 热门快速添加区 */}
            <div className="hot-stocks-container">
              <div className="hot-stocks-grid">
                {hotStocks.map((stock, idx) => (
                  <div key={idx} className="hot-stock-card" onClick={() => addToFollowed(stock)}>
                    <div className="hot-stock-header">
                      <span className="hot-stock-name">{stock.name}</span>
                      <span className={`hot-stock-change ${stock.trend}`}>
                        {stock.change}
                      </span>
                    </div>
                    <div className="hot-stock-price">{stock.price}</div>
                  </div>
                ))}
              </div>
              <button className="hot-more-btn" onClick={() => setPage("globalIndex")}>
                more →
              </button>
            </div>
          </div>

          {/* 我的订阅列表区域 */}
          <div className="my-subscribe-section">
            <div className="section-header">
              <h2 className="section-title">Stock Market</h2>
              <span className="chip active">共 {followedStocks.length} 只</span>
            </div>
            <div className="stock-list">
              {followedStocks.map((stock) => (
                <div key={stock.id} className="stock-item" onClick={() => goToStockDetail(stock)}>
                  <div className="stock-info">
                    <h4>{stock.name}</h4>
                    <span className="stock-code">{stock.code}</span>
                  </div>
                  <div className="stock-price">
                    <span className="price-text">{stock.price}</span>
                    <span className={`price-change ${stock.trend}`}>
                      {stock.trend === "good" ? "+" : ""}{stock.change}
                      ({stock.trend === "good" ? "+" : ""}{stock.changePercent}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* 资讯页 */}
      {page === "news" ? <NewsHomePage onNavigate={setPage} /> : null}

      {/* 日历页 */}
      {page === "calendar" ? <CalendarPage onNavigate={setPage} /> : null}

      {page === "live" ? <LiveFeedPage onNavigate={setPage} /> : null}

      {page === "ai" ? <AISearchPage onNavigate={setPage} /> : null}

      {/* 全球股指页 */}
      {page === "globalIndex" ? (
        <div className="single-page">
          <div className="index-container">
            {/* 内容区域，三列布局 */}
            <div className="index-grid">
              {/* 亚洲区 */}
              <div className="index-region">
                <h3 className="region-title">亚洲</h3>
                <table className="index-table">
                  <thead>
                    <tr>
                      <th>股指</th>
                      <th>状态</th>
                      <th>最新价</th>
                      <th>涨跌幅</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* 亚洲股指数据这里就省略了，保持原来的就行 */}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 个股详情页 */}
      {page === "stockDetail" && selectedStock ? (
        <div className="stock-detail-page">
          {/* 整体浅色容器 */}
          <div className="stock-detail-container">
            {/* 顶部路径导航 */}
            <div className="stock-breadcrumb">
              <span>首页</span>
              <span className="separator">{">"}</span>
              <span>{selectedStock.code}</span>
            </div>

            <div className="stock-content-wrapper">
              {/* 左侧主内容区 */}
              <div className="stock-main-content">
                <button className="overview-btn">概览</button>

                {/* 股票标题区域 */}
                <div className="stock-header">
                  <div className="stock-icon">{selectedStock.name.charAt(0)}</div>
                  <div className="stock-title-info">
                    <h1 className="stock-name">{selectedStock.name} ({selectedStock.code})</h1>
                    <p className="stock-subtitle">{selectedStock.code} · 指数</p>
                  </div>
                  <button className="ai-analyze-btn">
                    ✨ AI分析
                  </button>
                </div>

                <p className="stock-desc">{selectedStock.name} ({selectedStock.code}) 股票价格、预测及AI分析</p>

                {/* 价格区域 */}
                <div className="price-card">
                  <div className="price-left">
                    <div className="current-price">{selectedStock.price}</div>
                    <p className="update-time">收盘时间：{selectedStock.updateTime}</p>
                  </div>
                  <div className={`price-change-large ${selectedStock.trend}`}>
                    {selectedStock.trend === "good" ? "+" : ""}{selectedStock.change} ({selectedStock.trend === "good" ? "+" : ""}{selectedStock.changePercent}%)
                  </div>
                </div>

                {/* 时间周期切换 */}
                <div className="period-tabs">
                  {['1天', '5天', '1月', '6月', '年初至今', '1年', '5年', '全部'].map((period, idx) => (
                    <button
                      key={idx}
                      className={`period-tab ${activePeriod === idx ? 'active' : ''}`}
                      onClick={() => setActivePeriod(idx)}
                    >
                      {period}
                    </button>
                  ))}
                </div>

                {/* K线图区域 */}
                <div className="kline-card">
                  <div className="kline-chart">
                    {/* 模拟K线图 */}
                    <div className="kline-area">
                      <svg width="100%" height="300" viewBox="0 0 800 300" fill="none">
                        <defs>
                          <linearGradient id="klineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* 模拟K线路径，根据选中周期切换 */}
                        <path d={activePeriod === 0
                          ? "M0 260 C 50 250, 80 200, 100 210 S 150 180, 180 200 S 230 160, 250 170 S 300 140, 320 150 S 370 160, 400 140 S 450 130, 480 110 S 530 120, 550 100 S 600 80, 620 90 S 670 70, 700 60 S 750 80, 800 70"
                          : activePeriod === 1
                          ? "M0 280 C 50 260, 80 240, 100 250 S 150 230, 180 220 S 230 200, 250 190 S 300 180, 320 170 S 370 160, 400 150 S 450 140, 480 130 S 530 120, 550 110 S 600 100, 620 90 S 670 80, 700 70 S 750 80, 800 75"
                          : "M0 290 C 50 270, 80 260, 100 270 S 150 250, 180 230 S 230 220, 250 200 S 300 180, 320 170 S 370 160, 400 150 S 450 140, 480 130 S 530 120, 550 110 S 600 100, 620 90 S 670 70, 700 65 S 750 70, 800 60"}
                          stroke="#10b981"
                          strokeWidth="2"
                          fill="url(#klineGradient)" />
                        {/* 模拟成交量柱 */}
                        <g transform="translate(0, 260)">
                          {Array.from({length: 50}).map((_, i) => (
                            <rect key={i} x={i*16} y={0} width="12" height={-Math.random()*30} fill={Math.random() > 0.5 ? "#10b981" : "#ef4444"} opacity="0.7" />
                          ))}
                        </g>
                        {/* Y轴刻度 */}
                        <text x="750" y="60" fill="#94a3b8" fontSize="12">49600.00</text>
                        <text x="750" y="140" fill="#94a3b8" fontSize="12">49400.00</text>
                        <text x="750" y="220" fill="#94a3b8" fontSize="12">49200.00</text>
                        <text x="750" y="290" fill="#94a3b8" fontSize="12">49000.00</text>
                        {/* X轴刻度 */}
                        <text x="50" y="290" fill="#94a3b8" fontSize="12">22:00</text>
                        <text x="170" y="290" fill="#94a3b8" fontSize="12">23:00</text>
                        <text x="290" y="290" fill="#94a3b8" fontSize="12">00:00</text>
                        <text x="410" y="290" fill="#94a3b8" fontSize="12">01:00</text>
                        <text x="530" y="290" fill="#94a3b8" fontSize="12">02:00</text>
                        <text x="650" y="290" fill="#94a3b8" fontSize="12">03:00</text>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* 数据卡片区域 */}
                <div className="metrics-grid">
                  <div className="metric-card">
                    <div className="metric-label">昨收</div>
                    <div className="metric-value">{selectedStock.prevClose}</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-label">开盘</div>
                    <div className="metric-value">{selectedStock.open}</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-label">日区间</div>
                    <div className="metric-value">{selectedStock.dayRangeLow} - {selectedStock.dayRangeHigh}</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-label">成交量</div>
                    <div className="metric-value">{selectedStock.volume}</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-label">52周区间</div>
                    <div className="metric-value">{selectedStock.week52Low} - {selectedStock.week52High}</div>
                  </div>
                </div>
              </div>

              {/* 右侧榜单区 */}
              <div className="stock-sidebar">
                <div className="ranking-tabs">
                  {['涨幅榜', '跌幅榜', '成交活跃'].map((tab, idx) => (
                    <button
                      key={idx}
                      className={`ranking-tab ${activeRankingTab === idx ? 'active' : ''}`}
                      onClick={() => setActiveRankingTab(idx)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="ranking-list">
                  {(activeRankingTab === 0 ? gainersList : activeRankingTab === 1 ? losersList : activeList).map((item, idx) => (
                    <div key={idx} className="ranking-item">
                      <div className="ranking-icon">{idx + 1}</div>
                      <div className="ranking-info">
                        <div className="ranking-name">{item.name}</div>
                        <div className="ranking-code">{item.code}</div>
                      </div>
                      <div className="ranking-price">
                        <div className="ranking-price-text">{item.price}</div>
                        <div className={`ranking-change ${item.trend}`}>{item.change}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
        </>
      )}
    </Layout>
  );
}

export default App;
