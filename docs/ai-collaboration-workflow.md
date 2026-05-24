# Codex AI Collaboration Workflow

This project uses Codex as the main orchestrator, with Superpowers, selected external skills, MCP tools, subagents, and verification tools arranged into one repeatable workflow.

## Operating Documents

This workflow document is the design reference. The actual agent-facing operating system should be split into always-read rules, a project map, and task-specific policies.

Recommended structure:

```text
AGENTS.md
architecture.md
docs/
  ai-collaboration-workflow.md
  policies/
    planning-pipeline.md
    subagent-orchestration.md
    mcp-and-research.md
    verification.md
```

Document responsibilities:

```text
AGENTS.md
  Always-read constitution.
  Defines priority, non-negotiable rules, and policy routing.

architecture.md
  Static project map.
  Defines root structure, important directories, workflow documents, and where canonical artifacts live.

docs/policies/*.md
  Situation-specific operating instructions.
  Read only when the task matches the policy.

docs/ai-collaboration-workflow.md
  Full design reference for the workflow.
  Use this as the source when creating or updating AGENTS.md, architecture.md, and policy files.
```

AGENTS.md should tell agents when to read each policy:

```text
Product/spec/plan workflow
  -> docs/policies/planning-pipeline.md

Subagents or parallel work
  -> docs/policies/subagent-orchestration.md

Web research, Context7, MCP, code-review-graph
  -> docs/policies/mcp-and-research.md

Tracked task status, compaction, handoff
  -> docs/policies/planning-pipeline.md for status rules
  -> docs/policies/verification.md when verification state is involved

Testing, Playwright, Vercel verification, completion
  -> docs/policies/verification.md
```

## Core Pipeline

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

## Stage Responsibilities

### 1. Idea

The user presents a project, product, feature, or rough idea.

The main Codex orchestrator should clarify intent and route the work into the planning pipeline instead of jumping directly into implementation.

### 2. Office Hours

Use `office-hours` for product and idea exploration.

Purpose:

- Validate whether the idea is worth building.
- Identify the target user and urgent use case.
- Find the narrowest useful starting point.
- Explore public data, APIs, comparable products, overseas examples, and risks.
- Use web search or read-only research subagents when useful.

Output:

- Upstream product/design note.
- Not the canonical project spec.

If `office-hours` writes a design document outside the repository, link it from the status file.

### 3. Brainstorming / Spec

Use `superpowers:brainstorming` to create the canonical project spec.

Purpose:

- Convert the idea and office-hours findings into a concrete buildable spec.
- Define goal, users, scope, non-goals, requirements, constraints, UX, data flow, risks, and acceptance criteria.

Canonical output:

```text
docs/superpowers/specs/YYYY-MM-DD-<slug>-design.md
```

### 4. Grill Me / Spec Review

Use `grill-me` to pressure-test the spec.

Purpose:

- Ask hard questions one at a time.
- Find missing requirements, risky assumptions, unclear decisions, edge cases, and safety gaps.
- Challenge the decision tree before implementation planning.

Output:

- Questions, risks, objections, and candidate decisions.
- Not a replacement spec.

Accepted decisions must be folded back into the canonical spec.

### 5. Spec Update

After grill-me, update the canonical spec with accepted decisions.

Record important decisions and unresolved risks in the status file.

### 6. Writing Plans / Plan

Use `superpowers:writing-plans` to create the canonical implementation plan.

Purpose:

- Turn the final spec into concrete implementation tasks.
- Define files to create or modify.
- Define task order, test commands, verification expectations, and review gates.

Canonical output:

```text
docs/superpowers/plans/YYYY-MM-DD-<slug>.md
```

### 7. Status

Use a status file for tracked task continuity.

The status file is the source of truth for current progress and handoff state, not a replacement for the spec or plan.

Canonical output:

```text
docs/superpowers/status/YYYY-MM-DD-<slug>.md
```

Status should link to:

- The office-hours note, if any.
- The canonical spec.
- The canonical plan.

Update status after:

- office-hours completion
- spec creation or revision
- grill-me review
- plan creation
- each implementation task
- each code review
- each Playwright or Vercel verification run
- blockers or scope changes
- session handoff or ending

One-shot tasks may skip status when they are small, self-contained, low-risk, unlikely to continue, and do not need spec, plan, subagents, review, or durable verification.

