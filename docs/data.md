# Data and Environment

MyPrompt operates **local-first in Guest Mode** (requiring zero database setup) and uses **PostgreSQL via Prisma** optionally for signed-in account features.

## 1. Local Desktop Data (`userData`)

In Guest Mode, state lives inside Electron's `app.getPath('userData')` directory (overridable via `SENTRA_DESKTOP_USER_DATA`):

| File / Directory | Store / Writer | Contents & Security |
| --- | --- | --- |
| `sentra-desktop-config.json` | `lib/desktop/local-config-store.ts` | Active provider override, per-provider model overrides, `claudeCliEnabled`, global hotkey, and guest API keys (`encryptedKeys`). Secrets are encrypted via Electron `safeStorage` (Windows DPAPI) when available, validated with Zod, and written atomically via temp file + rename. |
| `sentra-desktop-workspace.json` | `desktop/ipc/workspace-store.ts` (`getWorkspaceStore`) | Local drafts, recent runs (using `OutputKindSchema`), prompt refinements, and saved benchmarks. Uses a single shared instance with serialized write queues and atomic rename. |
| `sentra-desktop-window-state.json` | `desktop/main.ts` | Window `x`, `y`, `width`, `height`, and state format version (`version: 9`). |
| `session.json` | `lib/desktop/session-store.ts` | Signed-in Supabase auth session tokens. |
| `exports/` | `desktop/ipc/artifact-dispatch.ts` | Default export folder for `<timestamp>-<kind>-<slug>.md` artifacts created via `send`. |

## 2. Account Database (PostgreSQL & Prisma)

When signed in, `prisma/schema.prisma` models:
`User`, `UserApiKey`, `Prompt`, `Evaluation`, `PromptTemplate`, `Subscription`, `Payment`, `UsageRecord`, `FeatureFlag`, `RateLimitCounter`, and `EmailJob`.

- Provider keys saved to a signed-in account are encrypted at rest with AES-256-GCM using `ENCRYPTION_KEY`.
- Prompts created via the `CLAUDE_CLI` provider map to `CLAUDE` when stored in Prisma's `Prompt.targetLlm` enum (`desktop/ipc/library.ts`).
- `DATABASE_URL` and `DIRECT_URL` configure PostgreSQL connections.
- **Offline Build & Verification Policy**: Verification never invokes live database migrations (`db:migrate`, `db:migrate:deploy`, `db:migrate:apply`) or seeds (`db:seed`). `prisma generate` requires no database URL and never opens a network connection.

## 3. Environment Variables

`.env.example` declares variable names with empty values only; real secrets belong in gitignored `.env` / `.env.local` or encrypted inside `sentra-desktop-config.json`.

| Category | Variables |
| --- | --- |
| **LLM Providers** | `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`, `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`, `XAI_API_KEY`, `MISTRAL_API_KEY`, `QWEN_API_KEY`, `OLLAMA_MODEL`, `LOCAL_MODEL` |
| **Claude Code CLI** | `SENTRA_CLAUDE_CLI` (`1` to enable), `CLAUDE_CLI_MODEL` (default `sonnet`), `SENTRA_CLAUDE_CLI_BIN` (executable override, default `claude`) |
| **Scoped OpenAI Overrides** | `OPTIMIZER_OPENAI_*`, `OPTIMIZER_INTERACTIVE_OPENAI_*`, `OPTIMIZER_DEEP_OPENAI_*`, `EVALUATOR_OPENAI_*` (`_BASE_URL`, `_MODEL`) |
| **Evaluator Weights** | `EVAL_WEIGHT_STRUCTURE`, `EVAL_WEIGHT_CLARITY`, `EVAL_WEIGHT_COMPLETENESS`, `EVAL_WEIGHT_SPECIFICITY` |
| **Database & Encryption** | `DATABASE_URL`, `DIRECT_URL`, `ENCRYPTION_KEY` |
| **Supabase & Services** | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `XENDIT_SECRET_KEY`, `XENDIT_CALLBACK_TOKEN`, `NEXT_PUBLIC_SENTRY_DSN`, `NEXT_PUBLIC_APP_URL` |
| **Desktop Runtime** | `SENTRA_DESKTOP_DEBUG`, `SENTRA_DESKTOP_SMOKE`, `SENTRA_DESKTOP_USER_DATA`, `SENTRA_DESKTOP_PROVIDER`, `SENTRA_DESKTOP_CWD` |
