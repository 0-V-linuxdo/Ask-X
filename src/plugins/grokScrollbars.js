// Scrollbars inside Grok without the grey rail X draws: a thin rounded thumb
// on a transparent track, a little stronger while you hover the scroller.
// Only the Grok drawer and the /i/grok page; X's own scrollbars are untouched.

import { definePlugin, definePluginSettings, OptionType } from '../api/plugins.js';
import { app } from '../app.js';
import { onGrokPage, rootOf } from '../grok.js';
import { addStyle, GROK, PAGE_FLAG, watchGrok } from '../grokScope.js';
import { ICONS } from '../icons.js';

const STYLE_ID = 'askx-grok-scrollbars';
const SCROLL_MARK = 'data-askx-scrolling';
const SCROLL_HIDE_MS = 800;

const settings = definePluginSettings({
  width: {
    type: OptionType.SELECT,
    label: '粗细',
    description: '“细”仅在滚动时显示细滚动条；“隐藏”始终不显示滚动条，仍可用滚轮和触控板滚动。',
    options: [
      { value: 'thin', label: '细' },
      { value: 'none', label: '隐藏' }
    ],
    default: 'thin'
  }
});

export function css({ width } = settings.store) {
  // Covers the surfaces themselves, everything inside them, and the page's
  // own scrollbar while /i/grok is open.
  const scope = `${GROK}, ${GROK} *, html[${PAGE_FLAG}]`;
  if (width === 'none') return `:is(${scope}){scrollbar-width:none!important}`;
  return `:is(${scope}){scrollbar-width:thin!important;scrollbar-color:transparent transparent!important}`
    + `:is(${scope})[${SCROLL_MARK}]{scrollbar-color:rgba(128,134,139,.55) transparent!important}`
    + `:is(${scope})[${SCROLL_MARK}]:hover{scrollbar-color:rgba(128,134,139,.75) transparent!important}`;
}

let stop = null;
let onGrokScroll = null;
const scrollTimers = new Map();

function markScrolling(target, doc) {
  const view = doc.defaultView;
  const el = target === doc || target === view
    ? (onGrokPage(doc) ? doc.documentElement : null)
    : (target?.nodeType === 1 ? target : null);
  if (!el) return;
  if (el !== doc.documentElement && !rootOf(el, doc)) return;
  if (!el.hasAttribute(SCROLL_MARK)) el.setAttribute(SCROLL_MARK, '');
  const prev = scrollTimers.get(el);
  if (prev) view.clearTimeout(prev);
  scrollTimers.set(el, view.setTimeout(() => {
    scrollTimers.delete(el);
    el.removeAttribute(SCROLL_MARK);
  }, SCROLL_HIDE_MS));
}

export default definePlugin({
  name: 'GrokScrollbars',
  description: 'Grok 小窗和 Grok 页面里的滚动条去掉灰色导轨，仅在滚动时显示细圆角滑块，停止滚动后自动隐藏。不影响 X 其他页面的滚动条。',
  icon: ICONS.scrollbar,
  tags: ['appearance'],
  enabledByDefault: true,
  settings,
  start() {
    const doc = app.doc;
    addStyle(doc, STYLE_ID, css());
    stop = watchGrok(doc);
    onGrokScroll = (event) => markScrolling(event.target, doc);
    doc.addEventListener('scroll', onGrokScroll, { capture: true, passive: true });
    doc.defaultView.addEventListener('scroll', onGrokScroll, { passive: true });
  },
  onSettingsChange: () => addStyle(app.doc, STYLE_ID, css()),
  stop() {
    const doc = app.doc;
    const view = doc.defaultView;
    stop?.();
    stop = null;
    if (onGrokScroll) {
      doc.removeEventListener('scroll', onGrokScroll, { capture: true });
      view.removeEventListener('scroll', onGrokScroll);
      onGrokScroll = null;
    }
    for (const [el, t] of scrollTimers) {
      view.clearTimeout(t);
      el.removeAttribute(SCROLL_MARK);
    }
    scrollTimers.clear();
    for (const el of doc.querySelectorAll(`[${SCROLL_MARK}]`)) el.removeAttribute(SCROLL_MARK);
    doc.getElementById(STYLE_ID)?.remove();
  }
});
