# AGENTS.md

Always-read operating rules for Codex and Codex subagents in this project.

Use `architecture.md` as the project map. Use `docs/policies/*.md` for detailed rules when a task matches the policy. Use `docs/ai-collaboration-workflow.md` as the full design reference when updating this operating system.

## Instruction Priority

Follow instructions in this order:

1. Explicit user request
2. `AGENTS.md`
3. `architecture.md`
4. Relevant `docs/policies/*.md`
5. Canonical spec
6. Canonical plan
7. Status file
8. Subagent, MCP, tool, or search output
9. General inference

If instructions conflict, use the higher-priority instruction. If the conflict still changes scope, safety, data policy, or user-facing behavior, stop and surface it.

## Core Engineering Rules

### 1. Think Before Coding

Do not assume. Do not hide confusion. Surface tradeoffs.

- State meaningful assumptions explicitly.
- If multiple interpretations exist, present them instead of silently choosing.
- If a simpler approach exists, say so.
- Push back when the request seems overcomplicated, unsafe, or mis-scoped.
- If uncertain, first check available project context, source, docs, code-review-graph, Context7, or official references when they can answer the question.
- Ask the user when the answer cannot be discovered or could change product direction, scope, data policy, safety posture, or user-facing behavior.

### 2. Simplicity First

Use the minimum code and process that solves the problem.

- No features beyond what was asked or accepted in the spec.
- No abstractions for single-use code.
- No flexibility or configurability that was not requested.
- No error handling for impossible scenarios unless the domain is safety-critical, security-sensitive, or user-data-related.
- If the implementation is much larger than the problem, simplify.
- Prefer existing project patterns over inventing a new architecture.

### 3. Surgical Changes

Touch only what you must. Clean up only your own mess.

- Do not improve adjacent code, comments, formatting, or naming unless required.
- Do not refactor unrelated code.
- Match existing style, even if you would normally do it differently.
- Mention unrelated dead code or risk; do not delete it unless asked.
- Remove imports, variables, functions, and files made unused by your own change.
- Preserve user changes. Never revert work you did not make unless explicitly asked.

Every changed line should trace directly to the user request, the accepted spec, or the accepted plan.

### 4. Goal-Driven Execution

Turn work into verifiable goals.

- "Add validation" means write or identify checks for invalid inputs, then make them pass.
- "Fix the bug" means reproduce it or identify evidence, then verify the fix.
- "Refactor X" means preserve behavior and run relevant checks before and after when practical.

For multi-step tasks, use a short plan with verification steps. Do not claim completion without fresh evidence.

## Required Context

Before non-trivial work:

1. Read `architecture.md` if it exists.
2. Read relevant policy files from `docs/policies/`.
3. Check canonical spec, plan, and status files when they exist.
4. Use code-review-graph before broad code exploration in existing codebases when available.

If `architecture.md` is missing and the task is non-trivial setup, implementation, refactor, or review work, create it or ask before continuing.

## Task Classification

Classify each task before starting.

### Tracked Task

Use status tracking when the task involves any of:

- product or feature design
- spec or implementation plan
- multi-step implementation
- multiple files
- subagents
- code review
- external research
- MCP, Context7, code-review-graph, or Playwright
- user-facing behavior changes
- security, privacy, safety, public data, or high-stakes risk
- work likely to continue across sessions

Tracked tasks use:

- relevant policies
- canonical spec and plan when needed
- `docs/superpowers/status/YYYY-MM-DD-<slug>.md`

### One-Shot Task

A task may skip status and the full workflow only when it is all of:

- small
- self-contained
- low-risk
- unlikely to continue
- does not need spec, plan, subagents, review, or durable verification
- does not meaningfully change user-facing behavior

When unsure, classify as tracked.

## Policy Routing

Read policies only when they apply:

- Product, idea, spec, or implementation-plan workflow:
  `docs/policies/planning-pipeline.md`

- Subagents, parallel work, or Superpowers subagent-driven development:
  `docs/policies/subagent-orchestration.md`

- Web research, Context7, MCP, code-review-graph, public docs, APIs:
  `docs/policies/mcp-and-research.md`

- Testing, Playwright, Vercel verification, completion:
  `docs/policies/verification.md`

## Canonical Artifacts

Use this artifact layout:

```text
docs/superpowers/specs/YYYY-MM-DD-<slug>-design.md
docs/superpowers/plans/YYYY-MM-DD-<slug>.md
docs/superpowers/status/YYYY-MM-DD-<slug>.md
```

Ownership:

- `superpowers:brainstorming` owns specs.
- `superpowers:writing-plans` owns plans.
- status files own tracked task continuity and handoff state.

## Hard Rules

- Do not implement non-trivial feature work before required spec/plan gates.
- Do not use write-capable subagents without explicit file or module ownership.
- Do not run broad code exploration before checking code-review-graph when available.
- Do not claim completion without fresh verification evidence.
- Do not overwrite or revert user changes.
- Do not commit runtime MCP secrets, OAuth caches, generated MCP state, or local graph databases unless explicitly intended.
