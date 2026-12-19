// Collect per-plugin last-updated timestamps (epoch ms) from git history +
// dirty working-tree mtime for the Settings -> Plugins -> Recent tab.

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

export function inspectPluginSource(source, fallbackName) {
  const idx = source.indexOf('definePlugin(');
  const head = idx >= 0 ? source.slice(idx, idx + 1500) : source.slice(0, 1500);
  const nameMatch = /\bname\s*:\s*['"]([^'"]+)['"]/.exec(head);
  const required = /\brequired\s*:\s*true\b/.test(head);
  return { name: nameMatch ? nameMatch[1] : fallbackName, required };
}

function gitCommitTimestampMs(rootDir, relPath) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%ct', '--', relPath], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    const sec = Number(out);
    return Number.isFinite(sec) && sec > 0 ? sec * 1000 : 0;
  } catch {
    return 0;
  }
}

function dirtyMtimeMs(rootDir, relPath) {
  try {
    const out = execFileSync('git', ['status', '--porcelain', '-uall', '--', relPath], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    if (!out) return 0;
    const abs = path.join(rootDir, relPath);
    if (!existsSync(abs)) return 0;
    return Math.floor(statSync(abs).mtimeMs);
  } catch {
    return 0;
  }
}

export function collectPluginUpdatedMap(rootDir, pluginsRelBase = 'src/plugins') {
  const dir = path.join(rootDir, pluginsRelBase);
  if (!existsSync(dir)) return {};
  const map = {};
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.js') || entry.name === 'index.js') continue;
    if (/\.(test|spec)\.m?js$/.test(entry.name)) continue;
    const relPath = path.posix.join(pluginsRelBase.replace(/\\/g, '/'), entry.name);
    const source = readFileSync(path.join(dir, entry.name), 'utf8');
    const fallbackName = entry.name.replace(/\.js$/, '');
    const { name, required } = inspectPluginSource(source, fallbackName);
    if (required) continue;
    const bestMs = Math.max(gitCommitTimestampMs(rootDir, relPath), dirtyMtimeMs(rootDir, relPath));
    if (bestMs > 0) map[name] = bestMs;
  }
  return Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
}
