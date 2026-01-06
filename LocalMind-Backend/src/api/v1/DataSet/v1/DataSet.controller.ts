import { Request, Response } from 'express'
import { CSVLoader } from '@langchain/community/document_loaders/fs/csv'
import path from 'path'
import { SendResponse } from '../../../../utils/SendResponse.utils'
import DataSetService from './DataSet.service'
import Logger from '../../../../utils/Logger.utils'

const logger = Logger.create('DataSetController')

/**
 * Safely parse JSON string with error handling (Addresses Issue #42)
 */
function safeJsonParse<T>(jsonString: string | undefined): T | string | null {
  if (!jsonString) return null
  try {
    return JSON.parse(jsonString) as T
  } catch {
    logger.warn('Failed to parse JSON response, returning raw string')
    return jsonString
  }
}

class DataSetController {
  public async uploadDataSet(req: Request, res: Response): Promise<void> {
    try {
      const filePath = path.join(path.resolve(), 'src', 'data', 'Sample.csv')

      const loader = new CSVLoader(filePath)
      const documents = await loader.load()

      const Prepare_dataSet = await DataSetService.Prepate_DataSet(JSON.stringify(documents))

      const parsedData = safeJsonParse(Prepare_dataSet)

      SendResponse.success(res, 'Dataset uploaded and processed successfully', parsedData)
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      logger.error('Failed to upload dataset', error)
      SendResponse.error(res, 'Failed to upload dataset', 500, errorMessage)
    }
  }
}

export default new DataSetController()
