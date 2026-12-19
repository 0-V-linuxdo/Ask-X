import { definePlugin, definePluginSettings, OptionType } from '../api/plugins.js';
import { app } from '../app.js';
import { HEADER } from '../drawer.js';
import { grokRoots } from '../grok.js';
import { addStyle, watchGrok } from '../grokScope.js';
import { tr } from '../i18n.js';
import { ICONS } from '../icons.js';
import { openSettings } from '../ui/settingsModal.js';

const settings = definePluginSettings({
  language: {
    type: OptionType.SELECT,
    label: '界面语言',
    description: '默认跟随 X 页面语言自动切换中/英文，也可手动锁定。',
    options: [
      { value: 'auto', label: '跟随 X（自动）' },
      { value: 'zh', label: '简体中文' },
      { value: 'en', label: 'English' }
    ],
    default: 'auto'
  }
});

/* global GM_registerMenuCommand */
const open = () => openSettings(app.manager, app.doc);
const SETTINGS_BTN_CLASS = 'askx-header-settings-btn';
const SETTINGS_STYLE_ID = 'askx-settings-entry-style';
const HISTORY_LABELS = ['chat history', 'history', '聊天记录', '历史记录', '聊天紀錄', '歷史記錄'];
const SETTINGS_ENTRY_CSS = `.${SETTINGS_BTN_CLASS}{display:inline-flex;align-items:center;justify-content:center;flex:none;align-self:center;width:32px;height:32px;padding:0;margin:0 2px 0 0;border:0;border-radius:9999px;background:transparent;color:inherit;cursor:pointer;transition:background-color .15s}.${SETTINGS_BTN_CLASS}:hover{background:rgba(231,233,234,.1)}[data-theme="light"] .${SETTINGS_BTN_CLASS}:hover{background:rgba(15,20,25,.1)}.${SETTINGS_BTN_CLASS} svg{display:block;width:18px;height:18px;pointer-events:none}`;

function findHistoryButton(root) {
  const scope = root.querySelector(HEADER) || root;
  const buttons = [...scope.querySelectorAll('button, [role="button"]')];
  return buttons.find((b) => {
    if (b.classList.contains(SETTINGS_BTN_CLASS)) return false;
    const aria = (b.getAttribute('aria-label') || '').trim().toLowerCase();
    const txt = (b.textContent || '').trim().toLowerCase();
    return HISTORY_LABELS.includes(aria) || HISTORY_LABELS.includes(txt);
  }) || null;
}

function syncSettingsButtons(doc = app.doc) {
  const active = new Set();
  for (const root of grokRoots(doc)) {
    const hist = findHistoryButton(root);
    if (!hist || !hist.parentElement) continue;
    let anchor = hist;
    while (anchor.parentElement && anchor.parentElement !== root && anchor.parentElement.children.length === 1) {
      anchor = anchor.parentElement;
    }
    const label = tr('Ask X 设置', doc);
    const existing = anchor.previousElementSibling?.classList?.contains(SETTINGS_BTN_CLASS) ? anchor.previousElementSibling : null;
    if (existing) {
      existing.setAttribute('aria-label', label);
      existing.title = label;
      active.add(existing);
      continue;
    }
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = SETTINGS_BTN_CLASS;
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = ICONS.settings;
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      open();
    });
    anchor.before(btn);
    active.add(btn);
  }
  for (const btn of doc.querySelectorAll(`.${SETTINGS_BTN_CLASS}`)) {
    if (!active.has(btn)) btn.remove();
  }
}

let stopSettingsWatch = null;

export default definePlugin({
  name: 'Settings',
  description: 'Ask X 的设置界面：插件列表、开关和各插件的设置。可从脚本管理器菜单“Ask X 设置”或 Grok 历史记录按钮左侧的设置图标打开。',
  icon: ICONS.settings,
  required: true,
  tags: ['developer'],
  settings,
  onSettingsChange() {
    const doc = app.doc;
    syncSettingsButtons(doc);
    doc.querySelector('.askx-layer')?.dispatchEvent(new doc.defaultView.Event('askx-rerender'));
  },
  start() {
    const doc = app.doc;
    if (!app.uspp && typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(tr('Ask X 设置', doc), open);
    doc.addEventListener('askx:settings', open);
    addStyle(doc, SETTINGS_STYLE_ID, SETTINGS_ENTRY_CSS);
    stopSettingsWatch = watchGrok(doc, syncSettingsButtons);
  },
  stop() {
    const doc = app.doc;
    doc.removeEventListener('askx:settings', open);
    stopSettingsWatch?.();
    stopSettingsWatch = null;
    doc.getElementById(SETTINGS_STYLE_ID)?.remove();
    for (const btn of doc.querySelectorAll(`.${SETTINGS_BTN_CLASS}`)) btn.remove();
  }
});
