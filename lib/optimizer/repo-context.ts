import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

export interface RepoContextSnapshot {
  repoPath: string
  projectName?: string
  packageManager?: string
  topLevelEntries: string[]
  scripts: string[]
  technologies: string[]
}

const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.next',
  'dist',
  'dist-electron',
  'build',
  'coverage',
  '.venv',
  'venv',
  '__pycache__',
  '.turbo',
])

const RUNNABLE_SCRIPT_PRIORITY = [
  'dev',
  'build',
  'test',
  'lint',
  'typecheck',
  'verify',
  'test:e2e',
  'desktop:build',
  'desktop:smoke',
]

const MAX_PACKAGE_JSON_BYTES = 100 * 1024
const MAX_PYPROJECT_BYTES = 50 * 1024
const MAX_TOP_LEVEL_ENTRIES = 30
const MAX_TECH_ITEMS = 20
const MAX_CONTEXT_BLOCK_CHARS = 3_500

const NOTABLE_PACKAGE_PATTERNS: Array<[RegExp, string]> = [
  [/^next$/i, 'Next.js'],
  [/^react$/i, 'React'],
  [/^electron$/i, 'Electron'],
  [/^typescript$/i, 'TypeScript'],
  [/^vitest$/i, 'Vitest'],
  [/^@playwright\/test$/i, 'Playwright'],
  [/^prisma$/i, 'Prisma'],
  [/^zod$/i, 'Zod'],
  [/^tailwindcss$/i, 'Tailwind CSS'],
  [/^express$/i, 'Express'],
  [/^fastify$/i, 'Fastify'],
  [/^vue$/i, 'Vue'],
  [/^svelte$/i, 'Svelte'],
  [/^@supabase\//i, 'Supabase'],
  [/^@anthropic-ai\/sdk$/i, 'Anthropic SDK'],
  [/^openai$/i, 'OpenAI SDK'],
]

function isPathToken(token: string): boolean {
  return (
    token.includes('/') ||
    token.includes('\\') ||
    token.includes(':') ||
    token.startsWith('.')
  )
}

/**
 * Resolve a `@path` target relative to an attached repository when present, falling back
 * to `process.cwd()` when detached or when `repoPath` is already absolute.
 */
export function resolveRepoTargetPath(
  repoPath: string,
  attachedRepoPath?: string | null
): string {
  if (path.isAbsolute(repoPath)) {
    return path.resolve(repoPath)
  }
  if (attachedRepoPath?.trim()) {
    return path.resolve(attachedRepoPath.trim(), repoPath)
  }
  return path.resolve(repoPath)
}

/**
 * Extract a leading `@<path>` / `@"<path>"` / `@'<path>'` reference from a Coding Brief prompt.
 * Non-path `@mentions` such as `@alice` are left untouched.
 */
export function extractRepoPathFromIdea(rawIdea: string): {
  repoPath: string | null
  cleanedIdea: string
} {
  const trimmed = rawIdea.trim()
  if (!trimmed.startsWith('@')) {
    return { repoPath: null, cleanedIdea: rawIdea }
  }

  const quotedMatch = /^@(?:"([^"]+)"|'([^']+)')(?:\s+([\s\S]*))?$/.exec(trimmed)
  if (quotedMatch) {
    const candidate = (quotedMatch[1] ?? quotedMatch[2] ?? '').trim()
    const rest = (quotedMatch[3] ?? '').trim()
    if (candidate && isPathToken(candidate)) {
      return {
        repoPath: candidate,
        cleanedIdea: rest || rawIdea,
      }
    }
    return { repoPath: null, cleanedIdea: rawIdea }
  }

  const bareMatch = /^@(\S+)(?:\s+([\s\S]*))?$/.exec(trimmed)
  if (bareMatch) {
    const candidate = (bareMatch[1] ?? '').trim()
    const rest = (bareMatch[2] ?? '').trim()
    if (candidate && isPathToken(candidate)) {
      return {
        repoPath: candidate,
        cleanedIdea: rest || rawIdea,
      }
    }
  }

  return { repoPath: null, cleanedIdea: rawIdea }
}

function detectTechnologiesFromPackageJson(pkg: Record<string, unknown>): string[] {
  const deps: Record<string, unknown> = {
    ...(typeof pkg.dependencies === 'object' && pkg.dependencies !== null
      ? (pkg.dependencies as Record<string, unknown>)
      : {}),
    ...(typeof pkg.devDependencies === 'object' && pkg.devDependencies !== null
      ? (pkg.devDependencies as Record<string, unknown>)
      : {}),
  }

  const found = new Set<string>()
  for (const depName of Object.keys(deps)) {
    for (const [pattern, label] of NOTABLE_PACKAGE_PATTERNS) {
      if (pattern.test(depName)) {
        found.add(label)
      }
    }
  }

  return Array.from(found).slice(0, MAX_TECH_ITEMS)
}

