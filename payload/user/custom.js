/**
 * user/custom.js — Claude Code Desktop Dark Theme + CornerDots 6-State Retina Canvas Spinner
 * - 配色与布局：左侧栏 #1E1F1F / 竖线 #353536 / 选中 #363637 / 通栏主画布 #181818 / 顶栏底线 #2A2A2B
 * - 统一协调字号：全对话区统一 14px / 代码 13px / 左侧栏 13px
 * - 规划卡片：实心灰勾（done）/ 2.0s 沉稳细圆环（in_progress）/ 虚线圆环（pending）
 * - 6 形态动效（1:1 移植自 sentacraft/corner-dots，16x16 Retina Canvas + seam -> out -> hub -> in -> loop 状态机）：
 *   1) think   : 思考、等第一个回复（3 点俯仰 3D 陀螺环）
 *   2) default : 输出文字、无具体类别（3 点水平景深呼吸）
 *   3) read    : 读文件、搜索代码（3 点 60° 星形穿心缩放）
 *   4) search  : 联网搜索（3 点水平旋转木马）
 *   5) code    : 运行命令（4 点正方形弧线对角互换）
 *   6) write   : 改文件（3 点弹性挤压拉伸双连跳）
 */

(function () {
  const OLD_SPINNER_STYLE_ID = 'ag-user-claude-spinner-style';
  const oldEl = document.getElementById(OLD_SPINNER_STYLE_ID);
  if (oldEl) oldEl.remove();

  const STYLE_ID = 'ag-user-claude-dark-theme';
  const checkSvgDark =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">' +
    '<circle cx="8" cy="8" r="7" fill="#85858A"/>' +
    '<path d="M5.1 8.2L7.1 10.2L11.0 6.0" stroke="#181818" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  const checkUrlDark = `url("data:image/svg+xml,${encodeURIComponent(checkSvgDark)}")`;

  const checkSvgLight =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">' +
    '<circle cx="8" cy="8" r="7" fill="#8E8E93"/>' +
    '<path d="M5.1 8.2L7.1 10.2L11.0 6.0" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  const checkUrlLight = `url("data:image/svg+xml,${encodeURIComponent(checkSvgLight)}")`;

  const css = `
/* ============================================================================
 * 1) 浅色模式配色变量（中性干净 Claude Desktop Light）
 * ============================================================================ */
html:not([data-ag-theme-mode="dark"]),
html:not([data-ag-theme-mode="dark"]) body:not(.dark) {
  --background: #FFFFFF !important;
  --body-background: #FFFFFF !important;
  --content: #FFFFFF !important;
  --vscode-editor-background: #FFFFFF !important;

  --sidebar: #F7F7F8 !important;
  --shell: #FFFFFF !important;
  --vscode-sideBar-background: #F7F7F8 !important;
  --sidebar-secondary: #E8E8EB !important;
  --sidebar-muted: #EFEFF1 !important;
  --sidebar-border: #E8E8EA !important;

  --card: #F7F7F8 !important;
  --popover: #FFFFFF !important;
  --popover-foreground: #1C1C1E !important;
  --glass: #F7F7F8 !important;
  --border: #E8E8EA !important;
  --card-border: #E8E8EA !important;
  --card-edge: #E8E8EA !important;
  --sash-line: #E8E8EA !important;
  --glass-border: rgba(0, 0, 0, 0.08) !important;

  --secondary: rgba(0, 0, 0, 0.045) !important;
  --muted: rgba(0, 0, 0, 0.03) !important;

  --foreground: #242426 !important;
  --vscode-foreground: #242426 !important;
  --secondary-foreground: #55555A !important;
  --muted-foreground: #7A7A80 !important;
  --placeholder: #9A9AA0 !important;
  --link: #2563EB !important;
  --color-link: #2563EB !important;

  --primary: #D97757 !important;
  --accent: #D97757 !important;
  --cta: #D97757 !important;
  --primary-foreground: #FFFFFF !important;
  --cta-foreground: #FFFFFF !important;

  --syntax-comment: #6E7781 !important;
  --syntax-punctuation: #57606A !important;
  --syntax-property: #0550AE !important;
  --syntax-deleted: #CF222E !important;
  --syntax-inserted: #116329 !important;
  --syntax-tag: #116329 !important;
  --syntax-constant: #0550AE !important;
  --syntax-number: #0550AE !important;
  --syntax-string: #0A3069 !important;
  --syntax-attr-name: #953800 !important;
  --syntax-builtin: #953800 !important;
  --syntax-operator: #24292F !important;
  --syntax-variable: #24292F !important;
  --syntax-attr-value: #0A3069 !important;
  --syntax-keyword: #CF222E !important;
  --syntax-function: #8250DF !important;
  --syntax-class-name: #953800 !important;
  --syntax-regex: #0A3069 !important;
  --syntax-default-fg: #24292F !important;

  --font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  --editor-font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
}

/* ============================================================================
 * 2) 深色模式配色变量（中性石墨 Claude Desktop Dark）
 * ============================================================================ */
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
  --sidebar-secondary: #303032 !important;
  --sidebar-muted: #282829 !important;
  --sidebar-border: #2B2B2C !important;

  --card: #202021 !important;
  --popover: #222223 !important;
  --popover-foreground: #E2E2E4 !important;
  --glass: #202021 !important;
  --border: #262628 !important;
  --card-border: #262628 !important;
  --card-edge: #262628 !important;
  --sash-line: #2B2B2C !important;
  --glass-border: rgba(255, 255, 255, 0.07) !important;

  --secondary: rgba(255, 255, 255, 0.06) !important;
  --muted: rgba(255, 255, 255, 0.04) !important;

  --foreground: #DCDCDD !important;
  --vscode-foreground: #DCDCDD !important;
  --secondary-foreground: #B8B8BC !important;
  --muted-foreground: #8A8A8E !important;
  --placeholder: #6E6E72 !important;
  --link: #6CA4F8 !important;
  --color-link: #6CA4F8 !important;

  --primary: #D97757 !important;
  --accent: #D97757 !important;
  --cta: #D97757 !important;
  --primary-foreground: #FFFFFF !important;
  --cta-foreground: #FFFFFF !important;

  --onyx-frame: #1E1F1F !important;
  --onyx-well: #1E1F1F !important;
  --onyx-raised: #232324 !important;
  --onyx-selected: #303032 !important;
  --onyx-key: #262627 !important;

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

/* ============================================================================
 * 3) 统一无衬线字体与 macOS 原生标准字重（浅色 / 深色通用，覆盖原生 font-weight: 350）
 * ============================================================================ */
body,
[data-testid="agent-response"],
[data-testid="user-message-content"],
[data-testid="conversation-row-sidebar"],
[data-testid="sidebar-navigation-items"] {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  font-weight: 400 !important;
  -webkit-font-smoothing: antialiased;
}

[data-testid="agent-response"],
[data-testid="agent-response"] p,
[data-testid="agent-response"] li,
[data-testid="agent-response"] td,
[data-testid="agent-response"] th,
[data-testid="agent-response"] blockquote,
[data-testid="user-message-content"],
[data-testid="worked-for-collapsible"],
[data-testid="tool-group-collapsible"],
[data-testid="tool-group-elapsed"],
[data-testid="step-plan-item"],
[data-testid="step-plan-item"] span,
[data-step-list="true"] button,
[data-step-list="true"] span,
[data-testid="conversation-view"] .animate-shimmer-text,
[data-testid="conversation-view"] .shimmer-text-content,
[data-testid="changed-files-card"],
[data-testid="changed-files-card"] span,
[data-testid="agent-input-box"] [contenteditable="true"] {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  font-size: 14px !important;
  font-weight: 400 !important;
  line-height: 1.68 !important;
}

[data-testid="agent-response"],
[data-testid="agent-response"] p,
[data-testid="agent-response"] li,
[data-testid="agent-response"] td {
  color: #242426 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"],
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] p,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] li,
html[data-ag-theme-mode="dark"] [data-testid="agent-response"] td {
  color: #DCDCDD !important;
}

[data-testid="agent-response"] strong {
  color: #141416 !important;
  font-weight: 600 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] strong {
  color: #ECECED !important;
}

[data-testid="agent-response"] a {
  color: #2563EB !important;
  text-decoration: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] a {
  color: #6CA4F8 !important;
}

[data-testid="agent-response"] a:hover {
  text-decoration: underline !important;
  text-underline-offset: 2px !important;
}

[data-testid="step-plan-item"],
[data-testid="step-plan-item"] span {
  font-size: 13px !important;
  line-height: 1.4 !important;
}

[data-testid="worked-for-collapsible"],
[data-testid="tool-group-collapsible"],
[data-testid="tool-group-elapsed"],
[data-step-list="true"] button,
[data-step-list="true"] span,
[data-testid="conversation-view"] .animate-shimmer-text,
[data-testid="conversation-view"] .shimmer-text-content {
  line-height: 1.45 !important;
}

[data-testid="agent-response"] h1 {
  color: #141416 !important;
  font-size: 17px !important;
  font-weight: 600 !important;
  line-height: 1.42 !important;
  margin: 18px 0 8px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h1 {
  color: #ECECED !important;
}

[data-testid="agent-response"] h2 {
  color: #141416 !important;
  font-size: 15.5px !important;
  font-weight: 600 !important;
  line-height: 1.42 !important;
  margin: 16px 0 8px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h2 {
  color: #ECECED !important;
}

[data-testid="agent-response"] h3 {
  color: #1C1C1E !important;
  font-size: 14.5px !important;
  font-weight: 600 !important;
  line-height: 1.45 !important;
  margin: 14px 0 6px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] h3 {
  color: #EAEAEB !important;
}

[data-testid="agent-response"] p {
  margin-top: 0 !important;
  margin-bottom: 10px !important;
}

[data-testid="agent-response"] p:last-child {
  margin-bottom: 0 !important;
}

[data-testid="agent-response"] ul,
[data-testid="agent-response"] ol {
  margin: 6px 0 10px !important;
}

[data-testid="agent-response"] li {
  margin: 3px 0 !important;
}

[data-testid="agent-response"] pre,
[data-testid="agent-response"] pre code {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
  font-size: 13px !important;
  font-weight: 400 !important;
  line-height: 1.55 !important;
}

[data-testid="agent-response"] :not(pre) > code {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
  font-size: 12.5px !important;
  font-weight: 400 !important;
  line-height: 1.4 !important;
}

[data-testid="conversation-row-sidebar"],
.agy-sidebar-raised,
[data-testid="sidebar-navigation-items"] a,
[data-testid="sidebar-navigation-items"] button {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", sans-serif !important;
  font-size: 13px !important;
  font-weight: 400 !important;
}

/* ============================================================================
 * 4) 左侧栏：浅色 #F7F7F8 + #E8E8EA 竖线 / 深色 #1E1F1F + #2B2B2C 竖线
 * ============================================================================ */
.bg-sidebar {
  background-color: #F7F7F8 !important;
}

html[data-ag-theme-mode="dark"] .bg-sidebar {
  background-color: #1E1F1F !important;
}

.h-full.w-full.flex.flex-col.pb-2.bg-sidebar {
  border-right: 1px solid #E8E8EA !important;
}

html[data-ag-theme-mode="dark"] .h-full.w-full.flex.flex-col.pb-2.bg-sidebar {
  border-right: 1px solid #2B2B2C !important;
}

.agy-sidebar-raised,
button.agy-sidebar-raised,
[data-testid="new-conversation-button"] {
  background: transparent !important;
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
  border-radius: 8px !important;
}

.agy-sidebar-raised:hover,
button.agy-sidebar-raised:hover,
[data-testid="new-conversation-button"]:hover {
  background-color: #EFEFF1 !important;
}

html[data-ag-theme-mode="dark"] .agy-sidebar-raised:hover,
html[data-ag-theme-mode="dark"] button.agy-sidebar-raised:hover,
html[data-ag-theme-mode="dark"] [data-testid="new-conversation-button"]:hover {
  background-color: #282829 !important;
}

/* ============================================================================
 * 5) 右侧主区域：去除圆角内嵌框与外边距，顶部栏 + 主画布通栏
 * ============================================================================ */
.browser-hole-opaque {
  background-color: #FFFFFF !important;
}

html[data-ag-theme-mode="dark"] .browser-hole-opaque {
  background-color: #181818 !important;
}

.browser-hole-opaque > .shrink-0 {
  background-color: #FFFFFF !important;
  border-bottom: 1px solid #ECECEE !important;
}

html[data-ag-theme-mode="dark"] .browser-hole-opaque > .shrink-0 {
  background-color: #181818 !important;
  border-bottom: 1px solid #252526 !important;
}

.browser-hole-opaque > .flex-1.min-h-0.flex.flex-col {
  margin: 0 !important;
  border-radius: 0 !important;
  background-color: #FFFFFF !important;
  box-shadow: none !important;
  border: none !important;
}

html[data-ag-theme-mode="dark"] .browser-hole-opaque > .flex-1.min-h-0.flex.flex-col {
  background-color: #181818 !important;
}

/* 左侧栏对话行：纯中性无框圆角胶囊（基础态与选中态严格同盒模型，彻底消除切换 1px 跳动） */
[data-testid="conversation-row-sidebar"] {
  border-radius: 8px !important;
  border: none !important;
  box-shadow: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
  transition: background-color 120ms ease !important;
}

[data-testid="conversation-row-sidebar"][data-selected="true"] {
  background-color: #E8E8EB !important;
  color: #141416 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"][data-selected="true"] {
  background-color: #303032 !important;
  color: #ECECED !important;
}

[data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]) {
  background-color: #EFEFF1 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]) {
  background-color: #282829 !important;
}

/* 隐藏侧栏离线远端设备占位：交由虚拟列表自身 ResizeObserver 零高度折叠，绝不手动篡改其他分区 translateY */
[data-ag-hidden-offline="1"] {
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  border: 0 !important;
  overflow: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
}

/* 左侧栏运行中状态：极简呼吸圆点（浅色 / 深色通用） */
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

[data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 14px !important;
  height: 14px !important;
  opacity: 1 !important;
}

[data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"] > span {
  display: none !important;
}

[data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"]::before {
  content: "" !important;
  display: block !important;
  width: 6px !important;
  height: 6px !important;
  border-radius: 9999px !important;
  background-color: #7E7E84 !important;
  animation: ag-claude-sidebar-dot-pulse 1.5s ease-in-out infinite !important;
}

html[data-ag-theme-mode="dark"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"]::before {
  background-color: #9A9A9B !important;
}

/* ============================================================================
 * 6) 规划列表卡片 [data-testid="step-plan"] — 1:1 对齐 Claude Desktop（浅色 / 深色通用）
 * ============================================================================ */
@keyframes ag-claude-plan-spin {
  to {
    transform: rotate(360deg);
  }
}

[data-testid="step-plan"] {
  background-color: transparent !important;
  border: 1px solid rgba(0, 0, 0, 0.085) !important;
  border-radius: 10px !important;
  padding: 10px 14px !important;
  margin: 6px 0 !important;
  box-shadow: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan"] {
  border: 1px solid rgba(255, 255, 255, 0.075) !important;
}

[data-testid="step-plan"] > ol {
  display: flex !important;
  flex-direction: column !important;
  padding: 0 !important;
  margin: 0 !important;
  gap: 6px !important;
}

[data-testid="step-plan"] > ol > li,
[data-testid="step-plan-item"] {
  padding: 0 !important;
  margin: 0 !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  min-height: 20px !important;
  gap: 8px !important;
  align-items: center !important;
}

[data-testid="step-plan-item"] > span:first-child {
  width: 14px !important;
  height: 14px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex-shrink: 0 !important;
}

[data-testid="step-plan-item"] > span:first-child > svg,
[data-testid="step-plan-item"] > span:first-child > [data-testid="status-loading-spinner"] {
  display: none !important;
}

[data-testid="step-plan-item"][data-status="done"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 13px !important;
  height: 13px !important;
  background-image: ${checkUrlLight} !important;
  background-size: contain !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="done"] > span:first-child::before {
  background-image: ${checkUrlDark} !important;
}

[data-testid="step-plan-item"][data-status="done"] > span:nth-child(2) {
  color: #7A7A80 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="done"] > span:nth-child(2) {
  color: #96969A !important;
}

[data-testid="step-plan-item"][data-status="in_progress"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 9999px !important;
  border: 1.5px solid #DCDCE0 !important;
  border-top-color: #3A3A3E !important;
  border-right-color: #8A8A90 !important;
  animation: ag-claude-plan-spin 2.0s linear infinite !important;
  box-sizing: border-box !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="in_progress"] > span:first-child::before {
  border: 1.5px solid #3C3C40 !important;
  border-top-color: #DCDCE0 !important;
  border-right-color: #9A9A9E !important;
}

[data-testid="step-plan-item"][data-status="in_progress"] > span:nth-child(2) {
  color: #1C1C1E !important;
  font-weight: 500 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="in_progress"] > span:nth-child(2) {
  color: #ECECED !important;
}

[data-testid="step-plan-item"][data-status="pending"] > span:first-child::before {
  content: "" !important;
  display: block !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 9999px !important;
  border: 1.4px dashed #AEAEB4 !important;
  box-sizing: border-box !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="pending"] > span:first-child::before {
  border: 1.4px dashed #5A5A5E !important;
}

[data-testid="step-plan-item"][data-status="pending"] > span:nth-child(2) {
  color: #7A7A80 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="step-plan-item"][data-status="pending"] > span:nth-child(2) {
  color: #96969A !important;
}

/* ============================================================================
 * 7) Markdown 代码块、无外框表格、引用块（浅色 / 深色通用）
 * ============================================================================ */
[data-testid="agent-response"] pre {
  background-color: #F7F7F8 !important;
  border: 1px solid #E6E6EA !important;
  border-radius: 12px !important;
  margin: 12px 0 !important;
  box-shadow: none !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] pre {
  background-color: #1A1A1B !important;
  border: 1px solid #272729 !important;
}

.agy-md-table,
.md-table-frame {
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}

[data-testid="agent-response"] table,
.md-table-el {
  border-collapse: collapse !important;
  width: 100% !important;
  margin: 4px 0 !important;
  background: transparent !important;
}

[data-testid="agent-response"] thead tr,
.md-table-el thead tr {
  border-bottom: 1px solid rgba(0, 0, 0, 0.12) !important;
  background: transparent !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] thead tr,
html[data-ag-theme-mode="dark"] .md-table-el thead tr {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

[data-testid="agent-response"] tbody tr,
.md-table-el tbody tr {
  border-bottom: 1px solid rgba(0, 0, 0, 0.065) !important;
  background: transparent !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] tbody tr,
html[data-ag-theme-mode="dark"] .md-table-el tbody tr {
  border-bottom: 1px solid rgba(255, 255, 255, 0.065) !important;
}

[data-testid="agent-response"] th,
[data-testid="agent-response"] td,
.md-table-el th,
.md-table-el td {
  border-left: none !important;
  border-right: none !important;
  border-top: none !important;
  background: transparent !important;
  padding: 11px 16px 11px 0 !important;
}

[data-testid="agent-response"] th,
.md-table-el th {
  color: #141416 !important;
  font-weight: 600 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] th,
html[data-ag-theme-mode="dark"] .md-table-el th {
  color: #ECECED !important;
}

[data-testid="agent-response"] blockquote {
  background: transparent !important;
  color: #66666B !important;
  margin: 10px 0 !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] blockquote {
  color: #9A9A9E !important;
}

[data-testid="agent-response"] blockquote::before {
  background-color: #D0D0D6 !important;
  width: 2.5px !important;
}

html[data-ag-theme-mode="dark"] [data-testid="agent-response"] blockquote::before {
  background-color: #464649 !important;
}

/* ============================================================================
 * 8) 用户消息气泡与底部单层输入框（浅色 / 深色通用，彻底消除双层外框）
 * ============================================================================ */
.agy-user-bubble {
  background-color: #F2F2F4 !important;
  box-shadow: none !important;
  border: none !important;
  border-radius: 16px !important;
}

html[data-ag-theme-mode="dark"] .agy-user-bubble {
  background-color: #262627 !important;
}

.agy-user-bubble-frame {
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: 16px !important;
}

html .surface-composer,
html .surface-composer.bg-card-border,
html #antigravity\.agentSidePanelInputBox,
html[data-ag-wax-seal] .surface-composer,
html[data-ag-wax-seal] .surface-composer.bg-card-border,
html[data-ag-wax-seal] #antigravity\.agentSidePanelInputBox,
html[data-ag-wax-seal] .surface-composer:is(:hover, :focus-within),
html[data-ag-wax-seal] .surface-composer.bg-card-border:is(:hover, :focus-within),
html[data-ag-wax-seal] #antigravity\.agentSidePanelInputBox:is(:hover, :focus-within) {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
  padding: 0 !important;
  border-radius: 16px !important;
}

html body .surface-composer > .surface-composer-card,
html body .surface-composer-card,
html body [id="antigravity.agentSidePanelInputBox"] .surface-composer-card {
  background-color: #FFFFFF !important;
  border: 1px solid #DFDFE3 !important;
  border-radius: 16px !important;
  box-shadow: none !important;
  outline: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
  --tw-shadow: 0 0 #0000 !important;
}

html[data-ag-theme-mode="dark"] body .surface-composer > .surface-composer-card,
html[data-ag-theme-mode="dark"] body .surface-composer-card,
html[data-ag-theme-mode="dark"] body [id="antigravity.agentSidePanelInputBox"] .surface-composer-card {
  background-color: #232324 !important;
  border: 1px solid #333335 !important;
}

html body .surface-composer:focus-within > .surface-composer-card,
html body .surface-composer-card:focus-within,
html body [id="antigravity.agentSidePanelInputBox"]:focus-within .surface-composer-card {
  border: 1px solid #C2C2C8 !important;
  box-shadow: none !important;
  outline: none !important;
}

html[data-ag-theme-mode="dark"] body .surface-composer:focus-within > .surface-composer-card,
html[data-ag-theme-mode="dark"] body .surface-composer-card:focus-within,
html[data-ag-theme-mode="dark"] body [id="antigravity.agentSidePanelInputBox"]:focus-within .surface-composer-card {
  border: 1px solid #454548 !important;
}

/* ============================================================================
 * 9) Retina 高清 Canvas 弹簧粒子微动效容器 & 状态行（浅色 / 深色通用）
 * ============================================================================ */
.ag-claude-canvas-spinner {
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

.ag-claude-step-timer {
  color: #6E6E73 !important;
  font-variant-numeric: tabular-nums !important;
  font-size: 14px !important;
  line-height: 20px !important;
  margin-left: 6px !important;
  flex-shrink: 0 !important;
}

html[data-ag-theme-mode="dark"] .ag-claude-step-timer {
  color: #8C8C8E !important;
}

[data-testid="agent-loading"][data-ag-claude-live="1"] > .animate-shimmer-text {
  display: none !important;
}

[data-ag-claude-status="1"] {
  display: inline-flex !important;
  align-items: center !important;
  gap: 0px !important;
  font-size: 14px !important;
  line-height: 20px !important;
  user-select: none !important;
}

[data-ag-claude-meta="1"] {
  color: #6E6E73;
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  line-height: 20px;
  white-space: pre;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-meta="1"] {
  color: #8C8C8E;
}

[data-ag-claude-verb="1"] {
  color: transparent;
  font-size: 14px;
  line-height: 20px;
  background: linear-gradient(
    90deg,
    #6E6E73 0%,
    #6E6E73 30%,
    #2C2C2E 50%,
    #6E6E73 70%,
    #6E6E73 100%
  );
  background-size: 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ag-claude-text-shimmer 2.4s linear infinite;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-verb="1"] {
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
}

[data-ag-claude-timer="1"] {
  color: #6E6E73;
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  line-height: 20px;
}

html[data-ag-theme-mode="dark"] [data-ag-claude-timer="1"] {
  color: #8C8C8E;
}

html[data-ag-window-hidden="1"] [data-ag-claude-verb="1"],
html[data-ag-window-hidden="1"] [data-testid="step-plan-item"][data-status="in_progress"] > span:first-child::before,
html[data-ag-window-hidden="1"] [data-testid="conversation-row-sidebar"] [data-testid="status-loading-spinner"]::before {
  animation-play-state: paused !important;
}

/* 隐藏 Antigravity 冬季/节日飘雪冰霜彩蛋层 */
[data-testid^="holiday-"] {
  display: none !important;
}

/* 行内代码胶囊（对齐 Claude 无边框轻透灰底，浅色 / 深色通用） */
:not(pre) > code {
  background-color: rgba(0, 0, 0, 0.055) !important;
  border: none !important;
  border-radius: 5px !important;
  padding: 1.5px 5.5px !important;
  color: #2A2A2E !important;
}

html[data-ag-theme-mode="dark"] :not(pre) > code {
  background-color: rgba(255, 255, 255, 0.075) !important;
  color: #D6D6D8 !important;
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
  const OUT_DURATION = 0.14;
  const IN_DURATION = 0.18;
  const MAX_SEAM_WAIT = 0.12;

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

  // 优先按真实工具名精确映射到 Claude 原版 6 种状态：
  //   think   : 思考、等第一个回复
  //   default : 输出文字、无具体类别
  //   read    : 读文件、搜索代码
  //   search  : 联网搜索
  //   code    : 运行命令
  //   write   : 改文件
  function classifyToolName(toolName) {
    const n = String(toolName || '').trim().toLowerCase();
    if (!n || n === 'update_focus' || n === 'update_steps') return null;
    if (/^(search_web|web_search|read_url_content|fetch_url|browse_web|open_browser_url)$|web_search|search_web|^browser_/.test(n)) return 'search';
    if (/^(read_file|view_file|view_file_outline|view_code_item|grep_search|find_by_name|list_dir|list_resources|read_resource|search_marketplace|glob|grep|ripgrep)$/.test(n)) {
      return 'read';
    }
    if (/^(edit_file|write_file|write_to_file|replace_file_content|multi_replace_file_content|patch_file)$/.test(n)) {
      return 'write';
    }
    if (/^(run_command|command_status|send_command_input|run_workflow|execute_command|bash|shell)$/.test(n)) {
      return 'code';
    }
    // 未识别的工具（如 invoke_subagent、MCP 工具等）返回 null，交给文案分类兜底，避免返回 truthy 的 'default' 覆盖文案分类并引发状态打架
    return null;
  }

  // 文案兜底映射（与 Claude 原版 6 态严格对齐）
  function classifyActionState(text, fallback) {
    const fb = fallback === undefined ? 'default' : fallback;
    const s = String(text || '').trim();
    if (!s) return fb;
    // 1) 联网搜索 / 浏览器 -> search
    if (/\b(web|internet|online|google|url|http|fetch\w*|brows\w*|search_web)\b|联网|网页|网上搜|搜索引擎|浏览器/i.test(s)) return 'search';
    // 2) 改文件 -> write
    if (/\b(edit\w*|writ\w*|wrote|patch\w*|modif\w*|rewrit\w*|save file|create file|update file)\b|改文件|写文件|写入|修改文件|编辑文件/i.test(s)) return 'write';
    // 3) 读文件、搜索代码 -> read
    if (/\b(read\w*|view\w*|inspect\w*|check\w*|list\w*|analyz\w*|audit\w*|sampl\w*|measur\w*|prob\w*|explor\w*|compar\w*|grep\w*|find\w*|search\w*|glob|lookup|scan\w*)\b|读取|查看|排查|核对|检查|采样|分析|搜索代码|搜代码|查找|检索/i.test(s)) return 'read';
    // 4) 运行命令 -> code
    if (/\b(run\w*|exec\w*|build\w*|test\w*|verif\w*|inject\w*|install\w*|deploy\w*|compil\w*|shell|command\w*|terminal|script\w*|npm|node|git|bash|zsh)\b|运行|执行|命令|验证|注入|编译|测试/i.test(s)) return 'code';
    // 5) 思考、等第一个回复 -> think
    if (/\b(think\w*|reason\w*|ponder\w*|plan\w*|prepar\w*)\b|思考|规划|准备/i.test(s)) return 'think';
    // 6) 输出文字、无具体类别 -> default
    return fb;
  }

  // 工具行状态唯一真相来源（供挂载与 50ms 轮询共同调用，彻底杜绝两套逻辑互斥抽风）
  function resolveToolStepState(shTxt, telemetry) {
    const trimmed = String(shTxt || '').trim();
    if (/^Thinking|^正在思考/i.test(trimmed)) return 'think';
    if (/^Using browser\b|正在使用浏览器/i.test(trimmed)) return 'search';
    if (telemetry && telemetry.activeToolState) return telemetry.activeToolState;
    return classifyActionState(trimmed, 'default');
  }

  // 跨 React 卸载/重挂的状态接力快照，防止切步骤重新挂载 DOM 时突兀硬切
  let lastLiveSnapshot = {
    state: null,
    phase: 0,
    pose: null,
    at: 0
  };

  const STATE_SWITCH_DEBOUNCE_MS = 180;

  function setSpinnerState(inst, nextState) {
    const st = STATE_CONFIGS[nextState] ? nextState : 'think';
    const now = performance.now();

    if (st === inst.currentState) {
      inst.pendingState = null;
      inst.pendingSince = 0;
      inst.queuedState = null;
      return;
    }

    // 轻量防抖：目标状态需连续稳定 >= 180ms 才提交切换，免疫瞬时 DOM/文案抖动
    if (inst.pendingState !== st) {
      inst.pendingState = st;
      inst.pendingSince = now;
      return;
    }
    if (now - inst.pendingSince < STATE_SWITCH_DEBOUNCE_MS) {
      return;
    }

    if (inst.transitionPhase === 'loop') {
      inst.queuedState = st;
      const cfg = STATE_CONFIGS[inst.currentState];
      const waitSec = (nextSeamAfter(inst.phase, cfg.seams) - inst.phase) * cfg.period;
      // 距离最近 seam 超过 0.12s 时不等半圈，从当前真实帧姿态平滑缩进中心 hub
      if (waitSec > MAX_SEAM_WAIT) {
        inst.customOutPose = inst.lastPose || evaluateState(inst.currentState, inst.phase);
        inst.elapsed = 0;
        inst.transitionPhase = 'out';
      }
    } else {
      // 在 out 或 in 过渡期间绝不中途打断回缩（避免半绽放反复回弹抽风），仅排队等待本段过渡完成
      inst.queuedState = st;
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
      pendingState: null,
      pendingSince: 0,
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
    if (!steps || steps.length === 0) return { tokens: 0, turnKey: '', turnStartMs: 0, liveActionState: 'think' };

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
    let liveActionState = 'think';
    let activeToolState = null;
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

      if (s.step.case === 'generic' && s.status === 2) {
        const tn = s.metadata && s.metadata.toolCall && s.metadata.toolCall.name;
        const byTool = classifyToolName(tn);
        if (byTool) {
          activeToolState = byTool;
        } else {
          const summary = s.metadata && (s.metadata.toolSummary || s.metadata.toolAction);
          activeToolState = summary ? classifyActionState(summary, null) : null;
        }
      }

      if (i === steps.length - 1) {
        if (s.step.case === 'plannerResponse' && s.step.value) {
          const v = s.step.value;
          if (v.response && v.response.length > 0) {
            liveActionState = 'default';
          } else {
            liveActionState = 'think';
          }
        } else {
          const tn = s.metadata && s.metadata.toolCall && s.metadata.toolCall.name;
          const byTool = classifyToolName(tn);
          if (byTool) {
            liveActionState = byTool;
          } else if (s.metadata && (s.metadata.toolSummary || s.metadata.toolAction)) {
            liveActionState = classifyActionState(s.metadata.toolSummary || s.metadata.toolAction, 'default');
          } else {
            liveActionState = 'default';
          }
        }
      }
    }

    return { tokens, turnKey, turnStartMs, liveActionState, activeToolState };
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

    if (now - lastMetaTick >= 50) {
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
          const nextMeta = parts.length > 0 ? `${parts.join(' · ')} · ` : '';
          if (st.metaEl.textContent !== nextMeta) {
            st.metaEl.textContent = nextMeta;
          }
        }
      }

      for (const inst of activeCanvases) {
        if (inst.isToolStep) {
          const p = inst.canvas.parentElement;
          const shEl = p && p.querySelector('.animate-shimmer-text');
          const shTxt = shEl ? shEl.textContent || '' : '';
          const isThinkingLine = /^Thinking|^正在思考/i.test(shTxt.trim());
          setSpinnerState(inst, resolveToolStepState(shTxt, telemetry));
          if (!inst.timerEl || !inst.timerEl.isConnected) continue;
          const alreadyHasTime =
            /\b\d+\s*[smh]\b/i.test(shTxt) ||
            /\d+\s*[秒分]/.test(shTxt) ||
            !!(p && p.querySelector('[data-testid="tool-group-elapsed"]'));

          let nextTimerText = '';
          let nextTimerDisplay = 'none';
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
              nextTimerText = alreadyHasTime ? `· ${pieces.join(' · ')}` : pieces.join(' · ');
              nextTimerDisplay = '';
            }
          } else if (!alreadyHasTime) {
            const sec = Math.floor((wallNow - inst.wallStart) / 1000);
            if (sec >= 1) {
              nextTimerText = formatDuration(sec);
              nextTimerDisplay = '';
            }
          }
          if (inst.timerEl.textContent !== nextTimerText) {
            inst.timerEl.textContent = nextTimerText;
          }
          if (inst.timerEl.style.display !== nextTimerDisplay) {
            inst.timerEl.style.display = nextTimerDisplay;
          }
        }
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
        host.setAttribute('data-ag-claude-live', '1');

        loadingStateMap.set(host, {
          startedAt: wallNow,
          metaEl,
          verbEl,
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
    let scanTelemetry = null;
    for (let i = 0; i < shimmerNodes.length; i++) {
      const sh = shimmerNodes[i];
      if (sh.closest('[data-testid="agent-loading"]')) continue;
      const parent = sh.parentElement;
      if (!parent) continue;
      if (parent.querySelector('[data-ag-claude-svg="1"]')) continue;
      if (!scanTelemetry) scanTelemetry = readLiveTurnTelemetry(sh);
      const shTxt = (sh.textContent || '').trim();
      const isThinkingLine = /^Thinking|^正在思考/i.test(shTxt);
      const initState = resolveToolStepState(shTxt, scanTelemetry);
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

    // 文本或节点刚变化时使用同一套 resolveToolStepState 同步目标状态（与 tickAll 100% 一致）
    for (const inst of activeCanvases) {
      if (inst.isToolStep && inst.canvas.isConnected) {
        const p = inst.canvas.parentElement;
        const shEl = p && p.querySelector('.animate-shimmer-text');
        const shTxt = shEl ? (shEl.textContent || '').trim() : '';
        if (shTxt) {
          if (!scanTelemetry) scanTelemetry = readLiveTurnTelemetry(shEl);
          setSpinnerState(inst, resolveToolStepState(shTxt, scanTelemetry));
        }
      }
    }

    startLoopIfNeeded();
  }

  // ============================================================================
  // 侧栏对话「创建顺序防跳位锁」（Codex 风格：新对话排最顶，老对话发消息绝不再跳位）
  // - 仅在同一分组的既有 translateY 槽位内重排坐标，不改 React DOM、不动 Pinned 区
  // - 拖拽期间自动暂停，手动拖拽落位后自动更新并记住你的新顺序
  // ============================================================================
  const ORDER_STORAGE_KEY = 'ag_claude_sidebar_created_order_v1';
  let sidebarOrderStore = null;

  function loadSidebarOrderStore() {
    if (sidebarOrderStore) return sidebarOrderStore;
    try {
      const raw = localStorage.getItem(ORDER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.ranks && typeof parsed.ranks === 'object') {
          sidebarOrderStore = {
            minRank: Number.isFinite(parsed.minRank) ? parsed.minRank : 0,
            nextInit: Number.isFinite(parsed.nextInit) ? parsed.nextInit : 0,
            seeded: !!parsed.seeded,
            ranks: parsed.ranks
          };
          return sidebarOrderStore;
        }
      }
    } catch (e) {}
    sidebarOrderStore = { minRank: 0, nextInit: 0, seeded: false, ranks: {} };
    return sidebarOrderStore;
  }

  function saveSidebarOrderStore() {
    if (!sidebarOrderStore) return;
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(sidebarOrderStore));
    } catch (e) {}
  }

  function parseTranslateY(el) {
    const inline = el.style && el.style.transform ? el.style.transform : '';
    const m1 = inline.match(/translateY\(([-\d.]+)px\)/);
    if (m1) return parseFloat(m1[1]);
    const cs = getComputedStyle(el).transform;
    const m2 = cs && cs.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,[^,]+,\s*([-\d.]+)\)/);
    return m2 ? parseFloat(m2[1]) : NaN;
  }

  let isApplyingSidebarOrder = false;
  let sidebarDragActive = false;
  let sidebarDragStartY = 0;
  let sidebarDragMoved = false;
  let sidebarDragSecId = null;
  let sidebarDragAdoptTimer = null;

  // 隐藏侧栏中已离线的远端设备占位（如 "<host> · Offline" / "Its projects appear when it reconnects."）
  function isOfflineComputerItem(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.getAttribute('data-sidebar-row-id')) return false;
    if (el.querySelector && el.querySelector('[data-testid="conversation-row-sidebar"]')) return false;
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt.length > 260) return false;
    if (/[·•]\s*(This computer|此电脑)/i.test(txt)) return false;
    if (/Its projects appear when it reconnects\.?/i.test(txt)) return true;
    if (/[·•]\s*(Offline|离线)\s*$/i.test(txt)) return true;
    return false;
  }

  function onSidebarPointerDown(e) {
    if (!e || !e.target || typeof e.target.closest !== 'function') return;
    const row = e.target.closest('[data-sidebar-scroll-container="true"] [data-sidebar-row-id]');
    if (!row) return;
    sidebarDragActive = true;
    sidebarDragStartY = e.clientY;
    sidebarDragMoved = false;
    sidebarDragSecId = row.getAttribute('data-sidebar-section-id') || null;
  }

  function onSidebarPointerMove(e) {
    if (!sidebarDragActive) return;
    if (Math.abs(e.clientY - sidebarDragStartY) > 14) {
      sidebarDragMoved = true;
    }
  }

  function adoptDraggedOrderFromDom(targetSecId) {
    const scroll = document.querySelector('[data-sidebar-scroll-container="true"]');
    const inner = scroll && scroll.firstElementChild;
    if (!inner) return;
    const store = loadSidebarOrderStore();
    const bySec = new Map();
    const children = inner.children;
    for (let i = 0; i < children.length; i++) {
      const c = children[i];
      const rowId = c.getAttribute('data-sidebar-row-id');
      const secId = c.getAttribute('data-sidebar-section-id');
      if (!rowId || !secId || secId === 'pinned') continue;
      if (targetSecId && secId !== targetSecId) continue;
      const y = parseTranslateY(c);
      if (!Number.isFinite(y)) continue;
      if (!bySec.has(secId)) bySec.set(secId, []);
      bySec.get(secId).push({ rowId, y });
    }
    let changed = false;
    for (const items of bySec.values()) {
      if (items.length < 2) continue;
      items.sort((a, b) => a.y - b.y);
      // 若存在重叠 y（React 尚未完成布局），跳过采纳以免污染序号表
      let hasCollision = false;
      for (let i = 1; i < items.length; i++) {
        if (Math.abs(items[i].y - items[i - 1].y) < 10) {
          hasCollision = true;
          break;
        }
      }
      if (hasCollision) continue;
      const ranks = items.map((it) => store.ranks[it.rowId]).filter((v) => Number.isFinite(v));
      if (ranks.length === items.length) {
        ranks.sort((a, b) => a - b);
        for (let i = 0; i < items.length; i++) {
          if (store.ranks[items[i].rowId] !== ranks[i]) {
            store.ranks[items[i].rowId] = ranks[i];
            changed = true;
          }
        }
      }
    }
    if (changed) saveSidebarOrderStore();
  }

  function onSidebarPointerUp() {
    if (!sidebarDragActive) return;
    const moved = sidebarDragMoved;
    const dragSec = sidebarDragSecId;
    sidebarDragActive = false;
    sidebarDragMoved = false;
    sidebarDragSecId = null;
    if (moved) {
      if (sidebarDragAdoptTimer) clearTimeout(sidebarDragAdoptTimer);
      sidebarDragAdoptTimer = setTimeout(() => {
        sidebarDragAdoptTimer = null;
        adoptDraggedOrderFromDom(dragSec);
        lockSidebarOrder();
      }, 260);
    } else {
      lockSidebarOrder();
    }
  }

  document.addEventListener('pointerdown', onSidebarPointerDown, true);
  document.addEventListener('pointermove', onSidebarPointerMove, true);
  document.addEventListener('pointerup', onSidebarPointerUp, true);
  document.addEventListener('pointercancel', onSidebarPointerUp, true);

  function lockSidebarOrder() {
    if (isApplyingSidebarOrder || sidebarDragActive) return;
    const scroll = document.querySelector('[data-sidebar-scroll-container="true"]');
    const inner = scroll && scroll.firstElementChild;
    if (!inner) return;

    const store = loadSidebarOrderStore();
    const bySec = new Map();
    const secStartY = new Map();
    const allRows = [];

    // 按虚拟列表 data-index 排序遍历，确保标题总在同组对话行之前
    const orderedChildren = Array.from(inner.children).map((el, domIdx) => {
      const rawIdx = el.getAttribute('data-index');
      const vIdx = rawIdx !== null && rawIdx !== '' ? Number(rawIdx) : NaN;
      return { el, domIdx, vIdx: Number.isFinite(vIdx) ? vIdx : domIdx };
    });
    orderedChildren.sort((a, b) => (a.vIdx !== b.vIdx ? a.vIdx - b.vIdx : a.domIdx - b.domIdx));

    let lastNonRowBottom = NaN;
    for (let i = 0; i < orderedChildren.length; i++) {
      const { el: c, vIdx } = orderedChildren[i];
      if (isOfflineComputerItem(c)) {
        if (c.style.display === 'none') c.style.display = '';
        if (c.getAttribute('data-ag-hidden-offline') !== '1') {
          c.setAttribute('data-ag-hidden-offline', '1');
        }
        continue;
      }
      if (c.getAttribute('data-ag-hidden-offline') === '1') {
        c.removeAttribute('data-ag-hidden-offline');
        if (c.style.display === 'none') c.style.display = '';
      }

      const rowId = c.getAttribute('data-sidebar-row-id');
      const secId = c.getAttribute('data-sidebar-section-id');
      const h = c.offsetHeight || Math.round(c.getBoundingClientRect().height);
      const y = parseTranslateY(c);
      const safeY = Number.isFinite(y) ? y : 0;

      if (!rowId || !secId) {
        if (h > 0) lastNonRowBottom = safeY + h;
        continue;
      }
      if (secId === 'pinned') {
        if (h > 0) lastNonRowBottom = safeY + h;
        continue;
      }

      if (!secStartY.has(secId) && Number.isFinite(lastNonRowBottom)) {
        secStartY.set(secId, lastNonRowBottom);
      }
      const entry = { el: c, rowId, secId, vIdx, y: safeY, h: h > 0 ? h : 31 };
      allRows.push(entry);
      if (!bySec.has(secId)) bySec.set(secId, []);
      bySec.get(secId).push(entry);
    }
    if (allRows.length === 0) return;

    let storeDirty = false;
    if (!store.seeded) {
      allRows.sort((a, b) => (a.y !== b.y ? a.y - b.y : a.vIdx - b.vIdx));
      for (let i = 0; i < allRows.length; i++) {
        const id = allRows[i].rowId;
        if (store.ranks[id] == null) {
          store.ranks[id] = store.nextInit++;
          storeDirty = true;
        }
      }
      store.seeded = true;
      storeDirty = true;
    } else {
      // 按分组区分「顶部新建对话」与「首次展开/滚动加载的老对话」，既让新对话置顶又不翻转历史顺序
      for (const items of bySec.values()) {
        const unseen = [];
        let maxKnownVIdx = -Infinity;
        let knownCount = 0;
        for (let i = 0; i < items.length; i++) {
          if (store.ranks[items[i].rowId] == null) {
            unseen.push(items[i]);
          } else {
            knownCount++;
            if (items[i].vIdx > maxKnownVIdx) maxKnownVIdx = items[i].vIdx;
          }
        }
        if (unseen.length === 0) continue;
        unseen.sort((a, b) => a.vIdx - b.vIdx);
        if (knownCount === 0) {
          // 该分组首次展开：按原从上到下顺序登记，避免反转
          for (let i = 0; i < unseen.length; i++) {
            store.ranks[unseen[i].rowId] = store.nextInit++;
            storeDirty = true;
          }
        } else {
          const topNew = [];
          const bottomOld = [];
          for (let i = 0; i < unseen.length; i++) {
            if (unseen[i].vIdx > maxKnownVIdx) {
              bottomOld.push(unseen[i]);
            } else {
              topNew.push(unseen[i]);
            }
          }
          // 新建对话排最顶（逆序递减 minRank 以保持多项相对顺序）
          for (let i = topNew.length - 1; i >= 0; i--) {
            store.minRank -= 1;
            store.ranks[topNew[i].rowId] = store.minRank;
            storeDirty = true;
          }
          // 向下滚动加载的老对话排在底部
          for (let i = 0; i < bottomOld.length; i++) {
            store.ranks[bottomOld[i].rowId] = store.nextInit++;
            storeDirty = true;
          }
        }
      }
    }
    if (storeDirty) saveSidebarOrderStore();

    isApplyingSidebarOrder = true;
    try {
      for (const [secId, items] of bySec.entries()) {
        if (items.length === 0) continue;
        // 严格从分组标题底边单调累加分配槽位，绝不复用可能碰撞重复的旧 y 值，从根源杜绝重叠
        let cursor = secStartY.has(secId)
          ? secStartY.get(secId)
          : Math.min.apply(null, items.map((it) => it.y));
        const sorted = items.slice().sort((a, b) => {
          const ra = store.ranks[a.rowId];
          const rb = store.ranks[b.rowId];
          return ra !== rb ? ra - rb : a.vIdx - b.vIdx;
        });
        for (let i = 0; i < sorted.length; i++) {
          const el = sorted[i].el;
          const desired = `translateY(${cursor}px)`;
          if (el.style.transform !== desired) {
            el.style.transform = desired;
          }
          cursor += sorted[i].h;
        }
      }
      if (sidebarStyleObs) {
        try {
          sidebarStyleObs.takeRecords();
        } catch (e) {}
      }
    } finally {
      isApplyingSidebarOrder = false;
    }
  }

  let sidebarStyleObs = null;
  let sidebarObservedNode = null;
  let sidebarLockRaf = 0;

  function ensureSidebarObserver() {
    const scroll = document.querySelector('[data-sidebar-scroll-container="true"]');
    const inner = scroll && scroll.firstElementChild;
    if (!inner || inner === sidebarObservedNode) return;
    if (sidebarStyleObs) {
      try {
        sidebarStyleObs.disconnect();
      } catch (e) {}
    }
    sidebarObservedNode = inner;
    sidebarStyleObs = new MutationObserver((records) => {
      if (isApplyingSidebarOrder || sidebarDragActive) return;
      let relevant = false;
      for (let i = 0; i < records.length; i++) {
        const m = records[i];
        if (m.type === 'childList' && m.target === inner) {
          relevant = true;
          break;
        }
        if (m.type === 'attributes' && m.target && m.target.parentElement === inner) {
          relevant = true;
          break;
        }
      }
      if (!relevant) return;
      // 在浏览器绘制前的微任务阶段同步纠正坐标，消除一帧跳动或短暂重叠
      lockSidebarOrder();
    });
    sidebarStyleObs.observe(inner, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style']
    });
  }

  scanAndMountSpinners();
  ensureSidebarObserver();
  sidebarLockRaf = requestAnimationFrame(() => {
    sidebarLockRaf = 0;
    lockSidebarOrder();
  });

  let obsRaf = 0;
  const obs = new MutationObserver(() => {
    if (obsRaf) return;
    obsRaf = requestAnimationFrame(() => {
      obsRaf = 0;
      scanAndMountSpinners();
      ensureSidebarObserver();
      lockSidebarOrder();
    });
  });

  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (ctx && typeof ctx.onCleanup === 'function') {
    ctx.onCleanup(() => {
      try {
        obs.disconnect();
      } catch (e) {}
      try {
        if (sidebarStyleObs) sidebarStyleObs.disconnect();
      } catch (e) {}
      try {
        document.removeEventListener('pointerdown', onSidebarPointerDown, true);
        document.removeEventListener('pointermove', onSidebarPointerMove, true);
        document.removeEventListener('pointerup', onSidebarPointerUp, true);
        document.removeEventListener('pointercancel', onSidebarPointerUp, true);
      } catch (e) {}
      if (sidebarDragAdoptTimer) {
        clearTimeout(sidebarDragAdoptTimer);
        sidebarDragAdoptTimer = null;
      }
      if (sidebarLockRaf) {
        try {
          cancelAnimationFrame(sidebarLockRaf);
        } catch (e) {}
        sidebarLockRaf = 0;
      }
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
      const hiddenOffline = document.querySelectorAll('[data-ag-hidden-offline="1"]');
      for (let i = 0; i < hiddenOffline.length; i++) {
        hiddenOffline[i].removeAttribute('data-ag-hidden-offline');
        if (hiddenOffline[i].style.display === 'none') {
          hiddenOffline[i].style.display = '';
        }
      }
    });
  }
})();
