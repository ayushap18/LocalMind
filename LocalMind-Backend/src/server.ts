import { env } from './constant/env.constant'
import mongooseConection from './config/mongoose.connection'
import app from './routes/app'
import Logger from './utils/Logger.utils'

const logger = Logger.create('Server')

const PORT = Number(env.PORT) || 3000
const APP_ENV = env.APP_ENV || 'development'
const HOST = '0.0.0.0'


app.get('/', async (_req, res) => {
  res.send('Hello from LocalMind backend!')
})

app.listen(PORT, HOST, () => {
  logger.serverStarted(PORT, APP_ENV)

  mongooseConection()

  if (APP_ENV === 'development') {
    logger.info('🔒 Local-only access enabled (via localhost)')
  } else {
    logger.info('🌍 Production mode — server is exposed externally')
  }
})
