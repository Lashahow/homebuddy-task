# HomeBuddy Kitchen Remodeling Wizard – E2E Tests

Playwright automation for the HomeBuddy kitchen remodeling wizard at `https://hb-test.stage.sirenltd.dev/`.

## Project Structure

```
homebuddy-task/
├── tests/
│   ├── e2e/
│   │   ├── happy-flow.spec.js    # End-to-end wizard completion
│   │   └── guardrails.spec.js    # Validation and edge-case checks
│   └── pages/
│       └── WizardPage.js         # Page Object Model for the wizard
├── playwright.config.js
├── package.json
└── README.md
```

## Tests

| Test | File | Description |
|------|------|-------------|
| **end-to-end wizard completion** | `happy-flow.spec.js` | Runs the full wizard flow: ZIP → kitchen elements → cabinet action → property type → mobile home → authorization → kitchen size → budget → name/email → phone → phone confirmation → Thank You page |
| **kitchen size: entering 0 shows inline error and Next stays disabled** | `guardrails.spec.js` | Enters `0` in the kitchen size field and checks that the inline error "Number can't start with 0" appears and the Next button stays disabled |
| **budget: Not sure option enables Next button** | `guardrails.spec.js` | Clicks the "Not sure" option on the budget step and verifies whether the Next button becomes enabled or stays disabled |

## Test Data

- **ZIP:** 10001  
- **Property type:** Single family home  
- **Mobile/modular:** No  
- **Authorized to make changes:** Yes  
- **Kitchen size:** 120 sq ft  
- **Budget:** $10K to $30K  
- **Name:** Test Tester  
- **Email:** test@tester.com  
- **Phone:** 2222222222  

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test
```

Other commands:

```bash
npm run test:headed   # Run with visible browser
npm run test:ui       # Run with Playwright UI
```
