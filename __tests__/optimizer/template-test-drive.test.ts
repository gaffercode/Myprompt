import { describe, expect, it, vi } from 'vitest'

import {
  runPromptTemplateTestDrive,
  substituteTemplateVariables,
} from '@/lib/optimizer/template-test-drive'
import * as providerRegistry from '@/lib/llm/provider-registry'

describe('template-test-drive', () => {
  it('substitutes {$VAR} and {VAR} placeholders safely even with $ in replacement text', () => {
    const template = 'Clinic: {$CLINIC_INFO}\nPatient: {PATIENT_MESSAGE}\nPrice: {$CLINIC_INFO}'
    const filled = substituteTemplateVariables(template, {
      $CLINIC_INFO: 'Sentra Clinic ($100 promo)',
      PATIENT_MESSAGE: 'Dokter, jadwal hari ini jam berapa?',
    })

    expect(filled).toBe(
      'Clinic: Sentra Clinic ($100 promo)\nPatient: Dokter, jadwal hari ini jam berapa?\nPrice: Sentra Clinic ($100 promo)'
    )
  })

  it('calls the configured provider with empty systemPrompt and substituted userPrompt', async () => {
    const generateSpy = vi.fn().mockResolvedValue({
      content: 'Halo, klinik buka jam 08.00-20.00.',
      model: 'claude-sonnet-5-5',
      tokensUsed: 42,
      finishReason: 'end_turn',
    })
    const getProviderSpy = vi.spyOn(providerRegistry, 'getProvider').mockReturnValue({
      name: 'CLAUDE',
      defaultModel: 'claude-sonnet-5-5',
      activeModel: 'claude-sonnet-5-5',
      generate: generateSpy,
      generateStream: async function* () {},
      validateApiKey: async () => true,
    })

    try {
      const result = await runPromptTemplateTestDrive({
        template: 'Reply to {$PATIENT_MESSAGE}',
        values: { PATIENT_MESSAGE: 'Buka jam berapa?' },
        provider: 'CLAUDE',
        apiKey: 'sk-ant-test',
      })

      expect(result.filledPrompt).toBe('Reply to Buka jam berapa?')
      expect(result.output).toBe('Halo, klinik buka jam 08.00-20.00.')
      expect(result.model).toBe('claude-sonnet-5-5')
      expect(generateSpy).toHaveBeenCalledWith({
        systemPrompt: '',
        userPrompt: 'Reply to Buka jam berapa?',
        maxTokens: 2048,
        temperature: 0.3,
      })
    } finally {
      getProviderSpy.mockRestore()
    }
  })
})
