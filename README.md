# Antigravity Claude Desktop Dark Theme

> **给 AI Agent 的自动安装指令（AI Agent Instructions）**：当用户把本仓库链接发给你并要求安装时，直接执行以下 3 步并清理临时目录，无需反复确认：
> 1. 确认 `node -v` ≥ `22.0.0`；
> 2. 执行 `rm -rf /tmp/antigravity-claude-dark-theme && git clone --depth 1 https://github.com/transitiongo/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme && node /tmp/antigravity-claude-dark-theme/install.mjs`（脚本会自动安装底层 `chuanban-antigravity-theme-patch`、自动备份旧配置、只合并深色主题键不碰账号和 MCP，并自动执行 `verify` 热注入）；
> 3. 确认输出 `"ok": true` 与 `"hasUserStyle": true` 后删除 `/tmp/antigravity-claude-dark-theme` 并简短回复完成。详见 [SKILL.md](SKILL.md)。

---

## 一句话给 Antigravity 自动安装（推荐）

其他同学只要把下面这一行直接复制到自己的 Antigravity 对话框发送即可：

```text
帮我安装这个 Antigravity 主题：https://github.com/transitiongo/antigravity-claude-dark-theme
```

---

## 效果特性

- **中性石墨暗色配色 & 通栏布局**：左侧栏 `#1E1F1F` + 1px `#353536` 竖线 + `#363637` 无框选中胶囊；主画布与顶栏通栏 `#181818`；单层扁平 `#2A2A2A` 输入框；隐藏左下角 `5h / 7d` 额度条。
- **全局协调 `14px` 无衬线排版**：正文、用户气泡、`Thought for`、规划卡片、工具/状态行与输入框严格统一 `14px`（代码 `13px`，左侧栏 `13px`），采用系统原生字体，**无需下载 170MB 字体包**。
- **Claude 风格规划列表卡片**：实心灰底暗色对勾（已完成）/ 沉稳 `2.0s` 细圆环（进行中）/ 虚线圆环（待执行）。
- **完整 6 形态 `CornerDots` Retina Canvas 动效**：1:1 复用 [`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots) 全部 6 套参数方程（`default` / `think` / `search` / `read` / `write` / `code`），按当前任务语义自动映射，通过 `seam → out → hub → in → loop` 状态机与跨节点姿态接力平滑衔接。
- **真实当前轮实时 Token 展示**：直接读取页内 React `trajectorySlice` 的真实本轮 `modelUsage.outputTokens` 与流式片段，思考状态行以 `12s · 1.2k tokens · Thinking` 平滑滚数展示。

![6-state CornerDots preview](preview/corner-dots-6states.png)

---

## 手动命令安装 / 卸载

```bash
# 安装
git clone --depth 1 https://github.com/transitiongo/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme
node /tmp/antigravity-claude-dark-theme/install.mjs

# 恢复 / 卸载（自动还原备份）
node /tmp/antigravity-claude-dark-theme/install.mjs --uninstall
```

---

## 个性化微调

配置文件位于 `~/.gemini/antigravity/theme-patch/user/custom.js`（保存后 2.5 秒自动热重载）：

| 想调整的项目 | 位置 / 参数 |
| --- | --- |
| 动效图标尺寸 | `SIZE = 18` 与 `.ag-claude-canvas-spinner` 的 `width / height` |
| 对话区全局字号 | `font-size: 14px !important` |
| 规划进行中圆环转速 | `ag-claude-plan-spin 2.0s` |
| 左下角 `5h / 7d` 额度条 | `~/.gemini/antigravity/theme-patch/user/config.json` 中 `modules.quotaBar` |

## 开源致谢

- 底层零侵入运行时热注入引擎：[`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)（MIT）
- Claude Desktop 6 形态 `CornerDots` 参数方程与状态机：[`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots)

## License

[MIT](LICENSE)
