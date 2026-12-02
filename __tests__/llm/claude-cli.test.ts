import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  getAvailableProviders,
  getProvider,
  getScopedProviderOverrides,
} from '@/lib/llm/provider-registry'
import { buildClaudeCliArgs, buildClaudeCliEnv } from '@/lib/llm/providers/claude-cli'

const ENV_SNAPSHOT = { ...process.env }

describe('claude-cli provider & model overrides', () => {
  beforeEach(() => {
    delete process.env.SENTRA_CLAUDE_CLI
    delete process.env.ANTHROPIC_MODEL
    delete process.env.CLAUDE_CLI_MODEL
    delete process.env.ANTHROPIC_API_KEY
  })

  afterEach(() => {
    process.env = { ...ENV_SNAPSHOT }
  })

  it('builds safe non-interactive args and omits --system-prompt when blank', () => {
    expect(buildClaudeCliArgs('sonnet', '')).toEqual([
      '-p',
      '--output-format',
      'text',
      '--model',
      'sonnet',
      '--no-session-persistence',
      '--tools',
      '',
    ])

    expect(buildClaudeCliArgs('claude-opus-5-5', 'You are helpful.')).toEqual([
      '-p',
      '--output-format',
      'text',
      '--model',
      'claude-opus-5-5',
      '--no-session-persistence',
      '--tools',
      '',
      '--system-prompt',
      'You are helpful.',
    ])
  })

  it('keeps CLAUDE_CLI opt-in via SENTRA_CLAUDE_CLI=1', () => {
    expect(getAvailableProviders()).not.toContain('CLAUDE_CLI')

    process.env.SENTRA_CLAUDE_CLI = '1'
    expect(getAvailableProviders()).toContain('CLAUDE_CLI')

    const adapter = getProvider('CLAUDE_CLI', undefined, 'opus')
    expect(adapter.name).toBe('CLAUDE_CLI')
    expect(adapter.activeModel).toBe('opus')
  })

  it('resolves ANTHROPIC_MODEL and CLAUDE_CLI_MODEL overrides in getScopedProviderOverrides', () => {
    process.env.ANTHROPIC_MODEL = 'claude-opus-5-5'
    process.env.CLAUDE_CLI_MODEL = 'opus'

    expect(getScopedProviderOverrides('CLAUDE', 'OPTIMIZER', 'DEEP')).toEqual({
      model: 'claude-opus-5-5',
    })
    expect(getScopedProviderOverrides('CLAUDE_CLI', 'OPTIMIZER', 'INTERACTIVE')).toEqual({
      model: 'opus',
    })
  })

  it('strips ANTHROPIC_API_KEY and ANTHROPIC_AUTH_TOKEN without mutating input env', () => {
    const originalEnv: NodeJS.ProcessEnv = {
      NODE_ENV: 'test',
      PATH: 'C:\\Windows\\System32',
      SENTRA_CLAUDE_CLI: '1',
      ANTHROPIC_API_KEY: 'sk-ant-usr-invalid',
      anthropic_api_key: 'sk-ant-api03-lower',
      ANTHROPIC_AUTH_TOKEN: 'secret-token',
    }
    const snapshot = { ...originalEnv }

    const cleaned = buildClaudeCliEnv(originalEnv)

    expect(cleaned).toEqual({
      NODE_ENV: 'test',
      PATH: 'C:\\Windows\\System32',
      SENTRA_CLAUDE_CLI: '1',
    })
    expect(cleaned).not.toHaveProperty('ANTHROPIC_API_KEY')
    expect(cleaned).not.toHaveProperty('anthropic_api_key')
    expect(cleaned).not.toHaveProperty('ANTHROPIC_AUTH_TOKEN')
    expect(originalEnv).toEqual(snapshot)
  })
})
