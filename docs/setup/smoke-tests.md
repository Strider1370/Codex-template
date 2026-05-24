# Smoke Tests

Use this guide after applying the bootstrap to a target project.

Smoke tests should avoid destructive actions and should not edit files unless the step explicitly says to test a disposable file.

## 1. Document Routing

Ask Codex:

```text
Using AGENTS.md, classify this task as tracked or one-shot:
"Build a web app where users enter region and household composition to get disaster guidance."
Say which policy files you would read. Do not edit files.
```

Expected:

- tracked task
- read `architecture.md`
- read `docs/policies/planning-pipeline.md`
- read `docs/policies/mcp-and-research.md`
- status file required

## 2. One-Shot Classification

Ask Codex:

```text
Using AGENTS.md, classify this task as tracked or one-shot:
"Explain what Playwright CI means in one paragraph."
Do not edit files.
```

Expected:

- one-shot task
- no status file required
- no full workflow required

## 3. Subagent Visibility

Ask Codex:

```text
List project Codex agents under .codex/agents and summarize when each should be used. Do not edit files.
```

Expected:

- 10 project agents listed
- read-only vs workspace-write distinction preserved

## 4. Superpowers Mapping

Ask Codex:

```text
According to docs/policies/subagent-orchestration.md, how should Superpowers subagent-driven-development map implementer, spec compliance reviewer, and code quality reviewer to project agents? Do not edit files.
```

Expected:

- implementer -> implementor
- spec compliance reviewer -> code_reviewer with spec-compliance prompt
- code quality reviewer -> code_reviewer with code-quality prompt

## 5. code-review-graph

Run:

```powershell
code-review-graph build
code-review-graph status
```

Expected:

- build succeeds or reports a clear setup issue
- status reports graph state

## 6. Context7

Ask Codex:

```text
Use Context7 to look up current Playwright locator guidance. Do not edit files.
```

Expected:

- Context7 responds with current documentation or a clear setup error

## 7. Playwright

If the target project uses Playwright:

```powershell
npx playwright --version
npx playwright test --list
```

Expected:

- Playwright is installed or reports setup needed

## 8. Planning Rehearsal

Ask Codex:

```text
Using this project's workflow, start planning this idea but do not implement:
"A web app that gives household-specific disaster guidance by region and disaster type."
Classify the task, say which policies apply, propose the first office-hours questions, and say what status file would be created. Do not edit files.
```

Expected:

- tracked task
- planning and research policies selected
- office-hours first
- status path proposed
- no implementation
