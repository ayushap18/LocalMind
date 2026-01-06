import { ChatGroq } from '@langchain/groq'
import { ChartWithGroq_type } from './Groq.type'
import { env } from '../../../../constant/env.constant'
import AiTemplate from '../../../../Template/v1/Ai.template'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('GroqService')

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

class GroqService {
  public async ChartWithGroq(data: ChartWithGroq_type): Promise<unknown> {
    try {
      const promptTemplate = await AiTemplate.getPromptTemplate()

      const llm = new ChatGroq({
        model: data.model || 'groq/compound',
        temperature: 0,
        apiKey: env.GROQ_API_KEY ? env.GROQ_API_KEY : data.apiKey,
        maxRetries: 2,
      })

      const prompt = await promptTemplate.format({
        userName: 'Alice',
        userPrompt: data.message,
      })

      const response = await llm.invoke(prompt)

      const contentString =
        typeof response.content === 'string' ? response.content : JSON.stringify(response.content)

      return safeJsonParse(contentString)
    } catch (error: unknown) {
      logger.error('Error in ChartWithGroq', error)
      return null
    }
  }
}

export default new GroqService()
