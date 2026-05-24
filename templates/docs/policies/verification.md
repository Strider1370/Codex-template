# Verification Policy

Use this policy for tests, Playwright, browser checks, Vercel verification, code review gates, and completion claims.

## Core Rule

Do not claim work is complete, fixed, passing, or ready without fresh verification evidence.

Use `superpowers:verification-before-completion` before completion claims.

## Verification By Risk

General code changes:

```text
tests
typecheck
lint
build
```

React or Next UI changes:

```text
tests
typecheck
lint
build
vercel:react-best-practices when useful
browser or Vercel verification
```

Critical browser flows:

```text
Playwright E2E
```

Web app end-to-end flow:

```text
vercel:verification
```

## Playwright

Use Playwright for repeatable E2E tests of critical user flows.

Use Playwright when:

- a user flow must not break
- CI should run the flow repeatedly
- the test should live in the repository
- multi-step browser behavior matters

Use Codex Browser or Vercel browser tools for exploratory or one-off visual checks.

## Vercel Verification

Use `vercel:verification` when a web app flow crosses browser, API, data, and UI boundaries.

Verify:

- page renders
- user trigger works
- client request matches server route
- API/data layer responds correctly
- response shape matches UI expectations
- console and network errors are checked when relevant

## React Best Practices

Use `vercel:react-best-practices` only when React/Next TSX or JSX components were meaningfully changed.

Do not use it for backend-only, docs-only, or config-only work.

## Review Findings

Do not proceed while blocking review findings remain.

Fix or explicitly defer:

- critical correctness issues
- security issues
- missing required behavior
- important regression risks
- missing tests required by the plan

## If Checks Cannot Run

State:

- which check could not run
- why it could not run
- what risk remains
- what should be run next

## Completion

Do not call work complete until:

- relevant checks ran or inability is documented
- blocking review findings are resolved or explicitly deferred
- status is updated for tracked tasks
- `architecture.md` is updated if structure, ownership, entry points, or recurring conventions changed

Use `superpowers:finishing-a-development-branch` after implementation is complete and verification passes.
