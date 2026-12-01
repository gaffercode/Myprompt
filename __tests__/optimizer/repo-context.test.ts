import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  extractRepoPathFromIdea,
  formatRepoContextBlock,
  scanRepoContext,
} from '@/lib/optimizer/repo-context'

describe('repo-context scanner', () => {
  let tempDir: string

  beforeEach(() => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), 'sentra-repo-ctx-'))
  })

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true })
  })

  it('extracts Windows, relative, and quoted repo paths while ignoring @mentions', () => {
    expect(extractRepoPathFromIdea('@D:\\DEV\\app fix the auth bug')).toEqual({
      repoPath: 'D:\\DEV\\app',
      cleanedIdea: 'fix the auth bug',
    })

    expect(extractRepoPathFromIdea('@"D:\\DEV\\my app" add dark mode')).toEqual({
      repoPath: 'D:\\DEV\\my app',
      cleanedIdea: 'add dark mode',
    })

    expect(extractRepoPathFromIdea('@./sub-pkg add tests')).toEqual({
      repoPath: './sub-pkg',
      cleanedIdea: 'add tests',
    })

    expect(extractRepoPathFromIdea('@alice check this PR')).toEqual({
      repoPath: null,
      cleanedIdea: '@alice check this PR',
    })
  })

  it('scans package.json and entries while excluding .env* and node_modules', async () => {
    mkdirSync(path.join(tempDir, 'src'))
    mkdirSync(path.join(tempDir, 'node_modules'))
    writeFileSync(path.join(tempDir, '.env.local'), 'SECRET_KEY=should_never_appear', 'utf8')
    writeFileSync(
      path.join(tempDir, 'package.json'),
      JSON.stringify({
        name: 'clinic-portal',
        packageManager: 'pnpm@11.0.0',
        scripts: { dev: 'next dev', test: 'vitest run', lint: 'eslint .' },
        dependencies: { next: '15.0.0', react: '19.0.0', zod: '3.25.0' },
        devDependencies: { typescript: '5.0.0', vitest: '4.0.0' },
      }),
      'utf8'
    )

    const snapshot = await scanRepoContext(tempDir)
    expect(snapshot).not.toBeNull()
    expect(snapshot?.projectName).toBe('clinic-portal')
    expect(snapshot?.scripts).toEqual(['dev', 'test', 'lint'])
    expect(snapshot?.technologies).toEqual(
      expect.arrayContaining(['Next.js', 'React', 'Zod', 'TypeScript', 'Vitest'])
    )
    expect(snapshot?.topLevelEntries).toContain('src/')
    expect(snapshot?.topLevelEntries).not.toContain('.env.local')
    expect(snapshot?.topLevelEntries).not.toContain('node_modules/')

    const block = formatRepoContextBlock(snapshot!)
    expect(block.length).toBeLessThanOrEqual(3_500)
    expect(block).toContain('clinic-portal')
    expect(block).not.toContain('should_never_appear')
  })
})
