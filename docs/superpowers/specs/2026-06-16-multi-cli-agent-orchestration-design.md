# Multi-CLI Agent Orchestration — Design Spec

**Status:** draft (pre-review)
**Slug:** `2026-06-16-multi-cli-agent-orchestration`
**Owner:** project bootstrap

## Goal

Add a workflow framework that lets a single user instruction drive a
multi-agent collaboration to completion, where the agents are independent
LLM **CLIs** (e.g. Claude Code, Codex) rather than a single in-process model.

A user gives one instruction (e.g. "add user authentication"). A declarative
workflow then runs the agents through plan, mutual critique, implementation,
review, and verification stages until a completion gate passes, and returns the
result plus a transcript of how it got there.

This extends the existing Codex-only bootstrap (workflow + agent roster +
policies) with a multi-vendor execution layer and a mutual-critique (debate)
mechanism. It reuses, rather than replaces, the current assets.

## Users

- The repo owner running AI-assisted development locally, who already uses one
  or more LLM CLIs under their own subscription/auth.
- Future projects that apply this bootstrap and want repeatable, multi-vendor
  agent workflows without building orchestration from scratch.

Not for: hosted multi-tenant use, or exposing other people's subscription
credentials as an API.

## Scope

- A declarative workflow definition (`workflow.yaml`): ordered stages, each with
  a role, an assigned CLI/model, and a pass/gate condition.
- A role definition file (`roles.yaml`): per-role prompt template + which CLI.
- A CLI adapter layer that invokes each CLI in **headless / non-interactive mode**
  as a subprocess and returns a normalized result (`ok`, stdout, structured
  output when the CLI supports JSON output).
- An orchestrator/runner that advances stages, enforces completion gates, retries
  bounded times, and escalates to the user when stuck.
- A mutual-critique (debate) module: a referee loop alternates a proposer CLI and
  a critic CLI over a shared transcript, with explicit termination conditions and
  a final synthesis.
- File-based shared state under `_runs/<task-id>/` (task, result, status,
  transcript) and git worktree isolation for write stages.
- One worked example workflow (design → implement → review → verify) using two
  CLIs.

## Non-Goals

- No tmux / interactive-pane scraping, polling, or idle detection. Headless
  subprocess invocation makes process exit the completion signal.
- No extraction or proxying of subscription OAuth tokens into third-party clients.
  Each CLI is invoked as its own official client under its own auth.
- No persistent cross-session memory, weight training, or messaging-gateway
  integrations (out of scope vs. a framework like Hermes).
- No hosted server or web UI in v1. Entry point is a local command.
- No autonomous scheduling / cron in v1.

## Requirements

### Functional

1. A user runs one command with an instruction and (optionally) a workflow name;
   the orchestrator runs the full workflow to a terminal state.
2. Stages, roles, and the CLI/model per role are declared in config, not
   hardcoded, so workflows are reconfigurable and reusable.
3. Each stage has an explicit **gate** that determines pass/fail (e.g. a shell
   command like a test run, a reviewer verdict, or a convergence check).
4. On gate failure, the orchestrator retries the stage up to a configured max,
   then escalates to the user instead of looping forever.
5. The debate module runs proposer↔critic for up to N rounds, terminating on
   (a) max rounds, (b) detected convergence, or (c) a referee verdict, then emits
   a synthesized result.
6. All stage inputs/outputs are written to `_runs/<task-id>/` so any stage and the
   user can read the full history without chat context.
7. Write-capable stages operate inside an isolated git worktree; parallel write
   stages must have disjoint ownership.
8. The framework integrates with existing roles in `.codex/agents/` and policies
   in `docs/policies/` rather than duplicating them.

### Non-Functional

- Determinism boundary: stage transitions, gate checks, and completion detection
  are deterministic (scripted). Only content judgment uses an LLM.
- Cost-aware: cheap models for orchestration/referee/auxiliary roles; capable
  models reserved for proposer/implementor/reviewer. Round and retry caps bound
  total calls.
- Auth-safe: only official CLIs in headless mode; no token extraction.
- Observable: every run leaves an auditable transcript and status file.

## Constraints

- Target CLIs must support a non-interactive / one-shot mode (e.g. `claude -p`,
  `codex exec`) and ideally a structured/JSON output mode. Exact flags are
  verified at implementation time against installed versions.
- CLIs are **not currently installed** in this environment, so v1 is built and
  unit-testable with the adapter layer mocked; live end-to-end demo is deferred
  until CLIs are available.