Recommended status shape:

```markdown
# <Task> Status

**Office Hours:** <path or summary>
**Spec:** ../specs/YYYY-MM-DD-<slug>-design.md
**Plan:** ../plans/YYYY-MM-DD-<slug>.md

**Phase:** planning | implementation | review | verification | finishing

## Done
- ...

## Current
- ...

## Next
- ...

## Blocked
- None

## Decisions
- ...

## Risks
- ...

## Last Verification
- ...

## Handoff
Next session should read:
- this status file
- the linked spec
- the linked plan
```

### 8. Code Review Graph

Use `code-review-graph` before broad code exploration, refactor planning, impact analysis, or code review.

Purpose:

- Reduce token use.
- Avoid rereading the entire codebase.
- Identify impact radius, related files, affected flows, and likely tests.
- Give reviewer agents minimal useful context.

Usage rule:

- Use graph results to choose what to inspect.
- Verify final conclusions against real files and test results.
- Do not commit generated graph DB/state unless explicitly intended.

Intended operating model:

```text
architecture.md
  Static human-readable project map.

code-review-graph
  Dynamic machine-queryable code map.
  Tracks symbols, imports, calls, changed-file impact, affected flows, and affected tests.

Codex hooks
  Keep the graph updated and inject graph-aware context at useful lifecycle points.

MCP
  Lets agents query the graph.

AGENTS.md and policy files
  Tell agents when they must use graph-guided exploration.
```

Recommended hook strategy:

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

Code-review-graph is not a replacement for source review. It guides exploration and reduces broad file reads.

### 9. Subagent-Driven Development

Use `superpowers:subagent-driven-development` to execute the implementation plan.

Default rule:

- Implementation tasks are usually sequential.
- Review, research, architecture checks, security checks, test-gap analysis, and UI QA can be parallelized.

Write-capable implementation agents may be used only when they receive:

- a specific plan task
- explicit file or module ownership
- relevant spec/plan/status context
- verification expectations

Read-only agents are preferred for:

- research
- code exploration
- code review
- architecture review
- security review
- test gap analysis
- UI/browser QA

### 10. Requesting Code Review

Use `superpowers:requesting-code-review`:

- after each subagent-driven implementation task
- after completing a major feature
- before merge or PR

Review order during subagent-driven development:

```text
implementation
-> spec compliance review
-> code quality review
-> fixes if needed
-> re-review
-> mark task complete
```

Critical and important findings must be resolved or explicitly deferred before moving on.

### 11. Playwright E2E

Use Playwright for repeatable browser tests of critical user flows.

Purpose:

- Preserve important workflows as executable tests.
- Run the same user flow repeatedly during development and CI.
- Catch regressions when future changes break expected behavior.

Use Playwright when:

- a user flow must not break
- CI should run the flow repeatedly
- the test should live in the repository
- multi-step browser behavior matters

Codex Browser or Vercel browser tools can still be used for exploratory checks and one-off visual inspection.

### 12. Vercel Verification

Use `vercel:verification` for web app end-to-end verification.

Purpose:

- Verify the full story from browser to API to data to response rendering.
- Identify the first broken boundary in the flow.
- Report evidence for each checked layer.

Use when:

- the project is a web app
- a user-facing flow changed
- API/data/UI boundaries are involved
- the user asks whether the whole feature works

### 13. Verification Before Completion

Use `superpowers:verification-before-completion` before claiming work is complete, fixed, passing, or ready.

Core rule:

```text
No completion claims without fresh verification evidence.
```

Relevant evidence can include:

- tests
- typecheck
- lint
- build
- Playwright E2E
- Vercel verification
- browser evidence
- review results

### 14. Finishing a Development Branch

Use `superpowers:finishing-a-development-branch` after implementation is complete and verification passes.

Purpose:

- Decide how to integrate or preserve the work.
- Present structured options:
  - merge locally
  - push and create PR
  - keep branch/worktree
  - discard with confirmation

Do not merge, delete, or discard work without the required checks and user confirmation.

## Tool Routing

