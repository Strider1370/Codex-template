# Apply To A Project

Use this guide when applying this bootstrap repo to a new or existing target project.

The setup is template-based. Copy files from `templates/` into the target project. Do not silently overwrite existing project files.

## What Gets Applied

From this bootstrap repo:

```text
templates/AGENTS.md
templates/architecture.md
templates/docs/policies/
templates/.codex/agents/
templates/mcp/recommended.mcp.json
templates/hooks/hooks.example.json
```

Into a target project:

```text
AGENTS.md
architecture.md
docs/policies/
.codex/agents/
```

Optional runtime templates:

```text
.mcp.json or Codex MCP config
.codex/hooks.json or Codex hooks config
```

## Existing File Rules

Never overwrite an existing target file silently.

When a target file exists:

- If identical, leave it alone.
- If project-specific, keep it and create `<filename>.bootstrap-new`.
- If it is an old bootstrap-generated file, update only after reviewing the diff.
- Tell the user what needs manual merge.

For directories:

- Copy missing files.
- Do not delete unknown project-local files.
- Do not overwrite customized policies or agents without user approval.

## New Project Procedure

1. Copy:

```text
templates/AGENTS.md -> AGENTS.md
templates/architecture.md -> architecture.md
templates/docs/policies/ -> docs/policies/
templates/.codex/agents/ -> .codex/agents/
```

2. Edit `architecture.md` to describe the actual target project.

3. Configure optional MCPs using:

```text
docs/setup/mcp-setup.md
```

4. Configure optional hooks using:

```text
docs/setup/hooks-setup.md
```

5. Run:

```text
docs/setup/smoke-tests.md
```

## Existing Project Procedure

1. Read existing project instructions:

```text
AGENTS.md
CLAUDE.md
README.md
docs/
```

2. Copy template files carefully.

3. For conflicts, create `.bootstrap-new` files instead of overwriting.

4. Merge policies manually or ask the user before replacing project-specific rules.

5. Update `architecture.md` after inspecting the target project.

6. Run smoke tests.

## AI Application Prompt

Use this prompt in a target project:

```text
Apply the Codex AI collaboration bootstrap from this repo to the current project.
Read docs/setup/apply-to-project.md first.
Copy templates into the target project without overwriting existing files.
If a target file exists and differs, create a .bootstrap-new file and report the merge needed.
After applying, run docs/setup/smoke-tests.md and report pass/fail.
```
