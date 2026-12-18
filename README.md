[Uploading readme.md…]()
# Playwright E-Commerce Automation (TypeScript)

Automated end-to-end UI test suite built with **Playwright** and **TypeScript**, covering core e-commerce user journeys and browser interaction patterns.

## Tech Stack
- **Framework:** Playwright Test (`@playwright/test`)
- **Language:** TypeScript
- **CI/CD:** GitHub Actions (`.github/workflows/playwright.yml`)

## Project Structure
```text
.
├── .github/workflows/playwright.yml   # CI pipeline configuration
├── tests/
│   ├── ClientApp.spec.ts              # E-commerce registration, login, cart & checkout flow
│   ├── UIbasicstest.spec.ts           # Login validation, UI controls & child window handling
│   └── products.spec.ts               # Product listing tests
├── ClientAppModern.spec.ts            # Modern Playwright locator-based e-commerce flow
├── playwright.config.ts               # Playwright configuration
└── package.json
```

## What's Covered
- Dynamic user registration, login, product search, add-to-cart, and checkout flows
- Modern user-facing locators (`getByRole`, `getByText`, `.filter()`) and web-first `expect()` assertions
- UI controls (dropdowns, radio buttons, checkboxes) and multi-tab/child window handling
- Automated HTML test report generation

## Getting Started

### Prerequisites
- Node.js (v18 or later)

### Installation
```bash
npm install
npx playwright install
```

### Running Tests
Run all tests:
```bash
npx playwright test
```

Run a specific spec file:
```bash
npx playwright test tests/ClientApp.spec.ts
```

Run in headed mode:
```bash
npx playwright test --headed
```

View the HTML test report:
```bash
npx playwright show-report
```
