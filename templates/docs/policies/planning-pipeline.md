# Planning Pipeline Policy

Use this policy for product ideas, feature design, specs, implementation plans, and planning-stage reviews.

## Default Pipeline

For product or feature work, use this pipeline unless the user asks otherwise:

```text
idea
-> office-hours
-> brainstorming/spec
-> grill-me/spec review
-> spec update
-> writing-plans/plan
-> plan review
-> status update
```

Skip steps only when they clearly do not apply. For non-trivial work, state why a major step was skipped.

## Tracked Tasks And Status

Tracked tasks use status files. One-shot tasks may skip status.

Create or update status for any tracked task that involves:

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

Status path:

```text
docs/superpowers/status/YYYY-MM-DD-<slug>.md
```

Use the same slug as the spec and plan.

Status files do not replace specs or plans. They preserve current state and handoff context.

## Stage Ownership

### Office Hours

Use `office-hours` for idea and product direction.

Purpose:

- validate whether the idea is worth building
- identify the target user and urgent use case
- find the narrowest useful starting point
- explore public data, APIs, comparable products, overseas examples, and risks
- use web search or read-only research subagents when external evidence matters

Output:

- upstream product/design notes
- not the canonical project spec

If `office-hours` writes a design document outside the repository, link it from the status file.

### Brainstorming / Spec

Use `superpowers:brainstorming` to create the canonical spec.

The spec should define:

- goal
- users
- scope
- non-goals
- requirements
- constraints
- UX flow
- data flow
- risks
- acceptance criteria

Canonical path:

```text
docs/superpowers/specs/YYYY-MM-DD-<slug>-design.md
```

### Spec Review

Use `spec_reviewer` after brainstorming creates or updates the canonical spec.

The reviewer checks document quality and implementation readiness:

- clarity
- completeness
- internal consistency
- scope control
- risks
- acceptance criteria
- whether the spec can guide implementation without chat history

`spec_reviewer` is not the implementation-stage spec compliance reviewer.

### Grill Me

Use `grill-me` to pressure-test the spec.

Purpose:

- ask hard questions one at a time
- find missing requirements
- expose risky assumptions
- clarify decision branches
- surface edge cases and safety gaps

Output:

- questions
- objections
- risks
- candidate decisions

Accepted findings must be folded back into the canonical spec.

### Writing Plans / Plan

Use `superpowers:writing-plans` to create the canonical implementation plan.

The plan should define:

- files to create or modify
- task order
- file or module ownership
- test commands
- verification expectations
- review gates

Canonical path:

```text
docs/superpowers/plans/YYYY-MM-DD-<slug>.md
```

### Plan Review

Use `plan_reviewer` after writing-plans creates or updates the canonical implementation plan.

The reviewer checks:

- plan coverage against the accepted spec
- task granularity
- sequencing
- file ownership
- parallelization risks
- test and verification gaps
- whether subagents can execute tasks with bounded context

## Canonical Artifact Rules

Use one slug per task or feature across spec, plan, and status.

Example:

```text
docs/superpowers/specs/2026-05-24-disaster-guide-design.md
docs/superpowers/plans/2026-05-24-disaster-guide.md
docs/superpowers/status/2026-05-24-disaster-guide.md
```

Only these are canonical:

- Superpowers spec
- Superpowers plan
- status file

Everything else is supporting input until accepted into the canonical documents.

## Status Template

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

## Status Update Triggers

Update status when:

- office-hours completes
- spec is created or revised
- grill-me review completes
- plan is created or revised
- implementation begins
- each implementation task completes
- review results arrive
- Playwright or Vercel verification runs
- blockers or scope changes occur
- the session is about to end
- compaction or handoff is likely
