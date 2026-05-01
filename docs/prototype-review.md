# 原型评审记录（Phase A）

## 评审范围

- `prototype/index.html`
- `prototype/news-home.html`
- `prototype/live-feed.html`
- `prototype/calendar.html`
- `prototype/search-agent.html`

## 评审结论

- 页面结构与信息架构一致，4 个核心页面均可从入口页到达。
- 导航与视觉语言统一（顶部导航、市场/事件标签、主辅栏布局）。
- 交互占位符合 MVP 范围（筛选、加载更多、详情弹窗、模板填充）。
- 已补充暗色主题 token 预留（`prototype/assets/styles.css` 的 `.theme-dark`）。

## 已固化的交互规则

- 筛选器采用 chips 单选逻辑：每次仅允许一个活动状态。
- 资讯/快讯均支持“AI 解读”回跳到 `search-agent.html`。
- 财经日历事件支持“查看详情”弹窗，保持页面内闭环。
- AI 搜索模板点击自动填充输入框并高亮选中模板。

## 发现与处理

- 问题：原型阶段尚未真正接入实时数据。
  - 处理：保留 mock 数据结构，Phase B 迁移为 `mocks` 模块。
- 问题：移动端只实现可读布局，未做深度触控优化。
  - 处理：在 React 阶段补充分段断点和触控目标尺寸微调。

## Phase B 输入约束

- 组件需保持“高信息密度但低视觉噪声”。
- 时间、来源、事件等级三类信息编码必须跨页面一致。
- `AI 搜索`结果卡结构固定为：结论 / 依据 / 相关标的。
