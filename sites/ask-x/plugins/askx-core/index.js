// Userscript++ core plugin that hosts Ask X's 34-plugin suite on X / Twitter,
// preserving 100% of askx.settings.v2 / askx.settings.v1 user data and wiring
// Userscript++ command palette & settingsHost integration.

import { migrateLegacy, LEGACY_KEY } from '../../../../src/api/migrate.js';
import { createPluginManager, defaultStorage } from '../../../../src/api/plugins.js';
import { app } from '../../../../src/app.js';
import { tr } from '../../../../src/i18n.js';
import { ALL_PLUGINS } from '../../../../src/plugins/index.js';
import { injectStyles } from '../../../../src/styles.js';
import { openSettings } from '../../../../src/ui/settingsModal.js';

function whenDocumentBody(fn) {
  if (typeof document === 'undefined') return () => {};
  if (document.body) {
    fn(document.body);
    return () => {};
  }
  const onReady = () => {
    document.removeEventListener('DOMContentLoaded', onReady);
    if (document.body) fn(document.body);
  };
  document.addEventListener('DOMContentLoaded', onReady, { once: true });
  return () => document.removeEventListener('DOMContentLoaded', onReady);
}

let cancelBodyWait = null;
let unregisterCommand = null;

export function bootAskX(U, doc = document) {
  if (doc.documentElement.dataset.askx === 'on') return app.manager;
  doc.documentElement.dataset.askx = 'on';
  app.uspp = U || app.uspp;
  const storage = defaultStorage();
  const manager = createPluginManager(storage);
  app.manager = manager;
  app.doc = doc;
  for (const plugin of ALL_PLUGINS) manager.register(plugin);
  try { migrateLegacy(storage.read(LEGACY_KEY), manager); } catch {}
  manager.pruneUnknown();
  injectStyles(doc);
  manager.startAll();

  try {
    const g = globalThis.AskX;
    if (g && typeof g === 'object') {
      Object.defineProperty(g, 'manager', { value: manager, configurable: true });
    }
  } catch {}

  if (typeof U?.registerCommand === 'function') {
    try {
      unregisterCommand = U.registerCommand({
        id: 'askx.openSettings',
        label: tr('Ask X 设置', doc),
        run: () => openSettings(app.manager, app.doc)
      });
    } catch {}
  }
  return manager;
}

export default (U) => U.definePlugin({
  name: 'AskXCore',
  description: 'Ask X core plugin runtime on Userscript++.',
  authors: [{ name: '0-V' }],
  required: true,
  enabledByDefault: true,
  startAt: U.StartAt?.DOMContentLoaded || 'DOMContentLoaded',
  start() {
    cancelBodyWait = whenDocumentBody(() => bootAskX(U, document));
  },
  stop() {
    cancelBodyWait?.();
    cancelBodyWait = null;
    if (typeof unregisterCommand === 'function') {
      try { unregisterCommand(); } catch {}
      unregisterCommand = null;
    }
    if (app.manager) {
      for (const name of [...app.manager.order].reverse()) {
        try { app.manager.stop(app.manager.plugins[name]); } catch {}
      }
    }
    if (typeof document !== 'undefined') delete document.documentElement.dataset.askx;
  }
});
