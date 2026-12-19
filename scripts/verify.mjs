import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NAME, RELEASE, VERSION } from '../src/meta.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bundle = await readFile(path.join(root, 'dist', 'Ask X.user.js'), 'utf8');
const siteCfg = JSON.parse(await readFile(path.join(root, 'sites', 'ask-x', 'userscript.json'), 'utf8'));

const fail = (message) => { throw new Error(`[ask-x verify] ${message}`); };
const headerEnd = bundle.indexOf('// ==/UserScript==');
if (!bundle.startsWith('// ==UserScript==') || headerEnd < 0) fail('missing ==UserScript== metadata block');
const header = bundle.slice(0, headerEnd + '// ==/UserScript=='.length);
const body = bundle.slice(headerEnd + '// ==/UserScript=='.length);
const tag = (key) => [...header.matchAll(new RegExp(`^//\\s+@${key}\\s+(.+)$`, 'gm'))].map((m) => m[1].trim());

if (siteCfg.version !== VERSION) fail(`userscript.json version (${siteCfg.version}) !== META.version (${VERSION})`);
if (tag('name').length !== 1 || tag('name')[0] !== NAME) fail('@name must be the plain script name');
if (tag('namespace')[0] !== '0_V userscripts/Ask X') fail('@namespace must preserve 0_V userscripts/Ask X');
if (!/^\d+(\.\d+)*$/.test(VERSION) || tag('version')[0] !== VERSION) fail('@version must be numeric and match META.version');
if (!tag('update-log')[0]?.startsWith(`[${RELEASE}] v${VERSION} - `)) fail('@update-log must match release and version');
if (tag('updateURL')[0] !== 'https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js') fail('unexpected @updateURL');
if (tag('downloadURL')[0] !== 'https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js') fail('unexpected @downloadURL');
if (/^\s*(import|export)\s/m.test(body)) fail('bundle still has bare import/export');
for (const marker of ['GrokDrawer', 'ica55d24', 'd285710e', 'askx-bar', '{quote}', 'GM_setValue', 'askx-card', 'QuickPrompts', 'AskXCore', 'AutoReconnect']) {
  if (!bundle.includes(marker)) fail(`missing marker ${marker}`);
}
console.log('[ask-x verify] Userscript++ metadata and bundle look good');
