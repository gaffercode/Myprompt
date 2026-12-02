// Sentra Prompt — Claude Code CLI Provider (uses active `claude` subscription via `claude -p`)
import { spawn } from 'node:child_process'

import type { LLMProviderAdapter, ProviderConfig } from '../types'

import { DEFAULT_MODEL_MAP } from '@/lib/constants'
import type { LLMRequest, LLMResponse } from '@/types'

const CLAUDE_CLI_TIMEOUT_MS = 120_000
const CLAUDE_CLI_AUTH_TIMEOUT_MS = 10_000
const CLAUDE_CLI_STRIPPED_ENV_KEYS = new Set(['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN'])

export function buildClaudeCliEnv(baseEnv: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  const cleanEnv: NodeJS.ProcessEnv = { ...baseEnv }
  for (const key of Object.keys(cleanEnv)) {
    if (CLAUDE_CLI_STRIPPED_ENV_KEYS.has(key.toUpperCase())) {
      delete cleanEnv[key]
    }
  }
  return cleanEnv
}

export function buildClaudeCliArgs(model: string, systemPrompt?: string): string[] {
  const args = [
    '-p',
    '--output-format',
    'text',
    '--model',
    model,
    '--no-session-persistence',
    '--tools',
    '',
  ]

  if (systemPrompt && systemPrompt.trim().length > 0) {
    args.push('--system-prompt', systemPrompt)
  }

  return args
}

function getClaudeExecutable(): string {
  return process.env.SENTRA_CLAUDE_CLI_BIN?.trim() || 'claude'
}

export class ClaudeCliProvider implements LLMProviderAdapter {
  readonly name = 'CLAUDE_CLI'
  readonly defaultModel = DEFAULT_MODEL_MAP.CLAUDE_CLI
  private model: string

  get activeModel() {
    return this.model
  }

  constructor(config: ProviderConfig) {
    this.model = config.model?.trim() || this.defaultModel
  }

  async generate(request: LLMRequest): Promise<LLMResponse> {
    const args = buildClaudeCliArgs(this.model, request.systemPrompt)
    const executable = getClaudeExecutable()

    const content = await new Promise<string>((resolve, reject) => {
      const child = spawn(executable, args, {
        shell: false,
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
        env: buildClaudeCliEnv(),
      })

      let stdout = ''
      let stderr = ''
      let settled = false

      const finish = (err?: Error, output?: string) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        if (err) reject(err)
        else resolve(output ?? '')
      }

      const timer = setTimeout(() => {
        try {
          child.kill()
        } catch {
          // ignore kill failure
        }
        finish(new Error(`Claude CLI timed out after ${CLAUDE_CLI_TIMEOUT_MS / 1000}s`))
      }, CLAUDE_CLI_TIMEOUT_MS)

      child.stdout.setEncoding('utf8')
      child.stdout.on('data', (chunk: string) => {
        stdout += chunk
      })

      child.stderr.setEncoding('utf8')
      child.stderr.on('data', (chunk: string) => {
        stderr += chunk
      })

      child.on('error', (error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') {
          finish(new Error('Claude CLI (claude) not found in PATH. Install Claude Code CLI or switch provider.'))
          return
        }
        finish(error)
      })

      child.on('close', (code) => {
        if (code !== 0) {
          const detail = stderr.trim() || `exit code ${code ?? 'unknown'}`
          finish(new Error(`Claude CLI failed: ${detail}`))
          return
        }
        finish(undefined, stdout)
      })

      child.stdin.write(request.userPrompt, 'utf8')
      child.stdin.end()
    })

    return {
      content: content.trim(),
      model: this.model,
      finishReason: 'end_turn',
    }
  }

  async *generateStream(request: LLMRequest): AsyncGenerator<string, void, unknown> {
    const args = buildClaudeCliArgs(this.model, request.systemPrompt)
    const executable = getClaudeExecutable()

    const child = spawn(executable, args, {
      shell: false,
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      env: buildClaudeCliEnv(),
    })

    let stderr = ''
    let spawnError: Error | null = null
    let exitCode: number | null = null
    let closed = false

    const queue: string[] = []
    let notifyNext: (() => void) | null = null
    const wake = () => {
      if (notifyNext) {
        const fn = notifyNext
        notifyNext = null
        fn()
      }
    }

    const timer = setTimeout(() => {
      spawnError = new Error(`Claude CLI timed out after ${CLAUDE_CLI_TIMEOUT_MS / 1000}s`)
      try {
        child.kill()
      } catch {
        // ignore kill failure
      }
      closed = true
      wake()
    }, CLAUDE_CLI_TIMEOUT_MS)

    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (chunk: string) => {
      if (chunk.length > 0) {
        queue.push(chunk)
        wake()
      }
    })

    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (chunk: string) => {
      stderr += chunk
    })

    child.on('error', (error: NodeJS.ErrnoException) => {
      spawnError =
        error.code === 'ENOENT'
          ? new Error('Claude CLI (claude) not found in PATH. Install Claude Code CLI or switch provider.')
          : error
      closed = true
      wake()
    })

    child.on('close', (code) => {
      exitCode = code
      closed = true
      wake()
    })

    child.stdin.write(request.userPrompt, 'utf8')
    child.stdin.end()

    try {
      while (!closed || queue.length > 0) {
        if (queue.length > 0) {
          yield queue.shift() as string
          continue
        }
        await new Promise<void>((resolve) => {
          notifyNext = resolve
        })
      }

      if (spawnError) {
        throw spawnError
      }

      if (exitCode !== 0) {
        const detail = stderr.trim() || `exit code ${exitCode ?? 'unknown'}`
        throw new Error(`Claude CLI failed: ${detail}`)
      }
    } finally {
      clearTimeout(timer)
    }
  }

  async validateApiKey(): Promise<boolean> {
    const executable = getClaudeExecutable()
    return new Promise<boolean>((resolve) => {
      const child = spawn(executable, ['auth', 'status'], {
        shell: false,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore'],
        env: buildClaudeCliEnv(),
      })

      let stdout = ''
      const timer = setTimeout(() => {
        try {
          child.kill()
        } catch {
          // ignore
        }
        resolve(false)
      }, CLAUDE_CLI_AUTH_TIMEOUT_MS)

      child.stdout.setEncoding('utf8')
      child.stdout.on('data', (chunk: string) => {
        stdout += chunk
      })

      child.on('error', () => {
        clearTimeout(timer)
        resolve(false)
      })

      child.on('close', (code) => {
        clearTimeout(timer)
        if (code !== 0) {
          resolve(false)
          return
        }
        try {
          const parsed = JSON.parse(stdout) as { loggedIn?: unknown }
          resolve(parsed?.loggedIn === true)
        } catch {
          resolve(false)
        }
      })
    })
  }
}
