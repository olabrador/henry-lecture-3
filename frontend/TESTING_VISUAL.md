# Visual Regression Testing (Playwright)

Local-only setup using Playwright (Chromium).

## Install and run

```bash
cd frontend
npm i
npm run test:ui:install
npm run test:ui
```

- Update snapshots after intentional UI changes:

```bash
npm run test:ui:update
```

- Open the Playwright UI runner:

```bash
npm run test:ui:open
```

## Notes
- Tests auto-start the dev server on port 3000 if not running.
- We mock API routes to make screenshots deterministic.
- Animations and transitions are disabled during snapshots.
- Browser: Chromium only (configurable later).

## Structure
- `playwright.config.js` — Chromium config, dev server.
- `tests/visual/utils/stabilize.js` — disables animations.
- `tests/visual/*.spec.js` — visual tests.

## Adding new visual tests
1. Add any needed route mocks with `page.route('**/api/...', route => route.fulfill({ json }))`.
2. Navigate to the page and call `await expect(page).toHaveScreenshot('name.png', { fullPage: true })`.
