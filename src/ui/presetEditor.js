// Quick prompt editor, as a list + detail view:
// - List: one compact row per prompt (icon, name, one-line template preview,
//   small badges). Click a row to edit it; trash deletes it.
// - Detail: one prompt at a time with labelled fields (名称, 图标, 提问模板,
//   选项) and an explicit 取消 / 保存. The icon URL lives in a popover behind
//   the icon button, so a long data: URL never fills the main view.

import { iconUrlKind, paintIcon } from '../iconLoader.js';
import { t, tr } from '../i18n.js';
import { ICONS } from '../icons.js';
import { createSwitch, createTextArea } from './controls.js';
import { el } from './dom.js';

const ICON_ERRORS = {
  invalid: '请填写 https:// 图片地址或 data:image/… URL。',
  'not-image': '这个地址返回的不是图片。',
  'too-large': '图片太大（上限 512 KB）。'
};

function iconErrorText(code, doc) {
  if (!code) return '';
  const http = /^http-(\d+)$/.exec(code);
  return ICON_ERRORS[code]
    ? tr(ICON_ERRORS[code], doc)
    : (http
      ? t(`图片地址返回错误（HTTP ${http[1]}），请换一个地址。`, `Image URL returned HTTP ${http[1]}. Try another URL.`, doc)
      : tr('图标加载失败，请检查地址是否能打开。', doc));
}

function iconBox(doc, url, cls) {
  const box = el(doc, 'span', { class: cls, 'aria-hidden': 'true' });
  const holder = el(doc, 'span', { class: 'askx-icon-holder' });
  box.appendChild(holder);
  const paint = (value) => {
    box.dataset.state = iconUrlKind(value) === 'empty' ? 'empty' : 'loading';
    return paintIcon(holder, value).then((state) => {
      if (state !== 'stale') box.dataset.state = holder.dataset.state;
      return holder.dataset;
    });
  };
  void paint(url);
  return { box, paint };
}

// Icon button + popover with the URL field, live preview and errors.
function iconPicker(doc, layer, value, onChange) {
  let current = value;
  const preview = iconBox(doc, current, 'askx-icon-preview');
  const trigger = el(doc, 'button', { type: 'button', class: 'askx-icon-trigger', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, [
    preview.box,
    el(doc, 'span', { class: 'askx-icon-trigger-text' })
  ]);
  const label = () => {
    const kind = iconUrlKind(current);
    trigger.querySelector('.askx-icon-trigger-text').textContent = tr(kind === 'empty' ? '添加图标' : kind === 'data' ? '已设置（data URL）' : '已设置（图片地址）', doc);
  };
  label();

  let pop = null;
  const close = () => {
    pop?.remove();
    pop = null;
    trigger.setAttribute('aria-expanded', 'false');
  };
  const open = () => {
    const input = el(doc, 'input', { class: 'askx-input', placeholder: tr('https://… 或 data:image/…', doc), 'aria-label': tr('图标 URL', doc), spellcheck: 'false' });
    input.value = current;
    const big = iconBox(doc, current, 'askx-icon-preview askx-icon-preview-lg');
    const error = el(doc, 'p', { class: 'askx-icon-error', role: 'status', hidden: true });
    let timer = 0;
    const check = () => big.paint(input.value.trim()).then((data) => {
      const bad = data.state === 'error';
      input.classList.toggle('askx-input-error', bad);
      error.hidden = !bad;
      error.textContent = bad ? iconErrorText(data.error, doc) : '';
    });
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(check, 350); });
    const apply = (next) => {
      current = next;
      label();
      void preview.paint(current);
      onChange(current);
      close();
    };
    pop = el(doc, 'div', { class: 'askx-select-content askx-icon-pop', role: 'dialog', 'aria-label': tr('图标', doc) }, [
      el(doc, 'div', { class: 'askx-field-label', text: tr('图标 URL', doc) }),
      el(doc, 'div', { class: 'askx-icon-pop-row' }, [big.box, input]),
      error,
      el(doc, 'p', { class: 'askx-label-desc', text: tr('支持 https 图片地址或 data:image URL。外站图片会通过脚本管理器下载并缓存。', doc) }),
      el(doc, 'div', { class: 'askx-icon-pop-actions' }, [
        el(doc, 'button', { type: 'button', class: 'askx-button askx-button-ghost', text: tr('移除图标', doc), onclick: () => apply('') }),
        el(doc, 'button', { type: 'button', class: 'askx-button askx-button-primary', text: tr('完成', doc), onclick: () => apply(input.value.trim()) })
      ])
    ]);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apply(input.value.trim()); } });
    layer.appendChild(pop);
    void check();
    const box = trigger.getBoundingClientRect();
    const view = doc.defaultView;
    let top = box.bottom + 6;
    if (top + pop.offsetHeight > view.innerHeight - 8) top = Math.max(8, box.top - pop.offsetHeight - 6);
    pop.style.left = `${Math.round(Math.max(8, Math.min(box.left, view.innerWidth - pop.offsetWidth - 8)))}px`;
    pop.style.top = `${Math.round(top)}px`;
    trigger.setAttribute('aria-expanded', 'true');
  };
  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    if (pop) close();
    else {
      layer.dispatchEvent(new doc.defaultView.Event('askx-close-popups'));
      open();
    }
  });
  layer.addEventListener('askx-close-popups', close);
  return { element: trigger, get value() { return current; } };
}

function badge(doc, text) {
  return el(doc, 'span', { class: 'askx-badge', text });
}

function oneLine(template) {
  return String(template || '').replace(/\s+/g, ' ').trim();
}

