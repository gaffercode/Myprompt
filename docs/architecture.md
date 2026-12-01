# Architecture

MyPrompt (`sentra-prompt`) is a desktop-only Electron application built as a standalone SAFRS capsule. All prompt optimization, provider communication, repository scanning, local encryption, and database operations execute in the Electron main process (`desktop/main.ts`); the renderer is a static, framework-free console.

## 1. Electron Process Model & Window Geometry

- **Entry & Lifecycle**: `desktop/bootstrap.ts` boots `desktop/main.ts`, loads `.env` / `.env.local` overrides, hydrates the encrypted local vault into `process.env` (`hydrateProcessEnvFromLocalConfig`), and checks CLI launch args or `SENTRA_DESKTOP_CWD` for an attached repository (`parseLaunchRepoArg`).
- **Context Isolation**: `desktop/preload.ts` exposes a narrow `window.sentraDesktop` API via `contextBridge` with `contextIsolation: true` and `nodeIntegration: false`.
- **Static Console Renderer**: `desktop/renderer/` (`index.html`, `index.css`, `renderer.ts`, `strings.ts`) renders a monochrome JetBrains Mono console with a strict CSP hash in `index.html`. `strings.ts` stays import-free and keeps all UI system strings decoupled from runtime logic.
- **Character-Grid Sizing**: The window measures actual font cell geometry (`window:fit-grid`). First launch targets **112 × 28** character cells (~768×495 px at 11px, `WINDOW_STATE_VERSION = 9`) with a mandatory **80 × 20** minimum floor. On Windows, the window stays opaque (`#16191d`) to preserve ClearType rendering.
- **Global Hotkey**: Registers a `globalShortcut` (default `CommandOrControl+Alt+P`, configurable via `hotkey <accelerator>`) that shows/focuses the window and sends `window:summoned` to focus `#cmdInput`. Automatically suppressed in `--smoke` mode and `NODE_ENV=test`, and unregistered on `will-quit`.

## 2. IPC Surface

All commands enter the main process through typed channels validated with Zod schemas in `lib/desktop/contracts.ts`:

- **`desktop:command`** (`DesktopCommandIdSchema` in `desktop/ipc/core.ts`):
  - Prompt execution & evaluation: `transform:run`, `optimize:run`, `evaluate:run`, `template:test-drive`
  - Repository context: `repo:attach`, `repo:status`, `repo:context`, `repo:clear`, `repo:pick`
  - Local config & keys: `config:get`, `config:set-model`, `config:set-provider`, `config:set-hotkey`, `provider:list`, `provider:save`, `provider:delete`
  - Workspace & account state: `help:show`, `library:list|search|save|get`, `draft:list|save|get`, `recent:list`, `benchmark:list|save|run`, `templates:list`, `usage:summary`, `subscription:upgrade`, `auth:login|register|logout`
  - Artifact export: `artifact:dispatch`
- **Dedicated Channels**: `workspace:*` (`desktop/ipc/workspace.ts` via shared `getWorkspaceStore()`), `auth:*` (`desktop/ipc/auth.ts`), `app:get-shell-state`, `system:stats`, `window:*`.
- **Streaming**: `optimize:run` returns a request ID immediately and streams `optimize:status`, `optimize:chunk`, and `optimize:done` / `optimize:error`.

## 3. Prompt Engine & Provider Adapters

- **Optimizer (`lib/optimizer/engine.ts`)**: Routes console input by explicit or inferred `outputKind`:
  - `PROMPT_TEMPLATE` (console default / `template [VARS] <task>`): Anthropic Metaprompt port (`lib/optimizer/metaprompt-text.ts`, `lib/optimizer/prompt-template-format.ts`). Fails fast with `TEMPLATE_INCOMPLETE` on cut-off (`max_tokens`/`length` or missing `</Instructions>`). Supports interactive variable test-driving (`lib/optimizer/template-test-drive.ts`).
  - `CODING_BRIEF` (`brief <idea>`): 8-section Coding Brief Standard v3.0 validated deterministically by rules V1–V14 (`lib/prompt-quality/contract.ts`), capped at 1 initial call + 1 repair call, followed by optional zero-LLM clarification questions.
  - `SUPER_PROMPT` (`super <idea>`): 6-anchor general engineering prompt across `INTERACTIVE` and `DEEP` lanes (`lib/optimizer/super-prompt-format.ts`).
- **Deterministic Compiler (`lib/transform/`)**: Non-LLM `transform <text>` scaffold builder across `default`, `claude`, `codex`, `gemini`, and `grok` profiles and `low`–`max` effort budgets.
- **Evaluator (`lib/evaluator/`)**: Structured 0–10 scoring (`structure`, `clarity`, `completeness`, `specificity`) failing cleanly with `EVALUATION_PARSE_FAILED` on invalid JSON.
- **Seven LLM Adapters (`lib/llm/providers/`)**:
  - `CLAUDE` (`anthropic.ts`, default `claude-sonnet-5-5`; automatically omits deprecated `temperature` on Claude 4.7+/5.x models)
  - `CLAUDE_CLI` (`claude-cli.ts`, opt-in via `SENTRA_CLAUDE_CLI=1` or `provider claude-cli`, executes `claude -p --output-format text --model <m> --no-session-persistence --tools ""` via stdin)
  - `OPENAI`, `GROK`, `MISTRAL`, `QWEN`, `LOCAL`
  - Guest resolution order: `SENTRA_DESKTOP_PROVIDER` / `provider <name>` if ready, otherwise `CLAUDE` → `CLAUDE_CLI` → `GROK` → `OPENAI` → `MISTRAL` → `QWEN`. Empty system prompts are omitted across adapters.

## 4. Repository-Scoped Context & Dispatch

- **Session & Scanning**: `lib/desktop/repo-session.ts` + `lib/optimizer/repo-context-deep.ts` perform read-only scanning (depth-2 directory tree skipping build/dependency caches, git branch & dirty count, stack/script detection, and bounded excerpts from `README.md`, `AGENTS.md`, `CLAUDE.md`, `.agents/CONTEXT.md`, and `.agents/HANDOFF.md`).
- **Redaction & Freshness**: Common key/token patterns (`sk-ant-*`, `sk-or-v1-*`, `sk-*`, `gh[pousr]_*`, `AKIA*`, JWTs) are replaced with `[REDACTED]`. A SHA-256 fingerprint across manifests and `.git/HEAD` / `.git/index` invalidates cached context automatically.
- **Cross-Route Injection**: `lib/llm/prompt-builder.ts` and `lib/optimizer/engine.ts` inject `VERIFIED REPOSITORY CONTEXT (from disk):` (capped at 3,600 chars) across `CODING_BRIEF`, `SUPER_PROMPT`, and `PROMPT_TEMPLATE`, while keeping `validationOptions.rawRequest` isolated so V10/V14 only validate user-stated terms. Relative `@<path>` tokens resolve against the attached repository (`resolveRepoTargetPath` in `lib/optimizer/repo-context.ts`).
- **Artifact Dispatch**: `desktop/ipc/artifact-dispatch.ts` writes timestamped `.md` exports atomically and optionally launches an interactive `claude` terminal rooted at the destination directory (defaulting to the attached repository) without interpolating prompt text into shell arguments.

## 5. Standalone SAFRS Capsule Boundary

Prisma (`prisma/schema.prisma` + `prisma/migrations/`), reusable templates (`data/`), shared types (`types/`), tests (`__tests__/`, `e2e/`), and build/verification scripts (`scripts/`) are fully capsule-owned. `node scripts/verify-structure.mjs` enforces that no source import, dependency, or path escapes the capsule.
