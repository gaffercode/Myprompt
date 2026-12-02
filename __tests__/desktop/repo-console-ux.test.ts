import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const testDir = path.dirname(fileURLToPath(import.meta.url))
const rendererHtml = readFileSync(
  path.resolve(testDir, '../../desktop/renderer/index.html'),
  'utf8'
).replace('__SENTRA_VERSION__', '0.1.0')

describe('console repo context commands', () => {
  beforeEach(() => {
    vi.resetModules()
    document.open()
    document.write(rendererHtml)
    document.close()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('attaches a repo via repo <path>, updates prompt label, prints context, and clears back to myprompt', async () => {
    const invoke = vi.fn(
      async (_ch: string, payload?: { command?: string; payload?: Record<string, unknown> }) => {
        if (payload?.command === 'repo:attach') {
          return {
            attached: true,
            repoPath: 'D:\\DEV\\klinik',
            repoName: 'klinik',
            branch: 'main',
            technologies: ['Next.js'],
          }
        }
        if (payload?.command === 'repo:context') {
          return {
            summary: { attached: true, repoName: 'klinik' },
            contextBlock: 'Repository path: D:\\DEV\\klinik\nDetected stack: Next.js',
            refreshed: false,
          }
        }
        if (payload?.command === 'repo:clear') {
          return { attached: false, repoPath: null, repoName: null, technologies: [] }
        }
        return {}
      }
    )

    vi.stubGlobal('sentraDesktop', {
      getShellState: vi.fn().mockResolvedValue({
        preferredProvider: 'CLAUDE',
        preferredModel: 'claude-sonnet-5-5',
        providerReadiness: {
          status: 'ready',
          availableProviders: ['CLAUDE'],
          activeProvider: 'CLAUDE',
        },
      }),
      workspace: {
        listRecentRuns: vi.fn().mockResolvedValue([]),
      },
      onStream: vi.fn(),
      offStream: vi.fn(),
      invoke,
    })

    await import('@/desktop/renderer/renderer')
    await vi.waitFor(() =>
      expect(document.querySelector('#display .line.banner-hint')).not.toBeNull()
    )

    const input = document.getElementById('cmdInput') as HTMLInputElement
    const submit = (cmd: string) => {
      input.value = cmd
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    }

    submit('repo "D:\\DEV\\klinik"')
    await vi.waitFor(() =>
      expect(document.querySelector('label.prompt')?.textContent).toBe('sentra ~/klinik $ ')
    )

    submit('context')
    await vi.waitFor(() =>
      expect(document.getElementById('display')?.textContent).toContain('Detected stack: Next.js')
    )

    submit('repo clear')
    await vi.waitFor(() =>
      expect(document.querySelector('label.prompt')?.textContent).toBe('sentra ~/myprompt $ ')
    )
  })

  it('restores input focus and shows workflow hints after repo pick', async () => {
    const { repoAttachedHint } = await import('@/desktop/renderer/strings')
    const invoke = vi.fn(async (_ch: string, payload?: { command?: string }) => {
      if (payload?.command === 'repo:pick') {
        const active = document.getElementById('cmdInput') as HTMLInputElement | null
        active?.blur()
        return {
          attached: true,
          repoPath: 'D:\\DEV\\klinik',
          repoName: 'klinik',
          branch: 'main',
          technologies: ['Next.js'],
        }
      }
      return {}
    })

    vi.stubGlobal('sentraDesktop', {
      getShellState: vi.fn().mockResolvedValue({
        preferredProvider: 'CLAUDE',
        preferredModel: 'claude-sonnet-5-5',
        providerReadiness: {
          status: 'ready',
          availableProviders: ['CLAUDE'],
          activeProvider: 'CLAUDE',
        },
      }),
      workspace: {
        listRecentRuns: vi.fn().mockResolvedValue([]),
      },
      onStream: vi.fn(),
      offStream: vi.fn(),
      invoke,
    })

    await import('@/desktop/renderer/renderer')
    await vi.waitFor(() =>
      expect(document.querySelector('#display .line.banner-hint')).not.toBeNull()
    )

    const input = document.getElementById('cmdInput') as HTMLInputElement
    input.value = 'repo pick'
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))

    await vi.waitFor(() =>
      expect(document.querySelector('label.prompt')?.textContent).toBe('sentra ~/klinik $ ')
    )
    expect(document.getElementById('display')?.textContent).toContain(repoAttachedHint)
    expect(document.activeElement).toBe(input)
  })
})
