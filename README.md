# Antigravity Claude Desktop Dark Theme

> **给 AI Agent 的自动安装指令（AI Agent Instructions）**：当用户把本仓库链接发给你并要求安装时，直接执行以下 3 步并清理临时目录，无需反复确认：
> 1. 确认 `node -v` ≥ `22.0.0`；
> 2. 执行 `rm -rf /tmp/antigravity-claude-dark-theme && git clone --depth 1 https://github.com/wuzhihua-dev/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme && node /tmp/antigravity-claude-dark-theme/install.mjs`（脚本会自动安装底层 `chuanban-antigravity-theme-patch`、自动备份旧配置、只合并深色主题键不碰账号和 MCP，并自动执行 `verify` 热注入）；
> 3. 确认输出 `"ok": true` 与 `"hasUserStyle": true` 后删除 `/tmp/antigravity-claude-dark-theme` 并简短回复完成。详见 [SKILL.md](SKILL.md)。

---

## 一句话给 Antigravity 自动安装（推荐）

其他同学只要把下面这一行直接复制到自己的 Antigravity 对话框发送即可：

```text
帮我安装这个 Antigravity 主题：https://github.com/wuzhihua-dev/antigravity-claude-dark-theme
```

---

## 效果特性

- **深色 / 浅色双模式配色 & 通栏布局**：深色模式采用中性石墨暗色（侧栏 `#1E1F1F` / 主画布 `#181818` / 选中 `#303032`），浅色模式同步适配中性极简灰白（侧栏 `#F7F7F8` / 主画布 `#FFFFFF` / 选中 `#E8E8EB`）；统一极细竖线、无框圆角胶囊、单层输入框（消除双层外框）、无外框纯横线表格与轻透行内代码；默认关闭冬季飘雪冰霜彩蛋、输入框速率指标胶囊与左下角 `Weekly / 5h` 额度卡片。
- **macOS 原生协调 `14px` 排版**：覆盖 Antigravity 原生 `font-weight: 350` 掉档问题，锁定 `PingFang SC Regular (400)` + `SF Pro (400)` + `SF Mono (400)`，柔和 `#DCDCDD` 正文与 `#6CA4F8` 浅蓝链接，**无需下载 170MB 字体包**。
- **Claude 风格紧凑规划列表卡片**：单层 `10px 14px` 内边距、`6px` 项间距，柔和 `#85858A` 实心对勾（已完成）/ 沉稳 `2.0s` 细圆环（进行中）/ 虚线圆环（待执行）。
- **完整 6 形态 `CornerDots` Retina Canvas 动效**：1:1 复用 [`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots) 全部 6 套参数方程（`think` / `default` / `read` / `search` / `code` / `write`），按真实工具名精确分发，经中心 `hub` 零延迟顺滑变形（任意相位 `≤ 448ms`）。
- **真实当前轮实时 Token 展示**：直接读取页内 React `trajectorySlice` 的真实本轮 `modelUsage.outputTokens` 与流式片段，思考状态行以 `12s · 1.2k tokens · Thinking` 平滑滚数展示。

![6-state CornerDots preview](preview/corner-dots-6states.png)

---

## 手动命令安装 / 卸载

```bash
# 安装
git clone --depth 1 https://github.com/wuzhihua-dev/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme
node /tmp/antigravity-claude-dark-theme/install.mjs

# 恢复 / 卸载（自动还原备份）
node /tmp/antigravity-claude-dark-theme/install.mjs --uninstall
```

---

## 个性化微调

配置文件位于 `~/.gemini/antigravity/theme-patch/user/custom.js`（保存后 2.5 秒自动热重载）：

| 想调整的项目 | 位置 / 参数 |
| --- | --- |
| 动效图标尺寸 | `SIZE = 16` 与 `.ag-claude-canvas-spinner` 的 `width / height` |
| 对话区全局字号 | `font-size: 14px !important` |
| 规划进行中圆环转速 | `ag-claude-plan-spin 2.0s` |
| 左下角 `5h / 7d` 额度条 | `~/.gemini/antigravity/theme-patch/user/config.json` 中 `modules.quotaBar` |

## 开源致谢

- 底层零侵入运行时热注入引擎：[`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)（MIT）
- Claude Desktop 6 形态 `CornerDots` 参数方程与状态机：[`sentacraft/corner-dots`](https://github.com/sentacraft/corner-dots)

## License

[MIT](LICENSE)
