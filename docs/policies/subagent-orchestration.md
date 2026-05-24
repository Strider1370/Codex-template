# Subagent Orchestration Policy

Use this policy when work involves subagents, parallel investigation, Superpowers subagent-driven development, or role-specific review.

## Project Agents

Project-scoped Codex agents live in:

```text
.codex/agents/
```

Roster:

```text
researcher              read-only       gpt-5.4-mini        medium
docs_researcher         read-only       gpt-5.4             medium
code_mapper             read-only       gpt-5.3-codex-spark medium
spec_reviewer           read-only       gpt-5.5             high
plan_reviewer           read-only       gpt-5.5             high
implementor             workspace-write gpt-5.3-codex       medium
code_reviewer           read-only       gpt-5.5             high
security_auditor        read-only       gpt-5.5             high
test_gap_finder         read-only       gpt-5.4             medium
playwright_tester       workspace-write gpt-5.3-codex       medium
```

## Delegation Rules

Delegate only bounded tasks with clear expected output.

Every delegation prompt should restate:

- the role
- read-only or write-capable status
- relevant spec, plan, and status files
- exact file or module ownership for write-capable agents
- expected output format

Do not rely on the TOML file alone to enforce behavior.

## Parallelization

Safe to parallelize:

- research
- documentation lookup
- code mapping
- code review
- security review
- test gap analysis
- UI/browser QA
- architecture or plan review

Use caution:

- implementation
- migrations
- shared files
- cross-cutting refactors
- generated files

Do not run multiple implementation subagents in parallel unless file or module ownership is clearly disjoint.

## Superpowers Mapping

This project uses option A for `superpowers:subagent-driven-development`:

```text
Do not create separate sp_* agents.
Use existing project agents with Superpowers prompt templates.
```

Map Superpowers roles like this:

```text
Superpowers implementer subagent
  -> implementor
  -> Use the Superpowers implementer-prompt.md structure.

Superpowers spec compliance reviewer subagent
  -> code_reviewer
  -> Use the Superpowers spec-reviewer-prompt.md structure.
  -> Check whether implementation matches task/spec/plan.

Superpowers code quality reviewer subagent
  -> code_reviewer
  -> Use the Superpowers code-quality-reviewer-prompt.md structure.
  -> Check whether implementation is clean, tested, maintainable, and safe to continue.

Superpowers final code reviewer
  -> code_reviewer
  -> Review the full implementation against the canonical spec and plan.
```

Important distinction:

```text
spec_reviewer
  Reviews the canonical spec document after brainstorming.

code_reviewer in spec-compliance mode
  Reviews whether code produced for a plan task satisfies the task/spec/plan.
```

During implementation, do not use `spec_reviewer` for task-level implementation review.

## Review Gates

For each Superpowers implementation task:

```text
implementor
-> code_reviewer as spec compliance reviewer
-> code_reviewer as code quality reviewer
-> fixes if needed
-> re-review
-> mark task complete
```

Do not proceed while blocking review issues remain.

Add optional reviewers when risk justifies them:

- `security_auditor`
- `test_gap_finder`
- `playwright_tester`

## Status Updates

The main Codex orchestrator owns status updates for tracked tasks unless a subagent is explicitly assigned to edit a status file.

Subagents should report findings. The parent agent integrates them into the status file.
