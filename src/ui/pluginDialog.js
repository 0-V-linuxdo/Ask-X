// Per-plugin settings dialog, laid out like the Void++ PluginDialog:
// name + description, separator, 作者, 设置 (one row per option), 重置.

import { OptionType } from '../api/plugins.js';
import { t, tr } from '../i18n.js';
import { ICONS } from '../icons.js';
import { createSelect, createSlider, createSwitch, createTextArea } from './controls.js';
import { el } from './dom.js';
import { keepEdges } from './gutter.js';
import { createPresetEditor } from './presetEditor.js';

function label(doc, title, description) {
  return el(doc, 'div', { class: 'askx-label' }, [
    el(doc, 'div', { class: 'askx-label-title', text: title }),
    description ? el(doc, 'div', { class: 'askx-label-desc', text: description }) : null
  ]);
}

const row = (doc, def, control) => el(doc, 'div', { class: 'askx-row' }, [label(doc, tr(def.label, doc), def.description ? tr(def.description, doc) : ''), control]);
const stacked = (doc, def, control) => el(doc, 'div', { class: 'askx-stacked' }, [label(doc, tr(def.label, doc), def.description ? tr(def.description, doc) : ''), control]);

function field(doc, settings, key, def, layer) {
  const value = settings.get(key);
  const fieldLabel = tr(def.label, doc);
  switch (def.type) {
    case OptionType.BOOLEAN:
      return row(doc, def, createSwitch(doc, value, (v) => settings.set(key, v), { label: fieldLabel }));
    case OptionType.SELECT:
      return row(doc, def, createSelect(doc, def.options.map((o) => ({ ...o, label: tr(o.label, doc) })), value, (v) => settings.set(key, v), layer));
    case OptionType.NUMBER: {
      const input = el(doc, 'input', { type: 'number', min: def.min, max: def.max, class: 'askx-input askx-number', 'aria-label': fieldLabel });
      input.value = value;
      input.addEventListener('change', () => { settings.set(key, input.value); input.value = settings.get(key); });
      return row(doc, def, input);
    }
    case OptionType.SLIDER:
      return stacked(doc, def, createSlider(doc, value, def, (v) => settings.set(key, v)));
    case OptionType.STRING:
      if (def.multiline) {
        return stacked(doc, def, createTextArea(doc, value, (area) => {
          settings.set(key, area.value);
          area.value = settings.get(key);
        }, { label: fieldLabel }));
      }
      {
        const input = el(doc, 'input', { type: 'text', class: 'askx-input', placeholder: def.placeholder ? tr(def.placeholder, doc) : '', spellcheck: 'false', 'aria-label': fieldLabel });
        input.value = value;
        input.addEventListener('change', () => { settings.set(key, input.value); input.value = settings.get(key); });
        return stacked(doc, def, input);
      }
    case OptionType.COMPONENT:
      if (def.component === 'presets') return stacked(doc, def, createPresetEditor(doc, settings, key, layer));
      if (typeof def.component === 'function') return (def.stacked ? stacked : row)(doc, def, def.component(doc, layer));
      return null;
    default:
      return null;
  }
}

export function confirmDialog(doc, layer, { title, description, confirmText, onConfirm }) {
  const close = () => box.remove();
  const box = el(doc, 'div', { class: 'askx-overlay askx-overlay-nested', 'data-askx-modal': '', onmousedown: (e) => { if (e.target === box) close(); } }, [
    el(doc, 'div', { class: 'askx-dialog askx-dialog-sm', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': title }, [
      el(doc, 'div', { class: 'askx-dialog-header' }, [
        el(doc, 'h2', { class: 'askx-dialog-title', text: title }),
        el(doc, 'p', { class: 'askx-dialog-desc', text: description })
      ]),
      el(doc, 'div', { class: 'askx-dialog-footer' }, [
        el(doc, 'button', { type: 'button', class: 'askx-button askx-button-secondary', text: tr('取消', doc), onclick: close }),
        el(doc, 'button', { type: 'button', class: 'askx-button askx-button-danger', text: confirmText, onclick: () => { close(); onConfirm(); } })
      ])
    ])
  ]);
  layer.appendChild(box);
  return close;
}

export function openPluginDialog(doc, layer, plugin) {
  const settings = plugin.settings;
  const entries = settings ? Object.entries(settings.def).filter(([, d]) => !d.hidden) : [];
  const list = el(doc, 'div', { class: 'askx-settings-list' });
  const render = () => {
    list.textContent = '';
    if (!entries.length) list.appendChild(el(doc, 'p', { class: 'askx-paragraph', text: tr('这个插件没有可调的设置。', doc) }));
    for (const [key, def] of entries) {
      const node = field(doc, settings, key, def, layer);
      if (node) list.appendChild(node);
    }
  };
  render();

  const close = () => box.remove();
  const dialog = el(doc, 'div', { class: 'askx-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': plugin.name }, [
    el(doc, 'button', { type: 'button', class: 'askx-icon-btn askx-dialog-close', 'aria-label': tr('关闭', doc), title: tr('关闭', doc), html: ICONS.close, onclick: close }),
    el(doc, 'div', { class: 'askx-dialog-header' }, [
      el(doc, 'h2', { class: 'askx-dialog-title', text: plugin.name }),
      el(doc, 'p', { class: 'askx-dialog-desc', text: tr(plugin.description, doc) })
    ]),
    el(doc, 'div', { class: 'askx-separator', role: 'separator' }),
    el(doc, 'div', { class: 'askx-field' }, [
      el(doc, 'div', { class: 'askx-field-label', text: tr('作者', doc) }),
      el(doc, 'p', { class: 'askx-paragraph', text: plugin.authors.join(', ') })
    ]),
    el(doc, 'div', { class: 'askx-field askx-settings' }, [
      el(doc, 'div', { class: 'askx-field-label', text: tr('设置', doc) }),
      list
    ]),
    entries.length ? el(doc, 'div', { class: 'askx-dialog-footer' }, [
      el(doc, 'button', {
        type: 'button',
        class: 'askx-button askx-button-ghost',
        text: tr('重置', doc),
        onclick: () => confirmDialog(doc, layer, {
          title: tr('重置设置', doc),
          description: t(`把 ${plugin.name} 的设置恢复为默认值？此操作无法撤销。`, `Reset ${plugin.name} settings to defaults? This cannot be undone.`, doc),
          confirmText: tr('重置', doc),
          onConfirm: () => { settings.reset(); render(); }
        })
      })
    ]) : null
  ]);
  const box = el(doc, 'div', { class: 'askx-overlay askx-overlay-nested', 'data-askx-modal': '', onmousedown: (e) => { if (e.target === box) close(); } }, [dialog]);
  layer.appendChild(box);
  keepEdges(list, 24);
  return { element: box, close };
}
