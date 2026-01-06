import { Request, Response } from 'express'
import { SendResponse } from '../../../../utils/SendResponse.utils'
import OllamaService from './Ollama.service'
import OllamaUtils from './Ollama.utils'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('OllamaController')

class OllamaController {
  async ChartWithOllama(req: Request, res: Response) {
    try {
      const { prompt, model } = req.body

      await OllamaUtils.isModelAvailable(model)

      const Ai_Response = await OllamaService.generateText(prompt, model)

      logger.debug('AI response generated', { model, responseLength: Ai_Response?.length })

      SendResponse.success(res, 'AI response generated successfully', Ai_Response, 200)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      logger.error('Failed to generate AI response', err)
      SendResponse.error(res, 'Failed to generate AI response', 500, errorMessage)
    }
  }
}

export default new OllamaController()
