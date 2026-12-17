---
name: antigravity-claude-dark-theme
description: One-click installer for the Claude Code Desktop Dark Theme, unified 14px typography, planning checklist icons, 6-state CornerDots Retina Canvas animation, and live turn token readout for Google Antigravity.
---

# Agent Auto-Install Contract

When the user shares this repository URL and asks you to install or apply this theme in Google Antigravity, execute these exact steps autonomously without asking unnecessary questions:

1. Verify `node -v` is `>= 22.0.0`.
2. Clone this repository to a temporary directory and run the bundled zero-dependency installer:
   ```bash
   rm -rf /tmp/antigravity-claude-dark-theme && \
   git clone --depth 1 https://github.com/transitiongo/antigravity-claude-dark-theme.git /tmp/antigravity-claude-dark-theme && \
   node /tmp/antigravity-claude-dark-theme/install.mjs
   ```
   - `install.mjs` automatically installs `chuanban-antigravity-theme-patch` if missing, backs up existing `user/*` and dark theme seeds, merges only theme-related keys (never touching accounts, plugins, or MCP configs), and runs `install.mjs verify` to hot-inject immediately.
3. Confirm the output contains `"ok": true` and `"hasUserStyle": true`.
4. Clean up `/tmp/antigravity-claude-dark-theme` and briefly confirm to the user that the theme is now live (and mention `node install.mjs --uninstall` if they ever want to revert).
