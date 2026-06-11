# Google Link Test Suite

This folder contains a Playwright test suite for validating hyperlinks on the Google Search results page for `india news today`.

## Structure

- `package.json` — project scripts and dependencies
- `playwright.config.ts` — Playwright configuration
- `tsconfig.json` — TypeScript settings
- `tests/link-suite.spec.ts` — test cases

## Setup

```bash
cd link-test-suite
npm install
npm run install:playwright
```

## Run tests

```bash
npm test
```

## Test cases

1. Find all hyperlinks on the page.
2. Verify visible hyperlinks are clickable and have valid `href` values.
