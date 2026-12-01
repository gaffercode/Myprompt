# Testing and Verification

MyPrompt verification is 100% offline, deterministic, and isolated from live provider APIs, PostgreSQL mutations, and the developer's personal `userData` directory.

## 1. Acceptance Gates

Run the full capsule verification gate from `tools/prompt`:

```bash
pnpm verify
```

`pnpm verify` executes the standalone verification chain in order:
1. `pnpm verify:structure` (`node scripts/verify-structure.mjs`) — verifies required capsule files exist, `package.json` contains zero `workspace:` or `file:..` references, and no source file contains external monorepo paths.
2. `pnpm lint` (`eslint .`) — checks Next/TypeScript/ESLint rules across source and tests.
3. `pnpm typecheck` (`prisma generate && tsc --noEmit`) — verifies TypeScript types. Compile Electron main/preload/IPC separately with `tsc -p tsconfig.desktop.json --noEmit` or `pnpm desktop:build`.
4. `pnpm pretest` (`tsx scripts/optimizer-acceptance.ts --dry-run`) — validates optimizer acceptance fixtures without network calls.
5. `pnpm test` (`vitest run`) — runs the full unit and integration suite.
6. `pnpm build` (`desktop:build`) — builds `dist-electron/` including CSP-versioned renderer HTML/CSS.
7. `pnpm desktop:smoke` — boots the built Electron binary in headless `--smoke` mode and requires exit code `0`.
8. `pnpm deploy:dry-run` (`node scripts/deploy-dry-run.mjs`) — verifies deployment readiness without publishing.

Additional standalone checks:
- `pnpm verify:extraction` (`node scripts/verify-extraction.mjs`) — copies the capsule to a temporary directory and runs lifecycle checks completely outside any enclosing monorepo.
- `pnpm test:e2e` (`node --run desktop:build && playwright test`) — launches the real Electron window via Playwright using an isolated temp `SENTRA_DESKTOP_USER_DATA` directory and blanked provider keys.

## 2. Current Test Inventory (Verified 2026-12-01)

- **Vitest (`pnpm test`)**: **28 test files / 239 tests passing**, covering:
  - `__tests__/desktop/`: `artifact-dispatch`, `console-theme`, `console-transcript`, `local-config-store`, `optimizer-failure`, `renderer-policy`, `repo-console-ux`, `repo-session`, `system-hud`, `window-drag`, `workspace-store`.
  - `__tests__/optimizer/`: `clarification`, `coding-brief-format`, `coding-brief-generation`, `coding-brief-refinement`, `coding-brief-v3`, `optimizer-quality`, `prompt-template-format`, `prompt-template-generation`, `provider-stream`, `repo-context`, `repo-context-deep`, `repo-context-injection`, `super-prompt-format`, `template-test-drive`.
  - `__tests__/llm/`: `claude-cli`, `provider-readiness`.
  - `__tests__/compiler/`: `compiler-profiles`.
- **Playwright Electron E2E (`e2e/transform.e2e.spec.ts`)**: **5 end-to-end tests passing**, covering compiler profile commands, extreme overflow containment, provider-call isolation, first-launch **112 × 28** character-grid geometry (with **80 × 20** minimum floor), and mechanical visual-token comparison against `reference-console-sentra.html` (baseline PNG tracked via Git LFS).

## 3. Isolation & Windows Notes

- **Test Hygiene**: Secret-redaction and encrypted-vault unit tests construct synthetic tokens dynamically at runtime so no key-shaped literals exist in tracked source. Global hotkeys are suppressed when `NODE_ENV=test` or `--smoke` is active.
- **Windows Prisma DLL Lock**: If Sentra Prompt is actively running in Desktop mode while running `pnpm typecheck` or `pnpm desktop:build`, `prisma generate` can fail with `EPERM` on `query_engine-windows.dll.node`. Close the open desktop window before running `db:generate`, or run `tsc --noEmit` / `tsc -p tsconfig.desktop.json` directly when `prisma/schema.prisma` is unchanged.
