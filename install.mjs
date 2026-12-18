#!/usr/bin/env node
/**
 * antigravity-claude-dark-theme — One-click installer / updater / uninstaller
 *
 * Usage:
 *   node install.mjs               Install or update the Claude Desktop Dark Theme
 *   node install.mjs --dry-run     Show planned file operations without writing
 *   node install.mjs --uninstall   Restore the latest backup (if available) and verify
 *   node install.mjs --skip-base   Skip auto-installing chuanban-antigravity-theme-patch
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const UNINSTALL = args.has('--uninstall');
const SKIP_BASE = args.has('--skip-base');

const HOME = os.homedir();
const GEMINI_DIR = path.join(HOME, '.gemini');
const HOST_CONFIG_PATH = path.join(GEMINI_DIR, 'config', 'config.json');
const PATCH_DIR = path.join(GEMINI_DIR, 'antigravity', 'theme-patch');
const PATCH_USER_DIR = path.join(PATCH_DIR, 'user');
const PATCH_CLI = path.join(PATCH_DIR, 'install.mjs');
const BACKUP_ROOT = path.join(PATCH_USER_DIR, '.backup-claude-dark');
const PAYLOAD_USER_DIR = path.join(__dirname, 'payload', 'user');

const BASE_REPO_URL = 'https://github.com/Anarcadia/chuanban-antigravity-theme-patch.git';

const HOST_DARK_SEEDS = {
  background: '#181818',
  foregroundOverride: '#ECECEC',
  preset: '',
  primary: '#D97757'
};

function log(msg) {
  console.log(`[claude-dark-theme] ${msg}`);
}

function fail(msg) {
  console.error(`[claude-dark-theme] ERROR: ${msg}`);
  process.exit(1);
}

function checkNodeVersion() {
  const major = Number(process.versions.node.split('.')[0]);
  if (!Number.isFinite(major) || major < 22) {
    fail(`Node.js >= 22 is required (detected v${process.versions.node}).`);
  }
}

function readJsonSafe(filePath, fallback = {}) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function ensureDir(dir) {
  if (DRY_RUN) return;
  fs.mkdirSync(dir, { recursive: true });
}

function runCmd(cmd, cmdArgs, opts = {}) {
  if (DRY_RUN) {
    log(`[dry-run] exec: ${cmd} ${cmdArgs.join(' ')}`);
    return '';
  }
  return execFileSync(cmd, cmdArgs, { stdio: 'inherit', ...opts });
}

function ensureBasePatchInstalled() {
  if (fs.existsSync(PATCH_CLI)) {
    log(`Base patch found at ${PATCH_DIR}`);
    return;
  }
  if (SKIP_BASE) {
    fail(`Base patch not found at ${PATCH_DIR} and --skip-base was specified.`);
  }
  log('Base injector (chuanban-antigravity-theme-patch) not found. Installing automatically...');
  const tmpDir = path.join(os.tmpdir(), `chuanban-theme-patch-${Date.now()}`);
  try {
    runCmd('git', ['clone', '--depth', '1', BASE_REPO_URL, tmpDir]);
    runCmd(process.execPath, [path.join(tmpDir, 'install.mjs'), 'install']);
  } catch (err) {
    fail(
      `Failed to auto-install base patch from ${BASE_REPO_URL}.\n` +
        `Please install chuanban-antigravity-theme-patch first, then re-run "node install.mjs".\n` +
        `Detail: ${err.message}`
    );
  } finally {
    if (!DRY_RUN && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
  if (!DRY_RUN && !fs.existsSync(PATCH_CLI)) {
    fail(`Base patch CLI still missing at ${PATCH_CLI} after installation.`);
  }
}

function createBackup() {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const dir = path.join(BACKUP_ROOT, stamp);
  ensureDir(dir);

  const filesToBackup = ['config.json', 'custom.css', 'custom.js'];
  for (const name of filesToBackup) {
    const src = path.join(PATCH_USER_DIR, name);
    if (fs.existsSync(src)) {
      log(`${DRY_RUN ? '[dry-run] ' : ''}Backup user/${name} -> ${path.join(dir, name)}`);
      if (!DRY_RUN) fs.copyFileSync(src, path.join(dir, name));
    }
  }

  if (fs.existsSync(HOST_CONFIG_PATH)) {
    const hostCfg = readJsonSafe(HOST_CONFIG_PATH, {});
    const snapshot = {
      themeMode: hostCfg?.userSettings?.themeMode,
      customThemeSeedsDark: hostCfg?.userSettings?.customThemeSeedsDark
    };
    const out = path.join(dir, 'host-theme-snapshot.json');
    log(`${DRY_RUN ? '[dry-run] ' : ''}Backup host theme settings -> ${out}`);
    if (!DRY_RUN) fs.writeFileSync(out, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
  }

  return dir;
}

function applyUserPayload() {
  ensureDir(PATCH_USER_DIR);

  // 1. Copy custom.js and custom.css verbatim
  for (const name of ['custom.js', 'custom.css']) {
    const src = path.join(PAYLOAD_USER_DIR, name);
    const dst = path.join(PATCH_USER_DIR, name);
    if (!fs.existsSync(src)) fail(`Missing payload file: ${src}`);
    log(`${DRY_RUN ? '[dry-run] ' : ''}Write ${dst}`);
    if (!DRY_RUN) fs.copyFileSync(src, dst);
  }

  // 2. Merge user/config.json carefully (keep user's other flags intact)
  const payloadCfg = readJsonSafe(path.join(PAYLOAD_USER_DIR, 'config.json'), {});
  const dstCfgPath = path.join(PATCH_USER_DIR, 'config.json');
  const existingCfg = fs.existsSync(dstCfgPath) ? readJsonSafe(dstCfgPath, {}) : {};

  const mergedCfg = {
    ...payloadCfg,
    ...existingCfg,
    enabled: true,
    preset: 'native',
    modules: {
      ...(payloadCfg.modules || {}),
      ...(existingCfg.modules || {}),
      i18n: false,
      metrics: false,
      metricsOfficialBtn: false,
      quotaBar: false,
      customCss: true,
      customJs: true
    }
  };

  log(`${DRY_RUN ? '[dry-run] ' : ''}Merge ${dstCfgPath} (preset="native", customJs=true, metrics=false, quotaBar=false)`);
  if (!DRY_RUN) {
    fs.writeFileSync(dstCfgPath, JSON.stringify(mergedCfg, null, 2) + '\n', 'utf8');
  }
}

function patchHostConfig() {
  if (!fs.existsSync(HOST_CONFIG_PATH)) {
    log(`Host config not found at ${HOST_CONFIG_PATH}; skipping dark seed merge.`);
    return;
  }
  const cfg = readJsonSafe(HOST_CONFIG_PATH, null);
  if (!cfg || typeof cfg !== 'object') {
    log(`Host config unreadable at ${HOST_CONFIG_PATH}; skipping dark seed merge.`);
    return;
  }
  cfg.userSettings = cfg.userSettings && typeof cfg.userSettings === 'object' ? cfg.userSettings : {};
  cfg.userSettings.themeMode = 'THEME_MODE_DARK';
  cfg.userSettings.customThemeSeedsDark = {
    ...(cfg.userSettings.customThemeSeedsDark || {}),
    ...HOST_DARK_SEEDS
  };

  log(`${DRY_RUN ? '[dry-run] ' : ''}Merge dark theme seeds into ${HOST_CONFIG_PATH}`);
  if (!DRY_RUN) {
    fs.writeFileSync(HOST_CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
  }
}

function verifyLive() {
  if (!fs.existsSync(PATCH_CLI)) {
    log('Skipping verify because base patch CLI is not installed yet.');
    return;
  }
  log('Running theme-patch hot-injection verify...');
  runCmd(process.execPath, [PATCH_CLI, 'verify']);
}

function uninstallTheme() {
  if (!fs.existsSync(BACKUP_ROOT)) {
    log('No backup directory found; removing custom.js only.');
    const jsPath = path.join(PATCH_USER_DIR, 'custom.js');
    if (fs.existsSync(jsPath)) {
      log(`${DRY_RUN ? '[dry-run] ' : ''}Remove ${jsPath}`);
      if (!DRY_RUN) fs.rmSync(jsPath, { force: true });
    }
    verifyLive();
    return;
  }

  const dirs = fs
    .readdirSync(BACKUP_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .reverse();

  if (dirs.length === 0) {
    fail(`No backup snapshots found inside ${BACKUP_ROOT}`);
  }

  const latest = path.join(BACKUP_ROOT, dirs[0]);
  log(`Restoring backup from ${latest}`);

  for (const name of ['config.json', 'custom.css', 'custom.js']) {
    const src = path.join(latest, name);
    const dst = path.join(PATCH_USER_DIR, name);
    if (fs.existsSync(src)) {
      log(`${DRY_RUN ? '[dry-run] ' : ''}Restore user/${name}`);
      if (!DRY_RUN) fs.copyFileSync(src, dst);
    } else if (name === 'custom.js' && fs.existsSync(dst)) {
      log(`${DRY_RUN ? '[dry-run] ' : ''}Remove user/custom.js`);
      if (!DRY_RUN) fs.rmSync(dst, { force: true });
    }
  }

  const snapPath = path.join(latest, 'host-theme-snapshot.json');
  if (fs.existsSync(snapPath) && fs.existsSync(HOST_CONFIG_PATH)) {
    const snap = readJsonSafe(snapPath, {});
    const cfg = readJsonSafe(HOST_CONFIG_PATH, null);
    if (cfg && cfg.userSettings) {
      if (snap.themeMode !== undefined) cfg.userSettings.themeMode = snap.themeMode;
      if (snap.customThemeSeedsDark !== undefined) {
        cfg.userSettings.customThemeSeedsDark = snap.customThemeSeedsDark;
      }
      log(`${DRY_RUN ? '[dry-run] ' : ''}Restore host theme settings in ${HOST_CONFIG_PATH}`);
      if (!DRY_RUN) fs.writeFileSync(HOST_CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
    }
  }

  verifyLive();
  log('Uninstall / restore complete.');
}

function main() {
  checkNodeVersion();

  if (UNINSTALL) {
    uninstallTheme();
    return;
  }

  ensureBasePatchInstalled();
  createBackup();
  applyUserPayload();
  patchHostConfig();
  verifyLive();
  log(DRY_RUN ? 'Dry-run complete (no files changed).' : 'Done! Claude Desktop Dark Theme is now live.');
}

main();
