import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  createRepoSessionManager,
  parseLaunchRepoArg,
} from '@/lib/desktop/repo-session'

describe('repo-session', () => {
  let tempDir: string

  beforeEach(() => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), 'sentra-repo-sess-'))
  })

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true })
  })

  it('parses --repo=..., --repo <path> with spaces, and SENTRA_DESKTOP_CWD', () => {
    const spaced = path.join(tempDir, 'Klinik Sehat (v2)')
    mkdirSync(spaced)

    expect(parseLaunchRepoArg(['electron', 'bootstrap.js', `--repo=${spaced}`], {})).toBe(spaced)
    expect(parseLaunchRepoArg(['electron', 'bootstrap.js', '--repo', spaced], {})).toBe(spaced)
    expect(
      parseLaunchRepoArg(['electron', 'bootstrap.js'], { SENTRA_DESKTOP_CWD: spaced })
    ).toBe(spaced)
    expect(parseLaunchRepoArg(['electron', 'bootstrap.js', '--smoke'], {})).toBeNull()
  })

  it('caches context and automatically invalidates when package.json changes on disk', async () => {
    const pkgPath = path.join(tempDir, 'package.json')
    writeFileSync(
      pkgPath,
      JSON.stringify({ name: 'repo-v1', dependencies: { react: '19.0.0' } }),
      'utf8'
    )

    const manager = createRepoSessionManager()
    const summary = await manager.attach(tempDir)
    expect(summary.attached).toBe(true)
    expect(summary.projectName).toBe('repo-v1')

    const first = await manager.getPromptContext()
    expect(first.refreshed).toBe(false)
    expect(first.contextBlock).toContain('repo-v1')

    writeFileSync(
      pkgPath,
      JSON.stringify({ name: 'repo-v2', dependencies: { next: '15.0.0' } }),
      'utf8'
    )
    const second = await manager.getPromptContext()
    expect(second.refreshed).toBe(true)
    expect(second.contextBlock).toContain('repo-v2')

    manager.clear()
    expect(manager.getSummary().attached).toBe(false)
  })

  it('throws a clear error when attaching a missing path or non-directory file', async () => {
    const filePath = path.join(tempDir, 'plain.txt')
    writeFileSync(filePath, 'x', 'utf8')
    const manager = createRepoSessionManager()

    await expect(manager.attach(filePath)).rejects.toThrow(/directory/i)
    await expect(manager.attach(path.join(tempDir, 'nope'))).rejects.toThrow(/directory/i)
  })
})