```text
Product and idea validation:
  office-hours

Canonical spec:
  superpowers:brainstorming

Spec pressure test:
  grill-me

Canonical implementation plan:
  superpowers:writing-plans

Tracked task continuity:
  docs/superpowers/status

Implementation execution:
  superpowers:subagent-driven-development

Code review:
  superpowers:requesting-code-review
  code-review-graph

Current library/framework docs:
  Context7

Repeatable browser tests:
  Playwright

Web app flow verification:
  vercel:verification

Final completion gate:
  superpowers:verification-before-completion

Branch/worktree finish:
  superpowers:finishing-a-development-branch
```

## Project Subagent Roster

Project-specific Codex subagents live in:

```text
.codex/agents/
```

The initial roster uses 10 agents.

```text
researcher
  Model: gpt-5.4-mini
  Sandbox: read-only
  Reasoning: medium
  Use for office-hours research, public data, APIs, overseas examples, and risks.

docs_researcher
  Model: gpt-5.4
  Sandbox: read-only
  Reasoning: medium
  Use for Context7 and official framework/library documentation checks.

code_mapper
  Model: gpt-5.3-codex-spark
  Sandbox: read-only
  Reasoning: medium
  Use for code-review-graph assisted code exploration and impact mapping.

spec_reviewer
  Model: gpt-5.5
  Sandbox: read-only
  Reasoning: high
  Use after brainstorming creates or updates the canonical spec document.

plan_reviewer
  Model: gpt-5.5
  Sandbox: read-only
  Reasoning: high
  Use after writing-plans creates or updates the canonical implementation plan.

implementor
  Model: gpt-5.3-codex
  Sandbox: workspace-write
  Reasoning: medium
  Use for clearly scoped implementation tasks with explicit file or module ownership.

code_reviewer
  Model: gpt-5.5
  Sandbox: read-only
  Reasoning: high
  Use after implementation tasks, major feature completion, or before merge/PR.

security_auditor
  Model: gpt-5.5
  Sandbox: read-only
  Reasoning: high
  Use for auth, authorization, secrets, privacy, external data, and high-stakes safety risks.

test_gap_finder
  Model: gpt-5.4
  Sandbox: read-only
  Reasoning: medium
  Use to identify missing regression tests and practical verification gaps.

playwright_tester
  Model: gpt-5.3-codex
  Sandbox: workspace-write
  Reasoning: medium
  Use to write or update Playwright E2E tests for critical user flows.
```

## Superpowers Subagent Mapping

This project uses option A for Superpowers subagent-driven development:

```text
Do not create separate sp_* agents.
Use the existing project agents with Superpowers prompt templates.
```

`superpowers:subagent-driven-development` provides the execution protocol and prompt templates. Project agents provide model, sandbox, and base behavior.

Map Superpowers roles like this:

```text
Superpowers implementer subagent
  -> implementor
  -> Use the Superpowers implementer-prompt.md structure.

Superpowers spec compliance reviewer subagent
  -> code_reviewer
  -> Use the Superpowers spec-reviewer-prompt.md structure.
  -> This checks whether the actual implementation matches the task/spec/plan.

Superpowers code quality reviewer subagent
  -> code_reviewer
  -> Use the Superpowers code-quality-reviewer-prompt.md structure.
  -> This checks whether the implementation is clean, tested, maintainable, and safe to continue.

Superpowers final code reviewer
  -> code_reviewer
  -> Review the whole implementation against the canonical spec and plan.
```

Important distinction:

```text
spec_reviewer
  Reviews the canonical spec document after brainstorming.
  It is not the implementation-stage spec compliance reviewer.

code_reviewer in spec-compliance mode
  Reviews whether code produced for a plan task satisfies the task/spec/plan.
```

During implementation:

- Do not use `spec_reviewer` for task-level implementation review.
- Use `code_reviewer` twice with different prompts when following Superpowers:
  - once for spec compliance
  - once for code quality
- Only add `security_auditor`, `test_gap_finder`, or `playwright_tester` when the task risk or plan calls for them.

### Delegation Safety

Custom agent TOML files define the intended role, but delegation prompts should still restate:

- the agent role
- whether it is read-only or write-capable
- the relevant spec, plan, and status files
- exact file or module ownership for write-capable agents
- expected output format

This keeps behavior stable even when the Codex app does not fully apply a named agent's TOML configuration.

## Context7 Rules

Use Context7 when implementation depends on current library or framework behavior.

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

## Research Rules

