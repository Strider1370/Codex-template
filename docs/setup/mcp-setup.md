# MCP Setup

Use this guide when configuring MCP servers in a target project.

MCP servers are opt-in capabilities. Use only the servers needed for the project.

## Recommended MCPs

Baseline:

- `code-review-graph`

Recommended when useful:

- `context7`
- `playwright`
- `github`

## Template

This bootstrap repo provides:

```text
templates/mcp/recommended.mcp.json
```

Use it as a sanitized reference. Do not commit runtime secrets.

Depending on the Codex environment, configure MCPs through:

```text
.mcp.json
~/.codex/config.toml
Codex app MCP settings
```

## code-review-graph

Purpose:

- dynamic code structure
- impact radius
- affected tests
- review context

Template command:

```text
uvx code-review-graph serve
```

Smoke check:

```powershell
code-review-graph build
code-review-graph status
```

## Context7

Purpose:

- current framework/library docs
- version-sensitive API behavior

Template command:

```text
npx -y @upstash/context7-mcp
```

If using an API key, provide it through:

```text
CONTEXT7_API_KEY
```

Do not commit the key.

## Playwright MCP

Purpose:

- browser automation through MCP
- screenshots and browser state
- UI evidence when useful

Template command:

```text
npx @playwright/mcp@latest
```

Note: repository Playwright tests are still preferred for repeatable E2E.

## GitHub MCP

Purpose:

- PRs
- issues
- Actions
- repository metadata

Use least-privilege tokens. Do not commit tokens.

## Smoke Prompts

After configuring MCPs, ask Codex:

```text
List available MCP servers and say which are enabled. Do not edit files.
```

For Context7:

```text
Use Context7 to look up current React documentation for effect cleanup. Do not edit files.
```

For code-review-graph:

```text
Use code-review-graph to summarize the current project structure and affected tests. Do not edit files.
```
