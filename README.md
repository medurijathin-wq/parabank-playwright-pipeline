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

## Getting started

```bash
npm install
npx playwright install chromium
npx playwright test
```

(Setup steps will be confirmed once the project is scaffolded.)
