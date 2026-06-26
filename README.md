# TechReserve Playwright Tests

Playwright end-to-end tests for the TechReserve app.

## Project Structure

```text
.
|-- tests/
|   |-- happy/
|   |   |-- admin/              # Positive admin workflows
|   |   `-- borrower/           # Positive borrower workflows and helpers
|   |-- sad/
|   |   |-- admin/              # Negative admin workflows
|   |   `-- borrower/           # Negative borrower workflows
|   |-- fixtures/
|   |   `-- supporting-documents/ # Files uploaded during tests
|   `-- shared/                 # Helpers used across roles/test types
|-- scripts/
|   |-- debug/                  # Manual debugging utilities
|   `-- inspection/             # One-off page inspection scripts
|-- playwright.config.js        # Playwright browser/test configuration
|-- tsconfig.json               # TypeScript checking configuration
|-- package.json                # npm scripts and dependencies
`-- .gitignore
```

## Common Commands

```bash
npm test
npm run test:ui
npm run test:report
npm run typecheck
```
