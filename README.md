<!--
MyPrompt — Comprehensive Repository README
Repository: gaffercode/Myprompt
Package: sentra-prompt
Version: 0.1.0
Source basis:
  - MyPrompt technical/product dossier — 23 Sep 2026
  - Current repository main/package contract — cross-checked 24 Sep 2026
  - Prose rewritten for readability — 24 Sep 2026 (facts unchanged)
  - Metaprompt Prompt Template + Claude-first provider order — 13 Oct 2026
  - Track 1 & 2 (Local vault, Claude CLI, Test-drive, Dispatch, Repo Context Workspace) — 01 Dec 2026
  - Historical comprehensive README — visual/reference only, not authority

README DESIGN — "GAFFER"
Executive engineering · terminal-native · high signal · evidence first
Visual grammar follows the established Sentra engineering README language:
restrained badges, semantic Mermaid diagrams, compact tables, no decorative clutter.

IMPORTANT
This README explains the repository. Runtime code, validators, project contracts,
and applicable SAFRS controls remain authoritative when documentation disagrees.
-->

<div align="center">

<p align="center">
  <img src="https://i.ibb.co.com/svJSWVkb/My-Prompt-png.png" alt="MyPrompt Hero Banner" width="100%" />
</p>

### Turn a half-baked idea into a prompt Claude can actually run with.

**A terminal-native, Claude-first prompt engineering workspace by Sentra Artificial Intelligence.**

<br />

