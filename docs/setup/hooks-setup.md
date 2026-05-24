# Hooks Setup

Use this guide when configuring Codex hooks in a target project.

Hooks are optional. They help keep `code-review-graph` fresh and remind subagents to use graph-guided exploration.

## Template

This bootstrap repo provides:

```text
templates/hooks/hooks.example.json
```

Adapt it to the target Codex hook format and project environment.

Do not assume the example can be copied without modification. Verify against the current Codex hooks documentation.

## Intended Hooks

Recommended lifecycle:

```text
SessionStart
  Check graph availability/status or add graph-aware context.

PostToolUse
  After file edits or shell commands that change code, run incremental graph update when practical.

SubagentStart
  Remind code-oriented subagents to use code-review-graph before broad file reads.

Stop
  Optionally report graph status or handoff reminders.
```

## Safety Rules

- Hooks are guardrails, not perfect enforcement.
- Keep hooks fast.
- Use `continue_on_error` for non-critical graph updates.
- Do not put secrets in hook files.
- Do not block normal work because graph update failed unless the task specifically depends on graph freshness.

## Smoke Test

After hook setup:

1. Start a Codex session.
2. Confirm graph status is reported or available.
3. Make a tiny harmless edit in a disposable file.
4. Confirm graph update hook runs or fails non-blockingly.
5. Start a subagent and confirm graph reminder/context is present.
