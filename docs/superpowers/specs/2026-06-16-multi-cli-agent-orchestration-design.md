# Multi-CLI Agent Orchestration — Design Spec

**Status:** draft (grill findings G1–G10 folded in)
**Slug:** `2026-06-16-multi-cli-agent-orchestration`
**Owner:** project bootstrap

## Goal

Add a workflow framework that lets a single user instruction drive a
multi-agent collaboration to completion, where the agents are independent
LLM **CLIs** (e.g. Claude Code, Codex) rather than a single in-process model.

A user gives one instruction (e.g. "add user authentication"). A declarative
workflow then runs the agents through plan, mutual critique, implementation,
review, and verification stages until the per-stage gates and a final
**acceptance gate** pass, and returns the result plus a transcript of how it got
there.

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
- **No crash recovery / resume in v1 (G10).** A run that dies mid-workflow is
  re-run from the start. `status.json` records state for inspection, not resume.
  Resume is a candidate for a later version.

## Requirements

### Functional

1. A user runs one command with an instruction and (optionally) a workflow name;
   the orchestrator runs the full workflow to a terminal state.
2. Stages, roles, and the CLI/model per role are declared in config, not
   hardcoded, so workflows are reconfigurable and reusable.
3. Each stage has an explicit **gate** that determines pass/fail (e.g. a shell
   command like a test run, a reviewer verdict, or a convergence check).
4. On gate failure, the orchestrator retries the stage up to a configured max,
   then escalates to the user instead of looping forever. An escalation carries
   the failing stage, the gate that failed, the reason/verdict, and a pointer to
   the `_runs/<task-id>/` transcript, so the user can act without chat context.
5. The debate module runs proposer↔critic for up to N rounds, terminating on
   (a) max rounds, (b) referee-declared convergence (see req 13), or (c) a referee
   verdict to stop, then emits a synthesized result.
6. All stage inputs/outputs are written to `_runs/<task-id>/` so any stage and the
   user can read the full history without chat context.
7. Write-capable stages operate inside an isolated git worktree; parallel write
   stages must have disjoint ownership.
8. The framework integrates with existing roles in `.codex/agents/` and policies
   in `docs/policies/` rather than duplicating them.
9. **Top-level acceptance gate (G3).** Beyond per-stage gates, the workflow ends
   with an acceptance stage that checks the produced result against the user's
   original instruction (and the spec, if one was produced). All-stages-pass is
   not sufficient to claim the instruction is complete.
10. **Structured verdicts for LLM gates (G4).** Any stage whose gate depends on an
    LLM judgment (reviewer, referee, acceptance) must require the agent to emit a
    structured verdict (e.g. JSON `{ "pass": bool, "blocking": [...], "reason": ... }`).
    The runner parses that, not free text. A parse failure counts as gate failure
    and triggers retry/escalation; it never silently passes.
11. **Worktree lifecycle (G2).** The runner defines worktree create → stage sharing
    → merge-back → cleanup. Read stages (review, verify) see the write stage's
    changes via the shared worktree. The final result is integrated back onto the
    task branch only after the acceptance gate passes; a failed run leaves the
    worktree for inspection and does not pollute the task branch.
12. **Transcript control (G6).** The shared transcript is bounded. The runner
    summarizes or rolls older turns and passes only relevant context to each call,
    so token cost and context-window use do not grow unboundedly across stages and
    debate rounds.
13. **Convergence is referee-declared (G9).** Debate convergence is decided only by
    a structured referee verdict, not by keyword matching on agent text.
14. **Verification is non-vacuous (G8).** A test/verify gate must confirm that tests
    exist and exercise the new behavior, not merely that an empty or unrelated
    suite passes. Pair with the `test_gap_finder` role when coverage is in doubt.

### Non-Functional

- Determinism boundary: stage transitions, gate checks, and completion detection
  are deterministic (scripted). Only content judgment uses an LLM.
- Cost-aware: cheap models for orchestration/referee/auxiliary roles; capable
  models reserved for proposer/implementor/reviewer. Round and retry caps bound
  total calls.
