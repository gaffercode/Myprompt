import { getProvider, getScopedProviderOverrides } from '@/lib/llm/provider-registry'
import type { LLMProviderName } from '@/types'

export interface PromptTemplateTestDriveResult {
  filledPrompt: string
  output: string
  model: string
  provider: LLMProviderName
  tokensUsed?: number
  latencyMs: number
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Substitute `{$KEY}` and `{KEY}` placeholders in a prompt template using a function
 * replacer so `$` sequences inside user-supplied values are preserved literally.
 */
export function substituteTemplateVariables(
  template: string,
  values: Record<string, string>
): string {
  let result = template

  for (const [rawKey, value] of Object.entries(values)) {
    const cleanKey = rawKey.trim().replace(/^\$/, '')
    if (!cleanKey) continue

    const pattern = new RegExp(`\\{\\$?${escapeRegExp(cleanKey)}\\}`, 'g')
    result = result.replace(pattern, () => value)
  }

  return result
}

export async function runPromptTemplateTestDrive(params: {
  template: string
  values: Record<string, string>
  provider: LLMProviderName
  apiKey?: string
}): Promise<PromptTemplateTestDriveResult> {
  const startTime = Date.now()
  const filledPrompt = substituteTemplateVariables(params.template, params.values)

  const overrides = getScopedProviderOverrides(params.provider, 'OPTIMIZER', 'DEEP')
  const provider = getProvider(params.provider, params.apiKey, overrides.model, overrides.baseUrl)

  const response = await provider.generate({
    systemPrompt: '',
    userPrompt: filledPrompt,
    maxTokens: 2048,
    temperature: 0.3,
  })

  return {
    filledPrompt,
    output: response.content,
    model: response.model,
    provider: params.provider,
    tokensUsed: response.tokensUsed,
    latencyMs: Date.now() - startTime,
  }
}
