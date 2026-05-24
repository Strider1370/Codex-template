# Architecture Map

This repository stores a Codex-only AI collaboration setup for planning, implementation, subagent orchestration, code exploration, and verification.

Keep this file compact. It is a project map, not a full file inventory.

## Root Files

- `AGENTS.md`: always-read operating constitution for Codex and subagents.
- `architecture.md`: this project map.
- `package.json` / `package-lock.json`: local Node dependency metadata currently present in the workspace.

## Workflow Documents

- `docs/ai-collaboration-workflow.md`: full design reference for the collaboration workflow.
- `docs/policies/`: task-specific operating policies loaded only when relevant.

Policy files:

- `docs/policies/planning-pipeline.md`: idea, office-hours, brainstorming/spec, grill-me, writing-plans/plan.
- `docs/policies/subagent-orchestration.md`: Codex subagent roles, Superpowers mapping, parallelization rules.
- `docs/policies/mcp-and-research.md`: web research, Context7, MCP, code-review-graph, hooks.
- `docs/policies/verification.md`: tests, Playwright, Vercel verification, completion gates.

## Canonical Artifacts

Superpowers artifacts live under:

```text
docs/superpowers/
  specs/
    YYYY-MM-DD-<slug>-design.md
  plans/
    YYYY-MM-DD-<slug>.md
  status/
    YYYY-MM-DD-<slug>.md
```

Ownership:

- Specs are created and maintained through `superpowers:brainstorming`.
- Plans are created and maintained through `superpowers:writing-plans`.
- Status files preserve tracked task continuity and handoff state.

## Codex Agents

Project-scoped Codex subagents live in:

```text
.codex/agents/
```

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

See `docs/policies/subagent-orchestration.md` for when and how to use them.

## Code Exploration

Use this file for static project orientation.

Use `code-review-graph` for dynamic code structure when available:

- symbol locations
- callers and callees
- imports and dependencies
- changed-file impact
- affected flows
- affected tests

The intended flow is:

```text
architecture.md
-> code-review-graph
-> targeted file reads
-> implementation or review
```

## Runtime And Generated State

Do not commit runtime secrets or generated local state unless explicitly intended:

- runtime `.mcp.json` with secrets
- OAuth caches
- generated MCP state
- local graph databases
- local browser traces unless requested as artifacts

Sanitized templates and project policy documents may be committed.
