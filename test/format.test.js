import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  currentYear,
  formatYears,
  formatCopyright,
  msUntilNextYear,
} from '../src/index.js';

const now = new Date(2026, 5, 15); // 15 June 2026, local time

test('currentYear reads the year from the date', () => {
  assert.equal(currentYear(now), 2026);
});

test('formatYears with no start year shows the current year', () => {
  assert.equal(formatYears({ now }), '2026');
});

test('formatYears shows a range when start is earlier', () => {
  assert.equal(formatYears({ start: 2019, now }), '2019–2026');
  assert.equal(formatYears({ start: '2019', now }), '2019–2026');
});

test('formatYears shows one year when start is this year or later', () => {
  assert.equal(formatYears({ start: 2026, now }), '2026');
  assert.equal(formatYears({ start: 2030, now }), '2026');
});

test('formatYears ignores a start year that is not a number', () => {
  assert.equal(formatYears({ start: 'abc', now }), '2026');
  assert.equal(formatYears({ start: '', now }), '2026');
});

test('formatYears uses a custom separator', () => {
  assert.equal(formatYears({ start: 2019, separator: ' - ', now }), '2019 - 2026');
});

test('formatCopyright builds the full notice', () => {
  assert.equal(
    formatCopyright({ start: 2019, owner: 'Acme Ltd.', suffix: 'All rights reserved.', now }),
    '© 2019–2026 Acme Ltd. All rights reserved.',
  );
});

test('formatCopyright with no options shows symbol and year', () => {
  assert.equal(formatCopyright({ now }), '© 2026');
});

test('formatCopyright can use another symbol or none', () => {
  assert.equal(formatCopyright({ symbol: '(c)', owner: 'Acme', now }), '(c) 2026 Acme');
  assert.equal(formatCopyright({ symbol: '', owner: 'Acme', now }), '2026 Acme');
});

test('the year changes when the date crosses into a new year', () => {
  const nye = new Date(2026, 11, 31, 23, 59, 59);
  const newYear = new Date(2027, 0, 1, 0, 0, 1);
  assert.equal(formatCopyright({ start: 2020, owner: 'Acme', now: nye }), '© 2020–2026 Acme');
  assert.equal(formatCopyright({ start: 2020, owner: 'Acme', now: newYear }), '© 2020–2027 Acme');
});

test('msUntilNextYear counts down to 1 January', () => {
  assert.equal(msUntilNextYear(new Date(2026, 11, 31, 23, 59, 0)), 60_000);
  assert.equal(msUntilNextYear(new Date(2026, 0, 1, 0, 0, 0)) > 0, true);
});
