# Playwright Framework (SauceDemo)

## Setup
1. Install Node.js (LTS) from https://nodejs.org
2. In this folder run:
   npm install
   npx playwright install
3. Check that .env exists (it is already filled in for SauceDemo).

## Run tests
npx playwright test                       # all tests, all browsers
npx playwright test --headed              # show the browser
npx playwright test --project=chromium    # one browser
npx playwright test --grep "invalid"      # tests whose name matches
npx playwright show-report                # open the HTML report
