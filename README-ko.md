# Codex AI 협업 Bootstrap

새 프로젝트에 반복 적용하기 위한 Codex 단독 AI 협업 bootstrap입니다.

상태: draft bootstrap. 안정 버전으로 보기 전에 로컬 설치와 smoke test를 진행하세요.

## 제공하는 것

- `AGENTS.md` 기반 Codex 운영 규칙
- `architecture.md` 프로젝트 지도
- planning, subagent, MCP/research, verification 정책 문서
- 프로젝트 전용 Codex subagent 템플릿
- code-review-graph, Context7, Playwright, GitHub MCP 설정 가이드
- Codex hook 설정 가이드
- smoke test 문서

설치된 skill 원본, MCP 런타임 상태, secrets, Playwright 브라우저 바이너리, local graph DB는 포함하지 않습니다.

## 새 프로젝트에 적용

대상 프로젝트에서 Codex에게 이렇게 요청하세요.

```text
이 repo의 Codex AI collaboration bootstrap을 현재 프로젝트에 적용해줘.
먼저 docs/setup/apply-to-project.md를 읽고 진행해.
templates 안의 파일을 복사하되 기존 파일은 덮어쓰지 마.
기존 파일과 충돌하면 .bootstrap-new 파일을 만들고 병합 필요 항목을 보고해줘.
적용 후 docs/setup/smoke-tests.md를 따라 검증하고 pass/fail을 보고해줘.
```

복사되는 주요 파일:

```text
templates/AGENTS.md -> AGENTS.md
templates/architecture.md -> architecture.md
templates/docs/policies/ -> docs/policies/
templates/.codex/agents/ -> .codex/agents/
```

선택 템플릿:

```text
templates/mcp/recommended.mcp.json
templates/hooks/hooks.example.json
```

## 설치/검증 문서

순서대로 확인하세요.

1. `docs/setup/install-prerequisites.md`
2. `docs/setup/apply-to-project.md`
3. `docs/setup/mcp-setup.md`
4. `docs/setup/hooks-setup.md`
5. `docs/setup/smoke-tests.md`

## 커밋하지 말 것

- 설치된 third-party skill source tree
- secrets가 들어간 runtime `.mcp.json`
- OAuth cache
- generated MCP state
- local code-review-graph DB
- Playwright traces/reports/videos
- `node_modules/`
