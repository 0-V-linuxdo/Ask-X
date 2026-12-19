// When Grok drops the connection ("Grok has been disconnected. Please try
// reconnecting." with a Reconnect button), click X's own Reconnect button
// automatically. Checks both the Grok drawer (even if the composer is hidden
// while disconnected) and the /i/grok page, with a rolling 1-minute cap so a
// dead network is never hammered.

import { definePlugin, definePluginSettings, OptionType } from '../api/plugins.js';
import { app } from '../app.js';
import { getDrawer } from '../drawer.js';
import { onGrokPage } from '../grok.js';
import { watchGrok } from '../grokScope.js';
import { tr } from '../i18n.js';
import { ICONS } from '../icons.js';
import { showToast } from './toasts.js';

const settings = definePluginSettings({
  delay: {
    type: OptionType.SLIDER,
    label: '等待秒数',
    description: '断连后等几秒再自动点击 Reconnect。',
    min: 0,
    max: 10,
    default: 1
  },
  maxAttempts: {
    type: OptionType.SLIDER,
    label: '每分钟最多重连次数',
    description: '1 分钟内最多自动重连几次，避免网络彻底断开时死循环。',
    min: 1,
    max: 10,
    default: 3
  }
});

export const RECONNECT_LABELS = [
  'Reconnect',
  'Try reconnecting',
  '重新连接',
  '重连',
  '重新連線',
  '再接続',
  '다시 연결'
];

const FALLBACK_LABELS = ['retry', 'try again', '重试', '再试一次'];
const DISCONNECT_RE = /grok has been disconnected|please try reconnecting|已断开连接|连接已断开|連線已中斷/i;
const WINDOW_MS = 60_000;

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
const isDisabled = (b) => Boolean(b.disabled || b.getAttribute('aria-disabled') === 'true');

function reconnectRoots(doc) {
  const roots = [];
  const drawer = getDrawer(doc);
  if (drawer) roots.push(drawer);
  if (onGrokPage(doc)) {
    const main = doc.querySelector('main');
    if (main && !roots.includes(main)) roots.push(main);
  }
  return roots;
}

function matchesAny(el, wanted) {
  const aria = norm(el.getAttribute('aria-label'));
  const text = norm(el.textContent);
  return (aria && wanted.includes(aria)) || (text && wanted.includes(text));
}

function hasDisconnectContext(button, root) {
  for (let el = button.parentElement, depth = 0; el && el !== root && depth < 4; el = el.parentElement, depth += 1) {
    if (DISCONNECT_RE.test(el.textContent || '')) return true;
  }
  return false;
}

// Find the latest active Reconnect button inside a Grok surface (drawer or /i/grok).
export function findReconnect(root) {
  if (!root) return null;
  const wanted = RECONNECT_LABELS.map(norm);
  const buttons = [...root.querySelectorAll('button, [role="button"]')];
  let fallback = null;
  for (let i = buttons.length - 1; i >= 0; i -= 1) {
    const b = buttons[i];
    if (isDisabled(b) || b.closest('textarea, [contenteditable="true"], .askx-um, .askx-toolbar, .askx-modal')) continue;
    if (matchesAny(b, wanted)) return b;
    if (!fallback && matchesAny(b, FALLBACK_LABELS) && hasDisconnectContext(b, root)) fallback = b;
  }
  return fallback;
}

let tried = new WeakSet();
let attempts = [];
let pending = 0;

export function check(doc = app.doc, now = Date.now()) {
  for (const root of reconnectRoots(doc)) {
    const button = findReconnect(root);
    if (!button || tried.has(button)) continue;
    tried.add(button);
    attempts = attempts.filter((ts) => now - ts < WINDOW_MS);
    const limit = Math.max(1, Number(settings.store.maxAttempts) || 3);
    if (attempts.length >= limit) return 'cooldown';
    attempts.push(now);
    const view = doc.defaultView;
    view.clearTimeout(pending);
    const waitMs = Math.max(0, Number(settings.store.delay) || 0) * 1000;
    pending = view.setTimeout(() => {
      pending = 0;
      if (!button.isConnected || isDisabled(button)) return;
      button.click();
      showToast(tr('Grok 连接已断开，已自动重新连接。', doc), 'info', doc);
    }, waitMs);
    return 'scheduled';
  }
  return null;
}

export function resetReconnect() {
  tried = new WeakSet();
  attempts = [];
  pending = 0;
}

let stop = null;

export default definePlugin({
  name: 'AutoReconnect',
  description: 'Grok 断开连接（Grok has been disconnected）时，自动点击 X 自带的 Reconnect 按钮重连。支持自定义等待秒数与每分钟重试上限。',
  icon: ICONS.reconnect,
  tags: ['chats'],
  enabledByDefault: true,
  settings,
  start() {
    stop = watchGrok(app.doc, (doc) => check(doc));
  },
  stop() {
    stop?.();
    stop = null;
    app.doc.defaultView.clearTimeout(pending);
    pending = 0;
  }
});
