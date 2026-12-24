# PlaywrightL

PlaywrightL is an end-to-end testing project built with [Playwright Test](https://playwright.dev/docs/intro). The current test suite runs against the Playwright documentation site using Chromium.

## Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Getting started

Install the project dependencies and the Chromium browser:

```bash
npm ci
npx playwright install chromium
```

## Running tests

Run the full test suite:

```bash
npx playwright test
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

Run the standalone multiple-context example:

```bash
npx ts-node tests/02_multiple_contexts.ts
```

In VS Code, Code Runner uses the project-local `ts-node` installation for TypeScript files.

The tests are in `tests/`, and Playwright is configured in `playwright.config.ts`. The current suite checks the Playwright website title and verifies that the **Get started** link opens the Installation page.

For a walkthrough of searching a paginated web table, see [Searching a Paginated Web Table](./docs/web-table-pagination-search.md).

## Continuous integration

GitHub Actions runs the Playwright tests on pushes and pull requests targeting `main` or `master`. The workflow installs dependencies and browser requirements, runs the test suite, and uploads the HTML report as an artifact.
