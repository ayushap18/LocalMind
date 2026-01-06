import AiModelConfig from './AiModelConfig.model'
import { IAiModelConfig, IAgent } from './AiModelConfig.type'
import Logger from '../../../utils/Logger.utils'

const logger = Logger.create('AiModelConfigService')

class AiModelConfig_Service {
  async setupAiModelConfig(data: IAiModelConfig): Promise<IAiModelConfig> {
    return await AiModelConfig.create(data)
  }

  async addAgent(userId: string, agent: IAgent): Promise<IAiModelConfig | null> {
    logger.debug('Adding agent for user', { userId, agentName: agent.name })
    return await AiModelConfig.findOneAndUpdate(
      { userId },
      { $push: { agents: agent } },
      { new: true }
    )
  }

  async removeAgent(userId: string, _agentId: string): Promise<IAiModelConfig | null> {
    const config = (await AiModelConfig.findOne({ userId }).exec()) as IAiModelConfig | null

    if (!config) {
      throw new Error('AI Model Config not found for the user.')
    }

    return await AiModelConfig.findOneAndUpdate(
      { userId },
      { $save: true },
      { new: true }
    )
  }
}

export default new AiModelConfig_Service()
