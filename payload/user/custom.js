/**
 * user/custom.js — Claude Code Desktop Dark Theme + Retina Canvas Spring-Physics Spinner
 * - 配色与布局：左侧栏 #1E1F1F / 竖线 #353536 / 选中 #363637 / 通栏主画布 #181818 / 顶栏底线 #2A2A2B
 * - 字号实测对齐 Claude Desktop：全对话区统一 16px / 代码 14.5px / 侧栏 14px
 * - 规划卡片：实心灰勾（done）/ 旋转细圆环（in_progress）/ 虚线圆环（pending）
 * - 加载动画：Retina 高清 <canvas> 单粒子系统 + 帧率无关阻尼弹簧物理 + 真实 3D 透视投影与 Z 排序（零 DOM 逐帧改写、零图层交叉淡入淡出）：
 *   1) 2x2 四点欠阻尼弹簧对角穿心互换（/ 与 \ 交替，自然微过冲回稳 + 克制停顿）
 *   2) 向心融合为单点种子 -> 同一组粒子自然萌发过渡
 *   3) 3 点真 3D 透视轨道（4:1 真实近大远小景深比 + Z 轴遮挡排序）
 *   4) 3 点水平正弦穿梭波浪 + 轻柔三角下沉
 */

(function () {
  const OLD_SPINNER_STYLE_ID = 'ag-user-claude-spinner-style';
  const oldEl = document.getElementById(OLD_SPINNER_STYLE_ID);
  if (oldEl) oldEl.remove();

  const STYLE_ID = 'ag-user-claude-dark-theme';
  const checkSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">' +
    '<circle cx="8" cy="8" r="7" fill="#A3A3A5"/>' +
    '<path d="M5 8.2L7.1 10.3L11.2 5.9" stroke="#181818" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  const checkUrl = `url("data:image/svg+xml,${encodeURIComponent(checkSvg)}")`;

  const css = `
html[data-ag-theme-mode="dark"],
html[data-ag-theme-mode="dark"] body,
body.dark {
  --background: #181818 !important;
  --body-background: #181818 !important;
  --content: #181818 !important;
  --vscode-editor-background: #181818 !important;

  --sidebar: #1E1F1F !important;
  --shell: #181818 !important;
  --vscode-sideBar-background: #1E1F1F !important;
  --sidebar-secondary: #363637 !important;
  --sidebar-muted: #292A2A !important;
  --sidebar-border: #353536 !important;

  --card: #222223 !important;
  --popover: #242425 !important;
  --popover-foreground: #ECECEC !important;
  --glass: #222223 !important;
  --border: #2A2A2B !important;
  --card-border: #2A2A2B !important;
  --card-edge: #2A2A2B !important;
  --sash-line: #353536 !important;
  --glass-border: rgba(255, 255, 255, 0.08) !important;

  --secondary: rgba(255, 255, 255, 0.07) !important;
  --muted: rgba(255, 255, 255, 0.045) !important;

  --foreground: #EAEAEB !important;
  --vscode-foreground: #EAEAEB !important;
  --secondary-foreground: #C4C4C5 !important;
  --muted-foreground: #8C8C8E !important;
  --placeholder: #727274 !important;

  --primary: #D97757 !important;
  --accent: #D97757 !important;
  --cta: #D97757 !important;
  --primary-foreground: #FFFFFF !important;
  --cta-foreground: #FFFFFF !important;

  --onyx-frame: #1E1F1F !important;
  --onyx-well: #1E1F1F !important;
  --onyx-raised: #252526 !important;
  --onyx-selected: #363637 !important;
  --onyx-key: #2A2A2A !important;

  --syntax-comment: #6E6E72 !important;
  --syntax-punctuation: #A6A6AA !important;
  --syntax-property: #E0E0E2 !important;
  --syntax-deleted: #E06C75 !important;
  --syntax-inserted: #98C379 !important;
  --syntax-tag: #E06C75 !important;
  --syntax-constant: #56B6C2 !important;
  --syntax-number: #D19A66 !important;
  --syntax-string: #98C379 !important;
  --syntax-attr-name: #D19A66 !important;
  --syntax-builtin: #E5C07B !important;
  --syntax-operator: #C8C8CC !important;
  --syntax-variable: #E0E0E2 !important;
  --syntax-attr-value: #98C379 !important;
  --syntax-keyword: #C678DD !important;
  --syntax-function: #61AFEF !important;
  --syntax-class-name: #E5C07B !important;
  --syntax-regex: #56B6C2 !important;
  --syntax-default-fg: #E0E0E2 !important;

  --font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  --editor-font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
}

/* 统一无衬线字体与协调字号（全对话区严格统一 14px，消除大小不一与间距过宽） */
html[data-ag-theme-mode="dark"] body,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"],
html[data-ag-theme-mode="dark"] [data-testid="user-message-content"] {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  -webkit-font-smoothing: antialiased;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"],
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] p,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] li,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] td,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] th,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] blockquote,
html[data-ag-theme-mode="dark"] [data-testid="user-message-content"],
html[data-ag-theme-mode="dark"] [data-testid="worked-for-collapsible"],
html[data-ag-theme-mode="dark"] [data-testid="tool-group-collapsible"],
html[data-ag-theme-mode="dark"] [data-testid="tool-group-elapsed"],
html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"],
html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"] span,
html[data-ag-theme-mode="dark"] [data-step-list="true"] button,
html[data-ag-theme-mode="dark"] [data-step-list="true"] span,
html[data-ag-theme-mode="dark"] [data-testid="conversation-view"] .animate-shimmer-text,
html[data-ag-theme-mode="dark"] [data-testid="conversation-view"] .shimmer-text-content,
html[data-ag-theme-mode="dark"] [data-testid="changed-files-card"],
html[data-ag-theme-mode="dark"] [data-testid="changed-files-card"] span,
html[data-ag-theme-mode="dark"] [data-testid="agent-input-box"] [contenteditable="true"] {
  font-size: 14px !important;
  line-height: 1.55 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"],
html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"] span,
html[data-ag-theme-mode="dark"] [data-testid="worked-for-collapsible"],
html[data-ag-theme-mode="dark"] [data-testid="tool-group-collapsible"],
html[data-ag-theme-mode="dark"] [data-testid="tool-group-elapsed"],
html[data-ag-theme-mode="dark"] [data-step-list="true"] button,
html[data-ag-theme-mode="dark"] [data-step-list="true"] span,
html[data-ag-theme-mode="dark"] [data-testid="conversation-view"] .animate-shimmer-text,
html[data-ag-theme-mode="dark"] [data-testid="conversation-view"] .shimmer-text-content {
  line-height: 1.45 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h1 {
  font-size: 17px !important;
  line-height: 1.4 !important;
  margin: 12px 0 6px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h2 {
  font-size: 15.5px !important;
  line-height: 1.4 !important;
  margin: 10px 0 5px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h3 {
  font-size: 14.5px !important;
  line-height: 1.45 !important;
  margin: 8px 0 4px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] p {
  margin-top: 0 !important;
  margin-bottom: 7px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] p:last-child {
  margin-bottom: 0 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] ul,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] ol {
  margin: 5px 0 7px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] li {
  margin: 2px 0 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] pre,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] pre code,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] code {
  font-size: 13px !important;
  line-height: 1.5 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"],
html[data-ag-theme-mode="dark"] .agy-sidebar-raised,
html[data-ag-theme-mode="dark"] [data-testid="sidebar-navigation-items"] a,
html[data-ag-theme-mode="dark"] [data-testid="sidebar-navigation-items"] button {
  font-size: 13px !important;
}

/* 左侧栏：纯中性石墨黑 #1E1F1F + 通栏 1px #353536 竖线 */
html[data-ag-theme-mode="dark"] .bg-sidebar {
  background-color: #1E1F1F !important;
}

html[data-ag-theme-mode="dark"] .h-full.w-full.flex.flex-col.pb-2.bg-sidebar {
  border-right: 1px solid #353536 !important;
}

html[data-ag-theme-mode="dark"] .agy-sidebar-raised {
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
  border-radius: 8px !important;
}

html[data-ag-theme-mode="dark"] .agy-sidebar-raised:hover {
  background-color: #292A2A !important;
}

/* 右侧主区域：去除圆角内嵌框与外边距，顶部栏 + 主画布通栏 #181818 */
html[data-ag-theme-mode="dark"] .browser-hole-opaque {
  background-color: #181818 !important;
}

html[data-ag-theme-mode="dark"] .browser-hole-opaque > .shrink-0 {
  background-color: #181818 !important;
  border-bottom: 1px solid #2A2A2B !important;
}

html[data-ag-theme-mode="dark"] .browser-hole-opaque > .flex-1.min-h-0.flex.flex-col {
  margin: 0 !important;
  border-radius: 0 !important;
  background-color: #181818 !important;
  box-shadow: none !important;
  border: none !important;
}

/* 左侧栏对话行：纯中性圆角胶囊（无外框线） */
html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"] {
  border-radius: 8px !important;
  transition: background-color 120ms ease !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"][data-selected="true"] {
  background-color: #363637 !important;
  color: #F0F0F0 !important;
  box-shadow: none !important;
  border: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]) {
  background-color: #292A2A !important;
}

/* 左侧栏运行中状态：极简呼吸圆点 */
@keyframes ag-claude-sidebar-dot-pulse {
  0%, 100% {
    opacity: 0.42;
    transform: scale(0.92);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 14px !important;
  height: 14px !important;
  opacity: 1 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"] > span {
  display: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"]::before {
  content: "" !important;
  display: block !important;
  width: 6px !important;
  height: 6px !important;
  border-radius: 9999px !important;
  background-color: #9A9A9B !important;
  animation: ag-claude-sidebar-dot-pulse 1.5s ease-in-out infinite !important;
}

/* 规划列表卡片 [data-testid="step-plan"] — 1:1 对齐 Claude Desktop */
@keyframes ag-claude-plan-spin {
  to {
    transform: rotate(360deg);
  }
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan"] {
  background-color: #181818 !important;
  border: 1px solid #2A2A2B !important;
  border-radius: 10px !important;
  padding: 11px 14px !important;
  margin: 6px 0 !important;
  box-shadow: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan"] > ol {
  gap: 6px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"] {
  gap: 9px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"] > span:first-child > svg,
html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"] > span:first-child > [data-testid="status-loading-spinner"] {
  display: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="done"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 14px !important;
  height: 14px !important;
  background-image: ${checkUrl} !important;
  background-size: contain !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="done"] > span:nth-child(2) {
  color: #8E8E90 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="in_progress"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 9999px !important;
  border: 1.5px solid #404042 !important;
  border-top-color: #E2E2E4 !important;
  border-right-color: #B4B4B6 !important;
  animation: ag-claude-plan-spin 2.0s linear infinite !important;
  box-sizing: border-box !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="in_progress"] > span:nth-child(2) {
  color: #F2F2F2 !important;
  font-weight: 500 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="pending"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 9999px !important;
  border: 1.5px dashed #5C5C5F !important;
  box-sizing: border-box !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="pending"] > span:nth-child(2) {
  color: #8E8E90 !important;
}

/* Markdown 代码块、表格、引用块 */
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] pre {
  background-color: #181818 !important;
  border: 1px solid #2A2A2B !important;
  border-radius: 12px !important;
  box-shadow: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] table,
html[data-ag-theme-mode="dark"] .md-table-el {
  border-collapse: collapse !important;
  width: 100% !important;
  background: transparent !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] thead tr,
html[data-ag-theme-mode="dark"] .md-table-el thead tr {
  border-bottom: 1px solid #2A2A2B !important;
  background: transparent !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] tbody tr,
html[data-ag-theme-mode="dark"] .md-table-el tbody tr {
  border-bottom: 1px solid #242425 !important;
  background: transparent !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] th,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] td,
html[data-ag-theme-mode="dark"] .md-table-el th,
html[data-ag-theme-mode="dark"] .md-table-el td {
  border-left: none !important;
  border-right: none !important;
  border-top: none !important;
  background: transparent !important;
  padding: 10px 14px 10px 0 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] th,
html[data-ag-theme-mode="dark"] .md-table-el th {
  color: #F0F0F0 !important;
  font-weight: 600 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] blockquote {
  background: transparent !important;
  color: #A0A0A2 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] blockquote::before {
  background-color: #525254 !important;
  width: 2.5px !important;
}

/* 用户消息气泡与底部单层输入框 */
html[data-ag-theme-mode="dark"] .agy-user-bubble {
  background-color: #252526 !important;
  box-shadow: none !important;
  border-radius: 14px !important;
}

html[data-ag-theme-mode="dark"] .agy-user-bubble-frame {
  background-color: rgba(255, 255, 255, 0.05) !important;
  border-radius: 15px !important;
}

html[data-ag-theme-mode="dark"] .surface-composer {
  background: transparent !important;
  box-shadow: none !important;
  padding: 0 !important;
  border-radius: 14px !important;
}

html[data-ag-theme-mode="dark"] .surface-composer-card {
  background-color: #2A2A2A !important;
  border: 1px solid #3C3C3D !important;
  border-radius: 14px !important;
  box-shadow: none !important;
}

html[data-ag-theme-mode="dark"] .surface-composer-card:focus-within {
  border-color: #505052 !important;
  box-shadow: none !important;
}

/* Retina 高清 Canvas 弹簧粒子微动效容器（16x16 原版 corner-dots 比例刚好齐平 14px 字高） */
html[data-ag-theme-mode="dark"] .ag-claude-canvas-spinner {
  display: inline-block !important;
  width: 16px !important;
  height: 16px !important;
  margin-right: 7px !important;
  flex: 0 0 auto !important;
  vertical-align: middle !important;
  pointer-events: none !important;
}

@keyframes ag-claude-text-shimmer {
  0% {
    background-position: 160% 50%;
  }
  100% {
    background-position: -60% 50%;
  }
}

html[data-ag-theme-mode="dark"] .ag-claude-step-timer {
  color: #8C8C8E !important;
  font-variant-numeric: tabular-nums !important;
  font-size: 14px !important;
  line-height: 20px !important;
  margin-left: 6px !important;
  flex-shrink: 0 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-loading"][data-ag-claude-live="1"] {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-loading"][data-ag-claude-live="1"] > .animate-shimmer-text {
  display: none !important;
}

@keyframes ag-claude-trail-in {
  from {
    opacity: 0;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

html[data-ag-theme-mode="dark"] [data-ag-claude-trail="1"] {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-left: 23px;
  margin-top: 5px;
  margin-bottom: 2px;
  max-width: 100%;
  user-select: none;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-trail="1"]:empty {
  display: none;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-trail-item="1"] {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 1.45;
  color: #6E6E70;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 620px;
  animation: ag-claude-trail-in 200ms ease-out both;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-trail-item="1"][data-kind="thought"] {
  color: #7D7D80;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-trail-item="1"]:last-child {
  color: #9C9C9E;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-status="1"] {
  display: inline-flex;
  align-items: center;
  gap: 0px;
  font-size: 14px;
  line-height: 20px;
  user-select: none;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-meta="1"] {
  color: #8C8C8E;
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  line-height: 20px;
  white-space: pre;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-verb="1"] {
  color: transparent;
  font-size: 14px;
  line-height: 20px;
  background: linear-gradient(
    90deg,
    #8E8E90 0%,
    #8E8E90 30%,
    #C8C8CA 50%,
    #8E8E90 70%,
    #8E8E90 100%
  );
  background-size: 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ag-claude-text-shimmer 2.4s linear infinite;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-timer="1"] {
  color: #8C8C8E;
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  line-height: 20px;
}

html[data-ag-window-hidden="1"] [data-ag-claude-verb="1"],
html[data-ag-window-hidden="1"] [data-testid="step-plan-item"][data-status="in_progress"] > span:first-child::before,
html[data-ag-window-hidden="1"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"]::before {
  animation-play-state: paused !important;
}

/* 行内代码胶囊 */
html[data-ag-theme-mode="dark"] :not(pre) > code {
  background-color: #2A2A2B !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  color: #DFDFDF !important;
}
`;

  const head = document.head || document.documentElement;
  if (!head) return;

  let styleEl = document.getElementById(STYLE_ID);
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    head.appendChild(styleEl);
  }
  if (styleEl.textContent !== css) {
    styleEl.textContent = css;
  }

  // ============================================================================
  // 1:1 移植自开源项目 sentacraft/corner-dots (src/corner-dots.ts)
  // - 原版 48x48 坐标系 -> Retina Canvas 22x22 高清抗锯齿渲染（零 SVG 属性逐帧重排）
  // - 全部 6 种官方语义形态 + 精确缓动 + seam -> out -> hub -> in -> loop 状态机
  // - 额外补齐跨 React 卸载/重挂的状态接力：旧行卸载后 1.5s 内新行挂起自动从旧姿态 out -> hub -> in，彻底杜绝突兀硬切
  // ============================================================================
  const SIZE = 16;
  const VIEWBOX = 48;
  const SCALE = SIZE / VIEWBOX;
  const TAU = 2 * Math.PI;
  const OUT_DURATION = 0.20;
  const IN_DURATION = 0.24;

  const STATE_CONFIGS = {
    default: { period: 1.3333, seams: [0, 0.5], dots: 3 },
    search: { period: 0.6667, seams: [0, 0.5], dots: 3 },
    write: { period: 2.0, seams: [0, 0.333, 0.667], dots: 3 },
    read: { period: 2.0, seams: [0, 0.5], dots: 3 },
    code: { period: 2.5, seams: [0, 0.25, 0.5, 0.75], dots: 4 },
    think: { period: 3.6667, seams: [0, 0.5], dots: 3 }
  };

  const HUB = Object.freeze({ cx: 24, cy: 24, rx: 4.1, ry: 4.1, opacity: 1 });

  function lerp(a, b, t) {
    return (1 - t) * a + t * b;
  }

  function dot(cx, cy, rx, ry) {
    return { cx, cy, rx, ry: ry == null ? rx : ry, opacity: 1 };
  }

  function identityLoops(state) {
    return state === 'search' ? 3 : 1;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function lerpSample(a, b, t) {
    return {
      cx: lerp(a.cx, b.cx, t),
      cy: lerp(a.cy, b.cy, t),
      rx: lerp(a.rx, b.rx, t),
      ry: lerp(a.ry, b.ry, t),
      opacity: lerp(a.opacity, b.opacity, t)
    };
  }

  const MODELS = {
    // Depth breath: outer dots glide inward and shrink while center dot grows
    default(u) {
      let w = 0.5 - 0.5 * Math.cos(TAU * u);
      w = w * w * (3 - 2 * w);
      const spread = lerp(16.2, 11.2, w);
      const r = lerp(4.2, 2.85, w);
      return [dot(24 - spread, 24, r), dot(24, 24, lerp(2.85, 4.15, w)), dot(24 + spread, 24, r)];
    },

    // Carousel: one large dot sweeps right in front while two small ones return behind
    search(u) {
      return [0, 2 / 3, 1 / 3].map((offset) => {
        const a = TAU * (u / 3 + offset);
        const orbit =
          a + (Math.PI / 6) * (1 - Math.cos(a)) + (Math.PI / (6 * Math.sqrt(3))) * Math.sin(a);
        const back = (1 - Math.sin(orbit)) / 2;
        return dot(24 - 15.8 * Math.cos(orbit), 24, 4.15 - 2 * Math.pow(back, 3));
      });
    },

    // Keycaps: tight left-to-right double-hop ripple with mid-air stretch and landing squash
    write(u) {
      const r0 = 4.34;
      const floor = 28.65;
      const t1 = 0.345;
      const t2 = 0.686;
      return [0, 1, 2].map((k) => {
        const x = 6.95 + 17.05 * k;
        const t = (u + 0.026 - k / 12 + 1) % 1;
        if (t < t1) {
          const q = t / t1;
          const s = Math.sin(Math.PI * q);
          const sq = Math.max(0, (q - 0.72) / 0.28);
          return dot(x, floor - 15.48 * Math.pow(s, 1.35), r0, r0 + 1.29 * s - 1.09 * sq * sq);
        }
        if (t < t2) {
          const q = (t - t1) / (t2 - t1);
          const s = Math.sin(Math.PI * q);
          const sq = Math.max(0, (0.22 - q) / 0.22);
          return dot(x, floor - 13.5 * Math.pow(s, 1.35), r0, r0 + 1.24 * s - 1.09 * sq * sq);
        }
        return dot(x, floor, r0, r0);
      });
    },

    // Star: three dots swing along axes 60 degrees apart, shrinking sharply through the center
    read(u) {
      return [30, 90, -30].map((degrees, k) => {
        const th = TAU * (u + 0.67 - k / 6);
        const swing = Math.sin(th);
        const axis = (degrees * Math.PI) / 180;
        const rad = 0.7 + 4.18 * Math.abs(Math.sin(th + 0.134));
        return dot(24 + 15.24 * swing * Math.cos(axis), 24 + 15.24 * swing * Math.sin(axis), rad);
      });
    },

    // Square: four beats, each swapping one diagonal pair along bowed arcs while the other rests
    code(u) {
      const beat = Math.floor(u * 4);
      const t = Math.min(1, Math.max(0, u * 4 - beat));
      const eased = t * t * t * (t * (6 * t - 15) + 10);
      const corners = [
        [-11.73, -11.9],
        [11.73, -11.9],
        [11.73, 11.9],
        [-11.73, 11.9]
      ];
      return corners.map(([x, y], k) => {
        const pair = k % 2;
        const done = Math.floor((beat + 1 - pair) / 2);
        const sign = done % 2 === 1 ? -1 : 1;
        const sx = x * sign;
        const sy = y * sign;
        const theta = beat % 2 === pair ? Math.PI * eased : 0;
        const rot = pair === 0 ? -1 : 1;
        const ca = Math.cos(theta);
        const sa = Math.sin(theta);
        return dot(
          24 + sx * ca - rot * 0.1 * sy * sa,
          24 + sy * ca + rot * 0.81 * sx * sa,
          4.4 + 0.34 * sa * sa
        );
      });
    },

    // Gyroscope ring: three dots 120 degrees apart on one 3D ring, spinning two eased turns
    // while pitching forward on turn 1 and backward on turn 2 under perspective projection
    think(u) {
      const R = 16.26;
      const d = 64.27;
      const r0 = 3.62;
      const half = u < 0.5 ? 0 : 1;
      const s = (u * 2) % 1;
      const spin = 2.475 - TAU * (half + s - (0.383 * Math.sin(TAU * s)) / TAU);
      const bell = Math.pow(Math.sin(Math.PI * s), 2) * Math.exp(-0.5 * Math.pow((s - 0.365) / 0.182, 2));
      const alpha = ((half === 0 ? -37.37 : 32.05) * Math.PI * bell) / 180;
      const sa = Math.sin(alpha);
      const ca = Math.cos(alpha);
      return [0, 1, 2].map((k) => {
        const ph = spin + (k * TAU) / 3;
        const X = R * Math.cos(ph);
        const Zp = R * Math.sin(ph);
        const Y = -Zp * sa;
        const Z = Zp * ca;
        const sc = d / (d - Z);
        return dot(24 + X * sc, 24 + Y * sc, r0 * sc);
      });
    }
  };

  function evaluateState(state, u) {
    const name = STATE_CONFIGS[state] ? state : 'think';
    const loops = identityLoops(name);
    return MODELS[name](u - Math.floor(u / loops) * loops);
  }

  function evaluateHubTransition(state, direction, progress, seamPhase, customOutPose) {
    const t = Math.min(1, Math.max(0, progress));
    if (direction === 'out') {
      const e = easeInOutCubic(t);
      const base = customOutPose || evaluateState(state, seamPhase || 0);
      return base.map((pose) => lerpSample(pose, HUB, e));
    }
    const e = easeOutCubic(t);
    return evaluateState(state, 0).map((pose) => lerpSample(HUB, pose, e));
  }

  function nextSeamAfter(phase, seams) {
    let best = Infinity;
    for (let i = 0; i < seams.length; i++) {
      const seam = seams[i];
      const candidate = Math.floor(phase - seam + 1e-9) + 1 + seam;
      if (candidate < best) best = candidate;
    }
    return best;
  }

  // 根据语义文本自动映射到 Claude 6 种官方 WorkingMark 状态
  function classifyActionState(text, fallback) {
    const s = String(text || '').trim();
    if (!s) return fallback || 'think';
    if (/\b(search|find|grep|query|web|fetch|lookup|research)\b|搜索|检索|调研|查找/i.test(s)) return 'search';
    if (/\b(read|view|inspect|check|list|analyz|audit|sampl|measur|probe|explor|compar)\b|读取|查看|排查|核对|检查|采样|分析|量/i.test(s)) return 'read';
    if (/\b(writ|edit|updat|creat|patch|sav|format|synthesiz|summar|implement|compos|draft|generat|port)\b|写入|修改|编辑|更新|生成|汇总|总结|实现|移植/i.test(s)) return 'write';
    if (/\b(run|exec|build|test|verif|inject|install|deploy|compil|shell|command|terminal|script|captur)\b|运行|执行|验证|注入|编译|测试|截图/i.test(s)) return 'code';
    if (/\b(think|reason|ponder|plan)\b|思考|规划/i.test(s)) return 'think';
    return fallback || 'default';
  }

  // 跨 React 卸载/重挂的状态接力快照，防止切步骤重新挂载 DOM 时突兀硬切
  let lastLiveSnapshot = {
    state: null,
    phase: 0,
    pose: null,
    at: 0
  };

  function setSpinnerState(inst, nextState) {
    const st = STATE_CONFIGS[nextState] ? nextState : 'think';
    if (inst.transitionPhase === 'loop') {
      inst.queuedState = st === inst.currentState ? null : st;
    } else if (inst.transitionPhase === 'out') {
      inst.queuedState = st;
    } else {
      // in 阶段只排队，等绽放进 loop 后在最近 seam 优雅退出
      inst.queuedState = st === inst.currentState ? null : st;
    }
  }

  function stepCornerDots(inst, dt) {
    let remaining = Number.isFinite(dt) ? Math.max(0, dt) : 0;
    let guard = 0;

    while (guard++ < 16) {
      if (inst.transitionPhase === 'loop') {
        const cfg = STATE_CONFIGS[inst.currentState];
        const end = inst.phase + remaining / cfg.period;
        if (inst.queuedState === null || inst.queuedState === inst.currentState) {
          inst.phase = end;
          break;
        }
        const start = nextSeamAfter(inst.phase, cfg.seams);
        if (start > end + 1e-9) {
          inst.phase = end;
          break;
        }
        remaining = Math.max(0, remaining - (start - inst.phase) * cfg.period);
        inst.phase = start;
        inst.customOutPose = null;
        inst.elapsed = 0;
        inst.transitionPhase = 'out';
      } else {
        const duration = inst.transitionPhase === 'out' ? OUT_DURATION : IN_DURATION;
        const left = duration - inst.elapsed;
        if (remaining < left) {
          inst.elapsed += remaining;
          break;
        }
        remaining -= left;
        if (inst.transitionPhase === 'out') {
          const next = inst.queuedState || inst.currentState;
          inst.currentState = next;
          inst.queuedState = null;
          inst.customOutPose = null;
          inst.phase = 0;
          inst.elapsed = 0;
          inst.transitionPhase = 'in';
        } else {
          inst.phase = 0;
          inst.elapsed = 0;
          inst.transitionPhase = 'loop';
        }
      }
    }

    let pose;
    if (inst.transitionPhase === 'loop') {
      pose = evaluateState(inst.currentState, inst.phase);
    } else {
      const duration = inst.transitionPhase === 'out' ? OUT_DURATION : IN_DURATION;
      const progress = duration > 0 ? inst.elapsed / duration : 1;
      pose = evaluateHubTransition(inst.currentState, inst.transitionPhase, progress, inst.phase, inst.customOutPose);
    }
    inst.lastPose = pose;
    return pose;
  }

  function createCanvasSpinner(initialState, isToolStep) {
    const canvas = document.createElement('canvas');
    canvas.className = 'ag-claude-canvas-spinner';
    canvas.setAttribute('data-ag-claude-svg', '1');
    canvas.setAttribute('data-ag-no-i18n', '1');
    canvas.setAttribute('data-ag-plugin-ui', '1');
    canvas.setAttribute('aria-hidden', 'true');

    const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 2));
    canvas.width = Math.round(SIZE * dpr);
    canvas.height = Math.round(SIZE * dpr);

    const ctx2d = canvas.getContext('2d');
    const target = STATE_CONFIGS[initialState] ? initialState : 'think';
    const now = performance.now();

    // 如果 1.5s 内刚有上一个动画卸载且形态不同，直接接力：从旧姿态平滑 out -> hub -> in 过渡到新形态！
    const canHandoff =
      lastLiveSnapshot.state &&
      lastLiveSnapshot.pose &&
      now - lastLiveSnapshot.at < 1500 &&
      lastLiveSnapshot.state !== target;

    return {
      canvas,
      ctx2d,
      dpr,
      currentState: canHandoff ? lastLiveSnapshot.state : target,
      queuedState: canHandoff ? target : null,
      transitionPhase: canHandoff ? 'out' : 'in',
      phase: canHandoff ? lastLiveSnapshot.phase : 0,
      elapsed: 0,
      customOutPose: canHandoff ? lastLiveSnapshot.pose : null,
      lastPose: null,
      lastNow: now,
      wallStart: Date.now(),
      isToolStep: !!isToolStep,
      timerEl: null
    };
  }


  const activeCanvases = new Set();
  const loadingStateMap = new WeakMap();
  let animRaf = 0;
  let lastMetaTick = 0;

  // ============================================================================
  // 真实当前轮 Token 遥测（直接读取 React trajectorySlice 的 modelUsage + 实时流式文本）
  // ============================================================================
  function estimateTextTokens(str) {
    if (!str) return 0;
    let cjk = 0;
    for (let i = 0; i < str.length; i++) {
      if (str.charCodeAt(i) > 0x2e80) cjk++;
    }
    const other = str.length - cjk;
    return Math.ceil(cjk * 1.15 + other / 3.8);
  }

  const stepLabelCache = new Map();
  let stepLabelCacheTurn = '';

  function shortBasename(p) {
    if (!p) return '';
    const norm = String(p).replace(/\\/g, '/');
    const parts = norm.split('/').filter(Boolean);
    return parts.length > 0 ? parts[parts.length - 1] : norm;
  }

  function formatToolTrailLabel(s) {
    const name = s && s.metadata && s.metadata.toolCall && s.metadata.toolCall.name;
    if (!name || name === 'update_focus' || name === 'update_steps') return '';
    const args = (s.step && s.step.value && s.step.value.args) || {};
    const pathVal = args.Path || args.path || args.file || args.ScriptPath;
    if (name === 'read_file') return pathVal ? `Read ${shortBasename(pathVal)}` : 'Read file';
    if (name === 'edit_file') return pathVal ? `Edited ${shortBasename(pathVal)}` : 'Edited file';
    if (name === 'write_file') return pathVal ? `Wrote ${shortBasename(pathVal)}` : 'Wrote file';
    if (name === 'run_command') {
      const sum = args.toolSummary || (args.CommandLine ? String(args.CommandLine).split(/\r?\n/)[0].trim().slice(0, 56) : '');
      return sum ? `Ran ${sum}` : 'Ran command';
    }
    if (name === 'search_web') {
      const q = args.query ? String(args.query).trim().slice(0, 52) : '';
      return q ? `Searched "${q}"` : 'Searched web';
    }
    if (name === 'invoke_subagent') {
      const role = args.Role || args.TypeName || '';
      return role ? `Delegated · ${role}` : 'Delegated subagent';
    }
    if (s.metadata && s.metadata.toolSummary) return String(s.metadata.toolSummary).trim().slice(0, 64);
    return name.replace(/_/g, ' ');
  }

  function extractShortThoughtLine(thinking) {
    if (!thinking) return '';
    const raw = String(thinking)
      .split(/\r?\n/)
      .map((l) => l.replace(/^#+\s*/, '').replace(/\*\*/g, '').replace(/`/g, '').trim())
      .find((l) => l.length >= 8);
    if (!raw) return '';
    const firstSentence = raw.split(/(?<=[.。!?！？])\s+/)[0] || raw;
    return firstSentence.length > 78 ? `${firstSentence.slice(0, 77)}…` : firstSentence;
  }

  function renderTrailInto(trailEl, trail, stateHolder) {
    if (!trailEl || !Array.isArray(trail)) return;
    const sig = trail.map((x) => `${x.key}:${x.done ? 1 : 0}:${x.text}`).join('|');
    if (sig === stateHolder.lastTrailSig) return;
    stateHolder.lastTrailSig = sig;

    const existing = new Map();
    const children = trailEl.children;
    for (let c = 0; c < children.length; c++) {
      existing.set(children[c].getAttribute('data-ag-trail-key'), children[c]);
    }
    const keepKeys = new Set(trail.map((x) => x.key));
    for (const [k, node] of existing.entries()) {
      if (!keepKeys.has(k)) node.remove();
    }
    for (let t = 0; t < trail.length; t++) {
      const item = trail[t];
      let row = existing.get(item.key);
      if (!row) {
        row = document.createElement('div');
        row.setAttribute('data-ag-claude-trail-item', '1');
        row.setAttribute('data-ag-trail-key', item.key);
        row.setAttribute('data-kind', item.kind || 'tool');
        row.setAttribute('data-ag-no-i18n', '1');
        row.setAttribute('data-ag-plugin-ui', '1');
        trailEl.appendChild(row);
      }
      const prefix = item.kind === 'thought' ? '· ' : item.done ? '✓ ' : '› ';
      const displayText = `${prefix}${item.text}`;
      if (row.textContent !== displayText) row.textContent = displayText;
    }
  }

  function readLiveTurnTelemetry(anchorEl) {
    const candidates = [
      anchorEl,
      document.querySelector('[data-testid="agent-loading"]'),
      document.querySelector('[data-testid="tool-group-collapsible"]'),
      document.querySelector('[data-testid="agent-response"]'),
      document.querySelector('[data-testid="user-message-content"]')
    ];
    let steps = null;
    for (let c = 0; c < candidates.length; c++) {
      const el = candidates[c];
      if (!el) continue;
      let fk = null;
      try {
        const keys = Object.keys(el);
        for (let k = 0; k < keys.length; k++) {
          if (keys[k].startsWith('__reactFiber')) {
            fk = keys[k];
            break;
          }
        }
      } catch (e) {}
      if (!fk) continue;
      let f = el[fk];
      let hops = 0;
      while (f && hops < 36) {
        const ts = f.memoizedProps && f.memoizedProps.trajectorySlice;
        if (ts && Array.isArray(ts.stepsInSlice)) {
          steps = ts.stepsInSlice;
          break;
        }
        f = f.return;
        hops++;
      }
      if (steps) break;
    }
    if (!steps || steps.length === 0) return { tokens: 0, turnKey: '', turnStartMs: 0, liveActionState: 'think', trail: [] };

    let lastUserIdx = -1;
    for (let i = steps.length - 1; i >= 0; i--) {
      const c = steps[i] && steps[i].step && steps[i].step.case;
      if (c === 'userInput') {
        lastUserIdx = i;
        break;
      }
    }

    let tokens = 0;
    let turnStartMs = 0;
    const startIdx = lastUserIdx >= 0 ? lastUserIdx : 0;
    if (lastUserIdx >= 0) {
      const ts = steps[lastUserIdx] && steps[lastUserIdx].metadata && steps[lastUserIdx].metadata.createdAt;
      if (ts && ts.seconds != null) {
        const secNum = Number(ts.seconds);
        if (Number.isFinite(secNum) && secNum > 1e9) {
          turnStartMs = secNum * 1000 + Math.floor((Number(ts.nanos) || 0) / 1e6);
        }
      }
    }

    const turnKey = `${lastUserIdx}:${turnStartMs}`;
    if (turnKey !== stepLabelCacheTurn) {
      stepLabelCache.clear();
      stepLabelCacheTurn = turnKey;
    }

    let liveActionState = 'think';
    const trail = [];
    for (let i = startIdx + 1; i < steps.length; i++) {
      const s = steps[i];
      if (!s || !s.step) continue;
      const usage = s.metadata && s.metadata.modelUsage;
      const outTok = usage ? Number(usage.outputTokens || 0) : 0;
      if (outTok > 0) {
        tokens += outTok;
      } else if (s.step.case === 'plannerResponse' && s.step.value) {
        const v = s.step.value;
        let streamed = 0;
        if (v.thinking) streamed += estimateTextTokens(v.thinking);
        if (v.response) streamed += estimateTextTokens(v.response);
        if (Array.isArray(v.toolCalls) && v.toolCalls.length > 0) {
          for (let j = 0; j < v.toolCalls.length; j++) {
            const tc = v.toolCalls[j];
            if (tc && tc.argumentsJson) streamed += estimateTextTokens(tc.argumentsJson);
          }
        }
        tokens += streamed;
      }

      if (s.step.case === 'plannerResponse' && s.step.value && s.step.value.thinking) {
        const tLine = extractShortThoughtLine(s.step.value.thinking);
        if (tLine) {
          trail.push({ key: `t:${i}`, kind: 'thought', done: s.status === 3, text: tLine });
        }
      } else if (s.step.case === 'generic') {
        const cacheKey = `g:${i}`;
        const liveLabel = formatToolTrailLabel(s);
        const prevLabel = stepLabelCache.get(cacheKey) || '';
        const bestLabel =
          liveLabel && (!prevLabel || liveLabel.length >= prevLabel.length) ? liveLabel : prevLabel;
        if (bestLabel) {
          stepLabelCache.set(cacheKey, bestLabel);
          trail.push({ key: cacheKey, kind: 'tool', done: s.status === 3, text: bestLabel });
        }
      }

      if (i === steps.length - 1) {
        if (s.step.case === 'plannerResponse' && s.step.value) {
          const v = s.step.value;
          if (v.response && v.response.length > 0) {
            liveActionState = 'write';
          } else {
            liveActionState = 'think';
          }
        } else if (s.metadata && (s.metadata.toolSummary || s.metadata.toolAction)) {
          liveActionState = classifyActionState(s.metadata.toolSummary || s.metadata.toolAction, 'code');
        }
      }
    }

    return { tokens, turnKey, turnStartMs, liveActionState, trail: trail.slice(-4) };
  }

  function formatTokens(n) {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k tokens`;
    return `${n} tokens`;
  }

  function formatDuration(sec) {
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return s > 0 ? `${m}m ${s}s` : `${m}m`;
    }
    return `${sec}s`;
  }

  let smoothTurnKey = '';
  let smoothDisplayTokens = 0;

  function tickAll(now) {
    animRaf = 0;
    if (document.hidden || document.documentElement.getAttribute('data-ag-window-hidden') === '1') {
      if (activeCanvases.size > 0) animRaf = requestAnimationFrame(tickAll);
      return;
    }

    for (const inst of activeCanvases) {
      if (!inst.canvas.isConnected) {
        if (inst.lastPose) {
          lastLiveSnapshot = { state: inst.currentState, phase: inst.phase, pose: inst.lastPose, at: now };
        }
        if (inst.timerEl && inst.timerEl.isConnected) inst.timerEl.remove();
        activeCanvases.delete(inst);
        continue;
      }
      if (inst.isToolStep) {
        const p = inst.canvas.parentElement;
        if (!p || !p.querySelector('.animate-shimmer-text')) {
          if (inst.lastPose) {
            lastLiveSnapshot = { state: inst.currentState, phase: inst.phase, pose: inst.lastPose, at: now };
          }
          inst.canvas.remove();
          if (inst.timerEl && inst.timerEl.isConnected) inst.timerEl.remove();
          activeCanvases.delete(inst);
          continue;
        }
      }

      const dt = Math.min(0.1, Math.max(0.001, (now - inst.lastNow) / 1000));
      inst.lastNow = now;
      const pose = stepCornerDots(inst, dt);
      lastLiveSnapshot = { state: inst.currentState, phase: inst.phase, pose, at: now };

      const c2d = inst.ctx2d;
      if (c2d) {
        const dpr = inst.dpr;
        c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        c2d.clearRect(0, 0, SIZE, SIZE);
        // 原版规则：按 rx 升序绘制，较大（较近）的点自然叠在上方
        const sorted = pose.slice().sort((a, b) => a.rx - b.rx);
        for (let idx = 0; idx < sorted.length; idx++) {
          const pt = sorted[idx];
          const rx = pt.rx * SCALE;
          const ry = pt.ry * SCALE;
          if (rx <= 0.1 || ry <= 0.1 || pt.opacity <= 0.02) continue;
          c2d.beginPath();
          c2d.ellipse(pt.cx * SCALE, pt.cy * SCALE, rx, ry, 0, 0, TAU);
          c2d.fillStyle = `rgba(217, 119, 87, ${Math.max(0, Math.min(1, pt.opacity)).toFixed(3)})`;
          c2d.fill();
        }
      }
    }

    if (now - lastMetaTick >= 150) {
      lastMetaTick = now;
      const wallNow = Date.now();
      const loadingNodes = document.querySelectorAll('[data-testid="agent-loading"]');
      const telemetry = readLiveTurnTelemetry(loadingNodes[0] || null);

      if (telemetry.turnKey !== smoothTurnKey) {
        smoothTurnKey = telemetry.turnKey;
        smoothDisplayTokens = telemetry.tokens;
      } else if (telemetry.tokens > smoothDisplayTokens) {
        const diff = telemetry.tokens - smoothDisplayTokens;
        smoothDisplayTokens += Math.max(1, Math.ceil(diff * 0.28));
        if (smoothDisplayTokens > telemetry.tokens) smoothDisplayTokens = telemetry.tokens;
      } else if (telemetry.tokens < smoothDisplayTokens) {
        smoothDisplayTokens = telemetry.tokens;
      }

      for (let i = 0; i < loadingNodes.length; i++) {
        const st = loadingStateMap.get(loadingNodes[i]);
        if (!st) continue;
        if (st.spinner && telemetry.liveActionState) {
          setSpinnerState(st.spinner, telemetry.liveActionState);
        }
        const baseStart = telemetry.turnStartMs > 0 && wallNow - telemetry.turnStartMs < 3600 * 1000
          ? telemetry.turnStartMs
          : st.startedAt;
        const elapsedSec = Math.max(0, Math.floor((wallNow - baseStart) / 1000));
        if (st.metaEl) {
          const parts = [];
          if (elapsedSec >= 1) parts.push(formatDuration(elapsedSec));
          if (smoothDisplayTokens > 0) parts.push(formatTokens(smoothDisplayTokens));
          st.metaEl.textContent = parts.length > 0 ? `${parts.join(' · ')} · ` : '';
        }
        if (st.trailEl) {
          renderTrailInto(st.trailEl, telemetry.trail, st);
        }
      }

      const activeToolInsts = [];
      for (const inst of activeCanvases) {
        if (inst.isToolStep) {
          const p = inst.canvas.parentElement;
          const shEl = p && p.querySelector('.animate-shimmer-text');
          const shTxt = shEl ? shEl.textContent || '' : '';
          setSpinnerState(inst, classifyActionState(shTxt, 'code'));
          activeToolInsts.push(inst);
          if (!inst.timerEl || !inst.timerEl.isConnected) continue;
          const isThinkingLine = /^Thinking|^正在思考/i.test(shTxt.trim());
          const alreadyHasTime =
            /\b\d+\s*[smh]\b/i.test(shTxt) ||
            /\d+\s*[秒分]/.test(shTxt) ||
            !!(p && p.querySelector('[data-testid="tool-group-elapsed"]'));

          if (isThinkingLine) {
            const pieces = [];
            if (!alreadyHasTime) {
              const sec = Math.floor((wallNow - inst.wallStart) / 1000);
              if (sec >= 1) pieces.push(formatDuration(sec));
            }
            if (smoothDisplayTokens > 0) {
              pieces.push(formatTokens(smoothDisplayTokens));
            }
            if (pieces.length > 0) {
              inst.timerEl.textContent = alreadyHasTime ? `· ${pieces.join(' · ')}` : pieces.join(' · ');
              inst.timerEl.style.display = '';
            } else {
              inst.timerEl.textContent = '';
              inst.timerEl.style.display = 'none';
            }
          } else if (alreadyHasTime) {
            inst.timerEl.textContent = '';
            inst.timerEl.style.display = 'none';
          } else {
            const sec = Math.floor((wallNow - inst.wallStart) / 1000);
            inst.timerEl.textContent = sec >= 1 ? formatDuration(sec) : '';
            inst.timerEl.style.display = sec >= 1 ? '' : 'none';
          }
        }
      }

      // 将实时精简动作轨迹挂载到最后一个处于折叠态的活跃 tool-group-collapsible 下方（避免 agent-loading 不出现时看不到轨迹）
      const lastToolInst = activeToolInsts.length > 0 ? activeToolInsts[activeToolInsts.length - 1] : null;
      const toolTrailId = 'ag-claude-live-tool-trail';
      let toolTrailEl = document.getElementById(toolTrailId);
      const showOnToolGroup =
        loadingNodes.length === 0 &&
        lastToolInst &&
        lastToolInst.canvas.isConnected &&
        telemetry.trail &&
        telemetry.trail.length > 0;

      if (showOnToolGroup) {
        const btn = lastToolInst.canvas.closest('[data-testid="tool-group-collapsible"]') || lastToolInst.canvas.parentElement;
        const isExpanded = btn && btn.getAttribute('aria-expanded') === 'true';
        if (btn && btn.parentElement && !isExpanded) {
          if (!toolTrailEl) {
            toolTrailEl = document.createElement('div');
            toolTrailEl.id = toolTrailId;
            toolTrailEl.setAttribute('data-ag-claude-trail', '1');
            toolTrailEl.setAttribute('data-ag-no-i18n', '1');
            toolTrailEl.setAttribute('data-ag-plugin-ui', '1');
            toolTrailEl._trailState = { lastTrailSig: '' };
          }
          if (toolTrailEl.parentElement !== btn.parentElement || btn.nextSibling !== toolTrailEl) {
            btn.parentElement.insertBefore(toolTrailEl, btn.nextSibling);
          }
          renderTrailInto(toolTrailEl, telemetry.trail, toolTrailEl._trailState || (toolTrailEl._trailState = { lastTrailSig: '' }));
        } else if (toolTrailEl) {
          toolTrailEl.remove();
        }
      } else if (toolTrailEl) {
        toolTrailEl.remove();
      }
    }

    if (activeCanvases.size > 0) {
      animRaf = requestAnimationFrame(tickAll);
    }
  }

  function startLoopIfNeeded() {
    if (!animRaf && activeCanvases.size > 0) {
      animRaf = requestAnimationFrame(tickAll);
    }
  }

  function scanAndMountSpinners() {
    const loadingNodes = document.querySelectorAll('[data-testid="agent-loading"]');
    const wallNow = Date.now();
    for (let i = 0; i < loadingNodes.length; i++) {
      const host = loadingNodes[i];
      let statusEl = host.querySelector('[data-ag-claude-status="1"]');
      if (!statusEl) {
        statusEl = document.createElement('span');
        statusEl.setAttribute('data-ag-claude-status', '1');
        statusEl.setAttribute('data-ag-no-i18n', '1');
        statusEl.setAttribute('data-ag-plugin-ui', '1');

        const sp = createCanvasSpinner('think', false);
        activeCanvases.add(sp);

        const metaEl = document.createElement('span');
        metaEl.setAttribute('data-ag-claude-meta', '1');
        metaEl.textContent = '';

        const verbEl = document.createElement('span');
        verbEl.setAttribute('data-ag-claude-verb', '1');
        verbEl.textContent = 'Thinking';

        statusEl.appendChild(sp.canvas);
        statusEl.appendChild(metaEl);
        statusEl.appendChild(verbEl);
        host.appendChild(statusEl);

        const trailEl = document.createElement('div');
        trailEl.setAttribute('data-ag-claude-trail', '1');
        trailEl.setAttribute('data-ag-no-i18n', '1');
        trailEl.setAttribute('data-ag-plugin-ui', '1');
        host.appendChild(trailEl);

        host.setAttribute('data-ag-claude-live', '1');

        loadingStateMap.set(host, {
          startedAt: wallNow,
          metaEl,
          verbEl,
          trailEl,
          lastTrailSig: '',
          spinner: sp
        });
      }
    }

    const mounted = document.querySelectorAll('[data-ag-claude-svg="1"]');
    for (let i = 0; i < mounted.length; i++) {
      const el = mounted[i];
      if (el.closest('[data-ag-claude-status="1"]')) continue;
      const p = el.parentElement;
      if (!p || !p.querySelector('.animate-shimmer-text')) {
        el.remove();
        const orphanTimer = p && p.querySelector('.ag-claude-step-timer');
        if (orphanTimer) orphanTimer.remove();
      }
    }

    const shimmerNodes = document.querySelectorAll('.animate-shimmer-text');
    for (let i = 0; i < shimmerNodes.length; i++) {
      const sh = shimmerNodes[i];
      if (sh.closest('[data-testid="agent-loading"]')) continue;
      const parent = sh.parentElement;
      if (!parent) continue;
      if (parent.querySelector('[data-ag-claude-svg="1"]')) continue;
      const shTxt = (sh.textContent || '').trim();
      const isThinkingLine = /^Thinking|^正在思考/i.test(shTxt);
      const initState = classifyActionState(shTxt, isThinkingLine ? 'think' : 'code');
      const sp = createCanvasSpinner(initState, true);
      const alreadyHasTime =
        /\b\d+\s*[smh]\b/i.test(shTxt) ||
        /\d+\s*[秒分]/.test(shTxt) ||
        !!parent.querySelector('[data-testid="tool-group-elapsed"]');
      parent.insertBefore(sp.canvas, sh);
      if (!alreadyHasTime || isThinkingLine) {
        const stepTimer = document.createElement('span');
        stepTimer.className = 'ag-claude-step-timer';
        stepTimer.setAttribute('data-ag-no-i18n', '1');
        stepTimer.setAttribute('data-ag-plugin-ui', '1');
        stepTimer.style.display = 'none';
        sp.timerEl = stepTimer;
        if (sh.nextSibling) {
          parent.insertBefore(stepTimer, sh.nextSibling);
        } else {
          parent.appendChild(stepTimer);
        }
      }
      activeCanvases.add(sp);
    }

    if (shimmerNodes.length === 0) {
      const staleToolTrail = document.getElementById('ag-claude-live-tool-trail');
      if (staleToolTrail) staleToolTrail.remove();
    }

    // 在 DOM 变更时即刻采样当前活跃步骤的参数，避免 50ms 级快速读文件错过 tool args
    try {
      readLiveTurnTelemetry(loadingNodes[0] || null);
    } catch (e) {}

    startLoopIfNeeded();
  }

  scanAndMountSpinners();

  let obsRaf = 0;
  const obs = new MutationObserver(() => {
    if (obsRaf) return;
    obsRaf = requestAnimationFrame(() => {
      obsRaf = 0;
      scanAndMountSpinners();
    });
  });

  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (ctx && typeof ctx.onCleanup === 'function') {
    ctx.onCleanup(() => {
      try {
        obs.disconnect();
      } catch (e) {}
      if (obsRaf) {
        try {
          cancelAnimationFrame(obsRaf);
        } catch (e) {}
        obsRaf = 0;
      }
      if (animRaf) {
        try {
          cancelAnimationFrame(animRaf);
        } catch (e) {}
        animRaf = 0;
      }
      activeCanvases.clear();
      const el = document.getElementById(STYLE_ID);
      if (el) el.remove();
      const injectedStatus = document.querySelectorAll('[data-ag-claude-status="1"], [data-ag-claude-trail="1"]');
      for (let i = 0; i < injectedStatus.length; i++) {
        const host = injectedStatus[i].parentElement;
        if (host) host.removeAttribute('data-ag-claude-live');
        injectedStatus[i].remove();
      }
      const injectedSvgs = document.querySelectorAll('[data-ag-claude-svg="1"], .ag-claude-step-timer');
      for (let i = 0; i < injectedSvgs.length; i++) {
        injectedSvgs[i].remove();
      }
    });
  }
})();
