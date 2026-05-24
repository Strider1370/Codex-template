# Codex AI Collaboration Bootstrap

Reusable Codex-only AI collaboration bootstrap for new and existing projects.

Status: draft bootstrap. Local install and smoke tests are still expected before treating this as stable.

## What This Provides

This repo provides templates and instructions for:

- Codex operating rules via `AGENTS.md`
- project mapping via `architecture.md`
- planning, subagent, MCP/research, and verification policies
- project-scoped Codex subagents
- code-review-graph, Context7, Playwright, and GitHub MCP setup guidance
- Codex hook setup guidance
- smoke tests for verifying the setup

It does not vendor installed third-party skills, MCP runtime state, secrets, Playwright browser binaries, or local graph databases.

## Repository Layout

```text
AGENTS.md
architecture.md
docs/
  ai-collaboration-workflow.md
  policies/
  setup/
.codex/
  agents/
templates/
  AGENTS.md
  architecture.md
  docs/policies/
  .codex/agents/
  mcp/
  hooks/
```

## Workflow Summary

Default tracked-task workflow:

```text
idea
-> office-hours
-> brainstorming/spec
-> grill-me/spec review
-> spec update
-> writing-plans/plan
-> status update
-> code-review-graph build/update
-> subagent-driven-development
-> requesting-code-review
-> Playwright E2E
-> vercel:verification
-> verification-before-completion
-> finishing-a-development-branch
```

Small one-shot tasks can skip status and the full workflow when they are low-risk, self-contained, and do not need spec, plan, subagents, review, or durable verification.

## Apply To A Project

In a target project, ask Codex:

```text
Apply the Codex AI collaboration bootstrap from this repo to the current project.
Read docs/setup/apply-to-project.md first.
Copy templates into the target project without overwriting existing files.
If a target file exists and differs, create a .bootstrap-new file and report the merge needed.
After applying, run docs/setup/smoke-tests.md and report pass/fail.
```

Manual application copies:

```text
templates/AGENTS.md -> AGENTS.md
templates/architecture.md -> architecture.md
templates/docs/policies/ -> docs/policies/
templates/.codex/agents/ -> .codex/agents/
```

Optional templates:

```text
templates/mcp/recommended.mcp.json
templates/hooks/hooks.example.json
```

## Setup Guides

Read these in order:

1. `docs/setup/install-prerequisites.md`
2. `docs/setup/apply-to-project.md`
3. `docs/setup/mcp-setup.md`
4. `docs/setup/hooks-setup.md`
5. `docs/setup/smoke-tests.md`

## Do Not Commit

Do not commit:

- installed skill source trees unless intentionally vendored
- runtime `.mcp.json` with secrets
- OAuth caches
- generated MCP state
- local code-review-graph databases
- Playwright browser binaries, traces, reports, or videos unless intentional artifacts
- `node_modules/`

## Current Project Agents

Project agent templates live in `templates/.codex/agents/`.

Current roster:

- `researcher`
- `docs_researcher`
- `code_mapper`
- `spec_reviewer`
- `plan_reviewer`
- `implementor`
- `code_reviewer`
- `security_auditor`
- `test_gap_finder`
- `playwright_tester`

See `docs/policies/subagent-orchestration.md` for the Superpowers mapping.
