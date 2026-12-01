import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { buildArtifactFileName, dispatchDesktopArtifact } from '@/desktop/ipc/artifact-dispatch'

describe('artifact-dispatch', () => {
  let tempDir: string

  beforeEach(() => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), 'sentra-dispatch-'))
  })

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true })
  })

  it('sanitizes title into a safe timestamped markdown filename', () => {
    const fixedDate = new Date(2026, 11, 1, 17, 30, 5)
    const name = buildArtifactFileName('../../Unsafe Title!! 🚀', 'CODING_BRIEF', fixedDate)
    expect(name).toBe('20261201-173005-brief-unsafe-title.md')
  })

  it('writes markdown artifact atomically to defaultExportDir or destinationDir', () => {
    const result = dispatchDesktopArtifact({
      target: 'file',
      content: '## GOAL\nShip feature cleanly.',
      title: 'Clinic Booking Brief',
      outputKind: 'CODING_BRIEF',
      defaultExportDir: tempDir,
    })

    expect(result.target).toBe('file')
    expect(existsSync(result.filePath)).toBe(true)
    expect(path.dirname(result.filePath)).toBe(tempDir)
    expect(readFileSync(result.filePath, 'utf8')).toBe('## GOAL\nShip feature cleanly.\n')
  })

  it('throws when explicit destinationDir does not exist', () => {
    expect(() =>
      dispatchDesktopArtifact({
        target: 'file',
        content: 'hello',
        destinationDir: path.join(tempDir, 'nonexistent-folder'),
        defaultExportDir: tempDir,
      })
    ).toThrow(/does not exist/i)
  })
})
