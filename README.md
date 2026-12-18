# live-copyright

[![npm version](https://img.shields.io/npm/v/live-copyright.svg)](https://www.npmjs.com/package/live-copyright)
[![CI](https://github.com/omotereolamide201/live-copyright/actions/workflows/ci.yml/badge.svg)](https://github.com/omotereolamide201/live-copyright/actions/workflows/ci.yml)
[![bundle size](https://img.shields.io/bundlejs/size/live-copyright)](https://bundlejs.com/?q=live-copyright)

Keeps the copyright year in your website footer current.

**[Live demo](https://omotereolamide201.github.io/live-copyright/)**

```html
<footer>
  <span data-copyright data-start="2019" data-owner="Acme Ltd.">© 2019 Acme Ltd.</span>
</footer>
<script src="https://unpkg.com/live-copyright" defer></script>
```

Today that shows **© 2019–2026 Acme Ltd.** On 1 January it shows **© 2019–2027 Acme Ltd.**, with no change to your site.

- No dependencies, about 1 KB gzipped
- Works in plain HTML, React, Vue, Svelte, WordPress or any other site
- Uses each visitor's own clock and time zone
- Pages left open over New Year's Eve update at midnight
- Text you write inside the element still shows if JavaScript doesn't load

## Why

A footer that says "© 2021" in 2026 makes a site look abandoned. Many sites
hard-code the year, and static sites often fill it in when they're built, so
it goes stale until someone redeploys. This library sets the year in the
visitor's browser instead.

## Install

**Script tag (no build step):**

```html
<script src="https://unpkg.com/live-copyright" defer></script>
```

**npm:**

```sh
npm install live-copyright
```

## Usage

### 1. HTML attributes

Add the script once, then mark any element.

```html
<!-- Full notice: © 2019–2026 Acme Ltd. All rights reserved. -->
<p data-copyright
   data-start="2019"
   data-owner="Acme Ltd."
   data-suffix="All rights reserved."></p>

<!-- Year only, inside your own text: © 2026 Acme Ltd. -->
<p>© <span data-copyright-year></span> Acme Ltd.</p>
```

### 2. Custom element

```html
<copyright-notice start="2019" owner="Acme Ltd."></copyright-notice>
<copyright-notice year-only></copyright-notice>
```

### 3. JavaScript

```js
import { formatCopyright, formatYears } from 'live-copyright';

formatCopyright({ start: 2019, owner: 'Acme Ltd.' }); // "© 2019–2026 Acme Ltd."
formatYears({ start: 2019 });                        // "2019–2026"
formatYears();                                       // "2026"
```

React:

```jsx
import { formatCopyright } from 'live-copyright';

export function Footer() {
  return <footer>{formatCopyright({ start: 2019, owner: 'Acme Ltd.' })}</footer>;
}
```

If your React or Next.js site is rendered on the server, the year is the
server's year at render time. To always use the visitor's clock, render
`<span data-copyright-year />` and load the script tag, or call `formatYears()`
inside a `useEffect`.

## Options

| Option      | Attribute          | Default | Example                  |
| ----------- | ------------------ | ------- | ------------------------ |
| `start`     | `data-start`       | none    | `2019`                   |
| `owner`     | `data-owner`       | none    | `"Acme Ltd."`            |
| `suffix`    | `data-suffix`      | none    | `"All rights reserved."` |
| `symbol`    | `data-symbol`      | `"©"`   | `"(c)"` or `""`          |
| `separator` | `data-separator`   | `"–"`   | `" - "`                  |
| `now`       | none               | today   | `new Date(2030, 0, 1)`   |

On `<copyright-notice>` use the same names without `data-`, for example `start="2019"`.

If `start` is this year, a later year, or missing, only the current year is shown.

## API

| Function                    | Returns                                                         |
| --------------------------- | --------------------------------------------------------------- |
| `formatCopyright(options)`  | The full notice, e.g. `"© 2019–2026 Acme Ltd."`                 |
| `formatYears(options)`      | The years only, e.g. `"2019–2026"`                              |
| `currentYear(date?)`        | The year as a number                                            |
| `render(root?, date?)`      | Fills `[data-copyright]` and `[data-copyright-year]`; returns the count |
| `watch(root?)`              | Renders, then again every 1 January; returns a stop function    |
| `onNewYear(callback)`       | Calls `callback` at each new year; returns a stop function      |
| `defineElement(tagName?)`   | Registers `<copyright-notice>` (done for you by the script tag) |

The script tag also puts these on `window.LiveCopyright`.

## Development

```sh
npm install
npm test        # run the tests
npm run build   # build dist/live-copyright.min.js
```

Open `demo/index.html` through a local server (for example `npx serve .`) to try it.
The [live demo](https://omotereolamide201.github.io/live-copyright/) is deployed from `demo/` whenever `main` changes.
See [CONTRIBUTING.md](CONTRIBUTING.md) to help out.

## License

[MIT](LICENSE) © Omotere Olamide