Research can happen inside office-hours.

Use web search and read-only research subagents when the idea needs external evidence.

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

- write or edit repo files
- create the canonical spec
- create the canonical plan
- make final product decisions
- modify status directly

The main Codex orchestrator synthesizes research and decides what enters the spec.

Recommended research brief format:

```markdown
## Research Brief: <topic>

### Key Findings
- ...

### Useful Sources
- [source](url) - why it matters

### Product Implications
- ...

### Risks / Unknowns
- ...

### Recommended Decisions
- ...
```

## Conflict Prevention Rules

### Canonical Ownership

```text
brainstorming owns the canonical spec.
writing-plans owns the canonical plan.
status owns session continuity.
```

Everything else is supporting input until accepted into the canonical documents.

### Artifact Priority

Resolve conflicts in this order:

1. Explicit user request
2. Project `AGENTS.md`
3. Canonical spec
4. Canonical plan
5. Latest status decisions
6. Subagent findings
7. External skill or tool output
8. General inference

### Office Hours

Office-hours output is upstream product thinking.

It can influence the spec, but it does not override the canonical spec unless the spec is updated.

### Grill Me

Grill-me output is pressure-test feedback.

It does not replace the spec or plan.

Accepted feedback must be applied to the canonical spec or plan.

### Subagents

Read-only subagents should not edit files.

Write-capable subagents must stay inside assigned ownership boundaries.

Multiple implementation subagents should not run in parallel unless file or module ownership is clearly disjoint.

### Code Review Graph

Code-review-graph guides exploration and review.

It does not replace reading the relevant source files or running verification.

All agents that inspect existing code should prefer graph-guided exploration over broad reads:

```text
code_mapper
  Always use code-review-graph first when available.

code_reviewer
  Use code-review-graph for impact radius and affected tests before reading broad source files.

security_auditor
  Use code-review-graph to find auth, data, API, and cross-boundary flows before focused review.

test_gap_finder
  Use code-review-graph to identify changed files, affected tests, and untested hotspots.

plan_reviewer
  Use code-review-graph when reviewing plans for existing codebases.

implementor
  Use code-review-graph before modifying existing code when ownership or impact is unclear.
```

Hooks can keep the graph fresh and provide reminders, but they do not fully force every agent action. The rule must also live in AGENTS.md, policy files, subagent instructions, and delegation prompts when relevant.

### Playwright, Browser, and Vercel Verification

Use tools by purpose:

```text
Codex Browser:
  exploratory or one-off browser inspection

Playwright:
  repeatable E2E tests for critical flows

vercel:verification:
  full web app story verification

verification-before-completion:
  final evidence gate before completion claims
```

Do not run every verification tool for every task.

Use the smallest set that proves the claim.

### React Best Practices

Use `vercel:react-best-practices` only when React/Next TSX or JSX components were meaningfully changed.

It is not needed for backend-only, docs-only, or config-only changes.

## Verification Selection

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
browser or vercel verification
```

Critical user flows:

```text
Playwright E2E
vercel:verification when API/data/UI boundaries are involved
```

Before completion:

```text
superpowers:verification-before-completion
```

## Project Artifact Layout

```text
AGENTS.md
architecture.md
docs/
  ai-collaboration-workflow.md
  policies/
    planning-pipeline.md
    subagent-orchestration.md
    mcp-and-research.md
    verification.md
  superpowers/
    specs/
      YYYY-MM-DD-<slug>-design.md
    plans/
      YYYY-MM-DD-<slug>.md
    status/
      YYYY-MM-DD-<slug>.md
```

## Short Version

```text
office-hours validates the product direction.
brainstorming creates the canonical spec.
grill-me pressure-tests the spec.
writing-plans creates the canonical implementation plan.
status preserves tracked task continuity.
AGENTS.md defines the always-read constitution.
architecture.md defines the static project map.
code-review-graph provides the dynamic code map and reduces broad code reading.
Codex hooks keep code-review-graph fresh and inject graph-aware context.
Context7 provides current docs.
subagents distribute research, review, QA, and bounded implementation.
Playwright preserves critical flows as repeatable E2E tests.
vercel:verification checks the full web app story.
verification-before-completion prevents unsupported completion claims.
finishing-a-development-branch handles merge, PR, preservation, or discard.
```