- Process isolation means no shared memory between agents; disk is the only
  shared surface. Result files must be written atomically (temp + rename).
- Subscription rate limits apply when CLIs run under subscription auth; concurrent
  invocations need a bounded queue.

## UX Flow

```
user: orchestrate "<instruction>" [--workflow <name>]
      │
      ▼
runner loads workflow.yaml + roles.yaml, creates _runs/<task-id>/
      │
      ▼
for each stage in workflow:
   render role prompt + shared transcript
   invoke assigned CLI (headless)  ──► capture normalized result
   append to transcript
   evaluate gate
      pass → next stage
      fail → retry (≤ max) → still fail → escalate to user
      │
      ▼
on final stage pass:
   summarize result + link transcript
      │
      ▼
user receives: completed change + per-stage transcript + status file
```

Debate sub-flow (used by any stage configured with proposer + critic):

```
round r (r < max_rounds):
   proposer CLI argues / defends   → append transcript
   critic CLI attacks / rebuts     → append transcript
   referee: converged? ──yes──► break
on stop: referee synthesizes final position
```

## Data Flow

```
workflow.yaml ─┐
roles.yaml ────┤→ runner ──► adapters ──► claude -p / codex exec (subprocess)
               │                              │
               │                       stdout / exit code / JSON
               │                              ▼
               └──────────────► _runs/<task-id>/
                                   task.json      (instruction + stage)
                                   transcript.md  (shared history)
                                   result.json    (per-stage outputs)
                                   status.json    (working/done/error)
                                workspace worktree (code changes, write stages)
```

## Risks

- **False completion.** Headless exit signals "process ended", not "work is
  correct". Mitigation: gates must include objective checks (tests, reviewer
  verdict), not just exit code.
- **Sycophantic debate.** Two LLMs may agree rather than truly critique.
  Mitigation: asymmetric adversarial roles (proposer vs. red-team), evidence
  obligations, neutral referee.
- **Runaway cost / loops.** Per-stage retries × debate rounds × auxiliary calls
  can multiply. Mitigation: hard caps on rounds and retries; cheap models for
  referee/aux; escalate instead of loop.
- **Write conflicts.** Parallel write stages can clobber each other. Mitigation:
  git worktree isolation + disjoint ownership (reuse existing parallelization
  policy).
- **Auth / ToS drift.** Subscription terms for CLI automation can change.
  Mitigation: invoke only official CLIs as their own client; no token proxying;
  document the official `codex-plugin-cc` MCP path as an alternative for the
  Claude→Codex pair.
- **CLI interface drift.** Headless flags / JSON formats may change across CLI
  versions. Mitigation: isolate all CLI specifics in the adapter layer; verify
  flags at implementation time.
- **CLIs unavailable here.** No live validation in this environment. Mitigation:
  build adapter-mocked unit tests now; gate live demo on CLI availability.

## Acceptance Criteria

1. A `workflow.yaml` and `roles.yaml` exist that declare at least one full
   workflow (design → implement → review → verify) with per-stage role, CLI, and
   gate.
2. The runner executes a workflow end-to-end against **mocked** adapters in a
   unit test: stages advance, a failing gate triggers retry then escalation, and
   a passing final gate yields a summarized result.
3. The debate module runs proposer↔critic with mocked adapters and terminates on
   each of the three stop conditions (max rounds, convergence, referee verdict),
   producing a synthesis.
4. A run produces `_runs/<task-id>/` with task, transcript, result, and status
   artifacts readable without chat history.
5. Adding a new CLI requires only an adapter entry + a role mapping (no runner
   changes), demonstrated by a second adapter stub.
6. The design reuses existing `.codex/agents/` roles and `docs/policies/*`
   rather than duplicating orchestration rules; deviations are documented.
7. No code path extracts or proxies subscription tokens; all CLI calls go through
   the official CLI in headless mode.

## Open Questions

- Referee implementation: LLM judge vs. lightweight rule-based (max rounds +
  agreement-keyword detection)? Affects cost and complexity. (Recommend starting
  rule-based + optional LLM judge.)
- First target workflow: full implementation pipeline vs. a debate-only
  "design decision" workflow as the smaller starting point.
- Whether to also support the official `codex-plugin-cc` MCP path as an alternate
  adapter for the Claude→Codex pair (Claude as orchestrator), in addition to the
  headless-subprocess adapter.
- Exact headless flags and JSON output options per CLI, pending installed
  versions.
```
