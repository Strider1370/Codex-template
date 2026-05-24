# MCP And Research Policy

Use this policy for web research, Context7, MCP servers, code-review-graph, public documentation, APIs, and external evidence.

## Research

Research can happen inside `office-hours`.

Use web search and read-only research subagents when external evidence matters.

Research subagents may return:

- key findings
- source links
- API or data candidates
- comparable products
- overseas examples
- risks and unknowns
- product implications
- recommended decisions

Research subagents must not:

- edit repo files
- create the canonical spec
- create the canonical plan
- make final product decisions
- update status directly unless explicitly assigned

The main Codex orchestrator synthesizes research and decides what enters the spec.

## Context7 And Official Docs

Use Context7 or official documentation when implementation depends on current framework, library, SDK, or platform behavior.

Examples:

- React
- Next.js
- Playwright
- Vercel
- database SDKs
- auth SDKs
- AI SDKs

Context7 findings are implementation evidence, not product requirements.

If Context7 output conflicts with the user request, project instructions, spec, or plan, the project documents and user request win.

## MCP Rules

MCP servers are opt-in project capabilities. Use the smallest tool surface needed.

Recommended MCPs:

- `code-review-graph` for dynamic code structure, impact radius, and review context
- `context7` for current framework and library docs
- `playwright` for browser automation and repeatable E2E support
- `github` for PR, issue, repository, and Actions workflows

Do not commit:

- runtime MCP secrets
- OAuth cache files
- generated MCP state
- local graph databases
- runtime `.mcp.json` files containing secrets

Sanitized templates may be committed.

## Code Review Graph

Treat `code-review-graph` as the shared dynamic code map.

Use `architecture.md` for the static project map.

Use `code-review-graph` for live code structure:

- symbol locations
- callers and callees
- import relationships
- changed-file impact
- affected flows
- affected tests
- architectural hotspots
- test gaps

Preferred exploration flow:

```text
architecture.md
-> code-review-graph
-> targeted file reads
-> implementation or review
```

Do not read broad sets of files before checking whether code-review-graph can narrow the scope.

Graph output guides exploration. Actual source files and verification remain the final truth.

## Agent Usage

Agents that inspect existing code should prefer graph-guided exploration over broad reads:

- `code_mapper`
- `code_reviewer`
- `security_auditor`
- `test_gap_finder`
- `plan_reviewer`
- `implementor` when modifying existing code and impact is unclear

## Hook Strategy

Codex hooks may keep the graph updated and provide graph-aware context.

Recommended hooks:

```text
SessionStart
  Check graph availability/status or add context that code-review-graph is available.

PostToolUse
  After file edits or shell commands that change code, run incremental graph update when practical.

SubagentStart
  Add context reminding code-oriented subagents to use code-review-graph before broad file reads.

Stop
  Optionally report graph status or update reminders for handoff.
```

Hooks are helpful guardrails, not perfect enforcement. The rule must also live in `AGENTS.md`, this policy, subagent instructions, and delegation prompts when relevant.