[![Package](https://img.shields.io/badge/PACKAGE-sentra--prompt-111827?style=flat-square)](#identity)
[![Version](https://img.shields.io/badge/VERSION-0.1.0-5B8CFF?style=flat-square)](#identity)
[![Claude](https://img.shields.io/badge/CLAUDE-FIRST-D97757?style=flat-square)](#providers)
[![Metaprompt](https://img.shields.io/badge/ANTHROPIC-METAPROMPT-D97757?style=flat-square)](#metaprompt)
[![Desktop](https://img.shields.io/badge/SURFACE-ELECTRON%20DESKTOP-47848F?style=flat-square)](#desktop-console)
[![Coding Brief](https://img.shields.io/badge/CODING%20BRIEF-v3.0-8B5CF6?style=flat-square)](#coding-brief)
[![Providers](https://img.shields.io/badge/LLM%20ADAPTERS-7-22D3EE?style=flat-square)](#providers)
[![Validation](https://img.shields.io/badge/VALIDATOR-V1%E2%86%92V14-14B8A6?style=flat-square)](#validator)
[![Tests](https://img.shields.io/badge/ACCEPTANCE-VERIFIED%202026--12--01-F59E0B?style=flat-square)](#quality)

<br />

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=14&duration=2300&pause=850&color=22D3EE&center=true&vCenter=true&width=920&height=32&lines=type+a+task+%E2%86%92+get+a+reusable+Claude+prompt+template;Anthropic+Metaprompt+%C2%B7+Claude-first+%C2%B7+terminal-native;fill+by+default+%C2%B7+ask+only+to+refine" alt="MyPrompt operating signal" />

<br />

<sub><code>FILL BY DEFAULT · ASK ONLY TO REFINE</code></sub>

<br />

<img src="https://img.shields.io/badge/TEMPLATE-D97757?style=for-the-badge&labelColor=0D1117" alt="Template" />
<img src="https://img.shields.io/badge/BRIEF-8B5CF6?style=for-the-badge&labelColor=0D1117" alt="Brief" />
<img src="https://img.shields.io/badge/SUPER-22D3EE?style=for-the-badge&labelColor=0D1117" alt="Super" />
<img src="https://img.shields.io/badge/TRANSFORM-5B8CFF?style=for-the-badge&labelColor=0D1117" alt="Transform" />
<img src="https://img.shields.io/badge/VALIDATE-14B8A6?style=for-the-badge&labelColor=0D1117" alt="Validate" />
<img src="https://img.shields.io/badge/REFINE-F59E0B?style=for-the-badge&labelColor=0D1117" alt="Refine" />
<img src="https://img.shields.io/badge/SHIP-F43F5E?style=for-the-badge&labelColor=0D1117" alt="Ship" />

<br />

[Overview](#overview) ·
[Quick Start](#quick-start) ·
[Metaprompt](#metaprompt) ·
[Coding Brief](#coding-brief) ·
[Repo Context](#repo-context) ·
[Validator](#validator) ·
[Console](#desktop-console) ·
[Providers](#providers) ·
[Architecture](#architecture) ·
[Quality](#quality) ·
[Known Gaps](#known-gaps)

</div>

---

> [!IMPORTANT]
> MyPrompt is currently a desktop-only Electron application. The renderer is a
> framework-free, terminal-style console, and all prompt logic runs in the
> Electron main process. Some legacy Next.js files and dependencies are still in
> the tree as cleanup candidates, but there is no active Next.js web surface.

> [!NOTE]
> This README explains the repository. When it disagrees with the runtime code,
> validator contracts, project contract, or applicable SAFRS controls, those win.

---

<a id="overview"></a>

## 01 — Overview <img src="https://img.shields.io/badge/OVERVIEW-22D3EE?style=flat-square&labelColor=0D1117" alt="Overview" />

Ask a coding assistant for a login page and you can spend twenty minutes
answering its questions before it writes a single line. MyPrompt flips that
order. Its house rule is *fill by default, ask only to refine*. You type a raw
idea, you get back a complete, validated artifact, and questions show up
afterward only if something still needs your call.

MyPrompt is a terminal-native, Claude-first prompt engineering workspace built
by Sentra Artificial Intelligence. It runs as an Electron desktop app and turns
rough intent into one of four things:

```text
RAW IDEA
   │
   ├── (just type) / template → reusable prompt template (Anthropic Metaprompt)
   │
   ├── brief                  → validated Coding Brief
   │
   ├── super                  → structured Super Prompt
   │
   └── transform              → deterministic model-specific scaffold
```

Claude is the first-class target. The default outcome is a port of
Anthropic's own Metaprompt, Claude is the provider picked first whenever its key
is loaded, and the `claude` transform profile writes the XML-tagged structure
Claude follows best. The other providers still work through the same contract.

Day to day, the loop is short: type a task, get a complete artifact, copy it,
then save, evaluate, or rerun. Coding Briefs add a validator check and, if
anything is still open, a question or two. It is built for a single operator
preparing prompt templates and structured prompts for Claude, and briefs for
coding agents.

---

<a id="identity"></a>

## 02 — Identity <img src="https://img.shields.io/badge/IDENTITY-5B8CFF?style=flat-square&labelColor=0D1117" alt="Identity" />

| <small>Field</small> | <small>Current value</small> |
| --- | --- |
| <small>Product</small> | <small>MyPrompt / Myprompt</small> |
| <small>Package</small> | <small>`sentra-prompt`</small> |
| <small>Version</small> | <small>`0.1.0`</small> |
| <small>Repository</small> | <small>`gaffercode/Myprompt`</small> |
| <small>Primary surface</small> | <small>Electron desktop console</small> |
| <small>Renderer</small> | <small>Framework-free text console</small> |
| <small>Default prompt outcome</small> | <small>Prompt Template (Anthropic Metaprompt)</small> |
| <small>Other outcomes</small> | <small>Coding Brief · Super Prompt · deterministic Transform</small> |
| <small>Language model mode</small> | <small>Claude-first · bring-your-own-provider · optional Claude CLI subscription</small> |
| <small>Preferred provider</small> | <small>Claude (`ANTHROPIC_API_KEY`, default `claude-sonnet-5-5`) or opt-in Claude Code CLI (`CLAUDE_CLI`)</small> |
| <small>Node.js</small> | <small>22 or later</small> |
| <small>Package manager</small> | <small>`pnpm@11.21.0`</small> |
| <small>Development model</small> | <small>Standalone SAFRS capsule</small> |
| <small>Governance status</small> | <small>Active capsule · R2 review required before integration or release</small> |
| <small>Creator</small> | <small>dr Ferdi Iskandar (The Gaffer)</small> |
| <small>Organization</small> | <small>Sentra Artificial Intelligence</small> |

The names are related on purpose: the GitHub repository is `gaffercode/Myprompt`,
the npm package is `sentra-prompt`, the desktop prompt reads
`sentra ~/myprompt $` when detached (or `sentra ~/<repo> $` when a local
repository is attached), and the product is displayed as MyPrompt.

---

<a id="quick-start"></a>

## 03 — Quick Start <img src="https://img.shields.io/badge/START-14B8A6?style=flat-square&labelColor=0D1117" alt="Start" />

You'll need Node.js 22 or later, pnpm 11.21.0, and, for now, Windows with
PowerShell for the desktop build scripts. The console opens without a provider
key, but typing a task, `template`, `brief`, `super`, and `/evaluate` need one.
Use an Anthropic key: Claude is picked first whenever it is loaded. A database
is only needed for account-backed features.

```bash
git clone https://github.com/gaffercode/Myprompt.git
cd Myprompt
pnpm install --frozen-lockfile
cp .env.example .env.local
# Set ANTHROPIC_API_KEY in .env.local (other providers are optional).
pnpm start
```

Then type a task at the prompt, for example
`[PATIENT_MESSAGE, CLINIC_INFO] Reply to a clinic patient on WhatsApp`, and
press Enter. You can also save keys in Guest Mode from inside the console with
`key CLAUDE <apiKey>` (stored encrypted locally via Electron `safeStorage` /
Windows DPAPI — no PostgreSQL required), or switch to your active Claude Code
CLI subscription with `provider claude-cli` (`SENTRA_CLAUDE_CLI=1`).

To launch attached to a local repository for codebase-grounded briefs and
prompts, pass `--repo <path>` (or set `SENTRA_DESKTOP_CWD`), or attach one at
any time inside the console with `repo <path>` or `repo pick`.

To run the full verification contract for the standalone capsule:

```bash
pnpm verify
```

---

<a id="metaprompt"></a>

## 04 — Prompt Template: Anthropic's Metaprompt <img src="https://img.shields.io/badge/METAPROMPT-D97757?style=flat-square&labelColor=0D1117" alt="Metaprompt" />

Anything you type that isn't another command becomes a **prompt template**, and
you can also ask for one explicitly with `template <task>`. The engine is a
faithful port of Anthropic's
[Metaprompt](https://platform.claude.com/cookbook/misc-metaprompt): a long
few-shot prompt that shows Claude half a dozen well-built prompts and then asks
it to write one for your task. You describe a task once; you get back reusable
instructions with input slots that you fill every time you run it. An
illustrative run (output shortened):

```text
sentra ~/myprompt $ [PATIENT_MESSAGE, CLINIC_INFO] Reply to a clinic patient on WhatsApp

Variables:

{$CLINIC_INFO}, {$PATIENT_MESSAGE}

************************

Prompt:
You are the front-desk assistant of a general practice clinic ...
<clinic_info>
{$CLINIC_INFO}
</clinic_info>
...
```

It follows the notebook's call exactly, so results match what Anthropic
documents:

| <small>Notebook behaviour</small> | <small>MyPrompt</small> |
| --- | --- |
| <small>Metaprompt text</small> | <small>Word for word (`lib/optimizer/metaprompt-text.ts`)</small> |
| <small>Request</small> | <small>One user message, **no system prompt**, temperature 0 (automatically omitted on Claude 4.7+/5.x models where Anthropic removed sampling parameters), 4,096 max tokens</small> |
| <small>No-prefill steering</small> | <small>"Start your response directly with the `<Inputs>` block…" appended verbatim</small> |
| <small>Optional `VARIABLES`</small> | <small>Leading `[A, B]` list, normalised like the notebook (`strip`, drop `$`, upper-case), plus its "must use exactly these input variables and no others" line</small> |
| <small>`extract_prompt`</small> | <small>First `<Instructions>` block, trailing empty tags removed twice</small> |
| <small>`extract_variables`</small> | <small>Every `{...}` in the template, sorted; placeholders stay `{$NAME}`</small> |
| <small>Output</small> | <small>`Variables:` → `****` → `Prompt:`; `[c] copy` copies the template only</small> |
| <small>Template test-drive</small> | <small>Press `[t] test` on a template result or run `test` to fill each `{$VAR}` interactively and run the filled prompt in one call (`template:test-drive`)</small> |
| <small>Cut-off guard</small> | <small>A `max_tokens` / `length` stop or a missing `<Instructions>` block fails fast with `TEMPLATE_INCOMPLETE` and the notebook's message, instead of a half template</small> |

Square-bracket placeholders such as `[Your Name]` are left for a person to fill,
as in the notebook. Leave out the `[A, B]` list and Claude chooses the variables
itself; rarely more than two or three.

Two differences from the notebook are deliberate:

- The function-calling example is removed from the few-shot text. Its
  pre-tool-use XML call format is obsolete and roughly doubled the token cost.
- The model is the console's active provider rather than a pinned
  `claude-sonnet-4-6`. The Metaprompt is written for Claude; other providers
  run it, but their template quality is unverified.

The route always uses the DEEP provider scope, because the few-shot prompt plus
up to 4,096 output tokens is beyond the INTERACTIVE latency budget. Templates
are saved in recent runs and `[r]` reruns them as templates.

---

<a id="coding-brief"></a>

## 05 — Coding Brief: the draft comes first <img src="https://img.shields.io/badge/CODING%20BRIEF-8B5CF6?style=flat-square&labelColor=0D1117" alt="Coding Brief" />

Ask for a Coding Brief with `brief <idea>`. Every brief follows Coding
Brief Standard v3.0 (currently a draft; see `docs/CODING_BRIEF_STANDARD.md`)
and always uses the same order:

```markdown
## GOAL
## CONTEXT
## SCOPE
## STACK
## OUT OF SCOPE
## DONE WHEN
## ASSUMPTIONS
## REPORT
```

GOAL is one sentence of 40 words or fewer. CONTEXT names a real path, a filled
`New project: <dir>`, or an `Explore first:` note. SCOPE lists at least two
concrete items. STACK includes every technology you mentioned. OUT OF SCOPE
says what should not be done. DONE WHEN has to be something you can actually
run or check, like a command or a test name. ASSUMPTIONS lists every choice
MyPrompt made on your behalf, one readable line each. REPORT is fixed text that
the engine appends itself, so the model never writes it.

Behind the scenes the model works on a tight budget: 1,200 tokens (a token is
roughly a piece of a word) at a temperature of 0.3, a setting that keeps its
word choices conservative. The model sees only `RAW IDEA: "..."`, and optimizer
settings never leak into the brief. It gets two provider calls at most. The
first writes the brief, and if that draft fails validation, exactly one repair
attempt follows. While the repair runs, the console shows
`Correcting the Coding Brief against the validator...`.

```mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart TD
    A["RAW IDEA"]
    B{"outputKind / taskType"}
    P["PROMPT TEMPLATE<br/>Anthropic Metaprompt"]
    Q["CLAUDE-FIRST LLM<br/>4096 tokens · temp 0 · no system prompt"]
    R["extract_prompt · extract_variables<br/>or fail fast: TEMPLATE_INCOMPLETE"]
    C["CODING BRIEF<br/>7 authored headings + canonical REPORT"]
    D["LLM<br/>1200 tokens · temp 0.3"]
    E["applyCanonicalReport<br/>validate V1–V14"]
    F["VALID BRIEF<br/>+ up to 3 clarification questions"]
    G["ONE REPAIR CALL"]
    H{"VALID?"}
    I["DEGRADED<br/>parse_failed / invalid_brief"]
    J["SUPER PROMPT<br/>template context + strategy hints"]
    K["LLM<br/>INTERACTIVE 900/0.4<br/>DEEP 2200/0.7"]
    L["6-HEADING PARSER"]
    M["TRANSFORM<br/>deterministic compiler"]
    N["NO LLM CALL"]

    A --> B
    B -->|PROMPT_TEMPLATE · console default| P --> Q --> R
    B -->|CODING_BRIEF or CODING| C --> D --> E
    E -->|valid| F
    E -->|invalid| G --> H
    H -->|yes| F
    H -->|no| I
    B -->|SUPER_PROMPT| J --> K --> L
    A -->|transform command| M --> N

    classDef input fill:#111827,stroke:#22D3EE,color:#E6FFFB,stroke-width:2px;
    classDef brief fill:#1F1735,stroke:#A78BFA,color:#F5F3FF,stroke-width:2px;
    classDef verify fill:#0F2E2A,stroke:#2DD4BF,color:#ECFDF5,stroke-width:2px;
    classDef warn fill:#33230B,stroke:#FBBF24,color:#FFF7ED,stroke-width:2px;
    classDef fail fill:#35151B,stroke:#FB7185,color:#FFF1F2,stroke-width:2px;
    classDef transform fill:#172554,stroke:#60A5FA,color:#EFF6FF,stroke-width:2px;

    class A,B input;
    class C,D,J,K,L,P,Q brief;
    class R verify;
    class E,F,H verify;
    class G warn;
    class I fail;
    class M,N transform;
```

`lib/optimizer/engine.ts` honours the requested `outputKind`: the console sends
`PROMPT_TEMPLATE` for plain text and `template`, `CODING_BRIEF` for `brief`, and
`SUPER_PROMPT` for `super`. Without an explicit kind it picks `CODING_BRIEF`
when `taskType = CODING` and `SUPER_PROMPT` otherwise. The `transform` command
bypasses the optimizer engine entirely.

The whole flow rests on six principles, which is why it opens with an attempt
to be useful instead of an interrogation:

```text
P1  Carry forward what the operator stated.
P2  When a choice is required, propose the conventional option.
P3  Make each proposal explicit and readable by a non-programmer.
P4  Do not propose code that already exists.
P5  Ask questions only to refine an already complete brief.
P6  When ambiguity remains, choose one interpretation and expose alternatives.
```

<a id="repo-context"></a>

### Repository-Scoped Context Workspace

MyPrompt can attach to any local repository on disk so briefs, super prompts,
and templates automatically carry real project facts instead of guessing:

- **Attach anywhere**: pass `--repo <path>`, `--repo=<path>`, a directory
  argument, or `SENTRA_DESKTOP_CWD` at launch, or switch repositories live
  inside the console with `repo <path>`, `cd <path>`, `repo pick` (OS folder
  picker), `repo clear`, and `context [refresh]`.
- **Prompt indicator**: when attached, the prompt updates from
  `sentra ~/myprompt $` to `sentra ~/<repoName> $`, and `send claude` opens
  Claude CLI directly inside that repository.
- **Read-only deep scanner** (`lib/optimizer/repo-context-deep.ts`): reads a
  depth-2 directory tree (skipping `node_modules`, `.git`, `.next`, `dist`,
  `dist-electron`, `build`, `coverage`, `.venv`, and caches), git branch and
  dirty-file count, detected stack and runnable scripts, and bounded excerpts
  from `README.md`, `AGENTS.md`, `CLAUDE.md`, `.agents/CONTEXT.md`, and
  `.agents/HANDOFF.md`.
- **Redaction & freshness**: API tokens and secrets (`sk-ant-*`, `sk-or-v1-*`,
  `sk-*`, `gh[pousr]_*`, `AKIA*`, JWTs) are redacted before leaving disk, and a
  SHA-256 fingerprint across manifests and `.git/HEAD` / `.git/index` refreshes
  cached context automatically when the repo changes (3,600-char budget).
- **Cross-route injection with clean validation**:
  `VERIFIED REPOSITORY CONTEXT (from disk):` is injected into `CODING_BRIEF`,
  `SUPER_PROMPT`, and `PROMPT_TEMPLATE`, while `validationOptions.rawRequest`
  stays isolated so Coding Brief rules V10 and V14 validate only what you
  typed. Relative `@<path>` references (`brief @./src ...`) also resolve against
  the attached repository (`lib/optimizer/repo-context.ts`).

---

<a id="validator"></a>

## 06 — Checked by a validator <img src="https://img.shields.io/badge/VALIDATOR-14B8A6?style=flat-square&labelColor=0D1117" alt="Validator" />

Every Coding Brief goes through a validator defined in
`lib/prompt-quality/contract.ts`. Fourteen rules, V1 to V14, check that
headings are present, in order, and free of duplicates (V1); that no section is
empty (V2); that GOAL stays within 40 words (V3); that CONTEXT is usable (V4);
that SCOPE has at least two items (V5); that DONE WHEN is verifiable (V6) and
not vague filler like "works well" (V7); that REPORT matches the canonical text
exactly (V8); that optimizer labels such as `Target LLM:` don't slip in (V9);
that every technology you named appears in STACK (V10); that a thin brief gets
flagged when CONTEXT and DONE WHEN are both deferred (V11); that placeholders
don't just parrot the instruction (V12); that a greenfield brief has no
leftover `[TODO: ...]` items (V13); and that ASSUMPTIONS appears whenever the
system made proposals (V14).

Each brief then gets a verdict. `complete` means it passed cleanly. `thin`
means it is valid but still waiting on both working context and a way to verify
it. `degraded` means the output couldn't be parsed (`parse_failed`) or broke the
rules (`invalid_brief`). If a later refinement goes sideways, your last valid
brief stays on screen.

---

<a id="clarification"></a>

## 07 — Questions come last <img src="https://img.shields.io/badge/REFINE-F59E0B?style=flat-square&labelColor=0D1117" alt="Refine" />

Once a valid brief exists, MyPrompt may offer one clarification round of up to
three questions. They are picked mechanically, with no extra LLM call, in this
priority order: CONTEXT still marked `Explore first:`, DONE WHEN still marked
`Propose a check first:`, any `[TODO: ...]` items in SCOPE, and then
ASSUMPTIONS.

```text
type an answer  → apply the answer
press Enter     → keep the proposal
type skip       → end clarification
```

If you leave every answer blank, the round costs zero extra provider calls.
When you do answer, the refinement receives the RAW IDEA, the PREVIOUS BRIEF,
and your ANSWERS FROM THE USER. It changes only what you answered, carries your
words verbatim, and removes the assumptions you resolved. Rerunning a refined
brief reuses the same answers, so you never repeat yourself.

---

<a id="super-prompt"></a>

## 08 — Super Prompt <img src="https://img.shields.io/badge/SUPER%20PROMPT-22D3EE?style=flat-square&labelColor=0D1117" alt="Super Prompt" />

For general prompt engineering, `super <idea>` builds a Super Prompt under six
anchors: ROLE, TASK, CONTEXT, APPROACH (optional), CONSTRAINTS, and OUTPUT
FORMAT. You choose the lane with `lane interactive` or `lane deep`.

INTERACTIVE handles everyday work at 900 tokens and temperature 0.4. If the
result gets cut off or won't parse, it gets one recovery run at 2,200 tokens.
DEEP goes bigger, with 2,200 tokens at temperature 0.7, a looser setting that
leaves room for richer phrasing. DEEP can also pull in relevant templates using
embeddings and cosine similarity (a mathematical way of measuring how close two
texts are in meaning), and it falls back to keyword matching if that retrieval
fails. DEEP skips the INTERACTIVE recovery step.

Write in Indonesian and the content comes back in Indonesian, while the heading
anchors stay in English so the parser can always find them.

---

<a id="transform"></a>

## 09 — Transform <img src="https://img.shields.io/badge/TRANSFORM-5B8CFF?style=flat-square&labelColor=0D1117" alt="Transform" />

`transform <text>` is the odd one out on purpose, because it never calls an
LLM. It is a pure string-building path that detects your intent (translation,
summarization, analysis, comparison, debugging, explanation, generation, or
general), selects a profile, applies a mode and an effort budget, and compiles
a deterministic scaffold. Deterministic means the same input always produces
the same output.

| <small>Profile</small> | <small>Output shape</small> |
| --- | --- |
| <small>default</small> | <small>XML-style sections for Claude-like targets, Markdown sections otherwise</small> |
| <small>claude</small> | <small>`<instructions>` · `<context>` · `<task>` · `<constraints>` · `<output_format>`</small> |
| <small>codex</small> | <small>`# Task` · `## Repository context` · `## Constraints` · `## Acceptance criteria` · `## Verification`</small> |
| <small>gemini</small> | <small>`## System instruction` · `## Context` · `## Task` · `## Constraints` · `## Output schema`</small> |
| <small>grok</small> | <small>`## Objective` · `## Context` · `## Evidence and uncertainty` · `## Constraints` · `## Output`</small> |

Effort runs from low to max, with ceilings of 700, 1,200, 1,800, 2,600, and
3,200 tokens for `low`, `medium`, `high`, `xhigh`, and `max`. The top two
levels also require every deliverable to appear exactly once. In the current
console, Transform is pinned to `claude-sonnet`, `professional` mode, the
Indonesian (`id`) locale, and the `general` target.

---

<a id="evaluator"></a>

## 10 — Evaluator <img src="https://img.shields.io/badge/EVALUATOR-F59E0B?style=flat-square&labelColor=0D1117" alt="Evaluator" />

`/evaluate <text>` puts an LLM in the judge's chair. It scores structure,
clarity, completeness, and specificity from 0 to 10, weighted 0.25 each by
default. You can adjust the weights with `EVAL_WEIGHT_STRUCTURE`,
`EVAL_WEIGHT_CLARITY`, `EVAL_WEIGHT_COMPLETENESS`, and
`EVAL_WEIGHT_SPECIFICITY`.

The final score is rounded to one decimal and maps to Exceptional (9 and up),
Good (7 and up), Adequate (5 and up), Below Average (3 and up), or Poor. If the
judge returns JSON that can't be read, you get `EVALUATION_PARSE_FAILED`
instead of a made-up number.

---

<a id="providers"></a>

## 11 — Claude first, other providers welcome <img src="https://img.shields.io/badge/PROVIDERS-D97757?style=flat-square&labelColor=0D1117" alt="Providers" />

MyPrompt is tuned for Claude. The default Prompt Template route runs
Anthropic's Metaprompt, which was written for Claude; the `claude` transform
profile emits the XML-tagged sections Claude follows best; and Claude is the
provider picked first whenever an Anthropic key (or opt-in Claude Code CLI
session) is loaded. Load `ANTHROPIC_API_KEY` (or run `key CLAUDE <apiKey>` in
the console, or `provider claude-cli`) and everything runs on Claude.

Seven adapters share one contract (`generate`, `generateStream`, and
`validateApiKey`), so the other providers keep working when you want them:

| <small>Provider code</small> | <small>Adapter</small> | <small>Default model</small> | <small>Credential / enablement</small> |
| --- | --- | --- | --- |
| <small>`CLAUDE`</small> | <small>Anthropic</small> | <small>`claude-sonnet-5-5`</small> | <small>`ANTHROPIC_API_KEY` (override: `ANTHROPIC_MODEL`)</small> |
| <small>`CLAUDE_CLI`</small> | <small>Claude Code CLI (`claude -p`)</small> | <small>`sonnet`</small> | <small>`SENTRA_CLAUDE_CLI=1` or `provider claude-cli` (override: `CLAUDE_CLI_MODEL`)</small> |
| <small>`OPENAI`</small> | <small>OpenAI</small> | <small>`gpt-4o`</small> | <small>`OPENAI_API_KEY`</small> |
| <small>`GROK`</small> | <small>OpenAI-compatible xAI</small> | <small>`grok-3-fast`</small> | <small>`XAI_API_KEY`</small> |
| <small>`MISTRAL`</small> | <small>Mistral</small> | <small>`mistral-large-latest`</small> | <small>`MISTRAL_API_KEY`</small> |
| <small>`QWEN`</small> | <small>OpenAI-compatible Qwen</small> | <small>`qwen-plus`</small> | <small>`QWEN_API_KEY`</small> |
| <small>`LOCAL`</small> | <small>Ollama `/api/chat`</small> | <small>`llama3`</small> | <small>no key required</small> |

Without a signed-in session, MyPrompt respects `SENTRA_DESKTOP_PROVIDER` (or
`provider <name>`) when configured, and otherwise picks a guest provider in
this order: **Anthropic (`CLAUDE`)**, **Claude Code CLI (`CLAUDE_CLI`)**, xAI
(`GROK`), OpenAI (`OPENAI`), Mistral (`MISTRAL`), Qwen (`QWEN`). When a
request names a provider whose key is missing, it falls back to Claude if
available, then OpenAI, then any configured provider. If none is available, it
shows a provider-missing state. OpenAI-compatible routes accept model and
base-URL overrides, resolved per lane first, then per scope, then globally.
When a route sends no system prompt (the Prompt Template route), every adapter
omits the system message instead of sending it blank.

> [!NOTE]
> The Prompt Template route uses temperature 0 per the Metaprompt notebook, and
> `AnthropicProvider` (`lib/llm/providers/anthropic.ts`) automatically omits the
> deprecated `temperature` parameter on Claude 4.7+/5.x models (including the
> default `claude-sonnet-5-5`). You can switch providers or models live with
> `provider <name>` and `model <name|default>`, or via `ANTHROPIC_MODEL`,
> `CLAUDE_CLI_MODEL`, and `OPENAI_MODEL`.

When something fails, the error lands in a clear class: `PROVIDER_AUTH`,
`RATE_LIMIT`, `NETWORK`, `TIMEOUT`, `UPSTREAM`, `QUOTA_EXCEEDED`,
`MODEL_ACCESS`, `TEMPLATE_INCOMPLETE` (a cut-off or unparseable Metaprompt
response), or `UNKNOWN`.

---

<a id="desktop-console"></a>

## 12 — One window, one prompt <img src="https://img.shields.io/badge/CONSOLE-8B5CF6?style=flat-square&labelColor=0D1117" alt="Console" />

The whole interface is a single terminal-style transcript at the
`sentra ~/myprompt $` prompt (changing dynamically to `sentra ~/<repo> $` when a
local repository is attached), with no forms and no menus. You can also summon
or focus the window from anywhere using the global shortcut
(`CommandOrControl+Alt+P` by default, configurable via `hotkey`).

| <small>Command</small> | <small>Function</small> |
| --- | --- |
| <small>`<task>` (plain text)</small> | <small>Build a prompt template with the Metaprompt</small> |
| <small>`template [VARS] <task>`</small> | <small>Same, explicitly; `[A, B]` fixes the variable names</small> |
| <small>`brief <text>`</small> | <small>Build a Coding Brief</small> |
| <small>`super <text>`</small> | <small>Build a Super Prompt</small> |
| <small>`transform <text>`</small> | <small>Build a deterministic scaffold</small> |
| <small>`repo [path\|pick\|clear]`</small> | <small>Attach, pick via OS dialog, inspect, or detach a local repository</small> |
| <small>`cd <path>`</small> | <small>Attach a local repository directory as active context</small> |
| <small>`context [refresh]`</small> | <small>Show or refresh the active repository context</small> |
| <small>`lane <interactive\|deep>`</small> | <small>Select optimizer lane</small> |
| <small>`profile <default\|claude\|codex\|gemini\|grok>`</small> | <small>Select transform profile</small> |
| <small>`effort <low\|medium\|high\|xhigh\|max>`</small> | <small>Select transform effort</small> |
| <small>`log`</small> | <small>Show recent runs and saved benchmarks</small> |
| <small>`key <PROVIDER> <apiKey>` · `key delete <PROVIDER>`</small> | <small>Save, inspect, or delete local/account provider keys</small> |
| <small>`provider <claude\|claude-cli\|openai\|grok\|mistral\|qwen>`</small> | <small>Switch active desktop provider</small> |
| <small>`model <name\|default>`</small> | <small>Set or reset the active provider's model override</small> |
| <small>`hotkey <accelerator>`</small> | <small>Set global summon shortcut (default `Ctrl+Alt+P`)</small> |
| <small>`test`</small> | <small>Test-drive the latest prompt template with sample values</small> |
| <small>`send [claude] [dir]`</small> | <small>Export latest output to `.md` or open it in Claude CLI</small> |
| <small>`stat`</small> | <small>Show one-time desktop process telemetry</small> |
| <small>`mode`</small> | <small>Show active mode, lane, profile, effort, and output</small> |
| <small>`copy` · `clear` · `help` · `quit`</small> | <small>Copy the latest result · clear · list commands · close</small> |

Slash commands cover the rest:

```text
/help
/evaluate <text>
/library
/library search <query>
/library save
/draft save
/recent
/benchmark list
/benchmark save
/benchmark run <id>
/provider
/usage
/subscription upgrade <tier> <interval>
```

Library, usage, and subscription need a signed-in account. Local provider keys,
model/provider overrides, repo context, test-drive, and artifact export all work
in Guest Mode. After each result, single keys do the work: `[c]` copy, `[t]`
test (on Prompt Templates), `[l]` library, `[d]` draft, `[b]` benchmark, `[r]`
rerun, `[e]` evaluate. On benchmark rows, `[b]` runs the benchmark.

It looks the part too. Everything is set in JetBrains Mono at 11px with a 1.45
line height, and hierarchy comes from color, spacing, and alignment instead of
bigger type. The first launch opens at 112 columns by 28 rows (~768×495 px),
measured against the real character cell with an 80 × 20 minimum floor, and the
app remembers whatever size you pick after that (window-state format
`version: 9`). On Windows the surface stays opaque so ClearType text stays
crisp.

<details>
<summary>Full console visual tokens</summary>

| <small>Aspect</small> | <small>Value</small> |
| --- | --- |
| <small>Font</small> | <small>JetBrains Mono 400 / 500 / 600 / 700</small> |
| <small>Body weight</small> | <small>500</small> |
| <small>Strong weight</small> | <small>700</small> |
| <small>Size</small> | <small>11px</small> |
| <small>Line height</small> | <small>1.45</small> |
| <small>Window/app</small> | <small>`#16191d`</small> |
| <small>Chrome</small> | <small>`#111316`</small> |
| <small>Primary text</small> | <small>`#c5cad3`</small> |
| <small>Strong text</small> | <small>`#ffffff`</small> |
| <small>Dim text</small> | <small>`#8a929e`</small> |
| <small>Prompt/success</small> | <small>`#89ca78`</small> |
| <small>Warning</small> | <small>`#d19a66`</small> |
| <small>Error</small> | <small>`#ef596f`</small> |
| <small>Path</small> | <small>`#61afef`</small> |
| <small>Heading</small> | <small>`#d55fde`</small> |
| <small>Accent</small> | <small>`#2bbac5`</small> |
| <small>Yellow</small> | <small>`#e5c07b`</small> |

</details>

---

<a id="architecture"></a>

## 13 — Under the hood <img src="https://img.shields.io/badge/ARCHITECTURE-5B8CFF?style=flat-square&labelColor=0D1117" alt="Architecture" />

```mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart LR
    R["Renderer<br/>terminal console"]
    P["Preload<br/>window.sentraDesktop"]
    I["IPC Main<br/>desktop:command + optimize:*"]
    O["lib/optimizer<br/>template · brief · super"]
    T["lib/transform<br/>compiler profiles"]
    E["lib/evaluator"]
    Q["lib/prompt-quality<br/>validator + clarification"]
    L["lib/llm<br/>registry + adapters"]
    W["workspace-store<br/>JSON in userData"]
    D[("PostgreSQL via Prisma<br/>account features")]

    R --> P --> I
    I --> O
    I --> T
    I --> E
    O --> Q
    O --> L
    E --> L
    I --> W
    I --> D

    classDef renderer fill:#082F49,stroke:#22D3EE,color:#ECFEFF,stroke-width:2px;
    classDef boundary fill:#3A2507,stroke:#FBBF24,color:#FFFBEB,stroke-width:2px;
    classDef engine fill:#2E1065,stroke:#A78BFA,color:#F5F3FF,stroke-width:2px;
    classDef verify fill:#0F2E2A,stroke:#2DD4BF,color:#ECFDF5,stroke-width:2px;
    classDef data fill:#172554,stroke:#60A5FA,color:#EFF6FF,stroke-width:2px;

    class R renderer;
    class P,I boundary;
    class O,T,E,L engine;
    class Q verify;
    class W,D data;
```

The renderer, which is the part of the app you see, never imports `lib/` and
never sees your provider secrets. It talks to the Electron main process through
a narrow bridge called `window.sentraDesktop`, with `contextIsolation: true`
and `nodeIntegration: false`.

Requests travel through the `desktop:command` channel:

```text
transform:run
optimize:run
evaluate:run
help:show
library:* (list · search · save · get)
draft:* (list · save · get)
recent:list
benchmark:* (list · save · run)
templates:list
provider:* (list · save · delete)
config:* (get · set-model · set-provider · set-hotkey)
template:test-drive
artifact:dispatch
repo:* (attach · status · context · clear · pick)
usage:summary
subscription:upgrade
```

Separate IPC families handle `workspace:*`, `app:get-shell-state`,
`system:stats`, `window:*`, and `auth:*`. `optimize:run` replies instantly with
a request ID, streams progress (preparing, waiting, streaming) through
`optimize:status` and `optimize:chunk`, and finishes with `optimize:done` or
`optimize:error`. Global hotkey activation sends `window:summoned` to focus the
console input (auto-disabled in `--smoke` and `NODE_ENV=test`).

### Where your data lives

Guest work is local-first and needs no PostgreSQL. Everything sits in
Electron's `userData` folder:

| <small>File / Folder</small> | <small>Purpose</small> |
| --- | --- |
| <small>`sentra-desktop-config.json`</small> | <small>Local provider/model overrides, global hotkey, and guest API keys encrypted with Electron `safeStorage` (Windows DPAPI)</small> |
| <small>`sentra-desktop-workspace.json`</small> | <small>Drafts, recent runs, refinements, benchmarks (shared serialized store)</small> |
| <small>`session.json`</small> | <small>Signed-in Supabase session</small> |
| <small>`sentra-desktop-window-state.json`</small> | <small>Window position, dimensions, state version (`version: 9`)</small> |
| <small>`exports/`</small> | <small>Default destination for timestamped `.md` artifacts written by `send`</small> |

Each config and workspace write goes to a temporary file that is then renamed
into place, so a crash can't leave a half-written file behind. Writes are
serialized, and every read and write is checked with Zod, a schema-validation
library. Zod also guards `OptimizeRequest`, `EvaluateRequest`,
`TransformRequest`, template payloads, and the new config, test-drive,
artifact-dispatch, and repository IPC payloads.

Sign in, and PostgreSQL through Prisma runs the account side: user resolution,
tier and quota checks, model-access checks, the prompt library, stored provider
keys encrypted with AES-256-GCM, usage summaries, and subscriptions. The data
model covers `User`, `UserApiKey`, `Prompt`, `Evaluation`, `PromptTemplate`,
`Subscription`, `Payment`, `UsageRecord`, `FeatureFlag`, `RateLimitCounter`,
and `EmailJob` (`CLAUDE_CLI` runs map to `CLAUDE` when saved to `Prompt`). All
of these checks run in the main process, never in the renderer. `.env` and
`.env.local` are gitignored, and provider keys are never logged.

---

<a id="quality"></a>

## 14 — Tested in a real window <img src="https://img.shields.io/badge/VERIFIED-14B8A6?style=flat-square&labelColor=0D1117" alt="Verified" />

The acceptance snapshot from 23 September 2026 verified 191 Vitest tests and
the initial Electron harness; on 13 October 2026 Metaprompt + Claude-first
landed with 211–215 tests and the 112 × 28 grid upgrade.

As of **1 December 2026** (Track 1 & 2, Encrypted Local Vault, Claude CLI,
Template Test-Drive, Artifact Dispatch, and Repository-Scoped Context
Workspace), the full capsule gate passed cleanly:

- `pnpm verify:structure`, `pnpm lint` (ESLint, 0 errors), `pnpm typecheck`
  (`tsc --noEmit` + desktop `tsconfig.desktop.json`), `pnpm pretest`
  (`optimizer:acceptance --dry-run`), and `pnpm deploy:dry-run` all exited 0.
- Full Vitest suite: **28 test files / 239 tests passed**.
- Isolated Electron `--smoke` exited 0, and **5 Playwright Electron end-to-end
  tests** (`e2e/transform.e2e.spec.ts`) passed in an actual desktop window
  verifying compiler profiles, overflow containment, provider-call isolation,
  the 112 × 28 first-launch grid (with 80 × 20 floor), and mechanical visual-token
  checks against the terminal reference.

> [!IMPORTANT]
> These counts are a dated snapshot. The test count will change as the project
> grows.

## 15 — How MyPrompt compares ![Compare](https://img.shields.io/badge/COMPARE-5B8CFF?style=flat-square&labelColor=0D1117)

MyPrompt sits at one specific point in the prompt engineering toolchain: before a
model generates the first line of code. The tools below often come up in the same
conversation, but most of them solve a different problem. Read this as a
positioning map, not a ranking.

| <small>Dimension</small> | <small>MyPrompt</small> | <small>DSPy / TextGrad</small> | <small>Promptfoo</small> | <small>Langfuse / Arize</small> | <small>PromptBase / template libraries</small> |
| --- | --- | --- | --- | --- | --- |
| <small>Primary category</small> | <small>Authoring workspace: raw idea → validated brief</small> | <small>Programmatic optimization of prompts and model weights</small> | <small>Pre-deployment testing, evals, and red teaming</small> | <small>Production observability and tracing</small> | <small>Template library and marketplace</small> |
| <small>Primary user</small> | <small>Solo architects, AI engineers, and developers briefing coding agents</small> | <small>ML researchers and advanced LLM developers</small> | <small>Developers, QA, and security engineers</small> | <small>Platform and operations teams</small> | <small>Non-technical users and content creators</small> |
| <small>Interface</small> | <small>Terminal-style Electron desktop console</small> | <small>Python library</small> | <small>CLI plus a local web viewer</small> | <small>Web dashboard, managed cloud or self-hosted</small> | <small>Web marketplace</small> |
| <small>Input → output</small> | <small>Raw task → Claude prompt template (Metaprompt), Coding Brief, Super Prompt, or deterministic scaffold</small> | <small>Program + metric + training inputs → optimized prompts and/or fine-tuned weights</small> | <small>Prompts + test cases + assertions → pass/fail matrix</small> | <small>Application traces → latency, cost, and quality telemetry</small> | <small>Search → reusable prompt template</small> |
| <small>Setup overhead</small> | <small>Low: install and add one provider key (Transform needs none)</small> | <small>Medium to high: define a program, a metric, and training examples</small> | <small>Medium: YAML configuration and assertions</small> | <small>High for self-hosted Langfuse (Postgres, ClickHouse, Redis, object storage); lower on the managed cloud</small> | <small>Low: copy and paste</small> |
| <small>Core strength</small> | <small>A complete, validator-checked brief on the first pass; questions only to refine</small> | <small>Systematic, metric-driven optimization</small> | <small>Regression detection and red teaming in CI</small> | <small>Cost, latency, and trace visibility in production</small> | <small>A wide range of ready-made general templates</small> |
| <small>Limitation</small> | <small>No dataset-driven or statistical evaluation suite yet</small> | <small>Heavy for ad-hoc, day-to-day tasks</small> | <small>Tests prompts you already have; authoring is not its focus</small> | <small>Not an authoring tool</small> | <small>Generic templates, not tied to a codebase or validated against a contract</small> |

### Where MyPrompt is different

**Claude-first, with Anthropic's own method.** The default route runs
Anthropic's Metaprompt word for word, called the way the notebook calls it, so a
plain task becomes a reusable Claude prompt template in one provider call.
Claude is picked first whenever its key is loaded.

**Validator-backed structure instead of optimization loops.** Rather than improving
a prompt through many model calls, MyPrompt fixes the structure up front. Every
Coding Brief uses the same eight headings (GOAL, CONTEXT, SCOPE, STACK, OUT OF
SCOPE, DONE WHEN, ASSUMPTIONS, REPORT) and is checked by validator rules V1–V14.
Generation is capped at two provider calls: one draft and, only if it fails
validation, one repair.

**One window, no context switching.** The whole interface is a single
terminal-style transcript with no forms and no menus. Type an idea, get a
validated artifact, and copy it straight into your coding agent.

**Coding Briefs built for coding and architecture work.** The `brief` route is not
a generic generator for SEO articles or marketing email. It is designed to give a coding assistant the
context, scope, stack, and runnable done criteria it needs, so the assistant has
less room to ignore the system's architecture or invent code that doesn't fit.

### Proposed evaluation metrics (not yet measured)

The metrics below define how MyPrompt's effect on coding agents could be measured.
They are hypotheses to test, not results. No comparative benchmark has been run
yet, so no figures should be quoted until one has. The harness in
[section 14](#14--tested-in-a-real-window-) measures speed and output size only.

| <small>Metric</small> | <small>What it measures</small> | <small>Hypothesis to test</small> |
| --- | --- | --- |
| <small>First-run pass rate</small> | <small>Share of tasks whose unit tests pass on the agent's first attempt</small> | <small>Structured briefs raise the first-run pass rate over unstructured prompts, especially on edge cases</small> |
| <small>Hallucinated APIs</small> | <small>Imports or methods that do not exist or are deprecated</small> | <small>An explicit STACK and SCOPE reduce invented or deprecated APIs</small> |
| <small>Debugging loops</small> | <small>Fix-and-retry rounds and total tokens needed to reach a passing result</small> | <small>Fewer debugging rounds outweigh the cost of generating the brief</small> |
| <small>Architectural adherence</small> | <small>Whether output respects stated boundaries and separation of concerns</small> | <small>OUT OF SCOPE and CONTEXT keep changes inside the intended structure</small> |

A fair run uses the same tasks, the same model, and the same settings for both
arms, an unstructured prompt versus a MyPrompt brief, and repeats each task enough
times to show variance.

MyPrompt doesn't compete with Langfuse, which watches production traffic, or with
Promptfoo, which tests prompts you already have. It works earlier, as the
**authoring gateway**: the tool on the developer's desk before a model writes the
first line of code.

> [!NOTE]
> Descriptions of third-party tools reflect their public documentation as of
> September 2026 and may change.

---

<a id="standalone"></a>

## 16 — Built to stand on its own <img src="https://img.shields.io/badge/SAFRS-F59E0B?style=flat-square&labelColor=0D1117" alt="SAFRS" />

MyPrompt is a standalone SAFRS capsule under R2 review. It can be developed
inside a monorepo, but it has to install, lint, typecheck, test, build, run,
and complete a deploy dry run by itself. `pnpm verify:structure` guards that
boundary, and `pnpm verify:extraction` proves that a fresh copy works in
isolation. Live database migrations, provider-side actions, payments, real
email delivery, and production packaging sit outside normal capsule
verification.

Its current folder is `tools/prompt` and lifecycle contract ID is `tools/prompt`.
The enclosing framework excludes it from its pnpm workspace; installs and commands use the local manifest, lockfile, Prisma schema, source, and tests.
Optional framework discovery supports `pnpm project:status tools/prompt` and `pnpm project:verify tools/prompt` from the framework root; those commands are not required for local operation.
The lifecycle `run` is the built Electron app with `--smoke`, while `pnpm start` rebuilds and opens the interactive app. Provider inference, payment, and database mutations are outside offline verification.

Code is published only to its own repository:

```text
tools/prompt
        ↓
git subtree split
        ↓
capsule-only history
        ↓
credential / boundary scan
        ↓
project-specific push
        ↓
gaffercode/Myprompt
```

Before a split goes out, the scan checks for committed `.env` files other than
`.env.example`, strings shaped like API keys, and paths outside the capsule. A
pre-push guard in the development repository also blocks capsule ranges from
reaching the wrong remote without explicit operator authorization.

---

<a id="development"></a>

## 17 — Development commands <img src="https://img.shields.io/badge/DEVELOPMENT-5B8CFF?style=flat-square&labelColor=0D1117" alt="Development" />

```bash
# Run
pnpm start
pnpm dev
pnpm desktop:dev

# Build
pnpm build
pnpm desktop:build

# Test
pnpm test
pnpm test:desktop
pnpm test:watch
pnpm test:coverage
pnpm test:e2e
pnpm desktop:smoke

# Quality
pnpm lint
pnpm typecheck
pnpm verify
pnpm verify:structure
pnpm verify:extraction
pnpm deploy:dry-run

# Acceptance
pnpm optimizer:acceptance
pnpm desktop:benchmark

# Database
pnpm db:generate
pnpm db:migrate
pnpm db:migrate:deploy
pnpm db:migrate:resolve:init
pnpm db:migrate:apply
pnpm db:seed
```

> [!WARNING]
> `db:seed` points to `prisma/seed.ts`, which does not exist yet. Treat it as a
> known gap until the seed file or script contract is fixed.

### Environment

Configure only what your current workflow needs.

```text
# LLM providers
OPENAI_API_KEY
OPENAI_BASE_URL
OPENAI_MODEL
ANTHROPIC_API_KEY
ANTHROPIC_MODEL
SENTRA_CLAUDE_CLI
CLAUDE_CLI_MODEL
SENTRA_CLAUDE_CLI_BIN
XAI_API_KEY
MISTRAL_API_KEY
QWEN_API_KEY
OLLAMA_MODEL
LOCAL_MODEL
# Optional scoped OpenAI overrides:
# OPTIMIZER_OPENAI_*, OPTIMIZER_INTERACTIVE_OPENAI_*, OPTIMIZER_DEEP_OPENAI_*, EVALUATOR_OPENAI_*

# Evaluator weights (defaults: 0.25 each)
EVAL_WEIGHT_STRUCTURE
EVAL_WEIGHT_CLARITY
EVAL_WEIGHT_COMPLETENESS
EVAL_WEIGHT_SPECIFICITY

# Database and encryption
DATABASE_URL
DIRECT_URL
ENCRYPTION_KEY

# Supabase
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY

# Optional services
RESEND_API_KEY
RESEND_FROM_EMAIL
XENDIT_SECRET_KEY
XENDIT_CALLBACK_TOKEN
NEXT_PUBLIC_SENTRY_DSN
NEXT_PUBLIC_APP_URL

# Desktop runtime
SENTRA_DESKTOP_DEBUG
SENTRA_DESKTOP_SMOKE
SENTRA_DESKTOP_USER_DATA
SENTRA_DESKTOP_PROVIDER
SENTRA_DESKTOP_CWD
```

---

<a id="contributing"></a>

## 18 — Contributor map <img src="https://img.shields.io/badge/CONTRIBUTOR-22D3EE?style=flat-square&labelColor=0D1117" alt="Contributor" />

If you're changing prompt behavior, start with the contract and check both
`docs/CODING_BRIEF_STANDARD.md` and `lib/prompt-quality/contract.ts` before
touching semantics. Before widening an interface, check whether the existing
contract can be extended without weakening the standalone boundary.

```text
Myprompt/
├── desktop/          bootstrap.ts · main.ts · preload.ts · ipc/ · renderer/
├── lib/              optimizer · prompt-quality · transform · evaluator · llm
│                     templates · embeddings · billing · auth · desktop
│                     supabase · email · db
├── types/            index.ts
├── prisma/           schema.prisma · migrations/
├── data/             templates/
├── docs/             architecture.md · data.md · testing.md · CODING_BRIEF_STANDARD.md
├── __tests__/
├── e2e/
├── scripts/
├── project.contract.json
├── package.json
└── README.md
```

The browser extension described in project history is a separate WXT + React
surface and is not part of the current standalone capsule tree.

| <small>Concern</small> | <small>Primary authority</small> |
| --- | --- |
| <small>Package identity / lifecycle</small> | <small>`package.json`</small> |
| <small>Standalone project contract</small> | <small>`project.contract.json`</small> |
| <small>Coding Brief prose standard</small> | <small>`docs/CODING_BRIEF_STANDARD.md`</small> |
| <small>Coding Brief executable validation</small> | <small>`lib/prompt-quality/contract.ts`</small> |
| <small>Optimizer routing</small> | <small>`lib/optimizer/engine.ts`</small> |
| <small>Metaprompt reference</small> | <small>Anthropic cookbook `misc-metaprompt` (the port must match it)</small> |
| <small>Metaprompt text</small> | <small>`lib/optimizer/metaprompt-text.ts`</small> |
| <small>Prompt Template parsing / VARIABLES</small> | <small>`lib/optimizer/prompt-template-format.ts`</small> |
| <small>Prompt Template test-drive</small> | <small>`lib/optimizer/template-test-drive.ts`</small> |
| <small>Super Prompt parsing</small> | <small>`lib/optimizer/super-prompt-format.ts`</small> |
| <small>Repo context scanning & redaction</small> | <small>`lib/optimizer/repo-context.ts` · `lib/optimizer/repo-context-deep.ts` · `lib/desktop/repo-session.ts`</small> |
| <small>Local encrypted vault & config</small> | <small>`lib/desktop/local-config-store.ts`</small> |
| <small>Artifact export & CLI dispatch</small> | <small>`desktop/ipc/artifact-dispatch.ts`</small> |
| <small>Provider priority (Claude-first)</small> | <small>`desktop/main.ts` · `lib/llm/provider-readiness.ts`</small> |
| <small>Transform behavior</small> | <small>`lib/transform/`</small> |
| <small>Provider adapters (incl. Claude CLI)</small> | <small>`lib/llm/providers/` · `lib/llm/providers/claude-cli.ts`</small> |
| <small>Desktop IPC & contracts</small> | <small>`desktop/ipc/` · `lib/desktop/contracts.ts`</small> |
| <small>Renderer behavior</small> | <small>`desktop/renderer/`</small> |
| <small>Data model</small> | <small>`prisma/schema.prisma`</small> |
| <small>Acceptance harness</small> | <small>`scripts/optimizer-acceptance.ts`</small> |
| <small>Standalone verification</small> | <small>`scripts/verify-structure.mjs` · `scripts/verify-extraction.mjs`</small> |

---

<a id="known-gaps"></a>

## 19 — Still on the to-do list <img src="https://img.shields.io/badge/KNOWN%20GAPS-F43F5E?style=flat-square&labelColor=0D1117" alt="Known Gaps" />

We'd rather tell you up front. These are backlog items, not features.

| <small>Area</small> | <small>Current gap</small> |
| --- | --- |
| <small>IPC validation</small> | <small>Some `auth:*`, `window:set-pos`, and `desktop:toggle-mini` payloads are not yet schema-validated</small> |
| <small>Command envelope</small> | <small>`DesktopCommandEnvelopeSchema` exists but is not invoked</small> |
| <small>Coding Brief docs</small> | <small>V6 runtime behavior is stricter than the prose standard; V4 and V11 scope doesn't fully align between docs and code. The validator is the authority</small> |
| <small>Stale doc reference</small> | <small>`docs/CODING_BRIEF_STANDARD.md` references `docs/PROMPT_QUALITY_STANDARD.md`, which is not in the capsule</small> |
| <small>Benchmark fixture</small> | <small>`deep-architecture-review` routes as a Coding Brief, although its budget was designed for a Super Prompt</small> |
| <small>Metaprompt streaming</small> | <small>A streamed response has no finish reason, so a cut-off stream is caught only by its missing `</Instructions>`</small> |
| <small>Metaprompt `[...]` prefix</small> | <small>A task that itself starts with `[...]` followed by a space is read as a variable list</small> |
| <small>Metaprompt on other providers</small> | <small>Template quality on non-Claude providers is unverified</small> |
| <small>Database seed</small> | <small>`db:seed` references a missing `prisma/seed.ts`</small> |
| <small>Generated Prisma client</small> | <small>Committed to the repo without an explicit reason in the schema output config</small> |
| <small>Legacy web dependencies</small> | <small>Next.js, Radix, Sentry Next.js, Vercel Analytics, and related leftovers remain with no active web surface</small> |

---

<a id="non-goals"></a>

## 20 — What MyPrompt isn't <img src="https://img.shields.io/badge/NON--GOALS-64748B?style=flat-square&labelColor=0D1117" alt="Non Goals" />

MyPrompt isn't a web SaaS, a generic chat client, an autonomous coding agent, a
replacement for repository governance, a hidden-key proxy, a benchmark
leaderboard, or a prompt-quality oracle. It's a focused desktop tool that turns
what you mean into a structured prompt and checks that the result meets its
contract.

---

## Let's connect

<p align="center">
  <a href="https://discord.gg/1511829076313374745"><img src="https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord" /></a>
  <a href="https://linkedin.com/in/dr-ferdi-iskandar-1b620a3b5"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://medium.com/@ferdiiskandarse"><img src="https://img.shields.io/badge/Medium-111111?style=for-the-badge&logo=medium&logoColor=white" alt="Medium" /></a>
  <a href="https://quora.com/profile/drferdiiskadar@gmail.com"><img src="https://img.shields.io/badge/Quora-B92B27?style=for-the-badge&logo=quora&logoColor=white" alt="Quora" /></a>
  <a href="https://reddit.com/user/SixCupaCoffee"><img src="https://img.shields.io/badge/Reddit-FF4500?style=for-the-badge&logo=reddit&logoColor=white" alt="Reddit" /></a>
  <a href="https://tiktok.com/@drferdii"><img src="https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white" alt="TikTok" /></a>
  <a href="https://x.com/ClaudesyI81047"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" alt="X" /></a>
  <a href="mailto:drferdiiskandar@sentrahai.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<div align="center">
<img src="https://i.ibb.co.com/4Z447tNw/myprompt2.png" alt="MyPrompt" width="64" />

### Built by Sentra Artificial Intelligence · dr Ferdi Iskandar (The Gaffer)
**Prompt Engineering · Claude-First · AI-Native Tooling**
<br />

[Sentra Artificial Intelligence](https://sentrahai.com)
·
[Repository](https://github.com/gaffercode/Myprompt)
·
[Wiki](https://github.com/gaffercode/Myprompt/wiki)
·
[Issues](https://github.com/gaffercode/Myprompt/issues)

<br />

<sub>
MyPrompt · <code>sentra-prompt</code> · v0.1.0
</sub>

<br />
<sub><code>TYPE A TASK · GET A CLAUDE PROMPT · VERIFY THE CONTRACT</code></sub>
<br />

<img src="https://img.shields.io/badge/IDEA-22D3EE?style=flat-square&labelColor=0D1117" alt="Idea" />
<img src="https://img.shields.io/badge/STRUCTURE-8B5CF6?style=flat-square&labelColor=0D1117" alt="Structure" />
<img src="https://img.shields.io/badge/VALIDATE-14B8A6?style=flat-square&labelColor=0D1117" alt="Validate" />
<img src="https://img.shields.io/badge/REFINE-F59E0B?style=flat-square&labelColor=0D1117" alt="Refine" />
<img src="https://img.shields.io/badge/READY-F43F5E?style=flat-square&labelColor=0D1117" alt="Ready" />

</div>
