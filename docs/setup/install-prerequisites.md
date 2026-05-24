# Install Prerequisites

Use this guide in a target project or local machine before running the full Codex AI collaboration workflow.

Do not commit installed skill sources, OAuth caches, runtime MCP files with secrets, Playwright browser binaries, local graph databases, or generated local state.

## Required Baseline

Required:

- Codex app or Codex CLI
- Git
- Node.js / npm
- Python
- `uv` / `uvx` recommended for MCP helpers

Already expected from plugins in this setup:

- Superpowers plugin skills
- Vercel plugin skills
- Browser plugin, when local browser verification is needed

## Skills

Install only skills that are not already available in the current Codex app.

Recommended external skills:

- `office-hours` from `garrytan/gstack`
- `grill-me` from `mattpocock/skills`

Suggested install commands:

```powershell
python $env:USERPROFILE\.codex\skills\.system\skill-installer\scripts\install-skill-from-github.py --repo garrytan/gstack --path office-hours
python $env:USERPROFILE\.codex\skills\.system\skill-installer\scripts\install-skill-from-github.py --repo mattpocock/skills --path skills/productivity/grill-me
```

Restart Codex after installing new skills.

## code-review-graph

Install `code-review-graph` so agents can use a dynamic code map before broad code reads.

```powershell
pip install code-review-graph
code-review-graph install --platform codex
code-review-graph build
code-review-graph status
```

If using `uvx`, the MCP template can serve it with:

```text
uvx code-review-graph serve
```

## Playwright

Use Playwright for repeatable E2E tests of critical user flows.

Install in the target project only when the project needs E2E tests:

```powershell
npm init playwright@latest
```

Do not commit generated traces, videos, or reports unless they are intentional artifacts.

## Context7

Use Context7 for current library/framework documentation.

Configure it through Codex MCP config or a sanitized project MCP template. Provide secrets through environment variables or the Codex secret manager.

Common command:

```text
npx -y @upstash/context7-mcp
```

## GitHub MCP

Use GitHub MCP only when PRs, issues, Actions, or repo metadata are part of the workflow.

Use least-privilege tokens and never commit tokens.

## After Installation

Run:

```text
docs/setup/smoke-tests.md
```
