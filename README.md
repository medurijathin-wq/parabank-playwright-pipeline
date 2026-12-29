# ParaBank Playwright Pipeline

A personal portfolio project: end-to-end test automation for the public
[ParaBank](https://parabank.parasoft.com/parabank/index.htm) demo banking app, using
**Playwright + TypeScript**, **GitHub Actions** CI, and **Jira**-linked test cases.

> ParaBank is a public demo site built for testing. All test data in this repo is fake.
> This is a learning and portfolio project, not production work for any employer.

## Goals

- A clean Playwright + TypeScript framework (Page Object Model, custom fixtures, typed test data)
- Each test traceable to a Jira story
- CI on every push with a published HTML report
- AI-assisted failure analysis (planned)

## Planned coverage

| Jira | Story |
|------|-------|
| SCRUM-6 | Register a new customer |
| SCRUM-7 | Log in with valid credentials |
| SCRUM-8 | Invalid login shows an error |
| SCRUM-9 | Open a new savings or checking account |
| SCRUM-10 | Transfer funds between accounts |
| SCRUM-11 | View account overview and balances |
| SCRUM-12 | Pay a bill |
| SCRUM-13 | View account activity and transaction history |

## Status

Work in progress. Updated as each piece is built and verified.

| Jira | Tests written | Verified by a full run |
|------|---------------|------------------------|
| SCRUM-6 Register | 3 (happy path, required fields, duplicate username) | pending |
| SCRUM-7 Login | 2 (valid login, log out) | pending |
| SCRUM-8 Invalid login | 2 (wrong password, empty credentials) | pending |
| SCRUM-9 to SCRUM-13 | not started | - |

Expected messages and page behaviour in the tests were read from the live ParaBank site
before writing the assertions. The type-check passes and Playwright discovers all 7 tests;
the first full run is the next step.

## Getting started

```bash
npm install
npx playwright install chromium
npx playwright test
```

Open the HTML report with `npm run report`. Tests are tagged with their Jira key, for example
`npx playwright test --grep @SCRUM-7`.

## Project layout

```
src/data/        test data factory (unique fake customers)
src/pages/       page objects (locators and actions only, no assertions)
src/fixtures/    custom fixtures, including a pre-registered customer
tests/           specs, one describe block per Jira story
.github/workflows/playwright.yml   CI: type-check, test, upload HTML report
```
