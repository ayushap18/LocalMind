import mongoose from 'mongoose'
import { env } from '../constant/env.constant'
import Logger from '../utils/Logger.utils'

const logger = Logger.create('MongoDB')

const mongooseConection = () => {
  mongoose
    .connect(env.DB_CONNECTION_STRING, {
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      logger.dbConnected()
    })
    .catch((err) => {
      logger.dbError(err)
      setTimeout(mongooseConection, 5000)
    })
}

export default mongooseConection
