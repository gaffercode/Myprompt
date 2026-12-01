import { existsSync, statSync } from 'node:fs'
import path from 'node:path'

import {
  buildDeepRepoContext,
  computeRepoFingerprint,
  formatDeepRepoContext,
  type DeepRepoContext,
} from '@/lib/optimizer/repo-context-deep'

export interface RepoSessionSummary {
  attached: boolean
  repoPath: string | null
  repoName: string | null
  branch?: string
  projectName?: string
  technologies: string[]
  fingerprint?: string
  refreshedAt?: string
}

export interface RepoSessionManager {
  attach(repoPath: string): Promise<RepoSessionSummary>
  clear(): void
  getSummary(): RepoSessionSummary
  getPromptContext(forceRefresh?: boolean): Promise<{
    summary: RepoSessionSummary
    contextBlock: string | null
    refreshed: boolean
  }>
}

function isExistingDirectory(candidate: string): boolean {
  if (!candidate) return false
  try {
    const resolved = path.resolve(candidate)
    return existsSync(resolved) && statSync(resolved).isDirectory()
  } catch {
    return false
  }
}

export function parseLaunchRepoArg(
  argv: readonly string[],
  env: Record<string, string | undefined>
): string | null {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg.startsWith('--repo=')) {
      const value = arg.slice('--repo='.length).trim().replace(/^["']|["']$/g, '')
      if (value) return value
    }
    if (arg === '--repo' && i + 1 < argv.length) {
      const next = argv[i + 1]?.trim().replace(/^["']|["']$/g, '')
      if (next && !next.startsWith('--')) return next
    }
  }

  for (let i = 1; i < argv.length; i += 1) {
    const arg = argv[i]?.trim().replace(/^["']|["']$/g, '')
    if (!arg || arg.startsWith('-')) continue
    if (/\.(?:[cm]?[jt]s|exe)$/i.test(arg)) continue
    if (isExistingDirectory(arg)) {
      return arg
    }
  }

  const envCwd = env.SENTRA_DESKTOP_CWD?.trim().replace(/^["']|["']$/g, '')
  if (envCwd) {
    return envCwd
  }

  return null
}

function toSummary(ctx: DeepRepoContext | null): RepoSessionSummary {
  if (!ctx) {
    return {
      attached: false,
      repoPath: null,
      repoName: null,
      technologies: [],
    }
  }

  return {
    attached: true,
    repoPath: ctx.repoPath,
    repoName: ctx.repoName,
    ...(ctx.branch ? { branch: ctx.branch } : {}),
    ...(ctx.projectName ? { projectName: ctx.projectName } : {}),
    technologies: ctx.technologies,
    fingerprint: ctx.fingerprint,
    refreshedAt: ctx.generatedAt,
  }
}

export function createRepoSessionManager(): RepoSessionManager {
  let cachedContext: DeepRepoContext | null = null
  let cachedFormatted: string | null = null

  async function attach(repoPath: string): Promise<RepoSessionSummary> {
    const trimmed = repoPath.trim().replace(/^["']|["']$/g, '')
    if (!trimmed) {
      throw new Error('Repository directory path is required.')
    }

    const built = await buildDeepRepoContext(trimmed)
    if (!built) {
      throw new Error(`Repository directory not found or invalid: ${trimmed}`)
    }

    cachedContext = built
    cachedFormatted = formatDeepRepoContext(built)
    return toSummary(cachedContext)
  }

  function clear(): void {
    cachedContext = null
    cachedFormatted = null
  }

  function getSummary(): RepoSessionSummary {
    return toSummary(cachedContext)
  }

  async function getPromptContext(forceRefresh = false): Promise<{
    summary: RepoSessionSummary
    contextBlock: string | null
    refreshed: boolean
  }> {
    if (!cachedContext) {
      return {
        summary: toSummary(null),
        contextBlock: null,
        refreshed: false,
      }
    }

    const latestFingerprint = computeRepoFingerprint(cachedContext.repoPath)
    if (forceRefresh || latestFingerprint !== cachedContext.fingerprint || !cachedFormatted) {
      const rebuilt = await buildDeepRepoContext(cachedContext.repoPath)
      if (!rebuilt) {
        clear()
        return {
          summary: toSummary(null),
          contextBlock: null,
          refreshed: false,
        }
      }
      cachedContext = rebuilt
      cachedFormatted = formatDeepRepoContext(rebuilt)
      return {
        summary: toSummary(cachedContext),
        contextBlock: cachedFormatted,
        refreshed: true,
      }
    }

    return {
      summary: toSummary(cachedContext),
      contextBlock: cachedFormatted,
      refreshed: false,
    }
  }

  return {
    attach,
    clear,
    getSummary,
    getPromptContext,
  }
}