export async function scanRepoContext(repoPath: string): Promise<RepoContextSnapshot | null> {
  const resolved = path.resolve(repoPath)
  if (!existsSync(resolved)) {
    return null
  }

  try {
    if (!statSync(resolved).isDirectory()) {
      return null
    }
  } catch {
    return null
  }

  const topLevelEntries: string[] = []
  try {
    const dirents = readdirSync(resolved, { withFileTypes: true })
    for (const entry of dirents) {
      if (entry.name.startsWith('.env')) {
        continue
      }
      if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) {
        continue
      }
      topLevelEntries.push(entry.isDirectory() ? `${entry.name}/` : entry.name)
      if (topLevelEntries.length >= MAX_TOP_LEVEL_ENTRIES) {
        break
      }
    }
  } catch {
    return null
  }

  let projectName: string | undefined
  let packageManager: string | undefined
  const scripts: string[] = []
  const technologies = new Set<string>()

  const pkgPath = path.join(resolved, 'package.json')
  if (existsSync(pkgPath)) {
    try {
      const stat = statSync(pkgPath)
      if (stat.isFile() && stat.size <= MAX_PACKAGE_JSON_BYTES) {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as Record<string, unknown>
        if (typeof pkg.name === 'string' && pkg.name.trim()) {
          projectName = pkg.name.trim()
        }
        if (typeof pkg.packageManager === 'string' && pkg.packageManager.trim()) {
          packageManager = pkg.packageManager.trim()
        }
        if (typeof pkg.scripts === 'object' && pkg.scripts !== null) {
          const pkgScripts = pkg.scripts as Record<string, unknown>
          for (const key of RUNNABLE_SCRIPT_PRIORITY) {
            if (typeof pkgScripts[key] === 'string') {
              scripts.push(key)
            }
          }
          for (const key of Object.keys(pkgScripts)) {
            if (!scripts.includes(key) && scripts.length < 12) {
              scripts.push(key)
            }
          }
        }
        for (const tech of detectTechnologiesFromPackageJson(pkg)) {
          technologies.add(tech)
        }
      }
    } catch {
      // ignore malformed package.json
    }
  }

  const pyprojectPath = path.join(resolved, 'pyproject.toml')
  if (existsSync(pyprojectPath)) {
    try {
      const stat = statSync(pyprojectPath)
      if (stat.isFile() && stat.size <= MAX_PYPROJECT_BYTES) {
        const content = readFileSync(pyprojectPath, 'utf8')
        technologies.add('Python')
        const nameMatch = /^name\s*=\s*["']([^"']+)["']/m.exec(content)
        if (!projectName && nameMatch?.[1]) {
          projectName = nameMatch[1].trim()
        }
        for (const [pattern, label] of [
          [/\bpytest\b/i, 'pytest'],
          [/\bruff\b/i, 'Ruff'],
          [/\bfastapi\b/i, 'FastAPI'],
          [/\bdjango\b/i, 'Django'],
          [/\buv\b/i, 'uv'],
          [/\bpydantic\b/i, 'Pydantic'],
        ] as Array<[RegExp, string]>) {
          if (pattern.test(content)) {
            technologies.add(label)
          }
        }
      }
    } catch {
      // ignore malformed pyproject.toml
    }
  }

  if (existsSync(path.join(resolved, 'Cargo.toml'))) {
    technologies.add('Rust')
  }
  if (existsSync(path.join(resolved, 'go.mod'))) {
    technologies.add('Go')
  }

  return {
    repoPath: resolved,
    ...(projectName ? { projectName } : {}),
    ...(packageManager ? { packageManager } : {}),
    topLevelEntries,
    scripts,
    technologies: Array.from(technologies).slice(0, MAX_TECH_ITEMS),
  }
}

export function formatRepoContextBlock(snapshot: RepoContextSnapshot): string {
  const lines = [`Repository path: ${snapshot.repoPath}`]
  if (snapshot.projectName) {
    lines.push(`Project name: ${snapshot.projectName}`)
  }
  if (snapshot.packageManager) {
    lines.push(`Package manager: ${snapshot.packageManager}`)
  }
  if (snapshot.technologies.length > 0) {
    lines.push(`Detected stack: ${snapshot.technologies.join(', ')}`)
  }
  if (snapshot.scripts.length > 0) {
    lines.push(`Runnable scripts: ${snapshot.scripts.join(', ')}`)
  }
  if (snapshot.topLevelEntries.length > 0) {
    lines.push(`Top-level entries: ${snapshot.topLevelEntries.join(', ')}`)
  }

  const block = lines.join('\n')
  return block.length > MAX_CONTEXT_BLOCK_CHARS
    ? `${block.slice(0, MAX_CONTEXT_BLOCK_CHARS - 3)}...`
    : block
}
