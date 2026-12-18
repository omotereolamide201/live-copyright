// Script-tag entry point. Fills [data-copyright] and [data-copyright-year]
// elements, registers <copyright-notice>, and exposes window.LiveCopyright.
import * as LiveCopyright from './index.js';

LiveCopyright.defineElement();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => LiveCopyright.watch());
} else {
  LiveCopyright.watch();
}

export default LiveCopyright;
