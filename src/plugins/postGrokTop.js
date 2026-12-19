// Moves X's post Grok button from the bottom [role="group"] action bar back to
// its classic top-right position, immediately to the left of the More (···)
// caret button. Hides the original bottom slot with CSS instead of reparenting
// React-owned DOM nodes so virtualized timeline unmounts never throw.

import { definePlugin } from '../api/plugins.js';
import { app } from '../app.js';
import { timeThrottle } from '../grok.js';
import { addStyle } from '../grokScope.js';
import { ICONS } from '../icons.js';

const STYLE_ID = 'askx-post-grok-top-style';
const BTN_CLASS = 'askx-top-grok-btn';
const HIDDEN_ATTR = 'data-askx-top-grok-hidden';
const GROK_PATH = 'M12.745 20.54';
const MORE_PATH = 'M3 12c0-1.1';

const CSS = `
[${HIDDEN_ATTR}] { display: none !important; }
.${BTN_CLASS} {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0 12px 0 0;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: rgb(113, 118, 123);
  cursor: pointer;
  transition: color .15s;
}
.${BTN_CLASS}::before {
  content: "";
  position: absolute;
  inset: -7px;
  border-radius: 9999px;
  background: rgba(29, 155, 240, 0.1);
  opacity: 0;
  transition: opacity .15s;
  pointer-events: none;
}
.${BTN_CLASS}:hover, .${BTN_CLASS}:focus-visible { color: rgb(29, 155, 240); outline: none; }
.${BTN_CLASS}:hover::before, .${BTN_CLASS}:focus-visible::before { opacity: 1; }
.${BTN_CLASS} svg {
  position: relative;
  display: block;
  width: 18.75px;
  height: 18.75px;
  fill: currentColor;
  pointer-events: none;
}
`;

function hasGrokPath(btn) {
  for (const p of btn.querySelectorAll('path')) {
    if ((p.getAttribute('d') || '').startsWith(GROK_PATH)) return true;
  }
  return false;
}

export function findBottomGrokButton(article) {
  if (!article) return null;
  for (const btn of article.querySelectorAll('[role="group"] button, [role="group"] [role="button"]')) {
    if (btn.classList.contains(BTN_CLASS)) continue;
    if (btn.closest('article') !== article) continue;
    const aria = btn.getAttribute('aria-label') || '';
    if (/grok/i.test(aria) || hasGrokPath(btn)) return btn;
  }
  return null;
}

export function findMoreButton(article) {
  if (!article) return null;
  const caret = article.querySelector('[data-testid="caret"]');
  if (caret && caret.closest('article') === article && !caret.closest('[role="group"]')) return caret;
  for (const btn of article.querySelectorAll('button, [role="button"]')) {
    if (btn.classList.contains(BTN_CLASS)) continue;
    if (btn.closest('article') !== article || btn.closest('[role="group"]')) continue;
    const d = btn.querySelector('path')?.getAttribute('d') || '';
    if (d.startsWith(MORE_PATH)) return btn;
  }
  return null;
}

function slotInGroup(btn, group) {
  let slot = btn;
  while (slot.parentElement && slot.parentElement !== group && slot.parentElement.children.length === 1) {
    slot = slot.parentElement;
  }
  return slot;
}

export function relocateInArticle(article, doc = article?.ownerDocument || app.doc) {
  if (!article || !doc) return false;
  const grokBtn = findBottomGrokButton(article);
  const moreBtn = findMoreButton(article);
  if (!grokBtn || !moreBtn || !moreBtn.parentElement) return false;
  const group = grokBtn.closest('[role="group"]');
  if (!group) return false;

  const slot = slotInGroup(grokBtn, group);
  if (!slot.hasAttribute(HIDDEN_ATTR)) slot.setAttribute(HIDDEN_ATTR, '');

  const existing = moreBtn.previousElementSibling?.classList?.contains(BTN_CLASS) ? moreBtn.previousElementSibling : null;
  if (existing) {
    existing._askxOrigGrok = grokBtn;
    return true;
  }

  const topBtn = doc.createElement('button');
  topBtn.type = 'button';
  topBtn.className = BTN_CLASS;
  const label = grokBtn.getAttribute('aria-label') || 'Grok actions';
  topBtn.setAttribute('aria-label', label);
  topBtn.title = label;
  const svg = grokBtn.querySelector('svg');
  if (svg) {
    const clone = svg.cloneNode(true);
    clone.removeAttribute('class');
    clone.removeAttribute('style');
    clone.setAttribute('aria-hidden', 'true');
    topBtn.appendChild(clone);
  }
  topBtn._askxOrigGrok = grokBtn;
  // Bubble-phase fallback: if PostGrok is disabled, delegate click to X's native Grok button.
  // When PostGrok is enabled, its capture-phase listener intercepts and stops propagation first.
  topBtn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const orig = topBtn._askxOrigGrok;
    if (orig?.isConnected) orig.click();
  });

  moreBtn.before(topBtn);
  return true;
}

export function syncAll(doc = app.doc) {
  let moved = 0;
  for (const article of doc.querySelectorAll('article[data-testid="tweet"], article')) {
    if (relocateInArticle(article, doc)) moved += 1;
  }
  return moved;
}

let observer = null;
let schedule = null;

export default definePlugin({
  name: 'PostGrokTop',
  description: '把 X 新 UI 里帖子底部的 Grok 按钮移回原来的位置：帖子右上角三个点（···）按钮的左侧。',
  icon: ICONS.arrowUpRight,
  tags: ['appearance'],
  enabledByDefault: true,
  start() {
    const doc = app.doc;
    addStyle(doc, STYLE_ID, CSS);
    schedule = timeThrottle(doc.defaultView, () => syncAll(doc), 150);
    syncAll(doc);
    const root = doc.querySelector('main') || doc.body;
    if (!root) return;
    observer = new doc.defaultView.MutationObserver((records) => {
      for (const r of records) {
        if (r.addedNodes.length > 0) { schedule(); return; }
      }
    });
    observer.observe(root, { childList: true, subtree: true });
  },
  stop() {
    schedule?.cancel();
    schedule = null;
    observer?.disconnect();
    observer = null;
    const doc = app.doc;
    doc.getElementById(STYLE_ID)?.remove();
    for (const btn of doc.querySelectorAll(`.${BTN_CLASS}`)) btn.remove();
    for (const el of doc.querySelectorAll(`[${HIDDEN_ATTR}]`)) el.removeAttribute(HIDDEN_ATTR);
  }
});
