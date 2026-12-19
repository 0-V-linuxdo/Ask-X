// Userscript++ site adapter for Ask X on X / Twitter.
// Side effects that touch window/document run inside start(), never during
// build-time metadata extraction.

import { app } from '../../src/app.js';
import { pageTheme } from '../../src/theme.js';
import { openSettings } from '../../src/ui/settingsModal.js';

export const ASKX_MATCHES = [
  'https://x.com/*',
  'https://www.x.com/*',
  'https://mobile.x.com/*',
  'https://m.x.com/*',
  'https://twitter.com/*',
  'https://www.twitter.com/*',
  'https://mobile.twitter.com/*',
  'https://m.twitter.com/*'
];

export default (U) => U.defineSite({
  id: 'ask-x',
  name: 'Ask X',
  matches: ASKX_MATCHES,
  ready: { element: 'body', timeout: 15000 },
  styleHost: 'element',
  uiShadow: false,
  theme: () => (typeof document !== 'undefined' ? pageTheme(document) : 'dark'),
  settingsHost: {
    open(opts = {}) {
      if (!app.manager || !app.doc) return false;
      try {
        openSettings(app.manager, app.doc, opts);
        return true;
      } catch {
        return false;
      }
    },
    isOpen() {
      return typeof document !== 'undefined' && Boolean(document.querySelector('.askx-layer .askx-settings-dialog'));
    }
  },
  start() {
    app.uspp = U;
    try {
      const g = globalThis.AskX;
      if (g && typeof g === 'object') {
        Object.defineProperty(g, 'uspp', { value: U, configurable: true });
      }
    } catch {}
  }
});
