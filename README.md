# Antigravity Claude Desktop Dark Theme

一套 1:1 复刻 **Claude Code Desktop 暗色界面** 的 Google Antigravity 桌面端主题与微动效配置包：

- **中性石墨暗色配色 & 通栏布局**：左侧栏 `#1E1F1F` + 1px `#353536` 竖线 + `#363637` 无框选中胶囊；主画布与顶栏通栏 `#181818`（去除圆角内嵌外边距）；扁平单层 `#2A2A2A` 输入框；隐藏左下角 `5h / 7d` 额度条。
- **全局协调 `14px` 无衬线排版**：正文、用户气泡、`Thought for`、规划卡片、工具/状态行与输入框严格统一 `14px`（代码 `13px`，左侧栏 `13px`），行高与段距紧凑均衡。
- **Claude 风格规划列表卡片**：实心灰底暗色对勾（已完成）/ 沉稳 `2.0s` 细圆环（进行中）/ 虚线圆环（待执行）。
- **完整 6 形态 `CornerDots` Retina Canvas 动效**：1:1 复用开源项目 [`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots) 全部 6 套参数方程（`default` / `think` / `search` / `read` / `write` / `code`），按当前任务语义自动映射，并通过 `seam → out → hub → in → loop` 状态机与跨节点姿态接力平滑衔接。
- **真实当前轮实时 Token 展示**：直接读取页内 React `trajectorySlice` 的真实本轮 `modelUsage.outputTokens` 与流式片段，思考状态行以 `12s · 1.2k tokens · Thinking` 平滑滚数展示。

![6-state CornerDots preview](preview/corner-dots-6states.png)

---

## 一键给 Antigravity Agent 复制使用（推荐）

直接把下面这段提示词**完整复制粘贴**到你的 Antigravity 对话框里，你的 Agent 会自动完成克隆、备份、安装和热注入验证（不会覆盖你的账号、插件或 MCP 配置）：

```text
请帮我把当前 Antigravity 桌面端切换为 GitHub 上的 Claude Desktop 暗色主题与 6 形态动效：
仓库地址：https://github.com/transitiongo/antigravity-claude-dark-theme

执行步骤：
1. 将仓库克隆到临时目录（例如 /tmp/antigravity-claude-dark-theme），检查 Node.js >= 22。
2. 在克隆目录中运行 `node install.mjs`（脚本会自动检测并安装底层 chuanban-antigravity-theme-patch 补丁，备份我原有的 user/ 配置与深色主题键，只合并主题相关配置，不动我的账号和 MCP）。
3. 确认末尾输出 `verify` 成功（`ok: true`、`hasUserStyle: true`），然后清理临时克隆目录，并简短汇报结果。
```

> **提示**：如果你本机尚未装过底层注入器 [`chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)，`install.mjs` 会自动拉取并安装；因本主题直接采用系统原生无衬线字体（`SF Pro Text` / `PingFang SC` / `SF Mono`），**无需额外下载 170MB 字体包**即可直接生效。

---

## 手动命令行安装 / 更新 / 卸载

前置要求：Google Antigravity 2.34+、Node.js `>= 22.0.0`（推荐 `>= 22.13.0` 以同时启用底部实时 `tok/s` 胶囊）。

```bash
git clone --depth 1 https://github.com/transitiongo/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme
cd /tmp/antigravity-claude-dark-theme

# 可先预览将要修改的文件（不落盘）
node install.mjs --dry-run

# 正式安装并立即热注入生效
node install.mjs
```

### 恢复 / 卸载

安装时会自动备份原有配置到 `~/.gemini/antigravity/theme-patch/user/.backup-claude-dark/`，如需一键回退：

```bash
node install.mjs --uninstall
```

---

## 个性化微调入口

安装后全部定制均落在 `~/.gemini/antigravity/theme-patch/user/custom.js`（守护进程每 2.5 秒自动热重载，也可执行 `node ~/.gemini/antigravity/theme-patch/install.mjs verify` 立即生效）：

| 想调整的项目 | 位置 / 参数 |
| --- | --- |
| 动效图标尺寸 | `SIZE = 18` 与 `.ag-claude-canvas-spinner` 的 `width / height`（默认 `18px`） |
| 对话区全局字号 | `font-size: 14px !important`（可按屏幕偏好改成 `14.5px` / `15px`） |
| 规划进行中圆环转速 | `ag-claude-plan-spin 2.0s` |
| 是否显示左下角 `5h / 7d` 额度条 | `~/.gemini/antigravity/theme-patch/user/config.json` 中 `modules.quotaBar` |

---

## 开源致谢

- 底层零侵入运行时热注入引擎：[`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)（MIT License）
- Claude Desktop 6 形态 `CornerDots` 参数化数学模型与状态机：[`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots)

## License

[MIT](LICENSE)
