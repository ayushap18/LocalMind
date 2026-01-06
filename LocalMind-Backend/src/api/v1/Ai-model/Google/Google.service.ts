import AiTemplate from '../../../../Template/v1/Ai.template'
import GeminiUtils from './Google.utils'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('GoogleService')

/**
 * Safely parse JSON string with error handling (Addresses Issue #42)
 */
function safeJsonParse<T>(jsonString: string): T | string {
  try {
    return JSON.parse(jsonString) as T
  } catch {
    logger.warn('Failed to parse JSON response, returning raw string')
    return jsonString
  }
}

class GoogleService {
  async ChatWithGoogleAI(prompt: string): Promise<unknown> {
    try {
      const promptTemplate = await AiTemplate.getPromptTemplate()

      const geminiUtils = new GeminiUtils({
        modelName: 'gemini-1.5-flash',
        maxOutputTokens: 1000,
        temperature: 0.7,
      })

      const response = await geminiUtils.generateResponse(promptTemplate, {
        userName: 'Alice',
        userPrompt: prompt,
      })

      return safeJsonParse(response)
    } catch (error: unknown) {
      logger.error('Error in ChatWithGoogleAI', error)
      throw error
    }
  }
}

export default new GoogleService()