export function createPresetEditor(doc, settings, key, layer) {
  const root = el(doc, 'div', { class: 'askx-presets' });
  // Hide the plugin dialog's own 重置 while one prompt is being edited, so
  // only the editor's 取消 / 保存 are on screen.
  const setEditing = (on) => root.closest('.askx-dialog')?.classList.toggle('askx-dialog-editing', on);

  function showList() {
    setEditing(false);
    root.textContent = '';
    const presets = settings.get(key);
    const list = el(doc, 'div', { class: 'askx-prompt-list', role: 'list' });
    presets.forEach((preset, index) => {
      const remove = el(doc, 'button', {
        type: 'button', class: 'askx-card-btn', title: tr('删除', doc), 'aria-label': t(`删除 ${preset.name}`, `Delete ${preset.name}`, doc), html: ICONS.trash,
        onclick: (e) => {
          e.stopPropagation();
          const next = settings.get(key).filter((_, i) => i !== index);
          settings.set(key, next);
          showList();
        }
      });
      const row = el(doc, 'div', { class: 'askx-prompt-row', role: 'listitem' }, [
        el(doc, 'button', { type: 'button', class: 'askx-prompt-open', 'aria-label': t(`编辑 ${preset.name}`, `Edit ${preset.name}`, doc), onclick: () => showEditor(index) }, [
          iconBox(doc, preset.icon, 'askx-prompt-icon').box,
          el(doc, 'span', { class: 'askx-prompt-text' }, [
            el(doc, 'span', { class: 'askx-prompt-name' }, [
              el(doc, 'span', { class: 'askx-prompt-name-text', text: preset.name }),
              preset.private ? badge(doc, tr('无痕', doc)) : null,
              preset.autoSend ? badge(doc, tr('自动发送', doc)) : null
            ]),
            el(doc, 'span', { class: 'askx-prompt-preview', text: oneLine(preset.template) })
          ]),
          el(doc, 'span', { class: 'askx-prompt-chevron', html: ICONS.chevron })
        ]),
        remove
      ]);
      list.appendChild(row);
    });
    if (!presets.length) list.appendChild(el(doc, 'p', { class: 'askx-empty askx-empty-sm', text: tr('还没有快捷提问。', doc) }));
    root.append(list, el(doc, 'button', {
      type: 'button',
      class: 'askx-button askx-button-secondary askx-add',
      html: `${ICONS.plus}<span>${tr('添加快捷提问', doc)}</span>`,
      onclick: () => showEditor(-1)
    }));
  }

  function showEditor(index) {
    setEditing(true);
    const presets = settings.get(key);
    const draft = index >= 0 ? { ...presets[index] } : { name: '', icon: '', template: '{quote}\n\n', private: false, autoSend: false };
    root.textContent = '';

    const name = el(doc, 'input', { class: 'askx-input', placeholder: tr('例如：总结', doc), maxlength: 12, 'aria-label': tr('名称', doc) });
    name.value = draft.name;
    const picker = iconPicker(doc, layer, draft.icon || '', (value) => { draft.icon = value; });
    const template = createTextArea(doc, draft.template, () => {}, { rows: 5, label: tr('提问模板', doc), placeholder: tr('{quote}\n\n你的问题', doc) });
    const area = template.querySelector('textarea');
    const save = el(doc, 'button', { type: 'button', class: 'askx-button askx-button-primary', text: tr('保存', doc) });
    const sync = () => { save.disabled = !name.value.trim() || !area.value.trim(); };
    name.addEventListener('input', sync);
    area.addEventListener('input', sync);
    sync();

    const field = (labelText, control, hint) => el(doc, 'div', { class: 'askx-form-field' }, [
      el(doc, 'div', { class: 'askx-label-title', text: labelText }),
      control,
      hint ? el(doc, 'div', { class: 'askx-label-desc', text: hint }) : null
    ]);
    const option = (title, desc, prop) => el(doc, 'div', { class: 'askx-row' }, [
      el(doc, 'div', { class: 'askx-label' }, [
        el(doc, 'div', { class: 'askx-label-title', text: title }),
        el(doc, 'div', { class: 'askx-label-desc', text: desc })
      ]),
      createSwitch(doc, draft[prop], (v) => { draft[prop] = v; }, { label: title })
    ]);

    save.addEventListener('click', () => {
      const next = { ...draft, name: name.value.trim(), template: area.value };
      const list = settings.get(key);
      if (index >= 0) list[index] = next;
      else list.push(next);
      settings.set(key, list);
      showList();
    });

    root.append(
      el(doc, 'button', { type: 'button', class: 'askx-back', html: `${ICONS.chevron}<span>${tr('快捷提问', doc)}</span>`, onclick: showList }),
      el(doc, 'div', { class: 'askx-form' }, [
        field(tr('名称', doc), name),
        field(tr('图标', doc), picker.element, tr('可选。显示在工具条按钮的名字前面。', doc)),
        field(tr('提问模板', doc), template, tr('占位符：{quote} 带 > 的原文、{text} 原文、{url} 推文链接、{author} 作者。', doc)),
        el(doc, 'div', { class: 'askx-form-field' }, [
          el(doc, 'div', { class: 'askx-label-title', text: tr('选项', doc) }),
          option(tr('无痕', doc), tr('用 Grok 的 Private Chat 新对话提问。', doc), 'private'),
          option(tr('自动发送', doc), tr('写入后直接发送。适合问题已经写好的提问，例如翻译。', doc), 'autoSend')
        ])
      ]),
      el(doc, 'div', { class: 'askx-form-actions' }, [
        el(doc, 'button', { type: 'button', class: 'askx-button askx-button-secondary', text: tr('取消', doc), onclick: showList }),
        save
      ])
    );
  }

  showList();
  return root;
}
