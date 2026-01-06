import { OllamaEmbeddings, Ollama } from '@langchain/ollama'
import AiTemplate from '../../../../Template/v1/Ai.template'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('OllamaService')

class OllamaService {
  public async getVector(data: string[]): Promise<number[] | undefined> {
    try {
      const embeddings = new OllamaEmbeddings({
        model: 'koill/sentence-transformers:paraphrase-multilingual-minilm-l12-v2',
        maxRetries: 2,
        baseUrl: 'http://localhost:11434',
      })

      const vector = await embeddings.embedDocuments(data)
      logger.debug('Vector embeddings generated', { dimensions: vector[0]?.length })

      return vector[0]
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch embeddings'
      throw new Error(errorMessage)
    }
  }

  public async generateText(prompt: string, model: string): Promise<string> {
    try {
      const promptTemplate = await AiTemplate.getPromptTemplate()

      const ollama = new Ollama({
        baseUrl: 'http://localhost:11434',
        model: model,
        maxRetries: 2,
        cache: false,
      })

      const formattedPrompt = await promptTemplate.format({
        userName: 'Alice',
        userPrompt: prompt,
      })

      const result = await ollama.invoke(formattedPrompt)

      logger.debug('Ollama response generated', { model, responseLength: result?.length })

      // Safe JSON parsing with error handling
      try {
        return JSON.parse(result)
      } catch {
        // If not valid JSON, return the raw result
        return result
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate text'
      throw new Error(errorMessage)
    }
  }
}

export default new OllamaService()
