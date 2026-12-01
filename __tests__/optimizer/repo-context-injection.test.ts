import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  buildCodingBriefUserPrompt,
  buildOptimizeUserPrompt,
  buildPromptTemplateUserPrompt,
} from '@/lib/llm/prompt-builder'
import * as providerRegistry from '@/lib/llm/provider-registry'
import { optimizePrompt } from '@/lib/optimizer/engine'
import { resolveRepoTargetPath } from '@/lib/optimizer/repo-context'

describe('cross-route repoContext injection', () => {
  it('appends VERIFIED REPOSITORY CONTEXT across Super Prompt and Prompt Template builders', () => {
    const repoCtx = 'Repository path: D:\\DEV\\clinic\nDetected stack: Next.js, Vitest'

    const briefUser = buildCodingBriefUserPrompt({ rawIdea: 'add dark mode', repoContext: repoCtx })
    expect(briefUser).toContain('VERIFIED REPOSITORY CONTEXT (from disk):')
    expect(briefUser).toContain('Next.js, Vitest')

    const superUser = buildOptimizeUserPrompt({
      rawIdea: 'add dark mode',
      taskType: 'CODING',
      tone: 'TECHNICAL',
      format: 'STRUCTURED',
      targetLlm: 'CLAUDE',
      repoContext: repoCtx,
    })
    expect(superUser).toContain('VERIFIED REPOSITORY CONTEXT (from disk):')

    const templateUser = buildPromptTemplateUserPrompt({
      rawIdea: 'review a PR',
      repoContext: repoCtx,
    })
    expect(templateUser).toContain('VERIFIED REPOSITORY CONTEXT (from disk):')
    expect(templateUser).toContain('Next.js, Vitest')
  })

  it('does NOT feed repoContext technologies into Coding Brief V10 validator rawRequest', async () => {
    const briefOutput = [
      '## GOAL',
      'Fix login redirect bug.',
      '## CONTEXT',
      '@src/auth.ts',
      '## SCOPE',
      '- Fix callback redirect.',
      '- Add unit test.',
      '## STACK',
      'Next.js, TypeScript.',
      '## OUT OF SCOPE',
      'Billing pages.',
      '## DONE WHEN',
      '`pnpm test` passes.',
    ].join('\n')

    const spy = vi.spyOn(providerRegistry, 'getProvider').mockReturnValue({
      name: 'OPENAI',
      defaultModel: 'gpt-4o',
      activeModel: 'gpt-4o',
      generate: vi.fn().mockResolvedValue({
        content: briefOutput,
        model: 'gpt-4o',
        tokensUsed: 100,
      }),
      generateStream: async function* () {},
      validateApiKey: async () => true,
    })

    try {
      const res = await optimizePrompt({
        rawIdea: 'Fix login redirect bug in src/auth.ts using Next.js and TypeScript',
        taskType: 'CODING',
        tone: 'TECHNICAL',
        format: 'STRUCTURED',
        targetLlm: 'OPENAI',
        provider: 'OPENAI',
        optimizerLane: 'INTERACTIVE',
        outputKind: 'CODING_BRIEF',
        repoContext: 'Detected stack: Next.js, TypeScript, Tailwind CSS, Prisma, Zod',
      })
      expect(res.metadata.quality?.complete).toBe(true)
      expect(res.metadata.quality?.attempts).toBe(1)
    } finally {
      spy.mockRestore()
    }
  })

  describe('resolveRepoTargetPath', () => {
    const tempDirs: string[] = []

    afterEach(() => {
      while (tempDirs.length > 0) {
        rmSync(tempDirs.pop()!, { recursive: true, force: true })
      }
    })

    it('resolves relative @./path against the attached repo instead of process.cwd()', () => {
      const attachedRepo = mkdtempSync(path.join(os.tmpdir(), 'sentra-attached-'))
      tempDirs.push(attachedRepo)
      const subDir = path.join(attachedRepo, 'src')
      mkdirSync(subDir)
      writeFileSync(path.join(subDir, 'index.ts'), 'export {}', 'utf8')

      // Even though process.cwd() (tools/prompt) also has a ./src folder, relative @./src
      // must resolve inside the attached repository when one is attached.
      expect(resolveRepoTargetPath('./src', attachedRepo)).toBe(path.resolve(attachedRepo, 'src'))
      expect(resolveRepoTargetPath('D:\\Other\\Repo', attachedRepo)).toBe(path.resolve('D:\\Other\\Repo'))
      expect(resolveRepoTargetPath('./src', null)).toBe(path.resolve('./src'))
    })
  })
})