- Auth-safe: only official CLIs in headless mode; no token extraction.
- Observable: every run leaves an auditable transcript and status file.
- **Untrusted agent output (G7).** One agent's output becomes another agent's
  input, so all agent output is treated as untrusted data, not instructions.
  Write-capable stages run with an enforced `write_scope` and never execute
  arbitrary shell from transcript content; gate commands come only from
  `workflow.yaml`, never from agent text. Worktree isolation bounds blast radius.
- **Single source of truth for roles (G5).** `roles.yaml` is the multi-CLI
  superset and is authoritative for role → CLI/model/prompt mapping. Where a role
  already exists in `.codex/agents/`, `roles.yaml` references it instead of
  redefining its behavior, so there is no duplicated definition.

## Constraints

- Target CLIs must support a non-interactive / one-shot mode (e.g. `claude -p`,
  `codex exec`) and ideally a structured/JSON output mode. Exact flags are
  verified at implementation time against installed versions.
- **Load-bearing assumption to verify first (G1):** that a CLI in headless mode
  actually *applies file edits to disk* in the worktree, rather than only printing
  a diff or suggestion. If a CLI only emits a patch, the adapter must apply it. The
  whole "implement" stage depends on this; it is the first thing checked once CLIs
  are installed.
- CLIs are **not currently installed** in this environment, so v1 is built and
  unit-testable with the adapter layer mocked; live end-to-end demo is deferred
  until CLIs are available.
- Process isolation means no shared memory between agents; disk is the only
  shared surface. Result files must be written atomically (temp + rename).
- A run's `task-id` is `YYYY-MM-DD-HHMMSS-<slug>` (or equivalent unique id) so
  concurrent runs get distinct `_runs/<task-id>/` directories and worktrees and do
  not collide.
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
   render role prompt + bounded transcript
   invoke assigned CLI (headless)  ──► capture normalized result
   append to transcript
   evaluate gate
      pass → next stage
      fail → retry (≤ max) → still fail → escalate to user (stage+reason+transcript)
      │
      ▼
acceptance gate (result vs. original instruction):
      pass → merge worktree back onto task branch, summarize + link transcript
      fail → escalate; worktree left for inspection, task branch untouched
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
8. The workflow includes a top-level **acceptance gate** that can fail even when
   every prior stage passed; a unit test shows an all-stages-pass run still failing
   acceptance against the original instruction (G3).
9. LLM-judgment gates parse a **structured verdict**; a unit test shows a malformed
   verdict is treated as gate failure (retry/escalation), never a silent pass (G4).
10. The worktree **lifecycle** is exercised in a test: a write stage's changes are
    visible to a later read stage, merged back only after acceptance passes, and a
    failed run leaves the task branch untouched (G2).
11. Agent output is handled as untrusted: a test shows gate/shell commands come only
    from `workflow.yaml` and that transcript content cannot trigger arbitrary
    execution; write stages respect `write_scope` (G7).
12. The headless **write assumption (G1)** is captured as an explicit first-check
    item in the plan, with the adapter applying a patch if a CLI only emits one.

## Resolved Decisions (from grill)

- **G5 roles source of truth:** `roles.yaml` is the authoritative multi-CLI
  superset; it references `.codex/agents/` roles instead of redefining them.
- **G9 convergence:** declared only by a structured referee verdict, never by
  keyword matching.
- **G10 resume:** explicitly out of scope for v1 (failed runs re-run from start).
- **G1 write behavior:** treated as the first thing to verify once CLIs exist; the
  adapter applies a patch if a CLI only emits one.

## Open Questions

- Referee implementation detail: even with structured verdicts (G9 decided), start
  with simple referee logic and add an LLM judge only if needed. (Recommend
  rule-checked structured verdict first.)
- First target workflow: full implementation pipeline vs. a debate-only
  "design decision" workflow as the smaller starting point.
- Whether to also support the official `codex-plugin-cc` MCP path as an alternate
  adapter for the Claude→Codex pair (Claude as orchestrator), in addition to the
  headless-subprocess adapter.
- Exact headless flags and JSON output options per CLI, pending installed
  versions — including whether each CLI applies edits or only emits a patch (G1).
