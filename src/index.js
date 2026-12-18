/**
 * live-copyright
 * Keeps the copyright year in your footer current. No dependencies.
 * MIT License
 */

/**
 * @typedef {Object} CopyrightOptions
 * @property {number|string} [start]   Year the site or work was first published, e.g. 2019.
 * @property {string} [owner]          Name shown after the years, e.g. "Acme Ltd".
 * @property {string} [symbol="©"]     Symbol shown before the years. Use "" for none.
 * @property {string} [separator="–"]  Text between the start year and the current year.
 * @property {string} [suffix]         Text after the owner, e.g. "All rights reserved."
 * @property {Date}   [now]            Date to treat as "today". Defaults to the visitor's clock.
 */

/**
 * Returns the current year, or the year of the given date.
 * @param {Date} [now]
 * @returns {number}
 */
export function currentYear(now = new Date()) {
  return now.getFullYear();
}

/**
 * Returns the year part only: "2026", or "2019–2026" when a start year is given.
 * @param {CopyrightOptions} [options]
 * @returns {string}
 */
export function formatYears(options = {}) {
  const year = currentYear(options.now);
  const separator = options.separator ?? '–';
  const start = parseYear(options.start);

  if (start === null || start >= year) return String(year);
  return `${start}${separator}${year}`;
}

/**
 * Returns the full notice, e.g. "© 2019–2026 Acme Ltd. All rights reserved."
 * @param {CopyrightOptions} [options]
 * @returns {string}
 */
export function formatCopyright(options = {}) {
  const symbol = options.symbol ?? '©';
  const parts = [symbol, formatYears(options), options.owner, options.suffix];
  return parts
    .map((part) => (part == null ? '' : String(part).trim()))
    .filter(Boolean)
    .join(' ');
}

/**
 * Milliseconds from `now` until 00:00 on 1 January of next year, in local time.
 * @param {Date} [now]
 * @returns {number}
 */
export function msUntilNextYear(now = new Date()) {
  const next = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
  return next.getTime() - now.getTime();
}

function parseYear(value) {
  if (value === undefined || value === null || value === '') return null;
  const year = Number.parseInt(String(value), 10);
  return Number.isFinite(year) ? year : null;
}

// ---------------------------------------------------------------------------
// Browser helpers
// ---------------------------------------------------------------------------

const hasDOM = typeof document !== 'undefined';

function optionsFromElement(el) {
  const d = el.dataset;
  return {
    start: el.getAttribute('start') ?? d.start,
    owner: el.getAttribute('owner') ?? d.owner,
    symbol: el.getAttribute('symbol') ?? d.symbol,
    separator: el.getAttribute('separator') ?? d.separator,
    suffix: el.getAttribute('suffix') ?? d.suffix,
  };
}

/**
 * Fills every matching element on the page:
 *   <span data-copyright data-start="2019" data-owner="Acme"></span>  → full notice
 *   <span data-copyright-year></span>                                  → year only
 *
 * @param {ParentNode} [root=document]
 * @param {Date} [now]
 * @returns {number} How many elements were updated.
 */
export function render(root = hasDOM ? document : null, now = new Date()) {
  if (!root) return 0;
  let count = 0;

  root.querySelectorAll('[data-copyright]').forEach((el) => {
    el.textContent = formatCopyright({ ...optionsFromElement(el), now });
    count++;
  });

  root.querySelectorAll('[data-copyright-year]').forEach((el) => {
    el.textContent = formatYears({ ...optionsFromElement(el), now });
    count++;
  });

  return count;
}

// setTimeout can't wait longer than about 24.8 days, so long waits are split up.
const MAX_TIMEOUT = 2_147_483_647;

/**
 * Calls `callback` at midnight on 1 January every year, in the visitor's time zone.
 * Returns a function that stops it.
 * @param {() => void} callback
 * @returns {() => void}
 */
export function onNewYear(callback) {
  let timer;
  const schedule = () => {
    const wait = msUntilNextYear() + 1000; // one second past midnight
    timer = setTimeout(() => {
      if (wait <= MAX_TIMEOUT) callback();
      schedule();
    }, Math.min(wait, MAX_TIMEOUT));
  };
  schedule();
  return () => clearTimeout(timer);
}

/**
 * Renders now, then again each new year, so a tab left open over
 * New Year's Eve also updates. Returns a function that stops it.
 *
 * @param {ParentNode} [root=document]
 * @returns {() => void}
 */
export function watch(root = hasDOM ? document : null) {
  render(root);
  return onNewYear(() => render(root));
}

/**
 * Registers <copyright-notice start="2019" owner="Acme"></copyright-notice>.
 * Safe to call more than once.
 */
export function defineElement(tagName = 'copyright-notice') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return;

  class CopyrightNotice extends HTMLElement {
    static get observedAttributes() {
      return ['start', 'owner', 'symbol', 'separator', 'suffix', 'year-only'];
    }
    connectedCallback() {
      if (this.stop) this.stop();
      this.update();
      this.stop = onNewYear(() => this.update());
    }
    disconnectedCallback() {
      if (this.stop) this.stop();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.update();
    }
    update() {
      const options = optionsFromElement(this);
      this.textContent = this.hasAttribute('year-only')
        ? formatYears(options)
        : formatCopyright(options);
    }
  }

  customElements.define(tagName, CopyrightNotice);
}

