import { useState, useEffect } from "react";
import type { PageKey } from "../mocks/types";

interface HomeProps {
  onNavigate: (page: PageKey) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [loaded, setLoaded] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);

  useEffect(() => {
    // 动态加载 Spline 脚本
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer/build/spline-viewer.js';
    script.onload = () => {
      console.log('Spline viewer loaded');
      setSplineLoaded(true);
    };
    document.body.appendChild(script);

    // 页面加载动画
    setTimeout(() => setLoaded(true), 300);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className={`home-container ${loaded ? "loaded" : ""}`}>
      {/* 3D 背景场景 */}
      <div className="spline-wrapper">
        {splineLoaded && (
          <spline-viewer
            url="https://prod.spline.design/UWoeqiir20o49Dah/scene.splinecode"
          />
        )}
        <div className="spline-overlay"></div>
      </div>

      {/* 主内容区 */}
      <div className="home-content">
        <div className="hero-section">
          <h1 className="hero-title">
            <span className="gradient-text">finclaw</span>
          </h1>
          <p className="hero-subtitle">
            智能投资分析平台 · 实时掌握市场脉搏
          </p>
        </div>

        {/* 功能入口网格 */}
        <div className="home-grid">
          <button
            type="button"
            className="home-link"
            onClick={() => onNavigate("news")}
          >
            <div className="link-icon">📰</div>
            <div className="link-content">
              <h3>资讯首页</h3>
              <p>焦点新闻、专题入口、推荐列表、市场侧栏</p>
            </div>
          </button>

          <button
            type="button"
            className="home-link"
            onClick={() => onNavigate("live")}
          >
            <div className="link-icon">⚡</div>
            <div className="link-content">
              <h3>7x24 快讯</h3>
              <p>时间流、分类筛选、风险提示与加载更多</p>
            </div>
          </button>

          <button
            type="button"
            className="home-link"
            onClick={() => onNavigate("calendar")}
          >
            <div className="link-icon">📅</div>
            <div className="link-content">
              <h3>财经日历</h3>
              <p>按市场和事件类型过滤，支持重点事件详情</p>
            </div>
          </button>

          <button
            type="button"
            className="home-link"
            onClick={() => onNavigate("ai")}
          >
            <div className="link-icon">🤖</div>
            <div className="link-content">
              <h3>AI 搜索入口</h3>
              <p>自然语言意图输入、模板问题、结构化回答</p>
            </div>
          </button>
        </div>

        {/* 底部标语 */}
        <div className="home-footer">
          <p className="footer-text">
            让投资决策更智能 · 让市场机会更清晰
          </p>
        </div>
      </div>
    </div>
  );
}
