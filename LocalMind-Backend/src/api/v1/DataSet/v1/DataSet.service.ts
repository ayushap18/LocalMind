import GeminiUtils from '../../Ai-model/Google/Google.utils'
import DataSetUtils from './DataSet.utils'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('DataSetService')

class DataSet_Service {
  async Prepate_DataSet(Data: string): Promise<string | undefined> {
    try {
      const geminiUtils = new GeminiUtils({
        modelName: 'gemini-1.5-flash',
        maxOutputTokens: 1000,
        temperature: 0.7,
      })

      const promptTemplate = await DataSetUtils.Prepare_PromptTemplate()

      logger.debug('Preparing dataset with prompt template')

      // Fix: Added missing await to resolve Promise issue (Issue #50)
      const Extract_Data = await geminiUtils.generateResponse(promptTemplate, {
        userName: 'Alice',
        userPrompt: Data,
      })

      return Extract_Data
    } catch (error: unknown) {
      logger.error('Error in Prepate_DataSet', error)
      return undefined
    }
  }
}

export default new DataSet_Service()
