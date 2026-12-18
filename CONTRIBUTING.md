# Contributing to live-copyright

Thanks for helping. Bug reports, ideas and pull requests are all welcome.

## Reporting a bug

Open an issue and include:

- what you expected the footer to show, and what it showed instead
- your browser (or Node version) and time zone
- the HTML or code you used

## Making a change

1. Fork the repository and create a branch from `main`.
2. Install the dev tools: `npm install`
3. Make your change in `src/`.
4. Add or update a test in `test/`.
5. Run `npm test` and `npm run build`. Both must pass.
6. Add a line to `CHANGELOG.md` under "Unreleased".
7. Open a pull request that says what changed and why.

## Ground rules

- **No runtime dependencies.** The library must stay small enough to paste into any page.
- **Keep the fallback working.** Text written inside an element should still show if JavaScript fails to load.
- Keep changes focused. One pull request per fix or feature is easiest to review.

## Code of conduct

Be kind and assume good intent. This project follows the
[Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/).
Report unacceptable behaviour to the maintainer through a private message on GitHub.
