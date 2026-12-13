// Answers X's "One Grok, everywhere" prompt (link/merge your X and Grok
// accounts: Agree and continue / Not now, or Continue / Keep accounts separate)
// without ever pressing Agree/Continue. X shows it as a modal in the #layers
// portal at /i/jf/grok/entry (and on already-linked accounts, clicking "Keep
// accounts separate" traps you on /i/jf/grok/error?reason=already_linked_keep_separate).
// On the new merge prompt or error dead-end, Ask X bypasses directly to the
// intended x.com target via SPA route navigation; on the legacy "Not now"
// prompt or in-page modals without a prompt URL, it presses the secondary
// dismiss button.

import { definePlugin } from '../api/plugins.js';
import { app } from '../app.js';
import { ICONS } from '../icons.js';

const HERO = 'img[src*="/jf/grok/entry_hero"]';
const DONE = 'data-askx-not-now';
const ENTRY_OR_ERROR_RE = /^\/i\/jf\/grok\/(?:entry|error)(?:\/|$)/;
export const SEPARATE_LABELS = [
  'Keep accounts separate',
  '保持账号独立',
  '保持账户独立',
  '保持账号分开',
  '保持帳號分開',
  '保持帳戶獨立',
  '独立保留账号',
  '分开保留账号'
];
export const NOT_NOW_LABELS = ['Not now', '暂时不要', '以后再说', '暫時不要', '稍後再說', ...SEPARATE_LABELS];

const norm = (text) => (text || '').replace(/\s+/g, ' ').trim().toLowerCase();
const SEPARATE_SET = new Set(SEPARATE_LABELS.map(norm));
const lastBypassByView = new WeakMap();

function isVisible(el) {
  const r = el.getBoundingClientRect?.();
  return Boolean(r && r.width > 0 && r.height > 0);
}

export function findNotNow(root) {
  const hero = root.querySelector?.(HERO);
  const dialog = hero?.closest('[role="dialog"]');
  if (!dialog) return null;
  const allButtons = [...dialog.querySelectorAll('button')].filter((b) => norm(b.textContent));
  // X renders both a hidden mobile card and a visible desktop card inside the dialog.
  const visible = allButtons.filter(isVisible);
  const buttons = visible.length ? visible : allButtons;
  const labels = NOT_NOW_LABELS.map(norm);
  const byText = buttons.find((b) => labels.includes(norm(b.textContent)));
  if (byText) return byText;
  // Unknown language: primary button first, secondary either next sibling or inside a sibling <form>.
  const [agree, next] = buttons;
  if (!next) return null;
  if (agree.nextElementSibling === next) return next;
  if (agree.nextElementSibling?.contains?.(next)) return next;
  return null;
}

// X's buttons here react to pointer events, not to a bare click().
function press(button) {
  const view = button.ownerDocument.defaultView;
  const r = button.getBoundingClientRect();
  const init = { bubbles: true, cancelable: true, composed: true, button: 0, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
  const Pointer = view.PointerEvent || view.MouseEvent;
  const pointer = { ...init, pointerId: 1, pointerType: 'mouse', isPrimary: true };
  button.dispatchEvent(new Pointer('pointerdown', { ...pointer, buttons: 1 }));
  button.dispatchEvent(new view.MouseEvent('mousedown', { ...init, buttons: 1 }));
  button.dispatchEvent(new Pointer('pointerup', pointer));
  button.dispatchEvent(new view.MouseEvent('mouseup', init));
  button.dispatchEvent(new view.MouseEvent('click', init));
}

export function isGrokEntryRoute(loc) {
  return Boolean(loc?.pathname && ENTRY_OR_ERROR_RE.test(loc.pathname));
}

// Path of the x.com page the prompt was opened for, or null.
export function redirectPath(loc) {
  if (!isGrokEntryRoute(loc)) return null;
  try {
    const raw = new URLSearchParams(loc.search).get('redirect');
    if (!raw) return null;
    const url = new URL(raw, loc.origin);
    return url.origin === loc.origin ? url.pathname + url.search : null;
  } catch {
    return null;
  }
}

function isMergeAccountPrompt(button) {
  if (!button) return false;
  return Boolean(button.closest?.('form')) || SEPARATE_SET.has(norm(button.textContent));
}

// X routes on popstate, so this moves within the app without a reload.
function goTo(view, path) {
  view.history.pushState({}, '', path);
  view.dispatchEvent(new view.PopStateEvent('popstate', { state: {} }));
}

export function dismissIn(root) {
  const doc = root?.nodeType === 9 ? root : root?.ownerDocument;
  const view = doc?.defaultView;
  const loc = view?.location;
  const onEntryRoute = isGrokEntryRoute(loc);
  const target = redirectPath(loc) || (onEntryRoute ? '/i/grok' : null);

  const button = findNotNow(root);

  // Account-merge prompt ("Continue" / "Keep accounts separate") or its error
  // dead-end (/i/jf/grok/error?reason=already_linked_keep_separate): bypass
  // directly via SPA navigation instead of submitting the form.
  if (onEntryRoute && target && (!button || isMergeAccountPrompt(button))) {
    const now = Date.now();
    const prev = lastBypassByView.get(view) || 0;
    if (now - prev < 300) return false;
    lastBypassByView.set(view, now);
    if (button) button.setAttribute(DONE, '');
    goTo(view, target);
    view.setTimeout(() => {
      if (isGrokEntryRoute(view.location)) goTo(view, target);
    }, 600);
    return true;
  }

  if (!button || button.hasAttribute(DONE)) return false;
  button.setAttribute(DONE, '');
  press(button);
  if (target) {
    view.setTimeout(() => {
      const cur = view.location;
      if (cur.pathname + cur.search !== target) goTo(view, target);
    }, 800);
  }
  return true;
}

let observer = null;
let onPopState = null;

export default definePlugin({
  name: 'NoLinkPrompt',
  description: '打开 Grok 时 X 弹出的“One Grok, everywhere”关联/合并账号提示（Agree and continue / Not now、Continue / Keep accounts separate 及错误页），自动跳过并回到目标页，不会点同意。',
  icon: ICONS.linkOff,
  tags: ['declutter'],
  enabledByDefault: true,
  start() {
    const doc = app.doc;
    const view = doc.defaultView;
    dismissIn(doc);
    // The prompt opens in X's #layers portal; the image may arrive after the dialog.
    observer = new view.MutationObserver((records) => {
      if (isGrokEntryRoute(view.location)) {
        dismissIn(doc);
        return;
      }
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches(HERO) || node.querySelector(HERO)) { dismissIn(doc); return; }
        }
      }
    });
    observer.observe(doc.getElementById('layers') || doc.body, { childList: true, subtree: true });
    onPopState = () => {
      if (isGrokEntryRoute(view.location)) dismissIn(doc);
    };
    view.addEventListener('popstate', onPopState);
  },
  stop() {
    observer?.disconnect();
    observer = null;
    if (onPopState) {
      app.doc.defaultView?.removeEventListener('popstate', onPopState);
      onPopState = null;
    }
  }
});
