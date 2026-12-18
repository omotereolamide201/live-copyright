import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from '../src/index.js';

// A minimal stand-in for the DOM, so the tests need no browser or dependencies.
function fakeElement(attrs) {
  const dataset = {};
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('data-')) {
      dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = v;
    }
  }
  return { dataset, textContent: 'fallback', getAttribute: () => null };
}

function fakeRoot(byselector) {
  return { querySelectorAll: (sel) => byselector[sel] ?? [] };
}

test('render fills data-copyright and data-copyright-year elements', () => {
  const full = fakeElement({ 'data-copyright': '', 'data-start': '2018', 'data-owner': 'Acme' });
  const yearOnly = fakeElement({ 'data-copyright-year': '' });
  const root = fakeRoot({
    '[data-copyright]': [full],
    '[data-copyright-year]': [yearOnly],
  });

  const count = render(root, new Date(2026, 2, 1));

  assert.equal(count, 2);
  assert.equal(full.textContent, '© 2018–2026 Acme');
  assert.equal(yearOnly.textContent, '2026');
});

test('render does nothing without a root', () => {
  assert.equal(render(null), 0);
});
