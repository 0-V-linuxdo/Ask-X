#!/usr/bin/env node
// Build Ask X as a Userscript++ site script.
//   node scripts/build.mjs            -> dist/Ask X.user.js (+ dist/ask-x.user.js)
//   node scripts/build.mjs --dev
//   USPP_DIR=/path/to/UserscriptPP node scripts/build.mjs

import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { METADATA, RELEASE, VERSION } from '../src/meta.js';
import { collectPluginUpdatedMap } from './plugin-updated.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUTFILE = path.join(root, 'dist', 'Ask X.user.js');
const URL_COPY = path.join(root, 'dist', 'ask-x.user.js');
const SITE = path.join(root, 'sites', 'ask-x');
const OUT = path.join(root, 'dist');

function resolveUsppDir() {
  const candidates = [
    process.env.USPP_DIR,
    path.join(root, '.build-deps', 'UserscriptPP'),
    path.resolve(root, '..', '..', 'uspp-publish', 'repo'),
    path.resolve(root, '..', '..', 'GG++', '.build-deps', 'UserscriptPP')
  ].filter(Boolean);
  for (const dir of candidates) {
    if (existsSync(path.join(dir, 'scripts', 'build.mjs'))) return path.resolve(dir);
  }
  throw new Error('Userscript++ not found. Run `npm run prepare:framework` or set USPP_DIR.');
}

function extractUpdateLog(meta) {
  const m = /^\/\/\s+@update-log\s+.+$/m.exec(meta);
  return m ? m[0] : `// @update-log   [${RELEASE}] v${VERSION} - Userscript++ release`;
}

function patchHeader(code) {
  const updateLog = extractUpdateLog(METADATA);
  let out = code
    .replace(/^(\/\/ @updateURL\s+)(\S+)$/m, '$1https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js')
    .replace(/^(\/\/ @downloadURL\s+)(\S+)$/m, '$1https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js');
  if (!/^\/\/\s+@update-log\s+/m.test(out)) {
    out = out.replace(/^(\/\/ @version\s+\S+)$/m, `$1\n${updateLog}`);
  }
  return out;
}

const args = process.argv.slice(2);
const isDev = args.includes('--dev');
const usppDir = resolveUsppDir();
mkdirSync(OUT, { recursive: true });

const tmp = mkdtempSync(path.join(tmpdir(), 'askx-uspp-'));
try {
  for (const name of ['core', 'scripts', 'types', 'plugins', 'package.json', 'CHANGELOG.md', 'LICENSE']) {
    const src = path.join(usppDir, name);
    if (!existsSync(src)) continue;
    cpSync(src, path.join(tmp, name), { recursive: true });
  }
  const nm = path.join(usppDir, 'node_modules');
  if (existsSync(nm)) symlinkSync(nm, path.join(tmp, 'node_modules'));

  const pluginUpdated = collectPluginUpdatedMap(root);
  const usppBuildPath = path.join(tmp, 'scripts', 'build.mjs');
  const usppBuildSrc = readFileSync(usppBuildPath, 'utf8');
  if (usppBuildSrc.includes('__USPP_VERSION__: JSON.stringify(cfg.version || VERSION),')) {
    writeFileSync(
      usppBuildPath,
      usppBuildSrc.replace(
        '__USPP_VERSION__: JSON.stringify(cfg.version || VERSION),',
        `__USPP_VERSION__: JSON.stringify(cfg.version || VERSION),\n            __ASKX_PLUGIN_UPDATED__: JSON.stringify(${JSON.stringify(pluginUpdated)}),`
      )
    );
  }

  const buildArgs = [
    path.join(tmp, 'scripts', 'build.mjs'),
    '--site-dir',
    SITE,
    '--out',
    OUT,
    ...(isDev ? ['--dev'] : ['--prod']),
    ...args.filter((a) => a !== '--dev' && a !== '--prod')
  ];
  const res = spawnSync(process.execPath, buildArgs, { stdio: 'inherit', cwd: root, env: { ...process.env } });
  if (res.status) process.exit(res.status || 1);

  const builtFile = path.join(OUT, isDev ? 'Ask X.dev.user.js' : 'Ask X.user.js');
  if (existsSync(builtFile)) {
    const patched = patchHeader(readFileSync(builtFile, 'utf8'));
    writeFileSync(OUTFILE, patched);
    if (builtFile !== OUTFILE) writeFileSync(builtFile, patched);
    copyFileSync(OUTFILE, URL_COPY);
    console.log(`[ask-x] wrote ${path.relative(root, OUTFILE)} (Userscript++)`);
  }
} finally {
  try { rmSync(path.join(tmp, 'node_modules'), { force: true }); } catch {}
  try { rmSync(tmp, { recursive: true, force: true }); } catch {}
}
